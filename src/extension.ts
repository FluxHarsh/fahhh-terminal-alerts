// import * as vscode from 'vscode';
// import { startListening } from './terminalListener';

// export function activate(context: vscode.ExtensionContext ){
// 	vscode.window.showInformationMessage("FAHHH TERMINAL Alerts Activated");

// 	startListening(context);
// }


// export function deactivate(){}




import * as vscode from 'vscode';
import { startListening } from './terminalListener';
import { playSound } from './soundPlayer';

export function activate(context: vscode.ExtensionContext) {

    vscode.window.showInformationMessage(
        "FAHHH TERMINAL Alerts Activated!"
    );

    startListening(context);


    const testCommand = vscode.commands.registerCommand(
        'faaah.testSound',
        () => {
            playSound(context, 0);
        }
    );

    context.subscriptions.push(testCommand);
}

export function deactivate() {}
