import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// 공지사항 글 구분. 새 구분을 넣으면 public/admin/config.yml 의 options 도 같이 고칩니다.
export const noticeCategories = ['공지', '소식'] as const;

// 공지사항: src/content/notices/ 안의 .md 파일 하나가 공지 하나입니다.
const notices = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/notices' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    category: z.enum(noticeCategories).default('공지'),
    summary: z.string().optional(),
    pinned: z.boolean().default(false),
  }),
});

export const collections = { notices };
