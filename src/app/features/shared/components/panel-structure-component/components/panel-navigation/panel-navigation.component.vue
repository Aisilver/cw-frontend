<style scoped lang="scss" src="./panel-navigation.component.scss"></style>
<script lang="ts" src="./panel-navigation.component.ts"></script>

<template>
    <main panel-navigation-component>
        <header>
            <logo-component/>
        </header>

        <ul>
            <li v-for="value in Routes" :class="{active: value.baseRoute == CurrentRoute}" @click="RouteTo(value)">
                <icon-component :name="GetIcon(value.iconConfig)?.name" :type="GetIcon(value.iconConfig)?.type"/>

                <b>{{ GetName(value.nameConfig) }}</b>
            </li>
        </ul>

        <footer>
            <user-pod-component :isUser="true" :size="50"/>

            <div class="acct-info">
                <b>{{ Userservice.MyAccount.user?.firstName }}</b>
                <p>@{{ Userservice.MyAccount.userName }}</p>
                <i>{{ Userservice.Role }}</i>
            </div>

            <div class="icon" @click="service.logOut($router)">
                <icon-component name="door-open" />
            </div>
        </footer>
    </main>
</template>