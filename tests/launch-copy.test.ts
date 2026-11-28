import { readFile, readdir } from 'node:fs/promises';
import { randomUUID } from 'node:crypto';
import { PGlite } from '@electric-sql/pglite';
import { expect, it } from 'vitest';
import { liteAdapter, migrate } from '../src/lib/db';

it('cleans existing publication copy without changing provenance, links or editorial edits', async () => {
  const pg = new PGlite();
  const database = liteAdapter(pg);
  try {
    for (const file of (await readdir('supabase/migrations')).sort()) {
      if (!file.endsWith('.sql') || file === '002_rls.sql' || file >= '013_launch_copy.sql')
        continue;
      const sql = await readFile(`supabase/migrations/${file}`, 'utf8');
      for (const statement of sql.split(';')) if (statement.trim()) await database.query(statement);
      await database.query('INSERT INTO schema_migrations(version) VALUES($1)', [file]);
    }
    const owner = randomUUID(),
      author = randomUUID(),
      post = randomUUID(),
      resource = randomUUID();
    await database.query('INSERT INTO users(id) VALUES($1)', [owner]);
    await database.query(
      `INSERT INTO media_authors(id,slug,name,title,is_example)
       VALUES($1,'example-editor','FDE前线 · 示例编辑部','示例内容作者',true)`,
      [author],
    );
    await database.query(
      `INSERT INTO media_posts(id,owner_id,author_id,slug,channel,title,body,status,authenticity,source_url,verification_note,revision,details)
       VALUES($1,$2,$3,'preserved-slug','insights','保留运营标题','保留人工改稿。示例输入用于解释方法，不代表企业效果。','published','example',
       'https://example.com/?q=示例','内部核验示例原文',7,'{"company":"示例制造企业（非真实案例）","materials":"方案示例"}')`,
      [post, owner, author],
    );
    await database.query(
      `INSERT INTO media_topics(slug,title,description,published)
       VALUES('ai-transformation','企业 AI 转型进行时','示例专题：从工具采用到流程、组织与价值的系统变化。',true)`,
    );
    await database.query(
      `INSERT INTO resources(id,slug,kind,title,summary,category,tags,body,metadata,source_url,source_author,license,provenance,status)
       VALUES($1,'keep-resource','scenario','保留场景','保留摘要','制造业','["方案示例"]','方案示例，不代表已实施项目。',
       '{"output":"示例：引用手册。","nested":{"note":"示例输入"},"number":3,"enabled":true}',
       'https://example.com','FDE前线','MIT','editorial','published')`,
      [resource],
    );

    await migrate(database);
    const rows = await database.query('SELECT * FROM media_posts WHERE id=$1', [post]);
    expect(rows[0]).toMatchObject({
      slug: 'preserved-slug',
      title: '保留运营标题',
      status: 'published',
      authenticity: 'example',
      body: '保留人工改稿。输入样本用于解释方法，不代表企业效果。',
      source_url: 'https://example.com/?q=示例',
      verification_note: '内部核验示例原文',
      revision: 8,
      details: { company: '模拟制造企业（非真实案例）', materials: '参考方案' },
    });
    expect((await database.query('SELECT name,title,is_example FROM media_authors'))[0]).toEqual({
      name: 'FDE前线',
      title: 'FDE前线',
      is_example: true,
    });
    expect((await database.query('SELECT description FROM media_topics'))[0]).toMatchObject({
      description: '从工具采用到流程、组织与价值的系统变化。',
    });
    expect((await database.query('SELECT tags,metadata FROM resources'))[0]).toEqual({
      tags: ['参考方案'],
      metadata: {
        output: '输出说明：引用手册。',
        nested: { note: '输入样本' },
        number: 3,
        enabled: true,
      },
    });
    await migrate(database);
    expect(await database.query('SELECT * FROM media_posts WHERE id=$1', [post])).toEqual(rows);
  } finally {
    await pg.close();
  }
});
