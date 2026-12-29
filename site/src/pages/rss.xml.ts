// 공지·소식 글의 RSS (https://hyuneng.co.kr/rss.xml). 글을 올리면 빌드할 때 자동으로 갱신됩니다.
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import company from '../data/company.json';

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const GET: APIRoute = async ({ site }) => {
  const base = site ?? new URL(company.domain);
  const url = (path: string) => new URL(path, base).href;
  const notices = (await getCollection('notices')).sort(
    (a, b) => b.data.date.getTime() - a.data.date.getTime(),
  );

  const items = notices.map((n) => {
    const link = url(`/notice/${n.id}/`);
    // 본문 안의 이미지·링크 주소를 전체 주소로 바꿈
    const html = (n.rendered?.html ?? '').replace(/(src|href)="\/(?!\/)/g, `$1="${url('/')}`);
    return `    <item>
      <title>${esc(n.data.title)}</title>
      <link>${esc(link)}</link>
      <guid isPermaLink="true">${esc(link)}</guid>
      <pubDate>${n.data.date.toUTCString()}</pubDate>
      <category>${esc(n.data.category)}</category>
      <description>${esc(html || n.data.summary || '')}</description>
    </item>`;
  });

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${esc(`${company.name} 공지사항`)}</title>
    <link>${url('/notice/')}</link>
    <description>${esc(`${company.name}의 공지와 소식`)}</description>
    <language>ko</language>
    <atom:link href="${url('/rss.xml')}" rel="self" type="application/rss+xml" />
${items.join('\n')}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
