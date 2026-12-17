<style scoped lang="scss" src="./orders.component.scss"></style>
<script lang="ts" src="./orders.component.ts"></script>

<template>
    <main orders-component>
        <header>
            <h5>My Orders</h5>
        </header>

        <section>
            <loader-component ref="Loader">
                <template #content>
                    <main id="main">
                        <ul v-if="hasOrders">
                            <li v-for="order in MyOrders">
                                <order-list-view-component :order="order"/>
                            </li>
                        </ul> 

                        <banner-component 
                            v-if="!hasOrders" 
                            :imgUrl="BannerImgUrl" 
                            text="you haven't ordered anything yet."
                            CTA_text="Book a slot"
                            @cta="ToBase"/>
                    </main>
                </template>
            </loader-component>
        </section>
    </main>
</template>