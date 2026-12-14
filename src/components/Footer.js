import React from 'react';
import { useNotification } from '../App';
import { useLocale, pick, localizedHref } from '../i18n';
import { FOOTER_SYS } from '../data/systems-content';
import SocialLinks from './SocialLinks';

const NAV_RU = [
  { href: '/', label: 'Главная' },
  { href: '/works/', label: 'Работы' },
  { href: '/services/', label: 'Услуги' },
  { href: '/prices/', label: 'Цены' },
  { href: '/about/', label: 'О студии' },
  { href: '/faq/', label: 'Вопросы' },
  { href: '/contacts/', label: 'Контакты' },
];
const NAV_EN = [
  { href: '/', label: 'Home' },
  { href: '/works/', label: 'Works' },
  { href: '/ai-systems/', label: 'AI systems' },
];

const Footer = () => {
  const { showPrivacy, showConsent, showBlog } = useNotification();
  const locale = useLocale();
  const en = locale === 'en';
  const blogHref = localizedHref('/blog/', locale);

  return (
    <footer className="footer">
      <div className="shell">
        {/* Крупный водяной знак виден только в тёмном подвале AI-контента:
            на светлых страницах он читался как забытый мусор (см. index.css) */}
        <div className="footer-mega" aria-hidden="true">AIVFX</div>
        <div className="footer-cols">
          <div className="footer-col">
            <h5>{en ? 'Studio' : 'Студия'}</h5>
            <p>{pick(locale, FOOTER_SYS.desc)}</p>
            <p className="footer-est">
              {en ? 'Est. 2024 · AI video' : 'Est. 2024 · AI-видео'}
            </p>
          </div>
          <div className="footer-col">
            <h5>{en ? 'Navigation' : 'Навигация'}</h5>
            <ul>
              {(en ? NAV_EN : NAV_RU).map((item) => (
                <li key={item.href}><a href={localizedHref(item.href, locale)}>{item.label}</a></li>
              ))}
              <li>
                <a href={blogHref} onClick={(e) => { e.preventDefault(); showBlog(); }}>
                  {en ? 'Blog' : 'Блог'}
                </a>
              </li>
            </ul>
          </div>
          <div className="footer-col">
            <h5>{pick(locale, FOOTER_SYS.servicesTitle)}</h5>
            <ul>
              {FOOTER_SYS.services.map((s) => (
                <li key={s.slug}>
                  <a href={localizedHref(`/services/${s.slug}/`, locale)}>{pick(locale, s.label)}</a>
                </li>
              ))}
              <li>
                <a href={localizedHref('/', locale)}>{pick(locale, FOOTER_SYS.videoLink)}</a>
              </li>
              {/* Обучение только в русском подвале: занятия ведутся
                  по-русски, английских версий этих страниц нет. */}
              {!en && FOOTER_SYS.training.map((s) => (
                <li key={s.slug}>
                  <a href={`/services/${s.slug}/`}>{pick(locale, s.label)}</a>
                </li>
              ))}
            </ul>
          </div>
          <div className="footer-col">
            <h5>{en ? 'Contact' : 'Контакты'}</h5>
            <ul>
              <li><a href="mailto:info@aivfx.ru">info@aivfx.ru</a></li>
            </ul>
            <SocialLinks tone="dark" />
          </div>
        </div>
        <div className="footer-bot">
          <span>{en ? '© 2026 AIVFX. All rights reserved' : '© 2026 AIVFX. Все права защищены'}</span>
          <div className="right">
            <button type="button" onClick={showPrivacy}>{en ? 'Privacy Policy' : 'Политика конфиденциальности'}</button>
            <button type="button" onClick={showConsent}>{en ? 'Personal Data Consent' : 'Согласие на обработку ПД'}</button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
