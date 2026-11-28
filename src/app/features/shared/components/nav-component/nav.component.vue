<style lang="sass" src="./nav.component.scss"></style>
<script src="./nav.component.ts" lang="ts"></script>

<template>
    <main nav-component :class="navState">
        <section>
            <logo-component/>

            <div v-if="navState == 'default'">
                <button class="sign-up" v-if="!UserIsLoggedIn" @click="ToSignUp">Sign up</button>

                <button class="login" @click="Login">Login</button>
            </div>
        </section>
    </main>
</template>