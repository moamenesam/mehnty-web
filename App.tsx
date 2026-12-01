import React, { useCallback, useEffect, useRef, useState } from 'react';
import { SCREENS, STAGES } from './data';

const W = 1440;
const BY: Record<string, (typeof SCREENS)[number]> = Object.fromEntries(SCREENS.map((s) => [s.id, s]));
const T = {
  en: { back: 'Back', all: 'All pages', close: 'Close', title: 'Mehnty Web, design walkthrough' },
  ar: { back: 'رجوع', all: 'كل الصفحات', close: 'إغلاق', title: 'مهنتي ويب، عرض التصميم' },
};

function initialLang(): 'en' | 'ar' {
  try {
    const s = window.localStorage.getItem('mehnty-web-lang');
    if (s === 'ar' || s === 'en') return s;
  } catch { /* blocked */ }
  return 'en';
}

export function App() {
  const [lang, setLang] = useState<'en' | 'ar'>(initialLang);
  const [id, setId] = useState('W01');
  const [stack, setStack] = useState<string[]>([]);
  const [open, setOpen] = useState(false);
  const [scale, setScale] = useState(1);
  const viewRef = useRef<HTMLDivElement>(null);
  const [h, setH] = useState(900);
  const innerRef = useRef<HTMLDivElement>(null);
  const rtl = lang === 'ar';
  const t = T[lang];
  const s = BY[id] || SCREENS[0];

  const go = useCallback((to: string) => {
    if (!BY[to] || to === id) return;
    setStack((x) => [...x, id]);
    setId(to);
    if (viewRef.current) viewRef.current.scrollTop = 0;
  }, [id]);
  const back = () => {
    setStack((x) => {
      if (!x.length) return x;
      setId(x[x.length - 1]);
      return x.slice(0, -1);
    });
  };
  const pick = (l: 'en' | 'ar') => {
    setLang(l);
    try { window.localStorage.setItem('mehnty-web-lang', l); } catch { /* blocked */ }
  };

  useEffect(() => {
    const el = viewRef.current;
    if (!el) return;
    const m = () => setScale(Math.min(1, el.clientWidth / W));
    m();
    const ro = new ResizeObserver(m);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  useEffect(() => {
    const el = innerRef.current;
    if (!el) return;
    setH(el.scrollHeight);
  }, [id, lang, scale]);

  const onClick = (e: React.MouseEvent) => {
    const a = (e.target as HTMLElement).closest('[data-go]') as HTMLElement | null;
    if (a) go(a.getAttribute('data-go') || '');
  };

  return <div className="shell" dir={rtl ? 'rtl' : 'ltr'}>
    <div className="top">
      <button className="chip" onClick={back} disabled={!stack.length}>‹ {t.back}</button>
      <button className="chip p" onClick={() => setOpen(true)}>{t.all}</button>
      <span className="ttl">{t.title} · {rtl ? s.titleAr : s.titleEn}</span>
      <div className="seg">
        <button className={!rtl ? 'on' : ''} onClick={() => pick('en')}>EN</button>
        <button className={rtl ? 'on' : ''} onClick={() => pick('ar')}>ع</button>
      </div>
    </div>
    <div className="view" ref={viewRef}>
      <div style={{ width: W * scale, height: h * scale, overflow: 'hidden' }}>
        <div className="sc" ref={innerRef} style={{ width: W, transform: `scale(${scale})` }} onClick={onClick}>
          <style>{rtl ? s.cssAr : s.cssEn}</style>
          <div dangerouslySetInnerHTML={{ __html: rtl ? s.ar : s.en }} />
        </div>
      </div>
    </div>
    {open && <div className="sheet" onClick={() => setOpen(false)}>
      <div className="sbd" onClick={(e) => e.stopPropagation()}>
        <button className="chip" onClick={() => setOpen(false)}>{t.close}</button>
        {STAGES.map((g: any) => <section key={g.key}>
          <h3>{rtl ? g.ar : g.label}</h3>
          <ul>{SCREENS.filter((x) => x.stage === g.key).map((x) => <li key={x.id}>
            <button className={x.id === id ? 'on' : ''} onClick={() => { go(x.id); setOpen(false); }}>
              <span className="n">{x.id}</span><span>{rtl ? x.titleAr : x.titleEn}</span></button></li>)}</ul>
        </section>)}
      </div>
    </div>}
  </div>;
}
