import dropDownComponent from "@/app/features/shared/components/drop-down-component/drop-down.component.vue";
import iconComponent from "@/app/features/shared/components/icon-component/icon.component.vue";
import userPodComponent from "@/app/features/shared/components/user-pod-component/user-pod.component.vue";
import { InjectService } from "@/app/functions/inject-service.func";
import { _UserService } from "@/app/main-services/user-service/user.service";
import { defineComponent, ref } from "vue";
import { _PanelNavigationService } from "../../../../services/panel-navigation-manager.service";

export default defineComponent({
    components: {
        dropDownComponent,
        userPodComponent,
        iconComponent
    },

    setup() {
        const UserService = InjectService(_UserService),

        DropDownComp = ref<InstanceType<typeof dropDownComponent>>(),

        PanelService = InjectService(_PanelNavigationService)

        return { UserService, DropDownComp, PanelService }
    },
    
    methods: {
        LogOut () {
            this.PanelService.logOut(this.$router)
        }
    }
})