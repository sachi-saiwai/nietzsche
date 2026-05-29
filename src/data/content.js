export const profile = {
  name: 'フリードリヒ・ニーチェ',
  nameEn: 'Friedrich Wilhelm Nietzsche',
  years: '1844 — 1900',
  role: '哲学者 · 古典文献学者 · 詩人',
  tagline: '神は死んだ。しかし、人間はまだその影の中で生きている。',
  portrait: `${import.meta.env.BASE_URL}nietzsche-portrait.jpg`,
  portraitCredit:
    'Friedrich Hartmann, ca. 1875（Wikimedia Commons · パブリックドメイン）',
}

export const bioParagraphs = [
  `1844年10月15日、プロイセン王国のレーケン（現ドイツ）に、ルター派牧師の子として誕生。父と弟の早死により、母フランシスカと妹エリザベート（後のフォルクスマイスター夫人）と暮らした。`,
  `ボン大学で神学を学びながらも古典文献学に傾倒。シューペンハウアーとワーグナーに出会い、初期思想の基盤を形成。24歳でライプツィヒ大学で博士号を取得し、翌年バーゼル大学の古典文献学教授に就任——当時最年少の教授の一人だった。`,
  `しかし1870年代から眼病・頭痛・嘔吐に苦しみ、1879年に教授職を辞職。スイス（シルス・マリア）、イタリア、フランスを転々とする「放浪の哲学者」となった。1882年、ルー・サロメとの関係が決裂し、精神的に孤立。1883年から『ツァラトゥストラ』の執筆を開始。`,
  `1889年1月、トリノの通りで精神的崩壊。以後11年間、母と妹の介護下でヴァイマールで過ごし、1900年8月25日に死去。死後、妹エリザベートが遺稿を改竄し、ナチズムとの結びつきを生んだが、これはニーチェ本人の意図とは無関係である。`,
]

export const works = [
  {
    year: 1872,
    title: '悲劇の誕生',
    titleEn: 'Die Geburt der Tragödie',
    period: '第一期',
    desc: 'ディオニュソス（狂気・解体）とアポロン（形式・美）の統合を通じ、ギリシア悲劇の本質を探究。ソクラテス以降の西洋文化の衰退を論じた処女作。',
  },
  {
    year: 1878,
    title: '人間的、すべてあまりに人間的なもの',
    titleEn: 'Menschliches, Allzumenschliches',
    period: '第二期',
    desc: '格言形式で、道徳・宗教・芸術への懐疑を展開。「自由精神」の宣言とも言える。',
  },
  {
    year: 1881,
    title: '曙光',
    titleEn: 'Morgenröte',
    period: '第二期',
    desc: '道徳の偏見を一つずつ解体。習慣と道徳の違いを問い、新しい「黎明」を迎える。',
  },
  {
    year: 1882,
    title: '歓喜の知',
    titleEn: 'Die fröhliche Wissenschaft',
    period: '第二期',
    desc: '「神は死んだ」宣言、永劫回帰の思想の萌芽。詩と哲学が融合した、最も「明るい」著作の一つ。',
  },
  {
    year: 1883,
    title: 'ツァラトゥストラはこう語った',
    titleEn: 'Also sprach Zarathustra',
    period: '第三期',
    desc: '超人、永劫回帰、最後の人間を説く詩的哲学書。ニーチェ自身が「第五福音書」と呼んだ最高傑作。',
  },
  {
    year: 1886,
    title: '善悪の彼岸',
    titleEn: 'Jenseits von Gut und Böse',
    period: '第三期',
    desc: '哲学の偏見を批判し、新しい哲学者像——「未来の哲学者」を提示。',
  },
  {
    year: 1887,
    title: '道徳の系譜',
    titleEn: 'Zur Genealogie der Moral',
    period: '第三期',
    desc: '主人道徳と奴隷道徳の系譜学。道徳の歴史的起源を暴く、ニーチェ道徳論の中核。',
  },
  {
    year: 1888,
    title: '反キリスト',
    titleEn: 'Der Antichrist',
    period: '第三期',
    desc: 'キリスト教の徹底批判。弱者の道徳、来世信仰、生の否定を糾弾。',
  },
  {
    year: 1888,
    title: 'ニーチェ反ワーグナー',
    titleEn: 'Der Fall Wagner',
    period: '第三期',
    desc: 'かつての盟友ワーグナーを「頹廃」の象徴として批判。芸術と生命の関係を問う。',
  },
]

export const quotes = [
  {
    text: '危険なことは一つもない。人生を最大限に生きることだけが、危険なのだ。',
    source: 'ツァラトゥストラはこう語った',
  },
  {
    text: '自分自身に正直であれ。そうすれば、どんな悪徳もあなたを傷つけることはない。',
    source: '善悪の彼岸',
  },
  {
    text: '深淵を長く覗いていると、深淵もまたおまえを覗き返すのだ。',
    source: '善悪の彼岸',
  },
  {
    text: '生きることへの最大の試練は、同じ生をもう一度、何度も繰り返すという考えである。',
    source: '歓喜の知 §341',
  },
  {
    text: '汝自身になりなさい。汝がなすべきことをなせ。',
    source: 'ツァラトゥストラはこう語った',
  },
  {
    text: '道徳は弱者の発明である。強者は自らの法を創造する。',
    source: '道徳の系譜（意訳）',
  },
]

export const timeline = [
  { year: 1844, event: 'レーケンに誕生。父カール・ルートヴィヒ・ニーチェはルター派牧師' },
  { year: 1849, event: '父が死去。家族はナウエンブルクへ移住' },
  { year: 1865, event: 'ボン大学入学。神学から古典文献学へ転向' },
  { year: 1868, event: 'ライプツィヒでショーペンハウアー、ワーグナーと出会う' },
  { year: 1869, event: '24歳でバーゼル大学古典文献学教授に就任' },
  { year: 1870, event: '普仏戦争に志願。傷病で帰国、健康悪化の始まり' },
  { year: 1872, event: '『悲劇の誕生』出版。ワーグナーとの関係に亀裂' },
  { year: 1879, event: '教授職を辞職。以後、放浪の執筆生活' },
  { year: 1882, event: 'ルー・サロメとの関係決裂。『歓喜の知』完成' },
  { year: 1883, event: '『ツァラトゥストラ』第一部出版開始' },
  { year: 1888, event: '最後の創造的年。複数の著作を完成' },
  { year: 1889, event: 'トリノで精神的崩壊。「ディオニュソス」への署名の書簡' },
  { year: 1900, event: 'ヴァイマールにて死去（56歳）' },
]

export const navItems = [
  { id: 'about', label: '略歴' },
  { id: 'works', label: '著作' },
  { id: 'philosophy', label: '思想' },
  { id: 'quotes', label: '名言' },
  { id: 'timeline', label: '年表' },
  { id: 'influence', label: '影響' },
]
