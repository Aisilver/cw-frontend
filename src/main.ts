import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './app/app.component.vue'
import router from './router'
import { Initializers } from './app/initializers/initializer.ts'
import { _PingComponent } from './app/initializers/ping-server/ping-component.ts'

const app = createApp(App)

app.use(createPinia())
app.use(router);

(async () => {
    _PingComponent.Initialize()

    try {
        for (const initializer of Initializers) {
            await initializer()
        }

        _PingComponent.PingSuccessfull()

        app.mount('#app')
    } catch (error: any) {

        _PingComponent.Failed(
            "App Setup Failed", 
            `Oops sorry it seems we couldn't get "AfterClass" started. due to an unknown error.`
        )   
    }
})();

