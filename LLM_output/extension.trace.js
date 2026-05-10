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
// TRACE: line=L001; scope=module; block=module
// PURPOSE: rank=primary; type=CONTEXT; defines=[vscode]; uses=[]; calls=[]; controls=[module]; notes="imports VS Code extension API"
const vscode = __importStar(require("vscode"));
// TRACE: line=L002; scope=module; block=module
// PURPOSE: rank=primary; type=BEHAVIOR; defines=[activate]; uses=[context,vscode.ExtensionContext]; calls=[]; controls=[module]; notes="defines extension activation entry point"
function activate(context) {
    // TRACE: line=L003; scope=function:activate; block=function_body
    // PURPOSE: rank=primary; type=BEHAVIOR; defines=[]; uses=[vscode.window]; calls=[vscode.window.showInformationMessage]; controls=[function:activate]; notes="shows activation notification"
    vscode.window.showInformationMessage("EXTENSION ACTIVATED");
    // TRACE: line=L004; scope=function:activate; block=function_body
    // PURPOSE: rank=primary; type=DATA; defines=[provider]; uses=[CommentNodeViewProvider]; calls=[CommentNodeViewProvider]; controls=[function:activate]; notes="creates webview provider instance"
    const provider = new CommentNodeViewProvider();
    // TRACE: line=L005; scope=function:activate; block=function_body
    // PURPOSE: rank=primary; type=BEHAVIOR; defines=[]; uses=[context.subscriptions]; calls=[context.subscriptions.push]; controls=[function:activate]; notes="registers disposable subscription"
    context.subscriptions.push(
    // TRACE: line=L006; scope=function:activate; block=call:subscriptions_push
    // PURPOSE: rank=primary; type=BEHAVIOR; defines=[]; uses=[vscode.window]; calls=[vscode.window.registerWebviewViewProvider]; controls=[function:activate,call:context.subscriptions.push]; notes="registers webview view provider"
    vscode.window.registerWebviewViewProvider(
    // TRACE: line=L007; scope=function:activate; block=call:registerWebviewViewProvider
    // PURPOSE: rank=primary; type=DATA; defines=[]; uses=[]; calls=[]; controls=[function:activate,call:registerWebviewViewProvider]; notes="provides view id"
    "commentNodeViewer.view", 
    // TRACE: line=L008; scope=function:activate; block=call:registerWebviewViewProvider
    // PURPOSE: rank=primary; type=DATA; defines=[]; uses=[provider]; calls=[]; controls=[function:activate,call:registerWebviewViewProvider]; notes="passes provider instance"
    provider, 
    // TRACE: line=L009; scope=function:activate; block=object:webview_provider_options
    // PURPOSE: rank=primary; type=DATA; defines=[]; uses=[]; calls=[]; controls=[function:activate,call:registerWebviewViewProvider]; notes="starts provider options object"
    {
        // TRACE: line=L010; scope=function:activate; block=object:webview_provider_options
        // PURPOSE: rank=primary; type=DATA; defines=[webviewOptions]; uses=[]; calls=[]; controls=[function:activate,object:webview_provider_options]; notes="starts webview options object"
        webviewOptions: {
            // TRACE: line=L011; scope=function:activate; block=object:webviewOptions
            // PURPOSE: rank=primary; type=DATA; defines=[retainContextWhenHidden]; uses=[]; calls=[]; controls=[function:activate,object:webviewOptions]; notes="keeps webview state while hidden"
            retainContextWhenHidden: true
            // TRACE: line=L012; scope=function:activate; block=object:webviewOptions
            // PURPOSE: rank=primary; type=FLOW; defines=[]; uses=[]; calls=[]; controls=[function:activate,object:webviewOptions]; notes="ends webview options object"
        }
        // TRACE: line=L013; scope=function:activate; block=object:webview_provider_options
        // PURPOSE: rank=primary; type=FLOW; defines=[]; uses=[]; calls=[]; controls=[function:activate,object:webview_provider_options]; notes="ends provider options object"
    }
    // TRACE: line=L014; scope=function:activate; block=call:registerWebviewViewProvider
    // PURPOSE: rank=primary; type=FLOW; defines=[]; uses=[]; calls=[]; controls=[function:activate,call:registerWebviewViewProvider]; notes="ends provider registration call"
    )
    // TRACE: line=L015; scope=function:activate; block=call:subscriptions_push
    // PURPOSE: rank=primary; type=FLOW; defines=[]; uses=[]; calls=[]; controls=[function:activate,call:context.subscriptions.push]; notes="ends subscription push call"
    );
    // TRACE: line=L016; scope=function:activate; block=function_body
    // PURPOSE: rank=primary; type=BEHAVIOR; defines=[]; uses=[]; calls=[setTimeout]; controls=[function:activate]; notes="schedules delayed command execution"
    setTimeout(() => {
        // TRACE: line=L017; scope=function:activate; block=callback:setTimeout
        // PURPOSE: rank=primary; type=BEHAVIOR; defines=[]; uses=[vscode.commands]; calls=[vscode.commands.executeCommand]; controls=[function:activate,callback:setTimeout]; notes="opens extension view container"
        vscode.commands.executeCommand("workbench.view.extension.commentNodeViewer");
        // TRACE: line=L018; scope=function:activate; block=callback:setTimeout
        // PURPOSE: rank=primary; type=FLOW; defines=[]; uses=[]; calls=[]; controls=[function:activate,callback:setTimeout]; notes="ends delayed callback and sets delay"
    }, 500);
    // TRACE: line=L019; scope=function:activate; block=function_body
    // PURPOSE: rank=primary; type=FLOW; defines=[]; uses=[]; calls=[]; controls=[function:activate]; notes="ends activation function"
}
// TRACE: line=L020; scope=module; block=module
// PURPOSE: rank=primary; type=BEHAVIOR; defines=[deactivate]; uses=[]; calls=[]; controls=[module]; notes="defines extension deactivation entry point"
function deactivate() { }
// TRACE: line=L021; scope=module; block=module
// PURPOSE: rank=primary; type=BEHAVIOR; defines=[CommentNodeViewProvider]; uses=[vscode.WebviewViewProvider]; calls=[]; controls=[module]; notes="defines webview provider class"
class CommentNodeViewProvider {
    // TRACE: line=L023; scope=class:CommentNodeViewProvider; block=class_body
    // PURPOSE: rank=primary; type=BEHAVIOR; defines=[resolveWebviewView]; uses=[webviewView,vscode.WebviewView]; calls=[]; controls=[class:CommentNodeViewProvider]; notes="defines webview resolution handler"
    resolveWebviewView(webviewView) {
        // TRACE: line=L024; scope=method:CommentNodeViewProvider.resolveWebviewView; block=function_body
        // PURPOSE: rank=primary; type=DATA; defines=[this.view]; uses=[webviewView]; calls=[]; controls=[method:CommentNodeViewProvider.resolveWebviewView]; notes="stores resolved webview"
        this.view = webviewView;
        // TRACE: line=L025; scope=method:CommentNodeViewProvider.resolveWebviewView; block=function_body
        // PURPOSE: rank=primary; type=DATA; defines=[webviewView.webview.options]; uses=[webviewView.webview]; calls=[]; controls=[method:CommentNodeViewProvider.resolveWebviewView]; notes="starts webview option assignment"
        webviewView.webview.options = {
            // TRACE: line=L026; scope=method:CommentNodeViewProvider.resolveWebviewView; block=object:webview_options
            // PURPOSE: rank=primary; type=DATA; defines=[enableScripts]; uses=[]; calls=[]; controls=[method:CommentNodeViewProvider.resolveWebviewView,object:webview_options]; notes="enables scripts inside webview"
            enableScripts: true
            // TRACE: line=L027; scope=method:CommentNodeViewProvider.resolveWebviewView; block=object:webview_options
            // PURPOSE: rank=primary; type=FLOW; defines=[]; uses=[]; calls=[]; controls=[method:CommentNodeViewProvider.resolveWebviewView,object:webview_options]; notes="ends webview options object"
        };
        // TRACE: line=L028; scope=method:CommentNodeViewProvider.resolveWebviewView; block=function_body
        // PURPOSE: rank=primary; type=BEHAVIOR; defines=[]; uses=[this]; calls=[this.update]; controls=[method:CommentNodeViewProvider.resolveWebviewView]; notes="renders initial webview content"
        this.update();
        // TRACE: line=L029; scope=method:CommentNodeViewProvider.resolveWebviewView; block=function_body
        // PURPOSE: rank=primary; type=FLOW; defines=[]; uses=[]; calls=[]; controls=[method:CommentNodeViewProvider.resolveWebviewView]; notes="ends webview resolution handler"
    }
    // TRACE: line=L030; scope=class:CommentNodeViewProvider; block=class_body
    // PURPOSE: rank=primary; type=BEHAVIOR; defines=[update]; uses=[]; calls=[]; controls=[class:CommentNodeViewProvider]; notes="defines webview update method"
    update() {
        // TRACE: line=L031; scope=method:CommentNodeViewProvider.update; block=function_body
        // PURPOSE: rank=primary; type=FLOW; defines=[]; uses=[this.view]; calls=[]; controls=[method:CommentNodeViewProvider.update]; notes="checks whether webview exists"
        if (!this.view) {
            // TRACE: line=L032; scope=method:CommentNodeViewProvider.update; block=if:no_view
            // PURPOSE: rank=primary; type=FLOW; defines=[]; uses=[]; calls=[]; controls=[method:CommentNodeViewProvider.update,if:no_view]; notes="exits when view is unavailable"
            return;
            // TRACE: line=L033; scope=method:CommentNodeViewProvider.update; block=if:no_view
            // PURPOSE: rank=primary; type=FLOW; defines=[]; uses=[]; calls=[]; controls=[method:CommentNodeViewProvider.update,if:no_view]; notes="ends no-view guard"
        }
        // TRACE: line=L034; scope=method:CommentNodeViewProvider.update; block=function_body
        // PURPOSE: rank=primary; type=DATA; defines=[editor]; uses=[vscode.window.activeTextEditor]; calls=[]; controls=[method:CommentNodeViewProvider.update]; notes="reads active editor"
        const editor = vscode.window.activeTextEditor;
        // TRACE: line=L035; scope=method:CommentNodeViewProvider.update; block=function_body
        // PURPOSE: rank=primary; type=FLOW; defines=[]; uses=[editor]; calls=[]; controls=[method:CommentNodeViewProvider.update]; notes="checks for missing editor"
        if (!editor) {
            // TRACE: line=L036; scope=method:CommentNodeViewProvider.update; block=if:no_editor
            // PURPOSE: rank=primary; type=DATA; defines=[this.view.webview.html]; uses=[this.view.webview]; calls=[getHtml]; controls=[method:CommentNodeViewProvider.update,if:no_editor]; notes="renders empty node list"
            this.view.webview.html = getHtml([]);
            // TRACE: line=L037; scope=method:CommentNodeViewProvider.update; block=if:no_editor
            // PURPOSE: rank=primary; type=FLOW; defines=[]; uses=[]; calls=[]; controls=[method:CommentNodeViewProvider.update,if:no_editor]; notes="exits after empty render"
            return;
            // TRACE: line=L038; scope=method:CommentNodeViewProvider.update; block=if:no_editor
            // PURPOSE: rank=primary; type=FLOW; defines=[]; uses=[]; calls=[]; controls=[method:CommentNodeViewProvider.update,if:no_editor]; notes="ends no-editor guard"
        }
        // TRACE: line=L039; scope=method:CommentNodeViewProvider.update; block=function_body
        // PURPOSE: rank=primary; type=DATA; defines=[text]; uses=[editor.document]; calls=[editor.document.getText]; controls=[method:CommentNodeViewProvider.update]; notes="gets editor document text"
        const text = editor.document.getText();
        // TRACE: line=L040; scope=method:CommentNodeViewProvider.update; block=function_body
        // PURPOSE: rank=primary; type=DATA; defines=[nodes]; uses=[text]; calls=[extractImportNodes]; controls=[method:CommentNodeViewProvider.update]; notes="extracts import nodes from text"
        const nodes = extractImportNodes(text);
        // TRACE: line=L041; scope=method:CommentNodeViewProvider.update; block=function_body
        // PURPOSE: rank=primary; type=DATA; defines=[this.view.webview.html]; uses=[this.view.webview,nodes]; calls=[getHtml]; controls=[method:CommentNodeViewProvider.update]; notes="renders node HTML into webview"
        this.view.webview.html = getHtml(nodes);
        // TRACE: line=L042; scope=method:CommentNodeViewProvider.update; block=function_body
        // PURPOSE: rank=primary; type=FLOW; defines=[]; uses=[]; calls=[]; controls=[method:CommentNodeViewProvider.update]; notes="ends update method"
    }
}
// TRACE: line=L044; scope=module; block=module
// PURPOSE: rank=primary; type=BEHAVIOR; defines=[extractImportNodes]; uses=[text,string]; calls=[]; controls=[module]; notes="defines import node extractor"
function extractImportNodes(text) {
    // TRACE: line=L045; scope=function:extractImportNodes; block=function_body
    // PURPOSE: rank=primary; type=DATA; defines=[nodes]; uses=[string]; calls=[]; controls=[function:extractImportNodes]; notes="creates node output array"
    const nodes = [];
    // TRACE: line=L046; scope=function:extractImportNodes; block=function_body
    // PURPOSE: rank=primary; type=DATA; defines=[lines]; uses=[text]; calls=[text.split]; controls=[function:extractImportNodes]; notes="splits text into lines"
    const lines = text.split(/\r?\n/);
    // TRACE: line=L047; scope=function:extractImportNodes; block=function_body
    // PURPOSE: rank=primary; type=FLOW; defines=[line]; uses=[lines]; calls=[]; controls=[function:extractImportNodes]; notes="iterates document lines"
    for (const line of lines) {
        // TRACE: line=L048; scope=function:extractImportNodes; block=for:lines_loop
        // PURPOSE: rank=primary; type=DATA; defines=[match]; uses=[line]; calls=[line.match]; controls=[function:extractImportNodes,for:lines_loop]; notes="matches import marker comment"
        const match = line.match(/^(.*?)#\s*import\d*\b/i);
        // TRACE: line=L049; scope=function:extractImportNodes; block=for:lines_loop
        // PURPOSE: rank=primary; type=FLOW; defines=[]; uses=[match]; calls=[]; controls=[function:extractImportNodes,for:lines_loop]; notes="checks failed match"
        if (!match) {
            // TRACE: line=L050; scope=function:extractImportNodes; block=if:no_match
            // PURPOSE: rank=primary; type=FLOW; defines=[]; uses=[]; calls=[]; controls=[function:extractImportNodes,for:lines_loop,if:no_match]; notes="skips line without marker"
            continue;
            // TRACE: line=L051; scope=function:extractImportNodes; block=if:no_match
            // PURPOSE: rank=primary; type=FLOW; defines=[]; uses=[]; calls=[]; controls=[function:extractImportNodes,for:lines_loop,if:no_match]; notes="ends failed-match branch"
        }
        // TRACE: line=L052; scope=function:extractImportNodes; block=for:lines_loop
        // PURPOSE: rank=primary; type=DATA; defines=[codeBeforeComment]; uses=[match]; calls=[match[1].trim]; controls=[function:extractImportNodes,for:lines_loop]; notes="extracts code before marker"
        const codeBeforeComment = match[1].trim();
        // TRACE: line=L053; scope=function:extractImportNodes; block=for:lines_loop
        // PURPOSE: rank=primary; type=FLOW; defines=[]; uses=[codeBeforeComment.length]; calls=[]; controls=[function:extractImportNodes,for:lines_loop]; notes="checks extracted code is nonempty"
        if (codeBeforeComment.length > 0) {
            // TRACE: line=L054; scope=function:extractImportNodes; block=if:code_before_comment_exists
            // PURPOSE: rank=primary; type=DATA; defines=[]; uses=[nodes,codeBeforeComment]; calls=[nodes.push]; controls=[function:extractImportNodes,for:lines_loop,if:code_before_comment_exists]; notes="adds extracted code as node"
            nodes.push(codeBeforeComment);
            // TRACE: line=L055; scope=function:extractImportNodes; block=if:code_before_comment_exists
            // PURPOSE: rank=primary; type=FLOW; defines=[]; uses=[]; calls=[]; controls=[function:extractImportNodes,for:lines_loop,if:code_before_comment_exists]; notes="ends nonempty-code branch"
        }
        // TRACE: line=L056; scope=function:extractImportNodes; block=for:lines_loop
        // PURPOSE: rank=primary; type=FLOW; defines=[]; uses=[]; calls=[]; controls=[function:extractImportNodes,for:lines_loop]; notes="ends line loop body"
    }
    // TRACE: line=L057; scope=function:extractImportNodes; block=function_body
    // PURPOSE: rank=primary; type=DATA; defines=[]; uses=[nodes]; calls=[]; controls=[function:extractImportNodes]; notes="returns extracted nodes"
    return nodes;
    // TRACE: line=L058; scope=function:extractImportNodes; block=function_body
    // PURPOSE: rank=primary; type=FLOW; defines=[]; uses=[]; calls=[]; controls=[function:extractImportNodes]; notes="ends import node extractor"
}
// TRACE: line=L059; scope=module; block=module
// PURPOSE: rank=primary; type=BEHAVIOR; defines=[getHtml]; uses=[nodes,string]; calls=[]; controls=[module]; notes="defines webview HTML builder"
function getHtml(nodes) {
    // TRACE: line=L060; scope=function:getHtml; block=function_body
    // PURPOSE: rank=primary; type=DATA; defines=[nodeHtml]; uses=[nodes]; calls=[nodes.map]; controls=[function:getHtml]; notes="starts node HTML generation"
    const nodeHtml = nodes
        // TRACE: line=L061; scope=function:getHtml; block=call:nodes_map
        // PURPOSE: rank=primary; type=DATA; defines=[]; uses=[node,escapeHtml]; calls=[escapeHtml]; controls=[function:getHtml,call:nodes.map]; notes="maps node text into HTML"
        .map((node) => `<div class="node">${escapeHtml(node)}</div>`)
        // TRACE: line=L062; scope=function:getHtml; block=call:nodes_map
        // PURPOSE: rank=primary; type=DATA; defines=[]; uses=[]; calls=[join]; controls=[function:getHtml,call:nodes.map]; notes="joins node HTML fragments"
        .join("");
    // TRACE: line=L063; scope=function:getHtml; block=function_body
    // PURPOSE: rank=primary; type=DATA; defines=[]; uses=[nodeHtml]; calls=[]; controls=[function:getHtml]; notes="returns webview HTML template"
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
    // TRACE: line=L064; scope=function:getHtml; block=function_body
    // PURPOSE: rank=primary; type=FLOW; defines=[]; uses=[]; calls=[]; controls=[function:getHtml]; notes="ends HTML builder"
}
// TRACE: line=L065; scope=module; block=module
// PURPOSE: rank=primary; type=BEHAVIOR; defines=[escapeHtml]; uses=[value,string]; calls=[]; controls=[module]; notes="defines HTML escaping helper"
function escapeHtml(value) {
    // TRACE: line=L066; scope=function:escapeHtml; block=function_body
    // PURPOSE: rank=primary; type=DATA; defines=[]; uses=[value]; calls=[value.replace]; controls=[function:escapeHtml]; notes="starts HTML escape replacement chain"
    return value
        // TRACE: line=L067; scope=function:escapeHtml; block=call:replace_ampersand
        // PURPOSE: rank=primary; type=DATA; defines=[]; uses=[]; calls=[replace]; controls=[function:escapeHtml,call:replace_ampersand]; notes="escapes ampersands"
        .replace(/&/g, "&")
        // TRACE: line=L068; scope=function:escapeHtml; block=call:replace_less_than
        // PURPOSE: rank=primary; type=DATA; defines=[]; uses=[]; calls=[replace]; controls=[function:escapeHtml,call:replace_less_than]; notes="escapes less-than symbols"
        .replace(/</g, "<")
        // TRACE: line=L069; scope=function:escapeHtml; block=call:replace_greater_than
        // PURPOSE: rank=primary; type=DATA; defines=[]; uses=[]; calls=[replace]; controls=[function:escapeHtml,call:replace_greater_than]; notes="escapes greater-than symbols"
        .replace(/>/g, ">");
    // TRACE: line=L070; scope=function:escapeHtml; block=function_body
    // PURPOSE: rank=primary; type=FLOW; defines=[]; uses=[]; calls=[]; controls=[function:escapeHtml]; notes="ends HTML escape helper"
}
//# sourceMappingURL=extension.trace.js.map