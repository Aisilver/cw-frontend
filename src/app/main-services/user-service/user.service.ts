import { DefineService } from "@/app/functions/define-service.func";
import type { Roles } from "@shared/common";
import type { Account } from "@shared/entities";

class UserService {
    private declare _MyAccount: Account;

    LoggedOut = false

    get MyAccount () {
        if(!this._MyAccount) throw Error("User has not logged in yet")

        return this._MyAccount
    }

    get isLoggedIn () {
        try {
            return !this.MyAccount == false && this.LoggedOut != true
        } catch {
            return false 
        }
    }

    get Role (): Roles {
        const {admin, teacher, parent} = this.MyAccount

        return "admin"
        
        if(admin)
            return "admin"
        else if(teacher)
            return "teacher"
        else if(parent)
            return "parent"
        else 
            return "student"
        
    }

    logout () {
        this.LoggedOut = true
    }

    setAccount (acct: Account) {
        this._MyAccount = acct

        this.LoggedOut = false
    }
}

export const _UserService = DefineService("user-service", new UserService())