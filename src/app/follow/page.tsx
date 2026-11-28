import Image from 'next/image';
import Link from 'next/link';
import { brand } from '@/lib/brand';
import { book } from '@/lib/marketing/config';
export const metadata = {
  title: '关注FDE前线｜公众号与官方知识入口',
  description: 'FDE前线微信公众号、FDEOpen开放知识平台、FDE中国社区与图书出版社的官方关联入口。',
  alternates: { canonical: '/follow' },
};
export default function FollowPage() {
  return (
    <div className="media-container media-page">
      <div className="channel-heading">
        <span className="media-eyebrow">FOLLOW FDE</span>
        <h1>关注FDE前线</h1>
        <p>从公众号阅读，到开放知识与技术实践。</p>
      </div>
      <div className="legal-copy">
        <h2>微信公众号：FDE前线</h2>
        <p>微信搜索“FDE前线”，或扫描下方二维码。桌面浏览器可能需要用微信打开公众号链接。</p>
        <Image
          src="/marketing/fde-frontline-wechat-qr.jpg"
          alt="FDE前线微信公众号二维码"
          width={258}
          height={258}
          unoptimized
        />
        <p>
          <a href={brand.officialAccountUrl}>打开公众号关注入口 →</a>
        </p>
        <h2>两个网站，各有侧重</h2>
        <p>
          <Link href="/about">FDE前线（FDEOpen）</Link>提供开放知识、案例与技术实践；
          <a href="https://fdechina.ai/about">FDE中国社区</a>
          连接学习、人才与企业AI落地。两个入口共同服务FDE实践者。
        </p>
        <div className="media-links">
          <Link href="/knowledge">FDE知识百科</Link>
          <a href="https://fdechina.ai/">FDE中国社区</a>
          <Link href="/book">FDE图书专题</Link>
          <a href={book.officialUrl}>出版社书目</a>
        </div>
        <p>
          图书：《{book.title}：{book.subtitle}》，{book.author}著，{book.publisher}出版。ISBN：
          {book.isbn}。
        </p>
      </div>
    </div>
  );
}
