/** @jsx jsx */
import { jsx } from '@emotion/core';
import { createContext, useState } from 'react';
import './App.css';
import { COLORS } from './Colors';
import { Header } from './Header';
import { ThemeSwitch } from './ThemeSwitch';

export const ThemeContext = createContext(COLORS.dark);

const App = () => {
    const [theme, setTheme] = useState(COLORS.light);

    return (
        <ThemeContext.Provider value={theme}>
            <div className="App">
                <ThemeSwitch onThemeChange={setTheme} />
                <Header />
            </div>
        </ThemeContext.Provider>
    );
};

export default App;
