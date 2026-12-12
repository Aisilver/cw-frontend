import { APP_IMAGE_PATHs_CONFIGURATIONS } from '@/app/configurations/image-paths.config'
import bannerComponent from '@/app/features/shared/components/banner-component/banner-component.vue'
import iconComponent from '@/app/features/shared/components/icon-component/icon.component.vue'
import lessonDetailsViewComponent from '@/app/features/shared/components/lesson-details-view-component/lesson-details-view.component.vue'
import loaderComponent from '@/app/features/shared/components/loader-component/loader.component.vue'
import { MainFeaturesRouter } from '@/app/features/shared/services/features-router.service'
import { InjectService } from '@/app/functions/inject-service.func'
import { _LessonRouteCallService } from '@/app/server/routes/lessons-route-call/lessons-route-call.service'
import type { Product } from '@shared/entities'
import { defineComponent, ref } from 'vue'
import { PanelPageRouterService } from '../../../../services/panel-page-router.service'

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
      BannerImgUrl = APP_IMAGE_PATHs_CONFIGURATIONS.MISSING_PIECE,
      Lesson = ref<Product | null>(null),
      mainFeaturesRouter = ref<MainFeaturesRouter>(),
      PageRouter = ref<PanelPageRouterService>()

    return { Loader, Lesson, LessonApICall, BannerImgUrl, mainFeaturesRouter, PageRouter }
  },

  async mounted() {
    this.mainFeaturesRouter = new MainFeaturesRouter(this.$router)

    this.PageRouter = new PanelPageRouterService(this.$router)

    const LessinIdFromParam = String(this.$route.params['lessonId'])

    if (!this.Loader) return

    const response = await this.Loader.load(
      () =>
        this.LessonApICall.getLesson(LessinIdFromParam, {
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

    if (!this.LessonApICall.responseChecker(response)) return

    this.Lesson = response.data
  },

  methods: {
    Back() {
      this.mainFeaturesRouter?.goBack('panel')
    },

    LessonViewCtaClicked() {
      this.PageRouter?.toEditLesson(this.Lesson?._id)
    },

    LessonViewStudentSelect(studentId: string) {
        this.PageRouter?.toAccountView(undefined, {byStudentId: studentId})
    },

    LessonViewTeacherSelect(teacherId: string) {
        this.PageRouter?.toAccountView(undefined, {byTeacherId: teacherId})
    }
  },
})
