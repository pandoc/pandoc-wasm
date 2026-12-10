import type {convert, pandoc, query} from "./index.js"

export interface PandocInstance {
    convert: typeof convert
    query: typeof query
    pandoc: typeof pandoc
}

export function createPandocInstance(
    wasmBinary: ArrayBuffer | ArrayBufferView
): Promise<PandocInstance>
