import { defineComponent, ref } from "vue";
import imageComponent from "../image-component/image.component.vue";
import { InjectService } from "@/app/functions/inject-service.func.ts";
import { _UserService } from "@/app/main-services/user-service/user.service.ts";
import type { Media } from "@shared/entities/media.entity.js";
import { _AccountRouteApiCallService } from "@/app/server/routes/account-route-call/account-route-call.service.ts";

export default defineComponent({
    components: {
        imageComponent
    },

    props: {
        isUser: {
            type: Boolean
        },

        studentId: {
            type: String
        },

        acct: {
            type: Object
        },

        size: {
            type: Number,
            required: false
        }
    },

    setup() {
        const Userservice = InjectService(_UserService),

        AcctRoutaApiCall = InjectService(_AccountRouteApiCallService),

        ImageComponent = ref<InstanceType<typeof imageComponent>>(),

        ProfileImg = ref<Media | null>()

        return { Userservice, ProfileImg, AcctRoutaApiCall, ImageComponent }
    },

    async mounted() {
        if(this.isUser)
            this.ProfileImg = this.Userservice.MyAccount.profileImg

        if(this.studentId)
            this.ProfileImg = await this.getProfileImgByStudentId(this.studentId)
    },

    methods: {
        async getProfileImgByStudentId (studentId: string) {
            try {
                if(!this.ImageComponent?.loader) throw Error

                const response = await this.ImageComponent.loader.load(() => this.AcctRoutaApiCall.getAccount(undefined, {byStudentId: studentId}))

                if(!this.AcctRoutaApiCall.responseChecker(response)) throw Error

                if(!response.data?.profileImg) throw Error

                return response.data.profileImg

            } catch {
                return null
            }
        }
    }
})  