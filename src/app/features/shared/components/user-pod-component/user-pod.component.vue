<style scoped lang="scss" src="./user-pod.component.scss"></style>
<script lang="ts" src="./user-pod.component.ts"></script>

<template>
    <main user-pod-component>
        <loader-component ref="Loader">
            <template #content>
                <section id="main">
                    <div class="img-hold" :style="{
                        width: size ? size + 'px' : '35px', 
                        height: size ? size + 'px' : '35px'
                    }">
                        <imageComponent :src="Acct?.profileImg" defaultImage="no-user"/>
                    </div>
                
                    <div class="info" v-if="showInfo">
                        <b>{{ Acct?.user?.firstName }}  {{ Acct?.user?.lastName }}</b>
                    
                        <p>@{{ Acct?.userName }}</p>
                    </div>
                </section>
            </template>
        </loader-component>
    </main>
</template>