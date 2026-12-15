# Viking Realms 简体中文汉化

为网页多人在线策略游戏 **Viking Realms（维京领域）** 制作的简体中文用户脚本，适用于 [游戏官网](https://play.danelawgames.com/)。支持 Tampermonkey（篡改猴）与 ScriptCat（脚本猫）。

## 功能特性

- 登录、角色创建、主 HUD、领地建筑、任务、科技、商店、装备、收藏、命运符文、通知与每日奖励等界面简体中文化。
- 覆盖 DOM 文本、按钮属性、Canvas 2D 绘制文字、CSS 伪元素标签与原生对话框。
- 完整原生 i18n 目录译文 + 大量人工校对术语与规则模板，支持动态资源数量、计时、战报、任务花销、徽章进度和复合句。
- 通用防闪烁影子层：对 `innerHTML`、`textContent`、`title`、`getAttribute` 保持游戏读取原始英文，可见界面稳定显示中文。
- 游戏内不注入悬浮按钮。通过脚本管理器扩展菜单中的「切换语言：中文 / English」即时切换；选择保存在本地，刷新后保持。
- 本地运行：不发送遥测，不收集账号信息，不修改网络请求、服务器数据或游戏存档。

## 安装与使用

1. 安装 Tampermonkey（篡改猴）或 ScriptCat（脚本猫）。
2. 在脚本管理器中安装本脚本，访问或刷新 https://play.danelawgames.com/ 。
3. 切换语言：点击浏览器工具栏的脚本管理器图标 → 点击「切换语言：中文 / English」。

## 兼容性与范围

- 适配 Viking Realms 网页版；在线游戏更新后可能需要跟进新文案。
- 玩家昵称、聊天内容、可编辑字段及未收录的未知英文保持原文。
- 本脚本仅包含浏览器端汉化层，不分发游戏源码、美术、音频或地图等专有素材。Viking Realms 及相关内容的权利归 Danelaw Games 所有。

## 项目与更新

- GitHub：https://github.com/LinLei0102/viking-realms-zh-cn
- 安装地址：https://raw.githubusercontent.com/LinLei0102/viking-realms-zh-cn/main/viking-realms.zh-CN.user.js
- 问题反馈：https://github.com/LinLei0102/viking-realms-zh-cn/issues
- License：MIT（仅汉化脚本代码）。

## 更新日志

### v1.2.1

- 添加游戏真实 favicon 作为脚本图标。
- 首次发布到 ScriptCat；支持扩展菜单中英文即时切换、通用防闪烁影子层、完整符文/建筑/任务/通知/古冢文本汉化。

### v1.2.2

- 仓库增加提交前 JavaScript 语法校验与自动补丁版本递增。
- 推送 main 分支时自动调用 ScriptCat API 同步新版脚本，并在 GitHub Actions 中做二次校验与同步。
- 增加原生 Git hooks、GitHub Actions 工作流及本地/远程发布工具。
