<style scoped lang="scss" src="./banner-component.scss"></style>
<script lang="ts" src="./banner-component.ts"></script>

<template>
    <main banner-component>
        <section>
            <imageComponent :src="$props.imgUrl"/>
        </section>

        <b>{{ $props.text }}</b>

        <button v-if="$props.CTA_text">{{ $props.CTA_text }}</button>
    </main>
</template>