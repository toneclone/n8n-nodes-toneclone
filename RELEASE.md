# Publishing and verification

Use the [submission guide](https://docs.n8n.io/connect/create-nodes/deploy-your-node/submit-community-nodes/) and [verification guidelines](https://docs.n8n.io/connect/create-nodes/build-your-node/reference/verification-guidelines/).

1. Check [Creator Portal → Nodes](https://creators.n8n.io/nodes) for an existing record before submitting. Resolve a conflict with n8n before proceeding. Do not duplicate or rename the package.
2. Before release, verify discovery and automatic registration on a fresh installation without supplying a client ID. Check OAuth consent, dropdowns, refresh and disconnect. Keep API keys as the default. Then run the meeting example on a dedicated test account with a trained voice. Check the key test, persona list, generated text and quota. Confirm the second run is intentional. Avoid using personal accounts for reviewer access.
3. Verify the npm homepage `https://toneclone.ai/n8n/?utm_source=npm&utm_medium=package&utm_campaign=n8n`, the Markdown guide and the workflow download before tagging. Confirm all checks pass on the release commit. After explicit release approval, configure npm Trusted Publisher for package `n8n-nodes-toneclone`, GitHub Actions owner `toneclone`, repository `n8n-nodes-toneclone`, workflow filename `publish.yml`, no environment. No npm token is needed.
4. The candidate already has version 1.1.0. Tag the approved main commit `1.1.0` and push only that tag. Do not run a second version bump. The workflow checks the tag, runs tests, then uses the n8n CLI to lint, build and publish with provenance.
5. Inspect `npm view n8n-nodes-toneclone@1.1.0 version repository.url dist.attestations --json`. Verify the npm provenance link names the public repository, workflow and approved commit. Confirm the website, README and import URLs are live. Compare the tagged workflow with the tested commit. Only after the tag exists, change the website, repository guide and directory links to the verified 1.1.0 tag.
6. After submission approval, choose the official representative option and submit once. Record the receipt, status, any exact rejection and next fix privately. Submit the meeting template separately once the listing permits it. Check its review outcome before submitting additional templates or claiming Cloud support.

## Node submission copy

- Package — n8n-nodes-toneclone
- Service — ToneClone
- Contact — n8n@toneclone.ai
- Organization — https://github.com/toneclone
- Source — https://github.com/toneclone/n8n-nodes-toneclone
- Documentation — https://github.com/toneclone/n8n-nodes-toneclone#readme
- Website — https://toneclone.ai/n8n/?utm_source=n8n&utm_medium=creator_portal&utm_campaign=n8n

Draft follow-up emails, LinkedIn posts and newsletter introductions in your own writing voice with ToneClone for n8n. Choose a trained persona, add a prompt and optionally include Knowledge Card IDs for context. Review the draft in n8n. Train your voice with writing samples using Upload Text or Upload File.

## First template submission copy

**Draft a follow-up email from meeting notes in your own voice with ToneClone**

Import the workflow from URL and choose a trained ToneClone voice in Draft follow-up. Try the fictional meeting notes first or paste your own. Run the workflow manually to draft one follow-up email. Compare the draft with your notes to check owners, deadlines and open questions. No mailbox access required. One successful run uses one draft.

Use self-hosted n8n with community nodes enabled, a trained ToneClone voice and either a ToneClone API key or OAuth2 on a version with dynamic client registration. Free includes one active API key shared across clients. If the slot is occupied, check your existing connection. Regenerating a key disconnects clients using the old one.

[Setup guide and fictional example](https://toneclone.ai/n8n/?utm_source=n8n&utm_medium=template_directory&utm_campaign=n8n&utm_content=meeting) · [Import workflow](https://raw.githubusercontent.com/toneclone/n8n-nodes-toneclone/e66de1b75acea047df4d822b4385c9c96f176b08/workflows/meeting.json)
