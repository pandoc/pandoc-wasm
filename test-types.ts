import {convert, pandoc, query} from "pandoc-wasm"
import type {
    ConvertFiles,
    ConvertOptions,
    ConvertResult,
    PandocResource,
    PandocResult,
    PandocWarning
} from "pandoc-wasm"
import {createPandocInstance} from "pandoc-wasm/core"
import type {PandocInstance} from "pandoc-wasm/core"

function expectType<T>(_value: T) {}

const options: ConvertOptions = {from: "markdown", to: "html"}
const inputFiles: ConvertFiles = {
    "refs.bib": "@book{x}",
    "image.png": new Blob()
}
const result = await convert(options, "# Hello", inputFiles)
expectType<ConvertResult>(result)
expectType<PandocWarning[]>(result.warnings)
expectType<string>(result.stdout)
expectType<string>(result.stderr)
for (const warning of result.warnings) {
    expectType<string>(warning.type)
    expectType<string>(warning.verbosity)
    expectType<string>(warning.pretty)
    expectType<unknown>(warning.message)
}
expectType<Record<string, string | Blob>>(result.files)
expectType<Record<string, Blob>>(result.mediaFiles)

await convert({}, null)

expectType<string>(query({query: "version"}))
expectType<string[]>(query({query: "input-formats"}))
expectType<string[]>(query({query: "output-formats"}))
expectType<string[]>(query({query: "highlight-styles"}))
expectType<string[]>(query({query: "highlight-languages"}))
expectType<string>(query({query: "default-template", format: "html"}))
expectType<Record<string, boolean>>(
    query({query: "extensions-for-format", format: "markdown"})
)

// @ts-expect-error unknown query
query({query: "nope"})
// @ts-expect-error format is required
query({query: "default-template"})
// @ts-expect-error format is required
query({query: "extensions-for-format"})
// @ts-expect-error version returns a string
expectType<string[]>(query({query: "version"}))

const resources: PandocResource[] = [
    {filename: "image.png", contents: new Blob()}
]
const legacy = await pandoc("-f markdown -t html", "# Hello", resources)
expectType<PandocResult>(legacy)
expectType<string | Blob>(legacy.out)
expectType<Map<string, string | Blob>>(legacy.mediaFiles)

const instance = await createPandocInstance(new ArrayBuffer(0))
expectType<PandocInstance>(instance)
expectType<ConvertResult>(await instance.convert({}, "# Hello"))
expectType<string[]>(instance.query({query: "input-formats"}))
expectType<PandocResult>(await instance.pandoc("-t html", "# Hello"))
await createPandocInstance(new Uint8Array(0))
// @ts-expect-error the binary must be bytes
await createPandocInstance("pandoc.wasm")
