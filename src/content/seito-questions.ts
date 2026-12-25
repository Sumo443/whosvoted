// 推し政党診断の問い。どの会派がどう考えるかは、運営者の判断ではなく、
// 衆議院が「議案審議経過情報」で公表している、本会議での各会派の賛否（2026年）だけで決める。
// 1 = 賛成した、-1 = 反対した、0 = 公表された賛成・反対のどちらにも名前がない
export type Party = "jimin" | "chudo" | "ishin" | "kokumin" | "sansei" | "mirai" | "kyosan";
export const PARTIES: { id: Party; name: string; kaiha: string }[] = [
  { id: "jimin", name: "自民党", kaiha: "自由民主党・無所属の会" },
  { id: "chudo", name: "中道", kaiha: "中道（2026年秋まで「中道改革連合・無所属」）" },
  { id: "ishin", name: "日本維新の会", kaiha: "日本維新の会" },
  { id: "kokumin", name: "国民民主党", kaiha: "国民民主党・無所属クラブ" },
  { id: "sansei", name: "参政党", kaiha: "参政党" },
  { id: "mirai", name: "チームみらい", kaiha: "チームみらい" },
  { id: "kyosan", name: "日本共産党", kaiha: "日本共産党" },
];

export type SeitoQ = {
  scene: string;      // 身近な場面
  policy: string;     // 法案の中身（法案の「理由」をもとに、言い換えたもの）
  bill: string;       // 正式な法案名
  by: string;         // 提出者
  date: string;       // 衆議院本会議で採決した日
  result: string;     // 衆議院での結果
  keika: string;      // 衆議院「議案審議経過情報」のページ
  votes: Record<Party, 1 | -1 | 0>;
};

const K = (id: string) => `https://www.shugiin.go.jp/internet/itdb_gian.nsf/html/gian/keika/${id}.htm`;

export const SEITO_QUESTIONS: SeitoQ[] = [
  {
    scene: "スーパーで、食料品の値段が上がり続けている。",
    policy: "物価高への対策として、2027年4月から2年間だけ、食料品の消費税（今は8%）を1%に下げる。あわせて、中低所得の働く人に支援金を配る。",
    bill: "租税及び社会保険料による負担の軽減のための飲食料品に係る消費税率の臨時的な引下げ及び就業者負担軽減支援金の支給に関する法律案",
    by: "内閣", date: "2026-11-06", result: "可決", keika: K("1DE342E"),
    votes: { jimin: 1, chudo: -1, ishin: 1, kokumin: -1, sansei: -1, mirai: -1, kyosan: -1 },
  },
  {
    scene: "国会議員の数は、今のままでいい？",
    policy: "衆議院議員の数を465人から434人に減らす（比例代表で選ぶ議員を176人から145人に）。",
    bill: "現行の衆議院選挙制度の見直しのための公職選挙法の一部を改正する等の法律案",
    by: "衆議院議員（加藤勝信君ほか）", date: "2026-12-01", result: "可決", keika: K("1DE378A"),
    votes: { jimin: 1, chudo: -1, ishin: 1, kokumin: 1, sansei: -1, mirai: -1, kyosan: -1 },
  },
  {
    scene: "大地震で、東京の国の機能が止まってしまったら。",
    policy: "大きな災害に備えて「副首都」を指定し、その整備を国が計画的に進めるための法律をつくる。",
    bill: "国家社会機能継続性確保施策及び副首都の整備に係る施策の推進に関する法律案",
    by: "衆議院議員（簗和生君ほか）", date: "2026-07-15", result: "修正して可決", keika: K("1DE2ACE"),
    votes: { jimin: 1, chudo: -1, ishin: 1, kokumin: -1, sansei: -1, mirai: 1, kyosan: -1 },
  },
  {
    scene: "有罪が確定した事件で、裁判のやり直しを求めている人がいる。",
    policy: "裁判のやり直し（再審）を始めると決まったとき、検察官がその決定に不服を申し立てることを認めないようにする。",
    bill: "刑事訴訟法の一部を改正する法律案（議員提出）",
    by: "衆議院議員（西村智奈美君ほか）", date: "2026-06-16", result: "否決", keika: K("1DE2846"),
    votes: { jimin: -1, chudo: 1, ishin: -1, kokumin: -1, sansei: -1, mirai: 1, kyosan: 1 },
  },
  {
    scene: "顔認証のカメラが、街のあちこちに増えてきた。",
    policy: "顔など体の特徴の情報は、本人が求めれば使うのをやめさせやすくし、個人情報を違法に扱ってもうけた事業者には課徴金を科す。一方で、統計づくりなどのためなら、本人の同意なしに個人情報を渡せるようにする。",
    bill: "個人情報の保護に関する法律等の一部を改正する法律案",
    by: "内閣", date: "2026-05-26", result: "可決", keika: K("1DE26F2"),
    votes: { jimin: 1, chudo: -1, ishin: 1, kokumin: 1, sansei: -1, mirai: 1, kyosan: -1 },
  },
  {
    scene: "観光地が、海外からの旅行者でにぎわっている。",
    policy: "ビザなしで短期の観光などに来る外国人に、事前に認証を受けることを入国の条件にする。外国人の在留資格の変更などの手数料の上限も引き上げる。",
    bill: "出入国管理及び難民認定法及び出入国管理及び難民認定法第二条第五号ロの旅券を所持する外国人の上陸申請の特例に関する法律の一部を改正する法律案",
    by: "内閣", date: "2026-04-28", result: "可決", keika: K("1DE1F16"),
    votes: { jimin: 1, chudo: -1, ishin: 1, kokumin: 1, sansei: 1, mirai: 1, kyosan: -1 },
  },
  {
    scene: "お米の値段が、去年より大きく上がった。",
    policy: "米の値上がりで起きた問題に対応して、大手の米の販売業者に一定量の在庫を常に持たせ、在庫の量の報告を義務にする。国が米の生産量を調整する方針についての決まりはなくす。",
    bill: "主要食糧の需給及び価格の安定に関する法律の一部を改正する法律案",
    by: "内閣", date: "2026-06-03", result: "可決", keika: K("1DE25DA"),
    votes: { jimin: 1, chudo: 1, ishin: 1, kokumin: 1, sansei: -1, mirai: 1, kyosan: -1 },
  },
  {
    scene: "皇室の方の結婚のニュースを見た。",
    policy: "女性の皇族が皇族以外の男性と結婚しても皇族のまま残れるようにし、皇族が、かつての皇族の男系の子孫の男性を養子に迎えられるようにする。",
    bill: "皇室典範等の一部を改正する法律案",
    by: "内閣", date: "2026-07-10", result: "可決", keika: K("1DE2B16"),
    votes: { jimin: 1, chudo: 1, ishin: 1, kokumin: 1, sansei: 1, mirai: 0, kyosan: -1 },
  },
  {
    scene: "子どもの高校の授業料のことを考えている。",
    policy: "高校の授業料の支援（就学支援金）を、親の収入に関係なく受けられるようにする。",
    bill: "高等学校等就学支援金の支給に関する法律の一部を改正する法律案",
    by: "内閣", date: "2026-03-13", result: "可決", keika: K("1DE151A"),
    votes: { jimin: 1, chudo: 1, ishin: 1, kokumin: 1, sansei: -1, mirai: 1, kyosan: 1 },
  },
  {
    scene: "いつか、憲法改正の国民投票があるかもしれない。",
    policy: "国民投票を投票しやすくするため、投票所の立会人を選ぶ条件をゆるめるなど手続きを整え、FMラジオでも憲法改正案の広報放送ができるようにする。",
    bill: "日本国憲法の改正手続に関する法律の一部を改正する法律案",
    by: "衆議院議員（新藤義孝君ほか）", date: "2026-06-19", result: "可決", keika: K("1DE28DE"),
    votes: { jimin: 1, chudo: 1, ishin: 1, kokumin: 1, sansei: 1, mirai: 1, kyosan: -1 },
  },
  {
    scene: "近所の空き地に、太陽光パネルがずらりと並んでいる。",
    policy: "これから大量に出てくる使用済みの太陽光パネルについて、事業用のパネルを捨てる事業者に、捨てる量を減らしたりリサイクルしたりする取り組みを求める。",
    bill: "太陽電池廃棄物の再資源化等の推進に関する法律案",
    by: "内閣", date: "2026-05-12", result: "可決", keika: K("1DE25EE"),
    votes: { jimin: 1, chudo: 1, ishin: 1, kokumin: 1, sansei: -1, mirai: 1, kyosan: 1 },
  },
  {
    scene: "外国のスパイ事件のニュースを見た。",
    policy: "国の政策に役立つ情報の収集（インテリジェンス）の大事なことを話し合う「国家情報会議」を、内閣に置く。",
    bill: "国家情報会議設置法案",
    by: "内閣", date: "2026-04-23", result: "可決", keika: K("1DE1FCA"),
    votes: { jimin: 1, chudo: 1, ishin: 1, kokumin: 1, sansei: 1, mirai: 1, kyosan: -1 },
  },
];
