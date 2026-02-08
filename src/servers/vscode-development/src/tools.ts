/**
 * Tool definitions and handlers for the VS Code Extension Dev MCP server.
 */

import { z } from "zod";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { callLearnTool } from "./learn-client.js";
import {
  VSCODE_API_SCOPES,
  SCOPE_QUERY_PREFIX,
  TOPIC_QUERIES,
  EXTENSION_TYPES,
} from "./scopes.js";

/**
 * Extract text content from an MCP tool result.
 */
function extractText(result: unknown): string {
  if (!result || typeof result !== "object") return String(result);
  const r = result as Record<string, unknown>;
  if (Array.isArray(r.content)) {
    return r.content
      .filter((c: Record<string, unknown>) => c.type === "text")
      .map((c: Record<string, unknown>) => c.text)
      .join("\n\n");
  }
  return JSON.stringify(result, null, 2);
}

export function registerTools(server: McpServer): void {
  // 1. vscode_ext_search_api — Scoped API search
  server.tool(
    "vscode_ext_search_api",
    "Search VS Code extension API documentation with optional scope filtering. " +
      "Scopes: " + VSCODE_API_SCOPES.join(", "),
    {
      query: z.string().describe("Search query for VS Code extension APIs"),
      scope: z
        .enum(VSCODE_API_SCOPES)
        .optional()
        .describe("Optional API scope filter"),
      top: z
        .number()
        .int()
        .min(1)
        .max(20)
        .default(5)
        .describe("Number of results to return (1-20, default 5)"),
    },
    async ({ query, scope, top }) => {
      const scopedQuery = scope
        ? `${SCOPE_QUERY_PREFIX[scope]} ${query}`
        : `vscode extension api ${query}`;

      const result = await callLearnTool("search", {
        query: scopedQuery,
        top,
      });

      return {
        content: [
          {
            type: "text" as const,
            text: extractText(result),
          },
        ],
      };
    },
  );

  // 2. vscode_ext_fetch_doc — Fetch a specific doc page
  server.tool(
    "vscode_ext_fetch_doc",
    "Fetch a specific Microsoft Learn / VS Code documentation page as markdown. " +
      "Provide the full URL (e.g. https://code.visualstudio.com/api/references/vscode-api).",
    {
      url: z
        .string()
        .url()
        .refine((u) => {
          const host = new URL(u).hostname;
          return host.endsWith("microsoft.com") || host.endsWith("visualstudio.com");
        }, "URL must be a microsoft.com or visualstudio.com domain")
        .describe("Full URL of the doc page to fetch"),
    },
    async ({ url }) => {
      const result = await callLearnTool("fetch_page", { url });

      return {
        content: [
          {
            type: "text" as const,
            text: extractText(result),
          },
        ],
      };
    },
  );

  // 3. vscode_ext_search_samples — Code sample search
  server.tool(
    "vscode_ext_search_samples",
    "Search for VS Code extension code samples and examples. " +
      "Optionally filter by programming language.",
    {
      query: z.string().describe("What kind of sample/example to search for"),
      language: z
        .enum(["typescript", "javascript"])
        .default("typescript")
        .describe("Programming language filter"),
      top: z
        .number()
        .int()
        .min(1)
        .max(10)
        .default(5)
        .describe("Number of results (1-10, default 5)"),
    },
    async ({ query, language, top }) => {
      const sampleQuery = `vscode extension sample example ${language} ${query}`;

      const result = await callLearnTool("search", {
        query: sampleQuery,
        top,
      });

      return {
        content: [
          {
            type: "text" as const,
            text: extractText(result),
          },
        ],
      };
    },
  );

  // 4. vscode_ext_search_by_topic — Curated topic queries
  server.tool(
    "vscode_ext_search_by_topic",
    "Search VS Code extension docs by curated topic. " +
      "Topics: " + Object.keys(TOPIC_QUERIES).join(", "),
    {
      topic: z
        .enum(Object.keys(TOPIC_QUERIES) as [string, ...string[]])
        .describe("The topic to search for"),
      refinement: z
        .string()
        .optional()
        .describe("Optional refinement to narrow the topic search"),
      top: z
        .number()
        .int()
        .min(1)
        .max(10)
        .default(5)
        .describe("Number of results (1-10, default 5)"),
    },
    async ({ topic, refinement, top }) => {
      const baseQuery = TOPIC_QUERIES[topic];
      const fullQuery = refinement ? `${baseQuery} ${refinement}` : baseQuery;

      const result = await callLearnTool("search", {
        query: fullQuery,
        top,
      });

      return {
        content: [
          {
            type: "text" as const,
            text: extractText(result),
          },
        ],
      };
    },
  );

  // 5. vscode_ext_get_started — Getting-started guides
  server.tool(
    "vscode_ext_get_started",
    "Get a getting-started guide for a specific type of VS Code extension. " +
      "Types: " + Object.keys(EXTENSION_TYPES).join(", "),
    {
      extensionType: z
        .enum(Object.keys(EXTENSION_TYPES) as [string, ...string[]])
        .describe("The type of extension to get started with"),
    },
    async ({ extensionType }) => {
      const entry = EXTENSION_TYPES[extensionType];

      const result = await callLearnTool("search", {
        query: entry.query,
        top: 5,
      });

      const header = `# Getting Started: ${extensionType}\n\n${entry.description}\n\n---\n\n`;

      return {
        content: [
          {
            type: "text" as const,
            text: header + extractText(result),
          },
        ],
      };
    },
  );
}
