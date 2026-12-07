const router = {
  navigate(viewId, params = {}) {
    const container = document.getElementById('app-container');
    document.body.className = 'bg-[#F7F5F0] text-[#18181B] min-h-screen flex flex-col selection:bg-zinc-900 selection:text-white';
    
    if (viewId === 'home') {
      container.innerHTML = this.renderHome();
    } else if (viewId === 'subject') {
      const sub = SUBJECTS_DATA[params.id];
      document.body.className = `${sub.themeClass} min-h-screen flex flex-col selection:bg-zinc-900 selection:text-white`;
      container.innerHTML = this.renderSubjectDetail(sub);
    } else if (viewId === 'quiz') {
      const sub = SUBJECTS_DATA[params.id];
      document.body.className = `${sub.themeClass} min-h-screen flex flex-col selection:bg-zinc-900 selection:text-white`;
      container.innerHTML = this.renderQuiz(sub);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  loadSubject(id) {
    this.navigate('subject', { id });
  },

  renderHome() {
    return `
      <div class="space-y-16 fade-in">
        <!-- Hero Section -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 border-b border-[#DCD6CA]">
          <div class="lg:col-span-8 space-y-6">
            <div class="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-zinc-500">
              <span>KURIKULUM DINIYAH</span>
              <span class="w-8 h-[1px] bg-zinc-400"></span>
              <span>SEMESTER PERTAMA</span>
            </div>
            <h1 class="font-display text-4xl sm:text-6xl font-bold text-zinc-900 leading-[1.08] tracking-tight">
              Pusat Studi Ilmu-Ilmu Keislaman Klasik.
            </h1>
            <p class="text-base sm:text-lg text-zinc-600 max-w-2xl leading-relaxed">
              Pilih disiplin ilmu di bawah untuk mengakses ringkasan bab, pembedah kaidah, dan evaluasi latihan soal terverifikasi dari keempat bidang studi utama.
            </p>
          </div>
          <div class="lg:col-span-4 flex flex-col justify-end">
            <div class="p-6 bg-white border border-[#DCD6CA] space-y-3">
              <span class="text-xs font-extrabold uppercase tracking-widest text-zinc-400">Statistik Modul</span>
              <div class="text-3xl font-display font-bold text-zinc-900">4 Disiplin</div>
              <p class="text-xs text-zinc-500">Mencakup Bahasa Arab, Nahwu, Shorof, dan Aqidah tingkat Kelas X.</p>
            </div>
          </div>
        </div>

        <!-- Subject Grid (4 Subjects with Distinct Visual Identities) -->
        <div class="space-y-6">
          <div class="flex items-center justify-between">
            <h2 class="font-display text-2xl font-bold text-zinc-900">Daftar Mata Pelajaran</h2>
            <span class="text-xs font-bold uppercase tracking-widest text-zinc-400">Semester 1</span>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            ${Object.values(SUBJECTS_DATA).map(sub => `
              <div onclick="router.loadSubject('${sub.id}')" 
                   class="group bg-white border border-[#DCD6CA] p-8 cursor-pointer theme-card-hover flex flex-col justify-between relative overflow-hidden">
                <div class="absolute top-0 left-0 w-1.5 h-full" style="background-color: ${sub.accentColor};"></div>
                
                <div class="space-y-4">
                  <div class="flex items-center justify-between">
                    <span class="text-xs font-extrabold uppercase tracking-wider px-2.5 py-1" style="background-color: ${sub.accentColor}15; color: ${sub.accentColor};">
                      ${sub.subtitle}
                    </span>
                    <span class="text-xs text-zinc-400 font-semibold">5 Bab Utama</span>
                  </div>

                  <h3 class="font-display text-2xl font-bold text-zinc-900 group-hover:opacity-75 transition-opacity">
                    ${sub.name}
                  </h3>
                  
                  <p class="text-sm text-zinc-600 leading-relaxed">
                    ${sub.description}
                  </p>
                </div>

                <div class="pt-6 mt-6 border-t border-zinc-100 flex items-center justify-between">
                  <span class="text-xs font-bold uppercase tracking-widest text-zinc-900">Buka Modul & Kuis</span>
                  <span class="text-lg font-bold transition-transform group-hover:translate-x-1" style="color: ${sub.accentColor};">&rarr;</span>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  },

  renderSubjectDetail(sub) {
    return `
      <div class="space-y-10 fade-in">
        <!-- Subject Header -->
        <div class="p-8 sm:p-12 border border-[#DCD6CA] bg-white relative overflow-hidden" style="border-left: 6px solid ${sub.accentColor};">
          <div class="max-w-3xl space-y-4">
            <div class="flex items-center gap-3">
              <button onclick="router.navigate('home')" class="text-xs font-bold uppercase tracking-wider text-zinc-500 hover:text-zinc-900">&larr; Kembali ke Beranda</button>
              <span class="text-zinc-300">/</span>
              <span class="text-xs font-bold uppercase tracking-wider" style="color: ${sub.accentColor};">${sub.subtitle}</span>
            </div>
            <h1 class="font-display text-4xl sm:text-5xl font-bold text-zinc-900">${sub.name}</h1>
            <p class="text-base text-zinc-600 leading-relaxed">${sub.description}</p>
            
            <div class="pt-4 flex items-center gap-4">
              <button onclick="router.loadQuiz('${sub.id}')" class="px-6 py-3 text-xs font-bold uppercase tracking-wider text-white transition-opacity hover:opacity-90" style="background-color: ${sub.accentColor};">
                Mulai Latihan Soal (${sub.questions.length} Soal)
              </button>
            </div>
          </div>
        </div>

        <!-- Chapters List -->
        <div class="space-y-6">
          <h2 class="font-display text-2xl font-bold text-zinc-900">Daftar Materi & Bab Pembelajaran</h2>
          <div class="grid grid-cols-1 gap-4">
            ${sub.chapters.map((ch, idx) => `
              <div class="bg-white border border-[#DCD6CA] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div class="space-y-1">
                  <span class="text-xs font-extrabold uppercase tracking-widest text-zinc-400">Bab 0${idx + 1}</span>
                  <h3 class="font-display text-xl font-bold text-zinc-900">${ch.title}</h3>
                  <p class="text-sm text-zinc-600">${ch.desc}</p>
                </div>
                <div class="shrink-0">
                  <span class="px-3 py-1.5 text-xs font-semibold bg-zinc-100 text-zinc-700 border border-zinc-200">Tersedia</span>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  },

  loadQuiz(id) {
    this.navigate('quiz', { id });
  },

  renderQuiz(sub) {
    return `
      <div class="max-w-3xl mx-auto space-y-8 fade-in">
        <div class="flex items-center justify-between border-b border-[#DCD6CA] pb-4">
          <div>
            <button onclick="router.loadSubject('${sub.id}')" class="text-xs font-bold uppercase tracking-wider text-zinc-500 hover:text-zinc-900">&larr; Kembali ke ${sub.name}</button>
            <h1 class="font-display text-3xl font-bold text-zinc-900 mt-1">Evaluasi ${sub.name}</h1>
          </div>
          <span class="px-3 py-1 text-xs font-bold uppercase tracking-wider text-white" style="background-color: ${sub.accentColor};">Kuis Interaktif</span>
        </div>

        <div class="space-y-8" id="quiz-questions-container">
          ${sub.questions.map((item, idx) => `
            <div class="bg-white border border-[#DCD6CA] p-6 sm:p-8 space-y-6 quiz-card" data-qid="${item.id}" data-answer="${item.answer}">
              <div class="flex items-center justify-between text-xs font-extrabold tracking-wider text-zinc-400 uppercase">
                <span>Soal Nomor 0${idx + 1}</span>
                <span>Pilihan Ganda</span>
              </div>

              <div class="bg-[#F7F5F0] border border-[#DCD6CA] p-6 text-center">
                <p class="arabic text-2xl sm:text-3xl font-bold text-zinc-900">${item.q}</p>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                ${Object.entries(item.options).map(([key, val]) => `
                  <button onclick="quizEngine.selectOption(${item.id}, '${key}', '${item.answer}', this)" 
                          class="option-btn-${item.id} text-right p-4 border border-[#DCD6CA] bg-white hover:border-zinc-900 transition-all flex items-center justify-between group">
                    <span class="arabic text-lg font-semibold text-zinc-900">${val}</span>
                    <span class="w-7 h-7 rounded-full bg-zinc-100 text-zinc-700 text-xs font-bold flex items-center justify-center shrink-0 uppercase">${key}</span>
                  </button>
                `).join('')}
              </div>

              <div id="explanation-${item.id}" class="hidden p-4 border text-xs sm:text-sm leading-relaxed"></div>
            </div>
          `).join('')}
        </div>

        <div class="pt-4 flex justify-between items-center">
          <button onclick="router.loadSubject('${sub.id}')" class="px-6 py-3 border border-zinc-900 text-xs font-bold uppercase tracking-wider hover:bg-zinc-900 hover:text-white transition-colors">Selesai / Keluar</button>
        </div>
      </div>
    `;
  }
};

const quizEngine = {
  selectOption(qid, chosen, correct, btnElement) {
    const card = document.querySelector(`[data-qid="${qid}"]`);
    const buttons = card.querySelectorAll(`[class*="option-btn-${qid}"]`);
    
    buttons.forEach(b => {
      b.disabled = true;
      b.classList.add('opacity-70');
    });

    const expDiv = document.getElementById(`explanation-${qid}`);
    const isCorrect = chosen === correct;

    if (isCorrect) {
      btnElement.classList.add('border-emerald-600', 'bg-emerald-50');
    } else {
      btnElement.classList.add('border-rose-600', 'bg-rose-50');
      // Highlight correct one
      buttons.forEach(b => {
        if (b.querySelector('span:last-child').textContent.toLowerCase() === correct) {
          b.classList.add('border-emerald-600', 'bg-emerald-50');
        }
      });
    }

    // Find question explanation from data
    let foundExp = '';
    for (let sub of Object.values(SUBJECTS_DATA)) {
      const qObj = sub.questions.find(q => q.id === qid);
      if (qObj) {
        foundExp = qObj.explanation;
        break;
      }
    }

    expDiv.className = `p-4 border text-xs sm:text-sm leading-relaxed ${isCorrect ? 'bg-emerald-50 border-emerald-200 text-emerald-900' : 'bg-amber-50 border-amber-200 text-amber-900'}`;
    expDiv.innerHTML = `<strong>${isCorrect ? 'Jawaban Tepat.' : 'Kurang Tepat.'}</strong> ${foundExp}`;
    expDiv.classList.remove('hidden');
  }
};

document.addEventListener('DOMContentLoaded', () => {
  router.navigate('home');
});
