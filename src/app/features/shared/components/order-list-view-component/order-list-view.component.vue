<style scoped lang="scss" src="./order-list-view.component.scss"></style>
<script lang="ts" src="./order-list-view.component.ts"></script>

<template>
    <main order-list-view-component>
        <section class="left">
            <b>{{ Order.reference }}</b>

            <p>{{ OrderedAt }}</p>

            <p>{{ Order.enrolmentsBought }} Lessons</p>

            <span :class="Order.status">{{ Order.status }}</span>
        </section>

        <section class="right">
            <b>${{ ToLocale(Order.total) }}</b>

            <button @click="ViewOrder">View Order</button>
        </section>
    </main>
</template>