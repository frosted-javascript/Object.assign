"use strict"

var test = require("tap").test
var assign = require(".")

// --- Basic functionality ---

test("returns the target object", function (t) {
  var target = {}
  var result = assign(target, { a: 1 })
  t.equal(result, target, "should return the same target reference")
  t.end()
})

test("copies own enumerable properties from one source", function (t) {
  var result = assign({}, { a: 1, b: 2 })
  t.same(result, { a: 1, b: 2 })
  t.end()
})

test("copies own enumerable properties from multiple sources", function (t) {
  var result = assign({}, { a: 1 }, { b: 2 }, { c: 3 })
  t.same(result, { a: 1, b: 2, c: 3 })
  t.end()
})

test("later source properties overwrite earlier ones", function (t) {
  var result = assign({}, { a: 1, b: 1 }, { b: 2, c: 2 }, { c: 3 })
  t.same(result, { a: 1, b: 2, c: 3 })
  t.end()
})

test("modifies target in place", function (t) {
  var target = { x: 0 }
  assign(target, { x: 1, y: 2 })
  t.equal(target.x, 1)
  t.equal(target.y, 2)
  t.end()
})

// --- No sources ---

test("returns target unchanged when no sources provided", function (t) {
  var target = { a: 1 }
  var result = assign(target)
  t.equal(result, target)
  t.same(result, { a: 1 })
  t.end()
})

// --- Property types ---

test("copies string values", function (t) {
  var result = assign({}, { str: "hello" })
  t.equal(result.str, "hello")
  t.end()
})

test("copies number values including 0 and NaN", function (t) {
  var result = assign({}, { zero: 0, nan: NaN, neg: -Infinity })
  t.equal(result.zero, 0)
  t.ok(isNaN(result.nan))
  t.equal(result.neg, -Infinity)
  t.end()
})

test("copies boolean values", function (t) {
  var result = assign({}, { t: true, f: false })
  t.equal(result.t, true)
  t.equal(result.f, false)
  t.end()
})

test("copies null and undefined values", function (t) {
  var result = assign({}, { a: null, b: undefined })
  t.equal(result.a, null)
  t.equal(result.b, undefined)
  t.ok(
    Object.prototype.hasOwnProperty.call(result, "b"),
    "undefined value key should exist",
  )
  t.end()
})

test("copies array values by reference", function (t) {
  var arr = [1, 2, 3]
  var result = assign({}, { arr: arr })
  t.equal(result.arr, arr)
  t.end()
})

test("copies object values by reference (shallow)", function (t) {
  var nested = { x: 1 }
  var result = assign({}, { nested: nested })
  t.equal(result.nested, nested, "nested object should be same reference")
  nested.x = 99
  t.equal(
    result.nested.x,
    99,
    "mutation of nested should be reflected (shallow copy)",
  )
  t.end()
})

test("copies function values", function (t) {
  var fn = function () {
    return 42
  }
  var result = assign({}, { fn: fn })
  t.equal(result.fn, fn)
  t.equal(result.fn(), 42)
  t.end()
})

// --- Inherited / non-own properties ---

test("does not copy inherited (prototype) properties", function (t) {
  function Source() {}
  Source.prototype.inherited = "should not be copied"
  var src = new Source()
  src.own = "yes"
  var result = assign({}, src)
  t.equal(result.own, "yes")
  t.notOk(
    Object.prototype.hasOwnProperty.call(result, "inherited"),
    "inherited prop should not be copied",
  )
  t.end()
})

// --- Non-enumerable properties ---

test("does not copy non-enumerable own properties", function (t) {
  var src = {}
  Object.defineProperty(src, "hidden", { value: "nope", enumerable: false })
  src.visible = "yes"
  var result = assign({}, src)
  t.equal(result.visible, "yes")
  t.notOk(
    Object.prototype.hasOwnProperty.call(result, "hidden"),
    "non-enumerable prop should not be copied",
  )
  t.end()
})

// --- Target with existing properties ---

test("preserves target properties not present in sources", function (t) {
  var result = assign({ keep: true, overwrite: "old" }, { overwrite: "new" })
  t.equal(result.keep, true)
  t.equal(result.overwrite, "new")
  t.end()
})

// --- Target is non-plain object ---

test("works when target is an array", function (t) {
  var arr = [1, 2, 3]
  assign(arr, { 1: 99, extra: "hi" })
  t.equal(arr[1], 99)
  t.equal(arr.extra, "hi")
  t.end()
})

test("works when target is a function", function (t) {
  var fn = function () {}
  assign(fn, { foo: "bar" })
  t.equal(fn.foo, "bar")
  t.end()
})

// --- Empty objects / sources ---

test("handles empty source objects", function (t) {
  var target = { a: 1 }
  var result = assign(target, {}, {}, {})
  t.same(result, { a: 1 })
  t.end()
})

test("handles empty target", function (t) {
  var result = assign({}, { a: 1, b: 2 })
  t.same(result, { a: 1, b: 2 })
  t.end()
})

// --- Multiple sources with overlapping keys ---

test("last source wins for duplicate keys across multiple sources", function (t) {
  var result = assign({}, { x: 1 }, { x: 2 }, { x: 3 })
  t.equal(result.x, 3)
  t.end()
})

// --- Symbol keys (if environment supports it) ---

test("does not error on sources with no enumerable string keys", function (t) {
  var src = Object.create(null)
  t.doesNotThrow(function () {
    assign({}, src)
  })
  t.end()
})

// --- Object.create(null) sources ---

test("copies properties from Object.create(null) sources", function (t) {
  var src = Object.create(null)
  src.foo = "bar"
  var result = assign({}, src)
  t.equal(result.foo, "bar")
  t.end()
})

// --- Numeric string keys ---

test("copies numeric string keys", function (t) {
  var result = assign({}, { 0: "a", 1: "b" })
  t.equal(result["0"], "a")
  t.equal(result["1"], "b")
  t.end()
})

// --- Does not affect sources ---

test("does not mutate source objects", function (t) {
  var src1 = { a: 1 }
  var src2 = { b: 2 }
  assign({}, src1, src2)
  t.same(src1, { a: 1 })
  t.same(src2, { b: 2 })
  t.end()
})
