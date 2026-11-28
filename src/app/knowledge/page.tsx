import Link from 'next/link';
import { knowledgeEntries, knowledgePath } from '@/lib/knowledge/content';
import { knowledgeMetadata, knowledgeSchema, serializeKnowledgeSchema } from '@/lib/knowledge/seo';

export const metadata = knowledgeMetadata();
const latestUpdate = knowledgeEntries
  .map((entry) => entry.updatedAt)
  .sort()
  .at(-1);
export default function KnowledgeIndex() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeKnowledgeSchema(knowledgeSchema()) }}
      />
      <nav className="knowledge-breadcrumb" aria-label="面包屑">
        <Link href="/">首页</Link>
        <span aria-hidden="true">/</span>
        <span>知识百科</span>
      </nav>
      <header className="knowledge-hero">
        <span className="media-eyebrow">FDE KNOWLEDGE / 常见问题</span>
        <h1>
          FDE 知识百科<span>。</span>
        </h1>
        <p>了解 FDE 的工作、学习方法与职业发展，查找社区、图书和企业服务资源。</p>
        <div className="knowledge-meta">
          <span>{knowledgeEntries.length} 个常见问题</span>
          <Link href="/about">FDE前线</Link>
          <span>
            更新：<time dateTime={latestUpdate}>{latestUpdate}</time>
          </span>
        </div>
      </header>
      <nav className="knowledge-categories" aria-label="按主题浏览">
        {['岗位认知', '社区生态', '学习成长', '企业实践'].map((category, index) => (
          <a key={category} href={`#topic-${index}`}>
            {category}
            <span>{knowledgeEntries.filter((entry) => entry.category === category).length}</span>
          </a>
        ))}
      </nav>
      {['岗位认知', '社区生态', '学习成长', '企业实践'].map((category, index) => (
        <section
          className="knowledge-topic"
          id={`topic-${index}`}
          key={category}
          aria-labelledby={`heading-${index}`}
        >
          <h2 id={`heading-${index}`}>
            <span>0{index + 1}</span>
            {category}
          </h2>
          <div className="knowledge-grid">
            {knowledgeEntries
              .filter((entry) => entry.category === category)
              .map((entry) => (
                <article className="knowledge-card" key={entry.slug}>
                  <h3>
                    <Link href={knowledgePath(entry.slug)}>{entry.question}</Link>
                  </h3>
                  <p>{entry.answer}</p>
                  <Link className="knowledge-read" href={knowledgePath(entry.slug)}>
                    阅读全文 <span aria-hidden="true">→</span>
                  </Link>
                </article>
              ))}
          </div>
        </section>
      ))}
      <aside className="knowledge-policy">
        <h2>从实践包开始</h2>
        <p>
          选一个熟悉的业务问题，运行代码、修改输入，再检查结果怎样变化。FDE前线的实践包包含操作步骤、样本数据和验收清单，可以直接用于入门练习。
        </p>
        <Link href="/practice">选择一个实践项目 →</Link>
      </aside>
    </>
  );
}
