import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "お問い合わせ・資料請求・お見積もり",
  description: "RECO PALLET・CONTINEWM・CM Fiber Cassetteの資料請求、お見積もり、導入のご相談はこちら。ELSソリューションズ株式会社の法人向けお問い合わせ窓口です。",
  alternates: { canonical: "https://els-solutions.co.jp/contact" },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
