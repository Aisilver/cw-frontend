import loaderComponent from '@/app/features/shared/components/loader-component/loader.component.vue'
import type { Product } from '@shared/entities'
import { defineComponent, ref } from 'vue'
import { useRoute } from 'vue-router'
import lessonsManagementComponent from '../../components/lessons-mangement/lessons-management.component.vue'
import { InjectService } from '@/app/functions/inject-service.func.ts'
import { _GCModalService } from '@/app/features/shared/modals/g-centered-modal.service.ts'
import { MainFeaturesRouter } from '@/app/features/shared/services/features-router.service.ts'
import iconComponent from '@/app/features/shared/components/icon-component/icon.component.vue'
import bannerComponent from '@/app/features/shared/components/banner-component/banner-component.vue'
import { _LessonRouteCallService } from '@/app/server/routes/lessons-route-call/lessons-route-call.service.ts'
import { APP_IMAGE_PATHs_CONFIGURATIONS } from '@/app/configurations/image-paths.config.ts'

export default defineComponent({
  components: {
    iconComponent,
    loaderComponent,
    lessonsManagementComponent,
    bannerComponent,
  },

  setup() {
    const LessonToEdit = ref<Product>(),
      mainFeaturesRouter = ref<MainFeaturesRouter>(),
      BannerImgUrl = APP_IMAGE_PATHs_CONFIGURATIONS.MISSING_PIECE,
      LessonApiCall = InjectService(_LessonRouteCallService),
      Loader = ref<InstanceType<typeof loaderComponent>>(),
      GC_Modal = InjectService(_GCModalService)

    return {
      LessonToEdit,
      GC_Modal,
      mainFeaturesRouter,
      Loader,
      LessonApiCall,
      BannerImgUrl,
    }
  },

  async mounted() {
    const lessonIdFromParam = String(this.$route.params['lessonId'])

    this.mainFeaturesRouter = new MainFeaturesRouter(this.$router)

    if (!this.Loader) return

    const response = await this.Loader.load(() => this.LessonApiCall.getLesson(lessonIdFromParam), {
      'spinner-loader': { text: 'getting lesson' },
    })

    if (this.LessonApiCall.responseChecker(response)) {
      this.LessonToEdit = response.data
    }
  },

  methods: {
    LessonEdited() {
      this.GC_Modal.openDialogue({
        title: 'update saved',
        message: 'changes have been made successfully',
        type: 'success',
      })

        .then(() => this.Back())
    },

    Failed() {
      this.GC_Modal.openDialogue({
        title: 'failed to update',
        message: 'unfortunately the system failed to update. Please try again later',
        type: 'warning',
      })
    },

    Back() {
      this.mainFeaturesRouter?.goBack('panel')
    },
  },
})
