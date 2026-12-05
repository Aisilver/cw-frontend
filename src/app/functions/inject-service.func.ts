import { _ServiceStore } from "../configurations/services-map.config";
import type { ServiceRegistery } from "../interfaces/service-registery.type";



export function InjectService<Service>(serviceSetup: Service): Service {
    const {service_key} = serviceSetup as ServiceRegistery,

    service = _ServiceStore.get(service_key)

    if(!service) throw Error(`${service_key} service has not been registered yet`)

    return service as Service
}