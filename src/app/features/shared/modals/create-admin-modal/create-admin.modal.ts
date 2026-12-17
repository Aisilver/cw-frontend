import { defineComponent, ref } from "vue";
import loaderComponent from "../../components/loader-component/loader.component.vue";
import { Debouncer } from "@/app/classes/debouncer/debouncer.class.ts";
import { InjectService } from "@/app/functions/inject-service.func.ts";
import { _AdminRouteCallService } from "@/app/server/routes/admin-route-call/admin-route-call.service.ts";
import { _UserService } from "@/app/main-services/user-service/user.service.ts";
import { MainFeaturesRouter } from "../../services/features-router.service.ts";

export default defineComponent({
    components: {
        loaderComponent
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
        const Loader = ref<InstanceType<typeof loaderComponent>>(),

        AdminApiCall = InjectService(_AdminRouteCallService),

        UserService = InjectService(_UserService),

        dbouncer = new Debouncer(1000),

        Passphrese = ref<string>(""),

        ErrorMsg = ref()

        return { Loader, dbouncer, AdminApiCall, Passphrese, ErrorMsg, UserService}
    },

    methods: {
        onInput() {
            this.dbouncer.debounce(() => this.CreateAdmin())

            this.ErrorMsg = ""
        },

        CreateAdmin() {
            this.Loader?.load(() => this.AdminApiCall.createAdmin(this.Passphrese), {"spinner-loader": {spinnerSize: 15}})

            .then(res => {
                if(!this.AdminApiCall.responseChecker(res))
                    this.ErrorMsg = String(res.message)
                else {
                    this.UserService.setAdmin(res.data)
                    
                    this.onClose(res)
                }
            })
        }
    }
})