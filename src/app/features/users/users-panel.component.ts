import { defineComponent, ref } from 'vue'
import panelStructureComponent from '../shared/components/panel-structure-component/panel-structure.component.vue'
import { InjectService } from '@/app/functions/inject-service.func'
import { _UserService } from '@/app/main-services/user-service/user.service'
import type { PanelNavigation } from '@/app/interfaces/panel-navigation.type'
import { USERS_PANEL_NAVIGATION_CONFIGURATION } from './configurations/users-panel-navigation.config'
import { _PanelStructureService } from '../shared/components/panel-structure-component/services/panel-structure.service.ts'
import type { Subscription } from '@/app/classes/subject-event/types.ts'
import { UserPanelPageRouterService } from './services/users-panel-page-router.service.ts'
import { _GCModalService } from '../shared/modals/g-centered-modal.service.ts'
import { _UserViewDetailsService } from '../shared/components/users-view-details-component/services/user-view-details.service.ts'

export default defineComponent({
  components: {
    panelStructureComponent,
  },

  setup(props, ctx) {
    const Userservice = InjectService(_UserService),
      PanelStructService = InjectService(_PanelStructureService),
      GC_Modal = InjectService(_GCModalService),
      userViewDetailsService = InjectService(_UserViewDetailsService),
      onSearchSubs = ref<Subscription>(),
      onOrderCLickSubs = ref<Subscription>(),
      userViewServiceEventsSubs = ref<Subscription>()

    return {
      Userservice,
      PanelStructService,
      onSearchSubs,
      onOrderCLickSubs,
      GC_Modal,
      userViewDetailsService,
      userViewServiceEventsSubs
    }
  },

  mounted() {
    const userPanelPageRouter = new UserPanelPageRouterService(this.$router)

    this.onSearchSubs = this.PanelStructService.BigSearchSelect.subscribe((ev) => {
      const { data } = ev

      userPanelPageRouter.toLesson(String(data._id))
    })

    this.onOrderCLickSubs = this.PanelStructService.OrdersClickEvent.subscribe(() => {
      this.GC_Modal.openCartModal()
    })

    this.userViewDetailsService.Event.subscribe(ev => {
      const {target, id} = ev

      if(target == "product")
        userPanelPageRouter.toLesson(id)
      else
        userPanelPageRouter.toAcct(id)
    })
  },

  methods: {
    getNavigation(): PanelNavigation {
      const { routes } = USERS_PANEL_NAVIGATION_CONFIGURATION,
        { MyAccount, Role } = this.Userservice,
        { userName } = MyAccount,
        roleRoutes = routes.filter(
          (nav) => nav.accessibility.includes('any') || nav.accessibility.includes(Role),
        )

      return { panelBaseRoute: `@${userName}`, routes: roleRoutes }
    },
  },

  unmounted() {
    this.onSearchSubs?.unsubscribe()

    this.onOrderCLickSubs?.unsubscribe()

    this.userViewServiceEventsSubs?.unsubscribe()
  },
})
