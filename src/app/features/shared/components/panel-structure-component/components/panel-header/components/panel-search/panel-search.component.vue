<style scoped lang="scss" src="./panel-search.component.scss"></style>
<script lang="ts" src="./panel-search.component.ts"></script>

<template>
    <main panel-search-component>
        <drop-down-component ref="DropDown" @opened="Search" @closed="OnDropClose" :exemptFromBottomMediaQueryFeature="true">
            <div class="search-container">
                <div>
                    <iconComponent name="magnifying-glass"/>
                </div>
            
                <label>
                    <input type="text" placeholder="Try to searching..." name="search" v-model="Searchtext" @input="OnInput">
                </label>
            </div>

            <template #content>
                <div class="search-field">
                      <loaderComponent ref="Loader" :hideContent="true">
                        <template #content>
                            <section class="search-output">

                                <template v-for="search in SearchOutput">
                                    <div v-if="hasValues(search)" class="search-box">
                                        <b>{{ search.category }}</b>

                                        <ul>
                                            <li v-for="value in search.likeables" @click="Select(search.category, value)">
                                                <imageComponent :src="value.productImg" />

                                                <div class="info">
                                                    <b>{{ value.name }}</b>

                                                    <p>{{ deseralize(value.location) }}</p>

                                                    <p><i>Price:</i> ${{ value.price }}</p>

                                                    <p><i>Available spaces</i>: {{ value.availabaleSpaces }}</p>
                                                </div>
                                            </li>
                                        </ul>
                                    </div>
                                </template>

                                <bannerComponent :imgUrl="BannerImgUrl" :text="bannerText()" v-if="hasNoValuesAtAll"/>
                                
                            </section>
                        </template>
                      </loaderComponent>
                </div>
            </template>
        </drop-down-component>
    </main>
</template>