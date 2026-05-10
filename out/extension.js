"use strict";
// src/extension.ts
Object.defineProperty(exports, "__esModule", { value: true });
exports.activate = activate;
exports.deactivate = deactivate;
const vscode = require("vscode");
const traceLoader_1 = require("./traceLoader");
function activate(context) {
    vscode.window.showInformationMessage("TRACE VIEWER ACTIVATED");
    const provider = new CommentNodeViewProvider(context);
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
    constructor(context) {
        this.context = context;
    }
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
        const trace = (0, traceLoader_1.loadTraceFile)(this.context);
        if (!trace) {
            this.view.webview.html = `
        <html>
        <body style="background:#111;color:white;font-family:Arial;padding:12px;">
          <h3>No trace file loaded.</h3>
        </body>
        </html>
      `;
            return;
        }
        this.view.webview.html = getTraceHtml(trace);
    }
}
function getTraceHtml(trace) {
    const rows = trace.lines
        .map((line) => {
        const purposes = line.purposes
            .map((purpose) => {
            return `
            <div class="purpose">
              <div><span class="label">Rank:</span> ${purpose.rank}</div>
              <div><span class="label">Type:</span> ${purpose.type}</div>

              <div>
                <span class="label">Defines:</span>
                ${escapeHtml(purpose.defines.join(", ") || "-")}
              </div>

              <div>
                <span class="label">Uses:</span>
                ${escapeHtml(purpose.uses.join(", ") || "-")}
              </div>

              <div>
                <span class="label">Calls:</span>
                ${escapeHtml(purpose.calls.join(", ") || "-")}
              </div>

              <div>
                <span class="label">Controls:</span>
                ${escapeHtml(purpose.controls.join(", ") || "-")}
              </div>

              <div>
                <span class="label">Notes:</span>
                ${escapeHtml(purpose.notes)}
              </div>
            </div>
          `;
        })
            .join("");
        return `
        <div class="trace-row">

          <div class="line-id">
            ${escapeHtml(line.line_id)}
          </div>

          <div class="meta">
            <div>
              <span class="label">Scope:</span>
              ${escapeHtml(line.scope)}
            </div>

            <div>
              <span class="label">Block:</span>
              ${escapeHtml(line.block)}
            </div>
          </div>

          <pre class="code">${escapeHtml(line.code)}</pre>

          ${purposes}

        </div>
      `;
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
  padding: 12px;
}

.title {
  font-size: 18px;
  margin-bottom: 16px;
  color: #ddd;
}

.trace-row {
  border: 1px solid #444;
  border-radius: 8px;
  padding: 12px;
  margin-bottom: 14px;
  background: #1b1b1b;
}

.line-id {
  font-size: 16px;
  font-weight: bold;
  margin-bottom: 8px;
  color: #7cc7ff;
}

.meta {
  margin-bottom: 10px;
  color: #bbb;
}

.code {
  background: #0d0d0d;
  padding: 10px;
  border-radius: 6px;
  overflow-x: auto;
  color: #9cdcfe;
}

.purpose {
  margin-top: 10px;
  padding: 10px;
  border-left: 3px solid #666;
  background: #222;
}

.label {
  color: #7cc7ff;
  font-weight: bold;
}

</style>

</head>

<body>

<div class="title">
TRACE VIEW — ${escapeHtml(trace.file)}
</div>

${rows}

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