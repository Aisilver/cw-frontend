import { defineComponent, ref } from "vue";
import imageComponent from "../image-component/image.component.vue";
import type { Product } from "@shared/entities/product.entity.js";
import { TextDeserializer } from "@/app/functions/text-deseralizer.func.ts";
import iconComponent from "../icon-component/icon.component.vue";
import userPodComponent from "../user-pod-component/user-pod.component.vue";
import acctCasketComponent from "../acct-casket-component/acct-casket.component.vue";

export default defineComponent({
    components: {
        imageComponent,
        iconComponent,
        acctCasketComponent,
        userPodComponent
    },

    props: {
        lesson: {
            type: Object,
            requied: true
        },

        CTA_text: {
            type: String
        },

        CTA_blurred: {
            type: Boolean
        },

        CTA_icon_name: {
            type: String
        }
    },

    emits: ["account_select", "cta"],

    setup(props) {
        const Lesson = ref<Product>(Object(props.lesson))

        return { Lesson }
    },

    computed: {
        hasTeachers () {
            return (this.Lesson.teacherLessons?.length ?? 0) > 0
        },

        hasEnrolments () {
            return (this.Lesson.enrollments?.length ?? 0) > 0
        }
    },

    methods: {
        deserialize (str: any) {
            return TextDeserializer(str)
        },

        SelectAccount(accountId: string){
            this.$emit("account_select", accountId)
        }
    }
})