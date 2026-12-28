#!/usr/bin/env node
// Veniaro local n8n installer. Requires Node.js 20+ and no npm packages.
// Plain "node Veniaro-n8n.cjs" only connects to the local n8n public API.
// "node Veniaro-n8n.cjs --export" writes the credential-free template to stdout.
'use strict';
const crypto = require('node:crypto');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const readline = require('node:readline');
const { Writable } = require('node:stream');
const { isDeepStrictEqual } = require('node:util');

const BASE = 'http://127.0.0.1:5678';
const TARGET = '7RJiweFQ7OFg0I0s';
const PROJECT = 'oW17UBsiEj0zoPgZ';
const WEBHOOK = 'veniaro-ai-' + TARGET.toLowerCase();
const DEFAULT_MODEL = 'openai/gpt-4.1-mini';
const TABLE = 'Veniaro project briefs ' + TARGET;
const COLUMNS = ['requestId', 'service', 'requirements', 'name', 'contact', 'company', 'budget', 'timeline', 'consent']
  .map(name => ({name, type: name === 'consent' ? 'boolean' : 'string'}));

// These three functions become the JavaScript in n8n Code nodes. No credentials
// or headers are copied to the model. Only the Next.js server provides knowledge.
function routeRequest(input, model) {
  const bad = [{json:{route:2, status:422, body:{error:'Invalid Veniaro request'}}}];
  const b = input.body;
  const str = (s,max) => typeof s === 'string' && s.trim().length > 0 && s.length <= max;
  const uuid = s => typeof s === 'string' && /^[a-f\d]{8}-(?:[a-f\d]{4}-){3}[a-f\d]{12}$/i.test(s);
  const services = ['apps','websites','automation','voice','whatsapp','marketing'];
  if (!b || !uuid(b.sessionId) || !str(b.page,150) || !/^\/(?!\/)[\w/-]*(?:#[\w-]+)?$/.test(b.page)
      || !str(b.language,35) || !/^[a-z]{2,8}(?:-[a-z0-9]{1,8})*$/i.test(b.language)
      || JSON.stringify(b).length > 32768) return bad;
  if (b.kind === 'chat') {
    if (!str(b.systemPrompt,5000) || !str(b.message,1200) || !Array.isArray(b.knowledge?.services)
      || !b.knowledge.services.length || !b.knowledge.services.every(s => services.includes(s?.id))
      || !Array.isArray(b.context) || b.context.length > 6 || b.lead || b.consent || b.requestId
      || !b.context.every(t => ['user','assistant'].includes(t?.role) && str(t.content,1200))) return bad;
    const context = b.context.map(({role,content})=>({role,content}));
    const visitor = {language:b.language, page:b.page, context, message:b.message};
    return [{json:{route:0, request:{
      model, stream:false, max_tokens:700, temperature:0.3, response_format:{type:'json_object'},
      provider:{data_collection:'deny',require_parameters:true},
      messages:[
        {role:'system', content:b.systemPrompt + '\nApproved knowledge\n' + JSON.stringify(b.knowledge)},
        {role:'user', content:JSON.stringify(visitor)}
      ]
    }}}];
  }
  if (b.kind !== 'lead' || b.consent !== true || !uuid(b.requestId)
      || input.headers?.['idempotency-key'] !== b.requestId) return bad;
  const l = b.lead;
  const line = (s,max) => typeof s === 'string' && s.length <= max && !/[\r\n]/.test(s);
  if (!l || ![...services,'general'].includes(l.service) || !str(l.requirements,1200)
    || !str(l.name,80) || !line(l.name,80) || !line(l.contact,254)
    || !(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(l.contact) ||
      (/^\+?[\d ()-]{7,30}$/.test(l.contact) && /^\d{7,15}$/.test(l.contact.replace(/\D/g,''))))
    || !line(l.company ?? '',120) || !line(l.budget ?? '',100) || !line(l.timeline ?? '',100)) return bad;
  const row = {requestId:b.requestId, service:l.service, requirements:l.requirements, name:l.name,
    contact:l.contact, company:l.company ?? '', budget:l.budget ?? '', timeline:l.timeline ?? '', consent:true};
  return [{json:{route:1, row}}];
}

function decodeReply(input) {
  const bad = [{json:{status:502,body:{error:'Model response unavailable'}}}];
  const choice = input?.choices?.[0];
  const text = choice?.message?.content;
  if (typeof text !== 'string' || text.length > 10000 || choice.finish_reason === 'length'
      || choice.message.tool_calls?.length || choice.message.refusal) return bad;
  let x;
  try { x = JSON.parse(text); } catch { return bad; }
  const plain = (s,max) => typeof s === 'string' && s.trim().length && s.length <= max &&
    !/(?:https?:\/\/|www\.|<\/?[a-z][^>]*>|javascript:|data:text\/html)/i.test(s);
  const list = (a,test) => a === undefined || (Array.isArray(a) && a.length <= 3 && a.every(test));
  if (!plain(x?.message,1800) || Object.keys(x).some(k=>!['message','suggestedReplies','recommendedServices','robotState','leadStatus','actions'].includes(k))
      || !list(x.suggestedReplies, s=>plain(s,80))
      || !list(x.recommendedServices, s=>['websites','apps','voice','whatsapp','automation','marketing'].includes(s))
      || !list(x.actions, s=>['quote','team','email','whatsapp','contact','services'].includes(s))
      || ![undefined,'speaking','happy'].includes(x.robotState)
      || ![undefined,'none','interested','qualifying'].includes(x.leadStatus)
      || x.message.split(/[.!?\n]/).some(s=>/\b(booked|scheduled|submitted|sent|forwarded|confirmed|received)\b/i.test(s) &&
        /\b(your|consultation|booking|appointment|meeting|request|enquiry|inquiry|brief|lead|details)\b/i.test(s))) return bad;
  return [{json:{status:200,body:x}}];
}

function verifyReceipt(rows, expected) {
  if (rows.length !== 1 || !rows[0].json?.id || !rows[0].json?.createdAt)
    return [{json:{status:503,body:{error:'Unable to verify storage'}}}];
  const saved = rows[0].json;
  if (!Object.keys(expected).every(k=>saved[k] === expected[k]))
    return [{json:{status:409,body:{error:'Conflicting project brief'}}}];
  return [{json:{status:200,body:{submitted:true,requestId:expected.requestId}}}];
}

function workflow({web, router, table, model=DEFAULT_MODEL}={}) {
  const nodes=[], connections={};
  function add(name,type,version,x,y,parameters,extra={}) {
    nodes.push({name,type:'n8n-nodes-base.'+type,typeVersion:version,id:crypto.randomUUID(),
      position:[x,y],parameters,...extra});
    return name;
  }
  function link(from,to,output=0) {
    const {main} = connections[from] ??= {main:[]};
    (main[output] ??= []).push({node:to,type:'main',index:0});
  }
  const auth = cred => cred ? {credentials:{httpHeaderAuth:{name:cred.name,id:cred.id}}} : {};
  const code = (name,x,y,fn,args) => add(name,'code',2,x,y,{
    mode:'runOnceForAllItems',jsCode:fn.toString()+'\nreturn '+fn.name+'('+args+');'
  });
  const webhook = add('Veniaro website','webhook',2.1,0,100,{
    httpMethod:'POST',path:WEBHOOK,authentication:'headerAuth',responseMode:'responseNode',options:{}
  },{webhookId:crypto.randomUUID(),...auth(web)});
  const check = code('Validate and separate',230,100,routeRequest,'$input.first().json, '+JSON.stringify(model));
  const route = add('Chat or project brief','switch',3.2,465,100,{
    mode:'expression',numberOutputs:3,output:'={{ $json.route }}'
  });
  const llm = add('OpenRouter chat','httpRequest',4.2,735,-165,{
    method:'POST',url:'https://openrouter.ai/api/v1/chat/completions',
    authentication:'genericCredentialType',genericAuthType:'httpHeaderAuth',
    sendBody:true,contentType:'json',specifyBody:'json',jsonBody:'={{ $json.request }}',
    options:{timeout:11000, redirect:{redirect:{followRedirects:false}},response:{response:{responseFormat:'json'}}}
  },{...auth(router),onError:'continueRegularOutput'});
  const answer = code('Check model reply',980,-165,decodeReply,'$input.first().json');
  const ref = "={{ $('Validate and separate').first().json.row.";
  const requestId = ref+'requestId }}';
  const dataTableId = table ? {__rl:true,mode:'id',value:table.id} : {__rl:true,mode:'name',value:TABLE};
  const key = {keyName:'requestId',condition:'eq',keyValue:requestId};
  function tableNode(name,x,operation,conditions,fields) {
    const value = Object.fromEntries(fields.map(k=>[k,ref+k+' }}']));
    const schema = COLUMNS.map(({name,type})=>({id:name,displayName:name,type,required:false,
      defaultMatch:false,display:true,canBeUsedToMatch:true,removed:!fields.includes(name)}));
    return add(name,'dataTable',1.1,x,120,{resource:'row',operation,dataTableId,matchType:'allConditions',
      filters:{conditions},...(operation==='get'?{returnAll:false,limit:2}:{
        columns:{mappingMode:'defineBelow',value,matchingColumns:[],schema,attemptToConvertTypes:false,convertFieldsToString:false},
        options:{dryRun:false}
      })},{alwaysOutputData:true});
  }
  // Reserve only the ID. Never overwrite a populated brief on a retry.
  const reserve = tableNode('Reserve request ID',735,'upsert',[key],['requestId']);
  const save = tableNode('Fill empty brief',980,'update',[key,{keyName:'requirements',condition:'isEmpty',keyValue:''}],
    COLUMNS.slice(1).map(c=>c.name));
  const read = tableNode('Read stored brief',1225,'get',[key],[]);
  const receipt = code('Check receipt',1470,120,verifyReceipt,"$input.all(), $('Validate and separate').first().json.row");
  const respond = (name,x,y) => add(name,'respondToWebhook',1.4,x,y,{
    respondWith:'json',responseBody:'={{ $json.body }}',options:{responseCode:'={{ $json.status }}'}
  });
  link(webhook,check); link(check,route);
  link(route,llm); link(llm,answer); link(answer,respond('Reply to visitor',1225,-165));
  link(route,reserve,1); link(reserve,save); link(save,read); link(read,receipt);
  link(receipt,respond('Return receipt',1715,120));
  link(route,respond('Reject invalid request',735,395),2);
  return {name:'Veniaro AI • Project assistant', nodes, connections,
    settings:{executionOrder:'v1',saveDataErrorExecution:'none',saveDataSuccessExecution:'none',
      saveManualExecutions:false,saveExecutionProgress:false}};
}

function terminal() {
  if (!process.stdin.isTTY || !process.stdout.isTTY)
    throw Error('Open Windows Command Prompt (cmd.exe) and run the command there so keys can be hidden.');
  let muted = false;
  const stream = new Writable({write(chunk,enc,done) {
    if (!muted) process.stdout.write(chunk);
    done();
  }});
  const reader = readline.createInterface({input:process.stdin, output:stream, terminal:true, historySize:0});
  reader.on('SIGINT',()=>{reader.close();process.exit(130);});
  return {
    ask(label,secret=false) {
      return new Promise(resolve=>{
        process.stdout.write(label);
        muted = secret;
        reader.question('',value=>{
          muted = false;
          if (secret) process.stdout.write('\n');
          resolve(value.trim());
        });
      });
    },
    close() { reader.close(); }
  };
}

function client(apiKey) {
  if (!/^[!-~]{16,}$/.test(apiKey)) throw Error('A local n8n API key is required. Get it from Settings > n8n API.');
  return async function api(method,route,body) {
    let response;
    try {
      response = await fetch(BASE+'/api/v1/'+route,{
        method, redirect:'error', signal:AbortSignal.timeout(20000),
        headers:{'X-N8N-API-KEY':apiKey,'Content-Type':'application/json'},
        body:body && JSON.stringify(body)
      });
    } catch {
      throw Error('Local request failed. Check that n8n is running on port 5678 and retry.');
    }
    if (!response.ok) {
      let reason = 'Check that the installed n8n version supports this API.';
      if (response.status === 401 || response.status === 403) reason = 'Check your n8n API key and permissions.';
      if (response.status === 404 && route.startsWith('workflows/'))
        reason='Open the requested workflow in n8n. Ensure it has been saved and the workflow ID matches.';
      if (response.status === 409) reason = 'Check n8n for an existing record with this name.';
      throw Error(method+' '+route+' returned HTTP '+response.status+'. '+reason);
    }
    try { return await response.json(); }
    catch { throw Error('Unexpected reply from the local n8n API. Check the port.'); }
  };
}

function requireBlank(target) {
  if (target?.id!==TARGET || target.active || target.activeVersionId || target.isArchived)
    throw Error('The target must match the selected ID and be inactive and unarchived. No workflow was replaced.');
  const owner = target.shared?.find(s=>s.role==='workflow:owner');
  if (owner?.projectId !== PROJECT) throw Error('Unable to verify the selected project. Check the workflow ownership and API permissions.');
  if (!Array.isArray(target.nodes) || target.nodes.length || Object.keys(target.connections??{}).length
    || Object.keys(target.pinData??{}).length || Object.keys(target.staticData??{}).length)
    throw Error('This workflow already has content. It has been left untouched. Review it before importing.');
}

function verifyWorkflow(actual, draft) {
  if (actual.id!==TARGET || actual.active || actual.activeVersionId || actual.nodes.length!==draft.nodes.length
      || !isDeepStrictEqual(actual.connections,draft.connections)
      || !draft.nodes.every(n=>{
        const saved = actual.nodes.find(v=>v.id===n.id && v.name===n.name && v.type===n.type);
        return saved && isDeepStrictEqual(saved.parameters,n.parameters)
          && (!n.credentials || saved.credentials?.httpHeaderAuth?.id===n.credentials.httpHeaderAuth.id);
      }) || !Object.entries(draft.settings).every(([k,v])=>actual.settings?.[k]===v))
    throw Error('The saved version differs from the requested inactive draft. Inspect the workflow in n8n before use.');
}

// The project is optional. Leave customized or shared webhook settings in place.
async function configureProject(file,ask) {
  console.log('The two server settings are in '+file+'. Keep this file private.');
  if (!fs.existsSync('app/api/chat/route.ts') || !fs.existsSync('package.json') ||
      JSON.parse(fs.readFileSync('package.json','utf8')).name!=='veniaro') return;
  const dest = path.resolve('.env.local');
  if (fs.existsSync(dest) && !fs.lstatSync(dest).isFile()) return;
  const current = fs.existsSync(dest)?fs.readFileSync(dest,'utf8'):'';
  const settings = fs.readFileSync(file,'utf8').trim().split(/\r?\n/);
  let updated = current;
  const toAdd=[];
  for (const line of settings) {
    const name=line.split('=')[0];
    const matches=[...current.matchAll(new RegExp('^[ \\t]*(?:export[ \\t]+)?'+name+'[ \\t]*=([^\\r\\n]*)','gm'))];
    if (matches.length) {
      if (matches.length===1) {
        const value = matches[0][1].trim();
        if (value === line.slice(name.length+1)) continue;
        if (['', '""', "''"].includes(value)) {
          updated = updated.replace(new RegExp('^([ \\t]*(?:export[ \\t]+)?'+name+'[ \\t]*=)[^\\r\\n]*','m'),
            (_,prefix)=>prefix+line.slice(name.length+1));
          continue;
        }
      }
      console.log('Existing '+name+' was preserved. Review .env.local and the settings file manually.');
      return;
    }
    toAdd.push(line);
  }
  if (/^\s*(?:export\s+)?N8N_CHAT_MOCK\s*=\s*["']?true/im.test(current)) {
    console.log('Turn off N8N_CHAT_MOCK first. The project file was left untouched.');
    return;
  }
  if (toAdd.length) updated+='\n# Veniaro AI, local n8n\n'+toAdd.join('\n')+'\n';
  if (updated!==current && (await ask('Add missing or blank webhook settings to '+dest+'? [y/N] ')).toLowerCase()==='y') {
    if ((fs.existsSync(dest)?fs.readFileSync(dest,'utf8'):'')!==current) throw Error('.env.local changed during the setup. No settings added.');
    const temp = dest+'.'+crypto.randomUUID()+'.local';
    fs.writeFileSync(temp,updated,{flag:'wx',mode:0o600});
    try {fs.renameSync(temp,dest);} finally { if (fs.existsSync(temp)) fs.unlinkSync(temp); }
    console.log('Saved local settings. Restart npm run dev when ready.');
  }
}

async function install(ask) {
  console.log('Veniaro AI | Local n8n draft\n'+BASE+'/workflow/'+TARGET);
  console.log('Only an empty, unpublished workflow in the selected project can be updated.');
  console.log('Close any other editor for this workflow. Keys are hidden while typing.');
  const api = client(await ask('Local n8n API key (Settings > n8n API): ',true));
  const url='workflows/'+TARGET;
  const original=await api('GET',url);
  const dir=path.join(os.homedir(),'.veniaro-n8n',TARGET);
  const env=path.join(dir,'assistant.env');
  const stateFile=path.join(dir,'setup.json');
  const state=fs.existsSync(stateFile) ? JSON.parse(fs.readFileSync(stateFile,'utf8')) : {};
  if (state.draft && original.nodes?.length) {
    verifyWorkflow(original,state.draft);
    console.log('This draft is already saved and verified. No n8n changes.');
    return configureProject(env,ask);
  }
  requireBlank(original);
  if (state.version && state.version !== original.versionId) throw Error('The empty draft changed after a previous run. Check the local setup files.');
  const model=state.model || (await ask('OpenRouter model ID ['+DEFAULT_MODEL+']: ')) || DEFAULT_MODEL;
  if(!/^[a-zA-Z0-9_.-]+\/[a-zA-Z0-9_.:-]+$/.test(model)) throw Error('Enter a provider/model identifier.');
  let token;
  if (!state.router) {
    token=await ask('Fresh OpenRouter API key: ',true);
    if (!/^sk-or-[A-Za-z0-9_-]{15,}$/.test(token)) throw Error('Enter a valid OpenRouter key.');
  }
  console.log('Creates a local lead table and two n8n Header Auth credentials. No publishing, model calls or messages.');
  if ((await ask('Save to the empty workflow '+TARGET+'? [y/N] ')).toLowerCase()!=='y') {
    console.log('Cancelled without saving.'); return;
  }
  fs.mkdirSync(dir,{recursive:true,mode:0o700});
  const checkpoint=()=>fs.writeFileSync(stateFile,JSON.stringify(state,null,2)+'\n',{mode:0o600});
  if (!state.version) {
    fs.writeFileSync(path.join(dir,'before.json'),JSON.stringify(original,null,2)+'\n',{flag:'wx',mode:0o600});
    state.version=original.versionId;
    state.model=model;
    checkpoint();
  }
  if (!fs.existsSync(env)) {
    if (state.web) throw Error('Local webhook secret file missing. Check '+dir);
    fs.writeFileSync(env,'N8N_CHAT_WEBHOOK_URL='+BASE+'/webhook/'+WEBHOOK+'\nN8N_WEBHOOK_SECRET='+
      crypto.randomBytes(32).toString('hex')+'\n',{flag:'wx',mode:0o600});
  }
  const secret = fs.readFileSync(env,'utf8').match(/^N8N_WEBHOOK_SECRET=([a-f0-9]{64})$/m)?.[1];
  if (!secret) throw Error('Cannot verify the private settings file.');
  if (!state.table) {
    const table=await api('POST','data-tables',{name:TABLE,columns:COLUMNS,projectId:PROJECT});
    if(!table.id || (table.projectId && table.projectId!==PROJECT)) throw Error('Could not verify the data table.');
    state.table={id:table.id}; checkpoint();
    console.log('Created local Data Table.');
  }
  async function createHeader(label,value) {
    const name='Veniaro '+label+' '+TARGET;
    const cred=await api('POST','credentials',{name,type:'httpHeaderAuth',projectId:PROJECT,
      data:{name:'Authorization',value:'Bearer '+value}});
    if (!cred.id) throw Error('Unable to confirm creation of '+label+'.');
    return {id:cred.id,name};
  }
  if (!state.web) {state.web=await createHeader('website',secret);checkpoint();}
  if (!state.router) {state.router=await createHeader('OpenRouter',token);checkpoint();}
  console.log('Prepared n8n credentials.');
  state.draft=workflow(state);
  checkpoint();
  const last=await api('GET',url);
  requireBlank(last);
  if(last.versionId!==original.versionId || last.updatedAt!==original.updatedAt) throw Error('The target changed. Stopped before updating.');
  await api('PUT',url+'?publishIfActive=false',state.draft);
  const saved=await api('GET',url);
  verifyWorkflow(saved,state.draft);
  console.log('Verified the unpublished draft with '+saved.nodes.length+' nodes.\n'+BASE+'/workflow/'+TARGET);
  console.log('You can now revoke the temporary n8n API key. A backup of the empty workflow is in '+dir+'.');
  await configureProject(env,ask);
}

if (require.main===module) {
  if (process.argv[2]==='--export') process.stdout.write(JSON.stringify(workflow(),null,2)+'\n');
  else (async()=>{
    if (Number(process.versions.node.split('.')[0])<20) throw Error('Use Node.js 20 or newer.');
    const ui=terminal();
    try {await install(ui.ask);} finally {ui.close();}
  })().catch(err=>{
    console.error('Setup stopped. '+err.message);
    process.exitCode=1;
  });
}
module.exports={workflow,install,requireBlank,routeRequest,decodeReply,verifyReceipt,verifyWorkflow};
