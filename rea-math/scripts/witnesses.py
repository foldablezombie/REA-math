"""Generate closed Lean propositions for every recorded first violation.
No input text is evaluated as code or spliced into Lean syntax. Inputs are replayed by the CLI first. The certificate covers concrete substitutions, not the model bridge.
"""
import ast
import json
from fractions import Fraction as F

import sys
payload=json.load(sys.stdin)
spec=payload['spec']
reports=payload['reports']
body = ['import Std', 'namespace REA', 'set_option maxRecDepth 8192', 'set_option maxHeartbeats 2000000']
index = []
operators = {ast.Add: '+', ast.Sub: '-', ast.Mult: '*', ast.Div: '/'}
rel = {'<': '<', '>': '>', '<=': '≤', '>=': '≥', '==': '=', '!=': '≠'}

def lit(v):
    q = F(v)
    return f'(({q.numerator} : Rat) / {q.denominator})'

def lean(node, env):
    if isinstance(node, str):
        node = ast.parse(node.strip(), mode='eval').body
    if isinstance(node, ast.Name):
        return env[node.id]
    if isinstance(node, ast.Constant) and type(node.value) is int:
        return lit(node.value)
    if isinstance(node, ast.UnaryOp) and isinstance(node.op, (ast.USub, ast.UAdd)):
        return '('+('-' if isinstance(node.op,ast.USub) else '')+lean(node.operand,env)+')'
    if isinstance(node, ast.BinOp):
        a = lean(node.left, env)
        if type(node.op) is ast.Pow:
            n = node.right
            if isinstance(n,ast.Constant) and type(n.value) is int and 0 <= n.value <= 32:
                return f'({a} ^ ({n.value} : Nat))'
            return f'({a} ^ ({lean(n,env)}).num.toNat)'
        return '('+a+' '+operators[type(node.op)]+' '+lean(node.right, env)+')'
    if isinstance(node, ast.Call) and isinstance(node.func, ast.Name) and not node.keywords:
        args = [lean(t,env) for t in node.args]
        if node.func.id == 'abs' and len(args)==1:
            return f'(max {args[0]} (-{args[0]}))'
        assert node.func.id in ('min','max') and len(args)==2
        return '('+node.func.id+' '+' '.join(args)+')'
    raise ValueError(ast.dump(node))

for run,r in enumerate(reports,1):
    for i,t in enumerate(r['trials'],1):
        h=next(m for m in spec if m['id']==t['id'])
        assert h['id']==t['id']
        for j,(c,result) in enumerate(zip(h['candidates'],t['results']),1):
            for k,(test,condition) in enumerate(zip(h['tests'],result['conditions']),1):
                if not condition['failures']:
                    continue
                w=condition['witness']
                thm=f'run{run}_fork{i}_alt{j}_test{k}'
                env={}
                body.append(f'theorem {thm} :')
                needed = set()
                defs = {**c['values'], **h['metrics']}
                def include(expr):
                    for node in ast.walk(ast.parse(expr.strip(),mode='eval').body):
                        if isinstance(node,ast.Name) and node.id not in needed:
                            needed.add(node.id)
                            if node.id in defs:
                                include(defs[node.id])
                include(test['lhs'])
                include(test['rhs'])
                for fields in (w['point'],c['values'],h['metrics']):
                    for key,value in fields.items():
                        if key not in needed:
                            continue
                        s=lit(value) if fields is w['point'] else lean(value,env)
                        env[key]=f'v{len(env)}'
                        body.append(f'    let {env[key]} : Rat := {s}')
                body.append('    let lhs : Rat := '+lean(test['lhs'],env))
                body.append('    let rhs : Rat := '+lean(test['rhs'],env))
                body.append(f"    lhs = {lit(w['lhs'])} ∧ rhs = {lit(w['rhs'])} ∧ ¬ (lhs {rel[test['op']]} rhs) := by decide +kernel")
                body.append('#print axioms '+thm)
                index.append(dict(name=thm,trial=h['id'],candidate=c['label'],condition=test['label'],witness=w))
body.append('end REA')
print(json.dumps({'source':'\n'.join(body)+'\n','index':index}))
