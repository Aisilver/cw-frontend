import { Validator } from "@/app/abs-classes/validator.abs.class";
import { Debouncer } from "@/app/classes/debouncer/debouncer.class";
import { APP_REGEXES_CONFIGURATIONS } from "@/app/configurations/regexs.config";
import { InjectService } from "@/app/functions/inject-service.func";
import { _AuthRouteCallService } from "@/app/server/routes/auth-route-call/auth-route-call.service";

export class PhoneNumberValidator extends Validator {
    private debouncer = new Debouncer(1000)

    private AuthAPiCall = InjectService(_AuthRouteCallService)

    validate(target: HTMLInputElement): Promise<{} | null> | ({} | null) {
        return new Promise<{} | null>((res) => {
            const {MUST_ONLY_HAVE_NUMBERS, MUST_NOT_START_WITH_ZERO} = APP_REGEXES_CONFIGURATIONS,
        
            { value } = target

            if(!value) return res(null)

            if(!MUST_NOT_START_WITH_ZERO.test(value)) return res({MUST_NOT_START_WITH_ZERO: true})

            if(value.length < 10) return res({TOO_SHORT: true})

            if(!MUST_ONLY_HAVE_NUMBERS.test(value)) return res({MUST_ONLY_HAVE_NUMBERS: true})


            this.debouncer.debounce(async () => {
                try {
                    this.inputComponentInst.startAsyncValidationProcess()

                    const response = await this.AuthAPiCall.verifyPhoneNumber(value)

                    if(!this.AuthAPiCall.responseChecker(response)) throw Error
                    
                    res(response.data.exists ? {PHONE_NUMBER_EXISTS: true} : null)

                } catch (err: any) {
                    
                    res({VERIFICATION_FAILED: true})

                } finally {
                    this.inputComponentInst.endAsyncValidationProcess()
                }
            })
        })
    }
}