import { DefineService } from "@/app/functions/define-service.func";
import { InjectService } from "@/app/functions/inject-service.func";
import type { SigninResponseData } from "@shared/routes";
import { _UserService } from "../user-service/user.service";
import { BehaviouralSubject } from "@/app/classes/subject-event/behavioural-subject-event.class";

class AuthService {
    private declare _AccessToken: string;

    readonly AutoAuthState = new BehaviouralSubject<"pristine" | "failed">("pristine")
    
    get AccessToken () {
        if(!this._AccessToken) throw Error("Access token not yet set")

        return this._AccessToken
    }

    initUser (data: SigninResponseData){
        const userService = InjectService(_UserService)

        this._AccessToken = data.auth_key

        userService.setAccount(data.account)
    }

    async AutoLoginUser () {
        
    }
}

export const _AuthService = DefineService("auth-service", new AuthService())  