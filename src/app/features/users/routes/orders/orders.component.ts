import { APP_IMAGE_PATHs_CONFIGURATIONS } from "@/app/configurations/image-paths.config";
import bannerComponent from "@/app/features/shared/components/banner-component/banner-component.vue";
import loaderComponent from "@/app/features/shared/components/loader-component/loader.component.vue";
import orderListViewComponent from "@/app/features/shared/components/order-list-view-component/order-list-view.component.vue";
import { MainFeaturesRouter } from "@/app/features/shared/services/features-router.service";
import { InjectService } from "@/app/functions/inject-service.func";
import { _UserService } from "@/app/main-services/user-service/user.service";
import { _OrdersRouteApiCallService } from "@/app/server/routes/orders-route-call/orders-route-call.service";
import type { Order } from "@shared/entities";
import { defineComponent, ref } from "vue";

export default defineComponent({
    components: {
        loaderComponent,
        bannerComponent,
        orderListViewComponent
    },
    
    setup(props, ctx) {
        const MyOrders = ref<Order[]>([]),

        Loader = ref<InstanceType<typeof loaderComponent>>(),

        BannerImgUrl = APP_IMAGE_PATHs_CONFIGURATIONS.EMPTY,

        mainFeatures = ref<MainFeaturesRouter>(),

        userService = InjectService(_UserService),

        OrdersApiCall = InjectService(_OrdersRouteApiCallService)

        return { MyOrders, BannerImgUrl, mainFeatures, userService, Loader, OrdersApiCall }
    },

    computed: {
        hasOrders () {
            return this.MyOrders.length > 0
        }
    },

    mounted() {
        this.mainFeatures = new MainFeaturesRouter(this.$router)

        this.Loader?.load(() => this.OrdersApiCall.getMyOrders(String(this.userService.MyAccount._id)), {"spinner-loader": {spinnerSize: 60, text: "getting your orders"}})

        .then(res => {
            if(!this.OrdersApiCall.responseChecker(res)) return

            this.MyOrders = res.data
        })
    },

    methods: {
        ToBase() {
            this.mainFeatures?.toApp(this.userService.MyAccount.userName)
        }
    }
})