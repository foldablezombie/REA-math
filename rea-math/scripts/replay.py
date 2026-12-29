"""Independently parse and evaluate all finite probes. Standard library only."""
import ast
import hashlib
import itertools
import json
import operator
import sys
from fractions import Fraction as F
from functools import lru_cache

binary = {ast.Add: operator.add, ast.Sub: operator.sub, ast.Mult: operator.mul,
          ast.Div: operator.truediv, ast.Pow: operator.pow}
relations = {'<': operator.lt, '<=': operator.le, '>': operator.gt,
             '>=': operator.ge, '==': operator.eq, '!=': operator.ne}

@lru_cache(maxsize=512)
def parse(s):
    return ast.parse(s.strip(), mode='eval').body

def value(x, env):
    if isinstance(x, ast.Name):
        return env[x.id]
    if isinstance(x, ast.Constant) and type(x.value) is int:
        return F(x.value)
    if isinstance(x, ast.UnaryOp) and isinstance(x.op, (ast.USub, ast.UAdd)):
        a = value(x.operand, env)
        return -a if isinstance(x.op, ast.USub) else a
    if isinstance(x, ast.BinOp):
        a, b = value(x.left, env), value(x.right, env)
        if type(x.op) is ast.Pow:
            if b.denominator != 1 or not 0 <= b <= 32:
                raise ValueError('invalid power')
            b = int(b)
        v = binary[type(x.op)](a, b)
    elif isinstance(x, ast.Call) and isinstance(x.func, ast.Name) and not x.keywords:
        v = {'abs': abs, 'min': min, 'max': max}[x.func.id](*(value(a, env) for a in x.args))
    else:
        raise ValueError('unsupported expression')
    if max(v.numerator.bit_length(), v.denominator.bit_length()) > 1024:
        raise ValueError('size limit')
    return v

def replay(item):
    out = hashlib.sha256()
    domain = item['domain']
    for alt in item['candidates']:
        for pt in itertools.product(*domain.values()):
            env = dict(zip(domain, map(F, pt)))
            try:
                for target in (alt['values'], item['metrics']):
                    for k, expr in target.items():
                        env[k] = value(parse(expr), env)
                row = []
                for test in item['tests']:
                    a, b = (value(parse(test[k]), env) for k in ('lhs', 'rhs'))
                    row.append([str(a), str(b), relations[test['op']](a,b)])
                record = [[str(q) for q in env.values()], row]
            except ZeroDivisionError:
                record = None
            out.update((json.dumps(record, separators=(',', ':')) + '\n').encode())
    return out.hexdigest()

if __name__ == '__main__':
    print(json.dumps([replay(fork) for fork in json.load(sys.stdin)]))
