<style scoped lang="scss" src="./edit-lessons.component.scss"></style>
<script lang="ts" src="./edit-lessons.component.ts"></script>

<template>
    <main edit-lessons-component>
        <header>
            <h5>Edit Lesson</h5>
        </header>

        <section>
            <button @click="Back">
                <iconComponent name="arrow-left"/>
                
                <b>Back</b>
            </button>

            <loader-component ref="Loader" :hideContent="true">
                <template #content>
                    <section id="main">
                        <h4>Editing: <span>{{ LessonToEdit?.name }}</span></h4>

                        <lessonsManagementComponent v-if="LessonToEdit" :LessonToEdit="LessonToEdit" @lesson_updated="LessonEdited"/>

                        <bannerComponent v-if="!LessonEdited" />
                    </section>
                </template>
            </loader-component>
        </section>
    </main>
</template>
