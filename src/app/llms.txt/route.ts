import { llmsText } from '@/lib/search-infrastructure';
import { isSearchIndexable } from '@/lib/config';
export const dynamic = 'force-dynamic';
export function GET() {
  return new Response(llmsText(), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': isSearchIndexable() ? 'public, max-age=3600' : 'no-store',
      ...(!isSearchIndexable() ? { 'X-Robots-Tag': 'noindex, nofollow' } : {}),
    },
  });
}
