<style scoped lang="scss" src="./home.component.scss"></style>
<script lang="ts" src="./home.component.ts"></script>

<template>
    <main home-component>
        <nav-component/>

        <section>
            <div class="left">
                <div class="img-wrap">
                    <img :src="MobileLandingImageUrl" alt="">
                </div>

                <h3>LEARN, PLAY, GROW</h3>

                <h1>Discover more. Do more.</h1>

                <p>Explore exciting activities, develop new skills, and make every after-school moment count. Find the perfect classes for your child's interests and talents.</p>

                <button @click="SignUp" v-if="!UserIsLoggedIn">Explore Activites. <span><iconComponent name="arrow-right"/></span></button>

                <button @click="Login" v-if="UserIsLoggedIn">Continue Exploring... <iconComponent name="arrow-right"/></button>
            </div>

            <div class="right">
                <div class="circle" ref="CircleDOM"></div>

                <img :src="LandingImageUrl" ref="LandingImageDOM">
            </div>
        </section>
    </main>
</template>