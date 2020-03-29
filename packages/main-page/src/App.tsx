/** @jsx jsx */
import { jsx } from '@emotion/core';
import { createContext, useState } from 'react';
import { Header } from './Header';
import { Page } from './Page';
import { COLORS } from './Style';
import { Technology } from './Technology';
import { ThemeSwitch } from './ThemeSwitch';

export const ThemeContext = createContext(COLORS.dark);

const App = () => {
    const [theme, setTheme] = useState(COLORS.light);

    return (
        <ThemeContext.Provider value={theme}>
            <div className="App">
                <ThemeSwitch onThemeChange={setTheme} />
                <Page selector="header">
                    <Header />
                </Page>
                <Page selector="technology">
                    <Technology />
                </Page>
            </div>
        </ThemeContext.Provider>
    );
};

export default App;
