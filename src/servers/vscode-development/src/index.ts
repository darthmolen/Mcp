#!/usr/bin/env node
/**
 * VS Code Extension Development MCP Server
 *
 * Wraps the Microsoft Learn MCP endpoint (https://learn.microsoft.com/api/mcp)
 * with five VS Code extension-specific tools for scoped documentation access.
 *
 * Transports: stdio (default) or streamable-http (--http flag)
 */

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";
import { registerTools } from "./tools.js";
import { disconnectLearnClient } from "./learn-client.js";
import http from "node:http";

const PORT = parseInt(process.env.PORT || "3100", 10);

async function main(): Promise<void> {
  const server = new McpServer({
    name: "vscode-ext-dev",
    version: "1.0.0",
  });

  registerTools(server);

  const useHttp = process.argv.includes("--http");

  if (useHttp) {
    const transport = new StreamableHTTPServerTransport({ sessionIdGenerator: undefined });
    await server.connect(transport);

    const httpServer = http.createServer(async (req, res) => {
      const { pathname } = new URL(req.url ?? "/", `http://localhost:${PORT}`);
      if (pathname === "/mcp") {
        try {
          await transport.handleRequest(req, res);
        } catch (err) {
          console.error("Error handling MCP request:", err);
          if (!res.headersSent) {
            res.writeHead(500);
            res.end("Internal server error");
          }
        }
      } else {
        res.writeHead(404);
        res.end("Not found");
      }
    });

    httpServer.listen(PORT, () => {
      console.error(`VS Code Ext Dev MCP server listening on http://localhost:${PORT}/mcp`);
    });

    const shutdown = async () => {
      await disconnectLearnClient();
      await new Promise<void>((resolve) => httpServer.close(() => resolve()));
      process.exit(0);
    };

    process.on("SIGINT", shutdown);
    process.on("SIGTERM", shutdown);
  } else {
    const transport = new StdioServerTransport();
    await server.connect(transport);
    console.error("VS Code Ext Dev MCP server running on stdio");

    process.on("SIGINT", async () => {
      await disconnectLearnClient();
      process.exit(0);
    });
  }
}

main().catch((err) => {
  console.error("Fatal error:", err);
  process.exit(1);
});
