abstract class ClientStorage {
    protected abstract Storage: Storage

    set (key: string, data: any) {
        const seralizeData = typeof data == "string" ? data : JSON.stringify(data)

        this.Storage.setItem(key, seralizeData)
    }

    get<Data = any>(key: string) {
        const data: string | null = this.Storage.getItem(key)

        if(!data) return null

        try {
            //@ts-ignore
            return JSON.parse(data) as Data
        } catch {
            return data as Data
        }
    }

    delete = (key: string) => this.Storage.removeItem(key)
}

export class LocalStorage extends ClientStorage {
    protected Storage: Storage = localStorage
}

export class SessionStorage extends ClientStorage {
    protected Storage: Storage = sessionStorage
}

