"""Offline context probe for the LCM. Run python primitive_probe.py or pass a quoted sentence containing zavi."""
from autoling_5w import Lexicon, FiveWInformant, DIMENSION_OF
import re,sys
def words(s): return re.findall(r"[^\W\d_]+",s.lower())
labels={w:r for r,ws in {
 'who':'maya noah she he', 'what':'reads writes books letters rests works stays travels',
 'where':'home outside here', 'when':'today tomorrow yesterday','why':'curiosity necessity',
 'f':'from'}.items() for w in ws.split()}
samples=['maya reads books','noah writes letters','maya rests today','noah rests outside',
         'today maya works','here noah stays','she works from curiosity','he travels home tomorrow',
         'she writes letters today','tomorrow she reads books']
class Probe:
 def __init__(self,lexicon,examples):
    self.lex=Lexicon(lexicon)
    self.inf=FiveWInformant(self.lex,['and','but'])
    self.frames={}
    for s in examples:
        tokens=words(s)
        self.inf.observe(tokens)
        for c in self.inf.clauses(tokens):
            f=tuple(self.lex.label(w,c) for w in c)
            if '?' in f: raise ValueError('Unknown training label')
            self.frames.setdefault(f,[]).append(s)
 def infer(self,s,target='zavi',neighbors=True):
    target=target.lower()
    if target.upper() in self.lex.t: raise ValueError('Use a held-out target')
    matches=[]
    for c in self.inf.clauses(words(s)):
        if target not in c: continue
        candidates={}
        for role in sorted(DIMENSION_OF):
            f=tuple(role if w==target else self.lex.label(w,c) for w in c)
            if f in self.frames: candidates[role]=self.frames[f]
        # Prefer frames with the same left neighbor, if attested.
        i=c.index(target)
        if neighbors and i:
            anchored={r:[a for a in examples if words(a)[i-1]==c[i-1]]
                      for r,examples in candidates.items()}
            candidates={r:v for r,v in anchored.items() if v} or candidates
        matches.append(candidates)
    if not matches: raise ValueError('Include the target')
    common=set.intersection(*(set(m) for m in matches))
    status=('unsupported' if not all(matches) else 'conflict' if not common else
            'ambiguous' if len(common)>1 else 'unique')
    return status,sorted(common),matches
p=Probe(labels,samples)
if __name__=='__main__':
 if len(sys.argv)>1:
    print(p.infer(' '.join(sys.argv[1:])))
 else:
    cases=[
    ('zavi writes books','unique',['who']),
    ('noah reads zavi','unique',['what']),
    ('maya travels zavi today','unique',['where']),
    ('she travels outside zavi','unique',['when']),
    ('he works from zavi','unique',['why']),
    ('zavi he reads letters','unique',['when']),
    ('she rests zavi','ambiguous',['when','where']),
    ('she rests zavi and zavi he reads letters','unique',['when']),
    ('she rests zavi but he travels zavi today','unique',['where']),
    ('zavi writes books and he works from zavi','conflict',[]),
    ('she zavi from letters today','unsupported',[]),
    ('she reads zavi tomorrow','ambiguous',['what','where'])]
    for s,status,roles in cases:
        result=p.infer(s)
        print(s,'| position only:',p.infer(s,neighbors=False)[1],'=>',result[0],result[1])
        assert result[:2]==(status,roles)
        assert p.infer(s.replace('zavi','noku')+'.','noku')==result
    print('12 checks + 12 rename/punctuation checks passed')
    print('Original reading:',p.lex.reading(words('noah reads zavi')))
    print('Original collapsed frame:',p.lex.frame(words('maya reads books')))
    print('Failure: intended time in noah reads zavi (e.g. tomorrow), predicted:',p.infer('noah reads zavi'))
    print('Counterexample: "she rests zavi and zavi he reads letters" assumes both instances have the same role.')
    print('Unseen order, intended when:',p.infer('zavi she travels home'))
    more=Probe(labels,samples+['she reads today'])
    print('After adding the observation she reads today:',more.infer('noah reads zavi'))
    print('With a second clause:',more.infer('noah reads zavi and zavi he reads letters'))
