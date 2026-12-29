# Veniaro AI implementation README

The widget is temporarily hidden. To restore it, import `VeniaroAssistant` from `@/components/assistant/veniaro-assistant` in `app/layout.tsx` and render `<VeniaroAssistant />` after `<Footer />`. The chat API remains available independently. The project uses React 19, TypeScript, CSS modules, Lucide, existing theme tokens and Zod. The chat loads on the first press. Opening a conversation performs a same-origin configuration check. The three WebP layers provide the complete mascot. There is no 3D runtime, voice recording, autoplay, external chat script or additional package to install.

## Run and connect

Use the repository root, a current Node.js LTS release with npm, and localhost or HTTPS. Install from the npm lockfile using `npm ci`. Run `npm run dev` and visit [localhost:3000](http://localhost:3000). The operational contract and worked JSON examples are in [the n8n guide](./assistant-n8n.md).

| Configuration | What the visitor gets |
| --- | --- |
| Webhook credentials absent | “Service guide · AI offline” with local English catalog search, six quick actions, brief preparation, clipboard copy and direct contact options. Free text stays in the tab. |
| Development with `N8N_CHAT_MOCK=true` in .env.local | Clearly labeled deterministic test responses and simulated submissions. Use synthetic details. Production ignores this flag. |
| `N8N_CHAT_WEBHOOK_URL` and `N8N_WEBHOOK_SECRET` set on the server | The connected model handles chat, including language selection. The connected indicator appears after an actual successful chat reply. The workflow must separately handle confirmed lead submissions. |

Configure the n8n Webhook node with Bearer header authentication. Branch by validated request kind, use the approved prompt and catalog only on the chat branch and give the model read-only access. The lead branch must persist each request ID only once and return a matching receipt. The website sends only the six most recent turns of context. Use the supplied content as untrusted short-term history. The assistant API neither sends through Resend nor books appointments.

The site and assistant share **contact@veniaro.com** and [Veniaro WhatsApp](https://wa.me/918799062644). The site's service catalog is the approved scope. Voice AI includes outbound sales, follow-ups, lead qualification, support and bookings.

## Behavior and privacy

- The global layout keeps a conversation and any draft in React memory across minimization and client navigation. Escape and the minus button minimize. Closing a populated conversation requires confirmation. Ending clears this window. Reloading starts a fresh session. Any records already sent are governed by n8n and the receiving service.
- Only a greeting timestamp is stored locally. The first prompt appears after about ten visible seconds when there is room. Section-specific copy follows the visitor's current topic. A general welcome permits at most one additional service prompt after a minute plus a twelve-second dwell. Opening or dismissing stops further suggestions. A seven-day cooldown applies on later visits. For manual retests, clear the local storage key `veniaro:assistant-hint`.
- The launcher uses a 96 px desktop mascot or a 68 px compact version. Controls take priority. In crowded views it tucks into the gutter or the mobile header. A focused site form hides the launcher. WhatsApp sits beside the header actions on both layouts.
- The native dialog manages modal focus. Mobile sizing follows the visual viewport. Keyboard users can Tab through actions, use Enter to submit and Shift+Enter for a new line. Hidden tabs pause mascot animations. Reduced motion uses static expressions.
- Lead collection asks for a service, task, optional budget and timeline, name, optional company, and either email or WhatsApp. Review and edit precede a separate consent checkbox. Editing clears consent. Only the submit action sends the structured brief. Retries preserve the same request ID until a field changes. Offline handoff requires the visitor to copy or share the brief.
- Use a trusted proxy that overwrites forwarding headers if enabling `CHAT_TRUST_PROXY`. On multiple instances add a shared rate limiter at the gateway. Review workflow retention, language quality and prompt-injection defenses against the actual model before accepting real enquiries. Keep credentials out of every NEXT_PUBLIC variable.

## Files and extension points

Paths are relative to the repository root.

| Modified | Purpose |
| --- | --- |
| app/layout.tsx | Application shell where the widget can be restored |
| components/layout/header.tsx | Keep the compact WhatsApp shortcut accessible on desktop |
| .env.example | Document server settings, test opt-in and proxy configuration |

| Created | Purpose |
| --- | --- |
| components/assistant/veniaro-assistant.tsx and launcher.module.css | Launch, position, dismiss, minimize and lazy-load the panel |
| components/assistant/robot-mascot.tsx and robot.module.css | Typed state vocabulary, reusable figure, blinking, poses and signals |
| components/assistant/chat-panel.tsx and panel.module.css | Accessible dialog, messages, actions, status and retries |
| components/assistant/chat-client.ts and service-guide.ts | Same-origin transport and offline service lookup |
| components/assistant/lead-qualification.tsx and lead.module.css | Project brief, edit, consent, manual handoff and receipts |
| app/api/chat/route.ts | Server-only authentication, request limits, timeout, mock and validation |
| lib/assistant/types.ts, schema.ts and lead.ts | Shared contracts and validators |
| lib/assistant/knowledge.ts | System prompt and service facts sourced from constants/content.ts and constants/services.ts |
| public/assistant/head.webp, body.webp and arm.webp | Transparent mascot layers |
| docs/assistant-n8n.md and docs/veniaro-ai.md | Integration contract and this handoff |

## Mascot assets

The supplied reference guided a custom, layered rendering. Keep each image transparent and tightly cropped. Use a blank glossy visor for the CSS LEDs, a seated body with the black V and left arm attached, and a separate raised right arm with its shoulder pivot near 20% across and 82% down. Current sizes are 332 × 240, 262 × 197 and 124 × 141 px respectively. Export transparent WebP at approximately 3× display scale. Keep aspect ratios and crop boundaries or adjust the anchors in robot.module.css. All poses reuse these three assets. The open panel uses a full avatar plus a face-only message variant. A future Rive rig or 3D model could replace RobotMascot behind its existing state prop.

## Deployment

1. Set up a separate staging workflow and its credentials as described in [the integration guide](./assistant-n8n.md). Restart the server after configuration changes.
2. Run `npm ci`, `npm run typecheck`, `npm run lint`, `npm run build` and `npm start`. Use a Node-capable Next.js host that supports a webhook wait of at least 15 seconds plus processing time. The API requires a server runtime.
3. Check GET /api/chat, send a staging question, verify multilingual replies, and process one synthetic consented brief through the actual destination. Retry the same ID to verify deduplication. Confirm that a failed write offers a retry and that only a matching receipt reports success.
4. Obtain approval before publishing. Configure production secrets on the hosting service, activate the production workflow, release the reviewed commit and verify contact links, availability and a controlled enquiry. To switch to the local guide, clear the webhook settings and restart. To remove the widget, revert the assistant commit.

## Verification

The following checks ran in the Linux workspace. Browser checks used Chromium with Playwright. Use synthetic data for any repeat of the contact or brief flows.

| Check | Result |
| --- | --- |
| `npm run typecheck`, `npm run lint`, `npm run build` | Passed. Next.js 15 warns that `next lint` is deprecated. |
| Responsive layout | Tested 12 viewport sizes from 320 × 568 to 1440 × 900, including landscape. Checked the launcher across 12 page positions, header controls, dialog bounds and the mobile menu. In crowded mobile sections, the launcher shares the fixed header above scrolled content. |
| Accessibility and animation | Observed idle, greeting, hover, peeking, listening, thinking, speaking, happy, working and error states. Checked Tab navigation, Enter, Escape, focus restoration, reduced motion and dismissal across reloads. |
| Conversation | Checked the unconfigured guide, simulated configured and mock replies, retry, quick actions, minimizing with a draft, history, and ending a conversation. Offline questions produced no chat POST. |
| Lead qualification | Checked skipped fields, edits, consent reset, review, a simulated receipt, failed confirmation and retry with the same request ID. |
| API | Ran the route against a local test webhook. Checked authentication, contact masking, invalid and oversized requests, missing consent, rejected actions and mismatched receipts. Verified HTTP 429 above 20 requests per minute or five leads per ten minutes, and HTTP 504 after a 15-second webhook timeout. |
| Site regression | Checked navigation, WhatsApp and email links, the booking demo, FAQ, audio, three marketing videos, and contact validation with a simulated submission. Checked for horizontal overflow on eight touch layouts. |

### Initial download

One cold local production-build run per viewport at 1366 × 865 and 390 × 844, compared with the site at `61b7fe5`. Both sizes showed the same increase in encoded resource bodies before opening chat.

| Resource | Before, bytes | After, bytes | Added, bytes |
| --- | ---: | ---: | ---: |
| JavaScript | 203,324 | 207,130 | 3,806 |
| CSS | 16,726 | 18,913 | 2,187 |
| Mascot WebP layers | 0 | 35,864 | 35,864 |
| Total for these resources | 220,050 | 261,907 | 41,857 |

Initial cumulative layout shift was zero on both runs. After the greeting it was below 0.000001 on desktop and zero on mobile. These are single-run lab observations. Real-device performance, physical mobile keyboards, screen readers, Safari and Firefox still need validation. Live n8n, model responses in different languages, real lead storage, deduplication at the destination and notification delivery remain unverified until the workflow is connected.
