import { _ModalService, type ModalHandler } from '@/app/main-services/modal-service/modal.service'
import { DefineService } from '@/app/functions/define-service.func.ts'
import type { ConfiemDialogueOption, ConfirmDialogueOutput, DialogueOption } from '@/app/interfaces/dialogue.type.ts'
import loaderModalComponent from './loader-modal/loader-modal.component.vue'
import DialogueComponent from "./dialogue-modal/dialogue-modal.component.vue"
import lessonAvaliabilityView from "./lesson-availablity-view-modal/lesson-availability-view.modal.vue"
import type { LoaderModalParam } from './loader-modal/loader-modal.component.ts'
import type { Product } from '@shared/entities/product.entity.js'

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

    openCheckLessonAvailabiltyModal = (input: Product) => this.modalService.Open(lessonAvaliabilityView, input)
}

export const _GCModalService = DefineService('gcmodal-service', new GCModalService())