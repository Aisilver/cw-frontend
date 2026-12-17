<style scoped lang="scss" src="./parent-child-enrol-select.modal.scss"></style>
<script lang="ts" src="./parent-child-enrol-select.modal.ts"></script>

<template>
    <main parent-child-enrol-select-modal>
        <header>
            <div>
                <b>Child enrol Select</b>
                <p>Select who to enrol into "{{ Lesson.name }}" {{ Lesson.type }}</p>
            </div>
            <button @click="$props.onClose()" :disabled="Loader?.Loading">
                <iconComponent name="close"/>
            </button>
        </header>

        <hr>

        <section>
            <loaderComponent ref="Loader">
                <template #content>
                    <ul id="children_content" v-if="hasKids">
                        <li v-for="kid in Kids">
                            <acctCasketComponent :studentId="kid._id" v-slot="{acct, user}">
                                <div id="child_content">
                                    <div class="top" :class="{blur: AlreadyEnrolled(kid)}">
                                        <div>
                                            <userPodComponent :acct="acct" :size="45"/>

                                            <b>{{ user?.firstName }} {{ user?.lastName }}</b>
                                        </div>

                                        <button @click="ToggleKid(kid?._id)" :class="{active: Selected(kid?._id)}">
                                            <iconComponent name="check"/>
                                        </button>
                                    </div>

                                    <p class="text" v-if="AlreadyEnrolled(kid)">Has alredy been enrolled</p>
                                </div>
                            </acctCasketComponent>
                        </li>
                    </ul>

                    <bannerComponent
                        v-if="!hasKids" 
                        :imgUrl="BannerImgUrl" 
                        CTA_text="close" 
                        text="You haven't enrolled any children." 
                        @cta="$props.onClose()"/>
                </template>
            </loaderComponent>
        </section>
    </main>
</template>