<style scoped lang="scss" src="./panel-base.component.scss"></style>
<script lang="ts" src="./panel-base.component.ts"></script>

<template>
    <main panel-base-component>
        <header>
            <h3>Dashboard</h3>

            <p>Welcome back, <span>{{ UserService.MyAccount.user?.firstName }}</span>.</p>
        </header>

        <section class="analytics">
            <loader-component ref="AnalyticsLoader" >
                <template #content>
                    <section class="analytics-content">
                        <div>
                            <div class="info">
                                <b>{{ ToLocale(Analytics?.totalUsers) }}</b>
                                <p>Total Users</p>
                            </div>
                            
                            <div class="icon">
                                <icon-component name="users"/>
                            </div>
                        </div>

                        <div>
                            <div class="info">
                                <b>{{ ToLocale(Analytics?.totalLessons) }}</b>
                                <p>Total Lessons</p>
                            </div>

                            <div class="icon">
                                <icon-component name="book"/>
                            </div>
                        </div>

                        <div>
                            <div class="info">
                                <b>${{ ToLocale(Analytics?.totalOrders) }}</b>
                                
                                <p>Total Revenue</p>
                            </div>

                            <div class="icon">
                                <icon-component name="money-bill"/>
                            </div>
                        </div>

                        <div>
                            <div class="info">
                                <b>{{ ToLocale(Analytics?.totalOrders) }}</b>
                                <p>Total Orders</p>
                            </div>

                            <div class="icon">
                                <icon-component name="cart-plus"/>
                            </div>
                        </div>
                    </section>
                </template>
            </loader-component>
        </section>

        <hr>

        <section class="orders">
            <b>Orders</b>

            <loader-component ref="OrdersLoader">
                <template #content>
                    <section class="orders-content">
                        <ul v-if="hasOrders">
                            <li v-for="order in Orders">
                                <order-list-view-component :order="order"/>
                            </li>
                        </ul>

                        <banner-component 
                            v-if="!hasOrders" 
                            :imgUrl="BannerImgUrl" 
                            text="There are currently no orders, when there made it will appear here."/>
                    </section>
                </template>
            </loader-component>
        </section>
    </main>
</template>