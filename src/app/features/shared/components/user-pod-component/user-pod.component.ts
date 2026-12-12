import { defineComponent, ref } from "vue";
import imageComponent from "../image-component/image.component.vue";
import { InjectService } from "@/app/functions/inject-service.func.ts";
import { _UserService } from "@/app/main-services/user-service/user.service.ts";
import { _AccountRouteApiCallService } from "@/app/server/routes/account-route-call/account-route-call.service.ts";
import type { GetAccountQueryMap } from "@shared/routes/index.js";
import type { Account } from "@shared/entities/account.entity.js";
import loaderComponent from "../loader-component/loader.component.vue";

export default defineComponent({
    components: {
        imageComponent,
        loaderComponent
    },

    props: {
        isUser: {
            type: Boolean
        },

        studentId: {
            type: String
        },

        teacherId: {
            type: String
        },

        parentId: {
            type: String
        },

        acct: {
            type: Object
        },

        showInfo: {
            type: Boolean
        },

        size: {
            type: Number,
            required: false
        }
    },

    emits: ["acct"],

    setup() {
        const Userservice = InjectService(_UserService),

        AcctRoutaApiCall = InjectService(_AccountRouteApiCallService),


        Loader = ref<InstanceType<typeof loaderComponent>>(),

        Acct = ref<Account | null>()

        return { Userservice, Acct, AcctRoutaApiCall, Loader }
    },

    watch: {
        acct(value) {
            this.Acct = value
        } 
    },

    async mounted() {
        if(this.isUser)
            this.Acct = this.Userservice.MyAccount
        else if(this.acct) 
            this.Acct = this.acct as Account
        else {
            const query: GetAccountQueryMap = {
                byParentId: this.parentId,

                byStudentId: this.studentId,
                
                byTeacherId: this.parentId
            }

            this.Acct = await this.getAccountbyRelation(query)
        }
    },

    methods: {
        async getAccountbyRelation (query: GetAccountQueryMap) {
            const anyValueIndex = Object.entries(query).findIndex(([, value]) => !value == false)

            try {
                if(!this.Loader || anyValueIndex == -1) throw Error

                const response = await this.Loader.load(() => this.AcctRoutaApiCall.getAccount(undefined, query))

                if(!this.AcctRoutaApiCall.responseChecker(response)) throw Error

                if(!response.data?.profileImg) throw Error

                return response.data

            } catch {
                return null
            }
        }
    }
})