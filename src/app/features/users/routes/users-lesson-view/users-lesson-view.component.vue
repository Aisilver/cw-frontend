<style scoped lang="scss" src="./users-lesson-view.component.scss"></style>
<script lang="ts" src="./users-lesson-view.component.ts"></script>

<template>
    <main users-lessons-view-component>
        <header>
            <h5>Lesson Details</h5>
        </header>
 
        <section>
            <button @click="Back">
                <icon-component name="arrow-left"/> <b>Back</b>
            </button>

            <loader-component ref="Loader">
                <template #content>
                    <main id="main">
                        <lesson-details-view-component 
                            :lesson="Lesson" 
                            v-if="Lesson" 
                            :CTA_text="cta_text" 
                            :CTA_icon_name="cta_icon_name" 
                            :CTA_blurred="CTA_blur"
                            @cta="OnCTA"
                            @account_select="OnAccountSelect($event)"/>

                        <banner-component 
                            v-if="!Lesson"
                            :imgUrl="BannerImgUrl" 
                            CTA_text= "go back"
                            text="Oops, couldn't find the lesson you're looking for. It may have been removed or is no longer available."
                            @cta="Back"/>
                    </main>
                </template>
            </loader-component>
        </section>
    </main>
</template>