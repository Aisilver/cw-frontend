<style scoped lang="scss" src="./panel-acct-box.component.scss"></style>
<script lang="ts" src="./panel-acct-box.component.ts"></script>

<template>
    <main panel-acct-box-component>
        <drop-down-component ref="DropDownComp">
            <div class="short-acct-display" id="drop-trigger">
                <user-pod-component :isUser="true" :size="40"/>

                <div class="info">
                    <b>Hi, {{ UserService.MyAccount.user?.firstName }}</b>

                    <i>@ {{ UserService.MyAccount.userName }}</i>
                </div>
            </div>

            <template #content>
                <section class="acct-details-display">
                    <header @click="CreateAdmin">
                        <h3>User Profile</h3>
                    </header>

                    <section>
                        <user-pod-component :isUser="true" :size="90"/>

                        <div class="info">
                            <b>{{ UserService.MyAccount.user?.firstName }} {{ UserService.MyAccount.user?.lastName }}</b>
                            <p>{{ UserService.Role }}</p>

                            <div>
                                <icon-component  name="phone"/>
                                <span>+44 {{ UserService.MyAccount.user?.phoneNumber }}</span>
                            </div>
                        </div>
                    </section>

                    <button v-if="UserService.MyAccount.adminId" @click="SwitchRole()">
                        <icon-component name="shuffle"/> 
                        <b>Switch to {{ UserService.Role == 'admin' ? 'User' : 'Admin' }}</b>
                    </button>

                    <button @click="LogOut"> 
                        <icon-component name="door-open"/> 
                        <b>Logout</b>
                    </button>
                </section>
            </template>
        </drop-down-component>
    </main>
</template>