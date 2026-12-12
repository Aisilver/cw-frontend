import { defineComponent, ref } from "vue";
import panelStructureComponent from "../shared/components/panel-structure-component/panel-structure.component.vue";
import { ADMIN_PANEL_NAVIGATIONS_CONFIGURATIONS } from "./configurations/admin-panel-navigations.config.ts";
import { PanelPageRouterService } from "./services/panel-page-router.service.ts";
import { InjectService } from "@/app/functions/inject-service.func.ts";
import { _PanelStructureService } from "../shared/components/panel-structure-component/services/panel-structure.service.ts";
import type { Subscription } from "@/app/classes/subject-event/types.ts";


export default defineComponent({
    components: {
        panelStructureComponent
    },

    setup () {
        const Navigations = ADMIN_PANEL_NAVIGATIONS_CONFIGURATIONS,

        PageRouter = ref<PanelPageRouterService>(),

        PanelStructService = InjectService(_PanelStructureService),
        
        BigSearchSubs = ref<Subscription>(),
        
        OrdersClickedSubs = ref<Subscription>()

        return { Navigations, PageRouter, PanelStructService, BigSearchSubs, OrdersClickedSubs }
    },

    mounted() {
        this.PageRouter = new PanelPageRouterService(this.$router)

        this.BigSearchSubs = this.PanelStructService.BigSearchSelect.subscribe(ev => {
            const {_id} = ev.data

            this.PageRouter?.toLessonDetails(_id)
        })

        this.OrdersClickedSubs = this.PanelStructService.OrdersClickEvent.subscribe(() => {
            this.PageRouter?.toOrders()
        })
    },

    unmounted() {
        this.BigSearchSubs?.unsubscribe()

        this.OrdersClickedSubs?.unsubscribe()
    },
})