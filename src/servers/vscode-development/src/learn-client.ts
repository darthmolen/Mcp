/**
 * Client that connects to the Microsoft Learn MCP endpoint
 * (https://learn.microsoft.com/api/mcp) via Streamable HTTP transport.
 */

import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";

const LEARN_MCP_URL = "https://learn.microsoft.com/api/mcp";

let clientInstance: Client | null = null;
let connectionPromise: Promise<Client> | null = null;

/**
 * Returns a connected MCP client to the Microsoft Learn endpoint.
 * Reuses existing connection if available.
 */
export async function getLearnClient(): Promise<Client> {
  if (clientInstance) return clientInstance;
  if (connectionPromise) return connectionPromise;

  connectionPromise = (async () => {
    const client = new Client({
      name: "vscode-ext-dev-mcp-server",
      version: "1.0.0",
    });

    const transport = new StreamableHTTPClientTransport(new URL(LEARN_MCP_URL));
    try {
      await client.connect(transport);
      clientInstance = client;
      return client;
    } catch (err) {
      connectionPromise = null;
      throw err;
    }
  })();

  return connectionPromise;
}

/**
 * Calls a tool on the Microsoft Learn MCP server.
 */
export async function callLearnTool(
  toolName: string,
  args: Record<string, unknown>,
): Promise<unknown> {
  const client = await getLearnClient();
  const result = await client.callTool({ name: toolName, arguments: args });
  return result;
}

/**
 * Disconnect the client (for clean shutdown).
 */
export async function disconnectLearnClient(): Promise<void> {
  if (clientInstance) {
    await clientInstance.close();
    clientInstance = null;
  }
}
