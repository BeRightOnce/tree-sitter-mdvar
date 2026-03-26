/// <reference types="tree-sitter-cli/dsl" />

module.exports = grammar({
  name: "mdvar",

  rules: {
    source: ($) => repeat(choice($.variable, $._text)),

    variable: ($) => seq("{", $.name, "}"),

    name: ($) => /[A-Za-z_][A-Za-z0-9_]*/,

    _text: ($) => /[^{]+|\{/,
  },
});
