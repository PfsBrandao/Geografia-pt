#!/usr/bin/env python3
"""Junta à app Artes os quadros de pintores que entraram em domínio público.

Em cada 1 de janeiro entram em domínio público as obras dos pintores que morreram
há 70 anos (no ano N entram os mortos em N-71). Este programa:
  1. procura no Wikidata quadros conhecidos desses pintores que já tenham imagem no Wikimedia Commons;
  2. descarrega as imagens (330 px, webp) para artes/img/pa/;
  3. acrescenta os quadros aos dados que estão dentro de artes/index.html.

Uso (a partir da raiz do repositório):
  python3 tools/artes_dominio_publico.py            # ano atual
  python3 tools/artes_dominio_publico.py --ano 2027 # outro ano
  python3 tools/artes_dominio_publico.py --ver      # só mostra o que entraria, não muda nada
Precisa de: python3, curl, Pillow (pip install pillow).
"""
import argparse, datetime, json, os, re, subprocess, sys, time, urllib.parse

UA = 'ArtesQuiz/1.0 (https://pfsbrandao.github.io/Geografia-pt/)'
RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
INDEX = os.environ.get('ARTES_INDEX') or os.path.join(RAIZ, 'artes', 'index.html')
IMG = os.environ.get('ARTES_IMG') or os.path.join(RAIZ, 'artes', 'img', 'pa')

# mesmos grupos de movimentos que a app usa (rótulo inglês do Wikidata -> grupo)
MOV = [
 (r'pre-?raphael', 'Pré-rafaelitas'), (r'post-?impression', 'Pós-impressionismo'), (r'neo-?impression|pointill', 'Neoimpressionismo'),
 (r'impression', 'Impressionismo'), (r'mannerism', 'Maneirismo'), (r'renaissance', 'Renascimento'), (r'rococo', 'Rococó'),
 (r'baroque', 'Barroco'), (r'neoclassic|classicism', 'Neoclassicismo'), (r'romantic', 'Romantismo'), (r'academic', 'Academismo'),
 (r'realism|naturalism', 'Realismo'), (r'symbolism', 'Simbolismo'), (r'art nouveau|secession|jugendstil', 'Arte Nova'),
 (r'fauv', 'Fauvismo'), (r'expressionism|die brücke|blaue reiter', 'Expressionismo'), (r'cubism|orphism', 'Cubismo'),
 (r'futurism', 'Futurismo'), (r'surreal', 'Surrealismo'), (r'dada', 'Dadaísmo'),
 (r'abstract|suprematism|de stijl|constructivism|action painting|color field', 'Arte abstrata'),
 (r'orientalism', 'Orientalismo'), (r'na[iï]ve', 'Arte naïf'), (r'modernism', 'Modernismo'),
]
MOV_EN = {'Pré-rafaelitas': 'Pre-Raphaelites', 'Pós-impressionismo': 'Post-Impressionism', 'Neoimpressionismo': 'Neo-Impressionism',
 'Impressionismo': 'Impressionism', 'Maneirismo': 'Mannerism', 'Renascimento': 'Renaissance', 'Rococó': 'Rococo', 'Barroco': 'Baroque',
 'Neoclassicismo': 'Neoclassicism', 'Romantismo': 'Romanticism', 'Academismo': 'Academic art', 'Realismo': 'Realism',
 'Simbolismo': 'Symbolism', 'Arte Nova': 'Art Nouveau', 'Fauvismo': 'Fauvism', 'Expressionismo': 'Expressionism', 'Cubismo': 'Cubism',
 'Futurismo': 'Futurism', 'Surrealismo': 'Surrealism', 'Dadaísmo': 'Dada', 'Arte abstrata': 'Abstract art', 'Orientalismo': 'Orientalism',
 'Arte naïf': 'Naïve art', 'Modernismo': 'Modernism'}


def sparql(q):
    for t in range(5):
        r = subprocess.run(['curl', '-s', '-m', '280', '-A', UA, '--data-urlencode', 'query=' + q,
                            '-H', 'Accept: application/sparql-results+json', 'https://query.wikidata.org/sparql'],
                           capture_output=True, text=True)
        try:
            return json.loads(r.stdout)['results']['bindings']
        except Exception:
            time.sleep(15 * (t + 1))
    sys.exit('O Wikidata não respondeu. Tenta mais tarde.')


v = lambda x, k: x.get(k, {}).get('value')
qid = lambda u: u.rsplit('/', 1)[-1] if u else None


def grupo(rotulo):
    for rx, pt in MOV:
        if rotulo and re.search(rx, rotulo, re.I):
            return pt
    return None


def procurar(morte):
    # 1) pintores que morreram nesse ano (consulta leve)
    P = [qid(v(x, 'a')) for x in sparql("""SELECT DISTINCT ?a WHERE {?a wdt:P106 wd:Q1028181; wdt:P570 ?d.
        FILTER(?d >= "%d-01-01T00:00:00Z"^^xsd:dateTime && ?d < "%d-01-01T00:00:00Z"^^xsd:dateTime)}""" % (morte, morte + 1))]
    obras = {}
    # 2) os seus quadros com imagem, aos poucos
    for k in range(0, len(P), 60):
        vals = ' '.join('wd:' + a for a in P[k:k + 60])
        for x in sparql("""SELECT ?w ?sl ?img ?a ?inc ?mov ?mu WHERE {VALUES ?a {%s}
            ?w wdt:P170 ?a; wdt:P31 wd:Q3305213; wdt:P18 ?img; wikibase:sitelinks ?sl. FILTER(?sl>=4)
            OPTIONAL{?w wdt:P571 ?inc} OPTIONAL{?w wdt:P135 ?mov} OPTIONAL{?w wdt:P195 ?mu}}""" % vals):
            w = qid(v(x, 'w'))
            o = obras.setdefault(w, {'id': w, 'sl': int(v(x, 'sl')), 'img': v(x, 'img'), 'a': qid(v(x, 'a')), 'y': (v(x, 'inc') or '')[:4], 'movq': None, 'muq': None})
            o['movq'] = o['movq'] or qid(v(x, 'mov'))
            o['muq'] = o['muq'] or qid(v(x, 'mu'))
    L = sorted(obras.values(), key=lambda o: -o['sl'])[:400]
    if not L:
        return []
    # 3) nomes (quadros, pintores, movimentos, museus e cidades dos museus)
    ids = set()
    for o in L:
        ids.update(x for x in (o['id'], o['a'], o['movq'], o['muq']) if x)
    lab, extra = {}, {}
    ids = sorted(ids)
    for k in range(0, len(ids), 150):
        vals = ' '.join('wd:' + i for i in ids[k:k + 150])
        for x in sparql("""SELECT ?i ?l WHERE {VALUES ?i {%s} ?i rdfs:label ?l FILTER(lang(?l)='pt'||lang(?l)='en')}""" % vals):
            lab.setdefault(qid(v(x, 'i')), {})[x['l']['xml:lang']] = x['l']['value']
        for x in sparql("""SELECT ?i ?b ?am ?city WHERE {VALUES ?i {%s} OPTIONAL{?i wdt:P569 ?b} OPTIONAL{?i wdt:P135 ?am} OPTIONAL{?i wdt:P131 ?city}}""" % vals):
            e = extra.setdefault(qid(v(x, 'i')), {})
            e['b'] = e.get('b') or (v(x, 'b') or '')[:4]
            e['am'] = e.get('am') or qid(v(x, 'am'))
            e['city'] = e.get('city') or qid(v(x, 'city'))
    more = sorted({e[k] for e in extra.values() for k in ('am', 'city') if e.get(k)} - set(lab))
    for k in range(0, len(more), 150):
        vals = ' '.join('wd:' + i for i in more[k:k + 150])
        for x in sparql("""SELECT ?i ?l WHERE {VALUES ?i {%s} ?i rdfs:label ?l FILTER(lang(?l)='pt'||lang(?l)='en')}""" % vals):
            lab.setdefault(qid(v(x, 'i')), {})[x['l']['xml:lang']] = x['l']['value']
    L2 = lambda i, l: (lab.get(i) or {}).get(l) or (lab.get(i) or {}).get('en' if l == 'pt' else 'pt')
    out = []
    for o in L:
        if not (L2(o['id'], 'pt') and L2(o['a'], 'pt')):
            continue
        ea = extra.get(o['a'], {})
        mov = grupo((lab.get(o['movq']) or {}).get('en')) or grupo((lab.get(ea.get('am')) or {}).get('en'))
        mu = None
        if o['muq'] and L2(o['muq'], 'pt'):
            c = extra.get(o['muq'], {}).get('city')
            mu = {'id': o['muq'], 'pt': L2(o['muq'], 'pt'), 'en': L2(o['muq'], 'en'), 'c': c if c and L2(c, 'pt') else None,
                  'cpt': L2(c, 'pt') if c else None, 'cen': L2(c, 'en') if c else None}
        out.append({'id': o['id'], 'img': o['img'], 'a': o['a'], 'y': o['y'], 'sl': o['sl'],
                    'tpt': (lab.get(o['id']) or {}).get('pt'), 'ten': L2(o['id'], 'en'),
                    'apt': L2(o['a'], 'pt'), 'aen': L2(o['a'], 'en'), 'b': ea.get('b') or '', 'mov': mov, 'mu': mu})
    return out


def descarregar(o):
    from PIL import Image
    os.makedirs(IMG, exist_ok=True)
    out = os.path.join(IMG, o['id'] + '.webp')
    if os.path.exists(out):
        return True
    f = urllib.parse.unquote(o['img'].split('Special:FilePath/')[-1])
    tmp = '/tmp/pd_' + o['id']
    for w in (330, 250, 120):
        for t in range(6):
            url = 'https://commons.wikimedia.org/wiki/Special:FilePath/' + urllib.parse.quote(f) + '?width=%d' % w
            r = subprocess.run(['curl', '-s', '-L', '-m', '60', '-A', UA, '-o', tmp, '-w', '%{http_code} %{url_effective}', url],
                               capture_output=True, text=True)
            if r.stdout.startswith('200'):
                try:
                    im = Image.open(tmp)
                    im = im.convert('RGBA' if im.mode in ('P', 'LA', 'RGBA') else 'RGB')
                    im.thumbnail((330, 330))
                    im.save(out, 'WEBP', quality=72, method=4)
                    os.remove(tmp)
                    time.sleep(0.5)
                    return True
                except Exception:
                    return False
            if 'unscaled' in r.stdout:
                break
            time.sleep(3 * (t + 1))
    return False


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--ano', type=int, default=datetime.date.today().year)
    ap.add_argument('--ver', action='store_true')
    a = ap.parse_args()
    morte = a.ano - 71
    html = open(INDEX, encoding='utf-8').read()
    m = re.search(r'const ART=(\{.*?\});\nconst IMGLIST', html, re.S)
    if not m:
        sys.exit('Não encontrei os dados dentro de artes/index.html.')
    D = json.loads(m.group(1))
    tem = {q[0] for q in D['QD']}
    novos = [o for o in procurar(morte) if o['id'] not in tem]
    print('Ano %d: pintores mortos em %d. Quadros novos encontrados: %d' % (a.ano, morte, len(novos)))
    for o in novos[:40]:
        print(' ', o['tpt'] or o['ten'], '—', o['apt'] or o['aen'])
    if a.ver or not novos:
        return
    movs = [m[0] for m in D['MOV']]
    jun = 0
    for o in novos:
        if not descarregar(o):
            continue
        if o['a'] not in D['P']:
            D['P'][o['a']] = {'n': [o['apt'] or o['aen'], o['aen'] or o['apt']], 'b': int(o['b']) if o['b'].isdigit() else None, 'd': morte}
        mi = -1
        if o['mov']:
            if o['mov'] not in movs:
                D['MOV'].append([o['mov'], MOV_EN.get(o['mov'], o['mov'])])
                movs.append(o['mov'])
            mi = movs.index(o['mov'])
        mu = ''
        if o['mu']:
            mu = o['mu']['id']
            if mu not in D['MUS']:
                D['MUS'][mu] = {'n': [o['mu']['pt'], o['mu']['en']], 'c': o['mu']['c']}
            if o['mu']['c'] and o['mu']['c'] not in D['CITY']:
                D['CITY'][o['mu']['c']] = [o['mu']['cpt'], o['mu']['cen']]
        y = int(o['y']) if o['y'].lstrip('-').isdigit() else None
        D['QD'].append([o['id'], o['tpt'] or o['ten'], o['ten'] or o['tpt'], 1 if o['tpt'] else 0, o['a'], y, mi, mu, 0])
        jun += 1
    novo = 'const ART=' + json.dumps(D, ensure_ascii=False, separators=(',', ':')) + ';\nconst IMGLIST'
    html = html[:m.start()] + novo + html[m.end():]
    open(INDEX, 'w', encoding='utf-8').write(html)
    print('Juntei %d quadros a artes/index.html.' % jun)


if __name__ == '__main__':
    main()
