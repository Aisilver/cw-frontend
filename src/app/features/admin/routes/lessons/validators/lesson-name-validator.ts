import { Validator } from "@/app/abs-classes/validator.abs.class";
import { Debouncer } from "@/app/classes/debouncer/debouncer.class";
import { CopyOf } from "@/app/functions/copy-of.func";
import { InjectService } from "@/app/functions/inject-service.func";
import { _LessonRouteCallService } from "@/app/server/routes/lessons-route-call/lessons-route-call.service";
import type { Product } from "@shared/entities";

export class LessonNameValidator extends Validator {
    private declare state: "creation" | "edit"
    
    private declare lessonToEdit: Product

    private debouncer = new Debouncer(1000)

    private LessonApiCall = InjectService(_LessonRouteCallService)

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
        return new Promise<{} | null> ((res) => {
            const {value} = target
            
            if(!value || this.state == "creation") return res(null)
            
            if(this.state == "edit" && value == this.lessonToEdit.name) return res(null)

            this.debouncer.debounce(async () => {
                try {
                    this.inputComponentInst.startAsyncValidationProcess()

                    const response = await this.LessonApiCall.verifylessonName(value)

                    if(!this.LessonApiCall.responseChecker(response)) throw Error

                    res(response.data.exists ? {LESSON_NAME_EXISTS: true} : null)
                    
                } catch (error: any) {
                    res({VALIDATION_FAILED: true})
                } finally {
                    this.inputComponentInst.endAsyncValidationProcess()
                }
            })
        })
    }
}