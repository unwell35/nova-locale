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
  translate: () => require("./translate.json"),
  quiz: () => QUIZ,
  animals: () => require("./animals.json"),
  replica: () => REPLICA,
  popCulture: () => require("./pop_culture.json"),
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

const REPLICA = lazy({
  ar: () => require("./replica/ar.json"),
  de: () => require("./replica/de.json"),
  en: () => require("./replica/en.json"),
  es: () => require("./replica/es.json"),
  fr: () => require("./replica/fr.json"),
  it: () => require("./replica/it.json"),
  ko: () => require("./replica/ko.json"),
  ku: () => require("./replica/ku.json"),
  "pt-BR": () => require("./replica/pt-BR.json"),
  ru: () => require("./replica/ru.json"),
  tr: () => require("./replica/tr.json"),
});

module.exports = {
  GAMES,
};
