import { defineComponent, ref } from "vue";
import panelStructureComponent from "../shared/components/panel-structure-component/panel-structure.component.vue";
import { ADMIN_PANEL_NAVIGATIONS_CONFIGURATIONS } from "./configurations/admin-panel-navigations.config.ts";


export default defineComponent({
    components: {
        panelStructureComponent
    },

    setup () {

        const Navigations = ADMIN_PANEL_NAVIGATIONS_CONFIGURATIONS

        return { Navigations }
    }
})