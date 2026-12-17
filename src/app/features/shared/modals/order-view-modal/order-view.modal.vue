<style scoped lang="scss" src="./order-view.modal.scss"></style>
<script lang="ts" src="./order-view.modal.ts"></script>

<template>
    <main order-view-modal>
        <header>
            <button @click="$props.onClose()">
                <icon-component name="close"/>
            </button>
        </header>
        <loader-component ref="Loader">
            <template #content>
                <main id="main">
                    <section v-if="hasOrder" class="order-section">
                        <header>
                            <div>
                                <b>Order Details</b>
                                <p>Order {{ Order?.reference }}</p>
                            </div>

                            <p>{{ Order?.status }}</p>
                        </header>

                        <hr>

                        <section class="order-details">
                            <header>
                                <b>Order Information</b>

                                <p>{{ OrdereAt }}</p>
                            </header>

                            <section>
                                <div>
                                    <p>Order ID</p>
                                    <b>#{{ Order?.reference }}</b>
                                </div>
                                
                                <div>
                                    <p>Order Status</p>
                                    <b>{{ Order?.status }}</b>
                                </div>

                                <div>
                                    <p>Order Date</p>
                                    <b>{{ OrdereAt }}</b>
                                </div>

                                <div>
                                    <p>Total Amount</p>
                                    <b>${{ ToLocale(Order?.total) }}</b>
                                </div>
                            </section>
                        </section>

                        <hr>

                        <section class="customer-details" v-if="isAdmin">
                            <header>
                                <b>Customer Information</b>
                            </header>

                            <acctCasketComponent :accountId="customer?._id" v-slot="{acct, user}">
                                <div id="customer_content">
                                    <user-pod-component :acct="acct"/>

                                    <div class="info">
                                        <b>{{ user?.firstName }} {{ user?.lastName }}</b>
                                        <p>{{ customerRole }}</p>
                                    </div>

                                </div>
                            </acctCasketComponent>
                        </section>

                        <hr v-if="isAdmin">

                        <section class="enrollments">
                            <b>Ordered Lessons</b>

                            <ul>
                                <li v-for="enrol in Order?.enrollments">
                                    <lessonCasketComponent :productId="enrol.productId" v-slot="{ lesson }">
                                        <div id="lesson_content">
                                            <imageComponent :src="lesson?.productImg" />

                                            <div class="info">
                                                <b>{{ lesson?.name }}</b>
                                                <p class="type">After-school-{{ lesson?.type }}</p>
                                                <p class="price">${{ lesson?.price }}</p>
                                                <span :class="enrol.status">{{ enrol.status }}</span>
                                            </div>
                                        </div>
                                    </lessonCasketComponent>

                                    <acctCasketComponent :studentId="enrol.studentId" v-slot="{acct, user}">
                                        <div id="student_content">
                                            <div>
                                                <userPodComponent :acct="acct" :size="45"/>
                                               
                                                <b>{{ user?.firstName }}  {{ user?.lastName }}</b>
                                            </div>

                                            <p>{{ dateToString(enrol.createdAt) }}</p>
                                        </div>
                                    </acctCasketComponent>
                                </li>
                            </ul>
                        </section>
                    </section>

                    <banner-component 
                        v-if="!hasOrder" 
                        :imgUrl="BannerImgUrl"
                        text="Unfortunately we couldn't find your order, try again later."/>
                </main>
            </template>
        </loader-component>
    </main>
</template>