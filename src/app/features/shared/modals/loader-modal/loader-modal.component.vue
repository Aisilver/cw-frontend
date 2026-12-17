<script src="./loader-modal.component.ts" lang="ts"></script>
<style scoped lang="scss" src="./loader-modal.component.scss"></style>

<template>
    <main loader-modal-component>
        <loader-component ref="Loader">
            <template #content>
                <section></section>
            </template>
        </loader-component>
    </main>
</template>