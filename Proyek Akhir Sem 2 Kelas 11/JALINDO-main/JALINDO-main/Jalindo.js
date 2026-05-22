const cities = [
  {
    id: "jakarta",
    name: "Jakarta",
    province: "DKI Jakarta",
    founded: "1527 (sebagai Jayakarta)",
    area: "664.01 km²",
    pop: "10.56 juta",
    nickname: "Kota Metropolitan",
    desc: "Ibu kota negara Indonesia, pusat pemerintahan dan ekonomi nasional.",
    funfact: "Kota ini memiliki kawasan bisnis besar bernama SCBD yang menjadi pusat ekonomi modern.",
    landmark: "Monumen Nasional (Monas)"
  },
  {
    id: "surabaya",
    name: "Surabaya",
    province: "Jawa Timur",
    founded: "1293 (mitos) / berkembang abad ke-13",
    area: "350.5 km²",
    pop: "2.9 juta",
    nickname: "Kota Pahlawan",
    desc: "Pelabuhan utama di Jawa Timur dan pusat perdagangan serta industri.",
    funfact: "Kota ini memiliki pelabuhan laut besar yang menjadi gerbang logistik Jawa Timur.",
    landmark: "Tugu Pahlawan"
  },
  {
    id: "bandung",
    name: "Bandung",
    province: "Jawa Barat",
    founded: "1810 (resmi modern)",
    area: "167.7 km²",
    pop: "2.5 juta",
    nickname: "Kota Kembang",
    desc: "Dikenal dengan udara sejuk, kuliner, dan pusat mode.",
    funfact: "Kota ini dikenal sebagai pusat teknologi dan pendidikan modern di Indonesia.",
    landmark: "Gedung Sate"
  },
  {
    id: "medan",
    name: "Medan",
    province: "Sumatera Utara",
    founded: "1590-an",
    area: "265.1 km²",
    pop: "2.2 juta",
    nickname: "Pintu Sumatra",
    desc: "Kota terbesar di Sumatra, pintu gerbang menuju Danau Toba.",
    funfact: "Kota ini memiliki pelabuhan besar yang menjadi pusat ekonomi kawasan barat Indonesia.",
    landmark: "Istana Maimun"
  },
  {
    id: "makassar",
    name: "Makassar",
    province: "Sulawesi Selatan",
    founded: "abad ke-14",
    area: "199.3 km²",
    pop: "1.7 juta",
    nickname: "Kota Anging Mammiri",
    desc: "Pelabuhan utama Indonesia Timur, pusat budaya dan kuliner.",
    funfact: "Kota ini merupakan pusat ekonomi utama di kawasan timur Indonesia.",
    landmark: "Benteng Rotterdam"
  },
  {
    id: "yogyakarta",
    name: "Yogyakarta",
    province: "DIY",
    founded: "1755",
    area: "32.5 km²",
    pop: "0.4 juta",
    nickname: "Kota Pelajar",
    desc: "Kota budaya dan pendidikan yang masih dipimpin oleh Sultan.",
    funfact: "Kota ini terkenal sebagai pusat budaya, seni, dan tradisi Jawa.",
    landmark: "Keraton Yogyakarta"
  },
  {
    id: "denpasar",
    name: "Denpasar",
    province: "Bali",
    founded: "1929",
    area: "127.7 km²",
    pop: "0.9 juta",
    nickname: "Pusat Pulau Bali",
    desc: "Pusat pemerintahan dan ekonomi Bali.",
    funfact: "Kota ini menjadi tujuan wisata karena budaya dan pantainya.",
    landmark: "Pantai Sanur"
  },
  {
    id: "balikpapan",
    name: "Balikpapan",
    province: "Kalimantan Timur",
    founded: "1897",
    area: "503.3 km²",
    pop: "0.7 juta",
    nickname: "Kota Minyak",
    desc: "Sentra industri minyak & energi, dekat dengan ibu kota baru (IKN).",
    funfact: "Kota ini dijuluki Paris of Borneo karena tata kotanya yang rapi.",
    landmark: "Pantai Kemala"
  },
  {
    id: "pekanbaru",
    name: "Pekanbaru",
    province: "Riau",
    founded: "1784",
    area: "632.3 km²",
    pop: "0.98 juta",
    nickname: "Kota Bertuah",
    desc: "Pusat perdagangan besar di Sumatra dan kota budaya Melayu modern.",
    funfact: "Kota ini dikenal sebagai pusat budaya Melayu modern di Indonesia.",
    landmark: "Masjid An-Nur"
  },
  {
    id: "semarang",
    name: "Semarang",
    province: "Jawa Tengah",
    founded: "1547",
    area: "373 km²",
    pop: "1.65 juta",
    nickname: "Kota Atlas",
    desc: "Kota besar dengan kawasan sejarah Kota Lama bergaya Eropa.",
    funfact: "Kota ini terkenal dengan kawasan Kota Lama yang kental arsitektur Eropanya.",
    landmark: "Lawang Sewu"
  }
];

const pages = {
  home: document.getElementById('page-home'),
  cities: document.getElementById('page-cities'),
  quiz: document.getElementById('page-quiz'),
  leaderboard: document.getElementById('page-leaderboard')
};
const navButtons = document.querySelectorAll('.nav-btn');

navButtons.forEach(btn=>{
  btn.addEventListener('click', ()=>{
    navButtons.forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    showPage(btn.dataset.page);
  });
});

function showPage(name){
  Object.values(pages).forEach(p=>p.classList.remove('active'));
  pages[name].classList.add('active');
}

const cityListEl = document.getElementById('city-list');
const detailBox = document.getElementById('city-detail');
const closeDetail = document.getElementById('close-detail');
const fields = {
  name: document.getElementById('detail-name'),
  prov: document.getElementById('detail-prov'),
  year: document.getElementById('detail-year'),
  area: document.getElementById('detail-area'),
  pop: document.getElementById('detail-pop'),
  desc: document.getElementById('detail-desc'),
  fact: document.getElementById('detail-fact')
};

cities.forEach((ct, idx)=>{
  const card = document.createElement('div');
  card.className = 'city-card';
  card.innerHTML = `
    <div class="city-title">${ct.name}</div>
    <div class="city-sub">${ct.province}</div>
  `;
  card.addEventListener('click', ()=>{
    showCityDetail(idx);
    showPage('cities');
    window.scrollTo({top:0, behavior:'smooth'});
  });
  cityListEl.appendChild(card);
});

function showCityDetail(i){
  const c = cities[i];
  fields.name.textContent = c.name;
  fields.prov.textContent = c.province;
  fields.year.textContent = c.founded;
  fields.area.textContent = c.area;
  fields.pop.textContent = c.pop;
  fields.desc.textContent = c.desc;
  fields.fact.textContent = c.funfact;
  detailBox.classList.remove('hidden');
}

closeDetail.addEventListener('click', ()=> detailBox.classList.add('hidden'));

const modeBtns = document.querySelectorAll('.mode-btn');
const quizArea = document.getElementById('quiz-area');
const quizModeLabel = document.getElementById('quiz-mode-label');
const quizTimerEl = document.getElementById('quiz-timer');
const quizScoreEl = document.getElementById('quiz-score');
const questionText = document.getElementById('question-text');
const optionsEl = document.getElementById('options');
const quizStartCta = document.getElementById('quiz-start-cta');
const nextQBtn = document.getElementById('next-q');
const endQuizBtn = document.getElementById('end-quiz');

let quiz = {
  mode: null,
  questions: [],
  current: -1,
  score: 0,
  timer: 0,
  interval: null
};

modeBtns.forEach(b=> b.addEventListener('click', ()=> startMode(b.dataset.mode)));

function shuffle(arr){ return arr.sort(()=>Math.random()-0.5); }

function startMode(mode){
  quiz.mode = mode;
  quiz.current = -1;
  quiz.score = 0;
  quiz.timer = 0;
  quiz.questions = buildQuestionsForMode(mode);

  quizModeLabel.textContent = mode === 'funfact'
      ? 'Funfact Quiz'
      : 'Landmark Quiz';

  quizScoreEl.textContent = '0';
  quizTimerEl.textContent = '00:00';

  quizArea.classList.remove('hidden');
  quizStartCta.classList.add('hidden');

  nextQuestion();

  if(quiz.interval) clearInterval(quiz.interval);
  quiz.interval = setInterval(()=>{
    quiz.timer++;
    quizTimerEl.textContent = formatTime(quiz.timer);
  }, 1000);
}

function buildQuestionsForMode(mode){
  const q = [];

  if(mode === 'funfact'){
    cities.forEach(ct=>{
      const answers = shuffle(
        [...cities.filter(x=>x.id!==ct.id).slice(0,3), ct]
      ).slice(0,4);

      q.push({
        type: 'funfact',
        prompt: ct.funfact,
        correct: ct.name,
        options: shuffle(answers.map(a=>a.name))
      });
    });
    return shuffle(q).slice(0,10);
  }

  if(mode === 'landmark'){
    cities.forEach(ct=>{
      const answers = shuffle(
        [...cities.filter(x=>x.id!==ct.id).slice(0,3), ct]
      ).slice(0,4);

      q.push({
        type: 'landmark',
        prompt: `Landmark: "${ct.landmark}" — di kota mana?`,
        correct: ct.name,
        options: shuffle(answers.map(a=>a.name))
      });
    });
    return shuffle(q).slice(0,10);
  }

  return q;
}

function nextQuestion(){
  quiz.current++;
  if(quiz.current >= quiz.questions.length){
    endQuiz();
    return;
  }
  renderQuestion(quiz.questions[quiz.current]);
}

function renderQuestion(qobj){
  optionsEl.innerHTML = '';
  questionText.textContent =
    qobj.type === 'funfact'
      ? `Fun fact: ${qobj.prompt}`
      : qobj.prompt;

  qobj.options.forEach(opt=>{
    const btn = document.createElement('button');
    btn.className = 'opt-btn';
    btn.textContent = opt;
    btn.addEventListener('click', ()=> handleAnswer(opt, qobj));
    optionsEl.appendChild(btn);
  });
}

function handleAnswer(selected, qobj){
  Array.from(optionsEl.children).forEach(b=> b.disabled = true);

  if(selected === qobj.correct){
    quiz.score += 100;
    quizScoreEl.textContent = quiz.score;
    Array.from(optionsEl.children).forEach(b=>{
      if(b.textContent === selected) b.classList.add('correct');
    });
  } else {
    quiz.score = Math.max(0, quiz.score - 25);
    quizScoreEl.textContent = quiz.score;

    Array.from(optionsEl.children).forEach(b=>{
      if(b.textContent === selected) b.classList.add('wrong');
      if(b.textContent === qobj.correct) b.classList.add('correct');
    });
  }

  setTimeout(()=> nextQuestion(), 900);
}

nextQBtn.addEventListener('click', ()=> nextQuestion());
endQuizBtn.addEventListener('click', ()=> endQuiz());

function endQuiz(){
  if(quiz.interval) clearInterval(quiz.interval);

  if(quiz.score > 0){
    const name = prompt('Masukkan nama (untuk leaderboard):', 'Player') || 'Player';
    saveScore({
      name,
      score: quiz.score,
      time: quiz.timer,
      mode: quiz.mode
    });
  }

  alert(`Quiz selesai! Skor: ${quiz.score}`);

  quizArea.classList.add('hidden');
  quizStartCta.classList.remove('hidden');

  quiz.questions = [];
  quiz.current = -1;
  quiz.score = 0;
  quiz.timer = 0;

  renderLeaderboard();
}

function formatTime(s){
  const mm = String(Math.floor(s/60)).padStart(2,'0');
  const ss = String(s%60).padStart(2,'0');
  return `${mm}:${ss}`;
}

function saveScore(entry){
  const key = 'jalindo_leaderboard';
  const list = JSON.parse(localStorage.getItem(key) || '[]');
  list.push({...entry, ts: Date.now()});
  list.sort((a,b)=> b.score - a.score || a.time - b.time);
  localStorage.setItem(key, JSON.stringify(list.slice(0,20)));
}

function renderLeaderboard(){
  const key = 'jalindo_leaderboard';
  const list = JSON.parse(localStorage.getItem(key) || '[]');
  const el = document.getElementById('leaderboard-list');

  if(list.length === 0){
    el.innerHTML = '<li><em>Belum ada skor</em></li>';
    return;
  }

  el.innerHTML = list
    .map(item=>
      `<li><strong>${escapeHtml(item.name)}</strong>: ${item.score} poin / ${item.mode} / ${formatTime(item.time)}</li>`
    )
    .join('');
}

function escapeHtml(s){
  return (s+'').replace(/[&<>"']/g, c=> (
    {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]
  ));
}

document.getElementById('reset-board').addEventListener('click', ()=>{
  if(confirm('Reset leaderboard?')){
    localStorage.removeItem('jalindo_leaderboard');
    renderLeaderboard();
  }
});

renderLeaderboard();
showPage('home');