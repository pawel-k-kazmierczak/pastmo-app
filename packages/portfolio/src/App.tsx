/** @jsx jsx */
import { css, jsx } from '@emotion/core';
import 'animate.css/animate.min.css';
import { createContext, useState } from 'react';
import './App.css';
import { Contact } from './Contact';
import { Education } from './Education';
import { Experience } from './Experience';
import { Header } from './Header';
import { Menu } from './Menu';
import { Page } from './Page';
import { Sidebar } from './Sidebar';
import { COLORS, SIDEBAR_BREAKPOINT } from './Style';
import { Technology } from './Technology';
import { SoftSkills } from './SoftSkills';
import { AditionalSkills } from './AditionalSkills';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Certificates } from './Certificates';
import { Projects } from './Projects';
import { PrintComponent } from './PrintComponent';
import { Summary } from './Summary';
import { Hobby } from './Hobby';

export const ThemeContext = createContext(COLORS.dark);

const App = () => {
    const [theme, setTheme] = useState(COLORS.light);
    const [isPrint, setIsPrint] = useState(false);

    return (
        
        <ThemeContext.Provider value={theme}>
            <BrowserRouter>
                <Routes>
                    <Route
                        path="/"
                        element={
                            isPrint ? (
                                <PrintComponent />
                            ) : (
                            
                            <div className="App">
                                <Menu setTheme={setTheme} />
                                <div
                                    css={css`
                                        display: flex;
                                        align-items: stretch;
                                        min-height: 100vh;

                                        @media (max-width: ${SIDEBAR_BREAKPOINT}) {
                                            flex-direction: column;
                                        }
                                    `}
                                >
                                    <Sidebar >
                                    <Page selector="header" marginBottom="70px">
                                            <Header />
                                        </Page>
                                        <Hobby />
                                    </Sidebar>
                                    <div
                                        css={css`
                                            flex: 1;
                                            min-width: 0;
                                        `}
                                    >
                                        
                                        <Page selector="summary">
                                            <Summary />
                                        </Page>
                                        <Page selector="technology">
                                            <Technology />
                                            <SoftSkills />
                                            <AditionalSkills />
                                        </Page>
                                        <Page selector="education">
                                            <Education />
                                        </Page>
                                        <Page selector="experience">
                                            <Experience />
                                        </Page>
                                        <Page selector="certificates">
                                            <Certificates />
                                        </Page>
                                        <Page selector="projects">
                                            <Projects />
                                        </Page>
                                        <Page selector="contact">
                                            <Contact />
                                        </Page>
                                    </div>
                                </div>
                            </div>
                       ) }
                    ></Route>
                </Routes>
            </BrowserRouter>
        </ThemeContext.Provider>
    );
};

export default App;
