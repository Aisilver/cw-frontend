<style scoped lang="scss" src="./lessons-management.component.scss"></style>
<script lang="ts" src="./lessons-management.component.ts"></script>

<template>
    <imageUploaderComponent ref="ImageUploader"/>

    <main lessons-management-component>        
        <section>
            <imageComponent :src="LessonImgUrl"/>

            <loaderComponent ref="ImageLoader">
                <template #content>
                    <button class="icon-hold" @click="ImageUploader?.Upload">
                        <iconComponent name="pen"/>
                    </button>
                </template>
            </loaderComponent>
        </section>

        <formComponent v-slot="{formKey}" @submit="Submit" @change="OnFormChange" ref="FormComponent">
            
            <label>
                <inputComponent ref="LessonNameModel" :formContextKey="formKey">
                    <input 
                        type="text" 
                        name="title"
                        placeholder="Lesson name"
                        maxlength="20"
                        required
                        v-model="NewProduct.name">
                </inputComponent>

                <FormErrMessageComponent v-if="LessonNameModel?.Model.dirty && LessonNameModel.Model.errors?.['required']">
                    This field cannot be empty.
                </FormErrMessageComponent>

                <FormErrMessageComponent v-if="LessonNameModel?.Model.errors?.['LESSON_NAME_EXISTS']">
                    Another {{ NewProduct.type }} with the same name as "{{ NewProduct.name }}" already exists.
                </FormErrMessageComponent>

                <FormErrMessageComponent v-if="LessonNameModel?.Model.errors?.['VALIDATION_FAILED']">
                    Oops, validation failed or an unexpected server error occurred. Please try again.
                </FormErrMessageComponent>
            </label>

            <label>
                <inputComponent :formContextKey="formKey" ref="PriceModel">
                    <input 
                        type="number"
                        placeholder="Price ($)"
                        name="price"
                        required
                        v-model="NewProduct.price">
                </inputComponent>

                <FormErrMessageComponent v-if="PriceModel?.Model.errors?.['INVALID_VALUE']">
                    This field accepts numbers only.
                </FormErrMessageComponent>

                <FormErrMessageComponent v-if="PriceModel?.Model.errors?.['PRICE_TOO_LOW']">
                    Price cannot be less than $20.
                </FormErrMessageComponent>
            </label>

            <section class="type-select">
                <b>Lesson Type</b>

                <section class="wrapper">
                    <div>
                        <radioComponent :modelValue="NewProduct.type">
                            <input 
                                type="radio" 
                                name="type"
                                v-model="NewProduct.type"
                                value="lesson">
                        </radioComponent>
                        <p>Lesson</p>
                    </div>

                    <div>
                        <radioComponent :modelValue="NewProduct.type">
                            <input 
                                type="radio" 
                                name="type"
                                v-model="NewProduct.type"
                                value="activity">
                        </radioComponent>
                        <p>Activity</p>
                    </div>
                </section>
            </section>
            
            <label>
                <inputComponent ref="DescriptionModel" :formContextKey="formKey">
                    <textarea 
                        name="description"
                        required
                        placeholder="Description"
                        maxlength="300"
                        v-model="NewProduct.description">
                    </textarea>
                </inputComponent>

                <FormErrMessageComponent v-if="DescriptionModel?.Model.dirty && DescriptionModel.Model.errors?.['required']">
                    This field cannot be empty.
                </FormErrMessageComponent>
            </label>

            <section class="location-section">
                <b>Location</b>

                <dropDownComponent :hookFromLeft="true" ref="LocationDropDown">
                    <div class="location">
                        <div>
                            {{ deserialize(NewProduct.location) }}
                        </div>

                        <button type="button" id="drop-trigger" :class="{flip: LocationDropDown?.Opened}">
                            <iconComponent name="caret-down"/>
                        </button>
                    </div>

                    <template #content>
                        <ul class="location-drop-down">
                            <li v-for="location in Locations" :class="{active: NewProduct.location == location}" @click="SelectLocation(location)">
                                {{ location }}
                            </li>
                        </ul>
                    </template>
                </dropDownComponent>
            </section>

            <label v-if="!isEditMode">
                <inputComponent :formContextKey="formKey" ref="SpacesModel">
                    <input 
                        type="number"
                        placeholder="Spaces"
                        name="spaces"
                        required
                        v-model="NewProduct.totalSpaces">
                </inputComponent>

                <FormErrMessageComponent v-if="SpacesModel?.Model.errors?.['INVALID_VALUE']">
                    This field accepts numbers only.
                </FormErrMessageComponent>

                <FormErrMessageComponent v-if="SpacesModel?.Model.errors?.['SPACE_IS_LESS_THAN_AVAILABLE_SPACES']">
                    The number of spaces entered cannot be less than the available spaces, Current available spaces is: {{ LessonToEdit?.availabaleSpaces }}.
                </FormErrMessageComponent>

                <FormErrMessageComponent v-if="SpacesModel?.Model.errors?.['SPACE_TOO_LOW']">
                    A '{{ NewProduct.type }}' space cannot be less than 20.
                </FormErrMessageComponent>
            </label>

            <loaderComponent ref="CreateLessonLoader" v-if="!isEditMode">
                <template #content>
                    <button type="submit" :disabled="!formIsValid" :class="{disabled: !formIsValid}">Create {{ NewProduct.type }}</button>
                </template>
            </loaderComponent>

            <section class="edit-btn-group" v-if="isEditMode">
                <button type="button" id="edit-cancel">Cancel</button>

                <loaderComponent ref="EditLessonLoader" v-if="isEditMode">
                    <template #content>
                        <button type="submit" id="edit-submit" :disabled="EditFormisNotValid" :class="{disabled: EditFormisNotValid}">Save Changes</button>
                    </template>
                </loaderComponent>
            </section>
        </formComponent>
    </main>
</template>