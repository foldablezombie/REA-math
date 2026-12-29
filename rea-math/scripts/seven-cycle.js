'use strict';
// A deliberately separate countermodel, not a lemma attributed to the input.
// For the weighted d-cycle, T^d = t I. The sole coefficient connecting
// e_{d-1} to e_0 in the reduced polynomial is its degree-one coefficient.
const challenge='끝에서 처음으로 돌아가는 작은 화살표 하나를 더하면 충분할까?';
const solution=[
  'd ≥ 2라 하고 마지막 규칙만 T e₍d−1₎ = t e₀로 바꿔 보자. 여기서 0 < t ≤ 1이다. 이제 모든 기저벡터 쌍이 어떤 거듭제곱으로 연결된다. 그러나 λᵈ = t인 λ를 잡으면 (λᵈ⁻¹, λᵈ⁻², …, λ, 1)은 고유벡터다. 좌표만 검사하면 이 불변직선을 놓친다.',
  '연결의 크기도 따져 보자. Tᵈ = t I이므로 임의의 p(T)를 I, T, …, Tᵈ⁻¹의 선형결합으로 줄일 수 있다. T 앞의 계수를 a라 하면 p(T)e₀의 두 번째 성분은 a이고 p(T)e₍d−1₎의 첫 성분은 ta다. 따라서 ‖p(T)‖ ≤ 1이면 |ta| ≤ t다. T 자체가 노름 1이고 등호를 이루므로 역방향으로 보낼 수 있는 크기의 최댓값은 정확히 t다.',
  '예컨대 t가 1/2, 1/4, 1/8로 줄어도 연결된 쌍의 수는 그대로다. 반면 보장할 수 있는 크기는 0으로 간다. 그러니 질문을 바꾸자. 임의의 벡터 쌍에 대해 한 단계에서 확보한 양의 크기를, 이후 변화 속에서도 어떻게 지킬 수 있을까? 이 모형은 그 필요를 설명하기 위한 별도 계산이다.'
];
module.exports={challenge,solution};
