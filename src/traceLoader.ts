// src/traceLoader.ts

import * as fs from "fs";
import * as path from "path";
import * as vscode from "vscode";

export type PurposeRank = "primary" | "secondary" | "tertiary";

export type PurposeType =
  | "DATA"
  | "BEHAVIOR"
  | "FLOW"
  | "CONTEXT"
  | "ANNOTATION";

export interface TracePurpose {
  rank: PurposeRank;
  type: PurposeType;
  defines: string[];
  uses: string[];
  calls: string[];
  controls: string[];
  notes: string;
}

export interface TraceLine {
  line_id: string;
  scope: string;
  block: string;
  purposes: TracePurpose[];
  code: string;
}

export interface TraceFile {
  file: string;
  source_path: string;
  line_count: number;
  lines: TraceLine[];
}

export function loadTraceFile(context: vscode.ExtensionContext): TraceFile | null {
  const tracePath = path.join(
    context.extensionPath,
    "LLM_output",
    "extension.trace.json"
  );

  if (!fs.existsSync(tracePath)) {
    vscode.window.showWarningMessage(`Trace file not found: ${tracePath}`);
    return null;
  }

  try {
    const raw = fs.readFileSync(tracePath, "utf-8");
    const parsed = JSON.parse(raw) as TraceFile;

    if (!Array.isArray(parsed.lines)) {
      vscode.window.showWarningMessage("Trace file is missing a valid lines array.");
      return null;
    }

    return parsed;
  } catch (error) {
    vscode.window.showErrorMessage(
      `Failed to load trace file: ${error instanceof Error ? error.message : String(error)}`
    );

    return null;
  }
}