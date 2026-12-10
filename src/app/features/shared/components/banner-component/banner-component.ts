import { defineComponent } from "vue";
import imageComponent from "../image-component/image.component.vue";

export default defineComponent({
    components: {
        imageComponent
    },

    props: {
        imgUrl: {
            type: String,
            required: true
        },

        text: {
            type: String,
            required: true
        },

        CTA_text: {
            type: String
        } 
    },

    emits: ["cta"]
})