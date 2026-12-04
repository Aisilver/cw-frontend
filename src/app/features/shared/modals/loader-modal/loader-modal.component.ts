import { defineComponent, ref } from "vue";
import loaderComponent from "../../components/loader-component/loader.component.vue";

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

    mounted(){
        const {loaderText, target} = this.$props.inputs as LoaderModalParam

        this.Loader?.load(target, {"spinner-loader": {text: loaderText ?? 'loading', spinnerSize: 80}})

        .then(res => this.$props.onClose(res))
    }
})