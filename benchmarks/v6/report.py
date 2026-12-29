"""Render the comparison, with the manual judgments separated from measured facts."""
from pathlib import Path
from html import escape as e
from collections import Counter
import json
d=Path('output/v6')
def read(name):return json.loads((d/name).read_text())
evidence=read('isp/evidence.json')
stats=read('verification.json')
units=evidence['units']
ids={u['id']:i+1 for i,u in enumerate(units)}
base='https://arxiv.org/pdf/2612.21477v2#page='
rows=json.loads(Path('benchmarks/v6/comparison.json').read_text())
def anchor(url,title):return f'<a href="{url}">{e(title)}</a>'
def source(name,label,where):
    return ' · '.join(anchor('../v5/'+name+'/paper.html#s'+k,label+' §'+k) for k in where.split('·'))
panels=[]
for code,title,opened,guided,v5,uid,v6,page,tao in rows:
    left=source('isp','자유',opened)+'<br>'+source('targeted','목표',guided)
    right=anchor('isp/paper.html#s-'+uid,'6.0 §'+str(ids[uid]))
    target=anchor(base+page.split('–')[0].split(',')[0],page+'쪽')
    panels.append(f'<article id="q{code}"><h3>{code}　{e(title)}</h3><div class="grid"><div><b>5.0</b><p>{e(v5)}</p>{left}</div><div><b>6.0</b><p>{e(v6)}</p>{right}</div><div><b>타오</b><p>{e(tao)}</p>{target}</div></div></article>')
choices=''.join(f'<option value="{code}">{code} · {title}</option>' for code,title,*_ in rows)
review=[]
for u in units:
    v=u['review']
    issue=' '.join(v['issues'])
    ref=v['referee']
    title=f"{ids[u['id']]:02d}　"+dict(yes='복원',partial='부분 복원',no='미복원')[ref['recovered']]+' · '+dict(supported='원문 지지',uncertain='미확인',conflict='충돌')[ref['source']]
    review.append(f'<details><summary>{title}　{e(u["anchor"])}</summary><p>{e(ref["note"])}</p><p>{e(issue)}</p>'+anchor('isp/paper.html#s-'+u['id'],'해당 절 열기')+'</details>')
def numbers(v,name):
    t=v['local']
    return f"<tr><td>{name}</td><td>{v.get('sections',v.get('units'))}</td><td>{v.get('anchors',v.get('sources'))}</td><td>{t['candidates']}</td><td>{t['points']:,}</td><td>{t['conditions']:,}</td><td>{t['witnesses']}</td></tr>"
table=numbers(stats['v5']['isp'],'5.0 자유')+numbers(stats['v5']['targeted'],'5.0 목표')+numbers(stats['v6'],'6.0')
recovered=Counter(r['review']['referee']['recovered'] for r in units)
sourceVotes=Counter(r['review']['referee']['source'] for r in units)
gaps=sum(bool(u['review']['reader']['gap']) for u in units)
assert len(rows)==10 and len(units)==14
body=f"""<!DOCTYPE html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>불변부분공간 문제 · 세 해설의 비교</title>
<style>
*{{box-sizing:border-box}}body{{background:#fbfaf5;color:#16363b;margin:auto;font:16px/1.78 "Apple SD Gothic Neo",sans-serif;word-break:keep-all;overflow-wrap:anywhere}}main{{width:min(1030px,91%);margin:48px auto 90px}}header{{display:flex;justify-content:space-between;gap:15px;flex-wrap:wrap;align-items:center;padding:14px 0;border-top:4px solid #153f42;color:#096b61;font-weight:bold;font-size:14px}}h1{{font:700 clamp(2rem,4vw,3rem)/1.4 "AppleMyungjo",serif;letter-spacing:-.06em;text-wrap:balance;margin:28px 0 18px}}h2{{margin-top:2.4em;line-height:1.4;letter-spacing:-.03em}}h3{{font-size:1.12rem;padding-top:.9em;border-top:1px solid #98b7b4}}a{{color:#00665e;text-underline-offset:4px}}.lead{{font-size:1.16rem;max-width:47em}}.read{{display:inline-block;color:white;background:#114b48;padding:10px 18px;border-radius:5px;text-decoration:none}}
.grid{{display:grid;grid-template-columns:repeat(3,1fr);gap:1.2em}}.grid div{{padding:15px 18px;background:#f0f0ea}}.grid div:nth-child(2){{background:#e1eee7}}.grid div:nth-child(3){{background:#f5eddd}}.grid a,small{{font-size:.85em}}.grid p{{margin:6px 0 12px}}.box{{padding:20px 28px;background:#153f42;color:white;margin:1.7em 0}}.box b{{color:#f1d599}}.box p{{margin:.6em 0}}select{{padding:11px;max-width:100%;font:inherit;background:white;color:#134742;border:1px solid #92afad;border-radius:4px}}.scroll{{overflow:auto}}table{{border-collapse:collapse;width:100%;font-variant-numeric:tabular-nums;white-space:nowrap}}td,th{{border-bottom:1px solid #c4d6cf;padding:.55em;text-align:right}}th{{background:#e5efe8}}td:first-child,th:first-child{{text-align:left}}details{{border-bottom:1px solid #cbdbd4;padding:8px 0}}summary{{cursor:pointer;color:#135c56;font-size:.93em}}footer{{margin-top:3em;border-top:2px solid #bed1ca;padding-top:1em;font-size:.88rem}}section,article{{scroll-margin-top:1.5em}}
@media(max-width:730px){{.grid{{grid-template-columns:1fr;gap:.45em}}.box{{padding:14px 18px}}main{{margin-top:20px}}}}@media print{{main{{width:100%;margin:0}}article,.box,table{{break-inside:avoid}}.grid{{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}}body{{font-size:10pt;print-color-adjust:exact}}.grid div{{padding:10px}}select{{display:none}}h2,h3{{break-after:avoid}}}}
</style></head><body><main><header><span>REA-math　 /　 분석 6.0　 /　 불변부분공간 문제</span><a class="read" href="isp/paper.html">6단계 해설 읽기 ↗</a></header>
<h1>증명의 선택을 어디까지 복원했나</h1>
<p class="lead">6.0의 가장 분명한 성과는 핵심 선택을 설명한 문장에서 그 선택을 사용한 Lean 선언까지 추적할 수 있다는 점이다. 기준층을 고정하고 극한을 취하는 핵심 논증은 5.0에도 있었다. 왜 멱영 블록을 먼저 시험할 만한지는 타오가 더 자세히 설명한다.</p>
<p><a href="../v5/isp/paper.html">5.0 자유 선택</a>　<a href="../v5/targeted/paper.html">5.0 목표 제시</a>　<a href="isp/paper.html">6.0</a>　<a href="https://arxiv.org/abs/2612.21477v2">타오 v2</a>　<a href="isp/paper.pdf">6.0 인쇄본</a></p>
<div class="box"><b>한 가지 발상을 따라가 보기　 /　 어느 하한을 고정하는가</b>
<p>각 층에서 양의 하한 μₙ을 얻어도 μₙ이 0으로 갈 수 있다. 예를 들어 n ≥ 1에서 μₙ = 1/n이라면 매번 양수지만 극한에서 모순을 얻지 못한다. 두 단위벡터의 사영 오차가 각각 1/8 이하가 되는 층 b를 먼저 고른다. 그러면 μ<sub>b+1</sub>은 고정된 양수다.</p>
<p>그 뒤 N = b + 1 + k를 높인다. 부호열 평균이 μ<sub>b+1</sub>/2를 남기며, 결합과 극한으로 옮기는 비용의 합은 μ<sub>b+1</sub>/4 이하다. 모든 다항식 내적이 0이었다면 2(‖ξ − P<sub>N</sub>ξ‖ + ‖ζ − P<sub>N</sub>ζ‖)가 μ<sub>b+1</sub>/4 이상이어야 한다. 조밀성에 의해 두 오차가 0으로 가므로 모순이다.</p></div>
<p><a href="isp/paper.html#s-budget">오차를 정하기</a> → <a href="isp/paper.html#s-average">평균에서 절반 남기기</a> → <a href="isp/paper.html#s-residual">네 가지 오차를 빼기</a> → <a href="isp/paper.html#s-conclusion">결론으로 돌아가기</a></p>
<h2>세 해설을 가르는 두 장면</h2>
<p><b>처음에 어떤 연산자를 고를까.</b> 타오는 10–11쪽에서 서로 다른 고유값을 갖는 대각 연산자와 한 칸 이동을 같은 질문으로 비교한다. 대각 연산자는 좌표 지지가 겹쳐야 하고, 한 칸 이동은 방향만 맞아도 된다. 3차원에서 불변부분공간 수도 8개와 4개다. 6.0은 멱영 블록을 고른 뒤 시작한다. 2절의 예에서 첫 계수로만 맞추면 내적이 0이 되지만 계수를 차례로 고치면 목표 벡터와 정확히 일치한다. 두 설명이 답하는 질문은 다르다.</p>
<p><b>왜 작은 인자를 많이 쓰는가.</b> 6.0의 3절에서 q = 6일 때 저차항만 없애면 충분해 보인다. 반복 횟수 4로는 근의 크기 조건이 요구하는 상한 1/16보다 실제 곱 5/32가 크다. 이 계산은 해당 후보를 배제한다. 타오의 33쪽은 같은 장애물에 로그와 지수함수를 사용한 구성과 거듭제곱을 쓰는 원 논문의 구성을 나란히 놓는다. 6.0에서 전개한 것은 후자다.</p>
<h2>열 가지 질문으로 비교하기</h2><p>각 항목의 링크에서 해당 절과 논문 쪽수를 확인할 수 있다. 5.0 두 판은 공통인 설명을 묶었다. 아래 판정은 수학적 내용을 대조한 정성 평가다.</p>
<select aria-label="비교 질문" onchange="document.querySelectorAll('article').forEach(a=>a.hidden=!!this.value&&a.id!='q'+this.value)"><option value="">모든 질문 보기</option>{choices}</select>
{''.join(panels)}
<h2>같은 입력에서 측정한 범위</h2>
<p>엔트로픽 원본 13개 파일에서 줄 주석 96개와 블록 주석 200개를 공백으로 바꿨다. 5.0 두 판과 파일 해시 및 의존 그래프가 일치했다. 6.0 생성에는 이전 해설, 논문, 검토 기준표를 전달하지 않았다. 집필 전에 별도로 만든 절별 목표는 집필 모델에 제공했다.</p>
<div class="scroll"><table><thead><tr><th>실행</th><th>절</th><th>인용 선언</th><th>후보</th><th>후보×표본</th><th>조건 판정</th><th>실패 증인</th></tr></thead><tbody>{table}</tbody></table></div>
<p>세 실행 모두 증명을 읽은 뒤의 국소 실험 7개를 집계했다. 가설과 표본은 실행마다 다르다. 6.0에서는 별도 코드로 일곱 모형을 다시 구성해 조건별 진릿값을 모두 대조했다. Lean 검산은 후보와 조건별 첫 위반 46건에 해당한다. 사슬 연결과 끝점 분리는 같은 판정 패턴을 보인 후보들이 남았다.</p>
<p>6.0은 마지막 결론을 제외한 13개 핵심 선택에서 사용처를 직접 확인했다. 131개 인용 선언은 모두 목표 경로에 있었다. 메모리 부담을 줄이기 위해 무주석 선언을 모듈 의존 순서대로 한 파일에 모아 Lean 4.34.1로 다시 실행했다. 사용한 공리는 propext, Classical.choice, Quot.sound다. 258개 선언이 추적됐으며 이전 실행과 로그 해시가 일치한다. 원래 모듈별 빌드와 한국어 문장의 형식 검증은 이 결과에 포함되지 않는다.</p>
<h2>같은 오류를 넣으면 무엇을 잡는가</h2>
<p>5.0 사본에서는 두 절의 인용 교환, 문단 삭제, 부등호 반전, 허위 표본 수치를 허용했다. 6.0에서는 계획과 다른 선언, 빈 동기, 인용한 부등식의 변경, 허위 표본 통계와 잘못된 사용처를 거부했다. 각 판이 받는 원고 형식이 다르므로 비슷한 종류의 변형을 선택했다. 이를 탐지율로 해석할 수 없다.</p>
<p>첫 검사에서 6.0도 d ≥ 2q를 d &lt; 2q로 고친 글을 통과시켰다. 원문 2 * q ≤ d와 좌우를 바꾼 식을 비교하도록 보완했다. 이번 원고에서 자동으로 대응시킨 단순 관계는 {stats['v6']['controls']}건이다. 별도로 최종 정사영 부등식의 방향을 뒤집었을 때 발행 전 구조 검사만으로는 감지하지 못했다. 검토한 문장을 나중에 수정하면 다시 대조할 때 실패한다. 자유로운 서술과 복합 수식은 여전히 수학적 검토가 필요하다.</p>
<h2>원고만 읽은 독자와 원문 대조</h2><p><a href="notes.html">검토 뒤 보충한 수학적 설명 읽기 ↗</a></p>
<p>같은 Codex 실행기를 별도 세션으로 호출했다. 독자는 본문만 받았고 대조자는 핵심점과 원문도 받았다. 독자가 공백을 지적한 절은 {gaps}개다. 대조자의 판정은 복원 {recovered['yes']}개, 부분 복원 {recovered['partial']}개, 미복원 {recovered['no']}개다. 원문 지지 {sourceVotes['supported']}개, 미확인 {sourceVotes['uncertain']}개, 충돌 {sourceVotes['conflict']}개다. 같은 모델 계열의 검토 기록이며 사람 독자의 이해도를 측정하지 않았다.</p><p>10절과 11절, 14절은 각각 전 공간의 다항식 노름 상한, 부호열 결합, 마지막 모순을 복원했다. 부분 복원에는 독자가 핵심 논증을 맞게 서술하고도 예제의 수치나 보조 계산까지 쓰지 않은 경우가 들어간다. 예를 들어 3절에서 독자는 역근을 반복하는 이유를 설명했지만 5/32와 1/16의 비교는 적지 않았다. 질문이 요구하는 세부 정도에 민감한 결과다. 본문과 함께 추가한 표본 범위와 계산식 펼치기는 독자 검토 이후의 보완이다.</p>
{''.join(review)}
<footer><a href="verification.json">수치 및 대조 결과</a> · <a href="isp/open.json">미해결 기록</a> · <a href="isp/evidence.json">주장과 Lean 경로</a> · <a href="manuscript.sha256">생성 원고 해시</a> · <a href="../../benchmarks/v6/README.md">검산 절차</a> · <a href="https://github.com/anthropics/formal-math/tree/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces">엔트로픽 원문</a></footer></main></body></html>"""
(d/'index.html').write_text(body)

