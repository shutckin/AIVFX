/**
 * Партнёрские ссылки. Единственное место, где они лежат.
 *
 * Зачем отдельный файл: ссылка с партнёрской меткой рано или поздно
 * меняется, и менять её в двадцати статьях руками - гарантированная
 * потеря денег на забытом абзаце. В статьях пишем `partner:syntx`
 * вместо адреса, а реальный адрес подставляется отсюда.
 *
 * Правила по таким ссылкам:
 * - в разметке они уходят с rel="sponsored nofollow", чтобы поисковик
 *   видел, что это реклама, а не рекомендация редакции;
 * - партнёрский блок ставим только там, где человек и так ищет способ
 *   оплаты. В обзорных статьях его не место: обзор превращается в
 *   рекламу, и Яндекс за это понижает страницу.
 */

import { reachGoal } from '../lib/metrika';

export const PARTNERS = {
  /* direct: переход идёт прямо на партнёра, без /go/ на нашем сервере: для
     этого сервиса в nginx ничего не заведено. Клики видны в Метрике
     (цель partner_higgsfield) и в кабинете партнёрки. Ставим только на
     английских страницах, рядом со ссылкой обязательна пометка о
     вознаграждении (условие программы). Засчитывается только главная. */
  higgsfield: {
    name: 'Higgsfield',
    url: 'https://higgsfield.ai?fpr=artem-85576c',
    direct: true,
  },
  /* Magnific и Synthesia: те же правила, что у Higgsfield. У Magnific по
     договору сайт должен быть объявлен в кабинете до продвижения, и ставим
     только вне статей про оплату из России. */
  magnific: {
    name: 'Magnific',
    url: 'https://referral.magnific.com/mzZK7Q1',
    direct: true,
  },
  synthesia: {
    name: 'Synthesia',
    url: 'https://www.synthesia.io/?via=artem',
    direct: true,
  },
  /* GGSel и Plati: маркетплейсы-посредники, ставим в русских статьях вместо
     обычных ссылок. GGSel ведёт на главную: другой страницы у потока нет.
     У Plati метка партнёра добавляется к любой странице, поэтому в статье
     можно писать partner:plati/search/suno. */
  ggsel: {
    name: 'GGSel',
    url: 'https://gglead.org/ggsel3/?flow=22860',
    direct: true,
  },
  plati: {
    name: 'Plati.market',
    url: 'https://plati.market/?ai=1487209',
    direct: true,
    deep: (path) => `https://plati.market/${path}?ai=1487209`,
  },
  syntx: {
    name: 'SYNTX',
    url: 'https://t.me/syntxaibot?start=aff_572494981',
    ru: {
      /* строка в тексте: row + имя + rowTail; short + имя в боковой колонке */
      row: 'Мы платим за модели рублями через ',
      rowTail: ': подписка одна, карта российская',
      short: 'Оплата рублями: ',
      action: 'Открыть',
    },
    /* Английские страницы читают в основном из России: по данным Search
       Console за 3 месяца 19 из 32 кликов и 1 138 показов дала Россия,
       США и остальные страны почти без кликов. Поэтому и на английских
       страницах продаём то же, что на русских: оплата рублями и картой
       российского банка, плюс «одна подписка вместо пяти». */
    en: {
      row: 'You can pay for the models in roubles with a Russian card through ',
      rowTail: ': one subscription instead of five separate ones',
      short: 'Pay in roubles: ',
      action: 'Open',
    },
  },
};

/**
 * Метка страницы для журнала кликов: 'runway-v-rossii', 'en.claude-v-2026'.
 * Считается в браузере; при пререндере Puppeteer открывает ту же страницу,
 * поэтому адрес в готовом HTML и после загрузки совпадает.
 */
const pageTag = () => {
  if (typeof window === 'undefined') return '';
  const path = window.location.pathname.replace(/^\/+|\/+$/g, '');
  return path.replace(/^en\/blog\//, 'en.').replace(/^blog\//, '').replace(/\//g, '.') || 'home';
};

/**
 * Адрес партнёрской ссылки на сайте. Ведёт не сразу к партнёру, а через
 * наш сервер: /go/<id>?from=<страница>.<место>. Сервер (nginx, location
 * /go/syntx) записывает клик в /var/log/aivfx-partner/clicks.log и
 * перекидывает на партнёрскую ссылку. Так клик виден, даже если
 * Метрику режет блокировщик.
 *
 * ВАЖНО: адрес назначения зашит и в конфиге nginx. Сменилась ссылка в
 * PARTNERS - поменять её и там, иначе переход уйдёт на старую.
 * place: facts, row, side, text. Неизвестный id - пустая строка.
 */
export const partnerUrl = (id, place = 'link', path = '') => {
  const p = PARTNERS[id];
  if (!p) return '';
  if (path && p.deep) return p.deep(path);
  if (p.direct) return p.url;
  return `/go/${id}?from=${encodeURIComponent(`${pageTag()}.${place}`)}`;
};

/** Тексты партнёрского блока под язык страницы. */
export const partnerText = (id, locale) => {
  const p = PARTNERS[id];
  if (!p) return null;
  return { name: p.name, url: p.url, ...(locale === 'en' ? p.en : p.ru) };
};

/**
 * Отметить клик по партнёрской ссылке как цель в Метрике (partner_<id>).
 *
 * Нужно, чтобы понимать, доходит ли поисковый трафик до кнопки: в кабинете
 * партнёрки видно только оплаты, а не переходы. Второй, независимый от
 * блокировщиков учёт - журнал сервера на /go/<id>, см. partnerUrl.
 */
export const trackPartnerClick = (id) => reachGoal(`partner_${id}`);
