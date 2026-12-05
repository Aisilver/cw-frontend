import { APP_IMAGE_PATHs_CONFIGURATIONS } from '@/app/configurations/image-paths.config.ts'
import { defineComponent, ref } from 'vue'
import imageComponent from '../image-component/image.component.vue'
import { MainFeaturesRouter } from '../../services/features-router.service.ts'

export default defineComponent({
  components: {
    imageComponent,
  },
  setup() {
    const { LOGO } = APP_IMAGE_PATHs_CONFIGURATIONS,
      mainfeaturesRouterService = ref<MainFeaturesRouter>(),
      logoUrl = ref(LOGO),
      title = ref('afterclass')

    return { logoUrl, title, mainfeaturesRouterService }
  },

  mounted() {
    this.mainfeaturesRouterService = new MainFeaturesRouter(this.$router)
  },

  methods: {
    ToHome() {
      this.mainfeaturesRouterService?.toHome()
    },
  },
})
