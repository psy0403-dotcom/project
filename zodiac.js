const $ = id => document.getElementById(id);
// [이름, 기호, 시작월, 시작일, 원소]
const SIGNS = [
  ['염소자리','♑',12,22,'땅'], ['물병자리','♒',1,20,'공기'], ['물고기자리','♓',2,19,'물'],
  ['양자리','♈',3,21,'불'], ['황소자리','♉',4,20,'땅'], ['쌍둥이자리','♊',5,21,'공기'],
  ['게자리','♋',6,22,'물'], ['사자자리','♌',7,23,'불'], ['처녀자리','♍',8,23,'땅'],
  ['천칭자리','♎',9,23,'공기'], ['전갈자리','♏',10,23,'물'], ['사수자리','♐',11,23,'불']
];
const MSG = [
  '새로운 시도가 좋은 결과로 이어질 거예요.', '주변 사람의 한마디가 큰 힘이 되는 날이에요.',
  '서두르지 말고 차분히 하면 실수가 줄어요.', '뜻밖의 좋은 소식을 들을 수 있어요.',
  '나를 위한 작은 휴식이 필요한 날이에요.', '미뤄둔 일을 끝내면 마음이 가벼워져요.'
];
const COLORS = ['보라색','하늘색','분홍색','노란색','초록색','흰색'];
const stars = n => '★'.repeat(n) + '☆'.repeat(5 - n);

function go(n) {
  document.querySelectorAll('.step').forEach((el, i) => el.classList.toggle('on', i === n - 1));
  document.querySelectorAll('.steps li').forEach((el, i) => el.classList.toggle('on', i < n));
}

function findSign(m, d) {
  const key = m * 100 + d;
  let idx = 0, best = -1;
  SIGNS.forEach((s, i) => {
    let k = s[2] * 100 + s[3];
    if (s[2] === 12) k = 1222;
    if (k <= key && k > best) { best = k; idx = i; }
  });
  return idx;
}

function showResult() {
  const v = $('birth').value;
  if (!v) { alert('생년월일을 입력해주세요.'); return; }
  const [, m, d] = v.split('-').map(Number);
  const i = findSign(m, d), s = SIGNS[i];
  const now = new Date();
  const seed = now.getFullYear() * 10000 + (now.getMonth() + 1) * 100 + now.getDate();
  const r = k => (seed * 31 + i * 17 + k * 101) % 100;   // 오늘 날짜+별자리로 고정된 값
  const st = k => 2 + r(k) % 4;                           // 2~5개 별
  $('result').innerHTML =
    `<div class="score">${s[1]} ${s[0]}</div>
     <p style="text-align:center">원소: ${s[4]} · 생일 ${m}월 ${d}일</p>
     <p style="margin-top:14px">종합 운 ${stars(st(1))}<br>연애 운 ${stars(st(2))}<br>금전 운 ${stars(st(3))}<br>건강 운 ${stars(st(4))}</p>
     <p style="margin-top:12px">${MSG[r(5) % MSG.length]}</p>
     <span class="tag">🎨 행운의 색: ${COLORS[r(6) % COLORS.length]}</span><span class="tag">🔢 행운의 숫자: ${1 + r(7) % 9}</span>`;
  go(3);
}