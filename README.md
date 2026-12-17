<h1 align="center">🎄 圣诞记忆树 · Christmas Memory Tree</h1>

<p align="center">把照片挂上树，配一首你们都喜欢的歌。<br>双手比心，星光汇成爱心，回忆开始放映。</p>

<p align="center">
  <a href="release/Christmas-Tree.html"><strong>下载单文件版（约 24 MB）</strong></a> ·
  <a href="#快速开始">快速开始</a> ·
  <a href="#制作贺卡">制作贺卡</a> ·
  <a href="#手势玩法">手势玩法</a> ·
  <a href="#按需查看">进阶选项</a>
</p>

| 粉晶 · Pink Crystal | 香槟金 · Champagne Gold |
| :---: | :---: |
| ![粉晶圣诞树，玫红装饰球与粉色礼盒](docs/images/pink-crystal.webp) | ![香槟金圣诞树，金色星顶与暖金灯带](docs/images/champagne-gold.webp) |
| **经典绿 · Classic Christmas** | **冰雪蓝 · Snowy Dream Blue** |
| ![经典绿圣诞树，红金装饰球与彩色礼盒](docs/images/classic-christmas.webp) | ![冰雪蓝圣诞树，银白星顶与宝蓝装饰球](docs/images/snowy-dream-blue.webp) |

<p align="center"><sub>四款主题实机截图 · 在「调校 → 主题」里挑选，或开启手势后比个 ✌️ 随机换色。</sub></p>

## 💻快速开始

**下载一个 HTML 文件，双击就能用。** 推荐使用电脑上的新版 Chrome 或 Edge，需支持 WebGL。下载后可以离线使用，无需安装 Python、Node.js 或启动服务器。

1. **下载**　打开 [Christmas-Tree.html 文件页](release/Christmas-Tree.html)，点击右上角的 **Download raw file**（向下箭头）。文件较大，GitHub 可能不显示预览，仍可下载。
2. **打开**　在下载文件夹里双击 `Christmas-Tree.html`。若看到代码，右键选择「打开方式 → Google Chrome 或 Microsoft Edge」。
3. **试一试**　点「播放音乐」，看 20,000 个粒子随铃音闪烁。点「散开」看星海，再点「聚合」让圣诞树回来。

> 已下载整个仓库的 ZIP？解压后打开 **release** 文件夹里的 **Christmas-Tree.html** 即可。根目录的 `index.html` 供开发使用。

**只想体验圣诞树，到这里就可以了。** 想送给朋友，继续看下面的贺卡制作方法。摄像头和页面底部的技术选项都可以跳过。

## 💌制作贺卡

1. **选照片**　打开「调校 → 照片与音乐」，选择文件夹或多张图片。推荐 JPG、PNG 或 WebP。树上最多挂 50 张缩略图，放映会使用全部有效照片。
2. **挑主题和配乐**　在「调校 → 主题」里选择配色。你可以保留默认的《冬夜铃音》，换成本地 MP3，或关闭「使用背景音乐」。
3. **看效果**　点击照片放大，再点一下关闭。点「放映」后，照片按随机顺序每秒展示一张，播完一轮自动回到树景。可以暂停、继续或点击画面提前退出。
4. **写祝福**　打开「调校 → 导出圣诞贺卡」，填写祝福语，确认要附上的照片和音乐，点击「保存为 HTML」。请在刷新或关闭网页前保存。
5. **发给朋友**　先打开下载的贺卡核对效果，再把这一个文件作为附件发送。朋友下载到电脑后，用浏览器打开并点击「打开圣诞贺卡」。

| 想让朋友做什么？ | 只需发送这个文件 |
| --- | --- |
| 欣赏你做好的贺卡 | **Christmas-Memory.html** · 制作后导出的文件 |
| 自己制作一棵圣诞树 | **Christmas-Tree.html** · 最初下载的文件 |

> **发送前请核对相册。** 素材在本机处理。勾选照片会附上全部有效照片，包括没挂在树上的照片。图片会压缩为最长边不超过 1600 像素的 JPEG，勾选的音乐会完整嵌入。收件人可以提取这些素材。

## 🤟手势玩法

**可选。** 不开摄像头也能用按钮看照片、放映和切换主题。想用手势时，点击「手势」并允许摄像头。正对镜头，让手腕和指尖都入镜。点击「关手势」停止识别。

| 动作 | 效果 |
| --- | --- |
| 🫶 双手比心，食指在上、拇指在下 | 开启回忆放映，放下手也会继续 |
| ✌️ 食指和中指张开比耶 | 随机换一种主题，收手后可再次触发 |
| 🤏 对准照片捏合拇指和食指 | 放大附近照片，松开返回 |
| ✊ 握拳 | 关闭单张预览，聚合圣诞树 |
| 🖐 张开手掌短暂停留 | 散开成星海 |
| ☝️ 食指左右移动 | 控制旋转方向和速度 |

放映期间手势暂停响应，握拳不会中断放映。需要提前结束时，点击照片或「退出」。

## 📍按需查看

下面各项相互独立，**只展开你需要的一项即可**。

<details>
<summary><strong>摄像头无法开启？检查权限或使用本地 HTTP 服务</strong></summary>

先检查系统和浏览器是否允许使用摄像头，关闭可能占用相机的应用。手势识别需要支持 WebAssembly SIMD 的新版浏览器。

如果浏览器限制本地文件使用摄像头，且电脑已安装 Python 3，可以试试以下方法。

1. 新建一个空文件夹，只放入 `Christmas-Tree.html`。
2. 在这个文件夹里打开终端，根据系统选择下面一条命令。
3. 保持终端打开，访问 [本地圣诞树](http://127.0.0.1:8000/Christmas-Tree.html)，再点「手势」。
4. 用完后回到终端，按 Ctrl+C 停止服务。

**macOS 或 Linux**

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

**Windows**

```powershell
py -m http.server 8000 --bind 127.0.0.1
```

这个地址只供本机访问。想让朋友打开作品，直接发送导出的贺卡即可。

</details>

<details>
<summary><strong>想让别人通过网址体验？部署到静态网站</strong></summary>

1. 从 `release/` 复制 `Christmas-Tree.html` 到一个空文件夹。
2. 将副本改名为 `index.html`，上传到静态网站的发布目录。
3. 启用 HTTPS，打开网站地址，检查音乐、放映和相机授权。

单文件版可以直接部署。若已自行修改源码并重新构建，也可以发布整个 `dist/` 目录。请勿把含私人照片的贺卡上传到公开站点。

</details>

<details>
<summary><strong>想修改源代码？安装依赖、运行和测试</strong></summary>

准备 Node.js 22 和 npm。下载完整仓库，在含有 `package.json` 的目录打开终端。首次安装依赖需要联网。

**安装依赖并启动开发服务器**

```sh
npm ci
npm run dev
```

打开 [开发页面](http://localhost:5173/)。修改完成后，按 Ctrl+C 停止开发服务器，再在同一目录执行下列命令。

**构建并测试**

```sh
npm run build
npm test
```

构建会更新 `release/Christmas-Tree.html` 并生成 `dist/` 目录。仅需重新生成单文件时可运行 `npm run standalone`。

</details>

<details>
<summary><strong>想了解项目结构？查看文件说明</strong></summary>

| 路径 | 内容 |
| --- | --- |
| [release/Christmas-Tree.html](release/Christmas-Tree.html) | 已打包的单文件制作版 |
| index.html、main.js、settings.js | 页面、交互和默认参数 |
| scene.js、particles.js、performance.js | 3D 场景、粒子动画和性能监控 |
| memories.js、timeline.js | 照片、音乐、贺卡导出和放映 |
| gestures.js、hand_landmarker.task | 手势判断和本地手部识别模型 |
| preview.mjs、scripts/ | 单文件构建和默认配乐生成 |
| [自动测试](tests/)、[需求](docs/REQUIREMENTS.md)、[验证记录](docs/TESTING.md) | 测试脚本和项目文档 |

</details>

## ❤️许可与致谢

项目采用 [MIT 许可证](https://github.com/VenusHuang-coder/Christmas-memory-tree/blob/main/LICENSE)。
Three.js 使用 MIT，MediaPipe Tasks Vision 使用 Apache-2.0。第三方组件、模型来源及许可文本见 [第三方声明](THIRD_PARTY_NOTICES.md)。
用户导入的照片和音乐由各自权利人持有。

创意参考 [lecrix/my-christmas](https://github.com/lecrix/my-christmas)。
