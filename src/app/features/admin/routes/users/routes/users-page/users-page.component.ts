import { Debouncer } from "@/app/classes/debouncer/debouncer.class";
import { APP_IMAGE_PATHs_CONFIGURATIONS } from "@/app/configurations/image-paths.config";
import { PanelPageRouterService } from "@/app/features/admin/services/panel-page-router.service";
import bannerComponent from "@/app/features/shared/components/banner-component/banner-component.vue";
import iconComponent from "@/app/features/shared/components/icon-component/icon.component.vue";
import loaderComponent from "@/app/features/shared/components/loader-component/loader.component.vue";
import userPodComponent from "@/app/features/shared/components/user-pod-component/user-pod.component.vue";
import { InjectService } from "@/app/functions/inject-service.func";
import { _AccountRouteApiCallService } from "@/app/server/routes/account-route-call/account-route-call.service";
import type { Roles } from "@shared/common";
import type { Account, User } from "@shared/entities";
import { defineComponent, ref } from "vue";

export default defineComponent({
    components: {
        loaderComponent,
        iconComponent,
        bannerComponent,
        userPodComponent
    },

    setup(props, ctx) {
        const AccountApiCall = InjectService(_AccountRouteApiCallService),

        Users = ref<User[]>([]),

        Loader = ref<InstanceType<typeof loaderComponent>>(),

        debouncer = new Debouncer(1000),

        SearchKeyWord = ref(""),

        BannerImgUrl = APP_IMAGE_PATHs_CONFIGURATIONS.EMPTY,

        PageRouter = ref<PanelPageRouterService>()

        return { Users, AccountApiCall, Loader, debouncer, SearchKeyWord, BannerImgUrl, PageRouter }
    },

    computed: {
        hasAccounts () {
            return this.Users.length > 0
        },

        bannerText () {
            if(!this.SearchKeyWord) 
                return "There are no accounts available to display at the moment. New accounts will appear here once they have been created."
            else 
                return `We couldn't find any users matching "${this.SearchKeyWord}". Try adjusting your search or clearing the search to view all users.`
        }
    },

    mounted() {
        this.PageRouter = new PanelPageRouterService(this.$router)

        this.LoadAccounts()
    },

    methods: {
        OnInput() {
            this.debouncer.debounce(() => this.LoadAccounts())
        },

        LoadAccounts () {
            this.Loader?.load(() => this.AccountApiCall.getAccounts({keyword: this.SearchKeyWord}), {"spinner-loader": {text: "getting users", spinnerSize: 60}})
  
            .then(res => {
                if(!this.AccountApiCall.responseChecker(res)) return
  
                this.Users = res.data
            })
        },

        TransformToAccount (user: User): Account {
            const {account, ...rest} = user,

            newAccount = {...account, user: rest}

            return newAccount as Account
        },

        Role(user: User): Roles {
            const {studentId, parentId, teacherId, adminId} = (user.account as Account)

            if(studentId)
                return "student"
            else if(parentId)
                return "parent"
            else if (teacherId)
                return "teacher"
            else if(adminId)
                return "admin"
            else 
                //@ts-ignore
                return "unknown"
        },

        ToDateString (date?: string | Date) {
            //@ts-ignore
            const _date = new Date(date)

            return _date.toLocaleDateString("en-US", {
                month: "short",
                day: "numeric"
            });
        },

        toUserDetails (user: User) {
            this.PageRouter?.toAccountView(user.account?._id)
        }
    }
})