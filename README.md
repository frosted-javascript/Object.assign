# @frosted/object.assign

Object.assign ponyfill

## Installation

```bash
npm install @frosted/object.assign
```

## Usage

```js
var assign = require("@frosted/object.assign")

assign({ a: 1 }, { b: 2 }, { c: 3 })
// => { a: 1, b: 2, c: 3 }

// shim:

require("@frosted/object.assign/shim")

Object.assign({ a: 1 }, { b: 2 }, { c: 3 })
```

## Licence

[EGPSL10X-1.0](https://github.com/10xly/licence)