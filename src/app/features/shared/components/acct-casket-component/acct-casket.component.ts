import { defineComponent, inject, ref } from "vue";
import loaderComponent from "../loader-component/loader.component.vue";
import { InjectService } from "@/app/functions/inject-service.func.ts";
import { _UserService } from "@/app/main-services/user-service/user.service.ts";
import type { Account } from "@shared/entities/account.entity.js";
import { _AccountRouteApiCallService } from "@/app/server/routes/account-route-call/account-route-call.service.ts";
import type { GetAccountQueryMap } from "@shared/routes/index.js";

export default defineComponent({
    components: {
        loaderComponent
    },

    props: {
        accountId: {
            type: String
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

        query: {
            type: Object
        }
    },

    setup(props, ctx) {
        const AcctApicall = InjectService(_AccountRouteApiCallService),

        Acct = ref<Account | null>(),

        Loader = ref<InstanceType<typeof loaderComponent>>()
        
        return { AcctApicall, Acct, Loader }
    },

    computed: {
        User () {
            return this.Acct?.user
        },

        relationalQuery() {
            const query: GetAccountQueryMap = {
                byParentId: this.parentId,

                byStudentId: this.studentId,
                
                byTeacherId: this.teacherId,

                ...this.$props.query
            },
            
            anyValueIndex = Object.entries(query).findIndex(([, value]) => !value == false)

            if(!anyValueIndex) return undefined

            return query
        }
    },  

    mounted() {
        const call = () => this.accountId ? this.AcctApicall.getAccount(this.accountId, this.query) : this.AcctApicall.getAccountByRelation(this.relationalQuery)

        this.Loader?.load(() => call())

        .then(res => {
            this.Acct = res.data
        })
    },
})