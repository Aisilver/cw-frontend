import type { ConfiemDialogueOption, ConfirmDialogueOutput, DialogueOption } from "@/app/interfaces/dialogue.type";
import { defineComponent, ref } from "vue";
import iconComponent from "../../components/icon-component/icon.component.vue";

export default defineComponent({
    components: {
        iconComponent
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

    setup(props){
        const Options = props.inputs as (DialogueOption & ConfiemDialogueOption),

        DoNotAskAgain = ref<boolean>(false)

        return {Options, DoNotAskAgain}
    },

    methods: {
        DialogueClose(){this.$props.onClose()},

        ConfirmDialogueClose(answer: boolean){
            const response: ConfirmDialogueOutput = {answer, doNotAskAgain: this.DoNotAskAgain}
            
            this.$props.onClose(response)
        }
    }
})