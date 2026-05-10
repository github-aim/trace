"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.activate = activate;
exports.deactivate = deactivate;
const vscode = __importStar(require("vscode"));
function activate(context) {
    vscode.window.showInformationMessage("EXTENSION ACTIVATED");
    const provider = new CommentNodeViewProvider();
    context.subscriptions.push(vscode.window.registerWebviewViewProvider("commentNodeViewer.view", provider, {
        webviewOptions: {
            retainContextWhenHidden: true
        }
    }));
    setTimeout(() => {
        vscode.commands.executeCommand("workbench.view.extension.commentNodeViewer");
    }, 500);
}
function deactivate() { }
class CommentNodeViewProvider {
    resolveWebviewView(webviewView) {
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
function extractImportNodes(text) {
    const nodes = [];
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
function getHtml(nodes) {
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
function escapeHtml(value) {
    return value
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
}
//# sourceMappingURL=extension.js.map