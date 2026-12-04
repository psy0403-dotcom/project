const $ = id => document.getElementById(id);
const G = ['갑','을','병','정','무','기','경','신','임','계'];
const Z = ['자','축','인','묘','진','사','오','미','신','유','술','해'];
const GE = ['목','목','화','화','토','토','금','금','수','수'];
const ZE = ['수','토','목','목','토','화','화','토','금','금','토','수'];
const EL = ['목','화','토','금','수'];
const MSG = {
  목:'성장과 시작의 기운이 강해요. 미뤄둔 일을 시작하기 좋은 날!',
  화:'열정이 넘치는 날이에요. 말과 행동이 급해지지 않게 조심하세요.',
  토:'안정적이고 믿음직한 기운이에요. 차분히 정리·마무리하면 좋아요.',
  금:'결단력이 빛나는 날이에요. 단호하되 주변을 배려해보세요.',
  수:'지혜와 유연함의 기운이에요. 공부와 아이디어 정리에 좋아요.'
};
const LUCK = { 목:'초록색', 화:'붉은색', 토:'노란색', 금:'흰색', 수:'남색' };

// 태어난 시간 선택지
const TL = ['자 23:00~01:00','축 01:00~03:00','인 03:00~05:00','묘 05:00~07:00','진 07:00~09:00','사 09:00~11:00',
            '오 11:00~13:00','미 13:00~15:00','신 15:00~17:00','유 17:00~19:00','술 19:00~21:00','해 21:00~23:00'];
$('time').innerHTML = '<option value="-1">모름</option>' + TL.map((t, i) => `<option value="${i}">${t}시</option>`).join('');

// 단계 이동 (1 소개 / 2 입력 / 3 결과)
function go(n) {
  document.querySelectorAll('.step').forEach((el, i) => el.classList.toggle('on', i === n - 1));
  document.querySelectorAll('.steps li').forEach((el, i) => el.classList.toggle('on', i < n));
}

function showResult() {
  const v = $('birth').value;
  if (!v) { alert('생년월일을 입력해주세요.'); return; }
  const [y, m, d] = v.split('-').map(Number), t = +$('time').value;
  const ys = ((y - 4) % 10 + 10) % 10, yb = ((y - 4) % 12 + 12) % 12;       // 연주
  const mb = m % 12, ms = ((ys % 5) * 2 + 2 + ((mb - 2 + 12) % 12)) % 10;   // 월주(절기 단순화)
  const days = Math.floor((Date.UTC(y, m - 1, d) - Date.UTC(1900, 0, 1)) / 864e5);
  const di = ((days + 10) % 60 + 60) % 60, ds = di % 10, db = di % 12;      // 일주
  const P = [['연주', ys, yb], ['월주', ms, mb], ['일주', ds, db]];
  if (t >= 0) P.push(['시주', (ds % 5) * 2 + t, t].map((x, i) => i === 1 ? x % 10 : x));

  const cnt = { 목:0, 화:0, 토:0, 금:0, 수:0 };
  P.forEach(p => { cnt[GE[p[1]]]++; cnt[ZE[p[2]]]++; });
  const top = EL.reduce((a, b) => cnt[b] > cnt[a] ? b : a);
  const low = EL.reduce((a, b) => cnt[b] < cnt[a] ? b : a);

  const now = new Date();
  const seed = now.getFullYear() * 10000 + (now.getMonth() + 1) * 100 + now.getDate();
  const score = 60 + (seed * 13 + di * 7) % 41;

  $('result').innerHTML =
    `<div class="pillars">${P.map(p => `<div>${p[0]}<b>${G[p[1]]}${Z[p[2]]}</b></div>`).join('')}</div>
     <p>나의 일간(핵심 기운): <b>${GE[ds]}</b> · 가장 강한 기운: <b>${top}</b> · 부족한 기운: <b>${low}</b></p>
     <div class="score">${score}점</div>
     <p style="text-align:center">오늘의 운세 점수</p>
     <p style="margin-top:12px">${MSG[top]}</p>
     <span class="tag">🍀 행운의 색: ${LUCK[low]}</span><span class="tag">📍 ${$('region').value} 출생</span>
     <p style="margin-top:12px;font-size:12px;opacity:.7">※ 절기를 단순화한 재미용 풀이입니다.</p>`;
  go(3);
}
