import { CalendarDays, ChartNoAxesColumn, CircleHelp, Layers, ListChecks, Network, LayoutDashboard } from "lucide-react";
import "./intro.css";

const tools = [
  [ListChecks, "Tarefas", "Revisar biologia"],
  [CalendarDays, "Calendário", "Seg · 14h30"],
  [Layers, "Flashcards", "12 para revisar"],
  [Network, "Mapas mentais", "Sistema solar"],
  [CircleHelp, "Quizzes", "8 de 10"],
  [ChartNoAxesColumn, "Progresso", "76%"],
] as const;

// Execute alongside the server-rendered Hero, before React hydration.
const play = `(() => {
  const stage = document.querySelector('.sf-intro');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const key = 'studyflow:intro';
  const animations = [];
  const controller = new AbortController();
  let timer;
  function finish() {
    clearTimeout(timer);
    controller.abort();
    animations.forEach(a => a.cancel());
    stage.hidden = true;
  }
  try {
    if (motion.matches || location.hash || scrollY || document.hidden ||
        sessionStorage.getItem(key) || !stage.animate) return;
    sessionStorage.setItem(key, '1');
    const small = matchMedia('(max-width: 767px), (max-height: 540px)').matches;
    const speed = small ? .62 : 1;
    const ease = 'cubic-bezier(.22,1,.36,1)';
    const move = 'cubic-bezier(.65,0,.35,1)';
    const one = s => document.querySelector(s);
    const preview = one('[data-preview]');
    const rect = preview.getBoundingClientRect();
    const x = document.documentElement.clientWidth/2 - rect.x - rect.width/2;
    const y = innerHeight/2 - rect.y - rect.height/2;
    function run(target, frames, start, duration, easing = ease, fill = 'both') {
      const el = typeof target === 'string' ? one(target) : target;
      const a = el.animate(frames, {delay:start*speed, duration:duration*speed, easing, fill});
      animations.push(a);
      return a;
    }
    function reveal(el, start, duration, from = 'translateY(16px)', blur = 4) {
      run(el, [{opacity:0, transform:from, filter:'blur('+ (small ? 0 : blur) +'px)'},
        {opacity:1, transform:'none', filter:'blur(0px)'}], start, duration);
    }
    const options = {capture:true, passive:true, signal:controller.signal};
    const initialWidth = innerWidth;
    window.addEventListener('resize', () => {
      if (innerWidth !== initialWidth) finish();
    }, options);
    // Nested carousels can scroll on mount without a visitor interaction.
    window.addEventListener('scroll', () => {
      if (scrollY > 0) finish();
    }, {passive:true, signal:controller.signal});
    for (const event of ['pointerdown','touchstart','wheel','keydown','click','focusin','pagehide','visibilitychange'])
      window.addEventListener(event, finish, options);
    motion.addEventListener('change', finish, options);
    timer = setTimeout(finish, 4500*speed);
    stage.hidden = false;
    run('.sf-light', [{opacity:0,transform:'scale(.8)'},{opacity:1,transform:'scale(1.15)'}],0,400);
    run('.sf-grid',{opacity:[0,.06]},0,400);
    run('.sf-backdrop',{opacity:[1,0]},3200,650,move);
    run('.sf-light',{opacity:[1,0]},4000,500,move,'forwards');
    stage.querySelectorAll('.sf-tile').forEach((tile,i) => {
      reveal(tile.firstElementChild,400+i*100,200,'translateY(24px) scale(.85)',6);
      run(tile,[{transform:'translate(var(--dx),var(--dy)) rotate(var(--r))'},{transform:'none'}],1100,800,move);
      run(tile.firstElementChild,{transform:['scale(1)','scale(.96)','scale(1)']},2150,220,move,'forwards');
    });
    reveal('.sf-frame',1900,400,'scale(.94)',0);
    reveal('.sf-side',2050,300,'translateX(-8px)',0);
    run('.sf-meter',{transform:['scaleX(0)','scaleX(1)']},2250,350);
    run('.sf-bars',{transform:['scaleY(0)','scaleY(1)']},2400,200);
    const lift = small ? 53 : 70;
    run('.sf-board',{transform:['none','translateY('+lift+'px) scale(.86)']},2600,550,move);
    reveal('.sf-brand img',2700,300,'scale(.9)',0);
    reveal('.sf-brand strong',2800,300,'translateY(12px)',0);
    reveal('.sf-brand p',2950,250,'none',0);
    run('.sf-brand',{opacity:[1,0]},3200,380,move);
    run('.sf-board',{opacity:[1,0]},3200,450,move);
    run(preview,[{transform:'translate('+x+'px,'+(y+lift)+'px) scale(.86)',opacity:0},
      {transform:'none',opacity:1}],3200,800,move);
    reveal('main > header',3200,400);
    reveal('[data-copy] h1',3300,400);
    reveal('[data-copy] p',3450,350);
    reveal('[data-copy] a',3600,320);
    reveal('[data-copy] a + a',3700,300);
    reveal('[data-copy] > div:last-child',3700,300);
  } catch { finish(); }
})();`;

export default function Intro() {
  return (
    <>
      <div className="sf-intro" hidden aria-hidden="true">
        <div className="sf-backdrop"><div className="sf-grid" /></div>
        <div className="sf-light" />
        <div className="sf-board">
          <div className="sf-frame">
            <div className="sf-side">
              <LayoutDashboard />
              {tools.map(([Icon, title]) => <Icon key={title} />)}
            </div>
            <b>Visão geral</b>
          </div>
          {tools.map(([Icon, title, detail], i) => (
            <div className="sf-tile" key={title}>
              <div>
                <Icon size={20} strokeWidth={1.8} />
                <b>{title}</b>
                <span>{detail}</span>
                {i === 4 && <i className="sf-meter" />}
                {i === 5 && <i className="sf-bars">
                  {[35,58,43,72,60,92].map(height => <i key={height} style={{height: height+'%'}} />)}
                </i>}
              </div>
            </div>
          ))}
        </div>
        <div className="sf-brand">
          <img src="/favicon.ico" width="48" height="48" alt="" />
          <strong>StudyFlow<span className="text-emerald-400">.</span></strong>
          <p>Menos caos. Mais aprendizado.</p>
        </div>
      </div>
      <script dangerouslySetInnerHTML={{__html: play}} />
    </>
  );
}
