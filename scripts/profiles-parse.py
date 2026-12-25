# 衆議院「議員情報」の略歴ページ（itdb_giinprof）から、学歴と経歴の分類を取り出す。
# 使い方: python3 scripts/profiles-parse.py <略歴HTMLのフォルダ> > src/data/profiles.json
import re, glob, json, sys
EDU = re.compile(r'([^\s、。○，,（）()「」・]{1,24}?(?:大学院|大学|高等専門学校|専門学校|高等学校|高校|中学校))([^、。○]*?)(卒業|卒|修了|中退|中途退学|退学)')
TAGS = [
  ("kanryo", "官僚", re.compile(r'入省|入庁|(?<!大臣)(省|庁)(?!顧問)[^、。○大臣政務]{0,14}(勤務|職員|課長補佐|課長|事務官|係長|室長|審議官|企画官|参事官|局長|官房)')),
  ("chiho", "地方議員", re.compile(r'(都|道|府|県)議会議員|(都|道|府|県)議|市議会議員|区議会議員|町議会議員|村議会議員|市会議員|市議|区議|町議')),
  ("shucho", "首長", re.compile(r'(?<![副])(知事|市長|町長|村長)(?!補佐|室)')),
  ("hisho", "議員秘書", re.compile(r'議員.{0,12}秘書|政策担当秘書|公設.{0,4}秘書')),
  ("seikei", "松下政経塾", re.compile(r'松下政経塾')),
  ("bengoshi", "弁護士", re.compile(r'弁護士')),
  ("ishi", "医師・歯科医師", re.compile(r'(?<![獣])医師')),
  ("media", "記者・アナウンサー", re.compile(r'記者|アナウンサー|キャスター')),
  ("kinyu", "銀行・証券", re.compile(r'(銀行|証券)(?![^、。○]{0,8}関係団体)')),
  ("keiei", "会社経営", re.compile(r'代表取締役|(?<!会)社長')),
]
out = []
for f in sorted(glob.glob(sys.argv[1] + '/*.html')):
    t = open(f, 'rb').read().decode('cp932', errors='replace')
    t = re.sub(r'<[^>]+>', '\n', t)
    L = [l.strip() for l in t.split('\n') if l.strip()]
    k = [i for i, l in enumerate(L) if re.match(r'^\S+　\S+（.+）$', l) and i > 20][0]
    name = L[k].split('（')[0].replace('　', '')
    j = k + 2; bio = []
    while not re.match(r'^（(令和|平成).+現在）$', L[j]): bio.append(L[j]); j += 1
    bio = ''.join(bio)
    edu = []
    for m in EDU.finditer(bio):
        school = re.sub(r'^.*?(?:に生まれる|生まれ|出身|生|経て|及び|、)', '', m.group(1))
        edu.append({"school": school, "detail": m.group(2), "status": m.group(3)})
    univ = next((re.sub(r'大学院$', '', e["school"]) if e["school"].endswith("大学院") else e["school"]
                 for e in edu if re.search(r'大学(院)?$', e["school"])), None)
    if univ and univ.endswith("大学院"): univ = univ[:-1]
    # 「元〇〇県知事の秘書」「市長選挙に落選」などは首長の経歴に数えない
    clean = re.sub(r'[^、。○（]*(知事|市長|町長|村長)[^、。○]{0,10}秘書|（元[^）]*）|[^、。○]*選挙[^、。○]{0,4}落選', '', bio)
    tags = [k for k, _, rx in TAGS if rx.search(clean)]
    out.append({"pid": f[-8:-5], "name": name, "univ": univ, "edu": edu, "tags": tags, "asof": L[j][1:-1]})
json.dump({"tags": [[k, l] for k, l, _ in TAGS], "members": out}, sys.stdout, ensure_ascii=False)
