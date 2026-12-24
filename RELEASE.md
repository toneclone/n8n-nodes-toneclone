# Publishing and verification

Use the [submission guide](https://docs.n8n.io/connect/create-nodes/deploy-your-node/submit-community-nodes/) and [verification guidelines](https://docs.n8n.io/connect/create-nodes/build-your-node/reference/verification-guidelines/).

1. Check [Creator Portal → Nodes](https://creators.n8n.io/nodes) for an existing record before submitting. Resolve a conflict with n8n before proceeding. Do not duplicate or rename the package.
2. Before release, run the meeting example on a dedicated test account with a trained voice. Check the key test, persona list, generated text and quota. Confirm the second run is intentional. Avoid using personal accounts for reviewer access.
3. After explicit release approval, configure npm Trusted Publisher for package `n8n-nodes-toneclone`, GitHub Actions owner `toneclone`, repository `n8n-nodes-toneclone`, workflow filename `publish.yml`, no environment. No npm token is needed. Confirm CI is green on the approved commit.
4. The candidate already has version 1.0.4. Tag the approved main commit `1.0.4` and push only that tag. Do not run a second version bump. The workflow checks the tag, runs tests, then uses the n8n CLI to lint, build and publish with provenance.
5. Inspect `npm view n8n-nodes-toneclone@1.0.4 version repository.url dist.attestations --json`. Verify the npm provenance link names the public repository, workflow and approved commit. Confirm the website, README and import URLs are live.
6. After submission approval, choose the official representative option and submit once. Record the receipt, status, any exact rejection and next fix privately. Submit the meeting template separately once the listing permits it. Check its review outcome before submitting additional templates or claiming Cloud support.

## Node submission copy

- Package — n8n-nodes-toneclone
- Service — ToneClone
- Contact — n8n@toneclone.ai
- Organization — https://github.com/toneclone
- Source — https://github.com/toneclone/n8n-nodes-toneclone
- Documentation — https://github.com/toneclone/n8n-nodes-toneclone#readme
- Website — https://toneclone.ai/n8n/?utm_source=n8n&utm_medium=creator_portal

ToneClone drafts text in a selected writing voice. Connect a ToneClone API key, choose a persona and provide a prompt. Optionally include knowledge cards or upload writing samples for training. The meeting example returns a draft and the original notes for human review. It never sends email.

## First template submission copy

**Turn meeting notes into a follow-up in your own voice**

Enter meeting notes and choose a trained ToneClone persona. Run the workflow manually to draft one email. Compare the draft with the source notes, including owners, dates and open questions. One successful run uses one ToneClone draft. No mailbox access is required.

Setup and fictional input are in the [workflow guide](workflows/README.md). Import [meeting.json](workflows/meeting.json) without credentials and connect your own account.
