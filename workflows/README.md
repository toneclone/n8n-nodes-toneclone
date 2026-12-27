# Drafts for human review

In self-hosted n8n, enable community packages and install or update `n8n-nodes-toneclone` under **Settings → Community Nodes**. We tested the meeting draft with OAuth2 on self-hosted n8n 2.48.7 and ToneClone 1.1.0. We haven’t tested n8n Cloud.

## Connect ToneClone

- **OAuth2** on versions supporting dynamic client registration uses no API key slot. Choose **OAuth2** under **Authentication** and create a **ToneClone OAuth2 API** credential. In editors with a single credential picker, choose **Create new credential** and select **OAuth2**. Leave automatic registration enabled. Click **Connect**. Sign in or use **Switch account** before continuing. Check the account, permissions and full callback URL on the approval screen. Choose **Approve** only if the address belongs to your n8n instance. The callback ends in `/rest/oauth2-credential/callback`. If n8n asks for a client ID, update n8n or use an API key.
- **API Key** is the default. Store an [available key](https://app.toneclone.ai/api-keys?utm_source=github&utm_medium=guide&utm_campaign=n8n&utm_content=meeting) only in a **ToneClone API** credential and test it. Free includes one active key. Regenerating it disconnects clients that use it.

If n8n shows **Error fetching options from ToneClone** after **Account connected**, open the menu beside **Persona Name or ID** and choose **Refresh List**. Repeat for **Knowledge Card Names or IDs** if needed. Refreshing a list uses no drafts. You can also close and reopen the node.

## Draft a follow-up email from meeting notes in your own voice with ToneClone

1. [Train a voice](https://app.toneclone.ai/personas?utm_source=github&utm_medium=guide&utm_campaign=n8n&utm_content=meeting). Free includes 15 monthly drafts.
2. In a new workflow choose **… → Import from URL** and paste the [raw meeting workflow link](https://raw.githubusercontent.com/toneclone/n8n-nodes-toneclone/c3a3cb7f972e7e298ae9a8b8eaa60dd897ef88d6/workflows/meeting.json). For a local copy, download [meeting.json](meeting.json) and choose **Import from File**. Leave it inactive.
3. In **Draft follow-up**, select or create the credential you want to use as described above. Check any credential n8n selected automatically. Choose a trained voice from **Persona Name or ID**.
4. Keep the fictional notes for the first run. Click **Execute workflow** once. Open **Review before sharing** and compare the draft with the notes. Check each owner, date, uncertainty and price before copying anything into an email. Nothing sends automatically. A successful run uses one draft.

**Before**

> Mina will send the prototype by May 6. Theo will check accessibility by May 9. May 15 is a possible launch date. No price was agreed.

**Example after** (live example, wording varies)

> Quick follow-up: Mina will send the prototype by May 6, and Theo will check accessibility by May 9. May 15 is a possible launch date. No price was agreed.

The node returns text in `content`. The review step maps it to `draft` and keeps `notes` and `check` beside it. n8n execution history can retain input and output. Check your retention settings before using real notes.

## Experimental examples for testing

Edit the source in the first Edit Fields node. Attach the credential and select the same trained voice under **Persona Name or ID** in every ToneClone step.

- [Founder interview → social draft](founder.json) uses **one draft**. Replace both angle fields with exact, distinct excerpts from your transcript. In **Choose one angle**, use `{{ $json.angleA }}` or `{{ $json.angleB }}` for the angle. Compare the result with the interview and reject invented quotes.
- [Blog → newsletter and social copy](blog.json) uses **two drafts**. The second node reads the original post directly. Check the separate `newsletter` (40–60 words) and `x` (up to 280 characters) fields for length and factual accuracy. If only X fails, reuse the successful first output before executing the second step.

## Troubleshooting

- **Missing node** — Install the package on your n8n instance before importing.
- **Invalid key** — Test the credential, check its account and confirm an active key is available.
- **Missing voice** — Select a trained persona in the same account. A blank ID stops before generation.
- **Allowance or rate limit** — Check usage and reset time. Keep Retry On Fail off. After a timeout, inspect history before trying again. Replaying a successful step costs another draft.
