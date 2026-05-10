import * as vscode from "vscode";

export function activate(context: vscode.ExtensionContext) {
  vscode.window.showInformationMessage("EXTENSION ACTIVATED");

  const provider = new CommentNodeViewProvider();

  context.subscriptions.push(
    vscode.window.registerWebviewViewProvider(
      "commentNodeViewer.view",
      provider,
      {
        webviewOptions: {
          retainContextWhenHidden: true
        }
      }
    )
  );

  setTimeout(() => {
    vscode.commands.executeCommand("workbench.view.extension.commentNodeViewer");
  }, 500);
}

export function deactivate() {}

class CommentNodeViewProvider implements vscode.WebviewViewProvider {
  private view?: vscode.WebviewView;

  resolveWebviewView(webviewView: vscode.WebviewView) {
    this.view = webviewView;

    webviewView.webview.options = {
      enableScripts: true
    };

    this.update();
  }

  update() {
    if (!this.view) {
      return;
    }

    const editor = vscode.window.activeTextEditor;

    if (!editor) {
      this.view.webview.html = getHtml([]);
      return;
    }

    const text = editor.document.getText();
    const nodes = extractImportNodes(text);

    this.view.webview.html = getHtml(nodes);
  }
}

function extractImportNodes(text: string): string[] {
  const nodes: string[] = [];
  const lines = text.split(/\r?\n/);

  for (const line of lines) {
    const match = line.match(/^(.*?)#\s*import\d*\b/i);

    if (!match) {
      continue;
    }

    const codeBeforeComment = match[1].trim();

    if (codeBeforeComment.length > 0) {
      nodes.push(codeBeforeComment);
    }
  }

  return nodes;
}

function getHtml(nodes: string[]): string {
  const nodeHtml = nodes
    .map((node) => `<div class="node">${escapeHtml(node)}</div>`)
    .join("");

  return `
<!DOCTYPE html>
<html>
<head>
  <style>
    body {
      background: #111;
      color: white;
      font-family: Arial, sans-serif;
      padding: 12px;
    }

    .title {
      font-size: 14px;
      margin-bottom: 12px;
      color: #ddd;
    }

    .node {
      background: #222;
      border: 1px solid white;
      border-radius: 6px;
      padding: 10px;
      margin-bottom: 10px;
      color: white;
      font-family: Consolas, monospace;
      font-size: 12px;
    }
  </style>
</head>
<body>
  <div class="title">#import nodes</div>
  ${nodeHtml || "<div>No #import nodes found.</div>"}
</body>
</html>
`;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}