export type GameLanguage =
  | "ar"
  | "de"
  | "en"
  | "es"
  | "fr"
  | "it"
  | "ko"
  | "ku"
  | "pt-BR"
  | "ru"
  | "tr";

export type GameNames = Record<GameLanguage, string[]>;

export interface GameCountry {
  code: string;
  name: GameNames;
  capital?: GameNames;
}

export interface GameAnimal {
  /** File name from emojis.json. */
  emoji: string;
  /** name[lang][0] is the name shown as the answer. */
  name: GameNames;
}

export type GameWordCategory =
  | "food"
  | "animals"
  | "jobs"
  | "home"
  | "places"
  | "clothes"
  | "transport"
  | "nature"
  | "sports";

export interface GameTranslateWord {
  /** Stable id (the English word). Never rename or reuse an id. */
  id: string;
  /** Spy game category. Only concrete nouns have one; "home" = household objects, "nature" = landscape, weather and plants. */
  category?: GameWordCategory;
  /** Only for the Spy game; the Translate game skips this entry. */
  spyOnly?: boolean;
  /** Well known enough to be guessed in Who Am I. */
  easy?: boolean;
  /** name[lang][0] is the word shown in that language; every name is an accepted answer. */
  name: GameNames;
}

export type QuizCategory =
  | "general"
  | "geography"
  | "science"
  | "space"
  | "animals"
  | "history"
  | "sports"
  | "food"
  | "technology"
  | "arts";

export interface QuizQuestion {
  id: string;
  category: QuizCategory;
  difficulty: 1 | 2 | 3;
  question: string;
  /** answers[0] is the correct answer; shuffle before showing. */
  answers: [string, string, string, string, string];
}

export type GamePopCultureCategory = "anime" | "video_games" | "movies_series";

export interface GamePopCultureWord {
  /** Stable id (the English name). Never rename or reuse an id. */
  id: string;
  category: GamePopCultureCategory;
  /** name[lang][0] is the name shown in that language. */
  name: GameNames;
}

export type ReplicaCategory = "name" | "animal" | "plant" | "object" | "food";

export interface GamesData {
  countries: GameCountry[];
  emojis: string[];
  words: Record<GameLanguage, string[]>;
  translate: GameTranslateWord[];
  quiz: Record<GameLanguage, QuizQuestion[]>;
  animals: GameAnimal[];
  /** Replica word lists: replica[lang][category] (country uses countries.json). */
  replica: Record<GameLanguage, Record<ReplicaCategory, string[]>>;
  /** Well-known anime characters, video games, movies and series (Who Am I). */
  popCulture: GamePopCultureWord[];
}

export const GAMES: GamesData;
