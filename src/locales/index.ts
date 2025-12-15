import en from "./en-US";
import vi from "./vi-VN";

const locales = {
  "en-US": en,
  "vi-VN": vi,
};
export type Lang = keyof typeof locales;
export default locales;
