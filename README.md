# MFA_PYCW

用《Message From Aliens》的外星文字阅读教材，完成《Prove You Can Win》的形式证明。共六章、78 题。整个游戏只需鼠标。

[在线游玩](https://berylliumcopper.github.io/MFA_PYCW/)

## 开始游戏

下载并解压仓库，保留文件夹结构，双击 `index.html`。也可以通过静态网站打开。无需安装依赖或编译。

- 在标题页点左侧实心按钮开始，点教材里的红框进入题目。通关后题框变为青色，左边线加粗。绿框是公理和规则，蓝框是定义，黄框是提示。母星配色下，已通关题框为暖白色，定义框为黄绿色。
- 第一次写证明时，点右侧第一排最左的公理，再点题目里链的首字，最后点右下角提交。
- 输入公式时先点运算符。点 `and` 会出现左右两个空位，亮框表示当前要填的位置。可以直接点别的空位。点连接词选中一整段，再点删除可把它恢复成空位。第四、五章各有分步演示。
- 右上角“显示地球语”从左到右为“是”和“否”。开启后，字形下方会显示原游戏中的字名。旁边的设置可以切换配色、导入或导出存档。主菜单上方的 `game creator` 可以查看署名和致谢。

## 完成档预览

[查看全部章节和示例证明](https://berylliumcopper.github.io/MFA_PYCW/?debug=solved)（含解答）。在游戏网址末尾加 `?debug=solved` 即可打开。首次和普通版一样进入主菜单，使用星空配色，关闭地球语标注。点教材侧栏的题号可定位到题目，点题目打开证明。下次打开时，会回到上次停留的主菜单、教材或题目。也可用 `?debug=solved&level=6.4` 直达指定题目。

预览开放全部 78 题，包含 73 题的完整证明，其余 5 题保留题给状态。预览使用独立存档，只在初始化时载入示例。刷新后保留自己的修改、草稿和阅读位置。去掉网址参数即可回到普通进度。

## 导入和导出

打开设置 `modify game`，在 `data warehouse` 一行选择操作。按钮方向沿用《Message From Aliens》的写字板。

- 左侧 `clone` 从本机导入 JSON。先选择文件，检查显示的解题数，再点 `yes` 覆盖此模式的存档，或点 `no` 取消。
- 右侧 `clonefrom` 将当前模式的进度下载到本机。更换浏览器或设备时，在新设备上打开同一模式，再导入文件。

普通档和完成档各自独立。存档包括证明、未提交的草稿、解题标记、阅读位置和显示选项。文件只在本地处理。原版《Prove You Can Win》的剪贴板功能导出单题指令，网页版的完整存档使用独立格式。

## 存档与隐私

游戏把阅读位置、证明、草稿和显示选项保存在浏览器的 `localStorage` 中。游戏代码不上传存档，也不加载第三方统计或字体。清除对应网站的数据会丢失进度。离线文件与线上站点的进度不会自动同步。

同一来源的网页可以访问同一份浏览器存储。使用公共托管服务时，访问日志由托管方管理。[GitHub Pages 的数据收集说明](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages#data-collection)

## 字形和构建

普通游戏的脚本、样式和 1,408 个原版字和署名专用的铍字的矢量笔画都已打包进 `index.html`。打开普通游戏后，阅读教材、切换章节和写证明都不需要再下载资源。只有完成档会额外读取 `debug/proofs.js`。

修改 `src/`、`content/` 或 `assets/letters.js` 后，在仓库根目录用 Python 3.9 或更高版本运行 `python build.py`，将重新生成的 `index.html` 和源码一并提交。直接游玩不需要 Python。

## GitHub Pages

仓库使用相对路径，可直接部署在 `/MFA_PYCW/`。在仓库的 **Settings → Pages** 选择 **Deploy from a branch**，选择 `main` 和 `/(root)` 后保存。仓库根目录包含 `.nojekyll`，不需要自定义构建工作流。详见 [GitHub Pages 发布来源配置](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)。

## 来源与致谢

题目、形式系统和教材改编自真强悍制作的《Prove You Can Win》。外星文字、字形及语料来自 Artless Games 的《Message From Aliens》。

本版由 berylliumcopper 改编。游戏内将真强悍的名字意译为 `real strong`，Artless Games 沿用原作署名 `artless game`，改编者署名使用铍和铜两个元素字。

本项目为非官方改编，原作内容和素材的权利归各自权利人所有。公开分发前请确认相关授权。
