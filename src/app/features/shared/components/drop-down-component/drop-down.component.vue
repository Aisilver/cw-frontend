<style lang="scss" src="./drop-down.component.scss"></style>
<script lang="ts" src="./drop-down.component.ts"></script>

<template>
    <main drob-down-component ref="MainContainer">
        <slot />

        <div class="drop-down" :class="{opened: Opened}" ref="DropDownElement">
            <slot name="content"/>
        </div>
    </main>
</template>