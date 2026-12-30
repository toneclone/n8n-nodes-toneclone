# Publishing and verification

Use the [submission guide](https://docs.n8n.io/connect/create-nodes/deploy-your-node/submit-community-nodes/) and [verification guidelines](https://docs.n8n.io/connect/create-nodes/build-your-node/reference/verification-guidelines/).

1. Version [1.1.0](https://www.npmjs.com/package/n8n-nodes-toneclone/v/1.1.0) was [published with provenance](https://github.com/toneclone/n8n-nodes-toneclone/actions/runs/52061439370). Keep the existing tag. Documentation updates do not require a new node release.
2. Check the public README, website, Markdown guide and import link. The current workflow links pin the updated instructions. All executable steps match 1.1.0.
3. Check [Creator Portal → Nodes](https://creators.n8n.io/nodes) for an existing record. Resolve conflicts before proceeding. If reviewers need access, arrange a separate test account with a trained voice and draft allowance. Never include secrets or internal test accounts in public copy.
4. Only with submission approval, submit the package once as ToneClone’s official representative. Keep the receipt and review feedback private. Submit the meeting template separately after eligibility and approval. Keep the other two examples for later review. Cloud OAuth remains untested.

## Node submission copy

- Package — n8n-nodes-toneclone
- Service — ToneClone
- Contact — n8n@toneclone.ai
- Organization — https://github.com/toneclone
- Source — https://github.com/toneclone/n8n-nodes-toneclone
- Documentation — https://github.com/toneclone/n8n-nodes-toneclone#readme
- Website — https://toneclone.ai/n8n/?utm_source=n8n&utm_medium=creator_portal&utm_campaign=n8n

Draft follow-up emails, LinkedIn posts and newsletter introductions in your own writing voice with ToneClone for n8n. Sign in with OAuth2 on n8n Cloud or supported self-hosted instances or use an API key. Choose a trained persona, enter a prompt and optionally add Knowledge Cards for context. Review the draft in n8n. Use Upload Text or Upload File to add writing samples for training.

## Reviewer setup notes

Tested on self-hosted n8n 2.48.7 with ToneClone 1.1.0. Choose **OAuth2** under **Authentication** and create a **ToneClone OAuth2 API** credential. In editors with a single credential picker, choose **Create new credential** and select **OAuth2**. Leave automatic registration enabled. Click **Connect**. Sign in or use **Switch account** before continuing. Check the account, permissions and full callback URL on the approval screen. Choose **Approve** only if the address belongs to your n8n instance. Automatic registration uses the callback shown by n8n and needs no API key slot. API Key remains the default for existing workflows.

If n8n shows **Error fetching options from ToneClone** after **Account connected**, open the menu beside **Persona Name or ID** and choose **Refresh List**. Repeat for **Knowledge Card Names or IDs** if needed. Refreshing a list uses no drafts. You can also close and reopen the node.

## First template submission copy

**Draft a follow-up email from pasted meeting notes with ToneClone**

Paste notes from any meeting to draft a follow-up in your writing style. Compare the email body with the original notes in n8n. Check the owners, deadlines, tentative launch date and unresolved price. The workflow stops at review and requires no mailbox. One successful run uses one ToneClone draft.

1. Install `n8n-nodes-toneclone` using the verified node picker on n8n Cloud or self-hosted n8n. Tested on self-hosted n8n 2.50.20 with ToneClone 1.1.1. Train a voice in ToneClone.
2. Choose **More actions → Import JSON** and select the downloaded file. Open **Draft follow-up**. Choose **Connect to ToneClone** for OAuth2. Check the account and callback before approving. Alternatively, use **ToneClone API** with an API key.
3. Choose your voice in **Persona Name or ID**. If the list shows an error after sign-in, choose **Refresh List** in the field menu. Repeat for **Knowledge Card Names or IDs** if needed.
4. Click **Execute workflow** once. Compare the draft with the notes in **Review before sharing** before using your own notes.

[Setup guide and fictional example](https://toneclone.ai/n8n/?utm_source=n8n&utm_medium=template_directory&utm_campaign=n8n&utm_content=meeting) · [Import workflow](https://raw.githubusercontent.com/toneclone/n8n-nodes-toneclone/dcadbf04588b88f9a4cd60937ed3492ddb0ac1fc/workflows/meeting.json)
