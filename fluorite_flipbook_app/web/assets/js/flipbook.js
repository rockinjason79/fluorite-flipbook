(function(){
  const pages = Array.from(document.querySelectorAll('.page'));
  const total = pages.length;
  let current = 1;
  const isSingle = () => window.matchMedia('(max-width: 1050px)').matches;
  const counter = document.getElementById('pageCounter');
  const slider = document.getElementById('pageSlider');
  const prevs = [document.getElementById('prevBtn'), document.getElementById('prevEdge')].filter(Boolean);
  const nexts = [document.getElementById('nextBtn'), document.getElementById('nextEdge')].filter(Boolean);
  const first = document.getElementById('firstBtn');
  const last = document.getElementById('lastBtn');
  const zoomOutBtn = document.getElementById('zoomOutBtn');
  const zoomInBtn = document.getElementById('zoomInBtn');
  const zoomCounter = document.getElementById('zoomCounter');
  const ZOOM_MIN = 0.75;
  const ZOOM_MAX = 1.50;
  const ZOOM_STEP = 0.10;
  let zoom = Number(localStorage.getItem('fluoriteFlipbookZoom') || '1');

  function clamp(n){
    n = Math.max(1, Math.min(total, n));
    if(!isSingle() && n % 2 === 0) n -= 1;
    return n;
  }
  function updateSliderConfig(){
    if(!slider) return;
    slider.min = 1;
    slider.max = isSingle() ? total : (total % 2 === 0 ? total - 1 : total);
    slider.step = isSingle() ? 1 : 2;
  }
  function clampZoom(value){
    return Math.max(ZOOM_MIN, Math.min(ZOOM_MAX, value));
  }
  function updateZoom(){
    zoom = clampZoom(zoom);
    zoom = Math.round(zoom * 100) / 100;
    document.documentElement.style.setProperty('--book-zoom', String(zoom));
    if(zoomCounter) zoomCounter.textContent = `${Math.round(zoom * 100)}%`;
    if(zoomOutBtn) zoomOutBtn.disabled = zoom <= ZOOM_MIN + 0.001;
    if(zoomInBtn) zoomInBtn.disabled = zoom >= ZOOM_MAX - 0.001;
    localStorage.setItem('fluoriteFlipbookZoom', String(zoom));
  }
  function zoomIn(){ zoom += ZOOM_STEP; updateZoom(); }
  function zoomOut(){ zoom -= ZOOM_STEP; updateZoom(); }

  function render(){
    updateSliderConfig();
    current = clamp(current);
    pages.forEach(p => { p.classList.remove('visible','left','right'); });
    const left = pages[current-1];
    if(left){ left.classList.add('visible','left'); }
    if(!isSingle()){
      const right = pages[current];
      if(right){ right.classList.add('visible','right'); }
      counter.textContent = `Pages ${current}-${Math.min(current+1,total)} / ${total}`;
    } else {
      counter.textContent = `Page ${current} / ${total}`;
    }
    if(slider) slider.value = current;
    const lastStart = isSingle() ? total : (total % 2 === 0 ? total - 1 : total);
    prevs.forEach(b => b.disabled = current <= 1);
    nexts.forEach(b => b.disabled = current >= lastStart);
    if(first) first.disabled = current <= 1;
    if(last) last.disabled = current >= lastStart;
  }
  function next(){ current += isSingle()? 1 : 2; render(); }
  function prev(){ current -= isSingle()? 1 : 2; render(); }
  prevs.forEach(b => b.addEventListener('click', prev));
  nexts.forEach(b => b.addEventListener('click', next));
  if(first) first.addEventListener('click', () => { current = 1; render(); });
  if(last) last.addEventListener('click', () => { current = isSingle()? total : (total % 2 === 0 ? total-1 : total); render(); });
  if(slider) slider.addEventListener('input', e => { current = Number(e.target.value); render(); });
  if(zoomOutBtn) zoomOutBtn.addEventListener('click', zoomOut);
  if(zoomInBtn) zoomInBtn.addEventListener('click', zoomIn);
  window.addEventListener('keydown', e => {
    if(e.key === 'ArrowRight') next();
    if(e.key === 'ArrowLeft') prev();
    if((e.ctrlKey || e.metaKey) && (e.key === '+' || e.key === '=')){ e.preventDefault(); zoomIn(); }
    if((e.ctrlKey || e.metaKey) && (e.key === '-' || e.key === '_')){ e.preventDefault(); zoomOut(); }
    if((e.ctrlKey || e.metaKey) && e.key === '0'){ e.preventDefault(); zoom = 1; updateZoom(); }
  });
  window.addEventListener('resize', render);

  function setupQuiz(){
    const scoreBtn = document.getElementById('scoreQuiz');
    const resetBtn = document.getElementById('resetQuiz');
    const result = document.getElementById('quizResult');
    const questions = Array.from(document.querySelectorAll('.quiz-question'));
    if(!scoreBtn || !result || questions.length === 0) return;

    scoreBtn.addEventListener('click', () => {
      let score = 0;
      let answered = 0;
      questions.forEach(q => {
        q.classList.remove('correct','incorrect','unanswered');
        const checked = q.querySelector('input[type="radio"]:checked');
        if(!checked){ q.classList.add('unanswered'); return; }
        answered += 1;
        if(checked.value === q.dataset.answer){
          score += 1;
          q.classList.add('correct');
        } else {
          q.classList.add('incorrect');
        }
      });
      const pct = Math.round((score / questions.length) * 100);
      let message = `Score: ${score}/${questions.length} (${pct}%).`;
      if(answered < questions.length){
        message += ` You left ${questions.length - answered} question${questions.length - answered === 1 ? '' : 's'} unanswered.`;
      } else if(score >= 16){
        message += ' Great job — you know the basics of fluorite.';
      } else if(score >= 12){
        message += ' Good start — review the chemistry, shape, and mining pages.';
      } else {
        message += ' Keep studying — use the answer key and try again.';
      }
      result.textContent = message;
    });
    if(resetBtn){
      resetBtn.addEventListener('click', () => {
        document.querySelectorAll('.quiz-question input[type="radio"]').forEach(i => i.checked = false);
        questions.forEach(q => q.classList.remove('correct','incorrect','unanswered'));
        result.textContent = 'Your score will appear here.';
      });
    }
  }

  updateZoom();
  setupQuiz();
  render();
})();
