'use strict';
const readBirthChart = (() => {
  const mod = (n, m) => ((n % m) + m) % m;
  function getPerson(date,time){const key=date+'T'+time;const b=terms.filter(x=>x<=key).at(-1);if(!b)throw Error('対応外の生年月日です。');const ym=Number(b.slice(5,7)),by=Number(b.slice(0,4))-(ym===1?1:0);const n=mod(1-by,9)+1;const monthBase=({1:8,2:2,0:5})[n%3];const m=mod(monthBase-1-mod(ym-2,12),9)+1;return {n,m,b,by,ym}}
  function checkBirth(date,t,mode){if(!date)throw Error('生年月日を入力してください。');if(mode==='known'&&!t)throw Error('出生時刻を入力してください。');const time=mode==='known'?t:'12:00';const b=getPerson(date,time);return { ...b,approx:mode==='unknown',border:terms.some(x=>x.slice(0,10)===date)}}
  return checkBirth;
})();
