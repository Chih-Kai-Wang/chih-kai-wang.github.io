"""Build the one-page CVs: public/Chih-Kai-Wang-CV.pdf (English) and public/Chih-Kai-Wang-CV-zh.pdf.

Run after `npm ci`, with Python Playwright and its Chromium installed:
    python cv/build_cv.py
The published copies carry no phone number. For a private copy, set CV_PHONE and an output folder:
    CV_PHONE="..." python cv/build_cv.py ~/Desktop
"""
import hashlib,math,os,re,sys
from html import escape
from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parent.parent
OUT=Path(sys.argv[1]) if len(sys.argv)>1 else ROOT/'public'
PHONE=os.environ.get('CV_PHONE','').strip()
if PHONE and OUT.resolve().is_relative_to(ROOT): sys.exit('Refusing to write a phone number into the public repository.')
TEL=f'<a>{escape(PHONE)}</a>' if PHONE else ''
T=str(ROOT/'node_modules')+'/'
def css(p,fam=None):
    d=T+p.rsplit('/',1)[0]
    s=open(T+p).read().replace('./files/','http://x.test/'+p.rsplit('/',1)[0]+'/files/')
    return re.sub(r"font-family: '[^']*'",f"font-family: '{fam}'",s) if fam else s
F=css('@fontsource-variable/chiron-sung-hk/index.css','Sung')+css('@fontsource/chiron-hei-hk/400.css','Hei')+css('@fontsource/chiron-hei-hk/600.css','Hei')+css('@fontsource/young-serif/400.css','Young')+css('@fontsource/instrument-sans/400.css','Inst')+css('@fontsource/instrument-sans/600.css','Inst')
def seal(txt,S):
    b=hashlib.sha256(txt.encode()).digest();o=''
    for i,(rad,amp) in enumerate([(.86,.12),(.66,.15),(.46,.17),(.27,.15),(.13,.09)]):
        q=lambda j:b[(i*6+j)%32]
        n=5+q(0)%(19 if i<2 else 11);m=2+q(1)%6;k=[9,8,6,5,4][i];a=amp*(.72+q(2)/900);w=.25+q(3)/510;ph=q(4)/255*6.283;d=''
        for j in range(k):
            pts=[]
            for t in range(181):
                th=t/180*2*math.pi;x=S/2*.97*(rad+a*math.sin(n*th+j/k*2*math.pi+ph)*(1-w+w*math.cos(m*th+ph)))
                pts.append(f'{x*math.cos(th-1.5708):.1f} {x*math.sin(th-1.5708):.1f}')
            d+='M'+'L'.join(pts)
        o+=f'<path d="{d}" stroke="{"#d92f10" if i==b[31]%3+1 else "#3d0a22"}"/>'
    return f'<svg viewBox="{-S/2} {-S/2} {S} {S}" fill="none" stroke-width=".35" aria-hidden="true">{o}</svg>'
G='https://github.com/Chih-Kai-Wang/'
CSS='''@page{size:A4;margin:0}*{box-sizing:border-box;margin:0;padding:0}
body{width:210mm;height:297mm;padding:13mm 15mm 11mm;color:#26060f;background:#fff;font:11pt/1.4 Inst,Hei,sans-serif;display:flex;flex-direction:column;justify-content:space-between;-webkit-print-color-adjust:exact}
h1,h2,h3,.n{font-family:Young,Sung,serif;font-weight:800;color:#3d0a22;font-variant-numeric:lining-nums}
a{color:inherit;text-decoration:none}
header{display:grid;grid-template-columns:1fr 27mm;gap:8mm;align-items:center}h1{font-size:29pt;line-height:1.1}h1 small{font-size:16pt;font-weight:800;margin-left:3mm}
.con{margin:1.5mm 0 2.5mm;font-weight:600;font-size:9.8pt;white-space:nowrap}.con a+a::before{content:"  ·  ";white-space:pre;font-weight:400}
section{border-top:1.2pt solid #3d0a22;padding-top:2.2mm}h2{font-size:13pt;color:#c2260a;margin-bottom:2.2mm}
.r{display:grid;grid-template-columns:40mm 1fr;gap:0 5mm}.r+.r{margin-top:2.6mm}
.n{font-size:41pt;line-height:.86;color:#c2260a}.m{color:#6b3448;font-size:10pt;line-height:1.4}.n+.m{margin-top:1.6mm}
h3{font-size:12pt;line-height:1.3}h3 a{border-bottom:.5pt solid #3d0a2266}
ul{list-style:none}li{padding-left:3.6mm;position:relative}li::before{content:"";position:absolute;left:0;top:.62em;width:1.5mm;height:1.5mm;border-radius:50%;background:#d92f10}
b{font-weight:600}'''
def page(d):
    r=lambda l,h,x:f'<div class="r"><div>{l}</div><div><h3>{h}</h3>{x}</div></div>'
    ul=lambda *a:'<ul>'+''.join(f'<li>{x}</li>' for x in a)+'</ul>'
    s=''.join(f'<section><h2>{t}</h2>'+''.join(r(a,b,ul(*c) if isinstance(c,(list,tuple)) else c) for a,b,c in rows)+'</section>' for t,rows in d['s'])
    return f'''<!DOCTYPE html><html lang="{d['lang']}"><meta charset="utf-8"><title>{d['title']}</title><style>{F}{CSS}{d.get('css','')}</style><body><header><div><h1>{d['h1']}</h1><p class="con"><a href="mailto:f0909172434@gmail.com">f0909172434@gmail.com</a>{TEL}{d['loc']}<br><a href="https://chih-kai-wang.github.io/">chih-kai-wang.github.io</a><a href="https://github.com/Chih-Kai-Wang">github.com/Chih-Kai-Wang</a><a href="https://www.kaggle.com/f0909172434">kaggle.com/f0909172434</a></p><p>{d['sum']}</p></div>{seal('每一個主張，都附上證據。',200)}</header>{s}</body></html>'''
n=lambda a,m:f'<div class="n">{a}</div><div class="m">{m}</div>'
m=lambda x:f'<div class="m">{x}</div>'
L=lambda t,r:f'<a href="{G}{r}">{t}</a>'
P=lambda t,u:f'<a href="https://github.com/{u}">{t}</a>'
en=dict(lang='en',title='Chih-Kai Wang - Resume',h1='Chih-Kai Wang <small>王治凱</small>',loc='<a>Taipei</a>',
 sum='Mathematics undergraduate building AI tools in Python and TypeScript. Kaggle silver medallist. <b>Seeking a software engineering or AI internship.</b>',
 s=[('Competitions',[
  (n('152','of 3,543, top 4.29%<br>Oct to Nov 2026, solo'),L('ARC Prize 2026 (ARC-AGI-2), Kaggle silver medal','arc-agi-2-silver-v13-progsynth'),['Trained a 4B model on each puzzle at test time and had a 27B model write programs, keeping only those that reproduced every example.','Program synthesis lifted the private score from 20.00 to 29.17.','Chose the final entries by a noise rule registered in advance.']),
  (n('14','of 294 teams, tied<br>2026, main board'),L('SAIR Mathematics Distillation Challenge, Stage 2','sair-stage2-proof-press'),['Built a solver that decides whether one equation implies another, returning a Lean-checked proof or a finite counterexample.','Solved 193 of 200 evaluation problems and all 1,669 released ones, the latter with no model calls.']),
  (m('Nov to Dec 2026'),'<a href="https://www.tradingview.com/the-leap/cme-group-november-2026/">TradingView The Leap, CME Group futures paper trading</a>',['7,510th of 231,091 (top 3.25%); +1.60% return, 0.80% drawdown.'])]),
 ('Projects',[
  (m('TypeScript, Node.js<br>On npm and GitHub'),L('HonestCI','honest-ci'),['Blocks CI runs that pass without running the expected tests, by checking that reports exist, are fresh and match a trusted test count.']),
  (m('JavaScript<br>Browser, iOS, Android'),L('NativeRead','native-read'),['Translates web pages, PDFs and text in images while keeping the original layout, streaming from 32 preset model providers.']),
  (m('Python, NLP study'),L('tw-media-lean','tw-media-lean'),['Scored the tone of 561,173 news articles from 13 outlets with a small model trained on about 14,000 LLM labels.','Its results match the LLM’s with a rank correlation of 0.96.']),
  (m('Rust, WebAssembly'),L('elfcalc','elfcalc'),['Checks a 1,000-program Kaggle submission in about 10 ms, also in the browser.'])]),
 ('Open source, education and skills',[
  (m('8 pull requests merged'),'Contributor',f'<p>{P("DeepTutor","HKUDS/DeepTutor/pull/2869")}, {P("Sapphire","cshariq/Sapphire/pull/207")}, {P("DeepSeek Harness Desktop","dsh-tauri/deepseek-harness-desktop/pull/740")} and others, including a fix that stopped uncommitted work from being deleted.</p>'),
  (m('Expected 2028'),'National Taipei University of Education','<p>B.S., Mathematics Division, Dept. of Mathematics and Information Education</p>'),
  (m('Skills'),'Python, TypeScript, JavaScript, Bash','<p>GitHub Actions, pytest, Vitest, MLX; learning Lean 4. Built with Claude Code and Codex, cross-reviewed by different model families, heavily tested.</p>')])])
zh=dict(lang='zh-Hant',title='王治凱 - 履歷',h1='王治凱 <small>Chih-Kai Wang</small>',loc='<a>台北</a>',css='body{line-height:1.46}',
 sum='數學系學生，用 Python 與 TypeScript 開發 AI 工具。Kaggle 銀牌，SAIR 數學競賽前 5%。<b>尋找軟體工程或 AI 實習。</b>',
 s=[('競賽',[
  (n('152','3,543 隊，前 4.29%<br>2026 年 10 至 11 月'),L('ARC Prize 2026（ARC-AGI-2），Kaggle 銀牌','arc-agi-2-silver-v13-progsynth'),['單人參賽。讓 4B 模型針對每一題當場訓練，再由 27B 模型寫程式解題，只採用能重現所有範例的程式。','加入程式合成後，私榜分數從 20.00 提高到 29.17。','依預先登錄的雜訊規則挑選最終提交，排除了一個公榜較高、私榜卻掉到 27.78 的版本。']),
  (n('14','294 隊，同分並列<br>2026 年，官方主榜'),L('SAIR 數學蒸餾挑戰賽，第二階段','sair-stage2-proof-press'),['開發求解器，判斷一條等式能否推出另一條，並附上 Lean 檢查過的證明或有限反例。','正式評測 200 題答對 193 題；1,669 題公開題全數通過，過程沒有呼叫模型。']),
  (m('2026 年 11 至 12 月'),'<a href="https://www.tradingview.com/the-leap/cme-group-november-2026/">TradingView The Leap，CME Group 期貨模擬交易賽</a>',['231,091 人中第 7,510 名，前 3.25%。名次以報酬除以最大回撤計算，報酬 +1.60%，最大回撤 0.80%。'])]),
 ('專案',[
  (m('TypeScript、Node.js<br>已上架 npm'),L('HonestCI','honest-ci'),['擋下「沒跑到預期測試卻通過」的 CI：檢查測試報告是否存在、是否為這次產生，測試數是否低於可信基線。']),
  (m('JavaScript<br>瀏覽器、iOS、Android'),L('NativeRead','native-read'),['翻譯網頁、PDF 與圖片裡的文字，保留原本版面，逐段串流譯文，內建 32 組模型服務設定。']),
  (m('Python、語言模型研究'),L('tw-media-lean','tw-media-lean'),['以約 1.4 萬篇語言模型標註訓練小模型，為 13 家媒體的 561,173 篇新聞評分。','結果與語言模型的等級相關係數為 0.96。']),
  (m('Rust、WebAssembly'),L('elfcalc','elfcalc'),['約 10 毫秒檢查完 1,000 支程式的 Kaggle 提交，並提供可逐步執行的網頁。'])]),
 ('開源、學歷與技能',[
  (m('8 個修改已合併'),'開源貢獻',f'<p>{P("DeepTutor","HKUDS/DeepTutor/pull/2869")}、{P("Sapphire","cshariq/Sapphire/pull/207")}、{P("DeepSeek Harness Desktop","dsh-tauri/deepseek-harness-desktop/pull/740")} 等專案，包括修正一個會誤刪未提交修改的錯誤。</p>'),
  (m('預計 2028 年畢業'),'國立臺北教育大學','<p>數學暨資訊教育學系數學組，學士班</p>'),
  (m('技能'),'Python、TypeScript、JavaScript、Bash','<p>GitHub Actions、pytest、Vitest、MLX，正在學 Lean 4。使用 Claude Code 與 Codex 開發，讓不同家族的模型互相審查，並以大量測試驗證成果。</p>')])])
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page()
    H={}
    def rt(r):
        u=r.request.url
        if u.endswith('/cv'): return r.fulfill(content_type='text/html',body=H['h'])
        r.fulfill(path=T+u.split('x.test/')[1],headers={'access-control-allow-origin':'*'})
    pg.route('**/*',rt)
    for d,o in((en,'Chih-Kai-Wang-CV.pdf'),(zh,'Chih-Kai-Wang-CV-zh.pdf')):
        H['h']=page(d);pg.set_viewport_size({'width':794,'height':1123});pg.goto('http://x.test/cv');pg.evaluate('document.fonts.ready');pg.wait_for_timeout(800)
        print(o,pg.evaluate("[document.body.scrollHeight,Math.round([...document.body.children].reduce((a,e)=>a+e.getBoundingClientRect().height,0)),document.body.clientHeight]"))
        pg.pdf(path=str(OUT/o),prefer_css_page_size=True,print_background=True)
