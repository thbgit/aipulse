import Link from 'next/link';
import { Zap } from 'lucide-react';

const footerLinks = {
  产品: [
    { label: '资讯流', href: '/' },
    { label: '工具库', href: '/' },
    { label: '深度分析', href: '/' },
    { label: 'RSS 订阅', href: '/' },
  ],
  社区: [
    { label: '关于我们', href: '/' },
    { label: '投稿指南', href: '/' },
    { label: '合作伙伴', href: '/' },
    { label: '联系我们', href: '/' },
  ],
  资源: [
    { label: 'API 文档', href: '/' },
    { label: '开发者工具', href: '/' },
    { label: '品牌素材', href: '/' },
    { label: '更新日志', href: '/' },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-border/60 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="py-12 lg:py-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {/* Brand Column */}
            <div className="col-span-2 md:col-span-1">
              <Link href="/" className="flex items-center gap-2.5 mb-4">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                  <Zap className="h-4.5 w-4.5 text-primary-foreground" />
                </div>
                <span className="text-lg font-bold tracking-tight text-foreground">
                  AI<span className="text-brand">Pulse</span>
                </span>
              </Link>
              <p className="text-sm text-muted-foreground leading-relaxed">
                追踪 AI 工具前沿，洞察行业变革。
                <br />
                每日精选，为你呈现最有价值的 AI 资讯。
              </p>
            </div>

            {/* Link Columns */}
            {Object.entries(footerLinks).map(([title, links]) => (
              <div key={title}>
                <h3 className="text-sm font-semibold text-foreground mb-3">
                  {title}
                </h3>
                <ul className="space-y-2.5">
                  {links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border/60 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} AIPulse. 保留所有权利。
          </p>
          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <Link href="/" className="hover:text-foreground transition-colors">
              隐私政策
            </Link>
            <Link href="/" className="hover:text-foreground transition-colors">
              服务条款
            </Link>
            <Link href="/" className="hover:text-foreground transition-colors">
              Cookie 设置
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
