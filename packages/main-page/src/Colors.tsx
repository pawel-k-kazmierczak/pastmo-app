enum THEMES {
    LIGHT,
    DARK
}

export interface Theme {
    BACKGROUND_COLOR: string;
    CHANGE_BUTTON: string;
    TEXT_COLOR: string;
    NAME: string;
}

const COLORS = {
    light: {
        BACKGROUND_COLOR: ' #fff',
        CHANGE_BUTTON: '#282c34',
        TEXT_COLOR: '#282c34',
        NAME: 'light'
    } as Theme,
    dark: {
        BACKGROUND_COLOR: '#282c34',
        CHANGE_BUTTON: '#fff',
        TEXT_COLOR: '#fff',
        NAME: 'dark'
    } as Theme
};

export { COLORS, THEMES };
