import { APP_IMAGE_PATHs_CONFIGURATIONS } from "@/app/configurations/image-paths.config";
import { defineComponent, ref } from "vue";
import imageComponent from "../image-component/image.component.vue";
import { MainFeaturesRouter } from "../../services/features-router.service.ts";

export default defineComponent({
    components: {
        imageComponent
    },
    setup() {
        const {LOGO} = APP_IMAGE_PATHs_CONFIGURATIONS,

        mainfeaturesRouterService = new MainFeaturesRouter(),

        logoUrl = ref(LOGO),

        title = ref("afterclass")

        return { logoUrl, title, mainfeaturesRouterService }
    },

    methods: {
        ToHome () {
            this.mainfeaturesRouterService.toHome()
        }
    }
})