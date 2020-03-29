/** @jsx jsx */
import { jsx } from '@emotion/core';
import { createContext, useState } from 'react';
import { About } from './About';
import { Header } from './Header';
import { Menu } from './Menu';
import { Page } from './Page';
import { COLORS } from './Style';

export const ThemeContext = createContext(COLORS.dark);

const App = () => {
    const [theme, setTheme] = useState(COLORS.light);

    return (
        <ThemeContext.Provider value={theme}>
            <div className="App">
                <Menu setTheme={setTheme} />
                <Page selector="header">
                    <Header />
                </Page>
                <Page selector="about">
                    <About />
                </Page>
            </div>
        </ThemeContext.Provider>
    );
};

export default App;
