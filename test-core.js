#!/usr/bin/env node

/**
 * Test script for the pandoc-wasm/core entry point
 *
 * Imports by package name, so the package's exports are tested too.
 */

import assert from "node:assert/strict"
import {readFile} from "node:fs/promises"
import {createRequire} from "node:module"
import {createPandocInstance} from "pandoc-wasm/core"

console.log("Testing pandoc-wasm/core...\n")

const require = createRequire(import.meta.url)
const wasmPath = require.resolve("pandoc-wasm/pandoc.wasm")
const {convert, query} = await createPandocInstance(await readFile(wasmPath))

const version = query({query: "version"})
assert.match(version, /^\d+\.\d+/)
console.log("✓ Pandoc version:", version)

const result = await convert({from: "markdown", to: "html"}, "# Hello")
assert.match(result.stdout, /<h1 id="hello">Hello<\/h1>/)
console.log("✓ Markdown to HTML conversion successful")
