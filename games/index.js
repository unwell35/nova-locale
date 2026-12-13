// @ts-check

/**
 * @template {Record<string, () => any>} T
 * @param {T} loaders
 * @returns {{ [K in keyof T]: ReturnType<T[K]> }}
 */
function lazy(loaders) {
  /** @type {any} */
  const result = {};
  for (const [key, load] of Object.entries(loaders)) {
    Object.defineProperty(result, key, { enumerable: true, get: load });
  }
  return result;
}

const GAMES = lazy({
  countries: () => require("./countries.json"),
  emojis: () => require("./emojis.json"),
  words: () => WORDS,
  translate: () => TRANSLATE,
  quiz: () => QUIZ,
});

const WORDS = lazy({
  ar: () => require("./words/ar.json"),
  de: () => require("./words/de.json"),
  en: () => require("./words/en.json"),
  es: () => require("./words/es.json"),
  fr: () => require("./words/fr.json"),
  it: () => require("./words/it.json"),
  ko: () => require("./words/ko.json"),
  ku: () => require("./words/ku.json"),
  "pt-BR": () => require("./words/pt-BR.json"),
  ru: () => require("./words/ru.json"),
  tr: () => require("./words/tr.json"),
});

const TRANSLATE = lazy({
  ar: () => require("./translate/ar.json"),
  de: () => require("./translate/de.json"),
  en: () => require("./translate/en.json"),
  es: () => require("./translate/es.json"),
  fr: () => require("./translate/fr.json"),
  it: () => require("./translate/it.json"),
  ko: () => require("./translate/ko.json"),
  ku: () => require("./translate/ku.json"),
  "pt-BR": () => require("./translate/pt-BR.json"),
  ru: () => require("./translate/ru.json"),
  tr: () => require("./translate/tr.json"),
});

const QUIZ = lazy({
  ar: () => require("./quiz/ar.json"),
  de: () => require("./quiz/de.json"),
  en: () => require("./quiz/en.json"),
  es: () => require("./quiz/es.json"),
  fr: () => require("./quiz/fr.json"),
  it: () => require("./quiz/it.json"),
  ko: () => require("./quiz/ko.json"),
  ku: () => require("./quiz/ku.json"),
  "pt-BR": () => require("./quiz/pt-BR.json"),
  ru: () => require("./quiz/ru.json"),
  tr: () => require("./quiz/tr.json"),
});

module.exports = {
  GAMES,
};
