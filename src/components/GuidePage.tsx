import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

export type GuideSection = { heading: string; body: ReactNode };

type Props = {
  path: string;
  title: string;
  description: string;
  published: string;
  answer: string;
  sections: GuideSection[];
  sources: { label: string; url: string }[];
  product: { href: string; label: string };
};

/** お客様の悩みに答える解説ページの共通レイアウト */
export default function GuidePage({ path, title, description, published, answer, sections, sources, product }: Props) {
  const org = { "@type": "Organization", name: "ELSソリューションズ株式会社", url: "https://els-solutions.co.jp" };
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    datePublished: published,
    inLanguage: "ja",
    mainEntityOfPage: `https://els-solutions.co.jp${path}`,
    author: org,
    publisher: org,
  };
  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <header className="py-20 md:py-24 bg-gradient-to-br from-secondary/60 via-background to-background">
        <div className="container max-w-3xl">
          <h1 className="text-3xl md:text-5xl font-bold text-foreground leading-tight mb-8">{title}</h1>
          <p className="text-lg text-foreground leading-relaxed">{answer}</p>
        </div>
      </header>
      <div className="py-16 md:py-20 bg-white">
        <div className="container max-w-3xl space-y-14">
          {sections.map((s) => (
            <section key={s.heading}>
              <h2 className="text-2xl font-bold text-foreground mb-4">{s.heading}</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed [&_strong]:text-foreground [&_li]:mb-2 [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:pl-6">{s.body}</div>
            </section>
          ))}
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href={product.href} className="inline-flex items-center justify-center bg-primary hover:bg-primary/90 text-primary-foreground px-8 h-12 font-medium rounded-md transition-colors no-underline">
              {product.label} <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
            <Link href="/contact" className="inline-flex items-center justify-center px-8 h-12 font-medium rounded-md border border-primary/30 text-brand-600 hover:bg-primary/5 transition-colors no-underline">
              相談する
            </Link>
          </div>
          <div className="text-sm text-muted-foreground border-t border-border/50 pt-6">
            <p className="mb-2">参考資料</p>
            <ul className="space-y-1">
              {sources.map((s) => (
                <li key={s.url}><a href={s.url} target="_blank" rel="noopener" className="text-brand-600 hover:underline">{s.label}</a></li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </article>
  );
}
