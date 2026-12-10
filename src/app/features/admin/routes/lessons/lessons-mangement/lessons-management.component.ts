import type { Subscription } from "@/app/classes/subject-event/types";
import { APP_ENTITY_DUMMY_DATA } from "@/app/configurations/dummy-entity-data.config";
import formComponent from "@/app/features/shared/components/form-component/form.component.vue";
import FormErrMessageComponent from "@/app/features/shared/components/form-err-message/form-err-message.component.vue";
import iconComponent from "@/app/features/shared/components/icon-component/icon.component.vue";
import imageComponent from "@/app/features/shared/components/image-component/image.component.vue";
import imageUploaderComponent from "@/app/features/shared/components/image-uploader-component/image-uploader.component.vue";
import inputComponent from "@/app/features/shared/components/input-component/input.component.vue";
import loaderComponent from "@/app/features/shared/components/loader-component/loader.component.vue";
import radioComponent from "@/app/features/shared/components/radio-component/radio.component.vue";
import type { ImageUploaderData } from "@/app/interfaces/image-uploader-data.int";
import type { Media, Product } from "@shared/entities";
import { defineComponent, ref } from "vue";
import { LessonPriceValidator } from "../validators/lesson-price.validator";
import { LessonSpacesValidator } from "../validators/lessons-spaces.validator";
import { APP_LESSON_LOCATIONS } from "../configurations/lesson-locations.config";
import { CopyOf } from "@/app/functions/copy-of.func";
import dropDownComponent from "@/app/features/shared/components/drop-down-component/drop-down.component.vue";
import { InjectService } from "@/app/functions/inject-service.func";
import { _LessonRouteCallService } from "@/app/server/routes/lessons-route-call/lessons-route-call.service";
import { SessionStorage } from "@/app/classes/client-storage/clientStorage.class";
import { LessonNameValidator } from "../validators/lesson-name-validator";
import { TextDeserializer } from "@/app/functions/text-deseralizer.func";

const sessionStorage = new SessionStorage()

export default defineComponent({
    components: {
        iconComponent,
        imageComponent,
        imageUploaderComponent,
        loaderComponent,
        formComponent,
        inputComponent,
        radioComponent,
        FormErrMessageComponent,
        dropDownComponent
    },

    props: {
        LessonToEdit: {
            type: Object
        }
    },

    emits: ["lesson_created", "lesson_updated", "failed"],

    setup(props) {
        const NewProduct = ref(APP_ENTITY_DUMMY_DATA.PRODUCT),

        LessonApiCall = InjectService(_LessonRouteCallService),
        
        ImageUrlStorageKey = "lesson-image-client-key",

        SavedImagepayload = sessionStorage.get<ImageUploaderData>(ImageUrlStorageKey),
        
        LessonImgUrl = ref<string | Media | null | undefined>((props.LessonToEdit as Product)?.productImg ?? SavedImagepayload?.clientUrl),

        ImageUploader = ref<InstanceType<typeof imageUploaderComponent>>(),
        
        ImageLoader = ref<InstanceType<typeof loaderComponent>>(),

        ImageUploadSubs = ref<Subscription>(),

        ImageRef = ref<string | undefined>(SavedImagepayload?.imgRef),

        FormComponent = ref<InstanceType<typeof formComponent>>(),

        LessonNameModel = ref<InstanceType<typeof inputComponent>>(),

        DescriptionModel = ref<InstanceType<typeof inputComponent>>(),

        PriceModel = ref<InstanceType<typeof inputComponent>>(),

        SpacesModel = ref<InstanceType<typeof inputComponent>>(),

        CreateLessonLoader = ref<InstanceType<typeof loaderComponent>>(),

        EditLessonLoader = ref<InstanceType<typeof loaderComponent>>(),

        ImageChanged = ref(false),

        LocationChanged = ref(false),

        Locations = CopyOf(APP_LESSON_LOCATIONS),

        LocationDropDown = ref<InstanceType<typeof dropDownComponent>>(),

        EditFormisNotValid = ref(true)

        return {  
            NewProduct,
            ImageUrlStorageKey,
            LessonImgUrl, 
            ImageUploader, 
            ImageLoader,
            ImageUploadSubs,
            ImageRef,
            FormComponent,
            LessonNameModel,
            DescriptionModel,
            PriceModel,
            SpacesModel,
            CreateLessonLoader,
            EditLessonLoader,
            ImageChanged,
            Locations,
            LocationChanged,
            LocationDropDown,
            LessonApiCall,
            EditFormisNotValid
        }
    },

    mounted() {
        this.ImageUploadSubs = this.ImageUploader?.events.subscribe(ev => {
            const {stage, payload, error} = ev

            switch(stage) {
                case "started": this.ImageLoader?.openLoader({"spinner-loader": {spinnerSize: 30}})
                    break
                default: {
                    if(!error && payload)
                        this.OnImageUploaded(payload)

                    this.ImageLoader?.closeLoader()
                }
            }
        })

        this.PriceModel?.addValidator(LessonPriceValidator)

        this.PassedLessonManagement()

        if(this.isEditMode && this.LessonToEdit) {
            this.SpacesModel?.addAlreadyInstantiatedValidator(new LessonSpacesValidator(this.LessonToEdit as Product))

            this.LessonNameModel?.addAlreadyInstantiatedValidator(new LessonNameValidator(this.LessonToEdit as Product))
        } else {
            this.SpacesModel?.addAlreadyInstantiatedValidator(new LessonSpacesValidator())

            this.LessonNameModel?.addAlreadyInstantiatedValidator(new LessonNameValidator())
        }
    },

    computed: {
        formIsValid () {
            if(!this.FormComponent) return false

            return this.FormComponent.valid && !this.LessonImgUrl == false
        },

        isEditMode () {
            return this.LessonToEdit != undefined || this.LessonToEdit != null
        },

        locationChanged () {
            return this.deserialize((this.LessonToEdit as (Product | undefined))?.location) != this.deserialize(this.NewProduct.location)
        }
    },

    methods: {
        PassedLessonManagement () {
            const lessonToEdit = (this.LessonToEdit as Product | undefined)

            if(!lessonToEdit) return

            const {_id, productImg, ...rest} = lessonToEdit

            this.LessonImgUrl = productImg

            this.NewProduct = CopyOf(rest)
        },

        OnImageUploaded (payload: ImageUploaderData) {
            const {clientUrl, imgRef} = payload

            this.LessonImgUrl = clientUrl

            this.ImageRef = imgRef

            if(this.isEditMode) {
                this.ImageChanged = true

                this.EditFormisNotValid = this.EditFormIsNotValid_validator()
            }
            
            sessionStorage.set(this.ImageUrlStorageKey, payload)
        },

        SelectLocation (location: string) {
            if(this.isEditMode)
                this.EditFormisNotValid = this.EditFormIsNotValid_validator()

            this.NewProduct.location = location

            this.LocationDropDown?.CloseDropDown()
        },

        async Submit() {
            try {
                if(!this.isEditMode) {
                    if(!this.CreateLessonLoader) return

                    const response = await this.CreateLessonLoader.load(() => this.LessonApiCall.createLesson({lesson: this.NewProduct, imageRef: this.ImageRef}), {
                        "spinner-loader": {
                            spinnerSize: 30
                        }
                    })

                    if(!this.LessonApiCall.responseChecker(response)) throw Error(response.message)

                        this.$emit("lesson_created", this.NewProduct)
                } else {
                    const {_id} = (this.LessonToEdit as Product);

                    if(!this.EditLessonLoader || !_id) return

                    const response = await this.EditLessonLoader.load(() => this.LessonApiCall.updateLesson(_id, {lesson: this.NewProduct, imageRef: this.ImageRef}), {
                        "spinner-loader": {
                            spinnerSize: 30
                        }
                    })

                    if(!this.LessonApiCall.responseChecker(response)) throw Error(response.message)
                        this.$emit("lesson_updated")
                }
            } catch (error: any) {
                this.$emit("failed", error.message)
            }
        },

        EditFormIsNotValid_validator () {
            if(!this.FormComponent || !this.isEditMode) return true

            const ImageOrlocationChanged = this.ImageChanged || this.locationChanged

            if(this.FormComponent.pristine() && !ImageOrlocationChanged) return true
            
            return !this.formIsValid
        },

        OnFormChange() {
            if(this.isEditMode)
                this.EditFormisNotValid = this.EditFormIsNotValid_validator()
        },

        deserialize(str?: string) {
            return TextDeserializer(str)
        }
    },

    unmounted() {
        this.ImageUploadSubs?.unsubscribe()

        sessionStorage.delete(this.ImageUrlStorageKey)
    },
})