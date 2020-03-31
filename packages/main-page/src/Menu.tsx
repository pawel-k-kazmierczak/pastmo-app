/** @jsx jsx */

import { css, jsx } from '@emotion/core';
import { useContext } from 'react';
import { ThemeContext } from './App';
import { Theme } from './Style';

const Menu = ({ setTheme }: { setTheme: (theme: Theme) => void }) => {
    const theme = useContext(ThemeContext);

    return (
        <div
            css={css`
                position: fixed;
                z-index: 1;
                width: 100vw;
                display: flex;
                justify-content: center;
                background: ${theme.backgroundColor};
                height: 32px;
                border-bottom: 1px solid rgba(0, 0, 0, 0.2);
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
                        text-transform: uppercase;

                        &:hover {
                            color: ${theme.backgroundColor};
                            background: ${theme.textColor};
                        }
                    }
                `}
            >
                <a href="#header">O mnie</a>
                <a href="#technology">Technologie</a>
                <a href="#experience">Doświadczenie</a>
                <a href="#projects">Przykładowe Projekty</a>
                <a href="#contact">Kontakt</a>
            </nav>
        </div>
    );
};

export { Menu };
