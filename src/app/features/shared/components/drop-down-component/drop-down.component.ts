import { InjectService } from "@/app/functions/inject-service.func";
import { defineComponent, ref } from "vue";
import { _DropDownService } from "./services/drop-down.service";
import type { Subscription } from "@/app/classes/subject-event/types";
import { Animator } from "@/app/classes/animator/animator.class";

export default defineComponent({
    props: {
        groupName: {
            type: String
        },

        hookFromRight: {
            type: Boolean,
            default: true
        },

        hookFromLeft: {
            type: Boolean
        },

        parentElement: {
            type: Object
        }
    },

    emits: ["opened", "closed"],

    setup() {
        const MainContainer = ref<HTMLElement | null>(null),

        DropDownElement = ref<HTMLElement | null>(null),

        TriggerElement =  ref<HTMLElement | null>(null),

        service = InjectService(_DropDownService),

        animator = new Animator(),

        Subscription = ref<Subscription>(),

        Opened = ref(false)

        return { MainContainer, DropDownElement, TriggerElement, Opened, service, animator, Subscription }
    },
    
    mounted () {
        this.Subscription = this.service.DropDownGroupOpenCloseEvent
            .subscribe(groupName => {if(groupName == this.groupName) this.CloseDropDown()})

        if(!this.MainContainer || !this.DropDownElement) return

        this.MainContainer.addEventListener("click", ev => {
            ev.stopPropagation()
        })

        this.TriggerElement = this.MainContainer.querySelector("#drop-trigger")

        this.TriggerElement?.addEventListener("click", () => this.ToggleDropDown())

        document.addEventListener("click", () => this.CloseDropDown())

        this.resetAlignment()
    },

    methods: {
        ToggleDropDown () {
            if(!this.Opened) {
                // before it renders
                setTimeout(() => this.$emit("opened"), 200)
                // After it renders
                setTimeout(() => {
                    this.FixAlignment()
                }, 400)

                this.Opened = true
            }else {
                this.CloseDropDown()
            }
        },

        CloseDropDown () {
            this.Opened = false

            setTimeout(() => {
                this.$emit("closed")

                this.resetAlignment()
            }, 300)
        },

        FixAlignment () {
            if(!this.DropDownElement) return

            const padding = 20,
            
            parentElement: HTMLElement | null = (this.parentElement as HTMLElement) ?? null,
            
            boundary: Partial<DOMRect> = {
                top: Number(parentElement?.getBoundingClientRect().top ?? 0),
                left: Number(parentElement?.getBoundingClientRect().left ?? 0),
                right: Number(parentElement?.getBoundingClientRect().right ?? window.innerWidth),
                bottom: Number(parentElement?.getBoundingClientRect().bottom ?? window.innerHeight)
            },

            childRect = this.DropDownElement.getBoundingClientRect()

            if(this.hookFromLeft && (childRect.right > Number(boundary.right))) {
                const overflow = Number(boundary.right) - childRect.right

                this.animator.set(this.DropDownElement, {left: `${overflow - padding}`})
            }

            if(this.hookFromRight && (childRect.left < Number(boundary.left))) {
                const overflow = childRect.left - Number(boundary.left)

                this.animator.to(this.DropDownElement, {right: `${overflow - padding}px`, duration: .2})
            }

            if(childRect.bottom > Number(boundary.bottom)) {
                const overflow = Number(boundary.bottom) - childRect.bottom

                this.animator.to(this.DropDownElement, {top: `${overflow - padding}px`, duration: .2})
            }
        },

        resetAlignment () {
            if(this.DropDownElement)
                this.animator.set(this.DropDownElement, {
                    top: "0px",
                    ...(this.hookFromLeft && {left: "0px"}),

                    ...(this.hookFromRight && {right: "0px"})
                })
        }
    },

    unmounted () {
        this.Subscription?.unsubscribe()
    }
})