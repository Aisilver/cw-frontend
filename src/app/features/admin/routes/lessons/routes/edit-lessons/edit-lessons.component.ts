import loaderComponent from "@/app/features/shared/components/loader-component/loader.component.vue";
import type { Product } from "@shared/entities";
import { defineComponent, ref } from "vue";
import { useRoute } from "vue-router";
import lessonsManagementComponent from "../../lessons-mangement/lessons-management.component.vue";
import { InjectService } from "@/app/functions/inject-service.func.ts";
import { _GCModalService } from "@/app/features/shared/modals/g-centered-modal.service.ts";
import { MainFeaturesRouter } from "@/app/features/shared/services/features-router.service.ts";
import iconComponent from "@/app/features/shared/components/icon-component/icon.component.vue";
import bannerComponent from "@/app/features/shared/components/banner-component/banner-component.vue";

export default defineComponent({
    components: {
        iconComponent,
        loaderComponent,
        lessonsManagementComponent,
        bannerComponent
    },

    setup() {
        const router = useRoute();

        const lessonId = router.params.lessonId,

        LessonToEdit = ref<Product>(),

        mainFeaturesRouter = ref<MainFeaturesRouter>(),

        Loader = ref<InstanceType<typeof loaderComponent>>(),

        GC_Modal = InjectService(_GCModalService)

        return { lessonId, LessonToEdit, GC_Modal, mainFeaturesRouter, Loader };
    },

    mounted() {
        this.mainFeaturesRouter = new MainFeaturesRouter(this.$router)

        // this.Loader?.load(() => )
    },

    methods: {
        LessonEdited () {

        },

        Back() {
            this.mainFeaturesRouter?.goBack("panel")
        }
    }
})