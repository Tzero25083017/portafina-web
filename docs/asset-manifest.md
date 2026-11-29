# Portafina · Figma 素材备份清单

目录为 [`public/assets/figma/`](../public/assets/figma/)。来源为 [Portafina 原始 Figma 文件](https://www.figma.com/design/aEi59hQ3BcWCM9ZCdghN9W/?node-id=0-1)。此前的 [素材盘点](assets-inventory.md) 记录了图层裁切和填充方式。

使用 Figma MCP 的 `download_assets.rawImages` 获取内嵌 PNG 原始字节。24 张全部成功，失败 0 张。逐个重新打开了本地文件并校验 PNG 格式、原始尺寸、字节数及 SHA-1。所有 SHA-1 均与 Figma 图片哈希一致。18 张原始 PNG 自带 Alpha 通道，已原样保留。共用村镇横幅的 4 处引用对应同一份文件。

## 已备份的静态图片

| 文件名 | 来源画板 / 节点 | 原始尺寸（px） | 用途 | 导出状态 | Figma 图片哈希 / 本地 SHA-1 |
| --- | --- | --- | --- | --- | --- |
| [`shared-town-banner.png`](../public/assets/figma/shared-town-banner.png) | top2 / `128:73`；sup / `130:106`；rpg / `163:61`；story / `130:109` | 2132 × 738 | 共用村镇横幅 | 已导出并通过解码 | `7c897dc98684302888dda05cba1ee925bb3638d2` |
| [`top2-profile-background.png`](../public/assets/figma/top2-profile-background.png) | top2 / `129:84` | 921 × 1707 | 角色资料、技能、工具及 WORKS 的合成底图 | 已导出并通过解码，含 Alpha | `1fa297ac9f62a8774c982f3c80f449efd70ad371` |
| [`skill-java.png`](../public/assets/figma/skill-java.png) | top2 / `131:138` | 208 × 232 | JAVA | 已导出并通过解码，含 Alpha | `12a85cec713f13ec6d6457a172feb4914a3eea86` |
| [`skill-python.png`](../public/assets/figma/skill-python.png) | top2 / `131:143` | 202 × 244 | PYTHON | 已导出并通过解码，含 Alpha | `232aa99d40b534849f0e16e43096f76ff35bb446` |
| [`skill-web-design.png`](../public/assets/figma/skill-web-design.png) | top2 / `131:144` | 246 × 248 | WEB DESIGN | 已导出并通过解码，含 Alpha | `5866e9c5c5986ffdb0ee5d078a31951eee7d94b1` |
| [`skill-sql.png`](../public/assets/figma/skill-sql.png) | top2 / `132:162` | 448 × 474 | SQL | 已导出并通过解码，含 Alpha | `f2a0a73d036ea16d5759c80266d51aed16c06710` |
| [`skill-php.png`](../public/assets/figma/skill-php.png) | top2 / `132:161` | 480 × 462 | PHP | 已导出并通过解码，含 Alpha | `817d276b5094bd1c59e1f6aec39e6e507edac6fe` |
| [`skill-javascript.png`](../public/assets/figma/skill-javascript.png) | top2 / `132:163` | 206 × 240 | JAVASCRIPT | 已导出并通过解码，含 Alpha | `7b56f88f13ee394e9dfac6a43cf64bfccaf27f36` |
| [`tool-microsoft-office.png`](../public/assets/figma/tool-microsoft-office.png) | top2 / `135:230` | 300 × 332 | Microsoft Office | 已导出并通过解码，含 Alpha | `970df421a011824203907b0780ffa2364834c1e5` |
| [`tool-figma.png`](../public/assets/figma/tool-figma.png) | top2 / `135:231` | 306 × 334 | Figma | 已导出并通过解码，含 Alpha | `efaefa23e017f90a1d9e85b02b2d738896dcae72` |
| [`tool-photoshop.png`](../public/assets/figma/tool-photoshop.png) | top2 / `135:232` | 296 × 330 | Photoshop | 已导出并通过解码，含 Alpha | `04254c158aba276744971b164f65cca309cd39fc` |
| [`tool-premiere-pro.png`](../public/assets/figma/tool-premiere-pro.png) | top2 / `135:233` | 302 × 332 | Premiere Pro | 已导出并通过解码，含 Alpha | `a1ec61abff40cfb4ca99e00562674cb47d7cf763` |
| [`tool-unity.png`](../public/assets/figma/tool-unity.png) | top2 / `135:234` | 304 × 334 | Unity | 已导出并通过解码，含 Alpha | `3167854d1e4debdaded940abe5adc157de988263` |
| [`top2-character-portrait.png`](../public/assets/figma/top2-character-portrait.png) | top2 / `130:116` | 1254 × 1254 | 角色头像 | 已导出并通过解码 | `22f1ad77bf4e5c912b029b6d9338cbd0c47c93d9` |
| [`sup-support-members.png`](../public/assets/figma/sup-support-members.png) | sup / `138:235` | 1312 × 1199 | 支持者主视觉、五张成员卡、致谢及书脊 | 已导出并通过解码 | `0e059b04542769de9e00fe349a01a6f516c9cfd8` |
| [`rpg-01-title-and-team.png`](../public/assets/figma/rpg-01-title-and-team.png) | rpg / `163:124` | 1036 × 576 | 标题与团队 | 已导出并通过解码，含 Alpha | `4f3a8fcf543a324201e15a94c3ba0c6dde12ff04` |
| [`rpg-02-learning-challenges.png`](../public/assets/figma/rpg-02-learning-challenges.png) | rpg / `163:125` | 1032 × 575 | 学习痛点 | 已导出并通过解码，含 Alpha | `db8da75c4d3f6695fdca5dc5d1840925dd590f68` |
| [`rpg-03-game-loop.png`](../public/assets/figma/rpg-03-game-loop.png) | rpg / `163:126` | 1031 × 572 | 游戏循环 | 已导出并通过解码，含 Alpha | `c88260a3f8d94b839d9c578d91f6dc5109e506e3` |
| [`rpg-04-prototype.png`](../public/assets/figma/rpg-04-prototype.png) | rpg / `163:127` | 1030 × 574 | 原型画面 | 已导出并通过解码，含 Alpha | `ab9f6cec1835e3729389cfd34f7926ed43479b24` |
| [`rpg-05-market-comparison.png`](../public/assets/figma/rpg-05-market-comparison.png) | rpg / `163:128` | 1030 × 575 | 市场对比 | 已导出并通过解码，含 Alpha | `eda9ad00c0b0322f5d64ef5423b8a41a38308f41` |
| [`rpg-back-button.png`](../public/assets/figma/rpg-back-button.png) | rpg / `163:137` | 2172 × 724 | 返回按钮 | 已导出并通过解码 | `461a4054e3ae2896cd2a050459ff39c8c0514699` |
| [`story-project-cards-background.png`](../public/assets/figma/story-project-cards-background.png) | story / `132:145` | 1080 × 1456 | 三张项目卡底图、编号、详情按钮及石墙和猫 | 已导出并通过解码 | `fe02fe89a1f723bfd0fdce1401672d6d9966cde4` |
| [`story-attendance-system.png`](../public/assets/figma/story-attendance-system.png) | story / `135:175` | 1536 × 1024 | 出勤管理系统截图 | 已导出并通过解码 | `0684e8030e709be7af8a194eb7485921be429936` |
| [`story-portfolio-preview.png`](../public/assets/figma/story-portfolio-preview.png) | story / `135:178` | 804 × 468 | 作品集首页截图 | 已导出并通过解码，含 Alpha | `3f9a64e33a3943840119ebf2469adeae14152999` |

## 本地原始视频

两段本地文件的 SHA-1 均与对应的 Figma `videoHash` 一致。媒体参数从 MP4 容器读取。

| 文件名 | 来源与原用途 | 格式与尺寸 | 时长 | 使用状态 |
| --- | --- | --- | --- | --- |
| [`序列 01_2.mp4`](../public/assets/video/%E5%BA%8F%E5%88%97%2001_2.mp4) | top / `69:44`，入口像素风背景 | MP4，H.264 Main Profile Level 3.1（`avc1.4d001f`），1280 × 704，30 fps，无音轨 | 10.00 秒 | 首页背景原件已就位 |
| [`5月30日_1.mp4`](../public/assets/video/5%E6%9C%8830%E6%97%A5_1.mp4) | story / `134:172`，旧节奏游戏预览 | MP4，H.264（`avc1.4d001f`），编码尺寸 720 × 480，25 fps，含 `mp4a` 音轨 | 约 56.92 秒 | **历史素材，是否使用待确认**。当前项目为纯 RPG，本文件仅记录为旧版节奏游戏素材。 |

首页视频的 MP4/H.264 组合在 Chrome、Edge、Safari 和 Firefox 中广泛支持，Firefox 的 H.264 解码依赖系统媒体组件。文件的 `moov` 在 `mdat` 之前，可先读取播放元数据。兼容性依据实际编码和浏览器支持文档判断，尚未逐浏览器实播。[MDN 视频编码指南](https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Formats/Video_codecs#avc_h.264)

## 缺少独立源文件的元素

| 来源 | 元素 | 原因与备份状态 |
| --- | --- | --- |
| 共用村镇横幅 | 招牌、布告板、场景装饰 | 已合成在横幅像素中，无独立图片填充。横幅原图已备份。 |
| top2 / `129:84` | 资料底板、HP/MP、WORKS 标题和箭头 | 已合成在资料底图中，无独立图片填充。底图原图已备份。 |
| story / `132:145` | 项目卡框、编号、详情按钮、石墙和猫 | 已合成在卡片底图中。按钮上的覆盖 Frame 不包含独立图像。底图原图已备份。 |
| sup / `138:235` | 五张成员卡、头像、徽章、致谢和书脊 | 已合成在同一张主视觉中，无可单独获取的成员卡或头像原图。主视觉已备份。 |
| rpg / `163:124`–`163:128` | 标题徽章、怪物、图标、流程和对比表 | 已合成在五张说明图中。五张原图均已备份。 |
| Header、Footer 和导航组件 | 文字、容器、色块和原型覆盖层 | 对应 Figma 原生文字、图形或组件。没有相应的独立 PNG 源文件。 |

此备份范围为 Figma 内嵌静态图片。上传前的分层制作原稿及更高分辨率版本仍未验证。
