'use strict';

const $ = id => document.getElementById(id);
const STAR_LOOKUP={"1":["2/6","9/4","8/3","7/2","6/1","5/9","4/8","3/7","2/6"],"2":["3/6","7/1","1/4","9/3","8/2","7/1","6/9","5/8","4/7"],"3":["5/7","4/6","2/4","2/4","1/3","9/2","8/1","7/9","6/8"],"4":["7/8","6/7","5/6","5/6","3/4","2/3","1/2","9/1","8/9"],"5":["9/9","8/8","7/7","6/6","※","4/4","3/3","2/2","1/1"],"6":["2/1","1/9","9/8","8/7","7/6","1/9","5/4","4/3","3/2"],"7":["4/2","3/1","2/9","1/8","9/7","8/6","6/4","6/4","5/3"],"8":["6/3","5/2","4/1","3/9","2/8","1/7","9/6","9/6","7/4"],"9":["8/4","7/3","6/2","5/1","4/9","3/8","2/7","1/6","8/4"]};
// 本命と月命の行動傾向は解釈DB 04、同会と傾斜は解釈DB 05 の講座資料を要約。
const stars = [
  null,
  {name:'一白水星', element:'water', nature:'水のように状況に合わせ、気づいた流れに沿って動きやすいタイプです。', mind:'気持ちが動いた理由を振り返り、自分で選べる余白を持つと心が落ち着きます。', confidence:'「どんな自分でいたら嬉しいか」を思い描き、やり方に余白を持って動くと、自信が育ちます。', recognition:'笑顔と柔らかな返事で人に接すると、柔軟さや安心感が相手に伝わります。'},
  {name:'二黒土星', element:'earth', nature:'目の前の人や仕事を支えながら、時間をかけて確かな土台をつくります。', mind:'毎日できることを決め、少しずつ進んでいると実感できると安定します。', confidence:'仕事や暮らしで続けたいことの長期計画を持ち、地道な歩みを振り返ると、自信につながります。', recognition:'日々の仕事の確かさや、約束したことを着実に進める姿が信用につながります。'},
  {name:'三碧木星', element:'wood', nature:'ひらめいたことを早めに試し、動きながら突破口を見つけます。', mind:'考え込む時間が長いときほど、小さく試して変化を感じると、気持ちを整えやすくなります。', confidence:'失敗を恐れすぎず、今できるサイズで一歩動き続けると、手応えが戻ってきます。', recognition:'試したことを振り返り、修正しながら前に進む実践力が評価につながります。'},
  {name:'四緑木星', element:'wood', nature:'森を育てるように、人が集まる環境を整え、居心地の良い関係をつくります。', mind:'大切な人が安心して過ごせる環境を思い描き、自分もその中で過ごせると心が整います。', confidence:'大切な人が安心して笑顔で過ごせる場を整えることが、自分らしさや手応えにつながります。', recognition:'多くの人と丁寧に話し、信頼できるつながりを育てることが、周囲からの信頼につながります。'},
  {name:'五黄土星', element:'earth', nature:'既存のやり方にとらわれず、自分でやり方をつくったり立て直したりします。', mind:'自分なりに納得のいく取り組みに力を注げると、気持ちが定まりやすくなります。', confidence:'「自分だから形にできること」を選び、周囲の一般論に合わせすぎず、最後まで取り組むと、自信が育ちます。'},
  {name:'六白金星', element:'metal', nature:'原石を磨くように自分を鍛え、納得できる水準までやり遂げようとします。誠実さや仕事への誇りが行動の軸です。', mind:'周りと比べて焦るときは、自分が納得できる課題を一つ決め、やり切る手応えを持つと心が整います。', confidence:'他人との比較から少し離れ、自分が納得できる理想像を持ち、自分の強みを磨くことが自信につながります。', recognition:'高い基準を相手の安心につなげることが大切です。準備や仕上がりの丁寧さが評価につながります。'},
  {name:'七赤金星', element:'metal', nature:'好きなことを楽しむ姿で人を惹きつけ、人が集まる場に華やかさをもたらします。', mind:'自分が面白いと思えるものや、喜びを分け合える相手との時間が心の支えになります。', confidence:'人がつながる場を育て、誰かの活動を支える役割を担うと、自分の力を実感しやすくなります。', recognition:'人とのつながりの中で、自分だけの価値観や世界観を伝えることが評価につながります。気に入った理由まで自分の言葉で伝えてみましょう。'},
  {name:'八白土星', element:'earth', nature:'長く向き合いたい山を見つけると、時間をかけて登り続ける粘り強さが出ます。', mind:'何のために今日の一歩を重ねるのかが見えていると、日々に充実を感じやすくなります。', confidence:'今の延長では届かないくらいの高い理想を掲げ、一つのことを続けると、自信につながります。目標は途中で見直して構いません。', recognition:'理想を言葉にし、日々そこへ近づく姿が周囲の信頼や協力を呼びます。途中の進み方も共有してみましょう。'},
  {name:'九紫火星', element:'fire', nature:'思いが定まったことに熱量を注ぎ、行動と表現を通じて周囲を動かします。', mind:'気持ちが強く動くときは、力を注げる対象をはっきりさせると落ち着いて進みやすくなります。', confidence:'持ち前の行動力をどの理想へ注ぐか、自分で決めることが自信につながります。', recognition:'柔軟に試す姿勢と、考えを行動で示す熱量が伝わるほど、周囲から評価されやすくなります。'}
];

const confidenceExamples = [
  '',
  '迷っていることがあれば、まわりの期待をいったん脇に置いて、自分は本当はどうしたいかを書いてみましょう。',
  'たとえば半年後に続いていてほしい習慣を一つ選び、今週の予定に無理なく入れておきましょう。',
  'たとえば、準備だけで止まっている企画があれば、まず一人に概要を話してみましょう。',
  'たとえば一緒に過ごす場をつくるときに、誰がどう過ごせると嬉しいかを思い描いてみましょう。',
  '既存の手順に馴染めない場面では、自分のやり方なら何を変えるかを小さな範囲で試してみましょう。',
  '他の人に認められる基準より先に、「これなら自分が納得できる」と思う仕上がりを決めましょう。',
  'たとえば仲間の活動で、自分が手伝える役割を一つ頼まれてみると、力の使い方が見えてきます。',
  'たとえば、講座や活動を長く続けた先に誰がどう変わってほしいかを描き、今月も続けたい一つを決めましょう。',
  'いくつも取り組みを抱えているなら、力を注いだ先に一番納得できるものを一つ選びましょう。'
];
const recognitionExamples = [
  '',
  '相談を受けた場面では、答えを急ぐ前に「そう感じたのですね」と柔らかく受け止めてみましょう。',
  '引き受けた作業は、完了したことに加えて、気をつけた点も一つ伝えると丁寧さが届きます。',
  '提案の場面で、考えだけを伝えるより、試した結果と次に直したい点を添えてみましょう。',
  '連絡が途切れている相手に、気軽に答えられる短い近況の問いかけをしてみましょう。',
  '',
  '準備で守った水準や、相手が迷わないために工夫した点を言葉にして共有してみましょう。',
  'たとえば講座なら、情報に加えて「なぜ自分はこの教え方を選んだか」まで伝えると、独自の視点が届きます。',
  '途中の工夫を共有するときは、その先にどんな状態を目指しているのかを一言添えてみましょう。',
  '周囲に相談する段階で、小さな実践結果を見せると、意欲と柔軟さが伝わりやすくなります。'
];

const themes = {
  general: {label:'総合', request:'基本の性質と内にある強みをまとめ、日常で活かす場面を一つ提案してください。'},
  work: {label:'仕事・才能', request:'仕事で力が出やすい場面と、すぐに試せる行動を一つ伝えてください。'},
  relationships: {label:'人間関係', request:'人と関わるときの強みと、無理なくできるコミュニケーションの工夫を一つ伝えてください。'}
};
const starLabels = [
  ['本命星', '基本の動き方', 'nature'],
  ['月命星', '心の整え方', 'mind'],
  ['同会星', '自信の育て方', 'confidence'],
  ['傾斜', '評価につながる姿勢', 'recognition']
];

let birthChart = null;
let profile = null;
let theme = 'general';
const drafts = new Map();

function buildProfile(chart, choice) {
  const sameStar = chart.n === chart.m;
  const isFiveFive = chart.n === 5 && chart.m === 5;
  const matching = isFiveFive
    ? {male:'3/7', female:'4/6'}[choice]
    : STAR_LOOKUP[chart.n][chart.m - 1];
  const [douka, inclination] = matching.split('/').map(Number);
  return {
    main: stars[chart.n],
    monthly: stars[chart.m],
    douka: stars[douka],
    inclination: stars[inclination],
    pair: sameStar ? null : pairReadings[chart.n * 10 + chart.m],
    sameStar,
    isFiveFive
  };
}

function typeText(result) {
  const {main, monthly, pair} = result;
  return {
    title: pair?.[0] ?? '「'+main.name+'」の持ち味が濃く出るタイプ',
    intro: pair?.[1] ?? main.nature+' 本命と月命が同じため、講座ではこの星の資質が強く表れると読みます。',
    strength: pair?.[2] ?? result.douka.confidence,
    adjustment: pair?.[3] ?? monthly.mind+' 迷ったときは、自分らしさを感じる行動から始めてみましょう。'
  };
}

function draftText(result, selectedTheme) {
  const {main, monthly, douka, inclination} = result;
  const {title, intro, strength, adjustment} = typeText(result);
  const personality = main.name+'の行動傾向として、'+main.nature+' '+monthly.name+'からは、次のように心の整え方を読みます。'+monthly.mind;
  const confidence = '自分らしく力を出すために\n'+douka.confidence;
  const evaluation = '周囲に強みを届けるために\n'+inclination.recognition;
  const startingPoint = '今日から試せること\n'+strength;
  const reset = '力を発揮しにくいとき\n'+adjustment;
  const chapters = {
    general: [personality, confidence, evaluation, startingPoint],
    work: [evaluation, confidence, '仕事で試せること\n'+strength+' この取り組みを周囲にも伝え、話した相手から返ってきた反応を次の工夫に活かしてみましょう。'],
    relationships: ['人と関わるときの心の整え方\n'+monthly.mind, evaluation, '関係を育てる一歩\n'+strength+' 身近な相手との会話に当てはめ、今の自分ならどう言葉にできるかを考えてみましょう。']
  };
  return [title, intro, ...chapters[selectedTheme], reset].join('\n\n');
}

function syncPrompt() {
  const {main, monthly, douka, inclination, sameStar} = profile;
  const memo = $('consultation').value.trim();
  const selected = themes[theme];
  const lines = [
    '以下の九星気学の結果と下書きをもとに、相談者ご本人にお渡しする鑑定文を作ってください。',
    '',
    '【鑑定テーマ】',
    selected.label,
    '',
    '【アプリで算出した星】',
    '本命星：'+main.name,
    '月命星：'+monthly.name,
    '同会星：'+(douka?.name ?? '要確認'),
    '傾斜：'+(inclination?.name ?? '要確認')
  ];
  if (sameStar) lines.push('講座の同数の読み：本命・月命は生来の星のまま記載し、同会・傾斜には同数用の早見表を適用。');
  lines.push('', '【アプリの読み解き】');
  [main, monthly, douka, inclination].forEach((star, index) => {
    if (star) lines.push(starLabels[index][0]+'：'+star[starLabels[index][2]]);
  });
  if (birthChart.border && birthChart.approx) {
    lines.push('出生時刻が不明のため、節入り日の星は仮計算です。');
  }
  const reading = typeText(profile);
  lines.push('組み合わせの全体像：'+reading.intro, '具体的な行動：'+reading.strength, 'つまずいたとき：'+reading.adjustment);
  lines.push('', '【鑑定文の下書き】', $('draft').value.trim());
  if (memo) lines.push('', '【相談メモ】', memo);
  lines.push(
    '', '【書き方】',
    '冒頭でこの方の強みを一文で伝えてください。星ごとの箇条書きではなく、持ち味がつながる自然な文章にしてください。',
    selected.request,
    '占いに詳しくない方にも伝わる、やわらかく丁寧な日本語で、600〜900字を目安に書いてください。',
    'アプリが示した星と下書きを根拠にしてください。星を再計算したり、要確認の星を補ったりせず、相談者の経験や事情は書かれている範囲で扱ってください。',
    '仮計算が示されている場合は、結果の末尾に「出生時刻により星が変わる場合があります」と添えてください。'
  );
  $('prompt').value = lines.join('\n');
}

function renderDraft() {
  for (const button of $('theme-buttons').querySelectorAll('button')) {
    button.setAttribute('aria-pressed', String(button.dataset.theme === theme));
  }
  $('draft').value = drafts.get(theme) ?? draftText(profile, theme);
  $('draft-status').textContent = '';
  $('prompt-status').textContent = '';
  syncPrompt();
}

function renderProfile() {
  const choice = $('five-five-choice').value;
  profile = buildProfile(birthChart, choice);
  const {main, monthly, douka, inclination, sameStar, isFiveFive} = profile;
  const {title, intro, strength, adjustment} = typeText(profile);
  $('type-title').textContent = title;
  $('type-intro').textContent = intro;
  const four = [main, monthly, douka, inclination];
  $('star-cards').innerHTML = four.map((star,index) => {
    const [label, role, key] = starLabels[index];
    return '<article class="star-card" data-element="'+star.element+'"><span class="star-motif" aria-hidden="true"></span>'+
      '<div><p class="star-role">'+label+' <strong>'+role+'</strong></p><h3>'+star.name+'</h3></div>'+
      '<p class="star-description">'+star[key]+'</p></article>';
  }).join('');
  const hasBoundary = birthChart.border && birthChart.approx;
  $('result-caution').textContent = hasBoundary
    ? '節入り日のため、出生時刻を12:00として仮計算しています。時刻によって結果が変わる場合があります。'
    : '';
  $('result-caution').hidden = !hasBoundary;
  $('deep-talent').textContent = profile.pair ? strength : monthly.mind+' '+strength;
  $('deep-confidence').textContent = douka.confidence+' '+confidenceExamples[stars.indexOf(douka)];
  $('deep-recognition').textContent = inclination.recognition+' '+recognitionExamples[stars.indexOf(inclination)];
  $('deep-adjustment').textContent = adjustment;
  const flow = [1, 0, 2, 3];
  $('reading-note').innerHTML = flow.map(index => {
    const star = four[index];
    const [label, role, key] = starLabels[index];
    return '<li><strong>'+label+' '+star.name+'｜'+role+'</strong>'+star[key]+'</li>';
  }).join('');
  const boundary = birthChart.b.replace('T',' ');
  $('calculation-note').textContent =
    '節入りに従い、生まれ年から本命星、生まれ月から月命星を求めます。直前の節入りは'+boundary+'（日本時間）です。'+
    '同会・傾斜には講座資料の早見表を使用しています。'+
    (sameStar ? '本命・月命ともに表示の星を使い、同会・傾斜には同数専用の欄を使っています。鑑定文は同数用の読みとして、星ごとの解釈を組み合わせています。' :
      '本命と月命の組み合わせの鑑定文は、講座の72パターンをもとにまとめたものです。')+
    (isFiveFive ? '五黄土星同士の同会・傾斜には、選んだ性別区分を使っています。' : '');
  $('to-biorhythm').href = '/biorhythm/?star='+birthChart.n;
  renderDraft();
}

$('birth-form').addEventListener('submit', event => {
  event.preventDefault();
  const date = $('birth-date').value;
  const time = $('birth-time').value;
  const error = $('birth-error');
  let nextChart;
  try {
    nextChart = readBirthChart(date, time, time ? 'known' : 'unknown');
  } catch (err) {
    error.textContent = err.message;
    error.hidden = false;
    return;
  }
  const needsSex = nextChart.n === 5 && nextChart.m === 5;
  const sex = $('five-five-choice');
  $('five-five-field').hidden = !needsSex;
  sex.required = needsSex;
  if (needsSex && !sex.value) {
    $('result').hidden = true;
    error.hidden = true;
    sex.focus();
    sex.reportValidity();
    return;
  }
  birthChart = nextChart;
  error.hidden = true;
  $('compose').open = false;
  $('ai-panel').open = false;
  $('consultation').value = '';
  drafts.clear();
  theme = 'general';
  renderProfile();
  $('result').hidden = false;
  $('type-title').focus({preventScroll:true});
  const behavior = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
  $('result').scrollIntoView({behavior, block:'start'});
});
$('example').addEventListener('click', () => {
  resetSexField();
  $('birth-date').value = '1985-03-15';
  $('birth-time').value = '';
  $('birth-form').requestSubmit();
});
function resetSexField() {
  $('five-five-field').hidden = true;
  $('five-five-choice').required = false;
  $('five-five-choice').value = '';
}
$('birth-date').addEventListener('input', resetSexField);
$('birth-time').addEventListener('input', resetSexField);
$('five-five-choice').addEventListener('change', event => {
  if (event.target.value) $('birth-form').requestSubmit();
  else $('result').hidden = true;
});
document.querySelector('a[href="#compose"]').addEventListener('click', () => {
  $('compose').open = true;
});
$('theme-buttons').addEventListener('click', event => {
  const button = event.target.closest('button[data-theme]');
  if (!button || button.dataset.theme === theme) return;
  theme = button.dataset.theme;
  renderDraft();
});
$('draft').addEventListener('input', () => {
  drafts.set(theme, $('draft').value);
  $('draft-status').textContent = '';
  $('prompt-status').textContent = '';
  syncPrompt();
});
$('consultation').addEventListener('input', () => {
  $('prompt-status').textContent = '';
  syncPrompt();
});

async function copyText(field, status, label) {
  if (!field.value.trim()) {
    status.textContent = 'コピーする文章を入力してください。';
    return;
  }
  try {
    await navigator.clipboard.writeText(field.value);
    status.textContent = label+'をコピーしました。';
  } catch {
    field.focus();
    field.select();
    status.textContent = '選択した文章を、コピー操作でコピーしてください。';
  }
}
$('copy-draft').addEventListener('click', () => copyText($('draft'), $('draft-status'), '鑑定文'));
$('copy-prompt').addEventListener('click', () => copyText($('prompt'), $('prompt-status'), 'AIへの依頼文'));
