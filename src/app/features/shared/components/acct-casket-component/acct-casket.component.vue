<style scoped lang="scss" src="./acct-casket.component.scss"></style>
<script lang="ts" src="./acct-casket.component.ts"></script>

<template>
    <main acct-casket-component>
        <loader-component ref="Loader">
            <template #content>
                <slot :acct="Acct" :user="User" />
            </template>
        </loader-component>
    </main>
</template>