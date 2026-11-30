# Troubleshooting

- **Not paired:** Start the bridge, copy its latest token and pair again.
- **Codex failed:** Run codex login, verify your account has Codex access and update the CLI.
- **Port in use:** Set UNSLOP_PORT to another port and match it in both extensions.
- **No GitHub popup:** Use a source file or pull request Files changed page, reload after installing, and select actual code. GitHub can change its HTML structure.
- **Remote VS Code:** The extension host must be able to reach the local bridge; remote workspaces are not supported by default.
- **Slow response:** Select less code. The first Codex request can take several seconds or longer.
