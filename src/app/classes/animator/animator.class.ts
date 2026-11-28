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

    async to (target: HTMLElement, vars: Vars) {
        const {duration, ...rest} = this.X_Y_deserilizers(vars)

        target.style.transition = this.getTransitionValue(duration)

        Object.assign(target.style, rest)

        await this.delay(duration)
    }

    async from(target: HTMLElement, vars: Vars) {
        let targetOrgStyleValues: Vars = {}

        const { duration, ...fromStyles } = this.X_Y_deserilizers(vars)

        for (const styleKey in fromStyles) {
            //@ts-ignore
            targetOrgStyleValues[styleKey] = target.style[styleKey]
        }

        target.style.transition = 'none'
        Object.assign(target.style, fromStyles)

        // Force the browser to register the starting styles.
        target.getBoundingClientRect()

        target.style.transition = this.getTransitionValue(duration)
        
        Object.assign(target.style, targetOrgStyleValues)

        await this.delay(duration)
    }
}