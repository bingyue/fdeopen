import Link from 'next/link';
import { notFound } from 'next/navigation';
import { findKnowledgeEntry, knowledgePath, knowledgeSources } from '@/lib/knowledge/content';
import { knowledgeMetadata, knowledgeSchema, serializeKnowledgeSchema } from '@/lib/knowledge/seo';

type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props) {
  const entry = findKnowledgeEntry((await params).slug);
  if (!entry) notFound();
  return knowledgeMetadata(entry);
}
export default async function KnowledgeDetail({ params }: Props) {
  const entry = findKnowledgeEntry((await params).slug);
  if (!entry) notFound();
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeKnowledgeSchema(knowledgeSchema(entry)) }}
      />
      <nav className="knowledge-breadcrumb" aria-label="面包屑">
        <Link href="/">首页</Link>
        <span aria-hidden="true">/</span>
        <Link href="/knowledge">知识百科</Link>
        <span aria-hidden="true">/</span>
        <span>{entry.category}</span>
      </nav>
      <header className="knowledge-hero knowledge-detail-hero">
        <span className="media-eyebrow">FDE KNOWLEDGE / {entry.category}</span>
        <h1>{entry.question}</h1>
        <div className="knowledge-meta">
          <Link href="/about">FDE前线</Link>
          <span>
            更新：<time dateTime={entry.updatedAt}>{entry.updatedAt}</time>
          </span>
        </div>
      </header>
      <div className="knowledge-layout">
        <article className="knowledge-body" aria-label={entry.question}>
          <section className="knowledge-answer" id="answer" aria-labelledby="answer-title">
            <h2 id="answer-title">简要回答</h2>
            <p>{entry.answer}</p>
          </section>
          <section id="explanation" aria-labelledby="explanation-title">
            <h2 id="explanation-title">详细解读</h2>
            {entry.sections.map((section) => (
              <section key={section.title}>
                <h3>{section.title}</h3>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </section>
            ))}
          </section>
          <section id="evidence" aria-labelledby="evidence-title">
            <h2 id="evidence-title">参考资料</h2>
            <ol className="knowledge-evidence">
              {entry.evidence.map(({ source, statement }) => {
                const reference = knowledgeSources[source];
                return (
                  <li key={source}>
                    <a href={reference.url}>{reference.title} ↗</a>
                    <p>{statement}</p>
                    <small>{reference.publisher}</small>
                  </li>
                );
              })}
            </ol>
          </section>
          <section id="links" aria-labelledby="links-title">
            <h2 id="links-title">相关链接</h2>
            <ul className="knowledge-links">
              {entry.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>
                    {link.label} <span aria-hidden="true">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </article>
        <aside className="knowledge-aside">
          <nav aria-label="本页目录">
            <strong>本页内容</strong>
            <a href="#answer">01 · 简要回答</a>
            <a href="#explanation">02 · 详细解读</a>
            <a href="#evidence">03 · 参考资料</a>
            <a href="#links">04 · 相关链接</a>
          </nav>
          <div className="knowledge-next">
            <strong>继续了解</strong>
            {entry.related.map((slug) => {
              const related = findKnowledgeEntry(slug)!;
              return (
                <Link key={slug} href={knowledgePath(slug)}>
                  {related.question}
                </Link>
              );
            })}
            <Link href="/knowledge">全部常见问题 →</Link>
          </div>
        </aside>
      </div>
    </>
  );
}
