import { onUnmounted } from "vue";

/* theming engine */
export function useTheme() {
    
    const setTheme = (theme: { primary: string; secondary: string; text: string; surface: string;}) => {
        const root = document.documentElement;

        root.style.setProperty('--theme-primary', theme.primary);
        root.style.setProperty('--theme-secondary', theme.secondary);
        root.style.setProperty('--theme-text', theme.text);
        root.style.setProperty('--theme-surface', theme.surface);
    }

    const resetTheme = () => {
        const root = document.documentElement;

        root.style.removeProperty('--theme-primary');
        root.style.removeProperty('--theme-secondary');
        root.style.removeProperty('--theme-text');
        root.style.removeProperty('--theme-surface');
    }

    return {
        setTheme,
        resetTheme
    };
}