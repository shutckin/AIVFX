import React, { useEffect, useState } from 'react';
import ModeToggle from './ModeToggle';
import LangSwitch from './LangSwitch';
import { localizedHref } from '../i18n';

// Шапка страницы - та же, что на главной: логотип прижат к левому краю
// экрана, тумблер направлений сразу за ним, CTA - к правому краю. Раньше
// шапка жила внутри .shell и «висела» посреди экрана, не попадая в углы.
// Разделы страницы для навигации и подсветки активного пункта
const VP_NAV_EN = [
  { id: 'works', label: 'Works' },
  { id: 'capabilities', label: 'What we do' },
  { id: 'process', label: 'Process' },
  { id: 'formats', label: 'Prices' },
  { id: 'contact', label: 'Contact' },
];

// По-русски у каждого пункта есть своя страница, поэтому это ссылки
const VP_NAV_RU = [
  { href: '/works/', label: 'Работы' },
  { href: '/services/', label: 'Услуги' },
  { href: '/prices/', label: 'Цены' },
  { href: '/about/', label: 'О студии' },
  { href: '/faq/', label: 'Вопросы' },
  { href: '/contacts/', label: 'Контакты' },
];

const VpHeader = ({ contactHref, locale }) => {
  const en = locale === 'en';
  const path = typeof window !== 'undefined' ? window.location.pathname : '/';
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('hero');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60);

      // Активным считаем последний раздел, чей верх уже прошёл треть экрана
      const y = window.scrollY + window.innerHeight * 0.3;
      let current = 'hero';
      for (const item of VP_NAV_EN) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= y) current = item.id;
      }
      setActive(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header className={`header vp-header${scrolled ? ' scrolled' : ''}`}>
      <a className="logo" href={localizedHref('/', locale)}>
        <span className="logo-wm">AIVFX</span>
      </a>
      <ModeToggle mode="content" />
      <nav className="nav-loose vp-nav" aria-label={en ? 'Page sections' : 'Разделы страницы'}>
        {!en && VP_NAV_RU.map((item) => (
          <a
            key={item.href}
            className={`nav-link${path === item.href ? ' active' : ''}`}
            href={item.href}
            aria-current={path === item.href ? 'page' : undefined}
          >
            {item.label}
          </a>
        ))}
        {en && VP_NAV_EN.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`nav-link${active === item.id ? ' active' : ''}`}
            onClick={() => go(item.id)}
          >
            {item.label}
          </button>
        ))}
      </nav>
      <div className="header-status">
        <LangSwitch locale={locale} />
        <a className="btn btn-primary vp-header-cta" href={contactHref}>
          {en ? 'Contact' : 'Связаться'}
        </a>
      </div>
    </header>
  );
};

export default VpHeader;
