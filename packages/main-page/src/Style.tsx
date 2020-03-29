export interface Theme {
    name: string;
    backgroundColor: string;
    backgroundColor2: string;
    changeButton: string;
    textColor: string;
    activeColor: string;
}

const ColorsVariable = {
    white: '#fff',
    navyBlue: '#282c34',
    yellow: '#e4ff00',
    blue: '#61dafb'
};

const COLORS = {
    light: {
        name: 'light',
        backgroundColor: ColorsVariable.white,
        backgroundColor2: ColorsVariable.yellow,
        changeButton: ColorsVariable.navyBlue,
        textColor: ColorsVariable.navyBlue,
        activeColor: ColorsVariable.yellow
    } as Theme,
    dark: {
        name: 'dark',
        backgroundColor: ColorsVariable.navyBlue,
        backgroundColor2: ColorsVariable.blue,
        changeButton: ColorsVariable.white,
        textColor: ColorsVariable.white,
        activeColor: ColorsVariable.blue
    } as Theme
};

export { COLORS };
