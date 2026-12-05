import { defineComponent, ref } from 'vue'
import navComponent from '../shared/components/nav-component/nav.component.vue'
import { InjectService } from '@/app/functions/inject-service.func.ts'
import { _UserService } from '@/app/main-services/user-service/user.service.ts'
import { MainFeaturesRouter } from '../shared/services/features-router.service.ts'
import iconComponent from '../shared/components/icon-component/icon.component.vue'
import { APP_IMAGE_PATHs_CONFIGURATIONS } from '@/app/configurations/image-paths.config.ts'
import { Animator } from '@/app/classes/animator/animator.class.ts'

export default defineComponent({
  components: {
    navComponent,
    iconComponent,
  },

  setup() {
    const userService = InjectService(_UserService),
      LandingImageDOM = ref<HTMLElement | null>(null),
      CircleDOM = ref<HTMLElement | null>(null),
      animator = new Animator(),
      mainFeaturesRouter = ref<MainFeaturesRouter>(),
      LandingImageUrl = APP_IMAGE_PATHs_CONFIGURATIONS.LANDING_IMAGE,
      MobileLandingImageUrl = APP_IMAGE_PATHs_CONFIGURATIONS.MOBILE_LANDING_IMAGE

    return {
      userService,
      mainFeaturesRouter,
      LandingImageUrl,
      MobileLandingImageUrl,
      LandingImageDOM,
      CircleDOM,
      animator,
    }
  },

  computed: {
    UserIsLoggedIn() {
      return this.userService.isLoggedIn
    },
  },

  async mounted() {
    this.mainFeaturesRouter = new MainFeaturesRouter(this.$router)

    if (!this.LandingImageDOM || !this.CircleDOM) return

    this.animator.from(this.CircleDOM, { opacity: 0, duration: 1 })

    this.animator.from(this.LandingImageDOM, { xAxis: 100, yAxis: 100, opacity: 0, duration: 2 })
  },

  methods: {
    Login() {
      this.mainFeaturesRouter?.toAuth('login')
    },

    SignUp() {
      this.mainFeaturesRouter?.toAuth('signup')
    },
  },

})
