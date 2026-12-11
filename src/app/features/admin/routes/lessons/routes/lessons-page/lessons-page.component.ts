import { Debouncer } from '@/app/classes/debouncer/debouncer.class'
import { APP_IMAGE_PATHs_CONFIGURATIONS } from '@/app/configurations/image-paths.config'
import bannerComponent from '@/app/features/shared/components/banner-component/banner-component.vue'
import iconComponent from '@/app/features/shared/components/icon-component/icon.component.vue'
import loaderComponent from '@/app/features/shared/components/loader-component/loader.component.vue'
import type { Enrollment, Product } from '@shared/entities'
import { defineComponent, ref } from 'vue'
import { LessonsPageRouterService } from '../../services/lessons-page-router.service'
import { InjectService } from '@/app/functions/inject-service.func'
import { _LessonRouteCallService } from '@/app/server/routes/lessons-route-call/lessons-route-call.service'
import imageComponent from '@/app/features/shared/components/image-component/image.component.vue'
import { TextDeserializer } from '@/app/functions/text-deseralizer.func'
import userPodComponent from '@/app/features/shared/components/user-pod-component/user-pod.component.vue'
import dropDownComponent from '@/app/features/shared/components/drop-down-component/drop-down.component.vue'
import { _ModalService } from '@/app/main-services/modal-service/modal.service'
import { _DropDownService } from '@/app/features/shared/components/drop-down-component/services/drop-down.service'
import { _GCModalService } from '@/app/features/shared/modals/g-centered-modal.service'

export default defineComponent({
  components: {
    loaderComponent,
    iconComponent,
    bannerComponent,
    imageComponent,
    userPodComponent,
    dropDownComponent
  },

  setup() {
    const Search = ref<string>(),
      
    debouncer = new Debouncer(1000),
      
    Lessons = ref<Product[]>([]),

    BannerImgUrl = APP_IMAGE_PATHs_CONFIGURATIONS.EMPTY,

    PageRouter = ref<LessonsPageRouterService>(),
    
    Loader = ref<InstanceType<typeof loaderComponent>>(),

    LessonApiCall = InjectService(_LessonRouteCallService),

    GC_Modal = InjectService(_GCModalService),

    DropDownGroupName = "enrollment-table",

    DropDownService = InjectService(_DropDownService)

    return { 
      Search, 
      debouncer, 
      Lessons, 
      BannerImgUrl, 
      PageRouter, 
      Loader, 
      LessonApiCall,
      DropDownGroupName,
      DropDownService,
      GC_Modal
    }
  },

  computed: {
    hasLessons() {
      return this.Lessons.length > 0
    },

    bannerText() {
      if (!this.Search) {
        return "You haven't added any lessons yet. Start by creating your first lesson or activity."
      } else {
        return `We couldn't find any lessons matching "${this.Search}". Try adjusting your search or exploring other activities.`
      }
    },

    ctaText() {
        if(!this.Search) {
            return "create a lesson"
        } else {
            return "clear search"
        }
    }
  },

  mounted() {
    this.PageRouter = new LessonsPageRouterService(this.$router)

    this.LoadLessons()
  },

  methods: {
    OnInput() {
        this.debouncer.debounce(() => this.LoadLessons())
    },

    async LoadLessons() {
        if(!this.Loader) return

        const response = await this.Loader.load(() => this.LessonApiCall.getLessons(
          {
            keyword: this.Search,
            include_enrollments: true
          }), {
            "spinner-loader": {
            spinnerSize: 60, 
            text: "getting lessons"
          }
        }),

        {state, data} = response

        if(state != "succeeded") return

        this.Lessons = data ?? []

        //@ts-ignore
        this.checkAvailablity(this.Lessons[0])
    },

    onCTA () {
      if(this.ctaText.includes("create")){
          this.PageRouter?.toCreateLesson()
      }else {
          this.Search = undefined

          this.LoadLessons()
      }
    },

    deserialize(str: any) {
      return TextDeserializer(str)
    },

    hasEnrollments (enrollments: Enrollment[] = []) {
      return enrollments.length > 0
    },

    getFirstFourStudents (enrollments: Enrollment[] = []): Enrollment[] {
      return enrollments.slice(0, 4)
    },

    checkAvailablity (lesson: Product) {
      this.DropDownService.closeAllInGroup(this.DropDownGroupName)
      
      this.GC_Modal.openCheckLessonAvailabiltyModal(lesson)
    }
  }
})