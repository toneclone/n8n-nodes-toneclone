# Drafts for human review

Use self-hosted n8n with community packages enabled. Install `n8n-nodes-toneclone` under **Settings → Community Nodes** and restart if the node is missing. These examples were tested with the 1.0.4 candidate on n8n 1.107.3 and a simulated API. Cloud availability is unconfirmed.

Free includes one active API key shared across clients. If the slot is occupied, check your existing connection. Regenerating a key disconnects clients using the old one.

## Draft a follow-up email from meeting notes in your own voice with ToneClone

1. [Train a voice](https://app.toneclone.ai/personas?utm_source=github&utm_medium=guide&utm_content=meeting) and check [API key availability](https://app.toneclone.ai/api-keys?utm_source=github&utm_medium=guide&utm_content=meeting). Free includes 15 monthly drafts.
2. Download [meeting.json](meeting.json) using **Download raw file**. In a new workflow choose **… → Import from File**. Leave it inactive.
3. In **Draft follow-up**, attach a **ToneClone API** credential and test it with the default API URL. Keep the key only in the credential. Choose a trained voice from **Persona Name or ID**.
4. Keep the fictional notes for the first run. Click **Execute workflow** once. Open **Review before sharing** and compare the draft with the notes. Check each owner, date, uncertainty and price before copying anything into an email. Nothing sends automatically. A successful run uses one draft.

**Before**

> Mina will send the prototype by May 6. Theo will check accessibility by May 9. May 15 is a possible launch date. No price was agreed.

**Example after** (illustrative, wording varies)

> Thanks for meeting. Mina will send the prototype by May 6. Theo will check accessibility by May 9. May 15 is still tentative. We haven’t agreed on a price.

The node returns text in `content`. The review step maps it to `draft` and keeps `notes` and `check` beside it. n8n execution history can retain input and output. Check your retention settings before using real notes.

## Experimental examples for testing

Use the same setup with the first Edit Fields node and attach the credential to every ToneClone step.

- [Founder interview → social draft](founder.json) uses **one draft**. Replace both angle fields with exact, distinct excerpts from your transcript. In **Choose one angle**, use `{{ $json.angleA }}` or `{{ $json.angleB }}` for the angle. Compare the result with the interview and reject invented quotes.
- [Blog → newsletter and social copy](blog.json) uses **two drafts**. The second node reads the original post directly. Check the separate `newsletter` (40–60 words) and `x` (up to 280 characters) fields for length and factual accuracy. If only X fails, reuse the successful first output before executing the second step.

## Troubleshooting

- **Missing node** — Install the package on your n8n instance before importing.
- **Invalid key** — Test the credential, check its account and confirm an active key is available.
- **Missing voice** — Select a trained persona in the same account. A blank ID stops before generation.
- **Allowance or rate limit** — Check usage and reset time. Keep Retry On Fail off. After a timeout, inspect history before trying again. Replaying a successful step costs another draft. Sample numbers start at 1.
