export function DateToString(date?: any) {
    //@ts-ignore
    const _date = new Date(date)
    
    return _date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric"
    })
}