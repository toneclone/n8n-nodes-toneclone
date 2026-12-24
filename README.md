# ToneClone for n8n

ToneClone for n8n is an [n8n](https://n8n.io/) community node that lets you write with and train ToneClone personas directly from your workflows. Use it to write with AI without sounding like AI - in your unique voice and style, capture new training material, and orchestrate ToneClone alongside the rest of your automation stack.

- **Write content with your persona:** Ask a trained persona to draft emails, posts, documents, and more.
- **Submit new training data:** Upload plain text or binary files (PDF, DOCX, TXT, etc.) to improve a persona.
- **Work with knowledge cards:** Pull structured knowledge into your generations so responses stay accurate.

This repository contains the full source, tests, and packaging assets for the `n8n-nodes-toneclone` npm package.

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

The node uses a single credential type: **ToneClone API**.

1. Sign in to [ToneClone](https://app.toneclone.ai/api-keys?utm_source=n8n&utm_medium=readme) and generate an API key from *Settings → API Keys*.
2. In n8n, open *Credentials → New → ToneClone API*.
3. Paste your API key (`tc_…`) and leave the API URL set to `https://api.toneclone.ai` unless you are targeting a private environment.
4. Click *Test* to verify connectivity with GET `/user`. Free includes one API key and 15 drafts per month.

> Built-in personas are read-only. Upload operations require a persona that you or your team owns.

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

## Usage

### Generate a follow-up email

[Import the meeting workflow](https://github.com/toneclone/n8n-nodes-toneclone/blob/main/workflows/meeting.json) and follow the [setup guide](https://github.com/toneclone/n8n-nodes-toneclone/tree/main/workflows). Set the trained persona ID in Meeting notes and attach your credential. The final step shows `content` beside the original notes for human review. One successful run uses one draft. Nothing sends automatically. Leave retries off and check history after a timeout.

### Upload an existing document for training

1. Fetch or receive a document or writing sample file, ensuring it is stored in the `data` binary property.
2. Add **ToneClone → Upload File**, choose the persona, and set *Input Binary Field* to `data`.
3. ToneClone stores the file, associates it with the persona for training, and returns the resulting file metadata.

## Compatibility

- Tested on self-hosted n8n 1.107.3 with a simulated API. Cloud availability is unconfirmed.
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

- [Manage ToneClone API keys](https://app.toneclone.ai/api-keys?utm_source=n8n&utm_medium=readme)
- [Community nodes guide](https://docs.n8n.io/integrations/community-nodes/using-community-nodes/)
- [Workflow examples and troubleshooting](https://github.com/toneclone/n8n-nodes-toneclone/tree/main/workflows)

## License

MIT - ToneClone
