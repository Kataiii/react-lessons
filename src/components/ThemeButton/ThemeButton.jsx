import { useTheme } from "../../contexts/ThemeContext"

export const ThemeButton = () => {
    const {theme, toggleTheme} = useTheme();

    return (
        <>
            <p>Текущая тема: {theme}</p>
            <button onClick={toggleTheme}>Изменить тему</button>
        </>
    )
}