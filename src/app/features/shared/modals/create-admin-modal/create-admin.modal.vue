<style scoped lang="scss" src="./create-admin.modal.scss"></style>
<script lang="ts" src="./create-admin.modal.ts"></script>

<template>
    <main create-admin-modal>
        <header>
            <b>Become an Admin</b>
            <p>Enter the admin password.</p>
        </header>

        <section>
            <label>
                <input type="text" @input="onInput" v-model="Passphrese">
            </label>

            <div>
                <loader-component ref="Loader" />
            </div>
        </section>

        <p v-if="ErrorMsg">{{ ErrorMsg }}</p>

        <button @click="$props.onClose()">Close</button>
    </main>
</template>