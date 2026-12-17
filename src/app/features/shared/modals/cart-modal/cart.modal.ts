import { InjectService } from '@/app/functions/inject-service.func'
import { defineComponent, ref } from 'vue'
import { _CartService } from '../../../users/services/cart.service.ts'
import type { Enrollment, Order } from '@shared/entities'
import type { Subscription } from '@/app/classes/subject-event/types'
import iconComponent from '../../components/icon-component/icon.component.vue'
import acctCasketComponent from '../../components/acct-casket-component/acct-casket.component.vue'
import lessonCasketComponent from '../../components/lesson-casket-component/lesson-casket.component.vue'
import imageComponent from '../../components/image-component/image.component.vue'
import { _UserService } from '@/app/main-services/user-service/user.service.ts'
import { TextDeserializer } from '@/app/functions/text-deseralizer.func.ts'
import bannerComponent from '../../components/banner-component/banner-component.vue'
import { APP_IMAGE_PATHs_CONFIGURATIONS } from '@/app/configurations/image-paths.config.ts'
import userPodComponent from '../../components/user-pod-component/user-pod.component.vue'
import loaderComponent from '../../components/loader-component/loader.component.vue'
import { NumberToString } from '@/app/functions/number-to-string.func.ts'
import { _OrdersRouteApiCallService } from '@/app/server/routes/orders-route-call/orders-route-call.service.ts'
import { OrderService } from '@/app/features/users/services/order.service.ts'
import { _GCModalService } from '../g-centered-modal.service.ts'

type CartEnrolment = {
  productId: string;
  collapse: boolean;
  relatedEnrolmments: Enrollment[]
}

export default defineComponent({
  components: {
    iconComponent,
    acctCasketComponent,
    lessonCasketComponent,
    imageComponent,
    bannerComponent,
    userPodComponent,
    loaderComponent
  },

  props: {
    inputs: {
      required: true,
      type: Object,
    },

    onClose: {
      required: true,
      type: Function,
    },
  },

  setup(props, ctx) {
    const CartService = InjectService(_CartService),
      UserService = InjectService(_UserService),

      OnCartUpdateSubs = ref<Subscription>(),

      Enrollments = ref<CartEnrolment[]>([]),

      BennerImgUrl = APP_IMAGE_PATHs_CONFIGURATIONS.EMPTY_CART,

      GrandTotal = ref(0),

      Loader = ref<InstanceType<typeof loaderComponent>>(),

      orderService = ref(new OrderService()),

      GC_modal = InjectService(_GCModalService)
      
      return { 
        CartService, 
        Enrollments, 
        OnCartUpdateSubs, 
        UserService, 
        BennerImgUrl, 
        GrandTotal, 
        Loader, 
        orderService,
        GC_modal
    }
  },

  mounted() {
    this.OnCartUpdateSubs = this.CartService.onCartUpDate.subscribe(() => {
        this.SetCartEnrollments(this.CartService.getEnrolmentsInCart())

        this.GrandTotal = this.CartService.getGrandTotal()
    })

    this.SetCartEnrollments(this.CartService.getEnrolmentsInCart())

    this.GrandTotal = this.CartService.getGrandTotal()
  },

  computed: {
    isParent() {
      return this.UserService.Role == 'parent'
    },

    isStudent() {
      return this.UserService.Role == 'student'
    },

    hasEnrollments() {
      return this.Enrollments.length > 0
    },
  },

  methods: {
    DeseralizeText(str?: string) {
      return TextDeserializer(str)
    },

    ToLocale(num?: number) {
        return NumberToString(num)
    },

    enrollmentTransform(enrolment: Enrollment): CartEnrolment {
      const { productId } = enrolment

      return {
        productId,
        collapse: true,
        relatedEnrolmments: [enrolment],
      }
    },

    SetCartEnrollments(enrolments: Enrollment[]) {
      const map = new Map<string, CartEnrolment>()

      for (const enrol of enrolments) {
        const { productId } = enrol

        let lesson = map.get(productId)

        if (!lesson) {
          lesson = this.enrollmentTransform(enrol)

          map.set(productId, lesson)
        } else {
          lesson.relatedEnrolmments.push(enrol)
        }
      }

      this.Enrollments = [...map.values()]
    },

    RemoveForStudent(productId: string) {
      const { studentId } = this.UserService.MyAccount

      this.CartService.deleteFromCart({ productId, studentId })
    },

    RemoveForParent(productId: string, studentId: string) {
        this.CartService.deleteFromCart({productId, studentId})
    },

    ClearCart () {
        this.CartService.clearCart()

        this.onClose()
    },

    PlaceOrder () {
        const enrollments = this.CartService.getEnrolmentsInCart(),
        
        newOrder: Order = {
            accountId: String(this.UserService.MyAccount._id),
            enrolmentsBought: enrollments.length,
            status: 'pending',
            total: this.CartService.getGrandTotal(),
            enrollments
        }

        this.Loader?.load(() => this.orderService.placeOrder(newOrder), {"fade-loader": {text: 'placing order'}})

        .then(res => {
            this.GC_modal.openDialogue({
                title: "Order placed successfully",
                message: "your order has been placed successfully and is currently processing.",
                type: "success"
            })

            this.UserService.setEnrollments(this.CartService.getEnrolmentsInCart())

            this.ClearCart()
        })

        .catch((err) => {
            this.GC_modal.openDialogue({
                title: "order failed",
                message: `we were unfortunatly unable to process your order`,
                type: "warning"
            })

            this.onClose()
        })
    }
  },

  unmounted() {
    this.OnCartUpdateSubs?.unsubscribe()
  },
})
