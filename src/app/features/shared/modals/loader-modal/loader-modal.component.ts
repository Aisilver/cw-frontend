import { defineComponent, ref } from "vue";
import loaderComponent from "../../components/loader-component/loader.component.vue";
import { Delay } from "@/app/functions/delay.func.ts";

export type LoaderModalParam = {loaderText?: string, target: () => Promise<any>}

export default defineComponent({
    components: {
        loaderComponent,
    },

    props: {
      inputs: {
        required: true,
        type: Object
      },

      onClose: {
        required: true,
        type: Function
      }
    },

    setup() {
        const Loader = ref<InstanceType<typeof loaderComponent>>()

        return { Loader }
    },

    async mounted(){
        const {loaderText, target} = this.$props.inputs as LoaderModalParam

        await Delay(500)

        this.Loader?.load(() => target(), {"spinner-loader": {text: loaderText ?? 'loading', spinnerSize: 80}})

        .then(res => Delay(1000).then(() => this.$props.onClose(res)))
    }
})