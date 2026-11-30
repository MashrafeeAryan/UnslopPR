# Get started

1. Install Node.js 20+ and the official [Codex CLI](https://developers.openai.com/codex/cli).
2. Run `codex login` and choose ChatGPT sign-in. Your plan must include Codex access.
3. Clone this repository and run `npm run bridge` in its root. Keep the terminal open and copy the pairing token.

## GitHub

Open `chrome://extensions`, turn on Developer mode, click Load unpacked, and choose `extensions/chrome`. Open the extension settings, paste your token, and save. Select code on GitHub and click Unslop.

## VS Code

Run `npm run package:vscode` from the repository root. In VS Code choose Extensions > Install from VSIX and select the generated file under `dist`. Run **Unslop: Pair Local Bridge** and paste the token. Select code and press Ctrl+Alt+U (Cmd+Alt+U on macOS), or hover and click the explanation link.

## Skill

Copy `skills/unslop` to the skills directory supported by your coding assistant and ask it to unslop a selection or diff.

The bridge is a local process, not a hosted inference service. Do not share your pairing token. Restarting it generates a new token unless UNSLOP_TOKEN is set. On Windows, if the CLI is not found, set UNSLOP_CODEX to the path of the native Codex executable, not a .cmd shim.
