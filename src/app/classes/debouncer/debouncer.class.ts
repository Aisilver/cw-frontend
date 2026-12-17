export class Debouncer {
    private declare time: number

    private declare timeout: any
    
    constructor (debounceTime: number) {
        this.time = debounceTime
    }

    debounce(cb: () => void) {
        clearTimeout(this.timeout)
        this.timeout = setTimeout(() => cb(), this.time);
    }
}