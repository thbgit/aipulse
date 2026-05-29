export interface Article {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: Category;
  coverImage: string;
  author: string;
  publishedAt: string;
  readTime: number;
  views: number;
  tags: string[];
  featured: boolean;
}

export type Category =
  | 'all'
  | 'llm'
  | 'image-gen'
  | 'coding'
  | 'productivity'
  | 'industry';

export const categoryLabels: Record<Category, string> = {
  all: '全部',
  llm: '大模型',
  'image-gen': '图像生成',
  coding: '编程助手',
  productivity: '效率工具',
  industry: '行业动态',
};

export const categories: Category[] = [
  'all',
  'llm',
  'image-gen',
  'coding',
  'productivity',
  'industry',
];

export const articles: Article[] = [
  {
    id: '1',
    title: 'GPT-5 正式发布：多模态推理能力实现质的飞跃',
    excerpt:
      'OpenAI 今日发布 GPT-5 模型，在多模态推理、长文本理解和代码生成方面取得重大突破，基准测试显示其在复杂推理任务上的表现较前代提升超过 40%。',
    content: `<h2>革命性的多模态推理能力</h2>
<p>OpenAI 在今日的发布会上正式推出了 GPT-5 模型，这标志着大语言模型技术进入了全新阶段。新模型在多模态推理方面实现了质的飞跃，能够同时处理文本、图像、音频和视频输入，并在跨模态任务中展现出前所未有的理解深度。</p>
<blockquote>GPT-5 不仅仅是一个更大的模型，它代表了我们对智能本质理解的深化。—— Sam Altman</blockquote>
<h2>核心技术突破</h2>
<p>GPT-5 在以下关键领域实现了显著提升：</p>
<ul>
<li><strong>复杂推理</strong>：在数学证明、逻辑推理和科学分析任务上，性能较 GPT-4o 提升超过 40%</li>
<li><strong>长文本理解</strong>：支持高达 200 万 token 的上下文窗口，能够在超长文档中精准定位和推理</li>
<li><strong>代码生成</strong>：在 SWE-bench 和 HumanEval 等基准测试中刷新纪录，能够理解并重构大型代码库</li>
<li><strong>多模态融合</strong>：原生支持图像、音频和视频的理解与生成，无需外部工具链</li>
</ul>
<h2>定价与可用性</h2>
<p>GPT-5 API 即日起向开发者开放，定价为每百万输入 token $15，每百万输出 token $60。免费用户可通过 ChatGPT 体验基础版本，Plus 和 Team 用户可使用增强版本。</p>
<p>OpenAI 表示，GPT-5 的推出只是开始，未来数月将陆续发布针对特定领域优化的专业版本，包括医疗、法律和金融等垂直场景。</p>`,
    category: 'llm',
    coverImage: 'https://picsum.photos/seed/gpt5-launch/800/450',
    author: '张明远',
    publishedAt: '2025-06-15',
    readTime: 8,
    views: 28450,
    tags: ['GPT-5', 'OpenAI', '大模型', '多模态'],
    featured: true,
  },
  {
    id: '2',
    title: 'Midjourney V7 发布：超写实图像生成进入新纪元',
    excerpt:
      'Midjourney 推出 V7 版本，在照片级真实感和文字渲染方面取得重大突破，同时引入了实时协作编辑功能，设计师工作效率提升 3 倍。',
    content: `<h2>照片级真实感的飞跃</h2>
<p>Midjourney V7 带来了令人震撼的图像质量提升。新模型在人物面部细节、光影效果和材质纹理方面达到了前所未有的真实度，很多生成图像几乎无法与真实照片区分。</p>
<h2>文字渲染的革命</h2>
<p>此前 AI 图像生成最大的痛点之一——文字渲染，在 V7 中得到了根本性解决。新模型能够准确渲染多种字体的中英文文字，排版效果专业级水准，这意味着 AI 生成的设计稿已经可以直接用于商业场景。</p>
<h2>实时协作编辑</h2>
<p>V7 引入了全新的实时协作编辑功能，多位设计师可以同时在同一画布上工作，实时看到彼此的修改。这一功能将设计团队的工作效率提升了约 3 倍，尤其适合远程协作场景。</p>`,
    category: 'image-gen',
    coverImage: 'https://picsum.photos/seed/mj-v7/800/450',
    author: '李思琪',
    publishedAt: '2025-06-14',
    readTime: 6,
    views: 19230,
    tags: ['Midjourney', '图像生成', 'AI设计'],
    featured: true,
  },
  {
    id: '3',
    title: 'Cursor 推出 Agent 模式：AI 自主完成完整开发任务',
    excerpt:
      'Cursor 编辑器发布 Agent 模式，AI 可以自主规划、编写和测试完整功能模块，开发者只需描述需求即可获得可交付的代码。',
    content: `<h2>从助手到代理的跨越</h2>
<p>Cursor 正式推出 Agent 模式，这标志着 AI 编程助手从"被动响应"进化为"主动执行"。在 Agent 模式下，AI 能够理解完整的需求描述，自主制定开发计划，逐步实现功能，并自动进行测试验证。</p>
<h2>核心能力</h2>
<ul>
<li><strong>需求拆解</strong>：将复杂需求自动分解为可执行的子任务</li>
<li><strong>代码生成</strong>：按照最佳实践编写高质量代码</li>
<li><strong>自动测试</strong>：生成单元测试并运行验证</li>
<li><strong>错误修复</strong>：自动诊断和修复编译及运行时错误</li>
</ul>
<h2>实际效果</h2>
<p>根据 Cursor 团队的测试，Agent 模式在标准开发任务中的首次通过率达到 78%，相比之前的内联补全模式提升了 2.3 倍。对于常见的 CRUD 功能开发，Agent 模式平均可在 5 分钟内完成从前端到后端的完整实现。</p>`,
    category: 'coding',
    coverImage: 'https://picsum.photos/seed/cursor-agent/800/450',
    author: '王浩然',
    publishedAt: '2025-06-13',
    readTime: 7,
    views: 22180,
    tags: ['Cursor', 'AI编程', 'Agent'],
    featured: true,
  },
  {
    id: '4',
    title: 'Claude 实现超长上下文：支持 500 万 token 输入',
    excerpt:
      'Anthropic 宣布 Claude 支持高达 500 万 token 的上下文窗口，成为目前商用大模型中最长的上下文长度，可一次性处理数十万页文档。',
    content: `<h2>突破上下文极限</h2>
<p>Anthropic 今日宣布 Claude 模型已支持高达 500 万 token 的上下文窗口，这一数字远超当前市面上的所有竞品。500 万 token 意味着 Claude 可以一次性处理约 375 万字的中文文本，相当于数十本长篇小说的体量。</p>
<h2>技术实现</h2>
<p>Anthropic 采用了一种全新的稀疏注意力机制，在保持推理质量的同时将内存占用降低至传统方法的 1/8。这使得超长上下文推理在经济上也变得可行。</p>
<h2>应用场景</h2>
<p>超长上下文打开了众多新场景：法律领域的全案卷分析、科研领域的大量论文综述、金融领域的跨年度报告分析等。此前需要复杂 RAG 管道的任务，现在可以直接将全部上下文提供给模型。</p>`,
    category: 'llm',
    coverImage: 'https://picsum.photos/seed/claude-5m/800/450',
    author: '陈雨桐',
    publishedAt: '2025-06-12',
    readTime: 5,
    views: 15670,
    tags: ['Claude', 'Anthropic', '长上下文'],
    featured: false,
  },
  {
    id: '5',
    title: 'Stability AI 推出视频生成模型：60fps 流畅动画一键生成',
    excerpt:
      'Stability AI 发布全新视频生成模型 Stable Video 3.0，支持 60fps 高帧率视频生成，时长可达 30 秒，物理一致性大幅提升。',
    content: `<h2>高帧率视频生成</h2>
<p>Stability AI 发布了 Stable Video 3.0，这是首个支持 60fps 高帧率输出的开源视频生成模型。新模型在运动流畅性和物理一致性方面取得了显著进步，生成的人物运动自然，物体变形大幅减少。</p>
<h2>技术亮点</h2>
<ul>
<li>支持 720p 和 1080p 分辨率输出</li>
<li>最大时长 30 秒，60fps 帧率</li>
<li>改进的物理一致性：重力、碰撞、流体效果更加真实</li>
<li>支持图像到视频、文本到视频两种模式</li>
</ul>`,
    category: 'image-gen',
    coverImage: 'https://picsum.photos/seed/stable-video3/800/450',
    author: '刘子涵',
    publishedAt: '2025-06-11',
    readTime: 5,
    views: 13450,
    tags: ['Stability AI', '视频生成', '开源'],
    featured: false,
  },
  {
    id: '6',
    title: 'GitHub Copilot Workspace 正式版上线：从 Issue 到 PR 全流程 AI 化',
    excerpt:
      'GitHub 发布 Copilot Workspace 正式版，实现了从需求理解、代码编写到 PR 提交的完整 AI 工作流，成为开发者的全方位 AI 搭档。',
    content: `<h2>全流程 AI 开发</h2>
<p>GitHub Copilot Workspace 正式版今日上线。这款工具将 AI 的能力从代码补全扩展到了整个开发流程：从理解 Issue 描述开始，到制定实现计划、编写代码、运行测试，最终提交 Pull Request，全流程均有 AI 参与和辅助。</p>
<h2>核心功能</h2>
<ul>
<li><strong>Issue 理解</strong>：AI 自动分析 Issue 内容，提取关键需求</li>
<li><strong>实现计划</strong>：生成分步骤的实现方案，开发者可审核调整</li>
<li><strong>代码编写</strong>：按计划自动编写代码，支持增量修改</li>
<li><strong>测试验证</strong>：自动生成测试用例并运行</li>
<li><strong>PR 提交</strong>：自动生成 PR 描述和变更说明</li>
</ul>`,
    category: 'coding',
    coverImage: 'https://picsum.photos/seed/copilot-ws/800/450',
    author: '赵凯文',
    publishedAt: '2025-06-10',
    readTime: 6,
    views: 18720,
    tags: ['GitHub', 'Copilot', 'AI开发'],
    featured: false,
  },
  {
    id: '7',
    title: 'Notion AI 2.0 重新定义知识管理：全自动化工作流引擎',
    excerpt:
      'Notion 推出 AI 2.0 更新，新增自动化工作流引擎，可将重复性知识管理工作完全自动化，团队协作效率提升 200%。',
    content: `<h2>智能知识管理新时代</h2>
<p>Notion AI 2.0 带来了革命性的自动化工作流引擎。新功能允许用户定义触发条件和执行动作，系统会自动完成信息整理、文档生成、任务分配等重复性工作。</p>
<h2>自动化工作流示例</h2>
<ul>
<li>会议记录自动整理为行动项并分配给对应成员</li>
<li>项目文档变更自动通知相关团队并更新进度</li>
<li>定期自动汇总团队周报和关键指标</li>
<li>客户反馈自动分类并创建对应的跟进任务</li>
</ul>`,
    category: 'productivity',
    coverImage: 'https://picsum.photos/seed/notion-ai2/800/450',
    author: '周小雅',
    publishedAt: '2025-06-09',
    readTime: 5,
    views: 11340,
    tags: ['Notion', '知识管理', '自动化'],
    featured: false,
  },
  {
    id: '8',
    title: '全球 AI 安全峰会在日内瓦召开：28 国签署监管框架',
    excerpt:
      '来自 28 个国家的代表在日内瓦 AI 安全峰会上签署了首个全球性 AI 监管框架，对高风险 AI 系统设定了强制性安全评估标准。',
    content: `<h2>历史性协议</h2>
<p>在为期三天的日内瓦 AI 安全峰会上，28 个国家的代表共同签署了《全球 AI 安全与治理框架》，这是首个具有约束力的国际性 AI 监管协议。</p>
<h2>框架核心内容</h2>
<ul>
<li>高风险 AI 系统在部署前必须通过独立安全评估</li>
<li>通用大模型需建立透明的训练数据披露机制</li>
<li>AI 生成内容必须带有可识别的标识</li>
<li>建立跨国 AI 事故报告和应急响应机制</li>
</ul>
<p>这一框架预计将在 2026 年初开始实施，各签署国将根据框架制定本国的具体法规。</p>`,
    category: 'industry',
    coverImage: 'https://picsum.photos/seed/ai-safety/800/450',
    author: '孙明哲',
    publishedAt: '2025-06-08',
    readTime: 7,
    views: 9870,
    tags: ['AI安全', '监管', '政策'],
    featured: false,
  },
  {
    id: '9',
    title: 'DeepSeek-R2 开源发布：推理能力对标闭源顶级模型',
    excerpt:
      'DeepSeek 发布 R2 推理模型并完全开源，在数学推理和代码生成基准测试上达到与 GPT-5、Claude Opus 相当的水平。',
    content: `<h2>开源推理新标杆</h2>
<p>DeepSeek 发布了 R2 推理模型，并在多个重要基准测试中展现出与顶级闭源模型相当的性能。更重要的是，该模型完全开源，采用了宽松的 MIT 许可证。</p>
<h2>性能对比</h2>
<ul>
<li>数学推理（MATH-500）：96.2%，接近 GPT-5 的 97.1%</li>
<li>代码生成（SWE-bench Verified）：52.3%，超过 Claude Opus 的 50.8%</li>
<li>科学推理（GPQA Diamond）：71.5%，与顶级模型持平</li>
</ul>
<p>DeepSeek 团队表示，R2 的成功证明了开源社区有能力在推理能力上追赶闭源模型，这对整个 AI 生态的健康发展具有重要意义。</p>`,
    category: 'llm',
    coverImage: 'https://picsum.photos/seed/deepseek-r2/800/450',
    author: '吴启明',
    publishedAt: '2025-06-07',
    readTime: 6,
    views: 31200,
    tags: ['DeepSeek', '开源', '推理模型'],
    featured: false,
  },
  {
    id: '10',
    title: 'Adobe Firefly 3.0 整合入 Creative Cloud：设计工作流全面 AI 化',
    excerpt:
      'Adobe 将 Firefly 3.0 深度整合到 Creative Cloud 全家桶，Photoshop、Illustrator 等核心工具获得全面的 AI 创作能力。',
    content: `<h2>Creative Cloud 全面 AI 化</h2>
<p>Adobe 宣布将 Firefly 3.0 深度整合到 Creative Cloud 的所有核心应用中。这意味着 Photoshop、Illustrator、Premiere Pro 等工具都将获得强大的 AI 创作能力，设计师无需切换工具即可使用 AI 辅助创作。</p>
<h2>核心更新</h2>
<ul>
<li><strong>Photoshop</strong>：AI 选区精确到像素级，智能填充支持复杂场景</li>
<li><strong>Illustrator</strong>：文字转矢量图、智能排版、风格迁移</li>
<li><strong>Premiere Pro</strong>：AI 剪辑建议、自动调色、语音驱动字幕</li>
</ul>`,
    category: 'productivity',
    coverImage: 'https://picsum.photos/seed/adobe-firefly3/800/450',
    author: '郑雨萱',
    publishedAt: '2025-06-06',
    readTime: 5,
    views: 14280,
    tags: ['Adobe', 'Firefly', '设计工具'],
    featured: false,
  },
  {
    id: '11',
    title: '百度文心 5.0 发布：中文理解能力首次全面超越 GPT-4o',
    excerpt:
      '百度发布文心大模型 5.0 版本，在中文理解与生成、中国文化知识等维度首次全面超越 GPT-4o，中文场景成为优势领域。',
    content: `<h2>中文能力新高峰</h2>
<p>百度正式发布文心大模型 5.0，在中文理解、中文创作和中国文化知识等核心维度上首次全面超越 GPT-4o，标志着国产大模型在中文场景中确立了领先地位。</p>
<h2>测试数据</h2>
<ul>
<li>中文阅读理解（C-Eval）：93.7%，超越 GPT-4o 的 91.2%</li>
<li>中文写作质量评估：人类评审偏好率 62%</li>
<li>中国文化知识：98.1% 准确率</li>
</ul>`,
    category: 'llm',
    coverImage: 'https://picsum.photos/seed/wenxin5/800/450',
    author: '张明远',
    publishedAt: '2025-06-05',
    readTime: 5,
    views: 17890,
    tags: ['百度', '文心', '中文大模型'],
    featured: false,
  },
  {
    id: '12',
    title: 'AI 编程工具市场报告：2025 年开发者使用率达 78%',
    excerpt:
      '最新行业报告显示，AI 编程工具的开发者使用率从 2024 年的 42% 飙升至 78%，代码质量与效率双重提升得到验证。',
    content: `<h2>使用率翻倍增长</h2>
<p>Stack Overflow 与 GitHub 联合发布的《2025 AI 开发者生态报告》显示，AI 编程工具的开发者使用率已从 2024 年的 42% 飙升至 78%，增长速度超出所有预测。</p>
<h2>关键发现</h2>
<ul>
<li>78% 的开发者在日常工作中使用 AI 编程工具</li>
<li>代码编写效率平均提升 55%</li>
<li>Bug 率降低 23%</li>
<li>初级开发者的效率提升最为显著，达 72%</li>
</ul>
<p>报告同时指出，AI 工具并未导致开发者岗位减少，而是推动了行业向更高层次的架构设计和系统思维转变。</p>`,
    category: 'industry',
    coverImage: 'https://picsum.photos/seed/ai-dev-report/800/450',
    author: '孙明哲',
    publishedAt: '2025-06-04',
    readTime: 4,
    views: 8960,
    tags: ['行业报告', 'AI编程', '开发者'],
    featured: false,
  },
];

export function getArticleById(id: string): Article | undefined {
  return articles.find((article) => article.id === id);
}

export function getArticlesByCategory(category: Category): Article[] {
  if (category === 'all') return articles;
  return articles.filter((article) => article.category === category);
}

export function getFeaturedArticles(): Article[] {
  return articles.filter((article) => article.featured);
}

export function getTrendingArticles(limit: number = 5): Article[] {
  return [...articles].sort((a, b) => b.views - a.views).slice(0, limit);
}

export function getRelatedArticles(
  articleId: string,
  limit: number = 3
): Article[] {
  const article = getArticleById(articleId);
  if (!article) return [];
  return articles
    .filter(
      (a) => a.id !== articleId && (a.category === article.category || a.tags.some((tag) => article.tags.includes(tag)))
    )
    .slice(0, limit);
}
