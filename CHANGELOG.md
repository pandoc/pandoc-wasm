# Changelog

All notable changes to this project will be documented in this file.

## pandoc-wasm (development version)

## pandoc-wasm (1.2.0)

* Upgraded to pandoc 3.14. HTML output now renders math as MathML by default; set `"math-method": "plain"` in the `convert()` options for the output of pandoc 3.10. See the [pandoc changelog](https://pandoc.org/releases.html) for all changes.

* Requires Node.js 22.22+, or Chrome 137, Firefox 131 or Safari 18.4 in browsers. Pandoc's WASM binary now uses WebAssembly exception handling, which older versions cannot compile.

* Added TypeScript type declarations (#12).

* New `pandoc-wasm/core` export providing `createPandocInstance()`, for loading the WASM binary yourself, and a `pandoc-wasm/pandoc.wasm` export for the binary itself (#11, #3).

* Documented bundler setup for Vite 8, Next.js, esbuild and Bun (#11).

### Bug fixes

* Fix concurrent `convert()` calls, or a `query()` call during `convert()`, corrupting each other's input, output and files (#13).

## pandoc-wasm (1.1.0)

* Upgraded to pandoc 3.10 (#8).

### Bug fixes

* Fix media extraction to directory targets (#7).

## pandoc-wasm (1.0.1)

### Organisation

This repository has been migrated to the pandoc-wasm package at https://github.com/pandoc/pandoc-wasm.

### Major Changes

This is a complete rewrite of the package to use the **official Pandoc WASM binary** distributed by the Pandoc project, instead of compiling WASM independently.

### Added

- **Simplified API**: `convert(options, stdin, files)` function that uses Pandoc's default file format for options
- **Query API**: `query(options)` function to query pandoc information (version, formats, extensions, etc.)
- Support for warnings output from pandoc
- Better file handling with explicit files object
- ES modules support throughout the package
- **Media extraction**: The `convert()` API now returns extracted media files in a `mediaFiles` object (dictionary), similar to the legacy `pandoc()` API but it uses a plain JavaScript object instead of a Map.

### Changed

- **Breaking**: Updated to Pandoc 3.9 (from 3.7.0.1) - package version is 1.0.0
- **Breaking**: Package now uses ES modules (`type: "module"`)
- **Breaking**: Main API changed from command-line string arguments to options object
- **Breaking**: Files are now passed as an object (not array) with filename keys
- **Breaking**: Return format changed to include `stdout`, `stderr`, `warnings`, and `files`
- Package no longer requires building/compiling WASM - uses official binary instead
- Improved error handling and logging

### Deprecated

- Legacy `pandoc(args_str, inData, resources)` API is maintained for backward compatibility but not recommended for new code

### Removed

- Custom Haskell compilation process
- Patches that were needed for earlier WASM compilation

### Migration Guide

#### Old API (still supported for backward compatibility):

```javascript
import { pandoc } from "pandoc-wasm";

const output = await pandoc("-f markdown -t html -s", markdownContent, [
  { filename: "image.png", contents: imageBlob },
]);
console.log(output.out);
```

#### New API (recommended):

```javascript
import { convert } from "pandoc-wasm";

const options = {
  from: "markdown",
  to: "html",
  standalone: true,
};

const files = {
  "image.png": imageBlob,
};

const result = await convert(options, markdownContent, files);
console.log(result.stdout);
console.log(result.warnings); // Access structured warnings
```

#### Querying Pandoc:

```javascript
import { query } from "pandoc-wasm";

const version = await query({ query: "version" });
const formats = await query({ query: "input-formats" });
const extensions = await query({
  query: "extensions-for-format",
  format: "markdown",
});
```
