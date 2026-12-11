import loaderComponent from "@/app/features/shared/components/loader-component/loader.component.vue";
import iconComponent from "../../components/icon-component/icon.component.vue";
import { InjectService } from "@/app/functions/inject-service.func";
import { _EnrolmentRouteCallService } from "@/app/server/routes/enrolment-route-call/enrolment-route-call.service";
import type { Product } from "@shared/entities";
import { defineComponent, ref } from "vue";

export default defineComponent({
    components: {
      loaderComponent,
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

    setup(props, ctx) {
        const lesson = props.inputs as Product,

        Loader = ref<InstanceType<typeof loaderComponent>>(),

        EnrolmentApiCall = InjectService(_EnrolmentRouteCallService),

        SpacesPurchased = ref(0)

        return { lesson, Loader, EnrolmentApiCall, SpacesPurchased }
    },

    async mounted() {
      if(!this.Loader) return

      const response = await this.Loader.load(() => this.EnrolmentApiCall.checkAvailability(String(this.lesson._id)), {"spinner-loader": {text: `checking "${this.lesson.name}" availability`}})
    
      if(!this.EnrolmentApiCall.responseChecker(response)) return

      this.SpacesPurchased = response.data
    },
})