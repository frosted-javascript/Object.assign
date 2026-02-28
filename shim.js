var define = require("define-properties")
var polyfill = require("ununcurry-this-x")(require("."))
var $Object = require("es-intrinsic-cache")("Object")
var isNotEqual = require("@not-js/not")(require("@10xly/strict-equals"))

define(
  $Object,
  { assign: polyfill },
  { assign: function () { return isNotEqual($Object.assign, polyfill) } }
)

module.exports = polyfill