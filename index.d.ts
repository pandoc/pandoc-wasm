export const convert: (
    options: Record<string, unknown>,
    stdin: string | null,
    files?: Record<string, string | Blob>
) => Promise<{
    stdout: string
    stderr: string
    warnings: Array<{
        type: string
        verbosity: string
        pretty: string
        [key: string]: unknown
    }>
    files: Record<string, string | Blob>
    mediaFiles: Record<string, Blob>
}>

export function query(options: {query: "version"}): string
export function query(options: {
    query:
        | "input-formats"
        | "output-formats"
        | "highlight-styles"
        | "highlight-languages"
}): string[]
export function query(options: {
    query: "default-template"
    format: string
}): string
export function query(options: {
    query: "extensions-for-format"
    format: string
}): Record<string, boolean>

export const pandoc: (
    args_str: string,
    inData: string | Blob,
    resources?: Array<{
        filename: string
        contents: string | Blob
    }>
) => Promise<{
    out: string | Blob
    mediaFiles: Map<string, string | Blob>
}>
