import { defineComponent } from "vue";
import panelNavigationComponent from "./components/panel-navigation/panel-navigation.component.vue";
import panelHeaderComponent from "./components/panel-header/panel-header.component.vue";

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

        return {}
    }
})