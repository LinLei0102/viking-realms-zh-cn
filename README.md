# Viking Realms 简体中文汉化

为网页多人在线策略游戏 [Viking Realms](https://play.danelawgames.com/) 制作的简体中文用户脚本。支持 Tampermonkey（篡改猴）与 ScriptCat（脚本猫）。

## 安装

### Tampermonkey / ScriptCat

安装用户脚本管理器后，打开脚本地址：

```text
https://raw.githubusercontent.com/LinLei0102/viking-realms-zh-cn/main/viking-realms.zh-CN.user.js
```

在脚本管理器中新建脚本并粘贴仓库内 `viking-realms.zh-CN.user.js` 内容亦可。ScriptCat 可直接填入上面的 `.user.js` 地址安装；商店发布使用同一文件。

## 功能

- 界面语言为简体中文（zh-CN）。
- 覆盖登录/角色创建/主 HUD、领地与建筑、任务、科技、商店、装备、收藏、命运符文、通知、每日奖励等界面。
- 支持 DOM 文本、属性、Canvas 2D 文本、CSS 伪元素标签和原生对话框。
- 内置完整原生 i18n 目录译文及人工校对补充词典；可翻译动态数量、资源、计时、战报、任务花销与徽章进度。
- 通用防闪烁影子层：游戏逻辑读回原始英文，可见界面保持中文，避免周期重绘导致 Tooltip 闪烁。
- 游戏内不添加任何悬浮按钮；通过 Tampermonkey / ScriptCat 原生脚本菜单切换中英文，偏好本地记忆。
- 本地运行，不发送遥测，不修改服务器、账号数据、网络请求或存档。

## 双语切换

在游戏页面点击浏览器工具栏中的脚本管理器图标，选择菜单项：

> 切换语言：中文 / English

切换为英文时恢复原始文本、按钮属性、CSS 生成标签并停用 Canvas/对话框翻译；切回中文重新应用。

## 范围与限制

- 仅用于浏览器端界面本地化。游戏名称、美术、音乐及原文权利归 Danelaw Games 所有。
- 本仓库只分发汉化脚本及文档，不包含游戏源码、美术、音频、地图数据或服务器接口数据。
- 玩家名、聊天内容、可编辑区域及未收录的未知英文保留原文。

## 自动发布与版本管理

- `git config core.hooksPath .githooks` 启用仓库 hooks。
- `pre-commit`：对 `viking-realms.zh-CN.user.js` 执行 `node --check`；当脚本相对 HEAD 有改动且版本未递增时，自动递增 patch 版本并同步 `@version`、内嵌 `DATA.version`、`VERSION` fallback 后重新暂存。
- `pre-push`：仅当推送 `main` 且发布脚本有变化时调用 `tools/scriptcat-sync.mjs`，比较 ScriptCat 远程版本后 `PUT` 更新脚本。
- GitHub Actions「Validate userscript and sync ScriptCat」：push 到 main 时先做脚本与工具语法校验，再用仓库 Secret `SCRIPT_CAT_KEY` 自动同步 ScriptCat；脚本未变化时跳过。
- 本地凭据优先读环境变量 `SCRIPT_CAT_KEY` / `SCRIPT_CAT_ID`，否则从本机 game-localization Skill 的发布参考文档内存读取；任何密钥都不写入仓库或用户脚本。

## 开发

该仓库 `main` 分支顶层 `viking-realms.zh-CN.user.js` 为可直接安装的发行文件。版本历史见 [CHANGELOG.md](CHANGELOG.md)。

## License

汉化脚本代码采用 MIT License；游戏原文与专有内容不包含在许可范围内。