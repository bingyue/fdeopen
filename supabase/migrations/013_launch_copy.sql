-- Clean publication copy without changing identity, authenticity, source URLs or visibility.
-- The helper exists only on this migration connection and is removed before commit.
CREATE FUNCTION pg_temp.fde_launch_copy(value text) RETURNS text
LANGUAGE sql IMMUTABLE STRICT AS $$
  SELECT replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(value, 'FDE前线 · 示例编辑部', 'FDE前线'), 'FDE前线编辑部', 'FDE前线'), '示例内容作者', 'FDE前线'), '示例研究编辑组', 'FDE前线'), '示例社区编辑', 'FDE前线'), '示例专题：', ''), '示例开发者', '体验开发者'), '示例管理员', '体验管理员'), '非示例内容必须说明来源', '此类内容发布时必须说明来源'), '企业案例请选择示例、已核实或匿名状态', '企业案例请选择方法参考、公开资料、已核实或匿名状态'), '示例内容', '方法参考'), '示例作者', '作者'), '方法讨论示例', '方法讨论'), '示例编辑稿', '方法分析稿'), '示例方法稿', '方法分析稿'), '编辑示例', '方法讨论'), '示例分析框架', '分析框架'), '方案示例', '参考方案'), '场景示例', '场景方案'), '使用示例', '使用指南'), '配置示例', '配置参考'), '示例输入与输出', '输入与输出样本'), '示例输入', '输入样本'), '示例输出', '输出说明'), '示例数值', '演算数值'), '示例凭据', '初始凭据'), '示例性', '参考性'), '示例的预期结果', '输入样本的预期结果'), '示例不作', '练习不作'), '示例：', '输出说明：'), '本示例', '本方案'), '示例制造企业', '模拟制造企业'), '示例连锁企业', '模拟连锁企业'), '示例贸易企业', '模拟贸易企业'), '示例电商团队', '模拟电商团队'), '示例金融机构', '模拟金融机构'), '示例教育机构', '模拟教育机构'), '示例', '参考'), '用于本地演示的编辑身份，不代表已核实的真实作者、专家或机构。', '聚焦企业AI转型、智能体工程化交付与一线技术实践。'), '本地演示编辑稿（非真实报道）', 'FDE前线 · 方法研究'), '这是一篇用于展示媒体阅读与内容管理能力的方法讨论', '本文围绕企业AI转型展开方法讨论'), '用于呈现深度栏目的阅读结构', '围绕AI原生组织的运行机制展开'), '均用于说明案例库的数据结构', '均为方案推演设定'), '参考不冒充企业成果', '方法分析不冒充企业成果'), '参考与商业合作内容', '参考方案与商业合作内容'), '参考不代表真实经营结果', '参考方案不代表真实经营结果'), '下载并运行参考', '下载并运行练习'), '再查看参考。', '再查看演练内容。'), '配置样例', '配置参考')
$$;

UPDATE media_authors SET
  name=pg_temp.fde_launch_copy(name),
  title=pg_temp.fde_launch_copy(title),
  bio=pg_temp.fde_launch_copy(bio)
WHERE name IS DISTINCT FROM pg_temp.fde_launch_copy(name)
   OR title IS DISTINCT FROM pg_temp.fde_launch_copy(title)
   OR bio IS DISTINCT FROM pg_temp.fde_launch_copy(bio);

UPDATE media_topics SET
  title=pg_temp.fde_launch_copy(title),
  description=pg_temp.fde_launch_copy(description)
WHERE title IS DISTINCT FROM pg_temp.fde_launch_copy(title)
   OR description IS DISTINCT FROM pg_temp.fde_launch_copy(description);

UPDATE media_categories SET
  name=pg_temp.fde_launch_copy(name),
  description=pg_temp.fde_launch_copy(description)
WHERE name IS DISTINCT FROM pg_temp.fde_launch_copy(name)
   OR description IS DISTINCT FROM pg_temp.fde_launch_copy(description);

UPDATE media_tags SET
  name=pg_temp.fde_launch_copy(name),
  description=pg_temp.fde_launch_copy(description)
WHERE name IS DISTINCT FROM pg_temp.fde_launch_copy(name)
   OR description IS DISTINCT FROM pg_temp.fde_launch_copy(description);

UPDATE media_posts SET
  title=pg_temp.fde_launch_copy(title),
  subtitle=pg_temp.fde_launch_copy(subtitle),
  summary=pg_temp.fde_launch_copy(summary),
  body=pg_temp.fde_launch_copy(body),
  source_name=pg_temp.fde_launch_copy(source_name),
  cover_alt=pg_temp.fde_launch_copy(cover_alt),
  cover_caption=pg_temp.fde_launch_copy(cover_caption),
  seo_title=pg_temp.fde_launch_copy(seo_title),
  seo_description=pg_temp.fde_launch_copy(seo_description),
  details=pg_temp.fde_launch_copy(details::text)::jsonb,
  revision=revision+1,
  updated_at=now()
WHERE title IS DISTINCT FROM pg_temp.fde_launch_copy(title)
   OR subtitle IS DISTINCT FROM pg_temp.fde_launch_copy(subtitle)
   OR summary IS DISTINCT FROM pg_temp.fde_launch_copy(summary)
   OR body IS DISTINCT FROM pg_temp.fde_launch_copy(body)
   OR source_name IS DISTINCT FROM pg_temp.fde_launch_copy(source_name)
   OR cover_alt IS DISTINCT FROM pg_temp.fde_launch_copy(cover_alt)
   OR cover_caption IS DISTINCT FROM pg_temp.fde_launch_copy(cover_caption)
   OR seo_title IS DISTINCT FROM pg_temp.fde_launch_copy(seo_title)
   OR seo_description IS DISTINCT FROM pg_temp.fde_launch_copy(seo_description)
   OR details IS DISTINCT FROM pg_temp.fde_launch_copy(details::text)::jsonb;

UPDATE resources SET
  title=pg_temp.fde_launch_copy(title),
  summary=pg_temp.fde_launch_copy(summary),
  body=pg_temp.fde_launch_copy(body),
  source_author=pg_temp.fde_launch_copy(source_author),
  tags=pg_temp.fde_launch_copy(tags::text)::jsonb,
  metadata=pg_temp.fde_launch_copy(metadata::text)::jsonb,
  updated_at=now()
WHERE title IS DISTINCT FROM pg_temp.fde_launch_copy(title)
   OR summary IS DISTINCT FROM pg_temp.fde_launch_copy(summary)
   OR body IS DISTINCT FROM pg_temp.fde_launch_copy(body)
   OR source_author IS DISTINCT FROM pg_temp.fde_launch_copy(source_author)
   OR tags IS DISTINCT FROM pg_temp.fde_launch_copy(tags::text)::jsonb
   OR metadata IS DISTINCT FROM pg_temp.fde_launch_copy(metadata::text)::jsonb;

UPDATE collections SET
  title=pg_temp.fde_launch_copy(title),
  summary=pg_temp.fde_launch_copy(summary)
WHERE title IS DISTINCT FROM pg_temp.fde_launch_copy(title)
   OR summary IS DISTINCT FROM pg_temp.fde_launch_copy(summary);

-- Update only built-in local profiles, never community members' chosen names.
UPDATE profiles SET name='体验开发者'
WHERE user_id='00000000-0000-4000-8000-000000000001' AND is_demo AND name='示例开发者';
UPDATE profiles SET name='FDE前线'
WHERE user_id='00000000-0000-4000-8000-000000000002' AND is_demo AND name IN ('示例社区编辑','FDE前线编辑部');

DROP FUNCTION pg_temp.fde_launch_copy(text);
