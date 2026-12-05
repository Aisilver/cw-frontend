import { _ServiceStore } from "../configurations/services-map.config"

export function DefineService<Service>(key: string, service: Service): Service {

    if(_ServiceStore.has(key))
        _ServiceStore.delete(key)

    _ServiceStore.set(key, service)

    //@ts-ignore
    return {
        service_key: key
    }
}