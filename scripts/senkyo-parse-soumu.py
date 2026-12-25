import re,json
L0=open('halves.txt').read().splitlines()
L=[];i=0
while i<len(L0):
    l=L0[i]
    if re.match(r'^\s*[当落] ',l) and not re.search(r'[\d,]{2,}',l):
        l=l+' '+re.sub(r'[\U000E0100-\U000E01EF]','',L0[i+1]).strip(); i+=1
    L.append(l); i+=1
D=re.compile(r'^\s*(\S+?)\s*第(\d+)区\s+供託物没収点\s+([\d,.]+)')
C=re.compile(r'^\s*(当|落)\s+(.+?)\s+(\d{2,3})\s+(.+?)\s+(新|前|元)\s+(.*?)\s*([\d,]{2,}(?:\.\d+)?)(?:\s+(重))?(?:\s+([\d.]+|×))?\s*$')
P=re.compile(r'^\s*\((.+?)\)')
out=[];cur=None;last=None
for l in L:
    m=D.match(l)
    if m:
        cur={'pref':m.group(1),'no':int(m.group(2)),'cands':[]};out.append(cur);last=None;continue
    m=C.match(l)
    if m and cur is not None:
        last={'win':m.group(1)=='当','ballot':re.sub(r'\s','',m.group(2)),'age':int(m.group(3)),'party':re.sub(r'\s','',m.group(4)),'status':m.group(5),'votes':float(m.group(7).replace(',','')),'dual':bool(m.group(8)),'sekihai':m.group(9)}
        last['name']=last['ballot'];cur['cands'].append(last);continue
    m=P.match(l)
    if m and last is not None and last['name']==last['ballot']:
        last['name']=re.sub(r'\s','',m.group(1))
print(len(out),sum(len(d['cands']) for d in out))
bad=[(d['pref'],d['no'],len(d['cands']),sum(c['win'] for c in d['cands'])) for d in out if sum(c['win'] for c in d['cands'])!=1 or len(d['cands'])<2]
print(bad[:20])
json.dump(out,open('cand.json','w'),ensure_ascii=False)
