# UI Stack — Hallmark + ibelick 合并包

**结论：两个仓库没有真正重叠，它们是「引擎」和「工具箱」的关系。** 合并的实质不是把 Markdown 拼一起，而是：装回一个能自己跑的执行引擎（hallmark）、装回 13 个专用工具（ibelick）、删掉 ibelick 那个依赖 `npx ui-skills` 联网注册表的路由器、换成一份本地离线路由 + 六条衔接规则 + 三处源码补丁。

15 个 skill，7.4 MB，Node 18+，MIT（两份上游许可都在根目录）。

## 目录

```
ui-stack/
├── install.mjs                  ← 校验 + 安装 + 备份 + 卸载（不硬删）
├── LICENSE-hallmark             ← MIT, Nutlope
├── LICENSE-ibelick              ← MIT, ibelick
└── skills/
    ├── ui-stack/                ★ 新增：路由 + seams + 缺口表（替代 ui-skills-root）
    │   ├── SKILL.md
    │   └── references/{routing-table,seams,gap-matrix}.md
    ├── hallmark/                ← 原样 2.0.0，含 14 个 node 脚本、50 主题、21 结构
    ├── baseline-ui/             ← 补丁：声明与 hallmark 的分工
    ├── improve-ui/              ← 补丁：声明不接管「重建」
    ├── fixing-accessibility/    ← 补丁：+ references/hallmark-gate-map.md
    ├── create-design-md/        ← 补丁：+ references/hallmark-lock.md
    ├── fixing-metadata/         ← 未改，填补 hallmark 的 head 缺口
    ├── fixing-motion-performance/  ← 未改
    ├── device-frames/           ← 未改
    ├── photographing-software/  ← 未改
    ├── filming-software/        ← 未改
    ├── extract-taste/           ← 未改
    ├── create-canvas/           ← 未改
    ├── component-canvas/        ← 未改
    └── session-reels/           ← 未改（与 UI 无关，随包携带）
```

## 合并做了什么

1. **换掉路由器。** `ui-skills-root` 要 `npx ui-skills` + 联网注册表；`ui-stack` 直接按目录分发，离线可用，并把 hallmark 纳入同一张判定表（10 级判定阶梯）。
2. **六条 seam**（单靠任何一个 skill 都做不完的活）：
   - **S1 构建后置链**：`sloplint` → `fixing-accessibility` → 复跑 `sloplint --tier floor` → `fixing-metadata`。hallmark 只**判**不**修**无障碍，且 head 层只有一个 F23（lang/title/meta description），OG/分享卡/JSON-LD 完全没有。
   - **S2 素材链**：有真产品就 `capture.mjs` → `device-frames` → `photographing-software`，把 halo 的 Wikimedia 库图降级为兜底。
   - **S3 DESIGN.md 一文件双生产者**：YAML frontmatter 给 `@google/design.md`，hallmark 的五段正文给它的 pre-flight，互不覆盖。
   - **S4 品味不是主题**：`extract-taste` 的产物只能喂 hallmark 的 `custom` 路线，不能伪装成主题，也不能拿去抄版式。
   - **S5 审计不并发**：`improve-ui`（出计划、最多 3 条、三重证明）和 `/hallmark audit`（Floor/Reflex/Finish 分档）不许对同一 surface 同时出结论。
   - **S6 linter 优先**：`sloplint` 是可执行判据，`baseline-ui` 是文字清单，冲突时 linter 赢。
3. **三处源码补丁**，都是加注不加断（各 3–5 行 + 一个 references 文件），不削弱任何原有边界。
4. **一张诚实缺口表**：合并后仍然没有的东西（自动无障碍扫描、i18n/RTL、组件库交付、CI 接入、离线 design.md 校验、统一运行账本）逐条写明，免得到处找。

## 安装

```bash
cd ui-stack
node install.mjs --check                    # 只校验 15 个 SKILL.md 的 frontmatter/正文
node install.mjs --dry                      # 看清要装到哪，不动文件
node install.mjs                            # 装到 ~/.agents/skills 和 ~/.claude/skills
```

常用变体：

```bash
# 只装路由 + 引擎，不吃 13 个 description 的上下文
node install.mjs --only ui-stack,hallmark

# 装到单个 skill 根（比如某个项目内的 .agents/skills）
node install.mjs --target ./.agents/skills

# 覆盖已存在的旧版本：先整体备份成 <name>.bak-<时间戳>
node install.mjs --force

# 卸载：整目录移到 <root>/_trash-ui-stack-<时间戳>，不硬删
node install.mjs --remove
```

装完要重启 harness 或重载 skills，目录里才会出现新条目。

## 三个走线示例

**「帮我做一个 SaaS 落地页」** → `ui-stack` 判 1 → `hallmark`（deal 主题 → hero 先做 → 页面 → sweep）→ S1：`sloplint --render` 清 FAIL → `fixing-accessibility` 补 tab 顺序/表单错误播报 → `fixing-metadata` 补 OG 卡。**不要**同时叫 `baseline-ui`。

**「这个现有页面帮我审一下」** → 要计划文件给别人执行：`improve-ui`（只读，最多 3 条）；要按 hallmark 的档位判：`/hallmark audit <path>`；要重建：`/hallmark redesign <path>`（先 `sloplint --before`，交付时 `--kept` 校验没丢链接和 handler）。三者选一。

**「把这张截图做成产品图 / 做个发布视频」** → `device-frames`（套机型）或 `photographing-software`（做成拍摄质感）或 `filming-software`（运镜 + 硬切渲染 MP4）。它们只产素材，不加版式不加文案。

## 哪里可能坏

- **上下文成本是真的**：15 个 skill 的 description 会常驻 skill 目录。只想用引擎就 `--only ui-stack,hallmark`，其余按需再装。
- **hallmark 的硬边界不能绕过**：它拒绝对「没点名的既有设计」动手。不点名就走 `baseline-ui` / `improve-ui` / `fixing-*`，硬塞给 hallmark 会得到一个不按项目系统走的新页面。
- **`/hallmark redesign` 会改文件**：动之前要它先 `sloplint --before` 记录每个链接、字段、handler、标题，改完 `--kept` 会因少一个而失败——**别把这个校验当成可选项**。
- **render 层要 Chrome，不要 puppeteer**：`sloplint-render.mjs` 自己拉起 Chrome（认 `CHROME_PATH` 或已知路径）。没有 Chrome 就只剩静态层，报告里必须写「render 未运行」，不能当通过。只有 `capture.mjs`/`picture.mjs`/`imagegen.mjs` 需要 puppeteer。
- **`@google/design.md` 校验要联网**：`lint`/`export`/`diff` 会拉包。离线就标注「未校验」，别声称通过。
- **上游会漂**：两个仓库都在动（hallmark 2.0.0 / ibelick 14 个 skill）。同步办法见下。

## 同步上游

```bash
# hallmark
npx skills add nutlope/hallmark -g --agent claude-code   # 装到 ~/.claude/skills/hallmark
# 或从 clone：node skills/hallmark/scripts/install.mjs
# ibelick
cd <tmp> && git clone --depth 1 https://github.com/ibelick/skills.git
# 把 skills/* 覆盖进本包 skills/ 后，`node install.mjs --check` 再 `--force`
```

本包的三处补丁和 `ui-stack/` 不会被上游覆盖，因为它们改的是**被复制出来的副本**和**新增目录**；冲突只可能出现在上游同名文件上，`--force` 前会整体备份。

## 上游与许可

本包是两份 MIT 项目的**再分发 + 改编**，不是上游发布物，与两位作者无隶属关系：

| 上游 | 作者 | 版本 | 进包内容 | 改动 |
|---|---|---|---|---|
| [Nutlope/hallmark](https://github.com/Nutlope/hallmark) | Hassan El Mghari / Together AI | 2.0.0 | `skills/hallmark/` 全量（14 个 node 脚本、50 主题、21 结构、4 genre） | **零改动** |
| [ibelick/skills](https://github.com/ibelick/skills) | ibelick | 14 skill @ 2026-12 | 13 个 skill 全量 | 删除 `ui-skills-root`（换成 `ui-stack`）；4 个 skill 加注 + 2 个 references 文件 |

许可：`LICENSE-hallmark`、`LICENSE-ibelick` 均为 MIT 原文，保留在根目录。每个 skill 内部的文件版权归原作者。`skills.zip` 是同目录树的打包产物（5.15 MB / 211 文件）。

照片库 `skills/hallmark/scripts/photos.json` 只存索引，指向 Wikimedia Commons（CC0 / PD / CC BY / CC BY-SA），不包含图片文件。

## 验证状态

**已验证**（均在本机实跑，非推断）：

- `node install.mjs --check` → 15 skills validated，hallmark 14 个 node 脚本在位
- `node install.mjs --dry --target …` → 15 个目录分发正确
- `skills/hallmark/scripts/sloplint.mjs <probe> --tier floor` → 4 FAIL（10a / 34 / 62 / 48），静态层正常
- `… --render` → 12 FAIL + 1 REFLEX + 2 WARN，**自带 CDP 拉起 Chrome 成功，无需 puppeteer**
- `skills/hallmark/scripts/theme.mjs deal --genre editorial` → 正常发 3 个主题（Vellum / Manifesto / Refract），主题数据完整

**未验证**：`capture.mjs` 实拍（需 puppeteer）、`@google/design.md lint`（需联网）、三个影像 skill 的实渲染、`--remove` 的真实移动（只跑了逻辑分支）。
