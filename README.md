# 千年人格图鉴 v0.7.0｜免支付直接体验版

本版本取消支付等待、支付验证和手动授权。任何访客打开网站时，都会自动获得当前浏览器标签页会话内的 3 次免费体验。

## 文件结构

```text
index.html
styles.css
app.js
scoring-engine.js
README.md
```

## Cloudflare Pages（GitHub 集成）配置

- Framework preset：None
- Production branch：`main`
- Root directory：留空
- Build command：`exit 0`（若界面允许留空，也可以留空）
- Build output directory：`.`

将以上网页文件放在 GitHub 仓库根目录，Cloudflare Pages 即可直接部署。确保 `index.html` 位于仓库根目录。

## 免费体验规则

- 每个新标签页会话自动获得 3 次测试额度。
- 完成一份测试扣除一次额度。
- 刷新页面不清除剩余次数和未完成答题进度。
- 关闭标签页后，当前会话及剩余次数清除。
- 再次打开网站会重新获得 3 次体验额度。
- 不需要支付、账号、邮箱或登录。
- 保留不限 / 男性人物 / 女性人物匹配范围，18 道题、18 位人物、结果海报和好友分享。

## 重要说明

这是公开免费体验版，不是付费核销系统。次数状态保存在浏览器 `sessionStorage`，适合公开试玩、产品演示和收集反馈；用户可以通过浏览器开发者工具修改前端状态，也可能通过复制标签页等方式绕过轻量限制。不要将此版本用于证明用户已付款或保护付费权益。
