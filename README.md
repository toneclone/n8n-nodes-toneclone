# ToneClone for n8n

Draft emails and posts in your own writing voice with a trained ToneClone persona. In this self-hosted [n8n](https://n8n.io/) example, paste meeting notes and compare a follow-up email draft with the source. Nothing sends automatically.

**Before importing** — Enable community nodes, train a voice and choose an API key or OAuth2. Free includes one active API key shared across clients. If the slot is occupied, check your existing connection. Regenerating a key disconnects clients using the old one.

[Set up the meeting example](https://github.com/toneclone/n8n-nodes-toneclone/tree/main/workflows) · [Copy workflow URL for Import from URL](https://raw.githubusercontent.com/toneclone/n8n-nodes-toneclone/e66de1b75acea047df4d822b4385c9c96f176b08/workflows/meeting.json)

![n8n output showing the draft, notes and review checklist](https://raw.githubusercontent.com/toneclone/n8n-nodes-toneclone/main/docs/meeting-review.jpg)

*A live ToneClone draft replayed in a local n8n editor with fictional meeting notes.*

## Installation

1. Launch your self-hosted n8n instance with community packages enabled.
2. Open *Settings → Community Nodes* in the editor UI.
3. Add the package name `n8n-nodes-toneclone` and confirm the warning prompt.
4. After installation, search for **ToneClone** in the node palette.

Alternatively, from your self-hosted n8n nodes directory, install and restart n8n:

```bash
npm install --legacy-peer-deps n8n-nodes-toneclone
```

## Credentials

### API key

**ToneClone API** remains the default for new and existing workflows.

1. Sign in to [ToneClone](https://app.toneclone.ai/api-keys?utm_source=github&utm_medium=readme&utm_campaign=n8n) and use an available API key or create one if your plan allows.
2. In n8n, open *Credentials → New → ToneClone API*.
3. Paste your API key (`tc_…`) and leave the API URL set to `https://api.toneclone.ai` unless you are targeting a private environment.
4. Click *Test* to verify connectivity with GET `/user`. Free includes one API key and 15 drafts per month.

> Built-in personas are read-only. Upload operations require a persona that you or your team owns.

### OAuth2

On self-hosted n8n with dynamic client registration, ToneClone 1.1.0 registers the exact callback when you connect. You need neither an API key slot nor a developer account.

1. Select **OAuth2** under **Authentication** and create a **ToneClone OAuth2 API** credential. Leave automatic registration enabled.
2. Click **Connect my account**. Sign in to ToneClone and check the account and full redirect address. Only approve a request you started on your own n8n instance.
3. Select this credential on each ToneClone node. Run a sample and review the draft. OAuth uses ToneClone’s hosted API and your normal draft allowance.

Use HTTPS for your editor, or HTTP on localhost for local testing. Behind a reverse proxy, check that n8n displays the correct external callback ending in `/rest/oauth2-credential/callback`. If you move your editor, disconnect the old grant and reconnect. If your version asks for a client ID or lacks automatic registration, use the API key option or upgrade n8n.

The connection can read account details, plan usage, personas and Knowledge Cards, generate drafts and upload training samples. To revoke it, open [Connected apps](https://app.toneclone.ai/connected-apps) and disconnect the installation. A current token can work for up to one hour. Switching a workflow back to API key leaves the grant in place.

n8n Cloud requires a verified node. A Creator Portal login does not enable installation of an unpublished version. Cloud OAuth has not been validated.

## Operations

### Write with your persona (`resource = query`)

- **Write with Your Persona:** Produce text from a persona using an input prompt.
  - *Persona* – Select or reference a persona ID.
  - *Prompt* – Instruction or writing prompt for ToneClone.
  - *Knowledge Card IDs* (optional) – Enrich the prompt with stored knowledge.

### Training (`resource = training`)

- **Upload Text:** Provide raw text that will be used to train your persona's writing style
  - *Persona* – Target persona to train.
  - *Content* – Writing sample
  - *Filename* – A name for the writing sample

- **Upload File:** Attach an existing binary file from the workflow input.
  - *Persona* – Target persona to train.
  - *Input Binary Field* – Name of the binary property holding the file.

## Use with an AI Agent

In self-hosted n8n 1.107.3, open the AI Agent’s **Tool** connector and search for **ToneClone**. Choose **Write with Your Persona**, set the credential and voice, and review the returned text. Each successful generation uses a draft. The examples below run manually and require no agent.

## Usage

### Generate a follow-up email

[Import the meeting workflow](https://raw.githubusercontent.com/toneclone/n8n-nodes-toneclone/e66de1b75acea047df4d822b4385c9c96f176b08/workflows/meeting.json) and follow the [setup guide](https://github.com/toneclone/n8n-nodes-toneclone/tree/main/workflows). Choose a trained voice in Draft follow-up and attach your credential. The final step maps `content` to `draft` and shows it beside the original notes for human review. One successful run uses one draft. Nothing sends automatically. Leave retries off and check history after a timeout.

### Upload an existing document for training

1. Fetch or receive a document or writing sample file, ensuring it is stored in the `data` binary property.
2. Add **ToneClone → Upload File**, choose the persona, and set *Input Binary Field* to `data`.
3. ToneClone stores the file, associates it with the persona for training, and returns the resulting file metadata.

## Compatibility

- Tested on self-hosted n8n 1.107.3 against the live ToneClone API and test fixtures. Cloud availability is unconfirmed.
- Node is written in TypeScript and compiled to JavaScript by the GitHub Actions release workflow.
- Uses only the built-in `n8n-workflow` peer dependency—no runtime dependencies are bundled.

## Development

```bash
# Install dependencies
npm ci

# Lint and test
npm run lint
npm test -- --runInBand

# Build distributable assets
npm run build
```

## Resources

- [Manage ToneClone API keys](https://app.toneclone.ai/api-keys?utm_source=github&utm_medium=readme&utm_campaign=n8n)
- [Community nodes guide](https://docs.n8n.io/integrations/community-nodes/using-community-nodes/)
- [Workflow examples and troubleshooting](https://github.com/toneclone/n8n-nodes-toneclone/tree/main/workflows)

## License

MIT - ToneClone
