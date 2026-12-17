import { defineComponent, ref } from "vue";
import imageComponent from "../image-component/image.component.vue";
import { InjectService } from "@/app/functions/inject-service.func.ts";
import { _UserService } from "@/app/main-services/user-service/user.service.ts";
import { _AccountRouteApiCallService } from "@/app/server/routes/account-route-call/account-route-call.service.ts";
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

        acct: {
            type: Object
        },

        size: {
            type: Number
        }
    },

    emits: ["acct"],

    setup() {
        const Userservice = InjectService(_UserService),

        Acct = ref<Account | null>()

        return { Userservice, Acct }
    },

    watch: {
        acct(value) {
            this.Acct = value
        } 
    },

    mounted() {
        if(this.isUser)
            this.Acct = this.Userservice.MyAccount
        else 
            this.Acct = this.$props.acct as Account
    },
})