import { defineComponent, ref } from "vue";
import logoComponent from "../../../logo-component/logo.component.vue";
import type { PanelNavigation, PanelNavigationConfiguration, PanelNavigationIconConfig, PanelNavigationNameConfig } from "@/app/interfaces/panel-navigation.type.ts";
import iconComponent from "../../../icon-component/icon.component.vue";
import { InjectService } from "@/app/functions/inject-service.func.ts";
import { _UserService } from "@/app/main-services/user-service/user.service.ts";
import userPodComponent from "../../../user-pod-component/user-pod.component.vue";
import { _PanelNavigationService } from "../../services/panel-navigation-manager.service.ts";

export default defineComponent({
    components: {
        logoComponent,
        iconComponent,
        userPodComponent
    },

    props: {
        navigation: {
            default: [],
            required: true,
            type: Object
        }
    },

    setup(props) {
        const Userservice = InjectService(_UserService),

        Routes: PanelNavigationConfiguration[] = props.navigation.routes,

        service = InjectService(_PanelNavigationService),

        CurrentRoute = ref<string>()
        
        return { Userservice, Routes, CurrentRoute, service}
    },

    mounted() {
        this.CurrentRoute = this.getCurrentRoute()
    },

    watch: {
        $route () {
            this.CurrentRoute = this.getCurrentRoute()
        }
    },

    methods: {
        GetIcon(config: PanelNavigationIconConfig) {
            return config[this.Userservice.Role]
        },

        GetName (config?: PanelNavigationNameConfig) {
            return config?.[this.Userservice.Role]
        },

        RouteTo(navigation: PanelNavigationConfiguration) {
            const {panelBaseRoute} = this.navigation as PanelNavigation,
            
            {baseRoute} = navigation

            if(baseRoute == "/")
                this.$router.push(`/${panelBaseRoute}`)
            else
                this.$router.push(`/${panelBaseRoute}/${baseRoute}`)
        },

        getCurrentRoute() {
            const {path} = this.$route,

            [empty, panelBaseRoute, currentRoute] = path.split("/")

            return currentRoute ?? "/"
        }
    }
})