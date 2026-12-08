import type { Subscription } from "@/app/classes/subject-event/types";
import { APP_ENTITY_DUMMY_DATA } from "@/app/configurations/dummy-entity-data.config";
import formComponent from "@/app/features/shared/components/form-component/form.component.vue";
import FormErrMessageComponent from "@/app/features/shared/components/form-err-message/form-err-message.component.vue";
import iconComponent from "@/app/features/shared/components/icon-component/icon.component.vue";
import imageComponent from "@/app/features/shared/components/image-component/image.component.vue";
import imageUploaderComponent from "@/app/features/shared/components/image-uploader-component/image-uploader.component.vue";
import inputComponent from "@/app/features/shared/components/input-component/input.component.vue";
import loaderComponent from "@/app/features/shared/components/loader-component/loader.component.vue";
import type { ImageUploaderData } from "@/app/interfaces/image-uploader-data.int";
import type { Media } from "@shared/entities";
import { defineComponent, ref } from "vue";

export default defineComponent({
    components: {
        iconComponent,
        imageComponent,
        imageUploaderComponent,
        loaderComponent,
        formComponent,
        inputComponent,
        FormErrMessageComponent
    },

    props: {
        LessonToEdit: {
            type: Object
        }
    },

    setup() {
        const NewProduct = ref(APP_ENTITY_DUMMY_DATA.PRODUCT), 
        
        ImageUrlStorageKey = "lesson-image-client-key",
        
        LessonImgUrl = ref<string | Media | null>(sessionStorage.getItem(ImageUrlStorageKey)),

        ImageUploader = ref<InstanceType<typeof imageUploaderComponent>>(),
        
        ImageLoader = ref<InstanceType<typeof loaderComponent>>(),

        ImageUploadSubs = ref<Subscription>(),

        ImageRef = ref<string>(),

        LessonNameModel = ref<InstanceType<typeof inputComponent>>(),

        DescriptionModel = ref<InstanceType<typeof inputComponent>>()

        return {  
            NewProduct,
            ImageUrlStorageKey,
            LessonImgUrl, 
            ImageUploader, 
            ImageLoader,
            ImageUploadSubs,
            ImageRef,
            LessonNameModel,
            DescriptionModel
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
    },

    methods: {
        OnImageUploaded (payload: ImageUploaderData) {
            const {clientUrl, imgRef} = payload

            this.LessonImgUrl = clientUrl

            this.ImageRef = imgRef

            sessionStorage.setItem(this.ImageUrlStorageKey, clientUrl)
        }
    },

    unmounted() {
        this.ImageUploadSubs?.unsubscribe()
    },
})