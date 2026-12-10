export type ConvertOptions = Record<string, unknown>

export type ConvertFiles = Record<string, string | Blob>

export interface PandocWarning {
    type: string
    verbosity: string
    pretty: string
    [key: string]: unknown
}

export interface ConvertResult {
    stdout: string
    stderr: string
    warnings: PandocWarning[]
    files: ConvertFiles
    mediaFiles: Record<string, Blob>
}

export const convert: (
    options: ConvertOptions,
    stdin: string | null,
    files?: ConvertFiles
) => Promise<ConvertResult>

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

export interface PandocResource {
    filename: string
    contents: string | Blob
}

export interface PandocResult {
    out: string | Blob
    mediaFiles: Map<string, string | Blob>
}

export const pandoc: (
    args_str: string,
    inData: string | Blob,
    resources?: PandocResource[]
) => Promise<PandocResult>
