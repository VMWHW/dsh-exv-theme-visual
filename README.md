# dsh-exv-theme-visual

EXV 主题的可选**视觉**增强包——为显卡有富余的机器准备极致的视觉效果与 4K 级超高清资源。**完全免费、可选、自愿安装**：只装本体就已经是完整主题，不装这个包什么都不会缺。

- 本体主题（`dsh-exv-theme`）：[VMWHW/dsh-exv-theme](https://github.com/VMWHW/dsh-exv-theme)
- 与它并列的另一个可选包：[VMWHW/dsh-exv-theme-function](https://github.com/VMWHW/dsh-exv-theme-function)（只加功能、不改画面）
- 这个包只做视觉增强，需要配合本体使用；设置入口在 **背景编辑 → 增强包页 → 视觉增强包**。

<img width="2560" height="1401" alt="image" src="https://github.com/user-attachments/assets/9d2bdf30-0a6f-49e1-95ea-da34e71ea70a" />

## 现在有什么

### 实时渲染开场动画

不播视频，每一帧现算：2K（2560×1440）/ 4K（3840×2160）两档，按 16:9 缩放铺进窗口。接管本体的开场动画（本体「其他 → 开场动画」关掉时本包不接管）。开场文字的泛光与拉丝跟着当前主题色走；慢机器会自动摘掉开场光晕，动画照常播放，不会为了光效卡住启动。

### 无极调色

用色相 / 饱和度 / 明度三根滑条调出任意主色，接管本体那 6 张色卡；和本体一样，保存后重启 DSH 生效，整套界面、数码管、画布动效、预设缩略图与开场动画一起换色。

<img width="1099" height="1153" alt="image" src="https://github.com/user-attachments/assets/17f58393-0c5d-43cf-b983-b69c8fed6090" />

### 全局实时后期特效（六盏灯）

设置页里叫「全局特效」。**色差 / 溢光 / 颗粒 / CRT / 光晕 / 暗角**六盏灯按固定顺序整窗叠加、含文字：

- **色差**：整窗 RGB 通道拆分，背景层位移大、界面层位移小，小字不会被推出红色通道变成纯青；强度分「弱 / 标准 / 强」三档。
  - **位移模式**：「整页」是一条静态色差；「镜头感」让位移按横向坐标变化——中间 40%~60% 不色差、越靠两侧越强，做出镜头纵深。
  - **独立色差管理**：背景图 / 格阵 / 代码雨 / 主人物 / LOGO 各一盏小灯，只拆对应那一层，界面本身保持锐利；和「整页」色差互斥，开整页时这组自动收起并暂存，关掉后自动恢复。
- **光晕**：整屏像素级「脏玻璃」——只挑高光沿水平方向拉成亮带，文字、细线与大块面板会被剔除或压低，正文区域整块不参与。铭牌四角与组件编辑 / 高峰 / 扣款这些「实心」状态另有柔光与短拉丝，画在元素下面，不糊字。
- **溢光 / 颗粒 / CRT / 暗角**：窗口四边的主题色柔光（绕开右上角标志）、整窗噪声颗粒、细横线 CRT、只盖在背景上的暗角（不压界面）。

整页后效有黑屏风险，所以开了色差会记录一个 armed 标记，只有在「界面还能操作」时撤销它；下次启动若发现上次没能正常交互，只熄灭色差并给一行提示，不连累其它灯。

### 超高清背景 + 本地背景

六张 Battlefield 3 官方 CG 原图（3840 宽、未裁切）按「相机」模型缩放平移（大小 100–300% + 上下左右移动）；也可以让视觉包的背景直接「跟随本体」；或者导入自己的一张图当背景（替换式、只留一张），本地图支持填充 / 适应 / 拉伸 / 平铺 / 居中五档对齐方式，选「居中」时才有背景大小与位置。

### 视觉增强预设

三条带调色与后效的出厂预设——**大毁灭者 / 压制,转移,突进 / 超高机动火力组**。它们注入本体的预设列表，归在「增强包」文件夹、带「视觉+」角标，应用时自动打开无极调色。

### 动态主人物+（大肥鱼 / DeepSeek-chan）

<img width="885" height="1290" alt="image" src="https://github.com/user-attachments/assets/d6eef47f-947b-478a-bf14-a481d5ed1f3c" />

----

<img width="621" height="364" alt="image" src="https://github.com/user-attachments/assets/8e948056-ec30-47c4-b3c1-2e4f0affaa28" />

*美食特写(误)*

视觉包自己的「动态主人物+」页里，可以把本体主人物换成 **大肥鱼（DeepSeek-chan）** Live2D：

- **接管方式**：选中大肥鱼后，本体主人物会自动被设为「无」，由大肥鱼独占主人物生态位（两个模型不会同时抢镜）；本体「主人物」页置灰并提示去「动态主人物+」页调整。选「跟随本体」时把主人物交还本体——此时本体主人物保持「无」，在本体「主人物」里重新选一个即可；套用本体预设则按预设自带的主人物来。
- **体型与位置**：体型 **默认 / 体型1 / 体型2**（体型2 是 Q 版小只）；大小、水平偏移、垂直偏移三条即时滑条；眼动追踪独立开关；帧率 30 / 60 / 90 / 120，渲染倍率 auto / 1 / 1.5 / 2。
- **待机**：纯程序化的呼吸、头身摇摆与手臂微动，发丝、尾巴与摆裙跟着物理晃动；鼠标动起来眼睛会跟着看，不用播任何动作就能待在画面里。
- **表情与状态**：
  - **手指开关**：竖食指开 / 关，和动作按钮、超级全局菜单共用同一个状态。
  - **眼睛**六档：默认 / OωO（圈圈眼）/ ᗜωᗜ（屑屑眼）/ ❤ω❤（爱心眼）/ TωT（流泪）/ `>ω<`（＞＜）。
  - **头饰**四档：无 / 单片眼镜 / 黑框眼镜 / 钢盆。
  - **表情**三档：无 / 脸红 / 黑脸。
  - **6 个状态灯**：前倾 / 加载 / 尾巴开关 / 胸口衣服 / 脱鞋 / 裙子切换。
  - 旧版表情灯配置会自动迁移到新档位；兔牙与流冷汗已移除。
- **动作**：**举手 / 竖手指 / 狗尾巴草**是三个开关型手势——点开就保持，再点放下（三个手势互斥）；**脱捕**是单发动作。节点里的动作按钮和超级全局菜单的「动作」同步，菜单里手势行带实时开关方块。
- **思考联动**：模型思考时自动叠上「加载」表情，思考结束交还默认，不会写进你配的表情灯。
- **加载**：模型资源按需读取；开场动画播完后才接着解析建模，不在开场中段卡一下；加载期间在模型位置显示一颗跟随主题色的大号四臂方块转圈，加载完 / 关闭 / 失败时自动消失。

## 版本要求

- **视觉包 2.0.2 需要本体 `dsh-exv-theme` 3.0.0-beta-rc.2 及以上**（与 3.0.0-beta-rc.2 配套）。更早的本体没有「动态主人物+」接管本体主人物所需的设置页 / 事件与主人物联动。
- 宿主 DeepSeek Harness：`>=0.3.0-rc.4 <0.4.0`（`engines.dsh`）；当前已实测到 **DSH 0.4.0-rc.2**，工作正常。
- 可与功能增强包 1.0.0 同时安装，两个包互不依赖。

## 安装 / Install

本体安装 / 升级：`dsh plugin --profile desktop add dsh-exv-theme`（或插件页添加 `dsh-exv-theme`，或装本体 Release 的 Setup.exe——安装器里可以一起勾选「视觉增强包」）。

- **插件页**：侧边栏 **插件 → 添加插件**，填入 `dsh-exv-theme-visual`。
- **命令行**：
  ```bash
  dsh plugin --profile desktop add dsh-exv-theme-visual   # 桌面端
  dsh plugin --profile web add dsh-exv-theme-visual       # Web / CLI
  ```
- **离线安装器**：从本体 Release 下载 `DSH-EXV-Theme-<版本>-Setup.exe`，安装列表里勾上「视觉增强包」；或者在 Release 里拿视觉包的独立 zip / `dsh-exv-theme-visual-<版本>.tgz`。
- **安卓 / DSH Go**（在 App 内操作，不需要电脑）：先按本体 README 的 DSH Go 教程装好本体三个子包和伞包，再用设置 → 插件 → 市场右上角「从本地导入」选 `dsh-exv-theme-visual-2.0.2.tgz`（或者用 `dsh plugin --profile web add dsh-exv-theme-visual@2.0.2`）。

> **装完 / 更新完要完全退出 DSH 再开（DSH Go 里是重启引擎）。** 视觉包除了客户端 `client.js`，还有宿主半边 `index.js`——它负责把约 44 MB 的大肥鱼模型文件 `vvplus-model.json` 按需发给客户端；只刷新页面拿不到新路由。手动安装时请保证 `index.js`、`client.js`、`vvplus-model.json` 与 `package.json` 一起在位，少了大肥鱼会加载不出来（其余视觉效果不受影响）。

卸载：`dsh plugin --profile desktop remove dsh-exv-theme-visual`，或在安装器里取消勾选 / 一键卸载。

## 配置与数据

- 视觉包的配置存在本机 `localStorage['dsh-exv-visual.config.v1']`；带视觉内容的预设会作为「视觉+」快照保存在本体的预设里。
- 大肥鱼的模型本体（约 44 MB）是包里的 `vvplus-model.json`，由宿主只读路由 `/dsh-exv-visual/vvplus-model` 按需读取；不在开场动画期间解析，只有选用大肥鱼时才在后台按需加载。视觉包被移除或切换回本体模型后不再请求它。
- 本包不访问网络、不上传数据；Battlefield 3 原图与大肥鱼模型资源随包携带，离线可用。

## 素材与许可

本项目**自写的代码**采用 [MIT](LICENSE) 许可；下列第三方素材**不在 MIT 授权范围内**，详细声明与授权原文要点见 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)：

- **Battlefield 3 背景**：六张原图版权归 EA / DICE 所有，仓库里只有打包产物中内嵌的 3840 宽版本；原图不随仓库分发，仅作非商业展示用途。如版权方有异议，请提 issue，会立刻移除对应素材与受影响的发布包。
- **Live2D 运行时**：Live2D Cubism Core（Live2D Inc.，专有许可），PIXI.js 6.5.10（MIT），pixi-live2d-cubism4 1.3.2（MIT）——与本体视差包同一套版本，内嵌在本包 client.js 开头。
- **DeepSeek-chan（大肥鱼）Live2D 模型**：原画及拆分 **神宫凉子**（Bilibili「神宫凉子」），Live2D 建模 **霓虹猫_NeonNeko**，模型来源 **神宫凉子免费配布模型**。模型素材（moc3 / physics3 / WebP 无损贴图 / 动作 / 表情参数）内嵌于 `vvplus-model.json`，**不在 MIT 范围内**；公开内容创作时请注明模型来源及制作人员，禁止二次销售、擅自重新分发完整模型文件等（详见 THIRD_PARTY_NOTICES）。如原作者对随包内置有异议，请提 issue，会立刻移除对应素材与受影响的发布包。
- 开场动画里的中英文文字在生成阶段已渲染成位图（Borda Medium / 方正大标宋_GBK / 方正大黑_GBK），运行时不加载字体文件；EXV 字标、DSH 深嗅标志同样不在 MIT 范围内。

## 构建

`client.js`（约 11.4 MB）与 `vvplus-model.json`（约 44 MB）由本机生成器 `_work/_visual-client.cjs` 产出：从本体 `cyan-theme/client.js` 里抽出开场动画的同一份代码与数据，再叠加后效层、调色、背景、预设注册与「动态主人物+」；模型本体由 `_work/_fatfish/fish-assets.json` 写出。**不要手改这两个产物**，改生成器再重跑。宿主半边 `index.js` 只注册一条只读路由 `/dsh-exv-visual/vvplus-model`，从同目录读取 `vvplus-model.json`。

## 联系 / Contact

报 bug、提需求请开 Issue.
- GitHub：[@VMWHW](https://github.com/VMWHW)
- QQ：2205206455
- QQ 频道：extervention · https://pd.qq.com/s/1mqvuu5pl
- B 站：https://space.bilibili.com/1993141778
- 网易云音乐：https://music.163.com/#/user/home?id=1815721565
- 工作站（文件存档）：https://ht.ys168.com/?dlmc=extervention
