import { defineComponent, ref } from "vue";
import logoComponent from "../logo-component/logo.component.vue";
import { MainFeaturesRouter } from "../../services/features-router.service.ts";
import { InjectService } from "@/app/functions/inject-service.func.ts";
import { _UserService } from "@/app/main-services/user-service/user.service.ts";

type NavStateTypes = "logo-only" | "default"

export default defineComponent({
    components: {
        logoComponent
    },

    props: {
        navStyle: {
            type: String
        }
    },

    setup(props) {
        const navState = ref<NavStateTypes>((props.navStyle as NavStateTypes) ?? "default"),

        mainFeaturesRouter = ref<MainFeaturesRouter>(),

        userService = InjectService(_UserService)

        return { navState, mainFeaturesRouter, userService }
    },

    mounted() {
        this.mainFeaturesRouter = new MainFeaturesRouter(this.$router)
    },

    computed: {
        UserIsLoggedIn () {
            return this.userService.isLoggedIn
        }
    },
    
    methods: {
        ToSignUp () {
            this.mainFeaturesRouter?.toAuth("signup")
        },

        Login () {
            this.mainFeaturesRouter?.toAuth("login")
        }
    }
})