import * as vscode from "vscode";
export function activate(context) {
    const command = vscode.commands.registerCommand("commentNodeViewer.open", () => {
        const panel = vscode.window.createWebviewPanel("commentNodeViewer", "Comment Node Viewer", vscode.ViewColumn.Beside, { enableScripts: true });
        const update = () => {
            const editor = vscode.window.activeTextEditor;
            if (!editor) {
                panel.webview.html = getHtml([]);
                return;
            }
            const text = editor.document.getText();
            const nodes = extractImportNodes(text);
            panel.webview.html = getHtml(nodes);
        };
        update();
        const changeSub = vscode.workspace.onDidChangeTextDocument((event) => {
            const editor = vscode.window.activeTextEditor;
            if (editor && event.document === editor.document) {
                update();
            }
        });
        const activeSub = vscode.window.onDidChangeActiveTextEditor(() => {
            update();
        });
        panel.onDidDispose(() => {
            changeSub.dispose();
            activeSub.dispose();
        });
    });
    context.subscriptions.push(command);
}
export function deactivate() { }
function extractImportNodes(text) {
    const nodes = [];
    const lines = text.split(/\r?\n/);
    for (const line of lines) {
        const markerIndex = line.toLowerCase().indexOf("#import");
        if (markerIndex === -1) {
            continue;
        }
        const codeBeforeComment = line.slice(0, markerIndex).trim();
        if (codeBeforeComment.length > 0) {
            nodes.push(codeBeforeComment);
        }
    }
    return nodes;
}
function getHtml(nodes) {
    const nodeHtml = nodes
        .map((node) => {
        return `<div class="node">${escapeHtml(node)}</div>`;
    })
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
      padding: 20px;
    }

    .title {
      font-size: 18px;
      margin-bottom: 20px;
    }

    .node {
      background: #222;
      border: 2px solid white;
      border-radius: 6px;
      padding: 12px 18px;
      margin-bottom: 12px;
      width: fit-content;
      min-width: 160px;
      text-align: center;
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
function escapeHtml(value) {
    return value
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
}
