import { defineComponent, ref } from "vue";
import { _GCModalService } from "../g-centered-modal.service";
import imageUploaderComponent from "../../components/image-uploader-component/image-uploader.component.vue";
import imageComponent from "../../components/image-component/image.component.vue";
import iconComponent from "../../components/icon-component/icon.component.vue";
import loaderComponent from "../../components/loader-component/loader.component.vue";
import type { Subscription } from "@/app/classes/subject-event/types.ts";
import type { ImageUploaderData } from "@/app/interfaces/image-uploader-data.int.ts";
import { APP_ENTITY_DUMMY_DATA } from "@/app/configurations/dummy-entity-data.config.ts";
import inputComponent from "../../components/input-component/input.component.vue";
import formComponent from "../../components/form-component/form.component.vue";
import radioComponent from "../../components/radio-component/radio.component.vue";
import FormErrMessageComponent from "../../components/form-err-message/form-err-message.component.vue";
import { InjectService } from "@/app/functions/inject-service.func.ts";
import { _ParentRouteCallService } from "@/app/server/routes/parent-route-call/parent-route-call.service.ts";
import type { SignUpRequestPayload } from "@shared/routes/index.js";

export default defineComponent({
    components: {
        imageUploaderComponent,
        imageComponent,
        iconComponent,
        loaderComponent,
        inputComponent,
        formComponent,
        radioComponent,
        FormErrMessageComponent
    },

    props: {
      inputs: {
        required: true,
        type: Object
      },

      onClose: {
        required: true,
        type: Function
      }
    },

    setup(props, ctx) {
        const ImgUploader = ref<InstanceType<typeof imageUploaderComponent>>(),

        FirstNameModel = ref<InstanceType<typeof inputComponent>>(),

        LastNameModel = ref<InstanceType<typeof inputComponent>>(),

        ImageUploadLoader = ref<InstanceType<typeof loaderComponent>>(),

        FormLoader = ref<InstanceType<typeof loaderComponent>>(),

        ProfileImg = ref<string | null>(),

        ImgUploadSubs = ref<Subscription>(),

        imageRef = ref<string>(),

        Child = ref(APP_ENTITY_DUMMY_DATA.USER),

        ParentApiCall = InjectService(_ParentRouteCallService),

        ErrorMsg = ref("")

        return { 
            FirstNameModel,
            LastNameModel,
            ImgUploader, 
            ImageUploadLoader,
            ProfileImg,
            FormLoader,
            ImgUploadSubs,
            imageRef,
            Child,
            ParentApiCall,
            ErrorMsg
        }
    },

    mounted() {
        this.ImgUploadSubs = this.ImgUploader?.events.subscribe(ev => {
            const {stage, payload} = ev

            switch(stage) {
                case "started": this.ImageUploadLoader?.openLoader({"spinner-loader": {spinnerSize: 20}})
                    break;
                default: {
                    if(stage == 'completed' && payload)
                        this.OnImageUpladed(payload)

                    this.ImageUploadLoader?.closeLoader()
                }
            }
        })
    },

    methods: {
        OnImageUpladed(payload: ImageUploaderData) {
            const {clientUrl, imgRef} = payload

            this.imageRef = imgRef

            this.ProfileImg = clientUrl
        },

        Submit() {
            const payload: SignUpRequestPayload = {
                user: this.Child,
                account: {
                    type: "dependant", 
                    password: "", 
                    userName: ""
                },
                profileImageRef: this.imageRef,
                role: "student"
            }

            this.FormLoader?.load(() => this.ParentApiCall.registerChild(payload), {"spinner-loader": {spinnerSize: 25}})

            .then(res => {
                if(!this.ParentApiCall.responseChecker(res)) {
                    this.ErrorMsg = String(res.message)

                    setTimeout(() => this.ErrorMsg = "", 3000)
                } else {
                    this.onClose(res.data)
                }
            })
        }
    },

    beforeUnmount() {
        this.ImgUploadSubs?.unsubscribe()
    }
})