import { defineComponent, ref } from "vue";
import NavComponent from "@/app/features/shared/components/nav-component/nav.component.vue"
import imageComponent from "../shared/components/image-component/image.component.vue";
import logoComponent from "../shared/components/logo-component/logo.component.vue";
import { APP_IMAGE_PATHs_CONFIGURATIONS } from "@/app/configurations/image-paths.config.ts";
import { Animator } from "@/app/classes/animator/animator.class.ts";

export default defineComponent({
    components: {
        NavComponent,
        logoComponent,
        imageComponent
    },

    setup() {
        const BannerImgUrl = APP_IMAGE_PATHs_CONFIGURATIONS.SCHOOL_IMAGE,

        Container = ref<HTMLElement | null>(null),

        animator = new Animator()

        return { BannerImgUrl, animator, Container }
    },

    mounted() {
        if(this.Container)
            this.animator.from(this.Container, {yAxis: 100, opacity: "0", duration: .5})
    }
})