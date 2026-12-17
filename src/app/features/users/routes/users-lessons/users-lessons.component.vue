<style scoped lang="scss" src="./users-lessons.component.scss"></style>
<script lang="ts" src="./users-lessons.component.ts"></script>

<template>
    <main users-lessons-component>
        <header>
            <h5>{{ title }}</h5>
        </header>

        <section>
            <loader-component ref="Loader">
                <template #content>
                    <main id="main">

                        <table v-if="hasLessons">
                            <thead>
                                <tr>
                                    <th>Lesson</th>
                                    <th>type</th>
                                    <th>Location</th>
                                    <th></th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="prod_relation in Lessons">
                                    <lesson-casket-component :productId="prod_relation.productId" v-slot="{ lesson }">
                                        <div id="lesson_content">
                                            <td class="lesson-img">
                                                <image-component :src="lesson?.productImg" />

                                                <b>{{ lesson?.name }}</b>
                                            </td>
                                            
                                            <td>{{ lesson?.type }}</td>

                                            <td>{{ deseralize(lesson?.location) }}</td>
                                            
                                            <td>
                                                <button @click="ToLesson(prod_relation.productId)">View details</button>
                                            </td>
                                        </div>
                                    </lesson-casket-component>
                                </tr>
                            </tbody>
                        </table>

                        <banner-component 
                            v-if="!hasLessons" 
                            :imgUrl="BannerImgUrl" 
                            :text="bannerText"
                            :CTA_text="bannerCTAText"
                            @cta="CTA"/>
                    </main>
                </template>
            </loader-component>
        </section>
    </main>
</template>