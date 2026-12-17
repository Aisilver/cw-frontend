import { APP_IMAGE_PATHs_CONFIGURATIONS } from '@/app/configurations/image-paths.config'
import bannerComponent from '@/app/features/shared/components/banner-component/banner-component.vue'
import loaderComponent from '@/app/features/shared/components/loader-component/loader.component.vue'
import { MainFeaturesRouter } from '@/app/features/shared/services/features-router.service'
import { InjectService } from '@/app/functions/inject-service.func'
import { _UserService } from '@/app/main-services/user-service/user.service'
import { _LessonRouteCallService } from '@/app/server/routes/lessons-route-call/lessons-route-call.service'
import type { ApiResponse } from '@shared/common'
import type { ProductRelationship } from '@shared/entities'
import { defineComponent, ref } from 'vue'
import { UserPanelPageRouterService } from '../../services/users-panel-page-router.service'
import lessonCasketComponent from '@/app/features/shared/components/lesson-casket-component/lesson-casket.component.vue'
import imageComponent from '@/app/features/shared/components/image-component/image.component.vue'
import { TextDeserializer } from '@/app/functions/text-deseralizer.func'

export default defineComponent({
  components: {
    loaderComponent,
    bannerComponent,
    imageComponent,
    lessonCasketComponent,
  },
  setup() {
    const userService = InjectService(_UserService),
      Loader = ref<InstanceType<typeof loaderComponent>>(),
      Lessons = ref<ProductRelationship<string>[]>([]),
      BannerImgUrl = APP_IMAGE_PATHs_CONFIGURATIONS.EMPTY,
      mainFeaturesRouter = ref<MainFeaturesRouter>(),
      LessonsAPiCall = InjectService(_LessonRouteCallService),
      UsersPageROuter = ref<UserPanelPageRouterService>()

    return {
      userService,
      Loader,
      Lessons,
      BannerImgUrl,
      mainFeaturesRouter,
      LessonsAPiCall,
      UsersPageROuter,
    }
  },

  computed: {
    title() {
      return this.userService.Role == 'student' ? 'my enrollments' : 'my lessons'
    },

    bannerText() {
      if (this.userService.Role == 'student') return "you haven't enrolled in any lesson yet"
      else return "you haven't picked any lesson to teach yet."
    },

    bannerCTAText() {
      if (this.userService.Role == 'student') return 'enroll in a lesson'
      else return 'teach a lesson'
    },

    hasLessons() {
      return this.Lessons.length > 0
    },
  },

  mounted() {
    this.mainFeaturesRouter = new MainFeaturesRouter(this.$router)

    this.UsersPageROuter = new UserPanelPageRouterService(this.$router)

    const { Role, MyAccount } = this.userService,
      { studentId, teacherId } = MyAccount,
      promise = (): Promise<ApiResponse<ProductRelationship<string>[]>> =>
        Role == 'student'
          ? this.LessonsAPiCall.getMyEnrollments(String(studentId))
          : this.LessonsAPiCall.getMyTeacherLessons(String(teacherId))

    this.Loader?.load(() => promise(), {
      'spinner-loader': { spinnerSize: 50, text: 'getting lessons' },
    })

      .then((res) => {
        if (!this.LessonsAPiCall.responseChecker(res)) return

        this.Lessons = res.data
      })
  },

  methods: {
    CTA() {
      this.mainFeaturesRouter?.toApp()
    },

    ToLesson(productId: string) {
      this.UsersPageROuter?.toLesson(productId)
    },

    deseralize(str?: string) {
      return TextDeserializer(str)
    },
  },
})
