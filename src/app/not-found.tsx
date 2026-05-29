import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-4">
      <h1 className="text-6xl font-bold text-brand mb-4">404</h1>
      <h2 className="text-xl font-semibold text-foreground mb-2">
        页面未找到
      </h2>
      <p className="text-muted-foreground text-center mb-8 max-w-md">
        你访问的页面不存在或已被移除。请检查链接是否正确，或返回首页浏览最新资讯。
      </p>
      <Link
        href="/"
        className="inline-flex h-10 items-center justify-center rounded-md bg-brand px-6 text-sm font-medium text-brand-foreground hover:bg-brand/90 transition-colors"
      >
        返回首页
      </Link>
    </div>
  );
}
