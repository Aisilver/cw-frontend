<style lang="sass" scoped src="./fade-loader.component.scss"></style>
<script lang="ts" src="./fade-loader.component.ts"></script>

<template>
    <main fade-loader-component>
        <div class="overlap">
            <b v-if="Opts?.text">{{ Opts.text }}...</b>
        </div>
    </main>
</template>