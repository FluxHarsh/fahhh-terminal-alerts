import * as vscode from 'vscode';

declare const require: any;
const player = require('play-sound')();

let lastPlayed = 0;

export function playSound(context: vscode.ExtensionContext, cooldown: number) {

    const now = Date.now();
    if (now - lastPlayed < cooldown * 1000) {
        return;
    }

    lastPlayed = now;

    const soundPath = vscode.Uri.joinPath(
        context.extensionUri,
        'media',
        'fahhh.mp3'
    ).fsPath;

    player.play(soundPath, (err: any) => {
        if (err) {
            vscode.window.showInformationMessage("Sound error: ", err);

        }
    });
}