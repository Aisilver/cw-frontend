import { DefineService } from "@/app/functions/define-service.func";
import type { Account } from "@shared/entities";

class UserService {
    private declare _MyAccount: Account

    get MyAccount () {
        if(!this._MyAccount) throw Error("User has not logged in yet")
        return this._MyAccount
    }

    get isLoggedIn () {
        try {
            return !this.MyAccount == false 
        } catch {
            return false 
        }
    } 

    setAccount (acct: Account) {
        this._MyAccount = acct
    }
}

export const _UserService = DefineService("user-service", new UserService())