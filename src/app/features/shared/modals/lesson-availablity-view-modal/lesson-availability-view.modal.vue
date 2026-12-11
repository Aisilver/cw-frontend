<style scoped lang="scss" src="./lesson-availability-view.modal.scss"></style>
<script lang="ts" src="./lesson-availability-view.modal.ts"></script>

<template>
    <main lesson-availability-component>
        <loader-component ref="Loader">
            <template #content>
                <main id="main">
                    
                    <header>
                        <h4>{{ lesson.type }} Availabilty</h4>
                        <p>Check available spaces for this activity.</p>
                    </header>
                    
                    <hr>
                    
                    <section>
                        <b>{{ lesson.name }}</b>

                        <div>
                            <span>
                                <icon-component name="location"/>
                            </span>
                        </div>
                    </section>
                </main>
            </template>
        </loader-component>
    </main>
</template>