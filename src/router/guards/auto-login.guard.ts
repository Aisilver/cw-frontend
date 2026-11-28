import { MainFeaturesRouter } from "@/app/features/shared/services/features-router.service";
import { InjectService } from "@/app/functions/inject-service.func";
import { _AuthService } from "@/app/main-services/auth-service/auth.service";
import { _UserService } from "@/app/main-services/user-service/user.service";
import type { RouteLocationNormalizedGeneric, RouteLocationNormalizedLoadedGeneric } from "vue-router";

export async function AutoLoginGuard (to: RouteLocationNormalizedGeneric, from: RouteLocationNormalizedLoadedGeneric) {
    const authService = InjectService(_AuthService),

        userService = InjectService(_UserService)

    let result

    try {
        if(userService.isLoggedIn) return true

        else if (authService.AutoAuthState.getValue() == "pristine")
            await authService.AutoLoginUser()

        else throw Error
        
    } catch {
        authService.AutoAuthState.emit("failed")
        result = "/auth"
    } finally {
        return result
    }
}