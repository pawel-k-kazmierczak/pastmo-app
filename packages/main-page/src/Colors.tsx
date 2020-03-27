enum THEMES {
    LIGHT,
    DARK
}

const COLORS = {
    [THEMES.LIGHT]: {
        BACKGROUND_COLOR: ' #fff',
        CHANGE_BUTTON: '#282c34',
        TEXT_COLOR: '#282c34'
    },
    [THEMES.DARK]: {
        BACKGROUND_COLOR: '#282c34',
        CHANGE_BUTTON: '#fff',
        TEXT_COLOR: '#fff'
    }
};


export { COLORS, THEMES };