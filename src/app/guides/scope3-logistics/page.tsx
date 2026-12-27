import type { Metadata } from "next";
import Link from "next/link";
import GuidePage from "@/components/GuidePage";

const PATH = "/guides/scope3-logistics";
const TITLE = "スコープ3を物流で減らすには";
const DESC = "スコープ3のうち物流に関わるカテゴリーと、パレットなど物流資材の調達から始める削減の手順を解説します。設備投資を抑えて脱炭素やグリーン調達を進めたい企業向けです。";

export const metadata: Metadata = {
  title: `${TITLE}｜パレットの調達から始める脱炭素`,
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
      answer="始めやすいのは、購入している物流資材の見直しです。輸送ルートや車両を変えるには関係先との調整が必要ですが、パレットなどの資材は、次に買うときに環境負荷の小さいものを選べます。"
      sections={[
        {
          heading: "物流に関わるスコープ3のカテゴリー",
          body: (
            <>
              <p>スコープ3は、自社の燃料使用（スコープ1）と電気などの使用（スコープ2）を除いた、サプライチェーンの排出です。15のカテゴリーのうち、物流では主に次の3つが関わります。</p>
              <ul>
                <li><strong>カテゴリー1（購入した製品・サービス）</strong>：購入した資材や容器・包装が作られるまでの排出。パレットの調達はここで考えます。</li>
                <li><strong>カテゴリー4（輸送・配送〔上流〕）</strong>：仕入れの輸送や、自社が費用を負担する物流の排出。</li>
                <li><strong>カテゴリー5（事業から出る廃棄物）</strong>：使い終わった資材などを処理するときの排出。</li>
              </ul>
            </>
          ),
        },
        {
          heading: "パレットから始めやすい理由",
          body: (
            <>
              <p>パレットは傷めば買い替える資材です。すでにある購入の機会を使えるので、新しい設備への投資や工事は基本的にいりません。購入枚数の記録も残っているため、切り替えた量を数字で示しやすいことも利点です。</p>
              <p>使い終わった後の行き先も選ぶ基準になります。燃料や原料として再利用できる資材なら、廃棄物を減らすことにもつながります。</p>
            </>
          ),
        },
        {
          heading: "進め方の4つの手順",
          body: (
            <ol>
              <li><strong>現状を数える</strong>：1年間に購入、廃棄したパレットの枚数、素材、重さを調べます。</li>
              <li><strong>候補を比べる</strong>：原料、製造時のエネルギー、耐荷重、使用後の処理方法を並べて比べます。</li>
              <li><strong>一部の現場で試す</strong>：保管、輸出など用途を1つ決め、使い勝手と強度を確かめます。</li>
              <li><strong>削減量を計算して広げる</strong>：同じ計算方法で切り替え前後を比べ、結果を社内や取引先への説明に使います。</li>
            </ol>
          ),
        },
        {
          heading: "環境配慮型パレットを選ぶときの確認点",
          body: (
            <ul>
              <li>原料は何か。新たな森林伐採を伴わないか</li>
              <li>製造時のCO₂排出について、メーカーが説明できるか</li>
              <li>フォークリフトや保管棚に合う寸法と耐荷重か</li>
              <li>輸出に使う場合、国際基準ISPM15への対応はどうか</li>
              <li>使い終わった後、再利用や燃料化ができるか</li>
            </ul>
          ),
        },
        {
          heading: "RECO PALLETの場合",
          body: (
            <>
              <p>当社が扱うRECO PALLETは、ヤシ殻と、廃木材を粉砕したチップを原料にしたバイオマスパレットです。製造のために新たに木を伐採せず、製造工場は太陽光発電100%（オフサイト）で稼働しています。使用後は、日本国内でバイオマス発電の燃料として再利用できます。</p>
              <p>製品ページの計算ツールに枚数を入れると、プラスチックパレットを焼却した場合と比べたCO₂の差の目安が分かります。排出量の報告に使う数値は、自社の算定方法に合わせて確認してください。</p>
              <p>製品への質問は<Link href="/faq" className="text-brand-600 underline">よくある質問</Link>にもまとめています。</p>
            </>
          ),
        },
      ]}
      sources={[{ label: "環境省「サプライチェーン排出量の概要」（PDF）", url: "https://www.env.go.jp/earth/ondanka/supply_chain/gvc/files/tools/supply_chain_01.pdf" }]}
      product={{ href: "/products/recopallet", label: "RECO PALLETを見る" }}
    />
  );
}
