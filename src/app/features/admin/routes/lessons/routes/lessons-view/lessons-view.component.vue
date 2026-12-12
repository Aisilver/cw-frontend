<style scoped lang="scss" src="./lessons-view.component.scss"></style>
<script lang="ts" src="./lessons-view.component.ts"></script>

<template>
    <main lessons-view-component>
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
                            CTA_text="Edit Lesson" 
                            CTA_icon_name="pen" 
                            @cta="LessonViewCtaClicked"
                            @studentSelected="LessonViewStudentSelect($event)"
                            @teacherSelected="LessonViewTeacherSelect($event)"/>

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