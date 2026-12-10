export function TextDeserializer (str?: string) {
    return str?.replace(/_/g, " ") ?? ""
}