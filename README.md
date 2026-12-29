# Addons Toolkit

ObsidianAddons 工作区的插件工程骨架（本地开发用）。本仓库同时充当**可发布的插件模板**：发布前请替换 `manifest.json` 中的 `id`、`name`、`description` 与 `fundingUrl`（`author` 已设为 `KevinT742`）。

- 开发规范（必读）：`../../参考/Obsidian插件开发规范.md`
- 环境搭建指南：`../../参考/开发环境搭建指南.md`
- 速查表：`../../参考/速查/插件开发速查表.md`

## 环境要求

| 工具 | 版本 | 校验 |
| --- | --- | --- |
| Node.js | 20.19+ / 22.13+ / 24+（本机 22.23.4 ✅） | `node -v` |
| npm | 10+（本机 10.9.9 ✅） | `npm -v` |
| TypeScript | 5.9 / 6.0（**不要用 TypeScript 7**，typescript-eslint 8 尚不支持） | `npm ls typescript` |
| ESLint | 9.x（`eslint-plugin-obsidianmd` 需 ≥ 9.19） | `npm ls eslint` |

## 常用命令

```bash
npm install        # 安装依赖
npm run dev        # 监听构建（产出 main.js，含 inline sourcemap）
npm run build      # 类型检查 + 生产构建（压缩）
npm run lint       # ESLint（obsidianmd 官方规则集）
npm version patch  # 升版本：同步 manifest.json / versions.json 并打 tag
```

## 目录结构

```text
addons-toolkit/
├── manifest.json          # 插件元数据（发布三件套之一）
├── versions.json          # 版本 → 最低兼容 Obsidian 版本
├── main.js                # 构建产物（已 gitignore）
├── src/
│   ├── main.ts            # 生命周期与注册逻辑
│   └── settings.ts        # 声明式设置（Obsidian 1.13.0+）
├── esbuild.config.mjs     # 打包配置
├── eslint.config.mts      # 官方规则集
├── version-bump.mjs       # 版本同步脚本
└── .github/workflows/release.yml   # 打 tag 自动发 Release
```

## 本地调试

工程目录已通过目录联接挂载到开发 vault：

```text
E:/ObsidianAddons/dev-vault/.obsidian/plugins/addons-toolkit  ->  E:/ObsidianAddons/plugins/addons-toolkit
```

因此在工程根目录执行 `npm run dev` 后，只需在 Obsidian 中**重新加载插件**（Settings → Community plugins 关闭再开启，或命令面板 `Reload app without saving`）即可看到改动。

## 发布流程

1. 修改 `manifest.json` 的 `version`（`x.y.z`）与 `minAppVersion`（准确填写最低兼容版本）。
2. `npm version patch`（同步 `manifest.json` / `versions.json` / git tag）。
3. `git push origin main && git push origin <version>`，由 GitHub Actions 生成 draft Release 并附带 `manifest.json`、`main.js`、`styles.css`。
4. 编辑 Release notes 后 Publish，再到 <https://community.obsidian.md> 提交或更新条目。

## License

[0BSD](LICENSE)
