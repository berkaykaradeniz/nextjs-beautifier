declare module 'js-beautify' {
  interface BeautifyOptions {
    indent_size?: number;
    indent_char?: string;
    indent_with_tabs?: boolean;
    max_preserve_newlines?: number;
    preserve_newlines?: boolean;
    keep_array_indentation?: boolean;
    break_chained_methods?: boolean;
    space_before_conditional?: boolean;
    jslint_happy?: boolean;
    brace_style?: string;
    space_after_anon_function?: boolean;
    wrap_line_length?: number;
    unescape_strings?: boolean;
    e4x?: boolean;
    end_with_newline?: boolean;
    comma_first?: boolean;
    operator_position?: string;
  }

  function beautify(code: string, options?: BeautifyOptions): string;
  export = beautify;
}

declare module 'js-beautify/lib/beautify-css' {
  interface BeautifyOptions {
    indent_size?: number;
    indent_char?: string;
    indent_with_tabs?: boolean;
    max_preserve_newlines?: number;
    preserve_newlines?: boolean;
    wrap_line_length?: number;
  }

  function css_beautify(code: string, options?: BeautifyOptions): string;
  export = css_beautify;
}

declare module 'js-beautify/lib/beautify-html' {
  interface BeautifyOptions {
    indent_size?: number;
    indent_char?: string;
    indent_with_tabs?: boolean;
    max_preserve_newlines?: number;
    preserve_newlines?: boolean;
    indent_inner_html?: boolean;
    indent_body_inner_html?: boolean;
    indent_head_inner_html?: boolean;
    wrap_line_length?: number;
  }

  function html_beautify(code: string, options?: BeautifyOptions): string;
  export = html_beautify;
}
