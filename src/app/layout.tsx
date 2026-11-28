import type { Metadata } from 'next';
import { brand } from '@/lib/brand';
import { siteSchema, serializeSchema } from '@/lib/search-infrastructure';
import { Header, Footer } from '@/components/site';
import { FloatingTools } from '@/components/floating-tools';
import { currentUser } from '@/lib/auth';
import { isSearchIndexable, siteUrl } from '@/lib/config';
import './globals.css';
import './media.css';
import './onboarding.css';
import './floating-tools.css';
import './theme.css';
import './marketing.css';
import './navigation.css';
export const dynamic = 'force-dynamic';
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: { default: brand.title, template: '%s · FDE前线' },
  description: brand.description,
  openGraph: {
    title: brand.title,
    description: brand.description,
    type: 'website',
    locale: 'zh_CN',
    siteName: 'FDE前线',
  },
  twitter: { card: 'summary_large_image' },
  robots: { index: isSearchIndexable(), follow: isSearchIndexable() },
};
export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const user = await currentUser();
  return (
    <html lang="zh-CN">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeSchema(siteSchema()) }}
        />
        <Header user={user} />
        <main id="main">{children}</main>
        <Footer />
        <FloatingTools />
      </body>
    </html>
  );
}
