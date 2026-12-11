<style scoped lang="scss" src="./user-pod.component.scss"></style>
<script lang="ts" src="./user-pod.component.ts"></script>

<template>
    <main user-pod-component :style="{
            width: size ? size + 'px' : '35px', 
            height: size ? size + 'px' : '35px'
        }">
        
        <imageComponent ref="ImageComponent" :src="ProfileImg" defaultImage="no-user"/>
    </main>
</template>