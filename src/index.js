import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import './index.css';
import App, { preloadRouteChunks } from './App';

const rootElement = document.getElementById('root');

const tree = (
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// В прод-сборке страницы отдаются предзарендеренными: разметка уже в HTML,
// поэтому гидратируем, а не пересоздаём дерево. Но сначала дожидаемся файлов
// маршрута: иначе на первом рендере вместо секций встанут заглушки, разметка
// не сойдётся с готовой, и React перерисует страницу с нуля (#418/#423).
// Пользователь ничего не ждёт: страница уже нарисована браузером.
if (rootElement.hasChildNodes()) {
  preloadRouteChunks().then(() => {
    hydrateRoot(rootElement, tree);
  });
} else {
  // Dev-режим: в index.html пустой div, гидратировать нечего
  createRoot(rootElement).render(tree);
}
