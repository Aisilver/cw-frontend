import { defineComponent } from "vue";

export type FadeLoaderOptions = {
    text?: string
}

export default defineComponent({
    props: {
        opts: {
            type: Object
        }
    },

    setup(props, ctx) {
        const Opts = props.opts as FadeLoaderOptions

        return {Opts}
    },
})