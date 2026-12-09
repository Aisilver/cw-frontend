import { Validator } from "@/app/abs-classes/validator.abs.class";

export class LessonPriceValidator extends Validator {
    validate(target: HTMLInputElement): Promise<Record<string, boolean> | null> | (Record<string, boolean> | null) {
        const {value} = target,

        price = Number(value)

        if(isNaN(price) || !price) return {INVALID_VALUE: true}

        if(price < 10) return {PRICE_TOO_LOW: true}
        
        return null
    }
}