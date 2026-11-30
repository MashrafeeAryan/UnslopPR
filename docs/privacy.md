# Privacy

Unslop sends selected code, nearby lines, and available context to the local bridge only when you request an explanation. Codex then processes that context under your existing account and its data controls. Do not submit secrets or code you lack permission to share.

The bridge listens only on 127.0.0.1, uses a pairing token, and caches answers in memory. It creates temporary schema and output files and removes them after a request. It does not read your ChatGPT credentials. Codex may retain its own logs according to its configuration.

The browser token is stored in local extension storage; VS Code uses SecretStorage. Local malware or a compromised browser is outside this protection. Disconnect or restart the bridge to revoke access. Unslop is not a security review or proof of comprehension.
