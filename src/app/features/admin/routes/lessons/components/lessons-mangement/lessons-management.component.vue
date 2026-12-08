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

        <formComponent v-slot="{formKey, valid}">
            
            <label>
                <inputComponent ref="LessonNameModel" :formContextKey="formKey">
                    <input 
                        type="text" 
                        name="title"
                        placeholder="Lesson name"
                        required
                        v-model="NewProduct.name">
                </inputComponent>

                <FormErrMessageComponent v-if="LessonNameModel?.Model.dirty && LessonNameModel.Model.errors?.['required']">
                    This field cannot be empty.
                </FormErrMessageComponent>
            </label>

            <label>
                <inputComponent :formContextKey="formKey">
                    <input 
                        type="number"
                        placeholder="Price ($)"
                        name="price"
                        required
                        v-model="NewProduct.price">
                </inputComponent>
            </label>
            
            <label>
                <inputComponent ref="DescriptionModel" :formContextKey="formKey">
                    <textarea 
                        name="description"
                        required
                        placeholder="Description"
                        maxlength="200"
                        v-model="NewProduct.description">
                    </textarea>
                </inputComponent>

                <FormErrMessageComponent v-if="DescriptionModel?.Model.dirty && DescriptionModel.Model.errors?.['required']">
                    This field cannot be empty.
                </FormErrMessageComponent>
            </label>

            <label>
                <inputComponent :formContextKey="formKey">
                    <input 
                        type="number"
                        placeholder="Spaces"
                        name="spaces"
                        required
                        v-model="NewProduct.totalSpaces">
                </inputComponent>
            </label>

            
        </formComponent>
    </main>
</template>