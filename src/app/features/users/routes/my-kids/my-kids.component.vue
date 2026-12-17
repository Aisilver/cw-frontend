<style scoped lang="scss" src="./my-klds.component.scss"></style>
<script lang="ts" src="./my-kids.component.ts"></script>

<template>
    <main orders-component>
        <header>
            <h5>My Kids</h5>
        </header>
 
        <section>
            <div>
                <button @click="AddChild">
                    <icon-component name="plus"/>
                    <b>Add Child</b>
                </button>
            </div>
            <loader-component ref="Loader">
                <template #content>
                    <main id="main">

                        <table v-if="hasKids">
                            <thead>
                                <tr>
                                    <th>Child</th>
                                    <th>Gender</th>
                                    <th>Enrollments</th>
                                    <th></th>
                                </tr>
                            </thead>

                            <tbody>
                                <tr v-for="stu in MyKids">
                                    <acct-casket-component :studentId="stu._id" v-slot="{ acct , user }">
                                        <div id="student_content">
                                            <td class="img-hold">
                                                <user-pod-component :acct="acct" :size="45"/>

                                                <b>{{ user?.firstName }} {{ user?.lastName }}</b>
                                            </td>
                                            <td>
                                                <p>{{ user?.gender }}</p>
                                            </td>
                                            <td>
                                                <p>{{ stu.enrollments?.length }} Lessons</p>
                                            </td>
                                            <td>
                                                <button @click="ViewChild(acct)">View Details</button>
                                            </td>
                                        </div>
                                    </acct-casket-component>
                                </tr>
                            </tbody>
                        </table>

                        <banner-component 
                            v-if="!hasKids" 
                            :imgUrl="BannerImgUrl" 
                            text="you haven't registered any children yet, when you do it will app appear here."
                            CTA_text="register a child"
                            @cta="AddChild"/>
                    </main>
                </template>
            </loader-component>
        </section>
    </main>
</template>