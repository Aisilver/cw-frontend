<style scoped lang="scss" src="./panel-structure.component.scss"></style>
<script lang="ts" src="./panel-structure.component.ts"></script>

<template>
    <main panel-structure-component>
        <aside>
            <panel-navigation-component :navigation="navigation"/>
        </aside>

        <header>
            <panel-header-component/>
        </header>

        <div>
            <slot />
        </div>
    </main>
</template>