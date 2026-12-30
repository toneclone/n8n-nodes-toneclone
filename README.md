# ToneClone for n8n

Draft emails and posts in your own writing voice with a trained ToneClone persona. In this [n8n](https://n8n.io/) example, paste meeting notes and compare a follow-up email draft with the source. Nothing sends automatically.

**Before importing** — Enable community nodes and train a voice. With version 1.1.0 or later, you can sign in with [OAuth2](#oauth2) on n8n Cloud and supported self-hosted instances without using an API key slot. [API keys](#api-key) still work and remain the default.

[Set up the meeting example](https://github.com/toneclone/n8n-nodes-toneclone/tree/main/workflows) · [Download meeting.json for Import JSON](https://raw.githubusercontent.com/toneclone/n8n-nodes-toneclone/dcadbf04588b88f9a4cd60937ed3492ddb0ac1fc/workflows/meeting.json)

![n8n output showing the draft, notes and review checklist](https://raw.githubusercontent.com/toneclone/n8n-nodes-toneclone/main/docs/meeting-review.jpg)

*A live ToneClone draft replayed in a local n8n editor with fictional meeting notes.*

## Installation

On n8n Cloud, ask an owner or admin to search for **ToneClone** in the node picker and [install the verified node](https://docs.n8n.io/integrations/community-nodes/installation-and-management/install-verified-community-nodes/). Then follow the [OAuth2 setup](#oauth2).

For manual installation on self-hosted n8n, follow these steps.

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
4. Click *Test* to verify connectivity with GET `/user`. Free includes one active API key and 15 drafts per month. Regenerating a key disconnects clients using the old one.

> Built-in personas are read-only. Upload operations require a persona that you or your team owns.

### OAuth2

On n8n Cloud and self-hosted n8n with dynamic client registration, ToneClone registers the exact callback when you connect. You need neither an API key slot nor a developer account.

1. On Cloud, choose **Connect to ToneClone** or open **setup manually** and change **API Key** to **Automatic (recommended)**. In other editors, choose **OAuth2** under **Authentication** and create a **ToneClone OAuth2 API** credential. In editors with a single credential picker, choose **Create new credential** and select **OAuth2**. Leave automatic registration enabled.
2. Click **Connect**. Sign in or use **Switch account** before continuing. Check the account, permissions and full callback URL on the approval screen. Approve only a connection you started. Cloud uses the shared redirect `https://oauth.n8n.cloud/oauth2/callback`. For self-hosted n8n, verify the address belongs to your instance.
3. Select the connected credential on each ToneClone node and choose your trained voice. OAuth uses ToneClone’s hosted API and your normal draft allowance.

If n8n shows **Error fetching options from ToneClone** after **Account connected**, open the menu beside **Persona Name or ID** and choose **Refresh List**. Repeat for **Knowledge Card Names or IDs** if needed. Refreshing a list uses no drafts. You can also close and reopen the node.

Use HTTPS for your editor, or HTTP on localhost for local testing. Behind a reverse proxy, check that n8n displays the correct external callback ending in `/rest/oauth2-credential/callback`. If you move your editor, disconnect the old grant and reconnect. If your version asks for a client ID or lacks automatic registration, use the API key option or upgrade n8n.

The connection can read account details, plan usage, personas and Knowledge Cards, generate drafts and upload training samples. To revoke it, open [Connected apps](https://app.toneclone.ai/connected-apps) and disconnect the installation. Also choose **Disconnect** in the n8n credential to clear the local connection. A current token can work for up to one hour. Switching a workflow back to API key leaves the grant in place.

We tested OAuth on n8n Cloud with the verified 1.1.1 node. Try the [Zoom, Granola, Gmail, WordPress RSS and founder interview tutorials](https://github.com/toneclone/n8n-nodes-toneclone/tree/main/workflows) with fictional input.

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

In self-hosted n8n 1.107.3, open the AI Agent’s **Tool** connector and search for **ToneClone**. Choose **Write with Your Persona**, set the credential and voice, and review the returned text. Each successful generation uses a draft. The tutorials support manual testing and require no agent.

## Usage

### Generate a follow-up email

[Import the meeting workflow](https://raw.githubusercontent.com/toneclone/n8n-nodes-toneclone/dcadbf04588b88f9a4cd60937ed3492ddb0ac1fc/workflows/meeting.json) and follow the [setup guide](https://github.com/toneclone/n8n-nodes-toneclone/tree/main/workflows). Choose a trained voice in Draft follow-up and attach your credential. The final step maps `content` to `draft` and shows it beside the original notes for human review. One successful run uses one ToneClone draft. Nothing sends automatically. Leave retries off and check history after a timeout.

### Upload an existing document for training

1. Fetch or receive a document or writing sample file, ensuring it is stored in the `data` binary property.
2. Add **ToneClone → Upload File**, choose the persona, and set *Input Binary Field* to `data`.
3. ToneClone stores the file, associates it with the persona for training, and returns the resulting file metadata.

## Compatibility

- Tested on self-hosted n8n 1.107.3 against the live ToneClone API and test fixtures. The Zoom, Granola, Gmail, WordPress RSS and founder interview tutorials also passed on n8n Cloud using OAuth2 and ToneClone 1.1.1.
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
