import type { CSSProperties } from "vue";

export type Vars = {
    duration?: number;
    xAxis?: number;
    yAxis?: number;
} & CSSProperties

export class Animator {

    private getTransitionValue = (duration = .5) => `${duration}s`

    private delay = (duration: number = .5) => new Promise<void>((res) =>  setTimeout(() => res(), duration * 1000))

    set(target: HTMLElement, vars: Vars) {
        Object.assign(target.style, vars)
    }

    private X_Y_deserilizers (vars: Vars): Vars {
        const {xAxis , yAxis, ...rest} = vars
        
        if(xAxis || yAxis)
            rest.transform = String()

        if(xAxis)
            rest.transform += ` translateX(${xAxis}px)`
        
        if (yAxis)
            rest.transform += ` translateY(${yAxis}px)`

        return rest
    }

    private targetOriginalStyleValuesExtractor (target: HTMLElement, newStyleValues: {}) {
        let targetOrgStyleValues: Vars = {}

        for (const styleKey in newStyleValues) {
            //@ts-ignore
            targetOrgStyleValues[styleKey] = target.style[styleKey]
        }

        return targetOrgStyleValues
    }

    private async setTransition (target: HTMLElement, transition: string) {
        target.style.transition = transition

        // Allow the browser to apply the transition first
        await new Promise<void>(resolve => requestAnimationFrame(() => resolve()));
    }

    async to (target: HTMLElement, vars: Vars) {
        const {duration, ...rest} = this.X_Y_deserilizers(vars),

        orgStyles = this.targetOriginalStyleValuesExtractor(target, rest)

        await this.setTransition(target, this.getTransitionValue(duration))

        Object.assign(target.style, rest)

        await this.delay(duration)

        await this.setTransition(target, "none")

        Object.assign(target.style, orgStyles)
    }

    async from(target: HTMLElement, vars: Vars) {

        const { duration, ...fromStyles } = this.X_Y_deserilizers(vars),

        orgStyles = this.targetOriginalStyleValuesExtractor(target, fromStyles)

        target.style.transition = 'none'
        Object.assign(target.style, fromStyles)

        // Force the browser to register the starting styles.
        target.getBoundingClientRect()

        await this.setTransition(target, this.getTransitionValue(duration))
        
        Object.assign(target.style, orgStyles)

        await this.delay(duration)
    }
}