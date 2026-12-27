import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ChevronDown, TreePine, Zap, Layers } from "lucide-react";
import { MotionDiv } from "@/components/MotionWrapper";

export const metadata: Metadata = {
  title: "よくある質問｜ESG・脱炭素・SDGsの進め方と製品について",
  description: "ESG・脱炭素・SDGs・グリーン調達は何から始めるか、スコープ1・2・3の違い、環境配慮型パレットや空調の省エネシートなど、よくある質問にお答えします。",
  alternates: { canonical: "https://els-solutions.co.jp/faq" },
};

const categories = [
  {
    id: "esg",
    label: "ESG・サステナビリティ基礎知識",
    color: "emerald",
    items: [
      { q: "ESGとは何ですか？", a: "Environment（環境）・Social（社会）・Governance（企業統治）の頭文字。企業が持続可能な経営を行うための3つの評価軸です。投資家・取引先・消費者からESGへの取り組みを求められるケースが増えています。" },
      { q: "スコープ1・スコープ2・スコープ3の違いは何ですか？", a: "スコープ1は自社の直接排出（自社工場・車両等）。スコープ2は電力等のエネルギー使用による間接排出。スコープ3は調達・物流・廃棄等のサプライチェーン全体の排出です。" },
      { q: "カーボンニュートラルとは何ですか？", a: "CO₂をはじめとする温室効果ガスの排出量と吸収量を均衡させ、実質ゼロにすること。日本政府は2050年カーボンニュートラルを目標に掲げています。" },
      { q: "ELSソリューションズの製品はESGのどの分野に対応していますか？", a: "RECO PALLETはスコープ3カテゴリー1（調達品からの排出削減）、CONTINEWMはスコープ2（電力使用量削減）に対応。CM Fiber Cassetteは設備効率維持・薬剤削減による環境負荷軽減に貢献します。" },
      { q: "スコープ3のカテゴリー1とは何ですか？", a: "スコープ3は15のカテゴリーに分類されており、カテゴリー1は「購入した製品・サービス」からの排出です。原材料や部品・消耗品の調達に伴うCO₂排出量が対象となります。パレットをRECO PALLETに切り替えるだけでこのカテゴリーの削減量をESGレポートに計上できます。" },
      { q: "バイオマスとは何ですか？", a: "生物由来の有機性資源のことです。木材・農業廃棄物・食品廃棄物などが含まれます。化石燃料と異なり、燃焼時に排出するCO₂は植物が成長過程で吸収したものとみなされるため、カーボンニュートラルな資源として評価されています。" },
      { q: "ESGレポートにCO₂削減量を記載するにはどうすればよいですか？", a: "製品導入後の削減量算出データをELSソリューションズがご提供します。パレット切替枚数・エアコン台数・電力削減実績をもとに算出し、GHGプロトコルに準拠した形式でご提出可能です。" },
      { q: "カーボンオフセットとカーボンニュートラルの違いは何ですか？", a: "カーボンオフセットは排出したCO₂を他の場所での削減・吸収で相殺すること。カーボンニュートラルは排出量と吸収量を合計でゼロにすること。ELSの製品は排出そのものを削減するアプローチであり、オフセットに頼らない実質的な削減を実現します。" },
    ],
  },
  {
    id: "start",
    label: "脱炭素・SDGs・グリーン調達の進め方",
    color: "emerald",
    items: [
      { q: "環境への取り組みを始めたいのですが、何から手をつければよいですか？", a: "毎日使っているものを、環境負荷の小さいものに替えることから始めるのが手軽です。物流ならパレットをRECO PALLETに、空調ならCONTINEWMを設置する方法があります。どちらも工事や大きな設備の入れ替えがいらないため、脱炭素の最初の一歩として取り組みやすい方法です。" },
      { q: "ESGや脱炭素の対策には、大きな設備投資が必要ですか？", a: "必ずしも必要ではありません。たとえばパレットは、もともと買い替えが必要な物流資材です。次に買うパレットをRECO PALLETに替えるだけなので、新しい設備への投資や工事はいりません。いつもの調達を見直すことが、そのままESGの取り組みになります。" },
      { q: "ESG投資とは何ですか？製品の導入とどう関係しますか？", a: "ESG投資とは、投資家が企業の環境・社会・ガバナンスへの取り組みも見て投資先を選ぶことです。企業の側では、CO₂排出量の削減など、説明できる実績を積み重ねることが評価につながります。パレットの切り替えや空調の省エネは、数字で示しやすい取り組みです。" },
      { q: "脱炭素とカーボンニュートラルは何が違いますか？", a: "脱炭素は、CO₂などの温室効果ガスの排出をなくしていく取り組み全体を指す言葉です。カーボンニュートラルは、排出量から吸収量や除去量を差し引いて、実質ゼロにした状態を指します。企業では、まず排出そのものを減らし、減らしきれない分を吸収などで補う順番が基本です。" },
      { q: "SDGsに取り組みたいのですが、どの目標に関係しますか？", a: "RECO PALLETは、農業廃棄物の活用と森林保全の面で目標12「つくる責任 つかう責任」と目標15「陸の豊かさも守ろう」に関係します。CONTINEWMは、空調の省エネを通じて目標7「エネルギーをみんなに そしてクリーンに」と目標13「気候変動に具体的な対策を」に関係します。CM Fiber Cassetteは、薬剤を使わず繰り返し洗って使えるため、目標12に関係します。" },
      { q: "グリーン調達とは何ですか？パレットも対象になりますか？", a: "グリーン調達とは、価格や品質に加えて、環境負荷の小ささも考えて資材や部品を選ぶことです。パレットなどの物流資材を対象にするかは、各社の調達方針によります。RECO PALLETは、農業廃棄物と廃木材を原料にしているため、環境に配慮した物流資材の候補になります。" },
      { q: "GX（グリーントランスフォーメーション）とは何ですか？", a: "GXとは、化石燃料に頼った経済や社会を、クリーンなエネルギーを中心とした形に変え、脱炭素と経済成長の両立を目指す取り組みです。企業にとっては、省エネや環境配慮型の資材への切り替えも、GXにつながる身近な取り組みです。" },
      { q: "サーキュラーエコノミー（循環型経済）とは何ですか？", a: "使い終わったものを捨てずに、資源として回し続ける経済の仕組みです。RECO PALLETは、ヤシ殻や廃木材を原料にパレットを作り、使い終わった後は日本国内でバイオマス発電の燃料として再利用できます。サステナブルな物流を目指す企業に合った仕組みです。" },
      { q: "取引先からCO₂排出量の報告や削減を求められました。どうすればよいですか？", a: "まず、自社の電気や燃料の使用量と、購入している資材の量を把握することから始めます。そのうえで、減らしやすいところから対策します。電気の使用量は空調の省エネで、購入品に関わる排出は資材の切り替えで見直せます。当社では、導入製品のCO₂削減量の算出をお手伝いします。" },
      { q: "中小企業でも脱炭素やサステナビリティに取り組む必要がありますか？", a: "大企業が取引先を含めたサプライチェーン全体の排出量を把握するようになり、中小企業にも排出量の報告や削減の協力を求める動きがあります。早めに取り組むと、取引先への説明がしやすくなります。空調の省エネのように、電気代の削減につながる対策から始めるのがおすすめです。" },
    ],
  },
  {
    id: "recopallet",
    label: "RECO PALLET（バイオマスパレット）",
    color: "emerald",
    items: [
      { q: "RECO PALLETはどんな製品ですか？", a: "ベトナム産のヤシ殻と、廃木材を粉砕したチップを半分ずつ使って製造した環境配慮型物流パレットです。製造のために新たに木を伐採せず、製造工場は太陽光発電100%で稼働。製造時のCO₂排出量は実質ほぼゼロです。" },
      { q: "木製パレットやプラスチックパレットと何が違いますか？", a: "木製パレットは森林破壊の原因となり、プラスチックパレットは石油由来でCO₂排出が多いという課題があります。RECO PALLETは農業廃棄物を原料とするため森林破壊ゼロ、製造時CO₂排出実質ゼロを実現します。廃棄後はバイオマス発電燃料として再利用できる点も大きな違いです。" },
      { q: "RECO PALLETはどのくらいの強度がありますか？", a: "シングルタイプで動的負荷1,000〜1,250kg・静的負荷3,000kg、ダブルタイプで動的負荷1,250kg・静的負荷4,500kgです。過酷な物流現場にも対応できる高強度を備えています。" },
      { q: "RECO PALLETは輸出に使えますか？", a: "はい。200℃の高温プレス加工で製造されるためISPM15（木材梱包材の植物検疫規制）の免除認証を取得済みです。輸出時の燻蒸処理が不要で、通関をスムーズに行えます。" },
      { q: "RECO PALLETの耐水性・耐温度はどのくらいですか？", a: "水洗い可能で清掃が容易です。対応温度は−50〜150℃と幅広く、冷凍・冷蔵物流から高温環境まで対応できます。" },
      { q: "RECO PALLETを廃棄するにはどうすればよいですか？", a: "日本国内ではバイオマス発電の燃料として再利用できます。2023年1月にFIT認定を取得しており、廃棄パレットの回収は専門業者が対応します。廃棄してもCO₂を排出しないサーキュラーエコノミーを実現しています。" },
      { q: "最小発注数量（MOQ）はどのくらいですか？", a: "40フィートコンテナ（40\"HC）単位での発注となります。シングルタイプは1,500枚〜、ダブルタイプは360〜396枚（組立済）が目安です。" },
      { q: "保管スペースはどのくらい削減できますか？", a: "シングルパレットは重ねて収納できるネスティング設計のため、保管時の体積を通常のパレットより最大約70%減らせます。倉庫の有効活用にもつながります。" },
      { q: "エコなパレットを探しています。RECO PALLETの環境面の特長は何ですか？", a: "農業廃棄物のヤシ殻と、廃木材を粉砕したチップが原料で、製造のために新たに木を伐採しないことが一番の特長です。製造工場は太陽光発電100%（オフサイト）で稼働し、使い終わった後はバイオマス発電の燃料として再利用できます。原料・製造・使用後のすべてで環境負荷を抑えた、サステナブルなパレットです。" },
      { q: "今のパレットからRECO PALLETに切り替えるとき、設備の変更は必要ですか？", a: "標準サイズは1,100×1,100mmと1,200×1,000mmで、日本でよく使われるサイズに対応しています。お使いのフォークリフトや倉庫で使えることが多く、新しい設備への投資は基本的に必要ありません。自動倉庫や搬送ラインで使う場合は、寸法と耐荷重の事前確認をおすすめします。" },
    ],
  },
  {
    id: "continewm",
    label: "CONTINEWM（空調省エネシート）",
    color: "blue",
    items: [
      { q: "CONTINEWMとはどんな製品ですか？", a: "エアコンのフィルターに乗せるだけで消費電力を削減する空調省エネシートです。特殊天然鉱物の物性でエアコン内部の静電気を抑制し、熱交換効率を回復させます。工事不要・電源停止不要で設置できます。" },
      { q: "CONTINEWMはどのくらい電力を削減できますか？", a: "設置環境によりますが、目安として空調電力の約10%削減が期待できます。正確な効果は現地調査・電力計測にてご確認いただけます。" },
      { q: "CONTINEWMの設置に工事は必要ですか？", a: "工事は不要です。エアコンのフィルターの上に乗せるだけで設置完了です。電源停止も不要なため、営業時間中でも設置できます。" },
      { q: "CONTINEWMはどんなエアコンに使えますか？", a: "天井カセット型（4方向・2方向）・天吊り型・ルームエアコン・床置き型・冷蔵冷凍庫まで6タイプに対応しています。サイズに合わせてカットも可能です。" },
      { q: "CONTINEWMはどのくらいの期間使えますか？", a: "静電気を抑える性質は、練り込んだ特殊天然鉱物によるもので、半永久的に続きます。ただし、シートの樹脂は少しずつ劣化するため、屋内での使用は約10年が目安です。電気や動力は使いません。" },
      { q: "CONTINEWMの省エネ以外の効果はありますか？", a: "熱交換器・フィルターへの埃付着が軽減され、空気中の浮遊粉塵が約28%減少します（東京都内ビルでの実測値）。ニオイ軽減効果も多数報告されています。メンテナンス頻度も下がるため管理コストの削減にもつながります。" },
      { q: "CONTINEWMの導入実績はありますか？", a: "国内約8,000箇所以上に導入済み（2025年8月現在）。NTT東日本・デンソー・コカ・コーラボトラーズジャパン・株式会社明治など上場企業を含む多数の企業で採用されています。" },
      { q: "CONTINEWMはESGのどのスコープに対応しますか？", a: "スコープ2（エネルギーの間接排出）に対応します。電力使用量を削減することでCO₂排出量が減り、その削減量をESGレポートのスコープ2として計上できます。" },
      { q: "オフィスの脱炭素に、CONTINEWMはどう役立ちますか？", a: "オフィスで多くの電力を使う空調の消費電力を抑え、電気の使用に伴うCO₂排出（スコープ2）を減らします。エアコンのフィルター部分に置くだけで工事がいらないため、賃貸オフィスやテナントでも検討しやすい省エネ対策です。" },
      { q: "空調設備を更新しなくても省エネできますか？", a: "はい。CONTINEWMは今お使いのエアコンに設置するシートなので、機器を入れ替えずに省エネを始められます。設備を更新するまでの間の対策としても使えます。削減の目安は空調電力の約10%で、設置環境によって変わります。" },
    ],
  },
  {
    id: "cmfiber",
    label: "CM Fiber Cassette（冷水チラー用洗浄カセット）",
    color: "teal",
    items: [
      { q: "CM Fiber Cassetteとはどんな製品ですか？", a: "冷水チラー設備や冷却塔の循環水中に置くだけでスケール・藻類・細菌類を除去するノンケミカル洗浄カセットです。動力源・電気工事・薬剤は一切不要で、設備の水槽タンク内に沈めるだけで効果を発揮します。" },
      { q: "CM Fiber Cassetteはどんな設備に使えますか？", a: "冷水チラーの水槽タンクと冷却塔が主な利用先です。射出成型機冷却・エンジン塗装ライン冷却・食品製造設備など幅広い業種で導入実績があります。" },
      { q: "CM Fiber Cassetteは薬剤を使わなくてよいのですか？", a: "はい。特殊天然鉱物Clay Mineralを配合したPP極細ファイバーで、化学薬剤を一切使いません。薬剤使用が制限されている食品工場や医療施設にも対応できます。" },
      { q: "CMFC-SとCMFC-Aの違いは何ですか？", a: "CMFC-Sはスケール・サビ等の析出物除去に特化。CMFC-Aは藻類・細菌類の制菌に特化しています。設備の課題に応じて選択または併用します。" },
      { q: "CM Fiber Cassetteはどのくらいの量が必要ですか？", a: "設備の溜水量に対して水量1L：CMF1gが目安です。溜水200Lなら1カセット（200g）、600Lなら3カセットが目安となります。" },
      { q: "CM Fiber Cassetteはどのくらいの期間使えますか？", a: "概ね1年間使用可能です（水質による）。2〜3ヶ月に一度、高圧洗浄でメンテナンスすることで繰り返し使用できます。" },
      { q: "CM Fiber Cassetteのメンテナンス方法を教えてください。", a: "2〜3ヶ月に一度、設備から取り出して高圧洗浄機で汚れを洗い流し、脱水して再設置します。作業時は手袋・マスク着用を推奨します。特別な技術や資格は不要です。" },
      { q: "CM Fiber Cassetteの導入事例はありますか？", a: "プラスチック製品製造工場では15日後に配管・金型の詰まりが減少。自動車工場ではフィルターへのスライム付着量が顕著に減少。電子部品工場では1ヶ月後にTDS・導電率が大幅低下し水質改善を確認しています。" },
      { q: "CM Fiber Cassetteは環境対策になりますか？", a: "はい。化学薬剤を使わずに冷却水の汚れを抑えるため、薬剤の使用を減らしたい工場の環境対策に役立ちます。電気も使わず、洗って繰り返し使えます。スケールの付着を抑えることは、チラーや冷却塔の冷却能力の維持にもつながります。" },
      { q: "冷却塔（クーリングタワー）の藻やぬめりを、薬品を使わずに抑えられますか？", a: "はい。藻類や細菌類が増えるのを抑えるCMFC-Aを、冷却塔の水に沈めて使います。薬品も電気も使いません。" },
      { q: "チラーの冷却水の汚れで、配管や金型、フィルターが目詰まりします。対策になりますか？", a: "対策としてご検討いただけます。射出成形機の金型を冷やすチラーに入れた工場では、15日後に配管や金型の詰まりが減りました。効果は水質や設備によって変わります。" },
      { q: "スケール（水垢）が付くと、チラーや冷却塔にどんな影響がありますか？", a: "熱交換器や配管に付くと熱が伝わりにくくなり、冷却の効率が落ちます。水の通り道が狭くなり、ポンプの負荷も増えます。汚れをためないことが、設備の省エネにもつながります。" },
      { q: "冷却水の水処理や清掃の手間を減らせますか？", a: "設備への付着物が減ることで、清掃の回数や時間を軽くできます。カセットのお手入れは2〜3か月に一度、高圧洗浄機で洗うだけです。" },
    ],
  },
  {
    id: "company",
    label: "会社・サービスについて",
    color: "blue",
    items: [
      { q: "ELSソリューションズはどんな会社ですか？", a: "千葉県浦安市に拠点を置くESG・サステナビリティ関連製品の販売代理店です。2026年4月設立。RECO PALLET・CONTINEWM・CM Fiber Cassetteの3製品をBtoB向けに販売しています。" },
      { q: "販売エリアはどこですか？", a: "全国対応しています。お問い合わせフォームまたはお電話にてご連絡ください。" },
      { q: "サンプルや試用はできますか？", a: "製品によって対応が異なります。まずはお問い合わせページからご連絡いただければ、担当者よりご案内いたします。" },
      { q: "ESGレポートへの記載はどうすればよいですか？", a: "製品導入後のCO₂削減量・電力削減量の算出データをご提供します。GHGプロトコルに準拠した形式でご提出可能です。" },
      { q: "見積もりはどのように依頼すればよいですか？", a: "お問い合わせページのフォームに製品名・導入規模・設置環境をご記入ください。通常2営業日以内にご返信いたします。" },
      { q: "複数製品をまとめて導入できますか？", a: "はい。RECO PALLET・CONTINEWM・CM Fiber Cassetteを組み合わせることで、スコープ1・2・3をトータルでカバーするESG対策が可能です。まとめてご相談いただけます。" },
      { q: "導入後のサポート体制はどうなっていますか？", a: "導入後の効果測定データの提供・追加発注・メンテナンスに関するご相談など、継続的にサポートいたします。お気軽にお問い合わせください。" },
      { q: "請求書払いや掛売りには対応していますか？", a: "法人のお客様には請求書払いに対応しています。詳細はお問い合わせの際にご確認ください。" },
    ],
  },
];

// JSON-LD: 全問
const allItems = categories.flatMap((c) => c.items);
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: allItems.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

const productLinks = [
  {
    href: "/products/recopallet",
    name: "RECO PALLET",
    desc: "原料・ESGスコープ3・ラインナップ など",
    icon: TreePine,
    color: "emerald",
  },
  {
    href: "/products/continewm",
    name: "CONTINEWM",
    desc: "省エネ効果・設置方法・導入実績 など",
    icon: Zap,
    color: "blue",
  },
  {
    href: "/products/cm-fiber-cassette",
    name: "CM Fiber Cassette",
    desc: "設置量の目安・タイプ選択・メンテナンス など",
    icon: Layers,
    color: "teal",
  },
];

const colorMap: Record<string, { header: string; badge: string; hover: string; chevron: string; border: string }> = {
  emerald: {
    header: "bg-brand-600 text-white",
    badge:  "bg-brand-100 text-brand-700",
    hover:  "hover:bg-brand-50/60",
    chevron:"text-brand-600",
    border: "border-brand-300",
  },
  blue: {
    header: "bg-brand-600 text-white",
    badge:  "bg-brand-100 text-brand-700",
    hover:  "hover:bg-brand-50/60",
    chevron:"text-brand-600",
    border: "border-brand-300",
  },
  teal: {
    header: "bg-brand-600 text-white",
    badge:  "bg-brand-100 text-brand-700",
    hover:  "hover:bg-brand-50/60",
    chevron:"text-brand-600",
    border: "border-brand-300",
  },
};

const productColorMap: Record<string, string> = {
  emerald: "bg-brand-600 hover:bg-brand-700",
  blue:    "bg-brand-600 hover:bg-brand-700",
  teal:    "bg-brand-600 hover:bg-brand-700",
};

export default function FaqPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div>
        {/* Hero */}
        <section className="relative py-20 md:py-28 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-secondary/60 via-background to-background" />
          <div className="absolute top-10 right-0 w-[400px] h-[400px] rounded-full bg-primary/5 blur-3xl" />
          <div className="container relative z-10">
            <MotionDiv className="max-w-2xl" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
              <p className="text-sm font-medium tracking-[0.3em] uppercase text-primary mb-4">FAQ</p>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground leading-tight mb-4">
                よくある質問
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                ESG・脱炭素・SDGsの進め方、スコープ1・2・3の違い、各製品についての
                よくある質問をカテゴリ別にまとめています。
              </p>
            </MotionDiv>
          </div>
        </section>

        {/* カテゴリ別FAQ */}
        <section className="py-16 md:py-20 bg-white">
          <div className="container max-w-3xl">
            <div className="space-y-12">
              {categories.map((cat, ci) => {
                const c = colorMap[cat.color];
                return (
                  <MotionDiv
                    key={cat.id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: ci * 0.1 }}
                  >
                    {/* カテゴリヘッダー */}
                    <div className={`${c.header} rounded-t-xl px-6 py-4`}>
                      <h2 className="text-base font-bold">{cat.label}</h2>
                    </div>

                    {/* アコーディオン */}
                    <div className="divide-y divide-border/50 border-x border-b border-border/50 rounded-b-xl overflow-hidden">
                      {cat.items.map((item, i) => {
                        const qNum = categories.slice(0, ci).reduce((n, x) => n + x.items.length, 0) + i + 1;
                        return (
                          <details key={i} className="group bg-white">
                            <summary className={`flex items-center justify-between gap-4 px-6 py-5 cursor-pointer list-none ${c.hover} transition-colors`}>
                              <div className="flex items-center gap-3">
                                <span className={`text-xs font-bold px-2 py-0.5 rounded-full shrink-0 ${c.badge}`}>
                                  Q{qNum}
                                </span>
                                <span className="font-semibold text-foreground text-sm md:text-base">
                                  {item.q}
                                </span>
                              </div>
                              <ChevronDown className={`w-5 h-5 shrink-0 ${c.chevron} group-open:rotate-180 transition-transform duration-200`} />
                            </summary>
                            <div className="px-6 pb-5 pt-1 bg-secondary/20">
                              <p className={`text-sm text-muted-foreground leading-relaxed border-l-2 ${c.border} pl-4`}>
                                {item.a}
                              </p>
                            </div>
                          </details>
                        );
                      })}
                    </div>
                  </MotionDiv>
                );
              })}
            </div>
          </div>
        </section>

        {/* 製品別FAQへのリンク */}
        <section className="py-16 md:py-20 bg-secondary/30">
          <div className="container max-w-3xl">
            <MotionDiv
              className="text-center mb-10"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-sm font-medium tracking-[0.3em] uppercase text-primary mb-3">Product FAQ</p>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground">各製品のFAQはこちら</h2>
            </MotionDiv>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {productLinks.map((p, i) => (
                <MotionDiv
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                >
                  <Link
                    href={p.href}
                    className="flex flex-col h-full bg-white border border-border/50 rounded-xl p-5 hover:shadow-md transition-shadow no-underline group"
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <div className={`w-9 h-9 rounded-lg ${productColorMap[p.color]} flex items-center justify-center shrink-0 transition-colors`}>
                        <p.icon className="w-5 h-5 text-white" />
                      </div>
                      <span className="font-bold text-foreground text-sm">{p.name}</span>
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed flex-1">{p.desc}</p>
                    <div className="flex items-center gap-1 mt-4 text-xs font-semibold text-primary group-hover:gap-2 transition-all">
                      FAQを見る <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </Link>
                </MotionDiv>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 bg-background">
          <div className="container text-center">
            <MotionDiv
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                ご不明な点はお気軽にご連絡ください
              </h2>
              <p className="text-muted-foreground max-w-xl mx-auto mb-8">
                FAQで解決しない場合は、お問い合わせフォームまたはお電話にてご相談ください。
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center bg-primary hover:bg-primary/90 text-primary-foreground px-10 h-12 text-base font-medium rounded-md transition-colors no-underline"
              >
                お問い合わせ <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </MotionDiv>
          </div>
        </section>
      </div>
    </>
  );
}
