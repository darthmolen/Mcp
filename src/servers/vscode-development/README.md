# vscode-ext-dev-mcp-server

MCP server for VS Code extension development. Wraps the [Microsoft Learn MCP endpoint](https://learn.microsoft.com/api/mcp) with five scoped tools for targeted VS Code extension documentation access.

## Tools

| Tool | Description |
|------|-------------|
| `vscode_ext_search_api` | Semantic search with 16 scope filters (WEBVIEW, TREE_VIEW, LANGUAGE_MODEL, etc.) |
| `vscode_ext_fetch_doc` | Fetch any Microsoft/VS Code doc page as full markdown |
| `vscode_ext_search_samples` | Code sample search with language filtering |
| `vscode_ext_search_by_topic` | Curated queries for 30+ topics (activation events, contribution points, chat participants, etc.) |
| `vscode_ext_get_started` | Complete getting-started guides for 11 extension types |

## Setup

```bash
npm install
npm run build
```

## Usage

### stdio (default)

```bash
node dist/index.js
```

### Streamable HTTP

```bash
node dist/index.js --http
# Listens on http://localhost:3100/mcp (override with PORT env var)
```

### VS Code settings.json

```json
{
  "mcp": {
    "servers": {
      "vscode-ext-dev": {
        "type": "stdio",
        "command": "node",
        "args": ["/path/to/src/servers/vscode-development/dist/index.js"]
      }
    }
  }
}
```

### Claude Code

```bash
claude mcp add --transport stdio vscode-ext-dev node /path/to/src/servers/vscode-development/dist/index.js
```

## Architecture

This server acts as both:
- **MCP Server** (stdio or HTTP) — exposes the 5 tools to your AI agent
- **MCP Client** — connects to `https://learn.microsoft.com/api/mcp` via Streamable HTTP to fetch documentation

```
Agent <--stdio/http--> vscode-ext-dev-server <--streamable-http--> learn.microsoft.com/api/mcp
```
