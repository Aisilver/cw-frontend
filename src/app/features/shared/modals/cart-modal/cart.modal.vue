<style scoped lang="scss" src="./cart.modal.scss"></style>
<script lang="ts" src="./cart.modal.ts"></script>

<template>
    <main cart-modal>
        <header>
            <div>
                <h4>Your Cart  <iconComponent name="cart-shopping"/></h4>

                <p v-if="isStudent">{{ Enrollments.length }} Lesosns selected</p>

                <p v-if="isParent">{{ Enrollments.length }} Enrollments selected</p>
            </div>

            <button @click="$props.onClose()" v-if="!Loader?.Loading">
                <iconComponent name="close"/>
            </button>
        </header>

        <hr>

        <bannerComponent 
            v-if="!hasEnrollments"
            :imgUrl="BennerImgUrl"
            text="cart is empty."
            CTA_text="buy a lesson"
            @cta="$props.onClose()"/>

        <section v-if="hasEnrollments">
            <b>Selected Lessons</b>

            <ul class="enrol-wrap">
               <li v-for="enrol in Enrollments" :key="enrol.productId">
                    <lessonCasketComponent :productId="enrol.productId" v-slot="{lesson}">
                        <div id="lesson_content">
                            <div>
                                <imageComponent :src="lesson?.productImg" />

                                <div class="info">
                                    <b>{{ lesson?.name }}</b>

                                    <p>{{ DeseralizeText(lesson?.location) }}</p>
                                </div>
                            </div>

                            <b>${{ lesson?.price }}</b>
                        </div>
                    </lessonCasketComponent>    

                    <button class="stu-del-btn" v-if="isStudent" @click="RemoveForStudent(enrol.productId)">
                        <b>Remove</b>
                        <iconComponent name="trash-can"/>
                    </button>

                    <section class="kids-wrap" v-if="isParent">
                        <header>
                            <b>Assigned children:</b>

                            <button @click="enrol.collapse = !enrol.collapse" :class="{opened: !enrol.collapse}">
                                {{ enrol.collapse ? 'Manage' : 'Collapse' }}
                            </button>
                        </header>

                        <div class="kids-overlap" :class="{collapse: !enrol.collapse}">
                            <ul>
                                <li v-for="kid_enrol in enrol.relatedEnrolmments">
                                    <acctCasketComponent :studentId="kid_enrol.studentId" v-slot="{ acct }">
                                        <userPodComponent :acct="acct" :size="45"/>
                                    </acctCasketComponent>
                                </li>
                            </ul>
                        </div>

                        <section class="assigned-kids-container" :class="{collapse: enrol.collapse}">
                            <ul>
                                <li v-for="kid_enrol in enrol.relatedEnrolmments">
                                    <acctCasketComponent :studentId="kid_enrol.studentId" v-slot="{ acct, user }">
                                        <div id="kid-content">
                                            <userPodComponent :size="40" :acct="acct"/>

                                            <b>{{ user?.firstName }} {{ user?.lastName }}</b>
                                        </div>
                                    </acctCasketComponent>

                                    <button @click="RemoveForParent(enrol.productId, kid_enrol.studentId)">
                                        <iconComponent name="trash-can"/>
                                    </button>
                                </li>
                            </ul>
                        </section>
                    </section>
               </li> 
            </ul>

            <footer>
                <div>
                    <b>Total:</b>

                    <b>${{ GrandTotal }}</b>
                </div>

                <loaderComponent ref="Loader">
                    <template #content>
                        <div id="btn-group">
                            <button @click="ClearCart">
                                <b>Clear Cart</b>
                                <iconComponent name="trash-can"/>
                            </button>

                            <button @click="PlaceOrder()">
                                <b>Place Order</b>
                                <iconComponent name="shopping-cart"/>
                            </button>
                        </div>
                    </template>
                </loaderComponent>
            </footer>
        </section>
    </main>
</template>