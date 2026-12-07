let currentSubjectKey = 'aqidah';
let currentView = 'home';
let activeQuizQuestions = [];
let currentSlideIndex = 0;
let userAnswers = {};
let scoreRecord = { correct: 0, wrong: 0 };
let currentMateriBab = 'bab1';

const app = {
  init() {
    this.renderHome();
    this.updateTheme();
  },

  changeSubject(key) {
    currentSubjectKey = key;
    this.updateTheme();
    if (currentView === 'home') this.renderHome();
    else if (currentView === 'materi') this.renderMateri();
    else if (currentView === 'quiz') this.switchView('home');
  },

  switchView(view) {
    currentView = view;
    document.getElementById('view-home').classList.add('hidden');
    document.getElementById('view-materi').classList.add('hidden');
    document.getElementById('view-quiz').classList.add('hidden');
    document.getElementById('view-result').classList.add('hidden');

    if (view === 'home') {
      document.getElementById('view-home').classList.remove('hidden');
      this.renderHome();
    } else if (view === 'materi') {
      document.getElementById('view-materi').classList.remove('hidden');
      this.renderMateri();
    } else if (view === 'quiz') {
      document.getElementById('view-quiz').classList.remove('hidden');
    } else if (view === 'result') {
      document.getElementById('view-result').classList.remove('hidden');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  updateTheme() {
    const sub = SUBJECTS[currentSubjectKey];
    const th = sub.colorTheme;

    // Header updates
    document.getElementById('nav-title').textContent = sub.shortName;
    document.getElementById('subject-logo').textContent = th.logoChar;
    document.getElementById('subject-logo').className = `w-11 h-11 rounded-2xl flex items-center justify-center text-white font-arabic text-2xl font-bold shadow-sm transition-colors duration-300 ${th.primaryBg}`;

    // Hero banner updates
    document.getElementById('hero-banner').className = `relative overflow-hidden rounded-3xl text-white p-6 sm:p-10 shadow-xl transition-colors duration-500 bg-gradient-to-br ${th.heroBg}`;
    document.getElementById('hero-watermark').textContent = sub.watermark;
    document.getElementById('hero-title').textContent = `Latihan Interaktif ${sub.name} Kelas 10`;
    document.getElementById('hero-btn-all').className = `px-6 py-3.5 rounded-2xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold text-sm sm:text-base shadow-lg transition-all`;

    // Tabs active state
    ['aqidah', 'nahwu', 'shorof', 'arabic'].forEach(k => {
      const el = document.getElementById(`tab-${k}`);
      const mel = document.getElementById(`m-tab-${k}`);
      if (el) el.className = `px-3 py-1.5 text-xs font-bold rounded-lg transition-all ${k === currentSubjectKey ? th.tabActive : 'text-slate-600 hover:text-slate-900'}`;
      if (mel) mel.className = `px-3 py-1 text-xs font-bold rounded-md shrink-0 ${k === currentSubjectKey ? th.tabActive : 'bg-slate-200 text-slate-700'}`;
    });
  },

  renderHome() {
    const sub = SUBJECTS[currentSubjectKey];
    const grid = document.getElementById('chapters-grid');
    grid.innerHTML = '';

    sub.chapters.forEach((ch, idx) => {
      grid.innerHTML += `
        <div class="bg-white rounded-3xl border border-slate-200 p-6 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between gap-4">
          <div class="space-y-3">
            <div class="flex items-center justify-between">
              <span class="px-3 py-1 rounded-lg bg-slate-100 text-slate-800 text-xs font-bold uppercase tracking-wider">${ch.id.toUpperCase()}</span>
              <span class="text-xs font-bold text-slate-500">15 Soal</span>
            </div>
            <h4 class="arabic-text text-xl font-bold text-slate-900">${ch.arabicTitle}</h4>
            <h5 class="text-sm font-extrabold text-slate-800 leading-snug">${ch.title}</h5>
            <p class="text-xs text-slate-600 leading-relaxed">${ch.desc}</p>
          </div>
          <div class="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
            <button onclick="quizEngine.start('${ch.id}')" class="flex-1 py-2.5 rounded-xl text-xs font-bold ${sub.colorTheme.btnColor} transition-all text-center">Mulai Kuis</button>
            <button onclick="app.openMateri('${ch.id}')" class="px-4 py-2.5 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 transition-all">Materi</button>
          </div>
        </div>
      `;
    });
  },

  openMateri(babId) {
    currentMateriBab = babId;
    this.switchView('materi');
  },

  renderMateri() {
    const sub = SUBJECTS[currentSubjectKey];
    const tabsContainer = document.getElementById('materi-tabs');
    const contentBox = document.getElementById('materi-content-box');

    tabsContainer.innerHTML = '';
    sub.chapters.forEach((ch, idx) => {
      const isActive = ch.id === currentMateriBab;
      tabsContainer.innerHTML += `
        <button onclick="app.setMateriTab('${ch.id}')" class="px-4 py-2.5 rounded-xl text-xs font-bold transition-all shrink-0 ${isActive ? sub.colorTheme.tabActive : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}">
          Bab ${idx + 1}: ${ch.title.substring(0, 15)}...
        </button>
      `;
    });

    const ch = sub.chapters.find(c => c.id === currentMateriBab) || sub.chapters[0];
    
    let tableHtml = '';
    if (ch.table) {
      tableHtml = `
        <div class="space-y-3 pt-4">
          <h4 class="text-sm font-extrabold text-slate-900">Tabel Rincian & Dalil / Contoh</h4>
          <div class="overflow-x-auto border border-slate-200 rounded-2xl">
            <table class="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr class="bg-slate-900 text-white">
                  ${ch.table.headers.map(h => `<th class="p-3.5 font-bold">${h}</th>`).join('')}
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-200">
                ${ch.table.rows.map(row => `
                  <tr class="hover:bg-slate-50">
                    ${row.map((cell, i) => `<td class="p-3.5 ${i === 1 ? 'arabic-text text-base font-bold text-slate-900' : 'text-slate-700 font-medium'}">${cell}</td>`).join('')}
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
    }

    contentBox.innerHTML = `
      <div class="space-y-4">
        <span class="px-3 py-1 rounded-md bg-amber-100 text-amber-900 text-xs font-bold">Bab Aktif</span>
        <h3 class="arabic-text text-3xl font-bold text-slate-900">${ch.arabicTitle}</h3>
        <h4 class="text-xl font-extrabold text-slate-800">${ch.title}</h4>
        
        <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
          <h5 class="text-xs font-extrabold uppercase tracking-wider text-slate-400">Pengertian & Konsep Dasar</h5>
          <p class="text-sm text-slate-700 leading-relaxed">${ch.summary}</p>
        </div>

        <div class="space-y-2 pt-2">
          <h5 class="text-xs font-extrabold uppercase tracking-wider text-slate-400">Poin Penting</h5>
          <ul class="space-y-2 text-sm text-slate-700">
            ${ch.points.map(p => `<li class="flex items-start gap-2">✓ ${p}</li>`).join('')}
          </ul>
        </div>

        ${tableHtml}

        <div class="pt-6 border-t border-slate-100 flex items-center justify-between">
          <span class="text-xs text-slate-500 font-medium">Sudah menguasai materi ini? Uji pemahamanmu sekarang.</span>
          <button onclick="quizEngine.start('${ch.id}')" class="px-5 py-3 rounded-xl text-xs font-bold ${sub.colorTheme.btnColor} transition-all">Latihan Soal ${ch.id.toUpperCase()} →</button>
        </div>
      </div>
    `;
  },

  setMateriTab(babId) {
    currentMateriBab = babId;
    this.renderMateri();
  }
};

const quizEngine = {
  start(targetBab) {
    const sub = SUBJECTS[currentSubjectKey];
    let qList = [...sub.questions];
    if (targetBab !== 'all') {
      qList = qList.filter(q => q.bab === targetBab);
    }

    if (document.getElementById('opt-shuffle').checked) {
      qList.sort(() => Math.random() - 0.5);
    }

    activeQuizQuestions = qList;
    currentSlideIndex = 0;
    userAnswers = {};
    
    app.switchView('quiz');
    this.renderSlide();
  },

  renderSlide() {
    const q = activeQuizQuestions[currentSlideIndex];
    const total = activeQuizQuestions.length;
    
    document.getElementById('quiz-counter').textContent = `${currentSlideIndex + 1} / ${total}`;
    document.getElementById('quiz-progress-bar').style.width = `${((currentSlideIndex + 1) / total) * 100}%`;
    document.getElementById('quiz-title').textContent = SUBJECTS[currentSubjectKey].name;
    document.getElementById('quiz-badge').textContent = `Soal ${currentSlideIndex + 1} dari ${total}`;

    // Pills
    const pills = document.getElementById('quiz-pills');
    pills.innerHTML = '';
    activeQuizQuestions.forEach((item, idx) => {
      let statusClass = 'bg-slate-100 text-slate-600';
      if (userAnswers[item.id]) {
        statusClass = userAnswers[item.id].isCorrect ? 'bg-emerald-700 text-white' : 'bg-rose-600 text-white';
      }
      if (idx === currentSlideIndex) statusClass += ' ring-2 ring-slate-900';
      pills.innerHTML += `<button onclick="quizEngine.goToSlide(${idx})" class="w-8 h-8 rounded-lg text-xs font-bold ${statusClass}">${idx + 1}</button>`;
    });

    const card = document.getElementById('quiz-card');
    const answered = userAnswers[q.id];

    card.innerHTML = `
      <div class="space-y-6">
        <div class="flex items-center justify-between text-xs font-extrabold tracking-wider text-slate-400 uppercase">
          <span>Pertanyaan Evaluasi</span>
          <span>Pilihan Ganda</span>
        </div>
        <div class="bg-slate-50 border border-slate-200 p-6 rounded-2xl text-center">
          <p class="arabic-text text-2xl sm:text-3xl font-bold text-slate-900">${q.q}</p>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          ${Object.entries(q.options).map(([key, val]) => {
            let btnStyle = "bg-white border-slate-200 text-slate-900 hover:border-slate-400";
            if (answered) {
              if (key === q.answer) btnStyle = "bg-emerald-50 border-emerald-500 text-emerald-950 font-bold";
              else if (key === answered.choice) btnStyle = "bg-rose-50 border-rose-500 text-rose-950 font-bold";
              else btnStyle = "opacity-50 bg-slate-50 border-slate-200 text-slate-400";
            }
            return `
              <button onclick="quizEngine.answer('${key}')" ${answered ? 'disabled' : ''} class="p-4 rounded-2xl border ${btnStyle} text-right transition-all flex items-center justify-between">
                <span class="arabic-text text-lg font-semibold">${val}</span>
                <span class="w-7 h-7 rounded-full bg-slate-100 text-slate-700 text-xs font-bold flex items-center justify-center shrink-0 uppercase">${key}</span>
              </button>
            `;
          }).join('')}
        </div>
        ${answered ? `
          <div class="p-4 rounded-2xl border text-xs sm:text-sm leading-relaxed ${answered.isCorrect ? 'bg-emerald-50 border-emerald-200 text-emerald-900' : 'bg-amber-50 border-amber-200 text-amber-900'}">
            <strong>${answered.isCorrect ? 'Jawaban Tepat.' : 'Kurang Tepat.'}</strong> ${q.explanation}
          </div>
        ` : ''}
      </div>
    `;

    document.getElementById('btn-prev').disabled = currentSlideIndex === 0;
    const nextLbl = document.getElementById('btn-next-label');
    nextLbl.textContent = currentSlideIndex === total - 1 ? 'Selesai & Lihat Hasil' : 'Selanjutnya';
  },

  answer(choice) {
    const q = activeQuizQuestions[currentSlideIndex];
    const isCorrect = choice === q.answer;
    userAnswers[q.id] = { choice, isCorrect };

    if (document.getElementById('opt-instant').checked) {
      this.renderSlide();
    } else {
      this.nextSlide();
    }
  },

  nextSlide() {
    if (currentSlideIndex < activeQuizQuestions.length - 1) {
      currentSlideIndex++;
      this.renderSlide();
    } else {
      this.showResult();
    }
  },

  prevSlide() {
    if (currentSlideIndex > 0) {
      currentSlideIndex--;
      this.renderSlide();
    }
  },

  goToSlide(idx) {
    currentSlideIndex = idx;
    this.renderSlide();
  },

  showResult() {
    app.switchView('result');
    let correct = 0;
    let wrong = 0;
    const wrongList = [];

    activeQuizQuestions.forEach(q => {
      const ans = userAnswers[q.id];
      if (ans && ans.isCorrect) correct++;
      else {
        wrong++;
        wrongList.push({ q, ans });
      }
    });

    const total = activeQuizQuestions.length;
    const pct = Math.round((correct / total) * 100);

    document.getElementById('score-percent').textContent = `${pct}%`;
    document.getElementById('score-correct').textContent = correct;
    document.getElementById('score-wrong').textContent = wrong;
    document.getElementById('score-total').textContent = total;

    const headerCard = document.getElementById('result-header-card');
    headerCard.className = `text-white rounded-3xl p-6 sm:p-8 shadow-xl bg-gradient-to-br ${SUBJECTS[currentSubjectKey].colorTheme.heroBg}`;

    const listEl = document.getElementById('wrong-summary-list');
    listEl.innerHTML = `<h3 class="text-lg font-extrabold text-slate-900 pt-4">Rangkuman Soal yang Masih Keliru (${wrong})</h3>`;

    if (wrong === 0) {
      listEl.innerHTML += `<div class="p-6 bg-emerald-50 border border-emerald-200 rounded-2xl text-emerald-900 font-bold text-center">Luar Biasa! Seluruh jawabanmu benar tanpa kesalahan.</div>`;
      return;
    }

    wrongList.forEach((item, idx) => {
      listEl.innerHTML += `
        <div class="bg-white rounded-2xl border border-slate-200 p-6 space-y-3 shadow-2xs">
          <div class="flex items-center justify-between text-xs font-bold text-rose-600 uppercase">
            <span>Kesalahan No. ${idx + 1}</span>
            <span>Kunci: (${item.q.answer.toUpperCase()})</span>
          </div>
          <p class="arabic-text text-xl font-bold text-slate-900">${item.q.q}</p>
          <div class="text-xs sm:text-sm text-slate-700 bg-amber-50 border border-amber-200 p-3 rounded-xl">
            <strong>Penjelasan:</strong> ${item.q.explanation}
          </div>
        </div>
      `;
    });
  },

  confirmExit() {
    if (confirm("Keluar dari kuis? Progres latihan saat ini akan diulang.")) {
      app.switchView('home');
    }
  },

  restart() {
    this.start('all');
  },

  retryWrong() {
    // Implementasi ulang soal salah
    app.switchView('home');
  }
};

document.addEventListener('DOMContentLoaded', () => {
  app.init();
});
