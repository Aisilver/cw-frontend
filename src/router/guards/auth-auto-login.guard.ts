import { MainFeaturesRouter } from "@/app/features/shared/services/features-router.service";
import { InjectService } from "@/app/functions/inject-service.func";
import { _UserService } from "@/app/main-services/user-service/user.service";
import { useRouter, type RouteLocationNormalizedGeneric, type RouteLocationNormalizedLoadedGeneric } from "vue-router";

export async function AuthAutoLoginGuard (to: RouteLocationNormalizedGeneric, from: RouteLocationNormalizedLoadedGeneric) {
    let result

    const userService = InjectService(_UserService),

        mainFeaturesRouter = new MainFeaturesRouter(useRouter())

    try {
        if(!userService.isLoggedIn) throw Error

        mainFeaturesRouter.toApp(userService.MyAccount.userName)

        result = false
    } catch  {
        result =  true
    } finally {
        return result
    }
}