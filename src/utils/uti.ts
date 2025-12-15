import locales, { Lang } from "../locales";

let currentLang: Lang = "vi-VN"; 

export const uti = {
  setLang(lang: Lang) {
    currentLang = lang;
  },

  mess({ id }: { id: string }) {
    const keys = id.split(".");
    let result: any = locales[currentLang];

    for (const key of keys) {
      result = result?.[key];
      if (!result) return id;
    }

    return result;
  }
};
