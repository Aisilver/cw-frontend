<style scoped lang="scss" src="./users-panel-base.component.scss"></style>
<script lang="ts" src="./users-panel-base.component.ts"></script>

<template>
    <main user-panel-base-component>
        <header>
            <h5>Home</h5>

            <div>
                <drop-down-component ref="DropDown">
                    <button id="drop-trigger">
                        <icon-component name="arrow-down-a-z"/>

                        <b>Sort</b>
                    </button>

                    <template #content>
                        <div id="sort-dropdown">
                            <b>Sort by:</b>

                            <hr>

                            <ul>
                                <li v-for="sort in SortList" @click="SortByFunc(sort)">
                                    <span :class="{active: sort == SortBy}"></span>
                                    <p>{{ sort }}</p>
                                </li>
                            </ul>

                            <hr>

                            <footer>
                                <b>Order</b>

                                <div>
                                    <button @click="SortOrderFunc('acs')" :class="{active: SortOrder == 'acs'}">
                                        <icon-component name="arrow-up-short-wide"/>
                                        <b>Ascending</b>
                                    </button>
                                    <button  @click="SortOrderFunc('desc')"  :class="{active: SortOrder == 'desc'}">
                                        <icon-component name="arrow-down-short-wide"/>
                                        <b>Descending</b>
                                    </button>
                                </div>
                            </footer>
                        </div>
                    </template>
                </drop-down-component>
            </div>
        </header>

        <loader-component ref="Loader">
            <template #content>
                <main id="main">
                    <ul v-if="hasLessons">
                        <li v-for="lesson in Lessons" :key="lesson._id">
                            <product-view-component :product="lesson"/>
                        </li>
                    </ul>

                    <banner-component 
                        :imgUrl="BannerImgUrl"
                        v-if="!hasLessons"
                        text="there are currently no lessons at the moment, they will appear here when they are available"/>
                </main>
            </template>
        </loader-component>
    </main>
</template>