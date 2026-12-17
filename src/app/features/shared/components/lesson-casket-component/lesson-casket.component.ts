import { defineComponent, inject, ref } from "vue";
import loaderComponent from "../loader-component/loader.component.vue";
import { InjectService } from "@/app/functions/inject-service.func.ts";
import { _UserService } from "@/app/main-services/user-service/user.service.ts";
import type { Account } from "@shared/entities/account.entity.js";
import { _AccountRouteApiCallService } from "@/app/server/routes/account-route-call/account-route-call.service.ts";
import { _LessonRouteCallService } from "@/app/server/routes/lessons-route-call/lessons-route-call.service.ts";
import type { Product } from "@shared/entities/product.entity.js";

export default defineComponent({
    components: {
        loaderComponent
    },

    props: {
        productId: {
            type: String,
            required: true
        },
    },

    setup(props, ctx) {
        const LessonApicall = InjectService(_LessonRouteCallService),

        lesson = ref<Product | null>(),

        Loader = ref<InstanceType<typeof loaderComponent>>()
        
        return { LessonApicall, lesson, Loader }
    },

    mounted() {
        this.Loader?.load(() => this.LessonApicall.getLesson(this.productId))

        .then(res => {
            this.lesson = res.data
        })
    },
})