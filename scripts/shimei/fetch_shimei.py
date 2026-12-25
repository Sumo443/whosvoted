import json,re,urllib.request,urllib.parse,time
API='https://kokkai.ndl.go.jp/api/'
def get(path,**q):
    q['recordPacking']='json'
    u=API+path+'?'+urllib.parse.urlencode(q)
    for i in range(4):
        try: return json.load(urllib.request.urlopen(u,timeout=60))
        except Exception as e: time.sleep(3); err=e
    raise err
D={'〇':0,'一':1,'二':2,'三':3,'四':4,'五':5,'六':6,'七':7,'八':8,'九':9}
def k2n(s):
    t=c=0
    for ch in s:
        if ch=='百': t+=(c or 1)*100; c=0
        elif ch=='十': t+=(c or 1)*10; c=0
        else: c=D[ch]
    return t+c
KN='[〇一二三四五六七八九十百]+'
# list meetings
dates=[];start=1
while True:
    j=get('meeting_list',nameOfHouse='衆議院',nameOfMeeting='本会議',any='投票した者の氏名',**{'from':'1947-01-01'},maximumRecords=100,startRecord=start)
    dates+= [(m['date'],m['session']) for m in j.get('meetingRecord',[])]
    if not j.get('nextRecordPosition'): break
    start=j['nextRecordPosition']
print(len(dates),dates[-5:])
out={}
for d,s in dates:
    j=get('meeting',nameOfHouse='衆議院',nameOfMeeting='本会議',**{'from':d,'until':d},maximumRecords=10)
    for m in j.get('meetingRecord',[]):
        t='\n'.join(sp['speech'] for sp in m['speechRecord'])
        k=t.find('内閣総理大臣の指名')
        k2=t.find('内閣総理大臣の指名を行います')
        if k2<0: continue
        lines=t[k2:].splitlines()
        rounds=[];cur=None;lst=None;counts=[];total=None
        for l in lines:
            tt=re.search('投票総数(?:は)?('+KN+')',l)
            if tt: total=k2n(tt.group(1)); counts=[]; continue
            c=re.match(r'^\s{6,}(.+?)君\s+('+KN+r')\s*$',l)
            if c and not lst: counts.append([re.sub(r'\s','',c.group(1)),k2n(c.group(2))]); continue
            w=re.match(r'^\s{6,}ほかに(.+?)\s+('+KN+')',l)
            if w: counts.append(['#'+re.sub(r'\s','',w.group(1)),k2n(w.group(2))]); continue
            if l.startswith('○') or '◇' in l:
                if cur: cur['closed']=True
                lst=None; continue
            tr=l.strip()
            nameLine=bool(re.search(r'君(\s{2,}|$)',tr)) and not tr[:1] in '〔（'
            if not nameLine and re.search('(氏名|もの)$',tr):
                if not cur or cur.get('closed'):
                    cur={'total':total,'c':counts[:],'v':{}}; rounds.append(cur)
                h=re.match(r'^(.+?)君に投票した者の氏名$',tr)
                lst=re.sub(r'\s','',h.group(1)) if h else '#'+tr
                cur['v'][lst]=[]; continue
            if lst and nameLine:
                for n in re.split(r'君(?:\s{2,}|$)',tr):
                    n=re.sub(r'\s','',n)
                    if n: cur['v'][lst].append(n)
        for r in rounds: r.pop('closed',None)
        if rounds: out[d]={'session':s,'issue':m['issueID'],'url':m['meetingURL'],'rounds':rounds}
    time.sleep(0.5)
json.dump(out,open('shimei.json','w'),ensure_ascii=False,indent=0)
for d,x in out.items():
    msg=[]
    for r in x['rounds']:
        cm=dict(r['c']); s=sum(len(v) for v in r['v'].values())
        bad=[f"{a}{cm.get(a)}/{len(b)}" for a,b in r['v'].items() if a in cm and cm[a]!=len(b)]
        msg.append(f"tot{r['total']} list{s} {' '.join(bad)}")
    print(d,x['session'],' | '.join(msg))
