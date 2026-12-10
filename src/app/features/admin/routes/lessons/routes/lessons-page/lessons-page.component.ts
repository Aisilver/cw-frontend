import { Debouncer } from '@/app/classes/debouncer/debouncer.class'
import { APP_IMAGE_PATHs_CONFIGURATIONS } from '@/app/configurations/image-paths.config'
import bannerComponent from '@/app/features/shared/components/banner-component/banner-component.vue'
import iconComponent from '@/app/features/shared/components/icon-component/icon.component.vue'
import loaderComponent from '@/app/features/shared/components/loader-component/loader.component.vue'
import type { Product } from '@shared/entities'
import { defineComponent, ref } from 'vue'
import { LessonsPageRouterService } from '../../services/lessons-page-router.service'
import { InjectService } from '@/app/functions/inject-service.func'
import { _LessonRouteCallService } from '@/app/server/routes/lessons-route-call/lessons-route-call.service'
import imageComponent from '@/app/features/shared/components/image-component/image.component.vue'

export default defineComponent({
  components: {
    loaderComponent,
    iconComponent,
    bannerComponent,
    imageComponent
  },

  setup() {
    const Search = ref<string>(),
      
    debouncer = new Debouncer(1000),
      
    Lessons = ref<Product[]>([]),

    BannerImgUrl = APP_IMAGE_PATHs_CONFIGURATIONS.EMPTY,

    PageRouter = ref<LessonsPageRouterService>(),
    
    Loader = ref<InstanceType<typeof loaderComponent>>(),

    LessonApiCall = InjectService(_LessonRouteCallService)

    return { 
        Search, 
        debouncer, 
        Lessons, 
        BannerImgUrl, 
        PageRouter, 
        Loader, 
        LessonApiCall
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

        const response = await this.Loader.load(() => this.LessonApiCall.getLessons({keyword: this.Search}), {"spinner-loader": {spinnerSize: 60, text: "getting lessons"}}),

        {state, data} = response

        if(state != "succeeded") return

        this.Lessons = data ?? []
    },

    onCTA () {
        if(this.ctaText.includes("create")){
            this.PageRouter?.toCreateLesson()
        }else {
            this.Search = undefined

            this.LoadLessons()
        }
    }
  },
})
