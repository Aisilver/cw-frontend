import { Validator } from "@/app/abs-classes/validator.abs.class";
import { CopyOf } from "@/app/functions/copy-of.func";
import type { Product } from "@shared/entities";

export class LessonSpacesValidator extends Validator {
    private declare lessonToEdit: Product

    private declare state: "creation" | "edit"
    
    constructor (lessonToEdit?: Product) {
        super()

        if(!lessonToEdit) {
            this.state = "creation"
        } else {
            this.lessonToEdit = CopyOf(lessonToEdit)

            this.state = "edit"
        }
    }

    validate(target: HTMLInputElement): Promise<Record<string, boolean> | null> | (Record<string, boolean> | null) {
        const {value} = target,

        space = Number(value)

        if(isNaN(space) || !space) return {INVALID_VALUE: true}

        if(this.state == "edit" && space < this.lessonToEdit.availabaleSpaces) return {SPACE_IS_LESS_THAN_AVAILABLE_SPACES: true}

        if(space < 20) return {SPACE_TOO_LOW: true}
        
        return null
    }
}