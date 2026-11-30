import { InjectService } from '@/app/functions/inject-service.func'
import { _AppRouteCallService } from '@/app/server/routes/app-route-call/app-route-call.service'
import { _ServerCallService } from '@/app/server/services/server-call.sevice'
import { fetchRetry } from '@/app/functions/fetch-retry.func'
import { _PingComponent } from './ping-component'

export async function INIT_pingServer() {
  const TotalRetries = 2,

  TryDurationinMS = 15_000, //15s,

  pingLineAnimationDuration = TryDurationinMS / 1000,
  
  AppAPiCall = InjectService(_AppRouteCallService)

  _PingComponent.UpdatePingUi("Getting things ready...", "Please wait while we make sure everything is okay.", pingLineAnimationDuration)

  await fetchRetry(() => AppAPiCall.ping(), {
    count: TotalRetries,

    timeout: TryDurationinMS,

    delay(err, count) {
      const retryMessage = "The server isn't responding just yet. We're giving it another try. Thanks for your patience!"

      if(count < TotalRetries)
        _PingComponent.UpdatePingUi("Still trying to connect…", retryMessage, pingLineAnimationDuration)
      
      else if(count == TotalRetries)
        _PingComponent.UpdatePingUi("Trying for the last time...", retryMessage, pingLineAnimationDuration) 

      return { continueRetry: true }
    },
  })
}