type Option = {
    count?: number,
    timeout?: number
    delay(err: any, retryCount: number): Promise<{continueRetry: boolean}> | {continueRetry: boolean}
}

export async function fetchRetry<Response>(target: () => Promise<Response>, opts?: Option) {
    let response!: Response,

    count = opts?.count ?? 1,

    timesRetried = 0

    while (!response) {

            try {
                response = await new Promise (async (res, rej) => {
                    let timeoutId: any

                    if(opts?.timeout) timeoutId = setTimeout(() => rej(), opts.timeout)

                    const value = await target()

                    res(value)
                })

            } catch (error) {

                if(count <= 0) throw error

                timesRetried++

                if(opts?.delay) {
                    const {continueRetry} = await opts.delay(error, timesRetried)

                    if(!continueRetry) throw error
                }

                count--
            }
        }

    return response
}