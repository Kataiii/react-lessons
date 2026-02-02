import React, { createContext, useContext, useState } from "react";
import { Theme, ThemeContextType, ThemeProviderProps } from "../types/theme";

// 1 Создание контекста
const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

// 2 Провайдер
export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const [theme, setTheme] = useState<Theme>("light");

  const toggleTheme = () =>
    setTheme((prev) => (prev === "light" ? "dark" : "light"));

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

// 3 Хук для удобного использования внутри компонентов
export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);

  if (!context)
    throw new Error("useTheme сейчас не используется внутри ThemeProvider");

  return context;
};
