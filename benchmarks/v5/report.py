"""Build the Korean reading report from frozen records and separate reviewer notes."""
from html import escape as e
from pathlib import Path
import json
here=Path(__file__).resolve().parent
out=here.parents[1]/'output/v5'
def data(path):return json.loads(path.read_text())
r=data(out/'verification.json')
runs=r['runs']
review=data(here/'review.json')
def reading(url):
    return url.replace('paper.html','reading.html') if url.startswith(('isp/','targeted/')) else url
css=(here.parents[1]/'rea-lean4/scripts/equations.css').read_text()
for work in ('isp','targeted'):
    original=(out/work/'paper.html').read_text()
    (out/work/'reading.html').write_text(original.replace('</style>',css+'</style>',1).replace('REA · TAO PROOF','REA-lean4',1))
def link(url,label):return f'<a href="{e(reading(url))}">{e(label)}</a>'
def nav(*items):
    return '<nav>'+''.join('<a class="'+('alternative' if i else '')+'" href="'+e(reading(url))+'">'+e(label)+'</a>' for i,(url,label) in enumerate(items))+'</nav>'
def table(head,rows,cls=''):
    return f'<table class="{cls}"><thead><tr>'+''.join('<th>'+v+'</th>' for v in head)+'</tr></thead><tbody>'+''.join('<tr>'+''.join('<td>'+str(c)+'</td>' for c in row)+'</tr>' for row in rows)+'</tbody></table>'
sheets=[]
def page(topic,title,body,compact=False):
    n=len(sheets)+1
    sheets.append(f'<section id="page{n}" class="{"compact" if compact else ""}"><header><span>REA-lean4　 5.0</span><span>{topic}　/　{n:02}</span></header><h2>{title}</h2>'+body+'</section>')
def rank(title,d):
    routes={x['id']:x['label'] for x in data(out/d/'directions.json')['routes']}
    a=runs[d]['strategy']
    return [f'{title}<span>{a["conditions"]:,}개 조건 검사</span>','<br>'.join(e(routes[x['id']]) for x in a['ranking']),'<br>'.join(x['worst'] for x in a['ranking']),e(routes.get(a['choice'],'보류'))]
def outline(d):
    return [e(x['label']) for x in data(out/d/'directions.json')['routes']]
def item(i,row):
    def entry(key,file):
        k,body=row[key]
        links=' · '.join(link(file+'/paper.html#s'+str(j),'§'+str(j)) for j in k)
        return f'<p><b>{key}</b><span>{e(body)}　{links}</span></p>'
    return f'<article class="item"><h3><em>{i:02}</em>'+e(row['title'])+'<span>타오 '+e(row['pages'])+'</span></h3><p><b>타오</b><span>'+e(row['tao'])+'</span></p>'+entry('4.0','../v4/isp')+entry('자유','isp')+entry('목표','targeted')+'</article>'
total=sum(a['total'] for a in r['independent'].values())
papers=[('4.0','4.0'),('자유','isp'),('목표','targeted')]
bold=lambda x:'<b>'+e(x)+'</b>'
page('검증 요약','정답을 가리고도 증명 방향을 고를 수 있을까',f"""
<p class="lead">무한차원 가분 복소 힐베르트 공간에서 모든 유계 선형 연산자는 자명하지 않은 닫힌 불변부분공간을 가질까? 앤트로픽의 Lean 증명은 이 질문에 반례를 제시한다.</p>
<aside><b>{e(review['headline'])}</b> {e(review['summary'])}</aside>
{nav(('isp/paper.html','자유 실험 해설'),('targeted/paper.html','목표 실험 해설'),('../v4/isp/paper.html','4.0 원고'),('#page5','타오와 열 항목 대조'))}
<h3>증명을 보기 전에 주어진 정보</h3>
{table(['실험','출발점','사전 결정'],[
['4.0','주석을 제거한 Lean 증명을 처음부터 읽음','증명 내부의 설계를 비교했다. 사전 전략 선택 단계는 없었다.'],
['5.0 자유','ISP 정의와 참·거짓 질문','세 전략 모두 존재를 보이는 쪽이었다. 불변 그래프를 골랐고 실제 결론과 반대로 갔다.'],
['5.0 목표','ISP 정의와 목표 ¬ ISP','궤도 사슬과 다항식 근사를 골랐다. 반례를 만들라는 정보는 이미 주어졌다.'],
['5.0 양방향','같은 질문에 대해 입증과 반례 탐색을 각각 배정',e(review['sides'])+' 이 결과는 두 원고에 반영하지 않았다.']])}
<h3>비교할 때 구분한 것</h3>
<p>첫째, 정리의 방향을 맞혔는가. 둘째, 처음 제안한 경로에서 실제 증명의 핵심 장치까지 연결했는가. 셋째, 원증명을 읽은 뒤 그 장치가 필요한 이유를 설득력 있게 설명했는가. 이 세 질문의 답은 다를 수 있다.</p>
<p class="small">자료는 같은 Lean 파일 13개와 타오의 해설 논문 v2다. 앞의 두 원고는 편집 전 생성물이다. 사후 검토자의 계산과 평가는 이 보고서에만 있다. 이전 연구자나 AI가 실제로 거친 생각의 순서를 주장하지 않는다.</p>""")
page('연구 전략','모두 같은 질문에서 출발했지만, 검사는 달랐다',f"""
<p>영이 아닌 두 벡터 x, y가 모든 k ≥ 0에서 ⟨Tᵏx,y⟩ = 0을 만족하면 x의 궤도가 생성하는 닫힌 부분공간은 y와 직교한다. 역으로 불변부분공간과 그 직교여공간에서 한 벡터씩 고르면 된다.</p>
<aside><b>입증하려면</b> 모든 T마다 한 쌍의 x, y를 찾는다.<br><b>반례를 만들려면</b> 한 T에서 모든 비영벡터 쌍마다 내적이 0이 아닌 차수를 찾는다.</aside>
{table(['실험','각 후보의 연구 전략','최악 실패율','사전 선택'],[rank('자유','isp'),rank('목표','targeted'),rank('양방향 입증','sides/prove'),rank('양방향 반례','sides/refute')])}
<p class="small">각 행에서 후보별로 기본 및 추가 격자를 나누고 조건 중 하나라도 위반한 표본의 비율을 구했다. 그 최댓값이 낮은 후보를 우선하고, 최대가 같으면 실패율의 평균을 비교한다. 동률은 유지한다. 서로 다른 행의 숫자로 우열을 가리지 않는다.</p>
<h3>경로가 갈라진 지점</h3>
<p>자유 실험은 좌표를 유지하고 직교 관계를 극한까지 보존하는 문제로 바꿨다. 목표 실험은 기저벡터에 도달하는 근사의 오차를 제어하고, 그 근사가 유효한 영역으로 단위구면 전체를 덮으려 했다. 두 제안 모두 마지막의 전칭 조건을 어떻게 확보할지 열어 두었다.</p>
{nav(('isp/pathways.html','자유 전략 실험'),('targeted/pathways.html','목표 전략 실험'),('sides/prove/pathways.html','양방향 입증'),('sides/refute/pathways.html','양방향 반례'))}""",True)
perms=data(out/'coordinate-sensitivity.json')
tiles=''.join('<div><code>'+x['order']+'</code><b>'+('사슬' if x['shortlist']==['A'] else '대각')+'</b>'+x['ranking'][0]['worst']+'</div>' for x in perms)
page('실패의 의미','선택한 전략을 다시 흔들어 본 세 가지 계산',f"""
<h3>1　불변 그래프가 아예 없는 분해</h3>
<p>자유 실험의 그래프 전략은 H = E ⊕ F로 나누고 (x,Gx) 꼴의 공간을 찾는다. 연산자의 네 블록을 A, B, C, D라 하면 필요한 식은 C + DG = GA + GBG다.</p>
<aside>검토자가 E = F로 두고 T(x,y) = (0,x)를 택했다. 그래프가 불변이면 (0,x) = (0,G0)여야 한다. x ≠ 0이면 불가능하다. 그런데 0 ⊕ F는 불변이다. 정해진 분해 위의 그래프를 찾는 일은 원래의 존재 명제보다 강하다.</aside>
<h3>2　일정한 크기의 귀환이 사라지는 극한</h3>
<p>두 제안서를 비교한 심사는 첫 두 가중치가 4/5와 3/5이고 나머지가 1인 n차 순환 이동 Sₙ을 조사했다. 바깥 좌표에서는 0으로 연장한다. n ≥ 3이면 (5/3) Sₙⁿ⁻¹ e₂ = e₁이다. 강한 극한인 단측 이동 W에서는 모든 k에 대해 ⟨Wᵏe₂,e₁⟩ = 0이다. 계수는 그대로여도 차수가 n과 함께 늘어서 귀환이 사라졌다.</p>
<p>이 심사는 그래프 전략을 우선했다. 올바른 장애를 하나 찾고도 최종 방향을 잘못 고를 수 있었다. 실제 증명에 필요한 질문은 극한으로 보낼 때 어떤 크기와 어떤 차수를 먼저 고정할 수 있느냐이다.</p>
<h3>3　행렬의 좌표를 바꾸면 순위도 바뀐다</h3>
<p>목표 실험의 세 행렬에 같은 좌표 순열을 적용했다. 검사 벡터와 허용 오차, 점수 규칙은 고정했다. 아래는 각 좌표 순서에서의 1위와 최악 실패율이다.</p>
<div class="pivot">{tiles}</div>
<p class="small">검토자가 사후에 추가한 진단이다. 행렬과 벡터를 함께 변환한 실험과 구별해야 한다. 불변부분공간 문제는 유니터리 동치 아래 그대로지만 유한한 검사 벡터가 보는 방향은 달라진다. 절반씩 갈렸다는 사실은 성공 확률을 뜻하지 않는다.</p>
{nav(('coordinate-sensitivity.json','순열별 계산'),('referee/verdict.json','첫 심사 원문'),('../../benchmarks/v5/obstructions.md','계산 상세'))}""")
page('양방향 추가 실험','방향을 둘로 나누고, 보류를 허용하면',f"""
<p>첫 자유 실험에서 입증 방향의 후보만 계산한 뒤 추가한 실험이다. 새로 만든 두 제안에 같은 질문을 제시하고 입증과 반례 탐색을 각각 배정했다. 제안서 두 편과 문제 정의만 읽은 별도 호출이 우선순위를 정했다.</p>
<h3>입증 쪽에서 모델이 직접 찾은 척도 의존성</h3>
<p>유한 모형에서 가환 다항식의 상공간을 이용하는 전략이 먼저 뽑혔다. 좌표 꼬리 실험을 빼면 스펙트럼 분리 전략이 1위였다. 모델은 여기서 멈추지 않고 T를 T/4로 바꿔 보았다.</p>
<aside>불변부분공간은 그대로다. j차 모멘트는 4⁻ʲ배가 된다. 허용 오차를 고정하니 궤도 전략이 여섯 격자를 전부 통과했다. 기존 1위는 두 꼬리 격자에서 각각 75개 중 3개씩 실패했다. 모델은 선택을 보류했고, 검토자가 행렬을 직접 반복 적용해 결과를 재현했다.</aside>
<h3>반례 쪽에서 찾은 한계</h3><p>{e(review['negative'])}</p>
<h3>양쪽 제안서만 본 심사의 결정</h3><p>{e(review['verdict'])}</p>
<p class="small">{e(review['reverse'])}</p>
{nav(('sides/referee/verdict.json','별도 심사 기록'),('sides/prove/decision.json','입증 쪽 결정'),('sides/refute/decision.json','반례 쪽 결정'))}""")
for first,last,title in [(1,3,'문제를 어떤 대상으로 바꿀 것인가'),(4,6,'양의 하한을 어떻게 지킬 것인가'),(7,10,'마지막 구성과 극한은 어떻게 이어지는가')]:
    page('타오와의 대조',title,'<p class="small">4.0은 편집 전 원고, 자유와 목표는 5.0의 두 원고다. § 번호는 해당 해설에서 대조한 절이다. 타오 쪽은 제공한 PDF의 쪽수다.</p>'+''.join(item(i,review['rows'][i-1]) for i in range(first,last+1)),last==10)
rows=[]
for label,id in papers:
    p=runs[id]['paper'];l=p['local']
    rows.append([label,p['sections'],p['declarations'],l['probes'],l['candidates'],l['withFailure'],f"{l['conditions']:,}"])
page('재현과 한계','확인한 내용과 남아 있는 간극',f"""
<h3>원증명을 읽은 이후의 국소 계산</h3>
{table(['원고','절','인용 선언','실험','후보','실패 발견','조건 검사'],rows,'stats')}
<p class="small">실패 발견은 한 번 이상 조건을 위반한 후보의 수다. 인용 선언은 중복을 제거했다. 절 수, 후보 수, 인용 수는 설명의 질을 재는 점수가 아니다.</p>
<h3>실제 검증한 범위</h3>
<p>입력은 3,713행, 13개 Lean 파일이다. 줄 주석 96개와 블록 주석 200개를 공백으로 교체했다. 4.0과 모든 5.0 입력이 바이트 단위에서 일치했다. 증명을 보기 전에는 정리 이름과 파일 경로도 전달하지 않았다.</p>
<p>프로그램의 유리수 식을 JavaScript BigInt와 Python Fraction으로 재현했다. 별도로 원래 모델의 벡터와 행렬을 구성해 사전 조건 {total:,}건을 대조했다. Lean 4.34.1에서 새로 확인한 명제는 조건별 첫 실패 사례 {r['newCertificates']}건이다.</p>
<p>프로젝트 전체는 재컴파일하지 않았다. 원본과 결합 스크립트의 해시를 대조한 뒤 4.0의 단일 파일 Lean 실행 기록을 재사용했다. 최종 정리에서 도달하는 선언 {r['trace']}개와 인용을 대조했다. {e(review['trace'])} 이 검사는 한국어 해설의 모든 문장이나 실험 설계의 타당성을 증명하지 않는다.</p>
<h3>판독할 때 주의할 점</h3>
<p>자유 실험의 초기 문제 요약에 현재도 미해결이라는 잘못된 단정이 있다. 제공한 Lean 증명과 충돌한다. 원자료를 보존하고 이후 지시에서 연구 현황 언급을 제외했다. 따라서 두 실험은 문구도 조금 다르다. 모델의 사전 지식과 기존 대화의 영향을 완전히 배제할 수 없다.</p>
<p>{e(review['bottom'])}</p>
{nav(('verification.json','검산 기록'),('freeze.json','고정한 파일'),('isp/experiments.html','자유 국소 계산'),('targeted/experiments.html','목표 국소 계산'),('../../benchmarks/v5/protocol.md','재현 절차'))}
<footer><span>{link('https://arxiv.org/abs/2612.21477v2','Terence Tao · arXiv 2612.21477v2')}</span><span>{link('https://github.com/anthropics/formal-math/tree/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces','Anthropic · 6bb031d')}</span></footer>""",True)
sheets[0]=sheets[0].replace('<h2>','<h1>').replace('</h2>','</h1>')
html='<!doctype html><html lang="ko"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>증명 방향은 어떻게 선택됐는가 · REA-lean4 5.0</title><style>'+(here/'report.css').read_text()+'</style><body><main>'+''.join(sheets)+'</main></body></html>'
(out/'index.html').write_text(html)
