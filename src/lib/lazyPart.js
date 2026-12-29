import React, { useEffect, useState } from 'react';

// ── Часть страницы, которая грузится отдельным файлом ───────────────────
//
// Замена паре React.lazy + Suspense. С ними готовая (предзарендеренная)
// страница не могла ожить без ошибок #418/#423: при гидратации Suspense ищет
// в HTML свои служебные метки <!--$-->, а наш снимок делает браузер, и меток
// в нём нет. React выбрасывал готовую разметку и рисовал страницу заново.
//
// Здесь меток не нужно: если файл уже скачан (preloadRouteChunks ждёт его до
// гидратации), часть рисуется сразу, на первом же рендере. Если нет - сначала
// заглушка, потом сама часть.
export const lazyPart = (load, fallback = null) => {
  let Loaded = null;
  const preload = () => load().then((m) => { Loaded = m.default; });

  const Part = (props) => {
    const [, setReady] = useState(Loaded !== null);
    useEffect(() => {
      let alive = true;
      // Не скачалось - остаётся заглушка: упавший чат или подвал не должен
      // уронить всю страницу
      (Loaded ? Promise.resolve() : preload())
        .then(() => { if (alive) setReady(true); }, () => {});
      return () => { alive = false; };
    }, []);
    return Loaded ? <Loaded {...props} /> : fallback;
  };
  Part.preload = preload;
  return Part;
};
