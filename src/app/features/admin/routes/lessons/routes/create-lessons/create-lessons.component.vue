<style scoped lang="scss" src="./create-lessons.component.scss"></style>
<script lang="ts" src="./create-lessons.component.ts"></script>

<template>
    <main create-lessons-component>
        <header>
            <h5>New Lesson</h5>
        </header>

        <section>
            <button>
                <iconComponent name="arrow-left"/>
                
                <b>Back</b>
            </button>

            <loaderComponent>
                <template #content>
                    <lessonsManagementComponent />
                </template>
            </loaderComponent>
        </section>
    </main>
</template>