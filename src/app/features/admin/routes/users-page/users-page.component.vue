<style scoped lang="scss" src="./users-page.component.scss"></style>
<script lang="ts" src="./users-page.component.ts"></script>

<template>
    <main user-page-component>
        <header>
            <h5>Users Data</h5>
        </header>
        
        <section>
            <header>
                <label>
                    <input type="text" placeholder="Search Users..." v-model="SearchKeyWord" name="search" @input="OnInput">

                    <icon-component name="magnifying-glass"/>
                </label>
            </header>
                    
            <loader-component ref="Loader">
                <template #content>
                    <main id="main">
                        <table v-if="hasAccounts">
                            <thead>
                                <tr>
                                    <th>User</th>
                                    <th>Role</th>
                                    <th>Phone number</th>
                                    <th>Marital status</th>
                                    <th>Gender</th>
                                    <th>Joined at</th>
                                    <th></th>
                                </tr>
                            </thead>

                            <tbody>
                                <tr v-for="user in Users" :key="user._id">
                                    <td class="img-hold">
                                        <user-pod-component :acct="TransformToAccount(user)" :size="45" :showInfo="true"/>

                                        <b>{{ user.firstName }}  {{ user.lastName }}</b>
                                    </td>

                                    <td>{{ Role(user) }}</td>

                                    <td>+44 {{ user.phoneNumber }}</td>

                                    <td>{{ user.maritalStatus }}</td>

                                    <td>{{ user.gender }}</td>

                                    <td><b>{{ ToDateString(user.createdAt) }}</b></td>

                                    <td>
                                        <button @click="toUserDetails(user)">View Details</button>
                                    </td>
                                </tr>
                            </tbody>
                        </table>

                        <banner-component v-if="!hasAccounts" :imgUrl="BannerImgUrl" :text="bannerText"/>
                    </main>
                </template>
            </loader-component>
        </section>
    </main>
</template>