export type RetryDecision = {continueRetry: boolean}

type Option = {
    count?: number,
    timeout?: number
    delay(err: any, retryCount: number): Promise<RetryDecision> | RetryDecision
}

export async function fetchRetry<Response>(target: () => Promise<Response>, opts?: Option) {
    let response!: Response,

    count = opts?.count ?? 1,

    timesRetried = 0

    while (!response) {

            try {
                response = await new Promise (async (res, rej) => {

                    if(opts?.timeout) setTimeout(() => rej(), opts.timeout)

                    target()
                    
                    .then(value => res(value))

                    .catch(err => rej(err))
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