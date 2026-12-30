# TongLi98.github.io

Tong Li 的个人网站：https://tongli98.github.io/

基于 [Magic UI Portfolio](https://github.com/magicuidesign/portfolio) 模板（MIT 许可，见 `LICENSE`）。

- `source/`：网站源码。文字内容都在 `source/src/data/resume.tsx`，头像是 `source/public/me.jpg`。
- 根目录的其他文件是构建结果，由 GitHub Pages 直接发布，不要手动修改。

## 更新网站

```bash
cd source
npx pnpm@10 install
npx pnpm@10 build
```

然后用 `source/out/` 的内容替换根目录里的构建结果（保留 `source/`、`.nojekyll`、`README.md`、`LICENSE` 和 `.gitignore`），提交并推送到 `main`。
