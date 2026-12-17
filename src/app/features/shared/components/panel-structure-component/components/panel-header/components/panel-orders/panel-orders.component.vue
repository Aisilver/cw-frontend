<style scoped lang="scss" src="./panel-orders.component.scss"></style>
<script lang="ts" src="./panel-orders.component.ts"></script>

<template>
    <main v-if="isParentOrStudent" panel-orders-component @click="Click" :class="{disabled: CartOrdersCount < 1}">
        <div class="orders-count">{{ CartOrdersCount }}</div>

        <iconComponent name="shopping-bag" />
    </main>

    <main v-if="isAdmin" panel-orders-component @click="Click">
        <iconComponent name="shopping-bag" />
    </main>
</template>