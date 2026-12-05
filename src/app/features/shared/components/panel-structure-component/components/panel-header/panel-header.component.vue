<style scoped lang="scss" src="./panel-header.component.scss"></style>
<script lang="ts" src="./panel-header.component.ts"></script>

<template>
    <main panel-header-component>
        <div class="logo-hamburger">
            <logo-component />

            <div class="hamburger" @click="service.toggle_sidebar()">
                <icon-component name="bars"/>
            </div>
        </div>

        <panel-search-component />

        <panel-acct-box-component />

        <panel-orders-component />
    </main>
</template>