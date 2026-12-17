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
                                    <th>Enrollments</th>
                                    <th></th>
                                </tr>
                            </thead>

                            <tbody>
                                <tr v-for="lesson in Lessons" :key="lesson._id">
                                    <td class="img-container">
                                        <imageComponent :src="lesson.productImg"/>
                                    </td>

                                    <td>
                                        <p>{{ lesson.name }}</p>
                                    </td>
                                    <td>
                                        <p>{{ lesson.type }}</p>
                                    </td>
                                    <td>
                                        <p>${{ lesson.price }}</p>
                                    </td>
                                    <td>
                                        <p>{{ deserialize(lesson.location) }}</p>
                                    </td>

                                    <td class="enrollments">
                                        <p v-if="!hasEnrollments(lesson.enrollments)">None</p>

                                        <div v-if="hasEnrollments(lesson.enrollments)">
                                            <div v-for=" enrollment in getFirstFourStudents(lesson.enrollments)" :key="enrollment._id">
                                                <acctCasketComponent :studentId="enrollment.studentId" v-slot="{ acct }">
                                                
                                                    <userPodComponent :acct="acct" :size="35" />
                                                
                                                </acctCasketComponent>
                                            </div>

                                            
                                        </div>
                                    </td>

                                    <td class="action">
                                        <dropDownComponent :hookFromRight="true" :groupName="DropDownGroupName">
                                            <button id="drop-trigger">
                                                <iconComponent name="ellipsis"/>
                                            </button>

                                            <template #content>
                                                <ul>
                                                    <li @click="PageRouter?.toLessonDetails(lesson._id)">
                                                        <iconComponent name="info" />

                                                        <b>Details</b>
                                                    </li>

                                                    <li @click="PageRouter?.toEditLesson(lesson._id)">
                                                        <iconComponent name="pen" />

                                                        <b>Edit</b>
                                                    </li>

                                                    <li @click="checkAvailablity(lesson)">
                                                        <iconComponent name="calendar-check" />

                                                        <b>Availability</b>
                                                    </li>
                                                </ul>
                                            </template>
                                        </dropDownComponent>
                                    </td>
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