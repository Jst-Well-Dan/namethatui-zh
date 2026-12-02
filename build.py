import json, glob, os, re, math

ROOT = os.path.dirname(os.path.abspath(__file__))
REF = os.path.join(ROOT, 'content', '_ref.json')

en = {e['slug']: e for e in json.load(open(REF, encoding='utf-8'))}
content = []
for f in sorted(glob.glob(os.path.join(ROOT, 'content', 'chunk-*.json'))):
    content.extend(json.load(open(f, encoding='utf-8')))

def macos_api(e):
    code = e['code']
    appkit = next((c['v'] for c in code if c['k'] in ('AppKit', 'UIKit')), '')
    swift = next((c['v'] for c in code if c['k'] in ('SwiftUI',)), '')
    if appkit and swift:
        return f"{appkit} · {swift}"
    return appkit or swift or (code[0]['v'] if code else '')

missing, out = [], []
for cn in content:
    e = en.get(cn['slug'])
    if not e:
        missing.append(cn['slug'])
        continue
    api = cn.get('api') or e['api'] or (macos_api(e) if e['platform'] == 'macos' else (e['code'][0]['v'] if e['code'] else ''))
    parts = []
    for i, p in enumerate(cn.get('parts', [])):
        c = e['anatomy'][i]['code'] if i < len(e['anatomy']) else ''
        parts.append({'n': p['n'], 'c': c, 'g': p.get('g', '')})
    out.append({
        'slug': cn['slug'],
        'platform': e['platform'],
        'zh': cn['zh'],
        'en': cn.get('en') or e['title'],
        'api': api,
        'tag': cn['tag'],
        'aka': cn.get('aka', []),
        'def': cn['def'],
        'phrases': cn.get('phrases', []),
        'parts': parts,
        'prompt': cn.get('prompt', ''),
        'debug': cn.get('debug', ''),
        'code': [{'k': c['k'], 'v': c['v']} for c in e['code']],
        'rel': [r for r in e['related'] if r in en],
        'kind': cn.get('kind', 'window' if e['platform'] == 'macos' else 'panel'),
        'hot': cn.get('hot', 0),
        'isNew': bool(cn.get('isNew')),
        'auto': bool(cn.get('auto')),
        'addedAt': cn.get('addedAt') or '',
    })

NEW = ['web/scroll-edge-fade','web/comparison-slider','web/floating-pill-bar','macos/path-bar','web/otp-input','web/account-menu','web/number-animations','web/selection-toolbar','web/choice-cards','web/waffle-menu','web/command-palette','macos/menu-bar-extra']
HOT = {'web/toast':100,'web/dialog-drawer-sheet':96,'web/tabs':94,'web/popover-dropdown-tooltip':92,'web/accordion':88,'web/carousel':86,'macos/traffic-lights':84,'web/switch-checkbox-radio':82,'web/avatar-group':80,'web/command-palette':78,'web/form-field':76,'macos/sidebar':74,'web/data-table':72,'web/breadcrumbs':70,'web/badge-chip-pill':68,'macos/dock':66,'web/date-picker':64,'web/empty-state':62,'web/skeleton-spinner':60,'web/pagination':58}
for o in out:
    if o['slug'] in NEW: o['isNew'] = True
    if o['slug'] in HOT: o['hot'] = HOT[o['slug']]

slugs = {o['slug'] for o in out}
for o in out:
    o['rel'] = [r for r in o['rel'] if r in slugs]

N = 7
per = math.ceil(len(out) / N) if out else 1
for i in range(N):
    chunk = out[i * per:(i + 1) * per]
    body = json.dumps(chunk, ensure_ascii=False, indent=1)
    js = "/* 自动生成：修改 content/*.json 后运行 python build.py */\nwindow.NTUI_TERMS = (window.NTUI_TERMS || []).concat(\n" + body + "\n);\n"
    open(os.path.join(ROOT, 'data', f'terms-{i + 1}.js'), 'w', encoding='utf-8').write(js)

print(f"entries: {len(out)} / content: {len(content)}  missing-ref: {missing}")
print("per-file:", [len(out[i * per:(i + 1) * per]) for i in range(N)])
print("no parts:", [o['slug'] for o in out if not o['parts']])
print("no prompt:", [o['slug'] for o in out if not o['prompt']])
