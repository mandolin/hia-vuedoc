/**
 * @lang zh-CN Vue 单文件组件提取工件的契约名。
 * @lang en Contract name for Vue single-file component extraction.
 */
export const VUEDOC_EXTRACTION_CONTRACT = "hia-vuedoc-extraction";
/**
 * @lang zh-CN VueDoc 提取工件的精确草案版本。
 * @lang en Exact draft version of the VueDoc extraction artifact.
 */
export const VUEDOC_EXTRACTION_CONTRACT_VERSION = "0.1.0-draft";
/**
 * @lang zh-CN VueDoc 提取 profile 的版本标记。
 * @lang en Version label of the VueDoc extraction profile.
 */
export const VUEDOC_PROFILE_VERSION = "0.1.0-draft";

/**
 * @lang zh-CN Vue 文档提取可产生的组件、模板、样式与公开成员种类。
 * @lang en Component, template, style and exposed-member kinds emitted by Vue extraction.
 */
export const VUEDOC_SYMBOL_KINDS = Object.freeze({
  component: "vue-component",
  slot: "html-slot",
  styleHook: "html-style-hook",
  selector: "css-selector",
  customProperty: "css-custom-property",
  event: "html-event",
  expose: "vue-exposed-api"
});

/**
 * @lang zh-CN VueDoc 注释标签表，包含可识别但不单独产生符号的说明与语言标签。
 * @lang en VueDoc tag registry, including description and locale tags that do not create their own symbols.
 */
export const VUEDOC_TAGS = Object.freeze([
  "component",
  "slot",
  "stylehook",
  "selector",
  "cssprop",
  "event",
  "expose",
  "description",
  "lang"
]);

const TAG_TO_KIND = Object.freeze({
  component: VUEDOC_SYMBOL_KINDS.component,
  slot: VUEDOC_SYMBOL_KINDS.slot,
  stylehook: VUEDOC_SYMBOL_KINDS.styleHook,
  selector: VUEDOC_SYMBOL_KINDS.selector,
  cssprop: VUEDOC_SYMBOL_KINDS.customProperty,
  event: VUEDOC_SYMBOL_KINDS.event,
  expose: VUEDOC_SYMBOL_KINDS.expose
});

/**
 * @lang zh-CN 按原标签键查找 VueDoc 符号种类。
 * @lang en Looks up the VueDoc symbol kind by the original tag key.
 * @param {unknown} tag <lang><zh-CN>待检查的注释标签。</zh-CN><en>Annotation tag to inspect.</en></lang>
 * @returns {(string|null)} <lang><zh-CN>对应种类，无映射时返回 null。</zh-CN><en>Corresponding kind, or null when the tag has no mapping.</en></lang>
 */
export function getVueDocSymbolKind(tag) {
  return TAG_TO_KIND[tag] ?? null;
}

/**
 * @lang zh-CN 按精确值检查 VueDoc 标签表。
 * @lang en Checks the VueDoc tag registry using an exact value.
 * @param {unknown} tag <lang><zh-CN>待检查的注释标签。</zh-CN><en>Annotation tag to inspect.</en></lang>
 * @returns {boolean} <lang><zh-CN>标签是否存在于表中。</zh-CN><en>Whether the tag occurs in the registry.</en></lang>
 */
export function isVueDocTag(tag) {
  return VUEDOC_TAGS.includes(tag);
}
