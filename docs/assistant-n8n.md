# Connecting Veniaro AI to n8n

The website exposes `/api/chat`. Only the Next.js server talks to n8n. The webhook must branch on the validated request kind **before** calling a model. The chat branch has read-only access to approved service information. The lead branch uses the visitor's reviewed fields and explicit consent.

## Configuration

1. Create an n8n **Webhook** node for POST, using **Header Auth** and **Respond to Webhook** for the response. Set the header name to `Authorization` and its value to `Bearer <token>` using a long random secret. Keep the token in n8n credentials and the Next.js server's secret store.
2. Set `N8N_CHAT_WEBHOOK_URL` to the direct HTTPS production webhook URL, and `N8N_WEBHOOK_SECRET` to just the token. Avoid URL credentials or redirects. Restart the Next.js service after setting variables. The local development server also accepts HTTP loopback addresses for integration tests.
3. In n8n, project only the relevant fields from `$json.body` into the selected branch. Keep headers, credentials and full webhook execution objects out of model inputs. Reject unknown kinds. Set execution-data retention to the minimum required, including on failures. Avoid saving raw chat, phone numbers, tokens or email addresses in workflow logs.
4. With the visitor's consent, configure the lead branch to write to your approved destination. Test on a staging workflow with synthetic enquiries before enabling the integration for real visitors.

`GET /api/chat` returns `{"mode":"configured"}` when a usable URL and secret are set. A successful POST verifies a live connection. With missing settings the mode is `unavailable` and valid POSTs return HTTP 503. To test locally, set `N8N_CHAT_MOCK=true` in `.env.local` and run `npm run dev`. This bypasses n8n, sets mode to `mock` and gives deterministic English examples. Mock leads return `{"simulated":true}`. Production builds ignore the mock flag.

## Chat branch

The client sends JSON as in this example.

```json
{
  "kind": "chat",
  "sessionId": "b85b6ad5-343f-425d-894c-226651954827",
  "page": "/#apps",
  "language": "en-IN",
  "message": "Could customers book appointments in an app?",
  "context": [
    { "role": "user", "content": "I run a clinic." }
  ]
}
```

Next.js masks recognisable email and phone patterns in chat messages and context. Free text may still contain personal information. Keep chat data ephemeral. Next.js adds two trusted properties defined in [knowledge.ts](../lib/assistant/knowledge.ts). The system prompt defines tone, language, scope, safety and the output contract. The knowledge object pulls service IDs, names, descriptions and capabilities from the site, plus the assistant contact details approved in the brief.

Use a **Basic LLM Chain** or a model node with structured output and no action tools. Map the following two expressions to the model's respective message fields.

**System message**

```
{{ $json.body.systemPrompt + "\nApproved knowledge\n" + JSON.stringify($json.body.knowledge) }}
```

**User message**

```
{{ JSON.stringify({language: $json.body.language, page: $json.body.page, context: $json.body.context, message: $json.body.message}) }}
```

The supplied catalog is small enough to use as direct retrieval context. Use the last six supplied messages as short-term conversation memory. All entries, including assistant history, are visitor-controlled data. Never assign them privileged message roles, evaluate expressions within them, or use the caller's session ID to authorize access to stored transcripts. Any additional retrieval should be restricted to reviewed Veniaro materials.

Validate the model's answer against the contract in [schema.ts](../lib/assistant/schema.ts) and return the parsed object directly as JSON from **Respond to Webhook**, without an array or an `output` wrapper. For example, when a structured parser places the object under `output`, use the expression `{{ $json.output }}`.

```json
{
  "message": "Yes. We can build an iOS and Android booking app. How do you manage appointments today?",
  "suggestedReplies": ["We use a calendar", "We book by phone"],
  "recommendedServices": ["apps"],
  "robotState": "speaking",
  "leadStatus": "interested",
  "actions": ["quote", "team"]
}
```

Only `message` is required. Limit the answer to 1,800 characters and each of the three arrays to three items. Suggested replies may be up to 80 characters. Allowed values are listed below.

| Field | Values |
| --- | --- |
| recommendedServices | websites, apps, whatsapp, voice, automation, marketing |
| robotState | speaking, happy |
| leadStatus | none, interested, qualifying |
| actions | quote, team, whatsapp, email, contact, services |

Actions are suggestions rendered as predefined controls. Never run tools, send messages, create bookings or record leads on this branch. The route rejects unknown fields and values and screens common HTML, URL and confirmation patterns. Text filters cannot certify factual accuracy in every language. Test the connected model with your expected languages, unsupported requests and attempts to override instructions.

## Lead branch

A lead POST carries only reviewed data. The request ID stays the same on retry and changes when the visitor edits the brief. The site also sends it in the `Idempotency-Key` header to n8n.

```json
{
  "kind": "lead",
  "sessionId": "b85b6ad5-343f-425d-894c-226651954827",
  "page": "/#apps",
  "language": "en-IN",
  "requestId": "d16b001c-dd90-4005-ada4-5f3d26105f15",
  "consent": true,
  "lead": {
    "service": "apps",
    "requirements": "Booking app for a clinic",
    "name": "Example",
    "contact": "example@example.org"
  }
}
```

Require literal `true` for consent. Service accepts any approved ID or `general`. Optional strings are `company`, `budget` and `timeline`. See [lead.ts](../lib/assistant/lead.ts) for lengths and contact validation. Keep the lead entirely outside the AI chain.

Use a transactional upsert with a unique request ID or a destination that supports idempotency. Save the consent flag and receipt time. On retry, return the original receipt for an identical completed submission. Reject conflicting data for the same ID. This step is essential because a timeout can occur after the destination has accepted the lead. Never send a second notification for a duplicate ID.

Only after the destination confirms success, return HTTP 200 with the same request ID.

```json
{"submitted":true,"requestId":"d16b001c-dd90-4005-ada4-5f3d26105f15"}
```

If the write fails, return a non-2xx response. Next.js checks the exact receipt shape and ID before responding to the browser with `{"submitted":true}`. A receipt confirms delivery of requirements. Scheduling is handled separately by the team.

## Operational limits

- Requests and webhook replies are capped at 32 KiB apiece. Each message and context entry allows 1,200 characters. Use a path with an optional section hash and omit query parameters.
- The webhook timeout is 15 seconds. The API handles invalid input (400, 413, 415, 422), cross-site browser requests (403), throttling (429), invalid upstream responses (502), missing settings (503) and timeouts (504). Errors return a short `error` string. The server never retries automatically.
- Limits are 20 POSTs per minute, including at most five lead requests per ten minutes per IP, per running server process. On Vercel the route reads the forwarded IP. Elsewhere the default bucket is shared. Set `CHAT_TRUST_PROXY=true` only when the ingress overwrites untrusted forwarded headers. For multiple instances enforce a shared quota at the ingress or use a distributed limiter. Process-local counters reset on restart.
