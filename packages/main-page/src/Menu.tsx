/** @jsx jsx */

import { css, jsx } from '@emotion/core';
import { useContext } from 'react';
import { ThemeContext } from './App';
import { Theme } from './Style';
import { ThemeSwitch } from './ThemeSwitch';

const Menu = ({ setTheme }: { setTheme: (theme: Theme) => void }) => {
    const theme = useContext(ThemeContext);

    return (
        <div
            css={css`
                position: fixed;
                z-index: 1;
                width: 100vw;
                display: flex;
                justify-content: space-between;
                background: ${theme.backgroundColor};
                height: 32px;
            `}
        >
            <nav
                css={css`
                    > a {
                        text-align: center;
                        padding: 6px 16px;
                        text-decoration: none;
                        color: ${theme.textColor};
                        font-size: 20px;

                        &:hover {
                            color: ${theme.backgroundColor};
                            background: ${theme.textColor};
                        }
                    }
                `}
            >
                <a href="#header">Start</a>
                <a href="#about">O mnie</a>
            </nav>
            <ThemeSwitch onThemeChange={setTheme} />
        </div>
    );
};

export { Menu };
