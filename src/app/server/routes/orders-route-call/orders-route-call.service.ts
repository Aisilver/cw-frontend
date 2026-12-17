import { APIRouteHandler } from "../../classes/api-route-handler.class";
import { DefineService } from "@/app/functions/define-service.func";
import type { Order } from "@shared/entities";

class OrdersRouteApiCallService extends APIRouteHandler {
    getOrder = (orderId: string) => this.httpCall<Order | null>([orderId]).get()

    getOrders = () => this.httpCall<Order[]>().get()

    getMyOrders = (accountId: string) => this.httpCall<Order[]>(["my-orders", accountId]).get()

    createOrder = (order: Order) => this.httpCall<string>().post(order)

    processOrder = (orderId: string) => this.httpCall(["process-order", orderId]).put({})
}

export const _OrdersRouteApiCallService = DefineService("orders-api-call-service", new OrdersRouteApiCallService("orders"))