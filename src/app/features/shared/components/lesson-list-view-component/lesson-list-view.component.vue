<style scoped lang="scss" src="./lesson-list-view.component.scss"></style>
<script lang="ts" src="./lesson-list-view.component.ts"></script>

<template>
    <main lesson-list-view-component>
        <loader-component ref="Loader">
            <template #content>
                <main class="main">
                    <image-component :src="Lesson?.productImg" />

                    <div class="info">
                        <b>{{ Lesson?.name }}</b>

                        <p>{{ Lesson?.type }}</p>
                        <p>${{ ToLocale(Lesson?.price) }}</p>
                        <p>{{ Deserialize(Lesson?.location) }}</p>
                    </div>
                </main>
            </template>
        </loader-component>
    </main>
</template>