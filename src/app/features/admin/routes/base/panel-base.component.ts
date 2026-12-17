import { APP_IMAGE_PATHs_CONFIGURATIONS } from "@/app/configurations/image-paths.config";
import bannerComponent from "@/app/features/shared/components/banner-component/banner-component.vue";
import iconComponent from "@/app/features/shared/components/icon-component/icon.component.vue";
import loaderComponent from "@/app/features/shared/components/loader-component/loader.component.vue";
import orderListViewComponent from "@/app/features/shared/components/order-list-view-component/order-list-view.component.vue";
import { InjectService } from "@/app/functions/inject-service.func";
import { NumberToString } from "@/app/functions/number-to-string.func";
import { _UserService } from "@/app/main-services/user-service/user.service";
import { _AnalyticsRouteApiCallService } from "@/app/server/routes/analytics-route-call/analytics-route-call.service";
import { _OrdersRouteApiCallService } from "@/app/server/routes/orders-route-call/orders-route-call.service";
import type { Order } from "@shared/entities";
import type { Analytics } from "@shared/entities/analytics.entity";
import { defineComponent, ref } from "vue";

export default defineComponent({
    components: {
        loaderComponent,
        iconComponent,
        bannerComponent,
        orderListViewComponent
    },

    setup() {
        const UserService = InjectService(_UserService),

        AnalyticsLoader = ref<InstanceType<typeof loaderComponent>>(),

        OrdersLoader = ref<InstanceType<typeof loaderComponent>>(),

        AnalyticsApiCall = InjectService(_AnalyticsRouteApiCallService),

        OrdersApiCall = InjectService(_OrdersRouteApiCallService),

        BannerImgUrl = APP_IMAGE_PATHs_CONFIGURATIONS.EMPTY,

        Analytics = ref<Analytics>(),

        Orders = ref<Order []>([])
        
        return { 
            UserService, 
            Analytics, 
            AnalyticsLoader, 
            OrdersLoader, 
            AnalyticsApiCall, 
            Orders, 
            BannerImgUrl,
            OrdersApiCall
        }
    },

    computed: {
        hasOrders() {
            return this.Orders.length > 0
        }
    },

    mounted() {
        this.AnalyticsLoader?.load(() => this.AnalyticsApiCall.getAnalytics())

        .then(res => {
            if(!this.AnalyticsApiCall.responseChecker(res)) return

            this.Analytics = res.data
        })


        this.OrdersLoader?.load(() => this.OrdersApiCall.getOrders(), {"spinner-loader": {spinnerSize: 60, text: "getting orders"}})

        .then(res => {
            if(!this.OrdersApiCall.responseChecker(res)) return

            this.Orders = res.data
        })
    },

    methods: {
        ToLocale(num?: number) {
            return NumberToString(num)
        } 
    }
})