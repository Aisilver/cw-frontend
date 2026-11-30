import { Animator } from "@/app/classes/animator/animator.class";
import { APP_IMAGE_PATHs_CONFIGURATIONS } from "@/app/configurations/image-paths.config";

class PingComponent {
    private animator = new Animator()

    private readonly html = `
        <div class="icon-holder">
            <div class="three-body">
                <div class="three-body__dot"></div>
                <div class="three-body__dot"></div>
                <div class="three-body__dot"></div>
            </div>
        </div>

        <h3 class="title"></h3>

        <div class="line"></div>

        <p class="text"></p>
    `

    private declare componentBody: HTMLElement

    private declare iconHolderElement: HTMLElement

    private declare titleElement: HTMLElement

    private declare lineElement: HTMLElement

    private declare TextElement: HTMLElement

    private compClassName = "ping-component"

    constructor() {
        this.componentBody = document.createElement("section")

        this.componentBody.classList.add(this.compClassName)

        this.componentBody.innerHTML = this.html

        window.document.body.append(this.componentBody)

        //@ts-ignore
        this.iconHolderElement = this.componentBody.querySelector(".icon-holder")

        //@ts-ignore
        this.titleElement = this.componentBody.querySelector(".title")

        //@ts-ignore
        this.lineElement = this.componentBody.querySelector(".line")

        //@ts-ignore
        this.TextElement = this.componentBody.querySelector(".text")
    }

    Initialize () {
        this.animator.set(this.componentBody, {display: "flex"})
    }

    async UpdatePingUi (titleText: string, text: string, lineAnimationDur = 10) {
        this.titleElement.innerText = titleText

        this.TextElement.innerText = text

        await this.animator.to(this.lineElement, {width: "70%", duration: lineAnimationDur})
    }

    PingSuccessfull() {
        this.componentBody.remove()
    }

    Failed (titleText: string, text: string) {
        const {CONNECTION_LOST} = APP_IMAGE_PATHs_CONFIGURATIONS

        this.lineElement.remove()

        this.iconHolderElement.innerHTML = `
            <img src="${CONNECTION_LOST}">
        `

        this.UpdatePingUi(titleText, text)
    }
}

export const _PingComponent = new PingComponent ()