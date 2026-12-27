import type { Metadata } from "next";
import Link from "next/link";
import GuidePage from "@/components/GuidePage";

const PATH = "/guides/scope2-air-conditioning";
const TITLE = "スコープ2を空調で減らすには";
const DESC = "オフィスや工場のスコープ2（電気の使用に伴うCO₂排出）を、空調の省エネで減らす方法を解説します。設定の見直しから、設備を入れ替えない対策、CO₂削減量の計算例まで紹介します。";

export const metadata: Metadata = {
  title: `${TITLE}｜設備を入れ替えないオフィス・工場の脱炭素`,
  description: DESC,
  alternates: { canonical: `https://els-solutions.co.jp${PATH}` },
  openGraph: { title: TITLE, description: DESC, type: "article", images: [{ url: "https://els-solutions.co.jp/opengraph-image" }] },
};

export default function Page() {
  return (
    <GuidePage
      path={PATH}
      title={TITLE}
      description={DESC}
      published="2026-12-27"
      answer="まず運転の仕方とフィルターの手入れを見直し、次に今のエアコンに後付けできる対策を加え、最後に機器の更新を検討する順番がおすすめです。費用の小さいものから始められ、効果も確かめやすくなります。"
      sections={[
        {
          heading: "スコープ2とは",
          body: <p>スコープ2は、他社から供給された電気や熱、蒸気を使うことによる間接的なCO₂排出です。電気を使う量を減らせば、スコープ2の排出も減ります。空調は、オフィスや店舗で電力を多く使う設備の一つなので、見直しの効果が出やすい対象です。</p>,
        },
        {
          heading: "空調の省エネを進める順番",
          body: (
            <ol>
              <li><strong>使い方を見直す</strong>：設定温度、運転時間、使っていない部屋の運転を確認します。</li>
              <li><strong>手入れをする</strong>：フィルターや熱交換器の汚れを取り、風の流れを保ちます。</li>
              <li><strong>後付けの対策を加える</strong>：機器はそのままで、効率を取り戻す製品を使います。</li>
              <li><strong>機器を更新する</strong>：古い機器は、更新の時期に高効率の機種へ替えます。</li>
            </ol>
          ),
        },
        {
          heading: "CO₂削減量の計算例",
          body: (
            <>
              <p>CO₂削減量は「減らした電力量 × 電力の排出係数」で計算します。</p>
              <p>たとえば、空調に年間100,000kWhを使う建物で消費電力が10%減ると、減る電力は10,000kWhです。排出係数を0.434kg-CO₂/kWhとすると、<strong>年間約4.3トンのCO₂削減</strong>になります。</p>
              <p>排出係数は電力会社や契約メニュー、年度によって変わります。報告に使うときは、契約している電力の最新の係数を使ってください。</p>
            </>
          ),
        },
        {
          heading: "効果を確かめるときの注意点",
          body: (
            <ul>
              <li>設置や変更の前にも、同じ方法で電力量を測っておく</li>
              <li>外の気温が近い日どうしで比べる</li>
              <li>比べる期間中は、設定温度や運転時間を変えない</li>
              <li>電気代は単価の変動で変わるため、金額だけでなく電力量で比べる</li>
            </ul>
          ),
        },
        {
          heading: "CONTINEWMの場合",
          body: (
            <>
              <p>当社が扱うCONTINEWMは、エアコンのフィルター部分に置く省エネシートです。内部の静電気を抑えて、熱交換の効率を回復させます。工事がいらず、今お使いのエアコンのまま始められます。</p>
              <p>削減の目安は空調電力の約10%です。効果は機器の状態や使い方で変わるため、電力を測って確かめる方法もご案内しています。</p>
              <p>製品への質問は<Link href="/faq" className="text-brand-600 underline">よくある質問</Link>にもまとめています。</p>
            </>
          ),
        },
      ]}
      sources={[{ label: "環境省「サプライチェーン排出量の概要」（PDF）", url: "https://www.env.go.jp/earth/ondanka/supply_chain/gvc/files/tools/supply_chain_01.pdf" }]}
      product={{ href: "/products/continewm", label: "CONTINEWMを見る" }}
    />
  );
}
