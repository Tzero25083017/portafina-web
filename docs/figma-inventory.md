# Portafina · Figma 结构盘点

来源为 [Portafina 原始 Figma 文件](https://www.figma.com/design/aEi59hQ3BcWCM9ZCdghN9W/?node-id=0-1)。使用 Figma MCP 只读遍历图层、读取原始属性、核对渲染及验证嵌入图片字节。

## 文件范围

Figma 文档有 1 个页面 `Page 1`（`0:1`），顶层有 9 项。包括 5 个网站画板、1 个组件画板、2 个独立 Footer 实例和 1 个空框。四个正文画板共用村镇横幅。

| 顶层节点 | 类型 | 画布 x, y, 宽, 高 |
| --- | --- | --- |
| top `1:2` | FRAME | 6, 113, 1440, 849 |
| top2 `17:6` | FRAME | 1636, -826, 1395, 2623 |
| Frame 24 `131:132` | FRAME | 1926, 865, 28, 28 |
| footer `43:22` | INSTANCE | 1636, 1723, 1395, 74 |
| sup `43:114` | FRAME | 4613, -68, 1395, 1755 |
| rpg `163:57` | FRAME | 6438, -113, 1395, 4519 |
| footer `43:122` | INSTANCE | 4613, 1596, 1394, 91 |
| story `43:74` | FRAME | 3079, -826, 1395, 2363 |
| component `46:16` | FRAME | -1956, 0, 1395, 895 |

在组件区识别出 **8 个主要可复用定义**，包括 4 个独立主组件（Header 包装、底层 Header、Footer、`bottom`）及 4 个导航组件集（`Frame 14`–`Frame 17`，各含 2 个变体）。Figma 类型统计为 12 个 COMPONENT（其中 8 个是变体）及 4 个 COMPONENT_SET。纵向导航示例属于普通 Frame。

## 导航与页脚关系

| 控件 | 原型行为 |
| --- | --- |
| top `キャラクター / CHARACTER` | 实例 `76:252` 点击至 top2，悬停切到 `76:210` |
| top `作品の記録 / MEMORIES` | 文本子层点击至 story，外层悬停切到 `76:238` |
| top `技術サポート / SUPPORT` | 文本子层点击至 sup，外层悬停切到 `76:242` |
| 四个正文 Header | `キャラクター` → top2、`ストーリー` → story、`技術サポート` → sup。品牌及空格层存在点击反应，目标为 null |
| story 项目 01 | 蓝色按钮上的 Frame `163:52` 点击至 rpg |
| story 项目 02 / 03 | 有视觉按钮和覆盖层，覆盖层无原型反应 |
| rpg 返回 | 图像层 `163:137` 点击至 story |
| top2 WORKS、sup 卡片、rpg PRESS START | 图片中可见，未检测到原型点击区 |

- Header 包装主组件 `43:304` 引用底层主组件 `46:22`，高度 98。实例 ID 为 `43:305`、`76:264`、`43:327`、`163:62`。
- Footer 主组件 `46:19`，原型页脚统一文字为 `Portafina` 与 `©2025 Tz`，底色 `#D9D9D9` 50%。
- `43:22`、`43:122` 与 top2、sup 的画布底部对齐，实际是 Page 1 下的同级实例。story 内部 `43:82` 和 `132:146` 的矩形纵向重叠 55px。rpg 内部为 `163:132`。
- `131:132` 是一个 28 × 28 的空 Frame。story、sup、rpg 各有移至画板外的 Frame 与矩形，画板内的视觉结构见下。没有发现额外的网站画板。
- 可编辑字体为 Piedra Regular、Pixelify Sans SemiBold、Noto Sans JP Bold。本次 Figma 环境的文字图层均未报缺字库。位图里的字体无法从图层属性恢复。涉及像素图的色彩描述为观察值，以下色值来自 Figma 图层。

## top · `1:2`

入口画板。`69:44` 是超出画板左右边界的像素风视频背景，画板裁切后覆盖全屏。`76:261` 是独立文字，白色填充、约 `#C9C9C9` 描边及黑色 80% 阴影，偏移 `(4, 4)`、模糊 10。下方 `76:251` 是有浅灰描边的黑色横向菜单，三枚 240 × 29 的导航实例。未见页脚。

坐标为相对于直接父层的 `x, y, 宽, 高`，px。组内坐标遵循 Figma API。文本内容见文字盘点。

| 节点 | 父层 | 类型 | 坐标 | 填充 / 描边 | 样式和关系 |
| --- | --- | --- | --- | --- | --- |
| `1:2` top | 0:1 | FRAME | 6, 113, 1440, 849 | #FFFFFF | 裁切；约束 MIN/MIN |
| `69:44` 序列 01_2 1 | 1:2 | RECTANGLE | -37, 0, 1543, 849 | VIDEO 1cea1efa FILL | 约束 MIN/MIN |
| `76:251` Frame 12 | 1:2 | FRAME | 323, 327, 794, 69 | #000000 / 描边 #C9C9C9 | HORIZONTAL，间距 17，内边距 20/20/20/20，对齐 MIN/MIN；约束 MIN/MIN |
| `76:252` Frame 14 | 76:251 | INSTANCE | 20, 20, 240, 29 | #000000 | HORIZONTAL，间距 10，内边距 0/0/0/0，对齐 CENTER/CENTER；主组件 76:208；约束 MIN/MIN |
| `I76:252;76:199` キャラクター / CHARACTER | 76:252 | TEXT | 0, 0, 240, 29 | #FFFFFF | 约束 MIN/MIN；文字对齐/尺寸 CENTER/TOP/NONE；0–18 Pixelify Sans SemiBold 16px，行高 30 PIXELS，字距 0 PERCENT，#FFFFFF |
| `76:254` Frame 16 | 76:251 | INSTANCE | 277, 20, 240, 29 | #000000 | HORIZONTAL，间距 10，内边距 0/0/0/0，对齐 CENTER/CENTER；主组件 76:236；约束 MIN/MIN |
| `I76:254;76:205` 作品の記録 / MEMORIES | 76:254 | TEXT | 0, 0, 240, 29 | #FFFFFF | 约束 MIN/MIN；文字对齐/尺寸 CENTER/TOP/NONE；0–16 Pixelify Sans SemiBold 16px，行高 30 PIXELS，字距 0 PERCENT，#FFFFFF |
| `76:255` Frame 17 | 76:251 | INSTANCE | 534, 20, 240, 29 | #000000 | HORIZONTAL，间距 10，内边距 0/0/0/0，对齐 CENTER/CENTER；主组件 76:240；约束 MIN/MIN |
| `I76:255;76:207` 技術サポート / SUPPORT | 76:255 | TEXT | 0, 0, 240, 29 | #FFFFFF | 约束 MIN/MIN；文字对齐/尺寸 CENTER/TOP/NONE；0–16 Pixelify Sans SemiBold 16px，行高 30 PIXELS，字距 0 PERCENT，#FFFFFF |
| `76:261` Porta fina | 1:2 | TEXT | 488, 140, 493, 130 | #FFFFFF / 描边 #C9C9C9 | 约束 MIN/MIN；文字对齐/尺寸 CENTER/TOP/WIDTH_AND_HEIGHT；DROP_SHADOW 10px；0–10 Piedra Regular 128px，行高 130 PIXELS，字距 0 PERCENT，#FFFFFF |

## top2 · `17:6`

角色资料。首屏的村镇图和透明 Header 占约 482px。正文 `129:84` 的像素合成背景叠放三组内容：个人资料区高 714px，左侧裁切头像及背景中的 HP/MP，右侧五个独立文字图层；技能区 1395 × 540，三列两行，叠加六张技能图和六个文字熟练度；工具区 1395 × 387，叠加五张图标。底部 `WORKS`、三角箭头和石墙来自背景，无独立交互层。主色视觉为羊皮纸金棕、深木色和蓝色。顶层 Footer 在此画板范围内，见下方归属说明。

坐标为相对于直接父层的 `x, y, 宽, 高`，px。组内坐标遵循 Figma API。文本内容见文字盘点。

| 节点 | 父层 | 类型 | 坐标 | 填充 / 描边 | 样式和关系 |
| --- | --- | --- | --- | --- | --- |
| `17:6` top2 | 0:1 | FRAME | 1636, -826, 1395, 2623 | #C4C4C4 | 裁切；约束 MIN/MIN |
| `76:193` Frame 13 | 17:6 | FRAME | 2, 0, 1393, 482 | — | VERTICAL，间距 10，内边距 0/1/0/1，对齐 MIN/MIN；约束 MIN/MIN |
| `128:73` image 1 | 76:193 | RECTANGLE | 1, 0, 1391, 482 | IMAGE 7c897dc9 FILL | 约束 MIN/MIN |
| `43:305` header | 17:6 | INSTANCE | 1, 0, 1395, 98 | #FFFFFF（关闭） | VERTICAL，间距 0，内边距 0/0/0/0，对齐 MIN/MIN；主组件 43:304；约束 MIN/MIN；DROP_SHADOW 4px |
| `I43:305;43:295` header | 43:305 | INSTANCE | 0, 0, 1395, 98 | #FFFFFF / 60% | VERTICAL，间距 10，内边距 20/0/20/0，对齐 CENTER/CENTER；主组件 46:22；约束 MIN/MIN |
| `I43:305;43:295;46:23` header-inner | I43:305;43:295 | FRAME | 142.5, 20, 1110, 58 | — | HORIZONTAL，间距 485，内边距 0/0/0/0，对齐 SPACE_BETWEEN/CENTER；约束 MIN/MIN |
| `I43:305;43:295;46:24` Portafina | I43:305;43:295;46:23 | TEXT | 0, 0, 221, 58 | #323232 | 约束 MIN/MIN；文字对齐/尺寸 LEFT/TOP/WIDTH_AND_HEIGHT；0–9 Noto Sans JP Bold 48px，行高 0 AUTO，字距 0 PERCENT，#323232 |
| `I43:305;43:295;46:25` nav | I43:305;43:295;46:23 | FRAME | 754, 14, 356, 30 | — | HORIZONTAL，间距 28，内边距 0/0/0/0，对齐 MIN/MIN；约束 MIN/MIN |
| `I43:305;43:295;46:26` Text | I43:305;43:295;46:25 | TEXT | 0, 0, 0, 22 | #323232 | 约束 MIN/MIN；文字对齐/尺寸 LEFT/TOP/WIDTH_AND_HEIGHT；0–1 Noto Sans JP Bold 18px，行高 0 AUTO，字距 0 PERCENT，#323232 |
| `I43:305;43:295;46:27` キャラクター | I43:305;43:295;46:25 | TEXT | 28, 0, 96, 30 | #323232 | 约束 MIN/MIN；文字对齐/尺寸 LEFT/TOP/WIDTH_AND_HEIGHT；0–6 Pixelify Sans SemiBold 16px，行高 30 PIXELS，字距 0 PERCENT，#323232 |
| `I43:305;43:295;46:28` ストーリー | I43:305;43:295;46:25 | TEXT | 152, 0, 80, 30 | #323232 | 约束 MIN/MIN；文字对齐/尺寸 LEFT/TOP/WIDTH_AND_HEIGHT；0–5 Pixelify Sans SemiBold 16px，行高 30 PIXELS，字距 0 PERCENT，#323232 |
| `I43:305;43:295;43:17` 技術サポート | I43:305;43:295;46:25 | TEXT | 260, 0, 96, 30 | #323232 | 约束 MIN/MIN；文字对齐/尺寸 LEFT/TOP/WIDTH_AND_HEIGHT；0–6 Pixelify Sans SemiBold 16px，行高 30 PIXELS，字距 0 PERCENT，#323232 |
| `129:84` Frame 18 | 17:6 | FRAME | -1, 482, 1395, 2141 | IMAGE 1fa297ac CROP | 约束 MIN/MIN |
| `130:88` Frame 19 | 129:84 | FRAME | 0, 714, 1395, 540 | — | 裁切；约束 MIN/MIN |
| `131:131` Frame 23 | 130:88 | FRAME | 96, 154, 118, 120 | — | 裁切；约束 MIN/MIN |
| `131:138` image 3 | 131:131 | RECTANGLE | 0, -12, 118, 132 | IMAGE 12a85cec FILL | 约束 MIN/MIN |
| `131:133` Frame 25 | 130:88 | FRAME | 528, 154, 118, 120 | — | 裁切；约束 MIN/MIN |
| `131:143` image 4 | 131:133 | RECTANGLE | 0, 0, 118, 120 | IMAGE 232aa99d CROP | 约束 MIN/MIN |
| `131:135` Frame 27 | 130:88 | FRAME | 960, 154, 118, 120 | — | 裁切；约束 MIN/MIN |
| `131:144` 屏幕截图 2026-09-05 163403 1 | 131:135 | RECTANGLE | -4, -6, 125, 126 | IMAGE 5866e9c5 FILL | 约束 MIN/MIN |
| `131:134` Frame 26 | 130:88 | FRAME | 528, 360, 118, 120 | — | 裁切；约束 MIN/MIN |
| `132:162` 屏幕截图 2026-09-05 164214 1 | 131:134 | RECTANGLE | -6, -18, 130, 138 | IMAGE f2a0a73d FILL | 约束 MIN/MIN |
| `132:160` Frame 29 | 130:88 | FRAME | 96, 360, 118, 120 | — | 裁切；约束 MIN/MIN |
| `132:161` 屏幕截图 2026-09-05 164222 1 | 132:160 | RECTANGLE | -11, -14, 139, 134 | IMAGE 817d276b FILL | 约束 MIN/MIN |
| `131:136` Frame 28 | 130:88 | FRAME | 960, 360, 118, 120 | — | 裁切；约束 MIN/MIN |
| `132:163` 屏幕截图 2026-09-05 164150 1 | 131:136 | RECTANGLE | -5, -23, 123, 143 | IMAGE 7b56f88f FILL | 约束 MIN/MIN |
| `132:164` 習熟度　◆ ◆ ◆ ◇ ◇ | 130:88 | TEXT | 220, 155, 215, 119 | #793E19 | 约束 MIN/MIN；文字对齐/尺寸 CENTER/CENTER/NONE；0–13 Pixelify Sans SemiBold 16px，行高 30 PIXELS，字距 0 PERCENT，#793E19 |
| `132:165` 習熟度　◆ ◆ ◆ ◆ ◇ | 130:88 | TEXT | 652, 155, 215, 119 | #793E19 | 约束 MIN/MIN；文字对齐/尺寸 CENTER/CENTER/NONE；0–13 Pixelify Sans SemiBold 16px，行高 30 PIXELS，字距 0 PERCENT，#793E19 |
| `132:166` 習熟度　◆ ◆ ◆◆ ◆ | 130:88 | TEXT | 1084, 155, 215, 119 | #793E19 | 约束 MIN/MIN；文字对齐/尺寸 CENTER/CENTER/NONE；0–12 Pixelify Sans SemiBold 16px，行高 30 PIXELS，字距 0 PERCENT，#793E19 |
| `132:167` 習熟度　◆ ◆ ◆◇◇ | 130:88 | TEXT | 1084, 361, 215, 119 | #793E19 | 约束 MIN/MIN；文字对齐/尺寸 CENTER/CENTER/NONE；0–11 Pixelify Sans SemiBold 16px，行高 30 PIXELS，字距 0 PERCENT，#793E19 |
| `132:168` 習熟度　◆ ◆ ◆ ◆ ◇ | 130:88 | TEXT | 652, 361, 215, 119 | #793E19 | 约束 MIN/MIN；文字对齐/尺寸 CENTER/CENTER/NONE；0–13 Pixelify Sans SemiBold 16px，行高 30 PIXELS，字距 0 PERCENT，#793E19 |
| `132:169` 習熟度　◆ ◆ ◆ ◇ ◇ | 130:88 | TEXT | 220, 361, 215, 119 | #793E19 | 约束 MIN/MIN；文字对齐/尺寸 CENTER/CENTER/NONE；0–13 Pixelify Sans SemiBold 16px，行高 30 PIXELS，字距 0 PERCENT，#793E19 |
| `130:100` Frame 21 | 129:84 | FRAME | 0, 1241, 1395, 387 | — | 裁切；约束 MIN/MIN |
| `135:225` Frame 33 | 130:100 | FRAME | 267, 138, 117, 118 | — | 裁切；约束 MIN/MIN |
| `135:230` 屏幕截图 2026-09-05 173103 1 | 135:225 | RECTANGLE | 0, -6, 117, 130 | IMAGE 970df421 FILL | 约束 MIN/MIN |
| `135:226` Frame 34 | 130:100 | FRAME | 450, 138, 117, 118 | — | 裁切；约束 MIN/MIN |
| `135:231` 屏幕截图 2026-09-05 173109 1 | 135:226 | RECTANGLE | 0, -5, 117, 128 | IMAGE efaefa23 FILL | 约束 MIN/MIN |
| `135:227` Frame 35 | 130:100 | FRAME | 633, 138, 117, 118 | — | 裁切；约束 MIN/MIN |
| `135:232` 屏幕截图 2026-09-05 173117 1 | 135:227 | RECTANGLE | 4, -3, 110, 123 | IMAGE 04254c15 FILL | 约束 MIN/MIN |
| `135:228` Frame 36 | 130:100 | FRAME | 816, 138, 117, 118 | — | 裁切；约束 MIN/MIN |
| `135:233` 屏幕截图 2026-09-05 173122 1 | 135:228 | RECTANGLE | 3, -4, 111, 122 | IMAGE a1ec61ab FILL | 约束 MIN/MIN |
| `135:229` Frame 37 | 130:100 | FRAME | 999, 136, 117, 118 | — | 裁切；约束 MIN/MIN |
| `135:234` 屏幕截图 2026-09-05 173127 1 | 135:229 | RECTANGLE | 0, 0, 111, 121 | IMAGE 3167854d FILL | 约束 MIN/MIN |
| `130:98` Frame 20 | 129:84 | FRAME | 0, 0, 1395, 714 | — | 裁切；约束 MIN/MIN |
| `130:114` Frame 22 | 130:98 | FRAME | 125, 136, 345, 374 | — | 裁切；约束 MIN/MIN |
| `130:116` image 2 | 130:114 | RECTANGLE | -116, -365, 1254, 1254 | IMAGE 22f1ad77 CROP | 约束 MIN/MIN |
| `130:120` NAME　トウ セイ | 130:98 | TEXT | 636, 114, 466, 68 | #793E19 | 约束 MIN/MIN；文字对齐/尺寸 LEFT/CENTER/NONE；0–9 Noto Sans JP Bold 32px，行高 0 AUTO，字距 0 PERCENT，#793E19 |
| `130:121` 志望職種： プログラマー | 130:98 | TEXT | 636, 200, 466, 68 | #793E19 | 约束 MIN/MIN；文字对齐/尺寸 LEFT/CENTER/NONE；0–16 Noto Sans JP Bold 32px，行高 0 AUTO，字距 0 PERCENT，#793E19 |
| `130:122` 学校： 東京ビジネスアカデミ | 130:98 | TEXT | 636, 286, 466, 68 | #793E19 | 约束 MIN/MIN；文字对齐/尺寸 LEFT/CENTER/NONE；0–18 Noto Sans JP Bold 32px，行高 0 AUTO，字距 0 PERCENT，#793E19 |
| `130:123` 所属： ITビジネス 2年 | 130:98 | TEXT | 636, 372, 466, 68 | #793E19 | 约束 MIN/MIN；文字对齐/尺寸 LEFT/CENTER/NONE；0–19 Noto Sans JP Bold 32px，行高 0 AUTO，字距 0 PERCENT，#793E19 |
| `130:124` プログラミングの技術とデザイン経験を活かし、使いやすいサービスを形にできるエンジニアを目指しています。 | 130:98 | TEXT | 571, 479, 600, 173 | — | 约束 MIN/MIN；文字对齐/尺寸 LEFT/CENTER/NONE；0–48 Noto Sans JP Bold 32px，行高 0 AUTO，字距 0 PERCENT，#793E19；48–51 Noto Sans JP Bold 32px，行高 0 AUTO，字距 0 PERCENT，#793E19 |

## Frame 24 · `131:132`

顶层辅助节点，计入完整文件范围。

坐标为相对于直接父层的 `x, y, 宽, 高`，px。组内坐标遵循 Figma API。文本内容见文字盘点。

| 节点 | 父层 | 类型 | 坐标 | 填充 / 描边 | 样式和关系 |
| --- | --- | --- | --- | --- | --- |
| `131:132` Frame 24 | 0:1 | FRAME | 1926, 865, 28, 28 | — | 裁切；约束 MIN/MIN |

## footer · `43:22`

顶层辅助节点，计入完整文件范围。

坐标为相对于直接父层的 `x, y, 宽, 高`，px。组内坐标遵循 Figma API。文本内容见文字盘点。

| 节点 | 父层 | 类型 | 坐标 | 填充 / 描边 | 样式和关系 |
| --- | --- | --- | --- | --- | --- |
| `43:22` footer | 0:1 | INSTANCE | 1636, 1723, 1395, 74 | #D9D9D9 / 55% | VERTICAL，间距 0，内边距 15/20/15/20，对齐 CENTER/CENTER；主组件 46:19；约束 MIN/MIN |
| `I43:22;46:20` Portafina | 43:22 | TEXT | 587, -1, 221, 58 | #696969 | 约束 MIN/MIN；文字对齐/尺寸 CENTER/TOP/WIDTH_AND_HEIGHT；0–9 Noto Sans JP Bold 48px，行高 0 AUTO，字距 0 PERCENT，#696969 |
| `I43:22;46:21` ©2025 Tz | 43:22 | TEXT | 663.5, 57, 68, 18 | #000000 | 约束 MIN/MIN；文字对齐/尺寸 CENTER/TOP/WIDTH_AND_HEIGHT；0–8 Noto Sans JP Bold 15px，行高 0 AUTO，字距 0 PERCENT，#000000 |

## sup · `43:114`

技术支持。村镇头图叠加 Header。正文 `138:235` 是 1394 × 1311 的单张像素风合成图，含深色木屋、五张并排成员卡、致谢和书本；正文没有可编辑文字图层或独立头像。正文底端 y=1793 超出画板 38px。单独的顶层 Footer 覆盖画板底部。

坐标为相对于直接父层的 `x, y, 宽, 高`，px。组内坐标遵循 Figma API。文本内容见文字盘点。

| 节点 | 父层 | 类型 | 坐标 | 填充 / 描边 | 样式和关系 |
| --- | --- | --- | --- | --- | --- |
| `43:114` sup | 0:1 | FRAME | 4613, -68, 1395, 1755 | #FFFFFF | 裁切；约束 MIN/MIN |
| `43:120` Frame | 43:114 | FRAME | -2011, 2396, 1439, 849 | #D9D9D9 | 约束 MIN/MIN |
| `43:121` Rectangle 3 | 43:120 | RECTANGLE | 408, 246, 624, 358 | #7B2F2F | 约束 MIN/MIN |
| `130:105` Frame 13 | 43:114 | FRAME | 0, 0, 1397, 482.88 | — | VERTICAL，间距 10，内边距 0/1/0/1，对齐 MIN/MIN；约束 MIN/MIN |
| `130:106` image 1 | 130:105 | RECTANGLE | 1, 0, 1395, 482.88 | IMAGE 7c897dc9 FILL | 约束 MIN/MIN |
| `43:327` header | 43:114 | INSTANCE | 0, 0, 1395, 98 | #FFFFFF（关闭） | VERTICAL，间距 0，内边距 0/0/0/0，对齐 MIN/MIN；主组件 43:304；约束 MIN/MIN |
| `I43:327;43:295` header | 43:327 | INSTANCE | 0, 0, 1395, 98 | #FFFFFF / 60% | VERTICAL，间距 10，内边距 20/0/20/0，对齐 CENTER/CENTER；主组件 46:22；约束 MIN/MIN |
| `I43:327;43:295;46:23` header-inner | I43:327;43:295 | FRAME | 142.5, 20, 1110, 58 | — | HORIZONTAL，间距 485，内边距 0/0/0/0，对齐 SPACE_BETWEEN/CENTER；约束 MIN/MIN |
| `I43:327;43:295;46:24` Portafina | I43:327;43:295;46:23 | TEXT | 0, 0, 221, 58 | #323232 | 约束 MIN/MIN；文字对齐/尺寸 LEFT/TOP/WIDTH_AND_HEIGHT；0–9 Noto Sans JP Bold 48px，行高 0 AUTO，字距 0 PERCENT，#323232 |
| `I43:327;43:295;46:25` nav | I43:327;43:295;46:23 | FRAME | 754, 14, 356, 30 | — | HORIZONTAL，间距 28，内边距 0/0/0/0，对齐 MIN/MIN；约束 MIN/MIN |
| `I43:327;43:295;46:26` Text | I43:327;43:295;46:25 | TEXT | 0, 0, 0, 22 | #323232 | 约束 MIN/MIN；文字对齐/尺寸 LEFT/TOP/WIDTH_AND_HEIGHT；0–1 Noto Sans JP Bold 18px，行高 0 AUTO，字距 0 PERCENT，#323232 |
| `I43:327;43:295;46:27` キャラクター | I43:327;43:295;46:25 | TEXT | 28, 0, 96, 30 | #323232 | 约束 MIN/MIN；文字对齐/尺寸 LEFT/TOP/WIDTH_AND_HEIGHT；0–6 Pixelify Sans SemiBold 16px，行高 30 PIXELS，字距 0 PERCENT，#323232 |
| `I43:327;43:295;46:28` ストーリー | I43:327;43:295;46:25 | TEXT | 152, 0, 80, 30 | #323232 | 约束 MIN/MIN；文字对齐/尺寸 LEFT/TOP/WIDTH_AND_HEIGHT；0–5 Pixelify Sans SemiBold 16px，行高 30 PIXELS，字距 0 PERCENT，#323232 |
| `I43:327;43:295;43:17` 技術サポート | I43:327;43:295;46:25 | TEXT | 260, 0, 96, 30 | #323232 | 约束 MIN/MIN；文字对齐/尺寸 LEFT/TOP/WIDTH_AND_HEIGHT；0–6 Pixelify Sans SemiBold 16px，行高 30 PIXELS，字距 0 PERCENT，#323232 |
| `138:235` Frame 38 | 43:114 | FRAME | 3, 482, 1394, 1311 | IMAGE 0e059b04 CROP | 裁切；约束 MIN/MIN |

## rpg · `163:57`

RPG 项目详情。村镇头图和 Header 之后，五张近全宽图片依次铺满 y=483–4362：标题与团队、学习痛点、游戏循环、玩法原型标注、市场对比。视觉底色为深蓝/深紫，金色饰边与标题，循环图为亮蓝，原型为沙金。页末 y=4362 起是返回栏，图像按钮叠在独立 Frame 上，Footer 从 y=4428 起。`PRESS START`、计分/输入框、角色、对手、比较表和图标均在图片内。

坐标为相对于直接父层的 `x, y, 宽, 高`，px。组内坐标遵循 Figma API。文本内容见文字盘点。

| 节点 | 父层 | 类型 | 坐标 | 填充 / 描边 | 样式和关系 |
| --- | --- | --- | --- | --- | --- |
| `163:57` rpg | 0:1 | FRAME | 6438, -113, 1395, 4519 | #FFFFFF | 裁切；约束 MIN/MIN |
| `163:58` Frame | 163:57 | FRAME | -2011, 2396, 1439, 849 | #D9D9D9 | 约束 MIN/MIN |
| `163:59` Rectangle 3 | 163:58 | RECTANGLE | 408, 246, 624, 358 | #7B2F2F | 约束 MIN/MIN |
| `163:60` Frame 13 | 163:57 | FRAME | 0, 0, 1397, 483 | — | VERTICAL，间距 10，内边距 0/1/0/1，对齐 MIN/MIN；约束 MIN/MIN |
| `163:61` image 1 | 163:60 | RECTANGLE | 1, 0, 1395, 483 | IMAGE 7c897dc9 FILL | 约束 MIN/MIN |
| `163:62` header | 163:57 | INSTANCE | 0, 0, 1395, 98 | #FFFFFF（关闭） | VERTICAL，间距 0，内边距 0/0/0/0，对齐 MIN/MIN；主组件 43:304；约束 MIN/MIN |
| `I163:62;43:295` header | 163:62 | INSTANCE | 0, 0, 1395, 98 | #FFFFFF / 60% | VERTICAL，间距 10，内边距 20/0/20/0，对齐 CENTER/CENTER；主组件 46:22；约束 MIN/MIN |
| `I163:62;43:295;46:23` header-inner | I163:62;43:295 | FRAME | 142.5, 20, 1110, 58 | — | HORIZONTAL，间距 485，内边距 0/0/0/0，对齐 SPACE_BETWEEN/CENTER；约束 MIN/MIN |
| `I163:62;43:295;46:24` Portafina | I163:62;43:295;46:23 | TEXT | 0, 0, 221, 58 | #323232 | 约束 MIN/MIN；文字对齐/尺寸 LEFT/TOP/WIDTH_AND_HEIGHT；0–9 Noto Sans JP Bold 48px，行高 0 AUTO，字距 0 PERCENT，#323232 |
| `I163:62;43:295;46:25` nav | I163:62;43:295;46:23 | FRAME | 754, 14, 356, 30 | — | HORIZONTAL，间距 28，内边距 0/0/0/0，对齐 MIN/MIN；约束 MIN/MIN |
| `I163:62;43:295;46:26` Text | I163:62;43:295;46:25 | TEXT | 0, 0, 0, 22 | #323232 | 约束 MIN/MIN；文字对齐/尺寸 LEFT/TOP/WIDTH_AND_HEIGHT；0–1 Noto Sans JP Bold 18px，行高 0 AUTO，字距 0 PERCENT，#323232 |
| `I163:62;43:295;46:27` キャラクター | I163:62;43:295;46:25 | TEXT | 28, 0, 96, 30 | #323232 | 约束 MIN/MIN；文字对齐/尺寸 LEFT/TOP/WIDTH_AND_HEIGHT；0–6 Pixelify Sans SemiBold 16px，行高 30 PIXELS，字距 0 PERCENT，#323232 |
| `I163:62;43:295;46:28` ストーリー | I163:62;43:295;46:25 | TEXT | 152, 0, 80, 30 | #323232 | 约束 MIN/MIN；文字对齐/尺寸 LEFT/TOP/WIDTH_AND_HEIGHT；0–5 Pixelify Sans SemiBold 16px，行高 30 PIXELS，字距 0 PERCENT，#323232 |
| `I163:62;43:295;43:17` 技術サポート | I163:62;43:295;46:25 | TEXT | 260, 0, 96, 30 | #323232 | 约束 MIN/MIN；文字对齐/尺寸 LEFT/TOP/WIDTH_AND_HEIGHT；0–6 Pixelify Sans SemiBold 16px，行高 30 PIXELS，字距 0 PERCENT，#323232 |
| `163:124` スクリーンショット 2026-09-07 140148 1 | 163:57 | RECTANGLE | 1, 483, 1394, 775 | IMAGE 4f3a8fcf FILL | 约束 MIN/MIN |
| `163:125` 2 1 | 163:57 | RECTANGLE | 0, 1258, 1394, 777 | IMAGE db8da75c FILL | 约束 MIN/MIN |
| `163:126` 3 1 | 163:57 | RECTANGLE | 2, 2035, 1393, 773 | IMAGE c88260a3 FILL | 约束 MIN/MIN |
| `163:127` 4 1 | 163:57 | RECTANGLE | 4, 2808, 1391, 775 | IMAGE ab9f6cec FILL | 约束 MIN/MIN |
| `163:128` 5 1 | 163:57 | RECTANGLE | 0, 3583, 1395, 779 | IMAGE eda9ad00 FILL | 约束 MIN/MIN |
| `163:132` footer | 163:57 | INSTANCE | 0, 4428, 1395, 91 | #D9D9D9 / 50% | VERTICAL，间距 0，内边距 15/20/15/20，对齐 CENTER/CENTER；主组件 46:19；约束 MIN/MIN |
| `I163:132;46:20` Portafina | 163:132 | TEXT | 587, 7.5, 221, 58 | #696969 | 约束 MIN/MIN；文字对齐/尺寸 CENTER/TOP/WIDTH_AND_HEIGHT；0–9 Noto Sans JP Bold 48px，行高 0 AUTO，字距 0 PERCENT，#696969 |
| `I163:132;46:21` ©2025 Tz | 163:132 | TEXT | 663.5, 65.5, 68, 18 | #000000 | 约束 MIN/MIN；文字对齐/尺寸 CENTER/TOP/WIDTH_AND_HEIGHT；0–8 Noto Sans JP Bold 15px，行高 0 AUTO，字距 0 PERCENT，#000000 |
| `163:136` Frame 42 | 163:57 | FRAME | 497, 4362, 402, 66 | — | 裁切；约束 MIN/MIN |
| `163:137` 24bddcf7-2ba6-40d3-bb4b-22e5827fafac 1 | 163:57 | RECTANGLE | 601, 4363, 194, 65 | IMAGE 461a4054 FILL | 约束 MIN/MIN |

## footer · `43:122`

顶层辅助节点，计入完整文件范围。

坐标为相对于直接父层的 `x, y, 宽, 高`，px。组内坐标遵循 Figma API。文本内容见文字盘点。

| 节点 | 父层 | 类型 | 坐标 | 填充 / 描边 | 样式和关系 |
| --- | --- | --- | --- | --- | --- |
| `43:122` footer | 0:1 | INSTANCE | 4613, 1596, 1394, 91 | #D9D9D9 / 50% | VERTICAL，间距 0，内边距 15/20/15/20，对齐 CENTER/CENTER；主组件 46:19；约束 MIN/MIN |
| `I43:122;46:20` Portafina | 43:122 | TEXT | 586.5, 7.5, 221, 58 | #696969 | 约束 MIN/MIN；文字对齐/尺寸 CENTER/TOP/WIDTH_AND_HEIGHT；0–9 Noto Sans JP Bold 48px，行高 0 AUTO，字距 0 PERCENT，#696969 |
| `I43:122;46:21` ©2025 Tz | 43:122 | TEXT | 663, 65.5, 68, 18 | #000000 | 约束 MIN/MIN；文字对齐/尺寸 CENTER/TOP/WIDTH_AND_HEIGHT；0–8 Noto Sans JP Bold 15px，行高 0 AUTO，字距 0 PERCENT，#000000 |

## story · `43:74`

项目记录。村镇头图下的 `132:145` 是三张羊皮纸项目卡及底景的合成图，宽 1395、高 1881。01 英单词学习 × 节奏 RPG，左视频、右文字、蓝色详情；02 出勤管理，左文字、右截图、红色详情；03 作品集制作，左截图、右文字、绿色详情。项目标题、说明、标签为独立棕色 Figma 文字。编号、按钮铭文、装饰、第三项末尾两枚空标签和底部牌子均烘焙进背景。两层 Footer 在此画板内实际重叠。

坐标为相对于直接父层的 `x, y, 宽, 高`，px。组内坐标遵循 Figma API。文本内容见文字盘点。

| 节点 | 父层 | 类型 | 坐标 | 填充 / 描边 | 样式和关系 |
| --- | --- | --- | --- | --- | --- |
| `43:74` story | 0:1 | FRAME | 3079, -826, 1395, 2363 | #FFFFFF | 裁切；约束 MIN/MIN |
| `43:80` Frame | 43:74 | FRAME | -2011, 2396, 1439, 849 | #D9D9D9 | 约束 MIN/MIN |
| `43:81` Rectangle 3 | 43:80 | RECTANGLE | 408, 246, 624, 358 | #7B2F2F | 约束 MIN/MIN |
| `43:82` footer | 43:74 | INSTANCE | 2, 2236, 1395, 91 | #D9D9D9 / 50% | VERTICAL，间距 0，内边距 15/20/15/20，对齐 CENTER/CENTER；主组件 46:19；约束 MIN/MIN |
| `I43:82;46:20` Portafina | 43:82 | TEXT | 587, 7.5, 221, 58 | #696969 | 约束 MIN/MIN；文字对齐/尺寸 CENTER/TOP/WIDTH_AND_HEIGHT；0–9 Noto Sans JP Bold 48px，行高 0 AUTO，字距 0 PERCENT，#696969 |
| `I43:82;46:21` ©2025 Tz | 43:82 | TEXT | 663.5, 65.5, 68, 18 | #000000 | 约束 MIN/MIN；文字对齐/尺寸 CENTER/TOP/WIDTH_AND_HEIGHT；0–8 Noto Sans JP Bold 15px，行高 0 AUTO，字距 0 PERCENT，#000000 |
| `130:102` Frame 13 | 43:74 | FRAME | 0, 0, 1395, 482 | — | VERTICAL，间距 10，内边距 0/1/0/1，对齐 MIN/MIN；约束 MIN/MIN |
| `130:108` Frame 13 | 130:102 | FRAME | 1, 0, 1393, 482 | — | VERTICAL，间距 0，内边距 0/1/0/1，对齐 MIN/MIN；约束 MIN/MIN |
| `130:109` image 1 | 130:108 | RECTANGLE | 1, 0, 1391, 482 | IMAGE 7c897dc9 FILL | 约束 MIN/MIN |
| `132:145` Frame 29 | 43:74 | FRAME | 2, 482, 1395, 1881 | IMAGE fe02fe89 CROP | 裁切；约束 MIN/MIN |
| `134:170` Frame 30 | 132:145 | FRAME | 86, 70, 523, 387 | — | 裁切；约束 MIN/MIN |
| `134:172` image 5 | 134:170 | RECTANGLE | -92, 7, 719, 388 | VIDEO 284b2a7f FILL | 约束 MIN/MIN |
| `135:213` Group 3 | 132:145 | GROUP | 744, 1103, 576, 328 | — | — |
| `135:214` ポートフォリオ制作 | 135:213 | TEXT | 744, 1103, 532, 56 | #793E19 | 约束 MIN/MIN；文字对齐/尺寸 LEFT/CENTER/NONE；0–9 Noto Sans JP Bold 32px，行高 0 AUTO，字距 0 PERCENT，#793E19 |
| `135:215` デザインからコーディングまで行ったWebサイト | 135:213 | TEXT | 744, 1187, 335, 36 | #793E19 | 约束 MIN/MIN；文字对齐/尺寸 LEFT/CENTER/NONE；0–23 Noto Sans JP Bold 15px，行高 0 AUTO，字距 0 PERCENT，#793E19 |
| `135:216` デザインからコーディングまで一貫して制作したポートフォリオサイトです。  FigmaでUIをデザインをWeb上に実装しました。 | 135:213 | TEXT | 745, 1253, 575, 110 | #793E19 | 约束 MIN/MIN；文字对齐/尺寸 LEFT/CENTER/NONE；0–63 Noto Sans JP Bold 15px，行高 0 AUTO，字距 0 PERCENT，#793E19 |
| `135:217` Figma | 135:213 | TEXT | 757, 1397, 117, 34 | #793E19 | 约束 MIN/MIN；文字对齐/尺寸 LEFT/CENTER/NONE；0–5 Noto Sans JP Bold 15px，行高 0 AUTO，字距 0 PERCENT，#793E19 |
| `135:218` UI/UX | 135:213 | TEXT | 901, 1397, 117, 34 | #793E19 | 约束 MIN/MIN；文字对齐/尺寸 LEFT/CENTER/NONE；0–5 Noto Sans JP Bold 15px，行高 0 AUTO，字距 0 PERCENT，#793E19 |
| `135:174` Frame 31 | 132:145 | FRAME | 777, 604, 542, 384 | — | 裁切；约束 MIN/MIN |
| `135:175` 02d68a24-da50-4a4b-9323-fc4276cabe18 1 | 135:174 | RECTANGLE | -58, -36, 600, 456 | IMAGE 0684e803 FILL | 约束 MIN/MIN |
| `135:203` Group 1 | 132:145 | GROUP | 69, 587, 651, 328 | — | — |
| `135:179` クラス出欠管理システム | 135:203 | TEXT | 188, 587, 532, 56 | #793E19 | 约束 MIN/MIN；文字对齐/尺寸 LEFT/CENTER/NONE；0–11 Noto Sans JP Bold 32px，行高 0 AUTO，字距 0 PERCENT，#793E19 |
| `135:181` 学生の出欠情報を一元管理するWebシステム | 135:203 | TEXT | 188, 668, 335, 36 | #793E19 | 约束 MIN/MIN；文字对齐/尺寸 LEFT/CENTER/NONE；0–21 Noto Sans JP Bold 15px，行高 0 AUTO，字距 0 PERCENT，#793E19 |
| `135:183` 学生の出席・欠席・遅刻・早退を登録・管理できるシステムです。  出席率の自動集計や学生情報の管理など、学校業務の効率化を意識して設計しました。 | 135:203 | TEXT | 69, 735, 651, 110 | #793E19 | 约束 MIN/MIN；文字对齐/尺寸 LEFT/CENTER/NONE；0–71 Noto Sans JP Bold 15px，行高 0 AUTO，字距 0 PERCENT，#793E19 |
| `135:184` Java | 135:203 | TEXT | 82, 881, 117, 34 | #793E19 | 约束 MIN/MIN；文字对齐/尺寸 LEFT/CENTER/NONE；0–4 Noto Sans JP Bold 15px，行高 0 AUTO，字距 0 PERCENT，#793E19 |
| `135:185` SQL | 135:203 | TEXT | 244, 881, 117, 34 | #793E19 | 约束 MIN/MIN；文字对齐/尺寸 LEFT/CENTER/NONE；0–3 Noto Sans JP Bold 15px，行高 0 AUTO，字距 0 PERCENT，#793E19 |
| `135:186` HTML/CSS | 135:203 | TEXT | 406, 881, 117, 34 | #793E19 | 约束 MIN/MIN；文字对齐/尺寸 LEFT/CENTER/NONE；0–8 Noto Sans JP Bold 15px，行高 0 AUTO，字距 0 PERCENT，#793E19 |
| `135:187` JavaScript | 135:203 | TEXT | 568, 881, 117, 34 | #793E19 | 约束 MIN/MIN；文字对齐/尺寸 LEFT/CENTER/NONE；0–10 Noto Sans JP Bold 15px，行高 0 AUTO，字距 0 PERCENT，#793E19 |
| `135:177` Frame 32 | 132:145 | FRAME | 202, 1131, 478, 368 | — | 裁切；约束 MIN/MIN |
| `135:178` 屏幕截图 2026-09-05 174932 1 | 135:177 | RECTANGLE | -163, -57, 804, 468 | IMAGE 3f9a64e3 FILL | 约束 MIN/MIN |
| `135:204` Group 2 | 132:145 | GROUP | 668, 68, 651, 328 | — | — |
| `135:205` 英単語学習 × リズムRPG | 135:204 | TEXT | 787, 68, 532, 56 | #793E19 | 约束 MIN/MIN；文字对齐/尺寸 LEFT/CENTER/NONE；0–14 Noto Sans JP Bold 32px，行高 0 AUTO，字距 0 PERCENT，#793E19 |
| `135:206` ゲーム感覚で楽しく学べる英単語学習システム | 135:204 | TEXT | 787, 149, 335, 36 | #793E19 | 约束 MIN/MIN；文字对齐/尺寸 LEFT/CENTER/NONE；0–21 Noto Sans JP Bold 15px，行高 0 AUTO，字距 0 PERCENT，#793E19 |
| `135:207` 音楽のリズムに合わせて英単語を入力し、モンスターと戦う学習ゲームです。  英語学習に「リズム」と「RPG」の要素を組み合わせ、楽しみながら継続できる学習体験を目指しました。 | 135:204 | TEXT | 668, 216, 651, 110 | #793E19 | 约束 MIN/MIN；文字对齐/尺寸 LEFT/CENTER/NONE；0–86 Noto Sans JP Bold 15px，行高 0 AUTO，字距 0 PERCENT，#793E19 |
| `135:208` Unity | 135:204 | TEXT | 681, 362, 117, 34 | #793E19 | 约束 MIN/MIN；文字对齐/尺寸 LEFT/CENTER/NONE；0–5 Noto Sans JP Bold 15px，行高 0 AUTO，字距 0 PERCENT，#793E19 |
| `135:209` C# | 135:204 | TEXT | 843, 362, 117, 34 | #793E19 | 约束 MIN/MIN；文字对齐/尺寸 LEFT/CENTER/NONE；0–2 Noto Sans JP Bold 15px，行高 0 AUTO，字距 0 PERCENT，#793E19 |
| `135:210` MySQL | 135:204 | TEXT | 1005, 362, 117, 34 | #793E19 | 约束 MIN/MIN；文字对齐/尺寸 LEFT/CENTER/NONE；0–5 Noto Sans JP Bold 15px，行高 0 AUTO，字距 0 PERCENT，#793E19 |
| `135:211` UI/UX | 135:204 | TEXT | 1167, 362, 117, 34 | #793E19 | 约束 MIN/MIN；文字对齐/尺寸 LEFT/CENTER/NONE；0–5 Noto Sans JP Bold 15px，行高 0 AUTO，字距 0 PERCENT，#793E19 |
| `163:52` Frame 39 | 132:145 | FRAME | 1038, 428, 287, 61 | — | 裁切；约束 MIN/MIN |
| `163:54` Frame 40 | 132:145 | FRAME | 69, 958, 287, 59 | — | 裁切；约束 MIN/MIN |
| `163:56` Frame 41 | 132:145 | FRAME | 1041, 1462, 278, 61 | — | 裁切；约束 MIN/MIN |
| `76:264` header | 43:74 | INSTANCE | 1, 0, 1395, 98 | #FFFFFF（关闭） | VERTICAL，间距 0，内边距 0/0/0/0，对齐 MIN/MIN；主组件 43:304；约束 MIN/MIN |
| `I76:264;43:295` header | 76:264 | INSTANCE | 0, 0, 1395, 98 | #FFFFFF / 60% | VERTICAL，间距 10，内边距 20/0/20/0，对齐 CENTER/CENTER；主组件 46:22；约束 MIN/MIN |
| `I76:264;43:295;46:23` header-inner | I76:264;43:295 | FRAME | 142.5, 20, 1110, 58 | — | HORIZONTAL，间距 485，内边距 0/0/0/0，对齐 SPACE_BETWEEN/CENTER；约束 MIN/MIN |
| `I76:264;43:295;46:24` Portafina | I76:264;43:295;46:23 | TEXT | 0, 0, 221, 58 | #323232 | 约束 MIN/MIN；文字对齐/尺寸 LEFT/TOP/WIDTH_AND_HEIGHT；0–9 Noto Sans JP Bold 48px，行高 0 AUTO，字距 0 PERCENT，#323232 |
| `I76:264;43:295;46:25` nav | I76:264;43:295;46:23 | FRAME | 754, 14, 356, 30 | — | HORIZONTAL，间距 28，内边距 0/0/0/0，对齐 MIN/MIN；约束 MIN/MIN |
| `I76:264;43:295;46:26` Text | I76:264;43:295;46:25 | TEXT | 0, 0, 0, 22 | #323232 | 约束 MIN/MIN；文字对齐/尺寸 LEFT/TOP/WIDTH_AND_HEIGHT；0–1 Noto Sans JP Bold 18px，行高 0 AUTO，字距 0 PERCENT，#323232 |
| `I76:264;43:295;46:27` キャラクター | I76:264;43:295;46:25 | TEXT | 28, 0, 96, 30 | #323232 | 约束 MIN/MIN；文字对齐/尺寸 LEFT/TOP/WIDTH_AND_HEIGHT；0–6 Pixelify Sans SemiBold 16px，行高 30 PIXELS，字距 0 PERCENT，#323232 |
| `I76:264;43:295;46:28` ストーリー | I76:264;43:295;46:25 | TEXT | 152, 0, 80, 30 | #323232 | 约束 MIN/MIN；文字对齐/尺寸 LEFT/TOP/WIDTH_AND_HEIGHT；0–5 Pixelify Sans SemiBold 16px，行高 30 PIXELS，字距 0 PERCENT，#323232 |
| `I76:264;43:295;43:17` 技術サポート | I76:264;43:295;46:25 | TEXT | 260, 0, 96, 30 | #323232 | 约束 MIN/MIN；文字对齐/尺寸 LEFT/TOP/WIDTH_AND_HEIGHT；0–6 Pixelify Sans SemiBold 16px，行高 30 PIXELS，字距 0 PERCENT，#323232 |
| `132:146` footer | 43:74 | INSTANCE | 2, 2272, 1393, 91 | #D9D9D9 / 50% | VERTICAL，间距 0，内边距 15/20/15/20，对齐 CENTER/CENTER；主组件 46:19；约束 MIN/MIN |
| `I132:146;46:20` Portafina | 132:146 | TEXT | 586, 7.5, 221, 58 | #696969 | 约束 MIN/MIN；文字对齐/尺寸 CENTER/TOP/WIDTH_AND_HEIGHT；0–9 Noto Sans JP Bold 48px，行高 0 AUTO，字距 0 PERCENT，#696969 |
| `I132:146;46:21` ©2025 Tz | 132:146 | TEXT | 662.5, 65.5, 68, 18 | #000000 | 约束 MIN/MIN；文字对齐/尺寸 CENTER/TOP/WIDTH_AND_HEIGHT；0–8 Noto Sans JP Bold 15px，行高 0 AUTO，字距 0 PERCENT，#000000 |

## component · `46:16`

组件展示。顶端是 Header 包装组件 `43:304`。下方左侧是圆角 `bottom` 组件 `46:17` 及四项纵向导航示例 `76:183`。右侧是四组横向按钮，每组有 240 × 29 的默认态和悬停态。底部是 1395 × 91 的 Footer 主组件 `46:19`。Header 底层主组件 `46:22` 可通过实例引用读取，直接查询时没有父节点；源中的 `作品の記録` 文本未出现在包装 Header 的实例子树。

坐标为相对于直接父层的 `x, y, 宽, 高`，px。组内坐标遵循 Figma API。文本内容见文字盘点。

| 节点 | 父层 | 类型 | 坐标 | 填充 / 描边 | 样式和关系 |
| --- | --- | --- | --- | --- | --- |
| `46:16` component | 0:1 | FRAME | -1956, 0, 1395, 895 | #FFFFFF | 裁切；约束 MIN/MIN |
| `46:17` Frame 6 | 46:16 | COMPONENT | 190, 315, 193, 60 | #696969 | 圆角 30；HORIZONTAL，间距 10，内边距 15/60/15/60，对齐 CENTER/CENTER；约束 MIN/MIN |
| `46:18` bottom | 46:17 | TEXT | 60, 15, 73, 30 | #FFFFFF | 约束 MIN/MIN；文字对齐/尺寸 CENTER/TOP/WIDTH_AND_HEIGHT；0–6 Noto Sans JP Bold 20px，行高 30 PIXELS，字距 0 PERCENT，#FFFFFF |
| `46:19` footer | 46:16 | COMPONENT | 1, 804, 1395, 91 | #D9D9D9 / 50% | VERTICAL，间距 0，内边距 15/20/15/20，对齐 CENTER/CENTER；约束 MIN/MIN |
| `46:20` Portafina | 46:19 | TEXT | 587, 7.5, 221, 58 | #696969 | 约束 MIN/MIN；文字对齐/尺寸 CENTER/TOP/WIDTH_AND_HEIGHT；0–9 Noto Sans JP Bold 48px，行高 0 AUTO，字距 0 PERCENT，#696969 |
| `46:21` ©2025 Tz | 46:19 | TEXT | 663.5, 65.5, 68, 18 | #000000 | 约束 MIN/MIN；文字对齐/尺寸 CENTER/TOP/WIDTH_AND_HEIGHT；0–8 Noto Sans JP Bold 15px，行高 0 AUTO，字距 0 PERCENT，#000000 |
| `43:304` header | 46:16 | COMPONENT | 0, 0, 1395, 98 | #FFFFFF（关闭） | VERTICAL，间距 0，内边距 0/0/0/0，对齐 MIN/MIN；约束 MIN/MIN |
| `43:295` header | 43:304 | INSTANCE | 0, 0, 1395, 98 | #FFFFFF / 60% | VERTICAL，间距 10，内边距 20/0/20/0，对齐 CENTER/CENTER；主组件 46:22；约束 MIN/MIN |
| `I43:295;46:23` header-inner | 43:295 | FRAME | 142.5, 20, 1110, 58 | — | HORIZONTAL，间距 485，内边距 0/0/0/0，对齐 SPACE_BETWEEN/CENTER；约束 MIN/MIN |
| `I43:295;46:24` Portafina | I43:295;46:23 | TEXT | 0, 0, 221, 58 | #323232 | 约束 MIN/MIN；文字对齐/尺寸 LEFT/TOP/WIDTH_AND_HEIGHT；0–9 Noto Sans JP Bold 48px，行高 0 AUTO，字距 0 PERCENT，#323232 |
| `I43:295;46:25` nav | I43:295;46:23 | FRAME | 754, 14, 356, 30 | — | HORIZONTAL，间距 28，内边距 0/0/0/0，对齐 MIN/MIN；约束 MIN/MIN |
| `I43:295;46:26` Text | I43:295;46:25 | TEXT | 0, 0, 0, 22 | #323232 | 约束 MIN/MIN；文字对齐/尺寸 LEFT/TOP/WIDTH_AND_HEIGHT；0–1 Noto Sans JP Bold 18px，行高 0 AUTO，字距 0 PERCENT，#323232 |
| `I43:295;46:27` キャラクター | I43:295;46:25 | TEXT | 28, 0, 96, 30 | #323232 | 约束 MIN/MIN；文字对齐/尺寸 LEFT/TOP/WIDTH_AND_HEIGHT；0–6 Pixelify Sans SemiBold 16px，行高 30 PIXELS，字距 0 PERCENT，#323232 |
| `I43:295;46:28` ストーリー | I43:295;46:25 | TEXT | 152, 0, 80, 30 | #323232 | 约束 MIN/MIN；文字对齐/尺寸 LEFT/TOP/WIDTH_AND_HEIGHT；0–5 Pixelify Sans SemiBold 16px，行高 30 PIXELS，字距 0 PERCENT，#323232 |
| `I43:295;43:17` 技術サポート | I43:295;46:25 | TEXT | 260, 0, 96, 30 | #323232 | 约束 MIN/MIN；文字对齐/尺寸 LEFT/TOP/WIDTH_AND_HEIGHT；0–6 Pixelify Sans SemiBold 16px，行高 30 PIXELS，字距 0 PERCENT，#323232 |
| `76:183` Frame 12 | 46:16 | FRAME | 158, 463, 240, 167 | #000000 / 描边 #C9C9C9 | VERTICAL，间距 17，内边距 0/0/0/0，对齐 MIN/MIN；约束 MIN/MIN |
| `76:219` Frame 14 | 76:183 | INSTANCE | 0, 0, 240, 29 | #000000 | HORIZONTAL，间距 10，内边距 0/0/0/0，对齐 CENTER/CENTER；主组件 76:208；约束 MIN/MIN |
| `I76:219;76:199` キャラクター / CHARACTER | 76:219 | TEXT | 0, 0, 240, 29 | #FFFFFF | 约束 MIN/MIN；文字对齐/尺寸 CENTER/TOP/NONE；0–18 Pixelify Sans SemiBold 16px，行高 30 PIXELS，字距 0 PERCENT，#FFFFFF |
| `76:222` Frame 15 | 76:183 | INSTANCE | 0, 46, 240, 29 | #000000 | HORIZONTAL，间距 10，内边距 0/0/0/0，对齐 CENTER/CENTER；主组件 76:214；约束 MIN/MIN |
| `I76:222;76:201` ストーリー / STORY | 76:222 | TEXT | 0, 0, 240, 29 | #FFFFFF | 约束 MIN/MIN；文字对齐/尺寸 CENTER/TOP/NONE；0–13 Pixelify Sans SemiBold 16px，行高 30 PIXELS，字距 0 PERCENT，#FFFFFF |
| `76:245` Frame 16 | 76:183 | INSTANCE | 0, 92, 240, 29 | #000000 | HORIZONTAL，间距 10，内边距 0/0/0/0，对齐 CENTER/CENTER；主组件 76:236；约束 MIN/MIN |
| `I76:245;76:205` 作品の記録 / MEMORIES | 76:245 | TEXT | 0, 0, 240, 29 | #FFFFFF | 约束 MIN/MIN；文字对齐/尺寸 CENTER/TOP/NONE；0–16 Pixelify Sans SemiBold 16px，行高 30 PIXELS，字距 0 PERCENT，#FFFFFF |
| `76:248` Frame 17 | 76:183 | INSTANCE | 0, 138, 240, 29 | #000000 | HORIZONTAL，间距 10，内边距 0/0/0/0，对齐 CENTER/CENTER；主组件 76:240；约束 MIN/MIN |
| `I76:248;76:207` 技術サポート / SUPPORT | 76:248 | TEXT | 0, 0, 240, 29 | #FFFFFF | 约束 MIN/MIN；文字对齐/尺寸 CENTER/TOP/NONE；0–16 Pixelify Sans SemiBold 16px，行高 30 PIXELS，字距 0 PERCENT，#FFFFFF |
| `76:209` Frame 14 | 46:16 | COMPONENT_SET | 450, 345, 280, 118 | 描边 #9747FF | 裁切；圆角 5；约束 MIN/MIN |
| `76:208` プロパティ1=デフォルト | 76:209 | COMPONENT | 20, 20, 240, 29 | #000000 | HORIZONTAL，间距 10，内边距 0/0/0/0，对齐 CENTER/CENTER；约束 MIN/MIN |
| `76:199` キャラクター / CHARACTER | 76:208 | TEXT | 0, 0, 240, 29 | #FFFFFF | 约束 MIN/MIN；文字对齐/尺寸 CENTER/TOP/NONE；0–18 Pixelify Sans SemiBold 16px，行高 30 PIXELS，字距 0 PERCENT，#FFFFFF |
| `76:210` プロパティ1=バリアント2 | 76:209 | COMPONENT | 20, 69, 240, 29 | #616161 | HORIZONTAL，间距 10，内边距 0/0/0/0，对齐 CENTER/CENTER；约束 MIN/MIN |
| `76:211` キャラクター / CHARACTER | 76:210 | TEXT | 0, 0, 240, 29 | #FFFFFF | 约束 MIN/MIN；文字对齐/尺寸 CENTER/TOP/NONE；0–18 Pixelify Sans SemiBold 16px，行高 30 PIXELS，字距 0 PERCENT，#FFFFFF |
| `76:215` Frame 15 | 46:16 | COMPONENT_SET | 730, 345, 280, 118 | 描边 #9747FF | 裁切；圆角 5；约束 MIN/MIN |
| `76:214` プロパティ1=デフォルト | 76:215 | COMPONENT | 20, 20, 240, 29 | #000000 | HORIZONTAL，间距 10，内边距 0/0/0/0，对齐 CENTER/CENTER；约束 MIN/MIN |
| `76:201` ストーリー / STORY | 76:214 | TEXT | 0, 0, 240, 29 | #FFFFFF | 约束 MIN/MIN；文字对齐/尺寸 CENTER/TOP/NONE；0–13 Pixelify Sans SemiBold 16px，行高 30 PIXELS，字距 0 PERCENT，#FFFFFF |
| `76:216` プロパティ1=バリアント2 | 76:215 | COMPONENT | 20, 69, 240, 29 | #616161 | HORIZONTAL，间距 10，内边距 0/0/0/0，对齐 CENTER/CENTER；约束 MIN/MIN |
| `76:217` ストーリー / STORY | 76:216 | TEXT | 0, 0, 240, 29 | #FFFFFF | 约束 MIN/MIN；文字对齐/尺寸 CENTER/TOP/NONE；0–13 Pixelify Sans SemiBold 16px，行高 30 PIXELS，字距 0 PERCENT，#FFFFFF |
| `76:237` Frame 16 | 46:16 | COMPONENT_SET | 450, 496, 280, 118 | 描边 #9747FF | 裁切；圆角 5；约束 MIN/MIN |
| `76:236` プロパティ1=デフォルト | 76:237 | COMPONENT | 20, 20, 240, 29 | #000000 | HORIZONTAL，间距 10，内边距 0/0/0/0，对齐 CENTER/CENTER；约束 MIN/MIN |
| `76:205` 作品の記録 / MEMORIES | 76:236 | TEXT | 0, 0, 240, 29 | #FFFFFF | 约束 MIN/MIN；文字对齐/尺寸 CENTER/TOP/NONE；0–16 Pixelify Sans SemiBold 16px，行高 30 PIXELS，字距 0 PERCENT，#FFFFFF |
| `76:238` プロパティ1=バリアント2 | 76:237 | COMPONENT | 20, 69, 240, 29 | #616161 | HORIZONTAL，间距 10，内边距 0/0/0/0，对齐 CENTER/CENTER；约束 MIN/MIN |
| `76:239` 作品の記録 / MEMORIES | 76:238 | TEXT | 0, 0, 240, 29 | #FFFFFF | 约束 MIN/MIN；文字对齐/尺寸 CENTER/TOP/NONE；0–16 Pixelify Sans SemiBold 16px，行高 30 PIXELS，字距 0 PERCENT，#FFFFFF |
| `76:241` Frame 17 | 46:16 | COMPONENT_SET | 730, 496, 280, 118 | 描边 #9747FF | 裁切；圆角 5；约束 MIN/MIN |
| `76:240` プロパティ1=デフォルト | 76:241 | COMPONENT | 20, 20, 240, 29 | #000000 | HORIZONTAL，间距 10，内边距 0/0/0/0，对齐 CENTER/CENTER；约束 MIN/MIN |
| `76:207` 技術サポート / SUPPORT | 76:240 | TEXT | 0, 0, 240, 29 | #FFFFFF | 约束 MIN/MIN；文字对齐/尺寸 CENTER/TOP/NONE；0–16 Pixelify Sans SemiBold 16px，行高 30 PIXELS，字距 0 PERCENT，#FFFFFF |
| `76:242` プロパティ1=バリアント2 | 76:241 | COMPONENT | 20, 69, 240, 29 | #616161 | HORIZONTAL，间距 10，内边距 0/0/0/0，对齐 CENTER/CENTER；约束 MIN/MIN |
| `76:243` 技術サポート / SUPPORT | 76:242 | TEXT | 0, 0, 240, 29 | #FFFFFF | 约束 MIN/MIN；文字对齐/尺寸 CENTER/TOP/NONE；0–16 Pixelify Sans SemiBold 16px，行高 30 PIXELS，字距 0 PERCENT，#FFFFFF |

## header · `46:22`

由 Header 实例解析到的主组件。

坐标为相对于直接父层的 `x, y, 宽, 高`，px。组内坐标遵循 Figma API。文本内容见文字盘点。

| 节点 | 父层 | 类型 | 坐标 | 填充 / 描边 | 样式和关系 |
| --- | --- | --- | --- | --- | --- |
| `46:22` header | 无 | COMPONENT | 1654, 0, 1439, 98 | #696969 | VERTICAL，间距 10，内边距 20/0/20/0，对齐 CENTER/CENTER；约束 MIN/MIN |
| `46:23` header-inner | 46:22 | FRAME | 164.5, 20, 1110, 58 | — | HORIZONTAL，间距 485，内边距 0/0/0/0，对齐 SPACE_BETWEEN/CENTER；约束 MIN/MIN |
| `46:24` Portafina | 46:23 | TEXT | 0, 0, 221, 58 | #FFFFFF | 约束 MIN/MIN；文字对齐/尺寸 LEFT/TOP/WIDTH_AND_HEIGHT；0–9 Noto Sans JP Bold 48px，行高 0 AUTO，字距 0 PERCENT，#FFFFFF |
| `46:25` nav | 46:23 | FRAME | 646, 14, 464, 30 | — | HORIZONTAL，间距 28，内边距 0/0/0/0，对齐 MIN/MIN；约束 MIN/MIN |
| `46:26` Text | 46:25 | TEXT | 0, 0, 0, 22 | #FFFFFF | 约束 MIN/MIN；文字对齐/尺寸 LEFT/TOP/WIDTH_AND_HEIGHT；0–1 Noto Sans JP Bold 18px，行高 0 AUTO，字距 0 PERCENT，#FFFFFF |
| `46:27` キャラクター | 46:25 | TEXT | 28, 0, 96, 30 | #FFFFFF | 约束 MIN/MIN；文字对齐/尺寸 LEFT/TOP/WIDTH_AND_HEIGHT；0–6 Pixelify Sans SemiBold 16px，行高 30 PIXELS，字距 0 PERCENT，#FFFFFF |
| `46:28` ストーリー | 46:25 | TEXT | 152, 0, 80, 30 | #FFFFFF | 约束 MIN/MIN；文字对齐/尺寸 LEFT/TOP/WIDTH_AND_HEIGHT；0–5 Pixelify Sans SemiBold 16px，行高 30 PIXELS，字距 0 PERCENT，#FFFFFF |
| `46:29` 作品の記録 | 46:25 | TEXT | 260, 0, 80, 30 | #FFFFFF | 约束 MIN/MIN；文字对齐/尺寸 LEFT/TOP/WIDTH_AND_HEIGHT；0–5 Pixelify Sans SemiBold 16px，行高 30 PIXELS，字距 0 PERCENT，#FFFFFF |
| `43:17` 技術サポート | 46:25 | TEXT | 368, 0, 96, 30 | #FFFFFF | 约束 MIN/MIN；文字对齐/尺寸 LEFT/TOP/WIDTH_AND_HEIGHT；0–6 Pixelify Sans SemiBold 16px，行高 30 PIXELS，字距 0 PERCENT，#FFFFFF |
