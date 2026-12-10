import iconComponent from "@/app/features/shared/components/icon-component/icon.component.vue";
import { defineComponent, ref } from "vue";
import lessonsManagementComponent from "../../lessons-mangement/lessons-management.component.vue";
import type { Product } from "@shared/entities/product.entity.js";
import { InjectService } from "@/app/functions/inject-service.func.ts";
import { _GCModalService } from "@/app/features/shared/modals/g-centered-modal.service.ts";
import { MainFeaturesRouter } from "@/app/features/shared/services/features-router.service.ts";

export default defineComponent({
    components: {
        iconComponent,
        lessonsManagementComponent
    },

    setup() {
        const GC_Modal = InjectService(_GCModalService),

        mainFeaturesRouter = ref<MainFeaturesRouter>()

        return { GC_Modal, mainFeaturesRouter }
    },

    mounted () {
        this.mainFeaturesRouter = new MainFeaturesRouter(this.$router)
    },

    methods: {
        LessonCreated(lesson: Product) {
            const {name, type} = lesson

            this.GC_Modal.openDialogue({
                title: `${type} created successfully`,
                message: `${name} ${type} is now available and ready to be explored`,
                type: "success"
            })

            .then(() => this.Back())
        },

        Failed() {
            this.GC_Modal.openDialogue({
                title: "failed to create",
                message: "unfortunately the system failed to create the lesson. Please try again later",
                type: "warning"
            })
        },

        Back() {
            this.mainFeaturesRouter?.goBack("panel")
        }
    }
})