#!/usr/bin/env node

/**
 * Test script for concurrent calls to pandoc-wasm
 *
 * convert() and query() share one pandoc instance, so calls made while
 * another convert() is in progress must not affect its result.
 */

import assert from "node:assert/strict"
import {convert, query} from "./index.js"

console.log("Testing concurrent calls...\n")

const convertDocument = id =>
    convert({from: "markdown", to: "plain"}, `Hello from document ${id}.`, {
        [`attachment-${id}.txt`]: `attachment of document ${id}`,
        [`image-${id}.png`]: new Blob([`image of document ${id}`])
    })

const checkDocument = (id, result) => {
    assert.equal(result.stdout.trim(), `Hello from document ${id}.`)
    assert.deepEqual(Object.keys(result.files).sort(), [
        `attachment-${id}.txt`,
        `image-${id}.png`
    ])
    assert.deepEqual(result.mediaFiles, {})
}

const ids = ["A", "B", "C", "D", "E"]
const results = await Promise.all(ids.map(convertDocument))
ids.forEach((id, i) => checkDocument(id, results[i]))
console.log(`✓ ${ids.length} concurrent convert() calls kept their own files`)

const outputResults = await Promise.all(
    ids.map(id =>
        convert(
            {from: "markdown", to: "plain", "output-file": `out-${id}.txt`},
            `Hello from document ${id}.`
        )
    )
)
for (const [i, id] of ids.entries()) {
    const files = outputResults[i].files
    assert.deepEqual(Object.keys(files), [`out-${id}.txt`])
    assert.equal(
        (await files[`out-${id}.txt`].text()).trim(),
        `Hello from document ${id}.`
    )
}
console.log(
    `✓ ${ids.length} concurrent convert() calls kept their output files`
)

const extractResults = await Promise.all(
    ids.map(id =>
        convert(
            {from: "markdown", to: "plain", "extract-media": `media-${id}.zip`},
            `Hello from document ${id}.`
        )
    )
)
ids.forEach((id, i) => {
    assert.equal(extractResults[i].stdout.trim(), `Hello from document ${id}.`)
})
console.log(
    `✓ ${ids.length} concurrent convert() calls with extract-media kept their output`
)

const pending = convertDocument("F")
const version = query({query: "version"})
checkDocument("F", await pending)
assert.match(version, /^\d+\.\d+/)
console.log("✓ query() during convert() did not affect the conversion")
