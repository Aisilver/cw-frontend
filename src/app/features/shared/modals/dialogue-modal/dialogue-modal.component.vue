<style scoped src="./dialogue-modal.component.scss" lang="scss"></style>
<script src="./dialogue-modal.component.ts" lang="ts"></script>

<template>
    <main id="dialog-component" :class="Options.type">
        <h4>{{ Options.title ?? (Options.type ?? 'message') }}</h4>

        <div>
            <iconComponent v-if="Options.type == 'warning'" name="exclamation"/>

            <iconComponent v-else-if="Options.type == 'success'"name="check-double"/>

            <iconComponent v-else name="envelope"/>
        </div>

        <p v-if="Options.dialogueType == 'confirm-dialogue'">{{ Options.message }}?</p>

        <p v-else>{{ Options.message }}</p>

        <section v-if="Options.dialogueType == 'confirm-dialogue'">
            <div>
                <button @click="ConfirmDialogueClose(false)">{{ Options.noButtonConfig?.text ?? 'no'}}</button>

                <button  @click="ConfirmDialogueClose(true)">{{ Options.yesButtonConfig?.text ?? 'yes' }}</button>
            </div>

            <p v-if="Options.showDoNotAsk">Do not ask again? <input type="checkbox" v-model="DoNotAskAgain"></p>
        </section>

        <button v-else @click="DialogueClose">{{ Options.buttonConfig?.text ?? 'Ok' }}</button>

    </main>
</template>