# Architecture

Both clients send a bounded selection to the same loopback HTTP bridge. The core normalizes context, assembles the prompt, validates structured answers, and caches identical requests. The bridge calls the official Codex CLI with a read-only sandbox and ephemeral execution. The extensions render the answer as text.

GitHub context comes from visible rendered source and diff lines. VS Code adds nearby source and same-workspace symbol definitions. Neither client claims full repository analysis. The portable skill describes the same explanation format for assistants that support skills independently.

The CLI manages authentication; no unofficial ChatGPT endpoint is used. This project is not affiliated with OpenAI.
