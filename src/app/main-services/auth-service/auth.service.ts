import { DefineService } from "@/app/functions/define-service.func";
import { InjectService } from "@/app/functions/inject-service.func";
import type { SigninResponseData } from "@shared/routes";
import { _UserService } from "../user-service/user.service";
import { BehaviouralSubject } from "@/app/classes/subject-event/behavioural-subject-event.class";
import { _AuthRouteCallService } from "@/app/server/routes/auth-route-call/auth-route-call.service";

class AuthService {
    private declare _AccessToken: string;

    readonly AutoAuthState = new BehaviouralSubject<"pristine" | "dirty">("pristine")
    
    get AccessToken () {
        if(!this._AccessToken) throw Error("Access token not yet set")

        return this._AccessToken
    }

    setAccessToken (token: string) {
        this._AccessToken = token
    }

    initUser (data: SigninResponseData){
        const userService = InjectService(_UserService)

        this._AccessToken = data.auth_key

        userService.setAccount(data.account)
    }

    async AutoLoginUser () {
        this.AutoAuthState.emit("dirty")

        const authApiCall = InjectService(_AuthRouteCallService),

        response = await authApiCall.initAccount()

        if(!authApiCall.responseChecker(response)) throw Error

        this.initUser(response.data)
    }
}

export const _AuthService = DefineService("auth-service", new AuthService())  