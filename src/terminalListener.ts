import * as vscode from 'vscode';
import { playSound } from './soundPlayer';
import { isEnabled, cooldown } from './config';

export function startListening(context: vscode.ExtensionContext) {

    const disposable =
        vscode.window.onDidEndTerminalShellExecution((event) => {

            if (!isEnabled()) {
                return;
            }

            // exit code of executed command
            const exitCode = event.exitCode;

            // 0 = success
            // non-zero = failure
            if (exitCode !== undefined && exitCode !== 0) {
                playSound(context, cooldown());
            }
        });

    context.subscriptions.push(disposable);
}