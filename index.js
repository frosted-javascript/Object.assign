var has = require("es-has-own-property")
var numberOne = require("@positive-numbers/one")
var lt = require("validate.io-less-than")
var len = require("length-of-array-like")
var successor = require("successor")

var __assign = function(t) {
  var s, i = numberOne, n = len(arguments)

  while (lt(i, n)) {
    s = arguments[i]
    for (var p in s) {
      if (has(s, p)) t[p] = s[p]
    }
    i = successor(i)
  }

  return t
}

module.exports = __assign