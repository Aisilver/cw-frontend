<style scoped lang="scss" src="./product-view.component.scss"></style>
<script lang="ts" src="./product-view.component.ts"></script>

<template>
    <main product-view-component>
        <header>
            <p class="type">{{ Product.type }}</p>

            <div class="teacher-pan" v-if="hasTeachers">
                <span v-for="t_lesson in Product.teacherLessons" :key="t_lesson.teacherId">
                    <userPodComponent :size="35" :teacherId="t_lesson.teacherId"/>
                </span>
            </div>

            <imageComponent :src="Product.productImg"/>
        </header>

        <section class="body">
            <div class="title_price">
                <b>{{ Product.name }}</b>

                <p>${{ Product.price }}</p>
            </div>

            <div class="info">
                <div>
                    <iconComponent name="location-dot"/>
                    <p>{{ Deserializer(Product.location) }}</p>
                </div>

                <div>
                    <iconComponent name="chair"/>
                    <b>{{ Product.totalSpaces }}</b>
                </div>
            </div>


            <div class="description">
                <b>Description</b>

                <hr>

                <p>{{ Product.description }}</p>
            </div>

            <footer>
                <div class="btn-group">
                    <button @click="CheckAvaliablity(Product)">Check Avaliability</button>
                    <button @click="ToDeatils(Product)">View Details</button>
                </div>

                <span v-if="isStudent" @click="StudentAddToCart" :class="{disabled: !CanPurchase}">
                    <iconComponent name="cart-shopping"/>
                </span>

                <span v-if="isParent" @click="ParentAddToCart">
                    <iconComponent name="users"/>
                </span>

                <span v-if="isTeacher" @click="TeachLesson" :class="{disabled: !CanTeach}">
                    <iconComponent name="person-chalkboard"/>
                </span>
            </footer>
        </section>
    </main>
</template>