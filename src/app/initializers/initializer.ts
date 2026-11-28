import { INIT_pingServer } from "./ping-server/ping-server.initializer";

export const Initializers: (() => void | Promise<void>)[] = [
    INIT_pingServer
]