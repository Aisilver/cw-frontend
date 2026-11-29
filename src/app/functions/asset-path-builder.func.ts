type Options = {
    name: string;
    ext: "svg" | "webp" | "png" | "jpg" | "jpeg";
    folder?: "images"
}

export function AssetsPathBuilder (opts: Options) {
    const {name, ext, folder} = opts
    
    if(folder) 
        return `${import.meta.env.BASE_URL}${folder}/${name}.${ext}`
    else
        return `${import.meta.env.BASE_URL}${name}.${ext}`
}