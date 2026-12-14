import React, { useEffect } from 'react';
import VpHeader from './VpHeader';
import { INFO_PAGES, INFO_FAQ } from '../data/info-pages';
import './video-production.css';
import './info-page.css';

// Простые текстовые страницы студии: о нас, услуги, цены, контакты, вопросы.
// Весь текст виден сразу, без раскрытия: его читают и люди, и поисковики.

const Block = ({ block }) => {
  if (block.type === 'ol') {
    return <ol className="ip-steps">{block.items.map((t) => <li key={t}>{t}</li>)}</ol>;
  }
  if (block.type === 'prices') {
    return (
      <table className="ip-table">
        <thead>
          <tr><th scope="col">Услуга</th><th scope="col">Цена</th><th scope="col">Срок</th></tr>
        </thead>
        <tbody>
          {block.rows.map(([name, price, term]) => (
            <tr key={name}><th scope="row">{name}</th><td className="ip-price">{price}</td><td>{term}</td></tr>
          ))}
        </tbody>
      </table>
    );
  }
  if (block.type === 'links') {
    return (
      <dl className="ip-links">
        {block.rows.map(([label, text, href]) => (
          <div key={label}><dt>{label}</dt><dd><a href={href}>{text}</a></dd></div>
        ))}
      </dl>
    );
  }
  return <p>{block.text}</p>;
};

const Section = ({ section }) => (
  <section className="ip-section">
    {section.title && <h2>{section.title}</h2>}
    <div className="ip-body">
      {section.blocks.map((b, i) => <Block key={i} block={b} />)}
      {section.href && (
        <a className="ip-more" href={section.href} aria-label={`Подробнее: ${section.title}`}>Подробнее</a>
      )}
    </div>
  </section>
);

const FaqList = () => INFO_FAQ.items.map((item) => (
  <section className="ip-section" key={item.q}>
    <h2>{item.q}</h2>
    <div className="ip-body"><p>{item.a}</p></div>
  </section>
));

const InfoPage = ({ slug }) => {
  const isFaq = slug === 'faq';
  const page = isFaq ? INFO_FAQ : INFO_PAGES[slug];

  useEffect(() => {
    document.title = page.title;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', page.description);
    if (!isFaq) return undefined;

    // Разметка строится из тех же вопросов, что видны на странице
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      '@id': 'https://aivfx.ru/faq/#faq',
      mainEntity: INFO_FAQ.items.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    });
    // Предрендер уже мог положить такую же разметку в готовый HTML
    document.querySelectorAll('script[data-info-faq]').forEach((el) => el.remove());
    script.setAttribute('data-info-faq', '1');
    document.head.appendChild(script);
    return () => script.remove();
  }, [page, isFaq]);

  return (
    <div className="vp-page ip-page">
      <VpHeader contactHref="/#contact" locale="ru" />
      <div className="shell">
        <h1 className="ip-title display">{page.h1}</h1>
        {isFaq ? <FaqList /> : page.sections.map((s, i) => <Section key={i} section={s} />)}
        {slug !== 'contacts' && (
          <a className="btn btn-primary ip-cta" href="/#contact">Обсудить ролик</a>
        )}
      </div>
    </div>
  );
};

export default InfoPage;
