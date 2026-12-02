import sys, re, html
from html.parser import HTMLParser

BLOCK = {'p','div','section','article','li','ul','ol','h1','h2','h3','h4','h5','h6','tr','table','br','header','footer','figure','figcaption','blockquote','details','summary','button','label','pre'}
SKIP = {'script','style','svg','noscript','template'}

class P(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.out = []
        self.skip = 0
    def handle_starttag(self, tag, attrs):
        if tag in SKIP:
            self.skip += 1
            return
        if self.skip: return
        a = dict(attrs)
        if tag == 'section' or (a.get('class') and re.search(r'\bslide\b', a.get('class') or '')):
            self.out.append('\n\n=== [%s id=%s class=%s data=%s]\n' % (tag, a.get('id',''), a.get('class',''), ' '.join('%s=%s'%(k,v) for k,v in attrs if k.startswith('data-'))))
        elif tag in ('h1','h2','h3','h4'):
            self.out.append('\n\n' + '#'*int(tag[1]) + ' ')
        elif tag == 'li':
            self.out.append('\n- ')
        elif tag in ('td','th'):
            self.out.append(' | ')
        elif tag == 'a' and a.get('href'):
            self.out.append(' [href=%s] ' % a.get('href'))
        elif tag in BLOCK:
            self.out.append('\n')
    def handle_endtag(self, tag):
        if tag in SKIP:
            self.skip = max(0, self.skip-1)
            return
        if self.skip: return
        if tag in BLOCK:
            self.out.append('\n')
    def handle_data(self, data):
        if self.skip: return
        self.out.append(data)

src = open(sys.argv[1], encoding='utf-8', errors='replace').read()
p = P(); p.feed(src)
t = ''.join(p.out)
t = re.sub(r'[ \t]+', ' ', t)
t = re.sub(r' *\n *', '\n', t)
t = re.sub(r'\n{3,}', '\n\n', t)
open(sys.argv[2], 'w', encoding='utf-8').write(t.strip() + '\n')
print(sys.argv[1].split('/')[-1], len(src), '->', len(t))
