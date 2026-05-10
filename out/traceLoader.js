"use strict";
// src/traceLoader.ts
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadTraceFile = loadTraceFile;
const fs = require("fs");
const path = require("path");
const vscode = require("vscode");
function loadTraceFile(context) {
    const tracePath = path.join(context.extensionPath, "LLM_output", "extension.trace.json");
    if (!fs.existsSync(tracePath)) {
        vscode.window.showWarningMessage(`Trace file not found: ${tracePath}`);
        return null;
    }
    try {
        const raw = fs.readFileSync(tracePath, "utf-8");
        const parsed = JSON.parse(raw);
        if (!Array.isArray(parsed.lines)) {
            vscode.window.showWarningMessage("Trace file is missing a valid lines array.");
            return null;
        }
        return parsed;
    }
    catch (error) {
        vscode.window.showErrorMessage(`Failed to load trace file: ${error instanceof Error ? error.message : String(error)}`);
        return null;
    }
}
//# sourceMappingURL=traceLoader.js.map