<style scoped lang="scss" src="./user-pod.component.scss"></style>
<script lang="ts" src="./user-pod.component.ts"></script>

<template>
    <main user-pod-component class="img-hold" :style="{
        width: size ? size + 'px' : '35px', 
        height: size ? size + 'px' : '35px'
    }">
        <imageComponent :src="Acct?.profileImg" defaultImage="no-user"/>
    </main>
</template>