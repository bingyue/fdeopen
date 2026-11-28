# FDE 知识百科维护

入口 `/knowledge`，条目 `/knowledge/<slug>`。内容保存在 `src/lib/knowledge/content.ts`，所有正文由 Server Components 输出，不依赖客户端请求或数据库内容导入。

每个条目包含简要回答、详细解读、参考资料与相关链接。正文发生实质修改时更新对应的 `updatedAt`，页面显示“更新”；仅构建或访问页面时不要刷新日期。修改事实时核对第一手来源，课程安排及会员状态变化后需复核相关条目。

面向读者直接回答问题，使用具体的职责、操作步骤与资源介绍。编辑核对过程留在维护记录中，避免把“本站整理建议”“品牌自述”“不等同于职业资格认证”等与问题无关的自我说明插入正文。组织关系写清平台名称与职责，书籍关联写清作者身份；尚未开放的服务不写成已开放，也不在百科中引导购买占位方案。原始来源链接、技术条件与有助于决策的信息继续保留。

`seo.ts` 从同一内容生成 Metadata、FAQPage、Article、BreadcrumbList 和 Sitemap 项，避免结构化答案与正文不一致。目录使用 CollectionPage / ItemList，FAQ 标记只放在独立问题页。JSON-LD 必须通过安全序列化函数输出。

正式模式会在主 Sitemap 中包含目录和全部条目，并沿用全站允许公开页面抓取的 robots 配置。demo 模式保留 noindex、robots 禁止抓取和空 Sitemap，防止本地或测试站被收录。结构化数据和 Sitemap 提供理解、发现入口，不保证搜索收录、排名、FAQ 富结果或 AI 引用。

全站通用加载占位已移除，防止百科和文章正文隐藏在需要 JavaScript 切换的流式加载容器中。增加全局 Suspense/loading 时需运行无 JavaScript 可见性回归。

验证：`vitest run tests/knowledge.test.ts`；生产构建及 standalone 准备后运行 `playwright test tests/e2e/knowledge.spec.ts`。后者检查 8 个条目的无 JavaScript 可见性、JSON-LD 正文一致性、canonical、未知 URL 的 404、窄屏与无障碍。
