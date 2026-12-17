import { APP_IMAGE_PATHs_CONFIGURATIONS } from '@/app/configurations/image-paths.config'
import acctCasketComponent from '@/app/features/shared/components/acct-casket-component/acct-casket.component.vue'
import bannerComponent from '@/app/features/shared/components/banner-component/banner-component.vue'
import iconComponent from '@/app/features/shared/components/icon-component/icon.component.vue'
import loaderComponent from '@/app/features/shared/components/loader-component/loader.component.vue'
import userPodComponent from '@/app/features/shared/components/user-pod-component/user-pod.component.vue'
import { _GCModalService } from '@/app/features/shared/modals/g-centered-modal.service'
import { MainFeaturesRouter } from '@/app/features/shared/services/features-router.service'
import { InjectService } from '@/app/functions/inject-service.func'
import { _UserService } from '@/app/main-services/user-service/user.service'
import { _OrdersRouteApiCallService } from '@/app/server/routes/orders-route-call/orders-route-call.service'
import { _ParentRouteCallService } from '@/app/server/routes/parent-route-call/parent-route-call.service'
import type { Account, Student } from '@shared/entities'
import { defineComponent, ref } from 'vue'
import { UserPanelPageRouterService } from '../../services/users-panel-page-router.service'

export default defineComponent({
  components: {
    loaderComponent,
    bannerComponent,
    iconComponent,
    acctCasketComponent,
    userPodComponent,
  },

  setup(props, ctx) {
    const MyKids = ref<Student[]>([]),
      GC_Modal = InjectService(_GCModalService),
      Loader = ref<InstanceType<typeof loaderComponent>>(),
      BannerImgUrl = APP_IMAGE_PATHs_CONFIGURATIONS.EMPTY,
      userPanelRouter = ref<UserPanelPageRouterService>(),
      userService = InjectService(_UserService),
      ParentApiCall = InjectService(_ParentRouteCallService)

    return { MyKids, BannerImgUrl, userPanelRouter, userService, Loader, GC_Modal, ParentApiCall }
  },

  computed: {
    hasKids() {
      return this.MyKids.length > 0
    },
  },

  mounted() {
    this.userPanelRouter = new UserPanelPageRouterService(this.$router)

    this.Loader?.load(() => this.ParentApiCall.getMyKids({ include_enrollments: true }))

      .then((res) => {
        this.MyKids = res.data ?? []
      })
  },

  methods: {
    AddChild() {
      this.GC_Modal.openRegisterNewChildModal()

        .then((newStudent) => {
          if (newStudent) {
            this.GC_Modal.openDialogue({
              message: 'child registered successfully',
              type: 'success',
            })

              .then(() => this.MyKids.unshift(newStudent))
          }
        })
    },

    ViewChild(acct: Account) {
        this.userPanelRouter?.toAcct(acct._id)
    },
  },
})
