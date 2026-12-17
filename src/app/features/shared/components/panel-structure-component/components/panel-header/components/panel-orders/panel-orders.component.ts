import iconComponent from '@/app/features/shared/components/icon-component/icon.component.vue'
import { InjectService } from '@/app/functions/inject-service.func'
import { _UserService } from '@/app/main-services/user-service/user.service'
import { defineComponent, ref } from 'vue'
import { _PanelStructureService } from '../../../../services/panel-structure.service'
import type { Subscription } from '@/app/classes/subject-event/types'
import { _CartService } from '@/app/features/users/services/cart.service'

export default defineComponent({
  components: {
    iconComponent,
  },

  setup() {
    const Userservice = InjectService(_UserService),
      PanelService = InjectService(_PanelStructureService),
      CartService = InjectService(_CartService),
      CartOrdersCount = ref(0),
      OnCartUpdateSubs = ref<Subscription>()

    return { Userservice, CartOrdersCount, PanelService, OnCartUpdateSubs, CartService }
  },

  computed: {
    isAdmin() {
      return this.Userservice.Role == 'admin'
    },

    isParentOrStudent () {
      return this.Userservice.Role != 'teacher'
    }
  },

  mounted() {
    this.OnCartUpdateSubs = this.CartService.onCartUpDate.subscribe(() => this.OnCartUpdate())
  },

  methods: {
    Click() {
      this.PanelService.OrdersClickEvent.emit()
    },

    OnCartUpdate() {
      this.CartOrdersCount = this.CartService.getEnrolmentsInCart().length
    },
  },

  unmounted() {
    this.OnCartUpdateSubs?.unsubscribe()
  },
})
