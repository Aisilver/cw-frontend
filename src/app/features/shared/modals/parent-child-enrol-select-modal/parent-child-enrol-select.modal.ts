import { defineComponent, ref } from "vue";
import iconComponent from "../../components/icon-component/icon.component.vue";
import bannerComponent from "../../components/banner-component/banner-component.vue";
import loaderComponent from "../../components/loader-component/loader.component.vue";
import { APP_IMAGE_PATHs_CONFIGURATIONS } from "@/app/configurations/image-paths.config.ts";
import { InjectService } from "@/app/functions/inject-service.func.ts";
import { _ParentRouteCallService } from "@/app/server/routes/parent-route-call/parent-route-call.service.ts";
import type { Student } from "@shared/entities/student.entity.js";
import acctCasketComponent from "../../components/acct-casket-component/acct-casket.component.vue";
import userPodComponent from "../../components/user-pod-component/user-pod.component.vue";
import type { Product } from "@shared/entities/product.entity.js";
import { _CartService } from "@/app/features/users/services/cart.service.ts";

export default defineComponent({
    components: {
        iconComponent,
        bannerComponent,
        loaderComponent,
        acctCasketComponent,
        userPodComponent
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
        const Lesson = props.inputs as Product,
        
        Loader = ref<InstanceType<typeof loaderComponent>>(),

        BannerImgUrl = APP_IMAGE_PATHs_CONFIGURATIONS.MISSING_PIECE,

        ParentApiCall = InjectService(_ParentRouteCallService),

        Kids = ref<Student[]>([]),

        SelectedKids = ref<string[]>([]),

        cartService = InjectService(_CartService)

        return { Loader, BannerImgUrl, ParentApiCall, Kids, Lesson, SelectedKids, cartService }
    },

    computed: {
        hasKids() {
            return this.Kids.length > 0
        }
    },

    mounted() {
        this.Loader?.load(() => this.ParentApiCall.getMyKids({include_enrollments: true}), {
            "spinner-loader": {
                spinnerSize: 50,
                text: "getting kids"
            }
        })
        .then(res => {
            this.Kids = res.data
        })
    },

    methods: {
        ToggleKid(studentId?: string){
            if(this.Selected(studentId)) {
                const index = this.SelectedKids.findIndex(id => studentId)

                if(index != -1)
                    this.SelectedKids.splice(index, 1)

                this.cartService.deleteFromCart({studentId, productId: this.Lesson._id})

            } else {
                this.SelectedKids.push(String(studentId))

                this.cartService.addSingle(String(studentId), this.Lesson)
            }
        },

        Selected(studentId?: string) {
            return this.SelectedKids.findIndex(id => id == studentId) > -1
        },

        AlreadyEnrolled (student: Student) {
            return (student.enrollments?.findIndex(en => en.productId == this.Lesson._id) ?? -1) > -1
        }
    }
})