// ─────────────────────────────────────────────────────────────────────────
// Английская версия блога AIVFX - собирается из 4 переведённых частей.
// Порядок статей идентичен русскому BLOG_POSTS (важно для featured-карточки).
// Структура каждого объекта совпадает с blog-posts.js (slug, cover, даты -
// общие; переведены title/description/keywords/excerpt/category/content).
// ─────────────────────────────────────────────────────────────────────────
import PART_1 from './_en_part1';
import PART_2 from './_en_part2';
import PART_3 from './_en_part3';
import PART_4 from './_en_part4';
import PART_5 from './_en_part5';
import PART_6 from './_en_part6';
import PART_7 from './_en_part7';
import PART_17 from './_en_part17';
import PART_16 from './_en_part16';
import PART_15 from './_en_part15';
import PART_14 from './_en_part14';
import PART_13 from './_en_part13';
import PART_12 from './_en_part12';
import PART_11 from './_en_part11';
import PART_10 from './_en_part10';
import PART_9 from './_en_part9';
import PART_8 from './_en_part8';

export const BLOG_POSTS_EN = [...PART_17, ...PART_16, ...PART_15, ...PART_14, ...PART_13, ...PART_12, ...PART_11, ...PART_10, ...PART_9, ...PART_8, ...PART_7, ...PART_6, ...PART_5, ...PART_1, ...PART_2, ...PART_3, ...PART_4];

// Хелпер: найти английскую статью по slug
export const getPostBySlugEn = (slug) =>
  BLOG_POSTS_EN.find((p) => p.slug === slug) || null;
