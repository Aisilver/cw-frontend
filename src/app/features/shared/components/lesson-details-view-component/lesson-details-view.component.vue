<style scoped lang="scss" src="./lesson-details-view.component.scss"></style>
<script lang="ts" src="./lesson-details-view.component.ts"></script>

<template>
    <main lessons-details-view-component>
        <header>
            <imageComponent :src="Lesson.productImg" />

            <div class="over-lay">
                <h1>{{ Lesson.name }}</h1>
            </div>
        </header>

        <section class="description">
            <h3>About this {{ Lesson.type }}</h3>

            <div>
                <p>{{ Lesson.description }}</p>
                
                <hr>

                <span>
                    <iconComponent name="location"/>

                    <b>{{ deserialize(Lesson.location) }}</b>
                </span>
            </div>
        </section>

        <section class="call_to_action" v-if="CTA_text">

            <button @click="$emit('cta')" :class="{disabled: CTA_blurred}">
           
                <iconComponent v-if="CTA_icon_name" :name="CTA_icon_name"/>
              
                <b>{{ CTA_text }}</b>
           
            </button>
        
        </section>

        <section class="spaces-info">
            <div>
                <p>Total capacity</p>

                <b>{{ Lesson.totalSpaces }}</b>
            </div>

            <div>
                <p>Available Spaces</p>

                <b>{{ Lesson.availabaleSpaces }}</b>
            </div>
        </section>

        <section class="teachers">
            <header>
                <h3>Teachers</h3>

                <b>{{ (Lesson.teacherLessons?.length ?? 0) }} Teachers</b>
            </header>

            <div v-if="!hasTeachers" class="empty">No Teachers</div>

            <ul v-if="hasTeachers">
                <li v-for="t_lesson in Lesson.teacherLessons">
                    <acctCasketComponent :teacherId="t_lesson.teacherId"  v-slot="{ acct, user }">
                        <div id="teacher_content" @click="SelectAccount(acct?._id)">
                            <div>
                                <userPodComponent :acct="acct" :size="45"/>

                                <b>{{ user?.firstName }}  {{ user?.lastName }}</b>
                            </div>
                    
                            <iconComponent name="user"/>
                        </div>
                    </acctCasketComponent>
                </li>
            </ul>
        </section>

        <section class="students">
            <header>
                <h3>Enrollments</h3>

                <b>{{ (Lesson.enrollments?.length ?? 0) }} Students</b>
            </header>

            <div v-if="!hasEnrolments" class="empty">No Students</div>

            <ul v-if="hasEnrolments">
                <li v-for="enrol in Lesson.enrollments">
                    <acctCasketComponent :studentId="enrol.studentId" v-slot="{ acct, user }">
                        <div id="student_content" @click="SelectAccount(acct?._id)">
                            <div>
                                <userPodComponent :acct="acct" :size="45"/>

                                <b>{{ user?.firstName }}  {{ user?.lastName }}</b>
                            </div>

                            <p :class="enrol.status">{{ enrol.status }}</p>
                        </div>
                    </acctCasketComponent>
                </li>
            </ul>
        </section>
    </main>
</template>