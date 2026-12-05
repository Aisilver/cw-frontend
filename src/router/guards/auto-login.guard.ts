import { InjectService } from "@/app/functions/inject-service.func";
import { _AuthService } from "@/app/main-services/auth-service/auth.service";
import { _UserService } from "@/app/main-services/user-service/user.service";
import type { RouteLocationNormalizedGeneric, RouteLocationNormalizedLoadedGeneric } from "vue-router";

export async function AutoLoginGuard (to: RouteLocationNormalizedGeneric, from: RouteLocationNormalizedLoadedGeneric) {
    let result

    const authService = InjectService(_AuthService),

        userService = InjectService(_UserService)

    try {
        if(userService.LoggedOut) throw Error

        else if (!userService.isLoggedIn && authService.AutoAuthState.getValue() == "pristine")
            await authService.AutoLoginUser()

        result = true
    } catch {
        authService.saveCurrentUrl()
        
        result = "/auth"
    } finally {
        return result
    }
}