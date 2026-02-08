/**
 * VS Code extension API scope filters for targeted documentation search.
 */

export const VSCODE_API_SCOPES = [
  "WEBVIEW",
  "TREE_VIEW",
  "LANGUAGE_MODEL",
  "CHAT_PARTICIPANT",
  "COMMANDS",
  "WORKSPACE",
  "DEBUG",
  "EXTENSIONS",
  "LANGUAGES",
  "NOTEBOOKS",
  "SCM",
  "TASKS",
  "TESTING",
  "WINDOW",
  "AUTHENTICATION",
  "FILE_SYSTEM",
] as const;

export type VSCodeAPIScope = (typeof VSCODE_API_SCOPES)[number];

/**
 * Mapping from scope to documentation search query prefixes.
 */
export const SCOPE_QUERY_PREFIX: Record<VSCodeAPIScope, string> = {
  WEBVIEW: "vscode webview api",
  TREE_VIEW: "vscode TreeView TreeDataProvider api",
  LANGUAGE_MODEL: "vscode language model api lm",
  CHAT_PARTICIPANT: "vscode chat participant api",
  COMMANDS: "vscode commands api registerCommand",
  WORKSPACE: "vscode workspace api configuration",
  DEBUG: "vscode debug api debugger",
  EXTENSIONS: "vscode extensions api",
  LANGUAGES: "vscode languages api provider",
  NOTEBOOKS: "vscode notebook api",
  SCM: "vscode source control api scm",
  TASKS: "vscode tasks api",
  TESTING: "vscode testing api test",
  WINDOW: "vscode window api editor",
  AUTHENTICATION: "vscode authentication api",
  FILE_SYSTEM: "vscode file system api",
};

/**
 * Curated topic queries for vscode_ext_search_by_topic.
 */
export const TOPIC_QUERIES: Record<string, string> = {
  "activation-events": "VS Code extension activation events onLanguage onCommand",
  "contribution-points": "VS Code extension contribution points package.json contributes",
  "extension-manifest": "VS Code extension manifest package.json",
  "webview-api": "VS Code webview panel api postMessage",
  "webview-views": "VS Code webview view provider sidebar",
  "custom-editors": "VS Code custom editor provider api",
  "tree-views": "VS Code tree view TreeDataProvider",
  "language-features": "VS Code language features provider completion hover",
  "language-server-protocol": "VS Code language server protocol LSP",
  "debug-adapter": "VS Code debug adapter protocol DAP",
  "testing-api": "VS Code testing API test controller",
  "notebook-api": "VS Code notebook controller renderer",
  "scm-api": "VS Code source control management SCM provider",
  "task-provider": "VS Code task provider custom task",
  "file-system-provider": "VS Code file system provider virtual documents",
  "authentication-provider": "VS Code authentication provider session",
  "chat-participants": "VS Code chat participant language model API",
  "language-model-api": "VS Code language model API copilot extensibility",
  "commands": "VS Code commands register execute",
  "menus-keybindings": "VS Code menus keybindings contribution",
  "status-bar": "VS Code status bar item",
  "output-channel": "VS Code output channel logging",
  "virtual-documents": "VS Code virtual documents text content provider",
  "workspace-edit": "VS Code workspace edit refactoring",
  "diagnostics": "VS Code diagnostics API error warning",
  "code-actions": "VS Code code actions quick fix refactor",
  "color-theme": "VS Code color theme extension",
  "icon-theme": "VS Code icon theme extension",
  "product-icon-theme": "VS Code product icon theme",
  "snippets": "VS Code snippets extension contribution",
  "extension-guidelines": "VS Code extension UX guidelines best practices",
  "publishing": "VS Code extension publishing marketplace vsce",
  "bundling": "VS Code extension bundling webpack esbuild",
};

/**
 * Getting-started guides for vscode_ext_get_started.
 */
export const EXTENSION_TYPES: Record<string, { description: string; query: string }> = {
  "hello-world": {
    description: "Basic Hello World extension — your first extension",
    query: "VS Code your first extension hello world tutorial",
  },
  webview: {
    description: "Webview-based extension with custom HTML/CSS/JS UI",
    query: "VS Code webview extension guide tutorial",
  },
  "tree-view": {
    description: "Custom tree view in the sidebar/explorer",
    query: "VS Code tree view extension guide tutorial",
  },
  "language-support": {
    description: "Language features: syntax highlighting, completions, hover",
    query: "VS Code language extension guide syntax highlighting",
  },
  "language-server": {
    description: "Full Language Server Protocol (LSP) extension",
    query: "VS Code language server extension guide LSP",
  },
  debugger: {
    description: "Debug Adapter Protocol extension",
    query: "VS Code debugger extension guide debug adapter",
  },
  "custom-editor": {
    description: "Custom editor for non-text file types",
    query: "VS Code custom editor extension guide",
  },
  notebook: {
    description: "Notebook controller or renderer extension",
    query: "VS Code notebook extension guide",
  },
  "chat-participant": {
    description: "AI chat participant using the Language Model API",
    query: "VS Code chat participant extension guide language model",
  },
  testing: {
    description: "Test controller for the Testing API",
    query: "VS Code testing extension guide test controller",
  },
  "color-theme": {
    description: "Custom color theme extension",
    query: "VS Code color theme extension guide create",
  },
};
