import { defineComponent } from "vue";
import logoComponent from "../../../logo-component/logo.component.vue";
import iconComponent from "../../../icon-component/icon.component.vue";
import panelAcctBoxComponent from "./components/panel-acct-box/panel-acct-box.component.vue";
import panelOrdersComponent from "./components/panel-orders/panel-orders.component.vue";
import panelSearchComponent from "./components/panel-search/panel-search.component.vue";
import { InjectService } from "@/app/functions/inject-service.func.ts";
import { _PanelNavigationService } from "../../services/panel-navigation-manager.service.ts";

export default defineComponent({
    components: {
        logoComponent,
        iconComponent,
        panelAcctBoxComponent,
        panelOrdersComponent,
        panelSearchComponent
    },

    setup () {
        const service = InjectService(_PanelNavigationService)

        return { service }
    }
})