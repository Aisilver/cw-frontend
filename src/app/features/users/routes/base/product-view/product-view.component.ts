import iconComponent from '@/app/features/shared/components/icon-component/icon.component.vue'
import imageComponent from '@/app/features/shared/components/image-component/image.component.vue'
import userPodComponent from '@/app/features/shared/components/user-pod-component/user-pod.component.vue'
import { TextDeserializer } from '@/app/functions/text-deseralizer.func'
import type { Product } from '@shared/entities'
import { defineComponent, inject, ref } from 'vue'
import { UserPanelPageRouterService } from '../../../services/users-panel-page-router.service'
import { InjectService } from '@/app/functions/inject-service.func'
import { _CartService } from '@/app/features/users/services/cart.service'
import type { Subscription } from '@/app/classes/subject-event/types'
import { _UserService } from '@/app/main-services/user-service/user.service'
import { _GCModalService } from '@/app/features/shared/modals/g-centered-modal.service'
import { OrderService } from '../../../services/order.service'

export default defineComponent({
  components: {
    imageComponent,
    iconComponent,
    userPodComponent,
  },
  props: {
    product: {
      type: Object,
      required: true,
    },
  },

  setup(props, ctx) {
    const Product: Product = Object(props.product),
      userService = InjectService(_UserService),
      cartService = InjectService(_CartService),
      orderService = new OrderService(),
      GC_modal = InjectService(_GCModalService),
      userPanelRouter = ref<UserPanelPageRouterService>(),
      CanPurchase = ref(false),
      CanTeach = ref(false),
      OnCartUpdateSubs = ref<Subscription>()

    return {
      Product,
      userPanelRouter,
      cartService,
      CanPurchase,
      OnCartUpdateSubs,
      GC_modal,
      userService,
      orderService,
      CanTeach
    }
  },

  computed: {
    myAcct() {
      return this.userService.MyAccount
    },

    hasTeachers() {
      return (this.Product.teacherLessons?.length ?? 0) > 0
    },

    canBuySpace() {
      const { Role } = this.userService

      return Role != 'teacher'
    },

    isParent() {
      return this.userService.Role == 'parent'
    },

    isStudent() {
      return this.userService.Role == 'student'
    },

    isTeacher() {
      return this.userService.Role == 'teacher'
    },

    productId() {
      return String(this.Product._id)
    },

    studentId() {
      return String(this.myAcct.studentId)
    },
  },

  mounted() {
    this.userPanelRouter = new UserPanelPageRouterService(this.$router)

    this.OnCartUpdateSubs = this.cartService.onCartUpDate.subscribe(() => this.OnCartUpdate())

    this.OnCartUpdate()
  },

  methods: {
    ToDeatils(product: Product) {
      this.userPanelRouter?.toLesson(String(product._id))
    },

    OnCartUpdate() {
      if (this.isStudent)
        this.CanPurchase = this.orderService.runCanStudentBuyLessonCheck(this.Product)

      if(this.isTeacher)
        this.CanTeach = this.orderService.runCanTeacherTeachLessonCheck(this.Product)
    },

    StudentAddToCart() {
      this.orderService.AddToCartForStudent(this.Product)
    },

    ParentAddToCart() {
      this.orderService.AddToCartForParent(this.Product)
    },

    async TeachLesson() {
      const taughtLesson = await this.orderService.teachLesson(this.Product)

      if(taughtLesson)
        this.CanTeach = false
    },

    CheckAvaliablity(product: Product) {
      this.GC_modal.openCheckLessonAvailabiltyModal(product, (spacesPurchased) => {
        if (spacesPurchased)
          this.Product.availabaleSpaces = this.Product.totalSpaces - spacesPurchased
      })
    },

    Deserializer(str: string) {
      return TextDeserializer(str)
    },
  },
})
