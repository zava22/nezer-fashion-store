import { createContext, useContext, useMemo, useState } from "react";

const LanguageContext = createContext(null);
const STORAGE_KEY = "nezer-language";

const copy = {
  ru: {
    language: "Язык",
    women: "Женское",
    men: "Мужское",
    collections: "Коллекции",
    about: "О бренде",
    journal: "Журнал",
    shop: "Магазин",
    account: "Аккаунт",
    favorites: "Избранное",
    bag: "Корзина",
    addToBag: "В корзину",
    new: "Новинка",
    bestseller: "Бестселлер",
    soldOut: "Нет в наличии",
    createAccount: "Создать аккаунт",
    logIn: "Войти",
    signOut: "Выйти",
    email: "Электронная почта",
    phone: "Телефон",
    telegram: "Telegram username",
    password: "Пароль",
    confirmPassword: "Подтвердите пароль",
  },
  uz: {
    language: "Til",
    women: "Ayollar",
    men: "Erkaklar",
    collections: "Kolleksiyalar",
    about: "Brend haqida",
    journal: "Jurnal",
    shop: "Do'kon",
    account: "Profil",
    favorites: "Saralanganlar",
    bag: "Savat",
    addToBag: "Savatga qo'shish",
    new: "Yangi",
    bestseller: "Eng ko'p sotilgan",
    soldOut: "Sotilgan",
    createAccount: "Hisob yaratish",
    logIn: "Kirish",
    signOut: "Chiqish",
    email: "Elektron pochta",
    phone: "Telefon",
    telegram: "Telegram username",
    password: "Parol",
    confirmPassword: "Parolni tasdiqlang",
  },
};

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) || "ru";
    } catch {
      return "ru";
    }
  });

  const changeLanguage = (value) => {
    setLanguage(value);
    localStorage.setItem(STORAGE_KEY, value);
  };
  const value = useMemo(
    () => ({ language, setLanguage: changeLanguage, t: copy[language] }),
    [language]
  );
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used inside LanguageProvider");
  return context;
}