import type { Locale } from "./config";

export type Dictionary = {
  mainPage: string;
  specialPages: string;
  guides: string;
  search: string;
  language: string;
  contents: string;
  sources: string;
  categories: string;
  pending: string;
  noCodes: string;
  privacy: string;
  terms: string;
  fallbackNotice: string;
  navigation: string;
  article: string;
  codes: string;
  officialLinks: string;
  about: string;
};

const englishDictionary: Dictionary = { mainPage:"Main page", specialPages:"Special pages", guides:"Guides", search:"Search Fields of Mistria Wiki", language:"Language", contents:"Contents", sources:"Sources", categories:"Categories", pending:"To be confirmed", noCodes:"None available", privacy:"Privacy Policy", terms:"Terms of Service", fallbackNotice:"Guide text is in English.", navigation:"Navigation", article:"Article", codes:"Redemption codes", officialLinks:"Official links", about:"About this wiki" };

const dictionaries: Record<Locale, Dictionary> = {
  en: englishDictionary,
  "zh-cn": { ...englishDictionary, fallbackNotice:"攻略正文为英文。", search:"用英文搜索攻略", language:"语言", mainPage:"首页", specialPages:"攻略目录", guides:"新手攻略", article:"攻略", navigation:"导航", sources:"资料来源" },
  "zh-tw": { ...englishDictionary, fallbackNotice:"攻略正文為英文。", search:"用英文搜尋攻略", language:"語言", mainPage:"首頁", specialPages:"攻略目錄", guides:"新手攻略", article:"攻略", navigation:"導覽", sources:"資料來源" },
  fr: { mainPage:"Accueil", specialPages:"Pages spéciales", guides:"Guides", search:"Rechercher dans le wiki", language:"Langue", contents:"Sommaire", sources:"Sources", categories:"Catégories", pending:"À confirmer", noCodes:"Aucun code confirmé", privacy:"Confidentialité", terms:"Conditions d’utilisation", fallbackNotice:"Le guide est en anglais.", navigation:"Navigation", article:"Article", codes:"Codes", officialLinks:"Liens officiels", about:"À propos du wiki" },
  ja: { mainPage:"メインページ", specialPages:"特別ページ", guides:"ガイド", search:"Wikiを検索", language:"言語", contents:"目次", sources:"出典", categories:"カテゴリ", pending:"確認待ち", noCodes:"確認済みコードなし", privacy:"プライバシー", terms:"利用規約", fallbackNotice:"攻略本文は英語です。", navigation:"ナビゲーション", article:"記事", codes:"交換コード", officialLinks:"公式リンク", about:"このWikiについて" },
  ko: { mainPage:"대문", specialPages:"특수 문서", guides:"가이드", search:"위키 검색", language:"언어", contents:"목차", sources:"출처", categories:"분류", pending:"확인 필요", noCodes:"확인된 코드 없음", privacy:"개인정보 처리방침", terms:"이용 약관", fallbackNotice:"공략 본문은 영어입니다.", navigation:"탐색", article:"문서", codes:"교환 코드", officialLinks:"공식 링크", about:"위키 소개" },
  ru: { mainPage:"Главная", specialPages:"Служебные страницы", guides:"Руководства", search:"Поиск по вики", language:"Язык", contents:"Содержание", sources:"Источники", categories:"Категории", pending:"Требует подтверждения", noCodes:"Подтверждённых кодов нет", privacy:"Конфиденциальность", terms:"Условия использования", fallbackNotice:"Текст руководства на английском языке.", navigation:"Навигация", article:"Статья", codes:"Коды", officialLinks:"Официальные ссылки", about:"О вики" },
  es: { mainPage:"Portada", specialPages:"Páginas especiales", guides:"Guías", search:"Buscar en el wiki", language:"Idioma", contents:"Contenido", sources:"Fuentes", categories:"Categorías", pending:"Pendiente de confirmar", noCodes:"No hay códigos confirmados", privacy:"Privacidad", terms:"Términos de servicio", fallbackNotice:"El texto de la guía está en inglés.", navigation:"Navegación", article:"Artículo", codes:"Códigos", officialLinks:"Enlaces oficiales", about:"Acerca del wiki" }
};

export function getDictionary(locale: Locale) {
  return dictionaries[locale];
}
