import { defineComponent, ref } from "vue";
import loaderComponent from "../../components/loader-component/loader.component.vue";
import { InjectService } from "@/app/functions/inject-service.func.ts";
import { _OrdersRouteApiCallService } from "@/app/server/routes/orders-route-call/orders-route-call.service.ts";
import type { Order } from "@shared/entities/order-entity.js";
import bannerComponent from "../../components/banner-component/banner-component.vue";
import { APP_IMAGE_PATHs_CONFIGURATIONS } from "@/app/configurations/image-paths.config.ts";
import iconComponent from "../../components/icon-component/icon.component.vue";
import { _UserService } from "@/app/main-services/user-service/user.service.ts";
import { DateToString } from "@/app/functions/date-to-string.func.ts";
import { NumberToString } from "@/app/functions/number-to-string.func.ts";
import userPodComponent from "../../components/user-pod-component/user-pod.component.vue";
import acctCasketComponent from "../../components/acct-casket-component/acct-casket.component.vue";
import lessonCasketComponent from "../../components/lesson-casket-component/lesson-casket.component.vue";
import imageComponent from "../../components/image-component/image.component.vue";

export default defineComponent({
    components: {
        loaderComponent,
        bannerComponent,
        imageComponent,
        iconComponent,
        acctCasketComponent,
        lessonCasketComponent,
        userPodComponent
    },

    props: {
      inputs: {
        required: true,
        type: String
      },
    
      onClose: {
        required: true,
        type: Function
      }
    },

    setup(props, ctx) {
        const OrderId: string = String(props.inputs),

        Loader = ref<InstanceType<typeof loaderComponent>>(),

        OrdersApiCall = InjectService(_OrdersRouteApiCallService),

        Order = ref<Order | null>(null),

        BannerImgUrl = APP_IMAGE_PATHs_CONFIGURATIONS.MISSING_PIECE,

        UserService = InjectService(_UserService)

        return { OrderId, OrdersApiCall, Loader, Order, BannerImgUrl, UserService }
    },

    computed: {
        hasOrder () {
            return !this.Order == false
        },

        OrdereAt () {
            return this.dateToString(this.Order?.createdAt)
        },

        isAdmin() {
            return this.UserService.Role == 'admin'
        },

        hasEnrollments () {
            return (this.Order?.enrollments?.length ?? 0) > 0
        },

        customer() {
            return this.Order?.account
        },

        customerRole () {
            return this.UserService.getRole(this.customer)
        }
    },

    mounted() {
        this.Loader?.load(() => this.OrdersApiCall.getOrder(this.OrderId), {"spinner-loader": {spinnerSize: 50, text: "getting order"}})

        .then(res => {
            if(!this.OrdersApiCall.responseChecker(res)) return

            this.Order = res.data
        })
    },

    methods: {
        ToLocale(num?: number) {
            return NumberToString(num)
        },

        dateToString(date:any) {
            return DateToString(date)
        }
    }
})