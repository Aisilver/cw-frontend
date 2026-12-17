import { _ModalService, type ModalHandler } from '@/app/main-services/modal-service/modal.service'
import { DefineService } from '@/app/functions/define-service.func.ts'
import type { ConfiemDialogueOption, ConfirmDialogueOutput, DialogueOption } from '@/app/interfaces/dialogue.type.ts'
import loaderModalComponent from './loader-modal/loader-modal.component.vue'
import DialogueComponent from "./dialogue-modal/dialogue-modal.component.vue"
import lessonAvaliabilityView from "./lesson-availablity-view-modal/lesson-availability-view.modal.vue"
import type { LoaderModalParam } from './loader-modal/loader-modal.component.ts'
import type { Product } from '@shared/entities/product.entity.js'
import orderViewModal from './order-view-modal/order-view.modal.vue'
import createAdminModal from './create-admin-modal/create-admin.modal.vue'
import type { ApiResponse } from '@shared/common/api-response.js'
import cartModal from './cart-modal/cart.modal.vue'
import registerNewChildModal from './register-new-child-modal/register-new-child.modal.vue'
import type { Student } from '@shared/entities/student.entity.js'
import type { Enrollment } from '@shared/entities/enrolment.entity.js'
import parentChildEnrolSelectModal from './parent-child-enrol-select-modal/parent-child-enrol-select.modal.vue'

class GCModalService {
    private declare modalService: ModalHandler

    RegisterModalHandler (service: ModalHandler) {
        this.modalService = service
    }

    openDialogue = (opts: DialogueOption) => new Promise((res) => this.modalService.Open<DialogueOption>(
        DialogueComponent, 
        {
            dialogueType: "dialogue", ...opts
        }, 
        arg => res(arg)
    ))

    openConfirmDialogue = (opts: ConfiemDialogueOption) => new Promise<ConfirmDialogueOutput>((res) => this.modalService.Open<ConfiemDialogueOption, ConfirmDialogueOutput>(
        DialogueComponent,
        {
            dialogueType: "confirm-dialogue",
            ...opts
        },
        arg => res(arg as ConfirmDialogueOutput)
    ))

    openLoader = <Response> (target: () => Promise<Response>, loaderText?: string) => new Promise<Response>((res) => this.modalService.Open<LoaderModalParam, Response>(
        loaderModalComponent, 

        {
            loaderText, 
            target
        },
        
        (response) => res(response as Response)
    ))

    openCheckLessonAvailabiltyModal = (input: Product, cb?: (spacesPurchased?: number) => void) => this.modalService.Open(lessonAvaliabilityView, input, cb)

    openViewOrderModal = (orderId: string) => this.modalService.Open(orderViewModal, orderId)

    openCreateAdminModal = (cb?: (response?: ApiResponse) => void) => this.modalService.Open(createAdminModal, {}, cb)

    openKidsToEnrolModal = () => {}

    openCartModal = () => this.modalService.Open(cartModal, {})

    openRegisterNewChildModal = () => new Promise<Student | undefined>((res) => this.modalService.Open(registerNewChildModal, {}, newChild => res(newChild as any)))

    openParentChildEnrolSelect = (product: Product) => this.modalService.Open(parentChildEnrolSelectModal, product)
}

export const _GCModalService = DefineService('gcmodal-service', new GCModalService())