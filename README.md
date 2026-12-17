<h1 align="center">🎄 圣诞记忆树 · Christmas Memory Tree</h1>

<p align="center">让每一段回忆，在星光中闪耀。<br>双手比心，星光汇成爱心，回忆开始放映。</p>

<p align="center">
  <a href="release/Christmas-Tree.html"><strong>下载单文件版</strong></a> ·
  <a href="#第一次打开">快速开始</a> ·
  <a href="#制作贺卡">制作贺卡</a> ·
  <a href="#手势玩法">手势玩法</a> ·
  <a href="#本地运行与部署">部署</a>
</p>

| 粉晶 · Pink Crystal | 香槟金 · Champagne Gold |
| :---: | :---: |
| ![粉晶圣诞树，玫红装饰球与粉色礼盒](docs/images/pink-crystal.webp) | ![香槟金圣诞树，金色星顶与暖金灯带](docs/images/champagne-gold.webp) |
| **经典绿 · Classic Christmas** | **冰雪蓝 · Snowy Dream Blue** |
| ![经典绿圣诞树，红金装饰球与彩色礼盒](docs/images/classic-christmas.webp) | ![冰雪蓝圣诞树，银白星顶与宝蓝装饰球](docs/images/snowy-dream-blue.webp) |

<p align="center"><sub>四款主题实机截图 · 在「调校 → 主题」里挑选，或开启手势后比个 ✌️ 随机换色。</sub></p>

**一个 HTML 文件就能体验。** 20,000 个粒子随音乐闪烁，树上最多挂 50 张照片。把照片、音乐和祝福一起导出，朋友收到后也能离线打开。

## 第一次打开

1. 点击上方「下载单文件版」，在 GitHub 文件页点击右上方的 **Download raw file** 下载按钮。文件较大，GitHub 可能不显示预览。
2. 找到下载的 **Christmas-Tree.html**。如果下载的是整个仓库的 ZIP，先解压，再进入 **release** 文件夹。
3. 双击打开。如果显示源代码，右键选择「打开方式」，使用电脑上的新版 Chrome 或 Edge。
4. 看到圣诞树后，点「播放音乐」听铃音，点「散开」看星海。页面内的「使用说明」随时可以打开。

直接打开单文件无需安装软件包、启动 HTTP 服务器或连接网络。请使用支持 WebGL 的浏览器。摄像头仅用于可选手势，所有核心操作都有按钮或菜单。聊天软件内的文件预览可能不运行网页脚本，请先下载。

## 制作贺卡

1. **挂上照片**　打开「调校 → 照片与音乐」，选择文件夹或多张图片。树上最多展示 50 张缩略图，放映会使用全部有效照片。建议使用 JPG、PNG 或 WebP。
2. **选配色和音乐**　在冰雪蓝、粉晶、香槟金和经典绿之间切换。默认配乐为合成的《冬夜铃音》，也可以换成本地 MP3，或关闭背景音乐。
3. **预览**　点击照片看大图，再点一下关闭。点「放映」后，每秒随机播放一张，整轮不重复，播完自动返回。可暂停、继续或点击画面提前退出。
4. **写祝福并保存**　打开「调校 → 导出圣诞贺卡」，填写祝福语，核对照片和音乐选项，点「保存为 HTML」。刷新或关闭制作页前先保存。
5. **发送**　自己先打开下载的 **Christmas-Memory.html** 核对效果，再把这一个文件发给朋友。收件人下载后用电脑浏览器打开，点「打开圣诞贺卡」即可。

> **两个文件怎么选？** 给朋友自己制作，发 Christmas-Tree.html。让朋友看你做好的作品，发 Christmas-Memory.html。
>
> 素材在本机处理。勾选照片会附上全部导入的有效照片，包括没挂在树上的照片。照片会转为最长边不超过 1600 像素的 JPEG，音乐会完整嵌入。收件人可以提取这些内容，请只分享获准分享的素材。

## 手势玩法

点击「手势」并允许摄像头。正对镜头，让手腕和指尖都入镜。点击「关手势」停止识别。

| 动作 | 效果 |
| --- | --- |
| 🫶 双手比心，食指在上、拇指在下 | 开启回忆放映，放下手也会继续 |
| ✌️ 食指和中指张开比耶 | 随机换一种主题，收手后可再次触发 |
| 🤏 对准照片捏合拇指和食指 | 放大附近照片，松开返回 |
| ✊ 握拳 | 关闭单张预览，聚合圣诞树 |
| 🖐 张开手掌短暂停留 | 散开成星海 |
| ☝️ 食指左右移动 | 控制旋转方向和速度 |

放映期间手势暂停响应，握拳不会中断放映。需要提前结束时，点击照片或「退出」。

## 本地运行与部署

| 使用场景 | 需要准备什么 |
| --- | --- |
| 日常体验或发送贺卡 | 下载单个 HTML，直接打开。无需 Node.js |
| 本地文件无法授权摄像头 | 使用支持 WebAssembly SIMD 的新版浏览器，检查系统与浏览器相机权限，或按下方步骤使用 localhost |
| 部署成网页 | 只将 release 中的 Christmas-Tree.html 复制到静态站点根目录，改名为 index.html，启用 HTTPS |
| 修改源代码 | 安装 Node.js 22 和 npm，在仓库根目录运行开发命令 |

**用本地 HTTP 服务打开**　如果电脑已安装 Python 3，在仓库根目录执行以下命令。Windows 可将 python3 换成 py。

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory release
```

打开 [本地圣诞树](http://127.0.0.1:8000/Christmas-Tree.html)。结束时在终端按 Ctrl+C。在线访问需要摄像头时请使用 HTTPS。

**修改源码**　首次安装依赖需要联网。根目录的 index.html 是开发入口，请通过开发服务器打开。

```sh
npm ci
npm run dev
```

打开 [开发页面](http://localhost:5173/)。修改完成后，在仓库根目录执行以下命令。

```sh
npm run build
npm test
```

构建会更新 release/Christmas-Tree.html，并生成 dist 目录。部署源码构建版时上传整个 dist 目录。请勿将含私人照片的贺卡放入公开站点。

## 文件说明

| 路径 | 内容 |
| --- | --- |
| [release/Christmas-Tree.html](release/Christmas-Tree.html) | 已打包的单文件制作版 |
| index.html、main.js、settings.js | 页面、交互和默认参数 |
| scene.js、particles.js、performance.js | 3D 场景、粒子动画和性能监控 |
| memories.js、timeline.js | 照片、音乐、贺卡导出和放映 |
| gestures.js、hand_landmarker.task | 手势判断和本地手部识别模型 |
| preview.mjs、scripts/ | 单文件构建和默认配乐生成 |
| [自动测试](tests/)、[需求](docs/REQUIREMENTS.md)、[验证记录](docs/TESTING.md) | 测试脚本和项目文档 |

## 许可与致谢

项目采用 [MIT 许可证](https://github.com/VenusHuang-coder/Christmas-memory-tree/blob/main/LICENSE)。Three.js 使用 MIT，MediaPipe Tasks Vision 使用 Apache-2.0。第三方组件、模型来源及许可文本见 [第三方声明](THIRD_PARTY_NOTICES.md)。用户导入的照片和音乐由各自权利人持有。

创意参考 [lecrix/my-christmas](https://github.com/lecrix/my-christmas)。
