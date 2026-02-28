import * as vscode from 'vscode';

export function getConfig(){
    return vscode.workspace.getConfiguration("fahhh");
}

export function isEnabled(): boolean {
    return getConfig().get("enabled", true);
}

export function cooldown(): number {
    return getConfig().get("cooldown", 3);
}
