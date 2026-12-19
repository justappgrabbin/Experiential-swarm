from reflect import Review
import tempfile,unittest
class Tests(unittest.TestCase):
 def setUp(self):
    t=tempfile.TemporaryDirectory();self.addCleanup(t.cleanup)
    self.path=t.name+'/test.db'
    self.d=Review(self.path);self.s='noah reads zavi'
 def test_no_self_grading(self):
    for i in range(10):self.assertEqual(self.d.read(self.s)['support'],0)
    self.assertFalse(self.d.history())
 def test_reopen(self):
    self.d.teach(self.d.read(self.s),'when');self.d.db.close()
    self.assertEqual(Review(self.path).read(self.s)['role'],'when')
 def test_profile(self):
    self.d.teach(self.d.read(self.s),'when')
    self.assertIsNone(Review(self.path,'another').read(self.s)['role'])
 def test_scope(self):
    self.d.teach(self.d.read(self.s),'when')
    r=self.d.read('maya reads zavi')
    self.assertIsNone(r['role']);self.assertEqual(r['counterexamples'],1)
    self.assertFalse(r['message'].startswith('I think'))
 def test_revision(self):
    for a in ('yes','when'):self.d.teach(self.d.read(self.s),a)
    self.assertEqual(len(self.d.history()),2)
    r=self.d.read(self.s);self.assertEqual((r['support'],r['counterexamples'],r['role']),(0,1,'when'))
 def test_positive(self):
    self.d.teach(self.d.read(self.s),'yes')
    self.assertEqual(self.d.read('maya reads zavi')['support'],1)
    self.d.teach(self.d.read(self.s),'yes')
    self.assertEqual(self.d.read(self.s)['support'],1)
 def test_skip(self):
    self.d.teach(self.d.read(self.s),'skip')
    self.assertFalse(self.d.history())
 def test_rejection(self):
    self.d.teach(self.d.read(self.s),'no')
    self.assertIn('withdrew',self.d.read(self.s)['message'])
 def test_no_blind_yes(self):
    with self.assertRaises(ValueError):self.d.teach(self.d.read('she rests zavi'),'yes')
 def test_stale(self):
    r=self.d.read(self.s);self.d.teach(r,'when')
    with self.assertRaises(ValueError):self.d.teach(r,'what')
 def test_unsupported(self):
    self.assertIn('cannot resolve',self.d.read('zavi she travels home')['message'])
 def test_reconsider(self):
    self.assertIsNone(self.d.read('she rests zavi')['guess'])
    r=self.d.read('she rests zavi and zavi he reads letters')
    self.assertEqual(r['guess'],'when');self.assertIsNone(r['role'])
if __name__=='__main__':unittest.main()
