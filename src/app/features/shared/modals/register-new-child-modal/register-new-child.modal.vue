<style scoped lang="scss" src="./register-new-child.modal.scss"></style>
<script lang="ts" src="./register-new-child.modal.ts"></script>

<template>
    <imageUploaderComponent ref="ImgUploader"/>
    <main register-new-child-modal>
        <header>
            <b>Register New Child</b>

            <button :disabled="FormLoader?.Loading" @click="$props.onClose()">
                <iconComponent name="close"/>
            </button>
        </header>

        <section class="img-hold">
            <imageComponent :src="ProfileImg" defaultImg="no-user"/>

            <div class="upload-btn-container">
                <loaderComponent ref="ImageUploadLoader">
                    <template #content>
                        <button id="btn" @click="ImgUploader?.Upload()">
                            <iconComponent name="pen"/>
                        </button>
                    </template>
                </loaderComponent>
            </div>
        </section>

        <b class="err-msg" v-if="ErrorMsg">{{ ErrorMsg }}</b>

        <formComponent v-slot="{ formKey, valid }" @submit="Submit">
            <label>
                <inputComponent :formContextKey="formKey" ref="FirstNameModel">
                    <input 
                        type="text"
                        required
                        placeholder="First name"
                        v-model="Child.firstName"
                        name="firstname"
                        maxlength="15"/>
                </inputComponent>

                <FormErrMessageComponent v-if="FirstNameModel?.Model.dirty && FirstNameModel.Model.errors?.['required']">
                    This field cannot be emty.
                </FormErrMessageComponent>
            </label>

            <label>
                <inputComponent :formContextKey="formKey" ref="LastNameModel">
                    <input 
                        type="text"
                        required
                        placeholder="Last name"
                        v-model="Child.lastName"
                        name="lastname"
                        maxlength="15"/>
                </inputComponent>

                <FormErrMessageComponent v-if="LastNameModel?.Model.dirty && LastNameModel.Model.errors?.['required']">
                    This field cannot be emty.
                </FormErrMessageComponent>
            </label>

            <label>
                <inputComponent :formContextKey="formKey">
                    <input 
                        type="text"
                        placeholder="Middle name"
                        v-model="Child.middleName"
                        name="middlename"
                        maxlength="15"/>
                </inputComponent>
            </label>

            <section class="radio-label">
                <b>Gender</b>

                <div>
                    <div>
                        <radioComponent :modelValue="Child.gender">
                            <input 
                                type="radio"
                                v-model="Child.gender"
                                name="gender"
                                value="male">
                        </radioComponent>

                        <p>Male</p>
                    </div>

                    <div>
                        <radioComponent :modelValue="Child.gender">
                            <input 
                                type="radio"
                                v-model="Child.gender"
                                name="gender"
                                value="female">
                        </radioComponent>

                        <p>Female</p>
                    </div>
                </div>
            </section>

            <loader-component ref="FormLoader">
                <template #content>
                    <button type="submit" id="subButton" :disabled="!valid" :class="{disabled: !valid}">
                        Register Child
                    </button>
                </template>
            </loader-component>
        </formComponent>
    </main>
</template>