export type KnowledgeEntry = {
  slug: string;
  question: string;
  category: string;
  answer: string;
  sections: { title: string; paragraphs: string[] }[];
  evidence: { source: string; statement: string }[];
  links: { label: string; href: string }[];
  related: string[];
  updatedAt: string;
};

// Keep reference links separate from reader-facing answers.
export const knowledgeSources: Record<string, { title: string; url: string; publisher: string }> = {
  palantir: {
    title: 'Forward Deployed Software Engineer · 官方岗位说明',
    url: 'https://jobs.lever.co/palantir/7ea66860-ae93-4139-9388-b7284cb33f37',
    publisher: 'Palantir',
  },
  china: { title: 'FDE中国社区', url: 'https://fdechina.ai/', publisher: 'FDE中国社区' },
  join: {
    title: '加入 FDE中国社区',
    url: 'https://fdechina.ai/community/join',
    publisher: 'FDE中国社区',
  },
  training: {
    title: 'FDE学院 · 实战训练营',
    url: 'https://fdechina.ai/learn',
    publisher: 'FDE中国社区',
  },
  enterprise: {
    title: '企业 AI 落地服务',
    url: 'https://fdechina.ai/enterprise',
    publisher: 'FDE中国社区',
  },
  datawhale: {
    title: 'Datawhale 开源组织与学习项目',
    url: 'https://github.com/datawhalechina',
    publisher: 'Datawhale',
  },
  agents: {
    title: 'AI Agents Course · 课程介绍',
    url: 'https://huggingface.co/learn/agents-course/en/unit0/introduction',
    publisher: 'Hugging Face',
  },
  book: {
    title: '《FDE前线部署工程师：企业AI转型与智能体工程化交付》图书详情',
    url: 'https://www.tup.com.cn/booksCenter/book_11842501.html',
    publisher: '清华大学出版社',
  },
  engineering: {
    title: 'AI Engineering · 图书详情',
    url: 'https://www.oreilly.com/library/view/ai-engineering/9781098166298/',
    publisher: 'O’Reilly',
  },
};

export const knowledgeEntries: KnowledgeEntry[] = [
  {
    slug: 'what-is-fde',
    question: '什么是FDE前线部署工程师？',
    category: '岗位认知',
    updatedAt: '2026-11-28',
    answer:
      'FDE 是 Forward Deployed Engineer 的缩写，中文称“前线部署工程师”。FDE 深入客户业务现场，梳理需求、编写软件，并负责应用的部署和迭代。在企业 AI 项目中，这一角色需要把模型、数据和现有系统接到业务流程中，让一线人员能够使用，并持续改进应用效果。',
    sections: [
      {
        title: 'FDE 的日常工作',
        paragraphs: [
          '接到“用 AI 提效”的需求后，FDE 会先跟业务人员一起看流程：谁在处理任务，信息从哪里来，哪些步骤反复出错，完成一次任务要花多久。弄清这些问题，才能决定采用知识检索、智能体、规则引擎，还是直接改进现有软件。',
          '方案确定后，FDE 继续参与编码、系统集成、测试和上线。客户使用中的反馈会回到开发过程，推动功能调整和产品改进。这份工作需要工程能力，也需要把技术问题讲清楚、把业务需求问具体。',
        ],
      },
      {
        title: '企业 AI 项目怎样交付',
        paragraphs: [
          '以客服知识助手为例，可以先整理客服经常查找的资料和问题，记录人工处理时间，再搭建检索与问答原型。用真实任务检查回答是否有依据、员工能否看到相应资料，随后安排小范围试用，收集错误和使用反馈。',
          '交付时，团队需要留下可运行的应用、评测记录、部署步骤和运维文档，并明确数据更新、异常处理与后续维护由谁负责。业务负责人参与验收，工程团队负责系统运行，双方一起决定下一轮改进。',
        ],
      },
    ],
    evidence: [
      {
        source: 'palantir',
        statement: 'Palantir 的 FDSE 岗位将客户协作、问题分析和软件工程列为主要职责。',
      },
    ],
    links: [
      {
        label: '从一个本地实践包开始',
        href: '/practice',
      },
      {
        label: '阅读企业案例',
        href: '/cases',
      },
    ],
    related: ['fde-career-transition', 'fde-books'],
  },
  {
    slug: 'fde-communities-in-china',
    question: '国内有哪些FDE专业社区？',
    category: '社区生态',
    updatedAt: '2026-11-28',
    answer:
      '国内关注 FDE 与企业 AI 交付的专业社区，可以从 FDE中国社区（FDEChina.ai）了解。社区连接工程师、企业和学习者，提供案例交流、实战培训与企业服务入口；FDEOpen 是其中的开放知识与技术实践平台。学习编程、数据处理和 AI 基础时，还可以使用 Datawhale 的开源学习资源。',
    sections: [
      {
        title: 'FDE中国社区与开放知识平台',
        paragraphs: [
          'FDE中国社区围绕企业 AI 项目组织交流，话题包括需求分析、技术选型、交付验收和上线后的运营。工程师可以交流项目经验，企业可以提出业务问题，学习者可以查找培训与实践资源。',
          'FDEOpen 以 FDE前线品牌提供知识百科、企业案例、图书介绍、开源项目和实践包。想先了解 FDE 的工作方法，可以从百科和案例开始；有了具体问题，再通过社区参与讨论。',
        ],
      },
      {
        title: '怎样选择适合自己的社区',
        paragraphs: [
          '先看自己需要解决什么问题。准备转型，可以关注作品点评和项目实践；已经承担交付工作，可以寻找同行讨论系统集成、评测和维护；正在推进企业项目，则更需要行业经验和服务团队。',
          '阅读近期文章、参加一次活动，或带着项目问题加入讨论，能帮助你判断社区是否适合自己。需要补充 Python、数据分析或 AI 基础时，Datawhale 的开源学习项目也可以搭配使用。',
        ],
      },
    ],
    evidence: [
      {
        source: 'china',
        statement: 'FDE中国社区官网设有案例、知识、Skills、人才发展与企业服务入口。',
      },
      {
        source: 'datawhale',
        statement: 'Datawhale 的 GitHub 组织收录 AI 与数据领域的开源学习项目。',
      },
    ],
    links: [
      {
        label: 'FDEOpen 平台定位',
        href: '/about',
      },
      {
        label: '浏览开放资源',
        href: '/community',
      },
    ],
    related: ['what-is-fdechina', 'join-fdechina'],
  },
  {
    slug: 'what-is-fdechina',
    question: 'FDE中国社区是什么？',
    category: '社区生态',
    updatedAt: '2026-11-28',
    answer:
      'FDE前线·FDE中国社区由邴越发起，聚焦 FDE 人才成长、企业 AI 转型与智能体工程化交付。社区通过知识分享、案例交流、实战培训和城市活动连接工程师与企业。FDEChina.ai 是社区官网，FDEOpen.com 是开放知识与技术实践平台，提供知识百科、企业案例、图书内容和开源实践资源。',
    sections: [
      {
        title: '在社区可以做什么',
        paragraphs: [
          '学习者可以了解 FDE 的工作内容，阅读案例、学习方法，并通过实践包完成第一次练习。工程师可以交流技术选型、系统集成和项目交付经验，也可以参与开源共建。',
          '企业可以围绕具体业务场景寻找专家，沟通 AI 诊断、内训和项目试点。城市线下活动为本地实践者提供面对面交流的机会，技术分享则帮助参与者了解项目中的做法与问题。',
        ],
      },
      {
        title: 'FDE前线、FDEOpen 与 FDE中国的关系',
        paragraphs: [
          'FDE中国社区负责连接人才、企业需求与社区活动。FDE前线是开放知识内容的品牌，FDEOpen.com 是这些内容与实践资源的网站入口。',
          '在 FDE前线，你可以阅读企业 AI 案例和前线观察，查找《FDE前线部署工程师》的图书介绍，也可以进入开源项目、Skills 和动手实践栏目，把阅读中的方法用到自己的项目里。',
        ],
      },
    ],
    evidence: [
      {
        source: 'china',
        statement: 'FDE中国社区官网提供社区介绍、企业案例、学习资源和活动服务入口。',
      },
    ],
    links: [
      {
        label: '关于 FDE前线与平台定位',
        href: '/about',
      },
      {
        label: 'FDE中国官网',
        href: 'https://fdechina.ai/',
      },
      {
        label: '开放知识与资源',
        href: '/community',
      },
    ],
    related: ['fde-communities-in-china', 'join-fdechina'],
  },
  {
    slug: 'fde-training-and-learning',
    question: '国内有哪些FDE培训与学习资源？',
    category: '学习成长',
    updatedAt: '2026-11-28',
    answer:
      '学习 FDE 可以结合系统阅读、动手练习和项目交流。FDE中国社区的实战训练营侧重企业 AI 交付，《FDE前线部署工程师》梳理业务分析与工程方法，FDEOpen 提供开源资源和本地实践包。编程与数据基础可以通过 Datawhale 补充，智能体开发可以配合 Hugging Face Agents Course 学习。',
    sections: [
      {
        title: '按当前能力选择学习资源',
        paragraphs: [
          '刚开始了解 FDE，可以先读新手指南和图书，熟悉需求分析、原型开发、评测与交付的过程。已经具备开发经验，可以直接选择一个实践包，运行代码、修改输入，再检查结果怎样变化。',
          '想通过课堂完成项目练习，可以查看 FDE中国社区的训练营课程、时间和报名信息。基础较弱时，先用 Datawhale 的开源项目练习编程与数据处理，再通过 Hugging Face Agents Course 学习智能体的构建方法。',
        ],
      },
      {
        title: '把学习变成一份完整作品',
        paragraphs: [
          '选一个熟悉的业务问题，写清使用者、现有处理方式和改进目标。接着做出可以运行的原型，准备一组测试任务，记录正常结果和失败情况，最后整理部署与维护文档。',
          '参加培训时，重点了解项目练习占多少时间、导师如何反馈、课后怎样继续迭代。保留每轮修改的记录，并把课堂项目放回自己的工作场景里检验，学习才会逐步转化为交付经验。',
        ],
      },
    ],
    evidence: [
      {
        source: 'training',
        statement: 'FDE中国社区培训页面提供实战训练营的课程与报名信息。',
      },
      {
        source: 'agents',
        statement: 'Hugging Face Agents Course 提供智能体课程和配套实践内容。',
      },
      {
        source: 'datawhale',
        statement: 'Datawhale 提供可用于编程、数据处理与 AI 学习的开源项目。',
      },
    ],
    links: [
      {
        label: '查看当期 FDE 培训信息',
        href: 'https://fdechina.ai/learn',
      },
      {
        label: 'FDE 新手指南',
        href: '/start',
      },
      {
        label: '本地实践包',
        href: '/practice',
      },
    ],
    related: ['fde-career-transition', 'fde-books'],
  },
  {
    slug: 'fde-career-transition',
    question: 'FDE工程师如何实现职业转型？',
    category: '学习成长',
    updatedAt: '2026-11-28',
    answer:
      '转型 FDE，可以从已有的工程或行业经验出发，完成一个有明确业务目标的小项目。开发者需要加强需求访谈和业务分析，产品、咨询与行业人员需要补齐编程、数据处理和系统集成能力。作品集应呈现问题如何定义、方案如何实现、结果如何验证，以及应用上线后怎样维护。',
    sections: [
      {
        title: '先找到自己的能力起点',
        paragraphs: [
          '开发与算法人员通常熟悉实现过程，可以多练习业务访谈、需求取舍和验收沟通。产品、咨询与行业人员熟悉场景，需要进一步掌握接口调用、数据处理、应用部署和故障排查。',
          '已有的行业积累可以直接用在选题上。熟悉制造业，就从报价、设备知识或质量记录中找问题；熟悉零售，可以关注门店知识与运营流程。场景越熟悉，越容易找到可以观察和验证的改进点。',
        ],
      },
      {
        title: '用一个项目展示交付能力',
        paragraphs: [
          '知识检索、工单分流和报价校验都适合拆成范围较小的练习。使用公开或脱敏数据，先记录原有处理方式，再实现一个版本，比较处理时间、错误率或人工复核工作量。',
          '作品集里放上 README、运行环境、样本数据、设计取舍、测试结果和部署步骤。写清自己负责的部分，也记录遇到的失败和调整过程。项目中的权限配置、异常处理和运行成本，都是岗位交流时值得展开的内容。',
        ],
      },
      {
        title: '准备项目讲解与岗位沟通',
        paragraphs: [
          '讲项目时，按问题、方案、验证和改进的顺序展开。准备一次可以现场运行的演示，并说明如何处理常见故障。对照目标岗位的要求补齐薄弱环节，也可以通过开源共创和同行交流获取反馈。',
        ],
      },
    ],
    evidence: [
      {
        source: 'palantir',
        statement:
          'Palantir 的 FDSE 岗位要求包含工程背景、编程能力，以及与客户共同分析和解决问题的能力。',
      },
    ],
    links: [
      {
        label: '完成知识助手验收练习',
        href: '/practice/knowledge-eval',
      },
      {
        label: '参与开源共创',
        href: '/build',
      },
      {
        label: '新手实践路线',
        href: '/start',
      },
    ],
    related: ['what-is-fde', 'fde-training-and-learning'],
  },
  {
    slug: 'find-fde-experts',
    question: '企业如何寻找FDE专家与AI落地服务？',
    category: '企业实践',
    updatedAt: '2026-11-28',
    answer:
      '企业寻找 FDE 专家，可以先整理业务需求，再通过专业社区和企业服务团队对接。FDEOpen 提供企业需求入口，FDE中国社区提供 AI 诊断、内训、场景共创与 PoC 服务。沟通时重点了解团队的相关项目经验、实际交付人员和维护方式，再用小范围试点评估方案是否适合自己的业务。',
    sections: [
      {
        title: '把需求写到具体流程上',
        paragraphs: [
          '说明谁在使用系统、任务多久发生一次、目前如何处理，以及最想改善哪个环节。把现有软件、可用数据、预算和时间安排一起列出来，服务团队才能判断工作量和技术路线。',
          '知识助手需要明确资料来源、访问权限和更新方式；报价系统需要明确价格规则、审批责任和异常处理。第一轮沟通就把这些信息带上，比只提出“希望 AI 提效”更容易形成可执行的方案。',
        ],
      },
      {
        title: '看相近经验，再做小范围试点',
        paragraphs: [
          '请团队讲解一个相近项目：当时遇到了什么问题，哪些人负责实现，怎样验收，上线后出现过什么故障。结合演示和交付文档，了解团队的实际工作方式。',
          '试点前约定测试任务、验收指标、运行成本和人工复核环节。通过试点后，再安排系统接入和推广；交接时落实代码、数据、账号与维护责任，方便企业后续运营。',
        ],
      },
    ],
    evidence: [
      {
        source: 'enterprise',
        statement: 'FDE中国社区企业服务覆盖 AI 诊断、企业内训、场景共创、PoC 与项目陪跑。',
      },
    ],
    links: [
      {
        label: '提交企业需求',
        href: '/enterprise',
      },
      {
        label: '申请企业 AI 诊断',
        href: '/enterprise?type=diagnosis',
      },
      {
        label: '阅读公开企业案例',
        href: '/cases',
      },
    ],
    related: ['what-is-fde', 'what-is-fdechina'],
  },
  {
    slug: 'fde-books',
    question: 'FDE领域有哪些专业书籍？',
    category: '学习成长',
    updatedAt: '2026-11-28',
    answer:
      'FDE 领域的中文专业书籍可以阅读邴越著、清华大学出版社出版的《FDE前线部署工程师：企业AI转型与智能体工程化交付》，ISBN 为 9787302729556。这本书围绕企业 AI 转型与工程交付展开。希望进一步学习 AI 应用开发，也可以搭配阅读 Chip Huyen 的《AI Engineering》。',
    sections: [
      {
        title: '《FDE前线部署工程师》',
        paragraphs: [
          '本书由清华大学出版社于 2026 年 11 月出版，作者邴越是 FDE前线·FDE中国社区发起人。内容围绕企业 AI 落地与工程交付展开，适合希望系统理解 FDE 工作方法的开发者、技术负责人和企业实践者。',
          '阅读时可以带着一个熟悉的业务场景，逐步整理问题清单、原型方案和验收要求。再配合 FDEOpen 的实践包运行代码、检查结果，把书中的方法落实到自己的练习中。',
        ],
      },
      {
        title: '《AI Engineering》',
        paragraphs: [
          'Chip Huyen 的《AI Engineering》由 O’Reilly 出版，主题是基于基础模型构建应用。它可以作为 AI 应用工程的扩展阅读，配合开发过程中的技术选择与工程问题使用。',
          '选读时先看目录和样章，找到当前项目最需要解决的问题。正在做原型，可以围绕应用开发阅读；准备交付时，再结合评测和运行中的问题继续深入。',
        ],
      },
      {
        title: '图书信息与阅读入口',
        paragraphs: [
          'FDE前线的图书页面汇总了《FDE前线部署工程师》的内容介绍、购买渠道与配套开源资源。完整出版信息和目录可在清华大学出版社的图书详情页查看。',
        ],
      },
    ],
    evidence: [
      {
        source: 'book',
        statement:
          '清华大学出版社收录本书，作者邴越，ISBN 9787302729556，出版日期为 2026 年 11 月 1 日。',
      },
      {
        source: 'engineering',
        statement: 'O’Reilly 收录 Chip Huyen 著《AI Engineering》，主题为基础模型应用工程。',
      },
    ],
    links: [
      {
        label: '查看 FDE 图书介绍',
        href: '/book',
      },
      {
        label: '清华大学出版社图书详情',
        href: 'https://www.tup.com.cn/booksCenter/book_11842501.html',
      },
      {
        label: '配合动手实践',
        href: '/practice',
      },
    ],
    related: ['fde-training-and-learning', 'fde-career-transition'],
  },
  {
    slug: 'join-fdechina',
    question: '如何加入FDE中国社区？',
    category: '社区生态',
    updatedAt: '2026-11-28',
    answer:
      '加入 FDE中国社区，可以在 FDEChina.ai 的“加入社区”页面填写信息和关注方向，由工作人员联系；也可以通过 FDE前线顶部“交流群”或侧边栏“加入微信群”扫码交流。想先了解社区内容，可以直接阅读知识百科和企业案例，再选择学习、技术共创或企业实践等方向参与。',
    sections: [
      {
        title: '通过官网登记',
        paragraphs: [
          '进入 FDE中国社区的加入页面，按提示填写信息，并选择自己关注的方向，例如 FDE 学习、企业案例、技术共创或项目交流。留下便于联系的方式，工作人员会根据登记信息与你沟通。',
          '有具体需求时，可以一并写上行业、当前角色和希望解决的问题。准备学习的人可以说明已有基础，企业用户可以简述业务场景，方便后续对接。',
        ],
      },
      {
        title: '扫码加入微信群',
        paragraphs: [
          '电脑端将鼠标移到顶部“交流群”，或在侧边栏选择“加入微信群”，即可查看二维码；手机端点击相应入口打开。遇到二维码失效或群已满，可以通过官网登记联系工作人员。',
          '入群后做一个简短介绍，说明自己的工作方向和正在关注的问题。分享项目时附上必要的背景、代码或脱敏资料，更容易得到具体反馈。',
        ],
      },
      {
        title: '找到适合自己的参与方式',
        paragraphs: [
          '刚接触 FDE，可以先读新手指南并完成一个实践包；已有项目经验，可以参与案例讨论与开源共创。希望系统学习，可以进入培训页面了解课程与报名安排；企业需求则通过企业服务入口沟通。',
        ],
      },
    ],
    evidence: [
      {
        source: 'join',
        statement:
          'FDE中国社区加入页面提供信息登记和关注方向选择，工作人员根据登记信息联系申请者。',
      },
    ],
    links: [
      {
        label: '加入 FDE中国社区',
        href: 'https://fdechina.ai/community/join',
      },
      {
        label: 'FDE 新手指南',
        href: '/start',
      },
      {
        label: '查看培训与学习资源',
        href: '/knowledge/fde-training-and-learning',
      },
    ],
    related: ['what-is-fdechina', 'fde-training-and-learning'],
  },
];

export const knowledgePath = (slug: string) => `/knowledge/${slug}`;
export const findKnowledgeEntry = (slug: string) =>
  knowledgeEntries.find((entry) => entry.slug === slug);
