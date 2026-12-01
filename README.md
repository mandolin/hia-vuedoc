# hia-vuedoc

`hia-vuedoc` is the HIA Vue Single File Component bridge workspace.

The first milestone focuses on a framework bridge, not a new core language standard:

- parse Vue SFC files with the official `@vue/compiler-sfc` package;
- keep Vue-specific facts in VueDoc extraction artifacts;
- bridge template symbols to HTMDoc-shaped artifacts;
- bridge style symbols to CSSDoc-shaped artifacts;
- preserve ordinary source map references for generated template/style outputs;
- emit `doc-source-map` and HIA core document artifacts for project aggregation.

## Source locations

The Vue bridge emits `doc-source-map@1.1.0` with a range convention on each
ranged source reference. Compiler SFC template annotations have measured
exclusive UTF-16 bounds. Script/style annotations, exposed API macro positions,
synthetic placeholders and external input remain explicitly unknown until their
coordinate behavior is verified. The HIA document and producer result identify
the emitted map version; disabling map output removes their map links.
Only annotations inside compiler-confirmed, nonempty template content receive
the measured template convention; empty or recovered spans stay unverified.
Annotation `source.offset` is zero-based UTF-16 within its compiler block content;
use the documentation source-map range for a file location.

Set `options.emitCoordinateProfile: true` or pass `--coordinate-profile` to
write an `ordinary-source-map-coordinate-profile@1.0.0` sidecar for a proven
native template slot. This option is disabled by default. It requires
`emitDocSourceMap: true` and `sourcesContentPolicy: "none"`. Inline and
preprocessed templates are rejected for this option. Script and style
source-map columns stay unverified.

To report an exact anchor, the consuming host must verify the actual ordinary
and documentation maps against the authorized SFC bytes. The
[strict reader](https://github.com/mandolin/HIA-Documentation/blob/main/docs/ordinary-source-map-coordinate-profile.md)
still accepts the exact `0.1.0-draft` identity. To migrate, rebuild both maps and
the sidecar together. See the [VueDoc producer](packages/vuedoc-producer/README.md)
for the precise input boundary.

中文：仅对已证明的原生模板槽位写出 1.0.0 侧载。旧草案继续精确读取，迁移时同轮重建两张地图和侧载，
并用获准读取的 SFC 原始字节复验。

## Fixture

```powershell
npm run release:gate
```

The fixture writes artifacts to `fixtures/doc-source-map/vue-sfc/dist/`.
