<style scoped lang="scss" src="./users-view.component.scss"></style>
<script lang="ts" src="./users-view.component.ts"></script>

<template>
    <main user-view-component>
        <header>
            <h5>User Details</h5>
        </header>

        <section>
            <header>
                <button @click="mainFeaturesRouter?.goBack('user')">
                    <iconComponent name="arrow-left"/>
                    <b>Back</b>
                </button>
            </header> 

            <loaderComponent ref="Loader">
                <template #content>
                    <main id="main">
                        <usersViewDetailsComponent v-if="hasAccount" :acct="Account" @product_picked="PageRouter?.toLessonDetails($event)"/>

                        <bannerComponent v-if="!hasAccount" :imgUrl="BannerImgUrl" text="user could not be found"/>
                    </main>
                </template>
            </loaderComponent>
        </section>
    </main>
</template>