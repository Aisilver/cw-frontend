import { APP_IMAGE_PATHs_CONFIGURATIONS } from '@/app/configurations/image-paths.config'
import bannerComponent from '@/app/features/shared/components/banner-component/banner-component.vue'
import iconComponent from '@/app/features/shared/components/icon-component/icon.component.vue'
import lessonDetailsViewComponent from '@/app/features/shared/components/lesson-details-view-component/lesson-details-view.component.vue'
import loaderComponent from '@/app/features/shared/components/loader-component/loader.component.vue'
import { MainFeaturesRouter } from '@/app/features/shared/services/features-router.service'
import { InjectService } from '@/app/functions/inject-service.func'
import { _UserService } from '@/app/main-services/user-service/user.service'
import { _LessonRouteCallService } from '@/app/server/routes/lessons-route-call/lessons-route-call.service'
import type { Product } from '@shared/entities'
import { defineComponent, ref } from 'vue'
import { OrderService } from '../../services/order.service'
import { UserPanelPageRouterService } from '../../services/users-panel-page-router.service'

export default defineComponent({
  components: {
    loaderComponent,
    lessonDetailsViewComponent,
    bannerComponent,
    iconComponent,
  },

  setup() {
    const Loader = ref<InstanceType<typeof loaderComponent>>(),
      
      LessonApICall = InjectService(_LessonRouteCallService),

      UserService = InjectService(_UserService),
      
      BannerImgUrl = APP_IMAGE_PATHs_CONFIGURATIONS.MISSING_PIECE,

      orderService = new OrderService(),
      
      Lesson = ref<Product | null>(null),
      
      mainFeaturesRouter = ref<MainFeaturesRouter>(),

      userPanelFeaturesRouter = ref<UserPanelPageRouterService>(),

      CTA_blur = ref(false)

    return { 
      Loader, 
      Lesson, 
      LessonApICall, 
      BannerImgUrl, 
      mainFeaturesRouter, 
      UserService,
      orderService,
      CTA_blur,
      userPanelFeaturesRouter
    }
  },

  computed: {
    role(){
      return this.UserService.Role
    },

    cta_text () {
      let text = ""

      switch(this.role) {
        case 'student':
        case 'parent': text = "Add to Cart"
          break
        default: text = 'Teach Lesson'
      }

      return text
    },

    cta_icon_name () {
      let iconName = ''

      switch(this.role) {
        case 'student':
        case 'parent': iconName = 'shopping-cart'
          break
        default: iconName = 'person-chalkboard'
      }

      return iconName
    }
  },

  async mounted() {
    this.mainFeaturesRouter = new MainFeaturesRouter(this.$router)

    this.userPanelFeaturesRouter = new UserPanelPageRouterService(this.$router)

    this.Loader?.load(() =>
        this.LessonApICall.getLesson(String(this.$route.params['lessonId']), {
          include_enrollments: true,
          include_teacherLessons: true,
        }),

      {
        'spinner-loader': {
          spinnerSize: 60,
          text: 'getting lesson',
        },
      },
    )

    .then(res => {
      if (!this.LessonApICall.responseChecker(res)) return

      this.Lesson = res.data

      this.CTA_blur = this.blurCTA()
    })
  },

  methods: {
    Back() {
      this.mainFeaturesRouter?.goBack("user")
    },

    blurCTA() {
      if(!this.Lesson) return true

      if(this.role == 'student') {
        const canBuy = this.orderService.runCanStudentBuyLessonCheck(this.Lesson)

        return canBuy ? false : true 
      } else if (this.role == 'teacher') {
        const canTeach = this.orderService.runCanTeacherTeachLessonCheck(this.Lesson)

        return canTeach ? false : true
      }

      return false
    },

    async OnCTA() {
      if(!this.Lesson) return

      switch(this.role) {
        case 'student': {
          this.orderService.AddToCartForStudent(this.Lesson);

          this.CTA_blur = true
        }
          break
        case 'teacher': {
          const taughLesson = await this.orderService.teachLesson(this.Lesson)

          this.CTA_blur = taughLesson ?? false
        } break
        case 'parent': {
          this.orderService.AddToCartForParent(this.Lesson)
        }
      }
    },

    OnAccountSelect(accountId: string) {
      this.userPanelFeaturesRouter?.toAcct(accountId)
    }
  },
})
