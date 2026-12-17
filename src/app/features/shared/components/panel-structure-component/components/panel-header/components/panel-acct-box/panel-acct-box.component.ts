import dropDownComponent from '@/app/features/shared/components/drop-down-component/drop-down.component.vue'
import iconComponent from '@/app/features/shared/components/icon-component/icon.component.vue'
import userPodComponent from '@/app/features/shared/components/user-pod-component/user-pod.component.vue'
import { InjectService } from '@/app/functions/inject-service.func'
import { _UserService } from '@/app/main-services/user-service/user.service'
import { defineComponent, ref } from 'vue'
import { _PanelStructureService } from '../../../../services/panel-structure.service'
import { _GCModalService } from '@/app/features/shared/modals/g-centered-modal.service'
import { MainFeaturesRouter } from '@/app/features/shared/services/features-router.service'

export default defineComponent({
  components: {
    dropDownComponent,
    userPodComponent,
    iconComponent,
  },

  setup() {
    const UserService = InjectService(_UserService),
      DropDownComp = ref<InstanceType<typeof dropDownComponent>>(),
      PanelService = InjectService(_PanelStructureService),
      GC_Modal = InjectService(_GCModalService),
      mainFeaturesRouter = ref<MainFeaturesRouter>()

    return { UserService, DropDownComp, PanelService, GC_Modal, mainFeaturesRouter }
  },

  mounted() {
    this.mainFeaturesRouter = new MainFeaturesRouter(this.$router)
  },

  methods: {
    SwitchRole () {
      const {userName} = this.UserService.MyAccount

      if(this.UserService.Role == "admin"){
        this.UserService.onSwitchToUser()

        this.mainFeaturesRouter?.toApp()
        
      } else
        this.mainFeaturesRouter?.toPanel()
    },

    CreateAdmin() {
      if(!this.UserService.MyAccount.admin) {
        this.GC_Modal.openCreateAdminModal(res => {
          if(res && res.state == "succeeded")
            this.mainFeaturesRouter?.toPanel()
        })

        this.DropDownComp?.CloseDropDown()
      }
    },

    LogOut() {
      this.PanelService.logOut(this.$router, this.GC_Modal)
    },
  },
})
