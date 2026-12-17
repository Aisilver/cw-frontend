import { DateToString } from "@/app/functions/date-to-string.func";
import { InjectService } from "@/app/functions/inject-service.func";
import type { Order } from "@shared/entities";
import { defineComponent } from "vue";
import { _GCModalService } from "../../modals/g-centered-modal.service";
import { NumberToString } from "@/app/functions/number-to-string.func";

export default defineComponent({
    props: {
        order: {
            type: Object,
            required: true
        }
    },

    setup(props) {
        const Order: Order = Object(props.order),

        GC_Modal = InjectService(_GCModalService)

        return { Order, GC_Modal }
    },

    computed: {
        OrderedAt() {
            return DateToString(this.Order.createdAt)
        }
    },

    methods: {
        ViewOrder() {
            this.GC_Modal.openViewOrderModal(String(this.Order._id))
        },

        ToLocale (num?: number) {
            return NumberToString(num)
        }
    }
})