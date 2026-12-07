# MONOMOON 互动地图与书页图鉴

读者可以查看地图、照亮房间、查阅书页，并在确认后查看二级攻略。作者可以在本机编辑内容，再把已发布内容导出为静态站点。使用 Python 3.9 或更高版本，在仓库根目录执行下列命令即可，无需安装第三方 Python 包。

## 在本机编辑标记和书页

1. 执行 `python tools/guide_author.py`，打开终端显示的作者地址，默认是 `http://127.0.0.1:8765/interactive/index.html`。如果端口已占用，可以加 `--port 8766`。编辑期间保持终端运行。
2. 点击地图上的标记，或在「标记图层」中展开类别并选择标记。气泡默认显示一级提示。点击「编辑并发布」，将观察线索写入「一级提示」，把解法和步骤写入「二级攻略」。用「引用标记」「引用书页」或「插入图片」添加链接和插图。
3. 点击「预览」检查读者看到的效果，再点击「发布」。输入内容会暂存在当前浏览器，只有发布的内容才进入导出包。清空条目的全部字段并发布可撤下攻略。如果出现版本冲突，先复制改动，再刷新页面合并。
4. 要新增点位，在「标记图层」底部点击「新增自定义点位」，在房间内选点、命名并发布。要改名或移动，在该点位的气泡中点击「编辑点位」。移动后原链接仍有效。确认「删除点位」会一并删除该点位已发布的攻略，其他条目中指向它的引用需由作者更新。
5. 要编辑书页解析，进入「书页图鉴」，选中对应书页，点击「本页解析」→「编辑并发布」。

「发布」会把标记、自定义点位和书页解析写入本机的 `map_export/guides/published.js`。上传的图片保存在 `map_export/guides/images/`。将这些变更一起提交到 Git，即可保留版本历史。地图操作和图层说明见[地图使用指南](map_export/interactive/README.md)。

## 导出只读发行版

在作者页面的「标记图层」底部点击 **导出只读发行版（ZIP）**，可直接下载。命令行也支持导出，两种方式使用同一份资源清单。

| 命令 | 输出 |
| --- | --- |
| `python tools/export_site.py` | 生成或重建根目录下的 `dist/`，适用于托管或预览 |
| `python tools/export_site.py --zip` | 生成或更新 `monomoon-site.zip`，解压后即可打开 `index.html` |
| `python -m http.server 8000 --bind 127.0.0.1 --directory dist` | 在 `http://127.0.0.1:8000/` 预览刚导出的版本 |

发行目录包含地图瓦片、标记、书页图像以及已发布攻略引用的本地图片。页面通过相对路径加载这些资源，支持域名根目录和仓库子路径。将 `dist/` 专用于构建产物，编辑源文件请使用 `map_export/`。普通读者访问静态站点即可，服务器只需提供静态文件。

## 首次同步源仓库

在 GitHub 创建一个空仓库，然后在本机仓库根目录运行以下命令。将 URL 中的占位符替换为实际的账号和仓库名。

```powershell
git add .
git status --short
git commit -m "Add MONOMOON interactive map and authoring tools"
git remote add origin https://github.com/OWNER/REPOSITORY.git
git push -u origin main
```

后续在本机编辑并发布后，运行 `git add map_export/guides`，检查 `git diff --cached`，再提交并推送。游戏程序、采集素材和生成的发行目录已通过根目录的 `.gitignore` 排除。

## 发布到 GitHub Pages

1. 在 GitHub 仓库的 **Settings → Pages → Build and deployment** 中，将 **Source** 设为 **GitHub Actions**。
2. 推送到 `main` 会触发仓库自带的工作流。如果首次推送时尚未启用 Pages，进入 **Actions → Publish read-only map → Run workflow**，选择 `main` 手动运行一次。
3. 工作流构建并上传 `dist/`。部署成功后，从运行记录的 `github-pages` 环境打开站点。项目站通常位于 `https://OWNER.github.io/REPOSITORY/`。

## 发布到 Cloudflare Pages

在 Cloudflare 的 **Workers & Pages** 中创建 **Pages** 项目。可选择以下一种方式。

- **连接 Git 仓库**。选择源仓库，生产分支填 `main`，框架预设选 `None`，根目录保留仓库根目录，构建命令填 `python3 tools/export_site.py`，构建输出目录填 `dist`。保存并部署。之后推送到生产分支会触发更新。
- **直接上传**。选择 Pages 的 **Direct Upload**，上传导出的 ZIP 或解压后的站点文件夹。上传根层应直接包含 `index.html`、`interactive/`、`book_pages/` 和 `guides/`。每次更新时，在同一项目新建部署并上传最新发行版。

如果只使用 Cloudflare，可以在 GitHub 仓库的 Actions 中禁用 **Publish read-only map** 工作流。首次上线后，打开首页，点一个有攻略的标记，再从地图进入书页图鉴，检查链接和图片是否正常。
