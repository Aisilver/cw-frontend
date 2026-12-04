import { defineComponent, onMounted, ref } from 'vue'
import { _ModalService } from './main-services/modal-service/modal.service'
import { InjectService } from './functions/inject-service.func'
import { _ServerCallService } from './server/services/server-call.sevice'
import { _UserService } from './main-services/user-service/user.service'
import { _GCModalService } from './features/shared/modals/g-centered-modal.service'

export default defineComponent({
  setup() {
    const MainModalDOMELement = ref<HTMLElement | null>(null)

    onMounted(() => {
      const modalService = InjectService(_ModalService),

      GCModalService = InjectService(_GCModalService)

      modalService.Initialize(MainModalDOMELement.value)

      GCModalService.RegisterModalHandler(modalService)
    })

    return { MainModalDOMELement }
  },
})
