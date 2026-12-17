<style scoped lang="scss" src="./lesson-casket.component.scss"></style>
<script lang="ts" src="./lesson-casket.component.ts"></script>

<template>
    <main lesson-casket-component>
        <loader-component ref="Loader">
            <template #content>
                <slot :lesson="lesson" />
            </template>
        </loader-component>
    </main>
</template>