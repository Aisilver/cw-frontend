export type Dialoguetypes = "success" | "info" | "warning"

interface Option {
    dialogueType?: "dialogue" | "confirm-dialogue"
    title?: string,
    message: string,
    type?: Dialoguetypes 
}

type ButtonConfig = {
    text: string;
}

export interface DialogueOption extends Option {
    buttonConfig?: ButtonConfig
}

export interface ConfiemDialogueOption extends Option {
    showDoNotAsk?: boolean;
    yesButtonConfig?: ButtonConfig;
    noButtonConfig?: ButtonConfig;
}

export type ConfirmDialogueOutput = {
    answer: boolean;
    doNotAskAgain?: boolean;
}