"""Interactive, offline Klein role review. One SQLite file per installation."""
import sqlite3,json
from primitive_probe import Probe, labels, samples, words, DIMENSION_OF
names=dict(who='a person',what='a thing or action',where='a place',when='a time',why='a reason')
class Review:
 def __init__(self,path='local-feedback.sqlite',speaker='me'):
    if not speaker.strip(): raise ValueError('Choose a profile')
    self.user=speaker
    self.db=sqlite3.connect(path)
    self.db.execute('CREATE TABLE IF NOT EXISTS feedback (id INTEGER PRIMARY KEY, user TEXT, context TEXT, pattern TEXT, role TEXT, proposal TEXT, evidence TEXT)')
 def history(self):
    return self.db.execute('select id,context,pattern,role,proposal from feedback where user=? order by id',(self.user,)).fetchall()
 def read(self,s,t='zavi'):
    t=t.lower().strip()
    if words(t)!=[t]: raise ValueError('Use a single unfamiliar word')
    p=Probe(labels,samples)
    context=json.dumps([words(s),t])
    broad=p.infer(s,t,False)
    narrow=p.infer(s,t,True)
    # Structural signature preserves position and left neighbor, masks target.
    pattern=json.dumps([(i,p.lex.label(w,words(s)) if w!=t else '*',words(s)[i-1] if i and w==t else '') for i,w in enumerate(words(s))])
    rows=self.history()
    latest={r[1]:r for r in rows}
    past=latest.get(context)
    # Only score guesses made by the base Klein probe. Never count replays.
    guess=narrow[1][0] if len(narrow[1])==1 else None
    related=[r for r in latest.values() if r[2]==pattern and r[4]==guess and guess]
    hits=sum(r[3]==guess for r in related)
    misses=len(related)-hits
    status='ask'; role=None
    if past and past[3]:
        status='recalled'; role=past[3]
        message=f'You last said “{t}” meant {names[role]} here. Is that still right?'
    elif past:
        message=f'I withdrew my previous reading. What does “{t}” refer to here?'
    elif not broad[1]:
        message=f'I cannot resolve “{t}” from these patterns. What does it mean here?'
    elif guess and not misses:
        message=f'I think “{t}” refers to {names[guess]}. Is that right?'
    else:
        choices=', '.join(names[x] for x in broad[1])
        message=f'Does “{t}” refer to {choices}, or something else?'
    return dict(user=self.user,status=status,role=role,message=message,guess=guess,
        support=hits,counterexamples=misses,context=context,pattern=pattern,
        evidence={'position':broad,'neighbor':narrow},version=rows[-1][0] if rows else 0)
 def teach(self,r,answer):
    a=answer.strip().lower()
    if a in ('skip','','unsure'):return
    if a=='yes':
        if r['role']:return
        if not r['guess'] or r['counterexamples'] or not r['message'].startswith('I think'):raise ValueError('Choose a role explicitly')
        a=r['guess']
    if a=='no':a=None
    elif a not in names:raise ValueError('Use who, what, where, when, why, no or skip')
    with self.db:
        self.db.execute('BEGIN IMMEDIATE')
        h=self.history()
        if r['user']!=self.user or r['version']!=(h[-1][0] if h else 0): raise ValueError('Stale or wrong profile; review again')
        self.db.execute('insert into feedback(user,context,pattern,role,proposal,evidence) values(?,?,?,?,?,?)',
            (self.user,r['context'],r['pattern'],a,r['guess'],json.dumps(r['evidence'])))
if __name__=='__main__':
    db=Review(speaker=input('Local profile: ').strip() or 'me')
    while True:
        s=input('Sentence (blank quits): ')
        if not s:break
        t=input('Unfamiliar word [zavi]: ') or 'zavi'
        try:
            r=db.read(s,t)
            print(r['message'])
            print('Similar cases: %d supported, %d contradicted.'%(r['support'],r['counterexamples']))
            a=input('yes / no / who / what / where / when / why / skip / evidence: ')
            if a=='evidence':
                print(json.dumps(r['evidence'],indent=2));a=input('Feedback: ')
            db.teach(r,a)
        except ValueError as e:print(e)
