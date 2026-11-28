import Link from 'next/link';
import Image from 'next/image';
import { brand } from '@/lib/brand';
import { siteUrl } from '@/lib/config';
import { FounderProfile, EcosystemLinks } from '@/components/marketing/promos';
import { purchaseReady } from '@/lib/marketing/config';
import './about.css';

const communityPhotos = [
  {
    title: '城市线下交流',
    caption: '腾讯云 WorkBuddy 开发者沙龙 · 北京站',
    src: '/about/workbuddy-beijing-community.png',
    alt: '腾讯云 WorkBuddy 北京站开发者沙龙，参会者与嘉宾在会场集体合影',
    width: 1536,
    height: 1024,
    watermark: false,
  },
  {
    title: '专家技术分享',
    caption: '邴越分享 FDE 企业 AI 交付流程与案例',
    src: '/about/workbuddy-fde-sharing.png',
    alt: '邴越在 WorkBuddy 开发者沙龙分享 FDE 企业 AI 交付流程，台下多排听众参与学习',
    width: 1536,
    height: 1024,
    watermark: false,
  },
  {
    title: '企业AI实践',
    caption: 'FDE 线下实战与课堂交流',
    src: '/about/fde-training-classroom.png',
    alt: 'FDE 训练营课件中的线下交流现场，多排学员在阶梯教室参与学习',
    width: 1800,
    height: 1013,
    watermark: true,
  },
];

export const metadata = {
  title: '关于我们｜FDE前线与FDE中国社区开放知识平台',
  description:
    'FDEOpen 是 FDE中国社区的开放知识与技术实践平台，汇聚企业AI案例、图书方法、专家导师与城市共建力量。了解FDE前线的品牌成果与社区实践。',
  alternates: { canonical: '/about' },
};
export default function About() {
  return (
    <div className="media-container media-page">
      <div className="channel-heading">
        <span className="media-eyebrow">ABOUT US</span>
        <h1>
          开放知识，连接实践<i>。</i>
        </h1>
        <p>FDE前线 · FDE中国社区开放知识与技术实践平台</p>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'AboutPage',
            name: '关于FDE前线与FDE中国社区',
            url: siteUrl() + '/about',
            description: metadata.description,
            about: {
              '@type': 'Organization',
              '@id': siteUrl() + '/#organization',
              name: 'FDE前线',
              alternateName: 'FDEOpen',
              url: siteUrl(),
              founder: { '@type': 'Person', name: '邴越' },
              knowsAbout: ['FDE', '企业AI落地', '智能体工程化交付', '开放知识', '技术实践'],
            },
          }).replace(/</g, '\u003c'),
        }}
      />
      <section className="about-impact" aria-labelledby="impact-title">
        <span className="media-eyebrow">COMMUNITY IMPACT</span>
        <h2 id="impact-title">让知识走向实践，让实践成为共同资产</h2>
        <p>
          FDEOpen 是
          FDE中国社区的开放知识与技术实践平台。FDE前线以专业出版、企业AI案例与技术实践连接学习者、工程师和企业，共同沉淀可复用的交付经验。
        </p>
        <div className="about-stats">
          {brand.statistics.map(([value, label]) => (
            <article key={label}>
              <strong>{value}</strong>
              <span>{label}</span>
            </article>
          ))}
        </div>
      </section>
      <section className="about-impact" aria-labelledby="journey-title">
        <span className="media-eyebrow">OUR JOURNEY</span>
        <h2 id="journey-title">品牌发展与实践成果</h2>
        <p>从2026年6月社区上线开始，持续连接知识出版、技术实践与企业交付。</p>
        <ol className="about-journey">
          {[
            [
              '2026-06',
              '社区上线',
              '开放知识与企业AI案例',
              '以FDE前线为知识入口，沉淀企业AI案例、前线观察与开源技术实践，支持从理解方法到动手验证。',
            ],
            [
              '2026-07',
              '社区连接',
              '全国城市线下活动',
              '通过城市交流、技术分享与实践讨论连接本地FDE实践者。全国12个FDE城市合伙人共同推进线下连接与区域交流。',
            ],
            [
              '2026-09',
              '企业实践',
              '企业AI培训与落地实践',
              '围绕企业真实业务问题组织知识学习与实践交流，关注需求识别、原型验证、评测与生产交付，让培训与落地相互衔接。',
            ],
            [
              '2026-10',
              '专业协作',
              '专家与导师团队建设',
              '连接100位企业AI落地专家，围绕场景分析、技术实践与经验分享建设专家和导师协作网络。',
            ],
            [
              '2026-11',
              '专业出版',
              '《FDE前线部署工程师》',
              '邴越著，清华大学出版社出版，副标题为“企业AI转型与智能体工程化交付”。图书销量达到5000+册，将业务发现、技术验证与工程化交付组织为系统方法。',
            ],
            [
              '2026-11',
              '持续共建',
              '城市合作伙伴与社区共建计划',
              '连接城市伙伴、企业实践者与技术贡献者，共建开放资料、案例解读与实战项目，让一线经验持续回到社区。',
            ],
          ].map(([date, stage, title, description]) => (
            <li key={title}>
              <span>
                <time dateTime={date}>
                  {date.slice(0, 4)}年{Number(date.slice(5))}月
                </time>
                {' · '}
                {stage}
              </span>
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ol>
        <div className="media-links">
          <Link href="/knowledge">FDE知识百科与常见问题 →</Link>
          <Link href="/follow">关注FDE前线公众号 →</Link>
          <Link href="/book">了解FDE图书 →</Link>
          <Link href="/collections/hundred-builds">参与开放共建 →</Link>
        </div>
      </section>
      <section className="about-impact" aria-labelledby="photos-title">
        <span className="media-eyebrow">COMMUNITY MOMENTS</span>
        <h2 id="photos-title">城市活动与实践现场</h2>
        <p>从城市交流、专家分享，到企业AI实战学习，记录FDE实践者相聚的现场。</p>
        <div className="about-photos">
          {communityPhotos.map((photo) => (
            <figure key={photo.src}>
              <div className="about-photo-frame">
                <div className="about-photo-image">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    width={photo.width}
                    height={photo.height}
                    sizes="(max-width: 800px) 100vw, (max-width: 1280px) 33vw, 400px"
                  />
                  {photo.watermark && (
                    <span className="about-photo-watermark" aria-hidden="true">
                      FDE前线 <i>|</i> FDE中国 FDEChina.ai
                    </span>
                  )}
                </div>
              </div>
              <figcaption>
                <h3>{photo.title}</h3>
                <p>{photo.caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
      <section className="about-impact" aria-labelledby="partners-title">
        <span className="media-eyebrow">PARTNERS</span>
        <h2 id="partners-title">连接专业力量，共建开放生态</h2>
        <p>合作伙伴包括</p>
        <div className="about-partners">
          {['中国计算机学会', '中国通信工业协会', '腾讯云开发者社区'].map((name) => (
            <span key={name}>{name}</span>
          ))}
        </div>
      </section>
      <div className="legal-copy">
        <h2 id="frontline">在技术与业务的交汇处</h2>
        <p>
          FDE前线关注企业 AI 转型、智能体产业、AI Native
          组织与管理变革。通过前线观察、企业案例与产业研究，让企业决策者和一线实践者理解正在发生的变化。
        </p>
        <h2>用证据建立可信度</h2>
        <p>
          我们重视来源、核验与表达边界。编辑观点不冒充统计结论，方法分析不冒充企业成果，商业合作不混同独立报道。匿名内容保留核验依据，公开范围尊重受访者和企业授权。
        </p>
        <FounderProfile />
        <section className="about-founder" aria-label="一线经历">
          <h3>一线经历与专业实践</h3>
          <ul className="about-founder-experience">
            <li>曾任职阿里巴巴 / 美团点评 / 快手技术专家</li>
            <li>曾服务新华网、埃森哲中国、用友软件企业数字化转型</li>
            <li>清华大学出版社《FDE前线部署工程师：企业AI转型与智能体工程化交付》作者</li>
            <li>中国通信工业协会人工智能领域专家</li>
            <li>腾讯云架构师同盟专家</li>
          </ul>
        </section>
        <h2>从开放知识，到实践生态</h2>
        <p>
          开放社区是 FDE前线的实践入口，连接开源项目、技能与企业交付。
          你可以在社区维护资料、收藏资源、参与讨论与共创。
        </p>
        <div className="media-links">
          <Link href="/community">开放社区</Link>
          <Link href="/developers">专家与开发者</Link>
          <Link href="/enterprise">企业需求</Link>
          <Link href="/build">开源共创</Link>
        </div>
        <h2>知识出版与开放实践</h2>
        <p>
          以专业图书构建系统方法，以Awesome-FDE沉淀免费交付指南，以FDE中国社区连接实践者。年度实战社群由FDE中国社区组织会员经营，知识星球承载首期购买与内容。
          {!purchaseReady() && '社群目前为方案预览。'}
          人才培养由51FDE连接，企业服务从真实业务需求出发。
        </p>
        <EcosystemLinks />
        <h2 id="learning">专业成长与产业协作</h2>
        <p>
          学习、培训、企业诊断与人才合作作为生态连接入口。我们优先公开可阅读、可复核的经验；具体服务与安排由合作双方确认。
        </p>
        <h2>长期共建</h2>
        <p>
          100 个企业 AI
          开源实战项目是社区的长期共建目标，不是对已经完成数量的声明。现有开放资料可以从原社区继续访问。
        </p>
        <Link href="/collections/hundred-builds">查看共建计划 →</Link>
      </div>
    </div>
  );
}
