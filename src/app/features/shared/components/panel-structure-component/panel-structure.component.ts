import { defineComponent, ref } from "vue";
import panelNavigationComponent from "./components/panel-navigation/panel-navigation.component.vue";
import panelHeaderComponent from "./components/panel-header/panel-header.component.vue";
import { InjectService } from "@/app/functions/inject-service.func.ts";
import { _PanelNavigationService } from "./services/panel-navigation-manager.service.ts";
import type { Subscription } from "@/app/classes/subject-event/types.ts";

export default defineComponent({
    components: {
        panelNavigationComponent,
        panelHeaderComponent
    },

    props: {
        navigation: {
            type: Object,
            required: true
        }
    },

    setup () {
        const service = InjectService(_PanelNavigationService),

        Subscription = ref<Subscription>(),
        
        OpenSideBar = ref<boolean>()

        return {service, OpenSideBar, Subscription}
    },

    mounted() {
        this.Subscription = this.service.SideBarToggleEvent.subscribe(toggle => this.OpenSideBar = toggle)
    },

    beforeUnmount() {
        this.Subscription?.unsubscribe()
    },
})