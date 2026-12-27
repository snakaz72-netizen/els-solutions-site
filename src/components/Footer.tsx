import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-foreground text-background border-t-4 border-brand-600">
      <div className="container py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <img src="/logo-white.svg" alt="ELS Solutions — ESG & Sustainability" width={823} height={278} className="h-14 w-auto mb-6" />
            <p className="text-sm text-background/70 leading-relaxed">
              ESGやサステナビリティに貢献するソリューションを通じて、持続可能な社会の実現に取り組んでいます。
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider mb-6 text-background/80">
              ナビゲーション
            </h4>
            <nav className="flex flex-col gap-3">
              <Link href="/" className="text-sm text-background/60 hover:text-background transition-colors no-underline">
                ホーム
              </Link>
              <Link href="/products/recopallet" className="text-sm text-background/60 hover:text-background transition-colors no-underline">
                RECOPALLET
              </Link>
              <Link href="/products/continewm" className="text-sm text-background/60 hover:text-background transition-colors no-underline">
                CONTINEWM
              </Link>
              <Link href="/products/cm-fiber-cassette" className="text-sm text-background/60 hover:text-background transition-colors no-underline">
                CM Fiber Cassette
              </Link>
              <Link href="/guides/scope3-logistics" className="text-sm text-background/60 hover:text-background transition-colors no-underline">
                スコープ3を物流で減らすには
              </Link>
              <Link href="/guides/scope2-air-conditioning" className="text-sm text-background/60 hover:text-background transition-colors no-underline">
                スコープ2を空調で減らすには
              </Link>
              <Link href="/faq" className="text-sm text-background/60 hover:text-background transition-colors no-underline">
                よくある質問
              </Link>
              <Link href="/about" className="text-sm text-background/60 hover:text-background transition-colors no-underline">
                会社概要
              </Link>
              <Link href="/contact" className="text-sm text-background/60 hover:text-background transition-colors no-underline">
                お問い合わせ
              </Link>
              <a href="https://elssol.jp" target="_blank" rel="noopener" className="text-sm text-background/60 hover:text-background transition-colors no-underline">
                消費者向け事業：ELS — Enjoy Life Style ↗
              </a>
            </nav>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider mb-6 text-background/80">
              お問い合わせ先
            </h4>
            <div className="flex flex-col gap-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-1 text-background/50 shrink-0" />
                <span className="text-sm text-background/70">
                  〒279-0023<br />千葉県浦安市高洲4-3-1
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-background/50 shrink-0" />
                <span className="text-sm text-background/70">(047) 301-9376</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-background/50 shrink-0" />
                <a href="mailto:info@els-solutions.co.jp" className="text-sm text-background/70 hover:text-background transition-colors no-underline">
                  info@els-solutions.co.jp
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-background/10 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-background/40">
            &copy; {new Date().getFullYear()} ELSソリューションズ株式会社. All rights reserved.
          </p>
          <Link href="/privacy" className="text-xs text-background/40 hover:text-background/70 transition-colors no-underline">
            プライバシーポリシー
          </Link>
        </div>
      </div>
    </footer>
  );
}
