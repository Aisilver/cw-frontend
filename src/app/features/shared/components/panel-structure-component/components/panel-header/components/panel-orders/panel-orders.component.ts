import iconComponent from '@/app/features/shared/components/icon-component/icon.component.vue'
import { InjectService } from '@/app/functions/inject-service.func'
import { _UserService } from '@/app/main-services/user-service/user.service'
import { defineComponent, ref } from 'vue'
import { _PanelStructureService } from '../../../../services/panel-structure.service'

export default defineComponent({
  components: {
    iconComponent,
  },

  setup() {
    const Userservice = InjectService(_UserService),
      PanelService = InjectService(_PanelStructureService),
      CartOrdersCount = ref(0)

    return { Userservice, CartOrdersCount, PanelService }
  },

  methods: {
    Click() {
      this.PanelService.OrdersClickEvent.emit()
    },

    isAdmin() {
      return this.Userservice.Role == 'admin'
    },
  },
})
