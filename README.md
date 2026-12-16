# Leona Liu 作品集网站 v0.1

纯静态网站，不需要构建、不需要安装依赖。

## 怎么本地打开

在这个文件夹里打开终端，运行：

```
python3 -m http.server 8000
```

然后在浏览器打开：

- 网站首页：http://localhost:8000/
- 面试演示模式：http://localhost:8000/present.html
- 看概念提案（默认不公开）：http://localhost:8000/?concept

（直接双击 index.html 也能看，但离线缓存不会生效。）

## 怎么换内容

**只改 `js/content.js` 一个文件。** 文字、数据、项目、演示页序和讲稿都在里面。

- 图片和视频放进 `media/`，在 content.js 里写 `media/文件名.jpg`
- 写成 `null` 的位置会显示带斜纹的「待替换」占位块
- 演示模式每页的 `notes` 是讲稿，只在按 N 或点「讲稿」时出现

## 演示模式操作

| 操作 | 键盘 | iPad |
|---|---|---|
| 下一页 | → / 空格 | 左滑，或点屏幕右侧 |
| 上一页 | ← | 右滑，或点屏幕左侧 |
| 跳页 | 数字 1–9 | 网址末尾 #页码 |
| 讲稿 | N | 点「讲稿」 |
| 全屏 | F | 添加到主屏幕后从图标打开 |

## iPad 离线演示

1. 网站需要先放到 https 地址上（例如 Vercel），在 iPad Safari 打开一次 `present.html`
2. 分享 → 添加到主屏幕
3. 从主屏幕图标打开：全屏、无地址栏，断网也能用（视频已缓存）
4. 改了内容后把 `sw.js` 里的 `VERSION` 加 1，iPad 联网打开一次即更新

## 结构

```
index.html        首页（工牌 / 一段话 / 索引 / COMI 影片 / 数据 / 项目 / 联系）
present.html      面试演示模式
js/content.js     ← 所有内容
js/lanyard.js     工牌挂绳物理
js/main.js        首页渲染与滚动动效（GSAP + ScrollTrigger + Lenis）
js/present.js     演示模式
sw.js             离线缓存
css/ fonts/ vendor/ media/
```

字体（Instrument Serif、Inter）为 OFL 开源授权，已自托管，不依赖 Google Fonts。
