import { defineComponent, ref } from "vue";
import type { Product } from "@shared/entities/product.entity.js";
import loaderComponent from "../loader-component/loader.component.vue";
import imageComponent from "../image-component/image.component.vue";
import { InjectService } from "@/app/functions/inject-service.func.ts";
import { _LessonRouteCallService } from "@/app/server/routes/lessons-route-call/lessons-route-call.service.ts";
import { NumberToString } from "@/app/functions/number-to-string.func.ts";
import { TextDeserializer } from "@/app/functions/text-deseralizer.func.ts";

export default defineComponent({
    components: {
        loaderComponent,
        imageComponent
    },
    props: {
        productId: {
            type: String,
            required: true
        }
    },

    setup(props, ctx) {
        const Lesson = ref<Product | null>(null),

        LessonApiCall = InjectService(_LessonRouteCallService),

        Loader = ref<InstanceType<typeof loaderComponent>>()
        
        return { Lesson, LessonApiCall, Loader }
    },

    mounted() {
        this.Loader?.load(() => this.LessonApiCall.getLesson(this.productId))

        .then(res => {
            if(!this.LessonApiCall.responseChecker(res)) return

            this.Lesson = res.data
        })
    },

    methods: {
        ToLocale (num?: number) {
            return NumberToString(num)
        },

        Deserialize(str?: string) {
            return TextDeserializer(str)
        }
    }
})