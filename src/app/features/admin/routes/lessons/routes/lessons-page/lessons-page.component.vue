<style scoped lang="scss" src="./lessons-page.component.scss"></style>
<script lang="ts" src="./lessons-page.component.ts"></script>

<template>
    <main lessons-page-component>
        <header>
            <h5>Lessons</h5>
        </header>

        <section>
            <button @click="PageRouter?.toCreateLesson">New Lesson</button>
            
            <div class="search">
                <label>
                    <input type="text" placeholder="Search Lessons ..." v-model="Search" @input="OnInput">
                </label>

                <div class="icon-wrap">
                    <icon-component name="magnifying-glass"/>
                </div>
            </div>

            <loader-component ref="Loader">
                <template #content>
                    <section class="content">
                        <table v-if="hasLessons">
                            <thead>
                                <tr>
                                    <th></th>
                                    <th>Lesson</th>
                                    <th>Type</th>
                                    <th>Price ($)</th>
                                    <th>Location</th>
                                    <th></th>
                                </tr>
                            </thead>

                            <tbody>
                                <tr v-for="lesson in Lessons" :key="lesson._id">
                                    <td>
                                        <imageComponent :src="lesson.productImg"/>
                                    </td>

                                    <td>
                                        {{ lesson.name }}
                                    </td>
                                    <td></td>
                                    <td></td>
                                    <td></td>
                                    <td></td>

                                </tr>
                            </tbody>
                        </table>

                        <banner-component v-if="!hasLessons" :imgUrl="BannerImgUrl" :text="bannerText" :CTA_text="ctaText" @cta="onCTA"/>
                    </section> 
                </template>
            </loader-component>
        </section>
    </main>
</template>