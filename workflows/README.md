# Drafts for human review

Use self-hosted n8n with community packages enabled. Install `n8n-nodes-toneclone` under **Settings → Community Nodes** and restart if the node is missing. These examples were tested with the 1.0.4 candidate on n8n 1.107.3 and a simulated API. Cloud availability is unconfirmed.

## Meeting notes to a follow-up

1. Download [meeting.json](meeting.json) using GitHub’s **Download raw file**. Open a new workflow in n8n, choose **… → Import from File** and select it. Leave it inactive.
2. In [ToneClone](https://app.toneclone.ai/personas?utm_source=n8n&utm_medium=template&utm_campaign=meeting), train or choose a voice you have permission to use. Copy its persona ID into the blank **personaId** field in **Meeting notes**. Alternatively, replace the persona expression in **Draft follow-up** with a fixed selection from the dropdown after connecting.
3. Create a [ToneClone API key](https://app.toneclone.ai/api-keys?utm_source=n8n&utm_medium=template&utm_campaign=meeting). Free includes one connected client/API key and 15 drafts per month. Save the key only in an n8n **ToneClone API** credential. Keep the default API URL. Attach that credential to **Draft follow-up** and test it.
4. Keep the fictional notes for the first run. Click **Execute workflow** once. Open **Review before sharing** and compare the draft with the notes. Check each owner, date, uncertainty and price before copying anything into an email. Nothing sends automatically. A successful run uses one draft.

**Before**

> Mina will send the prototype by May 6. Theo will check accessibility by May 9. May 15 is a possible launch date. No price was agreed.

**Example after** (illustrative, wording varies)

> Thanks for meeting. Mina will send the prototype by May 6. Theo will check accessibility by May 9. May 15 is still tentative. We haven’t agreed on a price.

The node returns text in `content`. The review step maps it to `draft` and keeps `notes` and `check` beside it. n8n execution history can retain input and output. Check your retention settings before using real notes.

## Two more examples

Use the same setup with the first Edit Fields node and attach the credential to every ToneClone step.

- [Founder interview → LinkedIn](founder.json) uses **one draft**. The sample takes the first two period-separated statements as candidate angles. For other transcripts, review or manually replace both angle fields with supported facts. Choose angle A or B in **Choose one angle** before running the writing step. Compare the result with the interview and reject invented quotes.
- [Blog → newsletter and X](blog.json) uses **two drafts**. The second node reads the original post directly. Check the separate `newsletter` (40–60 words) and `x` (up to 280 characters) fields for length and factual accuracy. If only X fails, reuse the successful first output before executing the second step.

## Troubleshooting

- **Missing node** — Install the package on your n8n instance before importing.
- **Invalid key** — Test the credential, check its account and confirm an active key is available.
- **Missing voice** — Select a trained persona in the same account. A blank ID stops before generation.
- **Allowance or rate limit** — Check usage and reset time. Keep Retry On Fail off. After a timeout, inspect history before trying again. Replaying a successful step costs another draft. Sample numbers start at 1.
