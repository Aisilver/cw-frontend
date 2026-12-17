import { APP_IMAGE_PATHs_CONFIGURATIONS } from "@/app/configurations/image-paths.config";
import { PanelPageRouterService } from "@/app/features/admin/services/panel-page-router.service";
import bannerComponent from "@/app/features/shared/components/banner-component/banner-component.vue";
import iconComponent from "@/app/features/shared/components/icon-component/icon.component.vue";
import loaderComponent from "@/app/features/shared/components/loader-component/loader.component.vue";
import usersViewDetailsComponent from "@/app/features/shared/components/users-view-details-component/users-view-details.component.vue";
import { MainFeaturesRouter } from "@/app/features/shared/services/features-router.service";
import { InjectService } from "@/app/functions/inject-service.func";
import { _AccountRouteApiCallService } from "@/app/server/routes/account-route-call/account-route-call.service";
import type { Account } from "@shared/entities";
import type { GetAccountQueryMap } from "@shared/routes";
import { defineComponent, ref } from "vue";

export default defineComponent({
    components: {
        iconComponent,
        loaderComponent,
        bannerComponent,
        usersViewDetailsComponent
    },

    setup() {
        const Loader = ref<InstanceType<typeof loaderComponent>>(),

        BannerImgUrl = APP_IMAGE_PATHs_CONFIGURATIONS.MISSING_PIECE,

        Account = ref<Account | null>(null),

        AccountApiCall = InjectService(_AccountRouteApiCallService),

        mainFeaturesRouter = ref<MainFeaturesRouter>(),

        PageRouter = ref<PanelPageRouterService>()

        return { Loader, Account, AccountApiCall, BannerImgUrl, mainFeaturesRouter, PageRouter }
    },

    computed: {
        hasAccount() {
            return this.Account != null || this.Account != undefined
        }
    },

    mounted() {
        const accountId = this.$route.params['accountId'],

        query: GetAccountQueryMap = this.$route.query

        this.mainFeaturesRouter = new MainFeaturesRouter(this.$router)

        const call = () => accountId ? 
            this.AccountApiCall.getAccount(String(accountId), {...query, full: true}) :

            this.AccountApiCall.getAccountByRelation({...query, full: true})

        this.Loader?.load(() => call(), {
            "spinner-loader": 
            {
                spinnerSize: 60, 
                text: "getting user"
            }
        })

        .then(res => {
            if(!this.AccountApiCall.responseChecker(res)) return

            this.Account = res.data
        })
    }
})