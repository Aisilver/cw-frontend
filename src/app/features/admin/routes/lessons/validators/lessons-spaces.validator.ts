import { Validator } from "@/app/abs-classes/validator.abs.class";

export class LessonSpacesValidator extends Validator {
    validate(target: HTMLInputElement): Promise<Record<string, boolean> | null> | (Record<string, boolean> | null) {
        const {value} = target,

        space = Number(value)

        if(isNaN(space) || !space) return {INVALID_VALUE: true}

        if(space < 20) return {SPACE_TOO_LOW: true}
        
        return null
    }
}