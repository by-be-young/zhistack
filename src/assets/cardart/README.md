# 知识卡面资源

84 张知识卡 × 2 套主题（`light` 羊皮纸 / `dark` 星图），每套两档 WebP：

| 目录 | 尺寸 | 用途 | 体量 |
| --- | --- | --- | --- |
| `light/large` `dark/large` | 600×800 | 卡册网格、单抽/十连结果 | 约 16–27 KB/张 |
| `light/thumb` `dark/thumb` | 360×480 | 移动端卡册、hero 牌堆 | 约 11–14 KB/张 |

卡册网格在桌面端由 `CardFace.vue` 的 `sizes` 选择 600w，移动端选择 360w；
未拥有卡不请求图片，只渲染 CSS 卡背；抽卡结果使用 `loading="eager"` +
`fetchpriority="high"`，网格使用 `loading="lazy"` + `decoding="async"`。

缩略图在 360×480 重采样后做过一次轻量 USM 与微对比，避免 200px 级网格里
细线被 Lanczos 平均成灰雾。生成脚本位于 `preview/cardart/optimize-cardart.py`。
