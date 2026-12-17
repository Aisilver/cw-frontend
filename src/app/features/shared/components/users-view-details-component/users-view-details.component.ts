import type { Account } from '@shared/entities'
import { defineComponent } from 'vue'
import userPodComponent from '../user-pod-component/user-pod.component.vue'
import { DateToString } from '@/app/functions/date-to-string.func.ts'
import lessonListViewComponent from '../lesson-list-view-component/lesson-list-view.component.vue'
import orderListViewComponent from '../order-list-view-component/order-list-view.component.vue'
import { InjectService } from '@/app/functions/inject-service.func.ts'
import { _UserService } from '@/app/main-services/user-service/user.service.ts'
import acctCasketComponent from '../acct-casket-component/acct-casket.component.vue'
import { _UserViewDetailsService } from './services/user-view-details.service.ts'

export default defineComponent({
  components: {
    acctCasketComponent,
    userPodComponent,
    lessonListViewComponent,
    orderListViewComponent
  },
  props: {
    acct: {
      type: Object,
      required: true,
    },
  },

  setup(props, ctx) {
    const Accoont = props.acct as Account,

    userService = InjectService(_UserService),

    service = InjectService(_UserViewDetailsService)

    return { Accoont, userService, service }
  },

  computed: {
    profileImgSize () {
      return window.innerWidth < 500 ? 80 : 150
    },

    userDetails() {
      return this.Accoont.user
    },

    role() {
      return this.userService.getRole(this.Accoont)
    },

    JoinedAt() {
      return DateToString(this.Accoont.createdAt)
    },

    getProductRelationShips () {
      return [...(this.Accoont?.myLessons ?? []), ...(this.Accoont?.myEnrolments ?? [])]
    },

    hasProductRelations() {
      return this.getProductRelationShips.length > 0
    },

    hasOrders() {
      return (this.Accoont.myOrders?.length ?? 0) > 0
    },

    isAnAdmin () {
      return this.userService.Role == 'admin'
    },

    isStudent() {
      return this.role == "student"
    },

    isTeacher() {
      return this.role == "teacher"
    },

    isParent () {
      return this.role == "parent"
    },

    hasKids() {
      return (this.Accoont.myKids?.length ?? 0) > 0
    },

    isAdependant () {
      return this.Accoont.type == 'dependant'
    },

    canHaveOrders() {
      return (this.role == 'student' || this.role == 'parent') && !this.isAdependant
    },

    parentId() {
      return this.Accoont.myParent?.accountId
    }
  },

  methods: {
    ProductPicked (productId: string) {
      this.service.Event.emit({target: "product", id: productId})
    },

    AccountPicked (accountId: string) {
      this.service.Event.emit({target: "account", id: accountId})
    }
  }
})
