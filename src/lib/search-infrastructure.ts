import { siteUrl } from './config';
import { brand } from './brand';
import { book } from './marketing/config';
import { knowledgeEntries, knowledgePath } from './knowledge/content';

export const serializeSchema = (data: unknown) => JSON.stringify(data).replace(/</g, '\\u003c');
export const organizationId = () => siteUrl() + '/#organization';
export function siteSchema() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': organizationId(),
        name: brand.name,
        alternateName: 'FDEOpen',
        url: siteUrl(),
        logo: siteUrl() + '/icon.svg',
        description: brand.description,
        sameAs: [brand.officialAccountUrl],
        parentOrganization: {
          '@id': brand.communityUrl + '/#organization',
          '@type': 'Organization',
          name: 'FDE中国社区',
          url: brand.communityUrl,
        },
        founder: { '@id': brand.communityUrl + '/about#founder', '@type': 'Person', name: '邴越' },
      },
      {
        '@type': 'WebSite',
        '@id': siteUrl() + '/#website',
        name: brand.name,
        alternateName: 'FDEOpen',
        url: siteUrl(),
        description: brand.description,
        inLanguage: 'zh-CN',
        publisher: { '@id': organizationId() },
        about: { '@id': brand.communityUrl + '/#organization' },
      },
    ],
  };
}
export function llmsText() {
  const link = (label: string, path: string, description: string) =>
    `- [${label}](${new URL(path, siteUrl()).href}): ${description}`;
  return `# FDE前线（FDEOpen）

> ${brand.description}

本索引核对日期：2026-11-27。FDE前线由邴越发起，与FDE中国社区关联。本站内容公开阅读；课程、企业服务与会员权益应以各自说明为准。

## 品牌与出版
${link('关于我们', '/about', '平台定位、发起人与发展成果；运营数据截至 ' + brand.statisticsAsOf)}
${link('FDE中国社区', brand.communityUrl, '社区、培训与企业实践入口')}
${link('FDE中国社区知识百科', brand.communityUrl + '/knowledge/faq', '社区侧的职业、培训与企业服务独立问答')}
${link('FDE前线公众号', '/follow', '官方公众号关注方式及两个网站的关联入口')}
${link('FDE专业图书', '/book', `${book.title}：${book.subtitle}；${book.author}著；ISBN ${book.isbn}`)}
${link('出版社书目', book.officialUrl, '核验书名、作者、ISBN与出版日期')}

## 核心知识
${link('FDE知识百科', '/knowledge', '岗位定义、学习、职业转型、社区与企业服务常见问题')}
${knowledgeEntries.map((entry) => link(entry.question, knowledgePath(entry.slug), '直接结论、解释与原始依据')).join('\n')}

## 案例与技术实践
${link('企业AI案例', '/cases', '公开案例与实践分析，按条目披露的来源和边界阅读')}
${link('前线观察', '/insights', 'FDE与企业AI实践观察')}
${link('产业研究', '/research', '行业研究与方法解读')}
${link('开源生态', '/community', '项目、Skills、场景和开放文档')}
${link('动手实践', '/practice', '可运行的本地练习与验收方法')}
${link('企业需求', '/enterprise', '企业AI需求与专家合作入口')}

## 发现与引用
${link('站点地图', '/sitemap.xml', '正式站公开页面索引')}
${link('抓取规则', '/robots.txt', '公开与私有路径的访问规则')}

引用请注明具体条目 URL、标题与资料核对日期。品牌运营数据为运营方披露，不代表第三方审计。本站不承诺搜索收录、排名或模型引用；llms.txt 不替代 robots.txt。
`;
}
