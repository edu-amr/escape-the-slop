import type { CategoryKey } from "@/data/libs";
import type { Locale } from "@/lib/site";

export type Dictionary = {
  by: string;
  language: string;
  title: string;
  lede: string;
  kicker: string;
  explore: string;
  searchCta: string;
  all: string;
  categories: Record<CategoryKey, string>;
  filter: string;
  search: string;
  searchLabel: string;
  clear: string;
  empty: string;
  latest: string;
  az: string;
  shuffle: string;
  submit: string;
  searchOrFilter: string;
  searchPlaceholder: string;
  clearAll: string;
  close: string;
  hintNavigate: string;
  hintOpen: string;
  github: string;
  newTab: string;
  open: string;
  madeBy: string;
  preview: string;
  noPreview: string;
  share: { headline: string; subtitle: string };
  seo: { title: string; description: string; keywords: string[] };
};

export const DICTIONARIES: Record<Locale, Dictionary> = {
  "pt-br": {
    by: "by",
    language: "Idioma",
    title: "Escape the Slop",
    lede: "Tudo que você precisa para um front-end que não parece feito por IA. Componentes, animações, ícones, ilustrações e mais: bibliotecas com personalidade, sem gradiente roxo e sem card igual a todos os outros.",
    kicker: "recursos curados",
    explore: "Explorar bibliotecas",
    searchCta: "Buscar",
    all: "Todas",
    categories: {
      components: "Componentes",
      blocks: "Blocos",
      animations: "Animações",
      charts: "Gráficos",
      icons: "Ícones",
      inspiration: "Inspiração",
      resources: "Recursos",
    },
    filter: "Filtrar por categoria",
    search: "Buscar",
    searchLabel: "Buscar bibliotecas",
    clear: "Limpar busca",
    empty: "Nenhuma biblioteca encontrada.",
    latest: "Recentes",
    az: "A–Z",
    shuffle: "Aleatório",
    submit: "Enviar um site",
    searchOrFilter: "Buscar ou filtrar",
    searchPlaceholder: "Buscar bibliotecas, categorias…",
    clearAll: "Limpar filtros",
    close: "Fechar",
    hintNavigate: "navegar",
    hintOpen: "abrir",
    github: "Ver o código no GitHub",
    newTab: "abre em nova aba",
    open: "Abrir site",
    madeBy: "por",
    preview: "Prévia do site",
    noPreview: "Sem prévia",
    share: {
      headline: "UI sem cara de IA",
      subtitle: "Bibliotecas de UI para React e Tailwind com personalidade.",
    },
    seo: {
      title: "Escape the Slop — Bibliotecas de UI sem cara de IA",
      description:
        "Curadoria de bibliotecas de UI para React e Tailwind. Encontre componentes, ícones e animações com personalidade para fugir do visual genérico de IA.",
      keywords: [
        "bibliotecas de UI",
        "componentes React",
        "Tailwind CSS",
        "shadcn/ui",
        "bibliotecas de componentes",
        "animações React",
        "ícones SVG",
      ],
    },
  },
  en: {
    by: "by",
    language: "Language",
    title: "Escape the Slop",
    lede: "Everything you need for a front-end that doesn't look made by AI. Components, animations, icons, illustrations and more: libraries with personality, no purple gradients and no cookie-cutter cards.",
    kicker: "curated resources",
    explore: "Explore libraries",
    searchCta: "Search",
    all: "All",
    categories: {
      components: "Components",
      blocks: "Blocks",
      animations: "Animations",
      charts: "Charts",
      icons: "Icons",
      inspiration: "Inspiration",
      resources: "Resources",
    },
    filter: "Filter by category",
    search: "Search",
    searchLabel: "Search libraries",
    clear: "Clear search",
    empty: "No libraries found.",
    latest: "Latest",
    az: "A–Z",
    shuffle: "Shuffle",
    submit: "Submit a site",
    searchOrFilter: "Search or filter",
    searchPlaceholder: "Search libraries, categories…",
    clearAll: "Clear all filters",
    close: "Close",
    hintNavigate: "navigate",
    hintOpen: "open",
    github: "View the code on GitHub",
    newTab: "opens in a new tab",
    open: "Open site",
    madeBy: "by",
    preview: "Preview of the site",
    noPreview: "No preview",
    share: {
      headline: "UI with personality",
      subtitle: "React and Tailwind UI libraries without the generic AI look.",
    },
    seo: {
      title: "Escape the Slop — React and Tailwind UI with personality",
      description:
        "Explore a curated selection of UI libraries for React and Tailwind. Find components, icons and animations with personality, free of the generic AI look.",
      keywords: [
        "UI libraries",
        "React components",
        "Tailwind CSS",
        "shadcn/ui",
        "UI component libraries",
        "React animations",
        "SVG icons",
      ],
    },
  },
  fr: {
    by: "by",
    language: "Langue",
    title: "Escape the Slop",
    lede: "Tout ce qu'il faut pour un front-end qui n'a pas l'air fait par l'IA. Composants, animations, icônes, illustrations et plus : des bibliothèques pleines de personnalité, sans dégradé violet et sans carte identique aux autres.",
    kicker: "ressources choisies",
    explore: "Explorer les bibliothèques",
    searchCta: "Rechercher",
    all: "Toutes",
    categories: {
      components: "Composants",
      blocks: "Blocs",
      animations: "Animations",
      charts: "Graphiques",
      icons: "Icônes",
      inspiration: "Inspiration",
      resources: "Ressources",
    },
    filter: "Filtrer par catégorie",
    search: "Rechercher",
    searchLabel: "Rechercher des bibliothèques",
    clear: "Effacer la recherche",
    empty: "Aucune bibliothèque trouvée.",
    latest: "Récents",
    az: "A–Z",
    shuffle: "Aléatoire",
    submit: "Proposer un site",
    searchOrFilter: "Rechercher ou filtrer",
    searchPlaceholder: "Rechercher des bibliothèques, catégories…",
    clearAll: "Effacer les filtres",
    close: "Fermer",
    hintNavigate: "naviguer",
    hintOpen: "ouvrir",
    github: "Voir le code sur GitHub",
    newTab: "s'ouvre dans un nouvel onglet",
    open: "Ouvrir le site",
    madeBy: "par",
    preview: "Aperçu du site",
    noPreview: "Pas d'aperçu",
    share: {
      headline: "Des UI de caractère",
      subtitle: "Des bibliothèques React et Tailwind sans le style générique de l’IA.",
    },
    seo: {
      title: "Escape the Slop — Des bibliothèques UI de caractère",
      description:
        "Découvrez une sélection de bibliothèques UI pour React et Tailwind. Des composants, icônes et animations de caractère, loin du style générique de l’IA.",
      keywords: [
        "bibliothèques d'UI",
        "composants React",
        "Tailwind CSS",
        "shadcn/ui",
        "bibliothèques de composants",
        "animations React",
        "icônes SVG",
      ],
    },
  },
  es: {
    by: "by",
    language: "Idioma",
    title: "Escape the Slop",
    lede: "Todo lo que necesitas para un front-end que no parece hecho por IA. Componentes, animaciones, iconos, ilustraciones y más: bibliotecas con personalidad, sin degradados morados y sin tarjetas iguales a todas las demás.",
    kicker: "recursos curados",
    explore: "Explorar bibliotecas",
    searchCta: "Buscar",
    all: "Todas",
    categories: {
      components: "Componentes",
      blocks: "Bloques",
      animations: "Animaciones",
      charts: "Gráficos",
      icons: "Iconos",
      inspiration: "Inspiración",
      resources: "Recursos",
    },
    filter: "Filtrar por categoría",
    search: "Buscar",
    searchLabel: "Buscar bibliotecas",
    clear: "Borrar búsqueda",
    empty: "No se encontró ninguna biblioteca.",
    latest: "Recientes",
    az: "A–Z",
    shuffle: "Aleatorio",
    submit: "Enviar un sitio",
    searchOrFilter: "Buscar o filtrar",
    searchPlaceholder: "Buscar bibliotecas, categorías…",
    clearAll: "Borrar filtros",
    close: "Cerrar",
    hintNavigate: "navegar",
    hintOpen: "abrir",
    github: "Ver el código en GitHub",
    newTab: "se abre en una pestaña nueva",
    open: "Abrir sitio",
    madeBy: "por",
    preview: "Vista previa del sitio",
    noPreview: "Sin vista previa",
    share: {
      headline: "UI con personalidad",
      subtitle:
        "Bibliotecas de UI para React y Tailwind sin el estilo genérico de la IA.",
    },
    seo: {
      title: "Escape the Slop — Bibliotecas de UI con personalidad",
      description:
        "Explora una selección de bibliotecas de UI para React y Tailwind. Componentes, iconos y animaciones con personalidad, sin el estilo genérico de la IA.",
      keywords: [
        "bibliotecas de UI",
        "componentes React",
        "Tailwind CSS",
        "shadcn/ui",
        "bibliotecas de componentes",
        "animaciones React",
        "iconos SVG",
      ],
    },
  },
};
