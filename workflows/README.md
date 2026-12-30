# Drafts for human review

On n8n Cloud or self-hosted n8n, ask an owner or admin to [install the verified ToneClone node](https://docs.n8n.io/integrations/community-nodes/installation-and-management/install-verified-community-nodes/). These examples support n8n Cloud with OAuth2 and `n8n-nodes-toneclone` 1.1.1.

Download the JSON for your tutorial. In a new workflow, choose **More actions → Import JSON** and select the file. Leave the workflow unpublished. Run the fictional example before using any material you have permission to share. Inputs and drafts may appear in execution history.

## Connect ToneClone

- **OAuth2** uses no API key slot. Choose **Connect to ToneClone** or **setup manually → API Key → Automatic (recommended) → Connect**. Check any credential the editor selected automatically. Only approve a sign-in you started. Check the account and permissions. On Cloud, verify the shared redirect `https://oauth.n8n.cloud/oauth2/callback`. On self-hosted n8n, verify your own instance URL ending in `/rest/oauth2-credential/callback`.
- **API Key** is the default. Store an [available key](https://app.toneclone.ai/api-keys?utm_source=github&utm_medium=guide&utm_campaign=n8n&utm_content=meeting) only in a **ToneClone API** credential and test it. Free includes one active key. Regenerating it disconnects clients that use it.

If n8n shows **Error fetching options from ToneClone** after **Account connected**, open the menu beside **Persona Name or ID** and choose **Refresh List**. Repeat for **Knowledge Card Names or IDs** if needed. Refreshing a list uses no drafts. You can also close and reopen the node.

## Draft a follow-up email from pasted meeting notes with ToneClone

Review a draft in n8n without connecting a mailbox or a meeting provider. Pasted notes remain in the saved workflow and may appear in exports and execution history. Remove private content before sharing.

1. [Train a voice](https://app.toneclone.ai/personas?utm_source=github&utm_medium=guide&utm_campaign=n8n&utm_content=meeting). Free includes 15 monthly drafts.
2. Download [meeting.json](meeting.json). In a new workflow choose **More actions → Import JSON** and select the file. Leave it unpublished.
3. In **Draft follow-up**, select or create the credential you want to use as described above. Check any credential n8n selected automatically. Choose a trained voice from **Persona Name or ID**.
4. Keep the fictional notes for the first run. Click **Execute workflow** once. Open **Review before sharing** and compare the draft with the notes. Check each owner, date, uncertainty and price before copying anything into an email. Nothing sends automatically. A successful run uses one draft.

**Before**

> Mina will send the prototype by May 6. Theo will check accessibility by May 9. May 15 is a possible launch date. No price was agreed.

**Example after** (live example, wording varies)

> Quick follow-up: Mina will send the prototype by May 6, and Theo will check accessibility by May 9. May 15 is a possible launch date. No price was agreed.

The node returns text in `content`. The review step maps it to `draft` and keeps `notes` and `check` beside it. n8n execution history can retain input and output. Check your retention settings before using real notes.

## Draft a LinkedIn post from a founder interview

[Download founder.json](founder.json) · One ToneClone draft per successful run

1. Set the credential and trained voice in **Draft LinkedIn post**. Execute the sample and compare `draft`, `source` and `chosenExcerpt` in **Review before sharing**. The team moved the workshop. The selected passage says nothing about attendance.
2. In **Identify two angles**, change “Twelve” to “Twenty” in angle B only. Run again. **Fix interview excerpts** should stop the workflow before drafting, even with angle A selected. Restore “Twelve”.
3. To use your own interview, replace the transcript and both excerpts together. Both passages are checked so either can be selected safely. In **Choose one angle**, keep **Expression** mode and set `angle` to `{{ $json.angleA }}` or `{{ $json.angleB }}`. Verify team credit and get the founder’s approval before posting. You review text in n8n without a LinkedIn connection. Remove the full transcript from the saved workflow before sharing exports and check execution history for sensitive material.

## Draft newsletter intros and X posts from WordPress RSS feeds with ToneClone

[Download blog.json](blog.json) · Two ToneClone drafts per article

1. Select the same credential and trained voice in **Newsletter intro** and **Post for X**. Check both actions before running. A successful introduction still uses a draft if the X action fails. Both prompts use the original article. No WordPress API, newsletter or X connection is needed.
2. Compare `newsletter` and `x` with `source`. The walk is new, and the orchard opened in 2018. Verify Saturday at 10 am and the north gate.
3. Check `newsletterWords` against the 45–55 word target and `xCharacters` against the goal of fewer than 280 characters. These are estimates based on whitespace and JavaScript string length. Check links and emoji in X before posting.
4. Replace the sample feed in **New RSS post** with a trusted, public, full-text RSS URL without tokens such as your WordPress site’s `/feed/`. The manual test reads the first item. Once published, the trigger checks hourly for newly dated articles. The sample feed is static.
5. Inspect **Check article**. It prefers full WordPress content and stops the batch for articles outside 180–8,000 characters or with common truncation markers. One invalid item stops the entire batch. An unmarked excerpt can still pass. Check for undecoded punctuation such as `&#8217;` and avoid sharing execution logs containing feed content. Compare against the original. The workflow never fetches article links.
6. Review scheduled output in execution history. If only the X step fails, keep the introduction and inspect the error before retrying. Reruns can duplicate drafts.

## Save Gmail reply drafts in your own voice with ToneClone

[Download gmail.json](gmail.json) · One ToneClone draft per accepted message

1. Connect the same Gmail account to **Selected Gmail messages** and **Save Gmail draft**. Keep Simplify off and choose a trained voice in **Draft reply**.
2. Send yourself a fictional plain-text email with `TCReplyLab8472` in its subject and no attachments. Run once. Look in Gmail Drafts and check the original thread, recipient and wording. Nothing sends automatically. Repeating the test may create a second draft.
3. **Screen mail** skips common mailing lists, automated senders, ambiguous recipients and empty or oversized bodies. Reply-To takes precedence over From. Verify it before sending. A skipped message produces no output. Messages without plain text or over 5,000 characters are skipped. ToneClone receives the accepted body, including quoted messages from other people. The trigger can store message metadata and content in n8n execution history.
4. Before enabling hourly checks, replace the test search with a narrow rule such as `in:inbox label:reply-queue -has:attachment -from:me`. This excludes your own messages, so keep the original filter for the self-email test. Apply the label on arrival with a Gmail filter. Only include messages you have permission to process. Check every draft for assumptions and commitments.

## Draft follow-up emails in Gmail from Zoom or Granola

**Try either workflow without a paid Zoom or Granola account.** Select the fictional meeting to turn sample decisions and action items into a real Gmail draft in your writing style. Both workflows leave recipients blank. Nothing sends automatically.

- [Download the Zoom AI Companion workflow](zoom.json) to work from meeting summaries.
- [Download the Granola workflow](granola.json) to work from meeting notes.
- [Use pasted notes instead](meeting.json) if you want to review an email body in n8n without connecting Gmail.

### Test with fictional notes

The sample runs on n8n Cloud used ToneClone 1.1.1 and Gmail. No Zoom or Granola credentials were connected. Live meeting retrieval and scheduled polling remain unverified.

1. Import one template. Connect Gmail in **Create unsent draft** and choose a trained ToneClone voice in **Write follow-up**. Leave both provider HTTP Request nodes unconfigured and keep the workflow unpublished.
2. Open the trigger menu beside **Execute** and choose **From Try fictional meeting** once. This selection can start the run immediately. This path bypasses the provider. It uses one ToneClone draft and creates one real, editable Gmail draft. Check that Saturday stays tentative in the Zoom sample or May 15 stays tentative in the Granola sample.
3. Open **Review in Gmail** to see the draft ID and subject. Compare the Gmail draft against **Fictional summary**. Check Mina’s Friday deadline or Theo’s May 9 deadline. Repeat with one changed date to see which details carry through. Each run creates another draft.

### Connect a meeting provider for scheduled runs

Configure both HTTP Request nodes with the same provider credential from n8n’s credential store. Review titles before using **Hourly check**. Only mark meetings you can share by starting their titles with `[Follow-up] ` including the space. Treat this marker as a filter, never as proof of consent. Restrict account access to trusted sources. The list request reads metadata for all accessible results in the window. Detail responses and execution history may contain private information.
4. Test the list and selection nodes with a fictional source first. Verify that only the intended ID passes. Check the detail response and draft against that source. Choose recipients yourself after checking commitments, dates and sensitive content.

### Zoom AI Companion

Use a licensed host with meeting summaries enabled. Create a user-managed [Zoom OAuth app](https://developers.zoom.us/docs/integrations/oauth/) with `meeting:read:list_summaries` and `meeting:read:summary`. Register the redirect URL shown in the n8n OAuth2 credential. Choose Authorization Code, authorization URL `https://zoom.us/oauth/authorize`, token URL `https://zoom.us/oauth/token` and Header authentication. Enter the app credentials and connect as the host. Use this credential in both HTTP Request nodes.

The [Zoom API](https://developers.zoom.us/docs/api/meetings/) lists summaries created in the last 24 hours. Mark the meeting topic before the meeting. The workflow uses the occurrence UUID so recurring meetings stay separate. It prefers the Markdown summary and falls back to legacy overview and action fields.

### Granola

Create a [Granola personal API key](https://docs.granola.ai/introduction) with the smallest scope that can list and read the intended notes. Business or Enterprise access is required. A Notes by ID key cannot list notes. Create a Header Auth credential with name `Authorization` and value `Bearer YOUR_KEY`. Use it in both HTTP Request nodes.

The workflow [lists notes](https://docs.granola.ai/api-reference/list-notes) updated in the last 24 hours and [reads each marked note](https://docs.granola.ai/api-reference/get-note) without requesting transcripts. It uses the generated Markdown summary or plain text. Check that updates appear in the list before relying on the schedule.

### Scheduling and retries

The hourly trigger runs at five minutes past the hour once published. The first check can include the preceding day. More than one page of results (page size 30) stops the run before drafting, even if only one meeting has the prefix. Narrow the source or implement pagination for larger accounts. A missing or blank summary is skipped without marking that meeting as saved. Other meetings continue. A later poll can pick it up while it is still in the source window. Summaries over 8,000 characters stop the batch before drafting.

Successful scheduled runs track saved IDs in workflow static data for 30 days. An edit to an already processed ID during this period will be skipped. Manual runs, overlapping executions and failures after a partial save can produce duplicate drafts. Check Gmail before retrying. Use execution history to investigate failures.

## Troubleshooting

- **Missing node** — Install the package on your n8n instance before importing.
- **Invalid key** — Test the credential, check its account and confirm an active key is available.
- **Missing voice** — Select a trained persona in the same account. A blank ID stops before generation.
- **Allowance or rate limit** — Check usage and reset time. Keep Retry On Fail off. After a timeout, inspect history before trying again. Replaying a successful step costs another draft.
