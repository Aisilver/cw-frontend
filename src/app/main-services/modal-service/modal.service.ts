import { createVNode, render, type Component } from 'vue'
import { DefineService } from '@/app/functions/define-service.func'
import { Animator, type Vars } from '@/app/classes/animator/animator.class'
import { BehaviouralSubject } from '@/app/classes/subject-event/behavioural-subject-event.class'

export interface ModalHandler {
  Open <Input = unknown, Output = unknown> (component: Component, inputs: Input, onClose?: (param?: Output) => void): void
}

type ModalEventTypes = 
  'closed' | 
  'close' |
  "opened" |
  "open"

type ModalParam = {component: any, inputs: any, onClose?: (param?: any) => void}

class ModalService implements ModalHandler {

  declare private modalDom: HTMLElement

  private Initialized = false

  private modalStateEvent = new BehaviouralSubject<ModalEventTypes>("closed")

  private savedModals: ModalParam[] = []

  private animator = new Animator()

  private modalPreState: Vars = {
    pointerEvents: "none",
    opacity: "0"
  }

  private modalPostState: Vars = {
    pointerEvents: "all",
    opacity: "1"
  }

  constructor () {
    this.modalStateEvent.subscribe(state => {
      if(this.Initialized) this.animationHandler(state)
    })
  }

  Initialize(modalDom: HTMLElement | null) {
    if (!modalDom) throw Error('Modal main DOM cannot be found')

    this.modalDom = modalDom

    this.animator.set(this.modalDom, this.modalPreState)

    this.Initialized = true 

  }

  Open<Input = unknown, Output = unknown>(component: Component, inputs: Input, onClose?: (param?: Output) => void) {
    if(this.modalStateEvent.getValue() != 'closed')
       return this.savedModals.push({component, inputs, onClose})

    this.modalStateEvent.emit("open")

    const closehandler = (output: Output) => {
      if(onClose) onClose(output) 
      
      this.modalStateEvent.emit("close")

      render(null, this.modalDom)
    },
        
    vnode = createVNode(component, {
      inputs: inputs,

      onClose: closehandler
    })

    render(vnode, this.modalDom)

    this.modalStateEvent.emit("opened")
  }

  private openNextModal () {
    const nextModal = this.savedModals.shift()

    if(!nextModal) return

    const {component, inputs, onClose} = nextModal

    this.Open(component, inputs, onClose)
  }

  private async animationHandler (state: ModalEventTypes) {
    const animationDuration = 0.5

    switch(state) {
      
      case 'open': this.animator.to(this.modalDom, {...this.modalPostState, duration: animationDuration})
        break;
      case 'close': {
        await this.animator.to(this.modalDom, {...this.modalPreState, duration: animationDuration})

        this.modalStateEvent.emit("closed")
      
        this.openNextModal()
      }
        break;
    }
  }
}

export const _ModalService = DefineService("modal-service", new ModalService())