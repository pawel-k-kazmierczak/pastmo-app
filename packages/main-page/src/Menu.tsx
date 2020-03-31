/** @jsx jsx */

import { css, jsx } from '@emotion/core';
import { useContext, useEffect, useState } from 'react';
import { FaAngleDown, FaAngleUp } from 'react-icons/fa';
import { ThemeContext } from './App';
import { Theme } from './Style';

const Menu = ({ setTheme }: { setTheme: (theme: Theme) => void }) => {
    const theme = useContext(ThemeContext);
    const [expanded, setExpanded] = useState(true);
    const [isOnTop, setIsOnTop] = useState(window.scrollY === 0);

    const smartMenu = 832;

    const spanStyle = css`
        text-align: center;
        padding: 6px 16px;
    `;

    useEffect(() => {
        window.addEventListener('scroll', handleScroll);

        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    });

    const handleScroll = () => {
        setIsOnTop(window.scrollY === 0);
    };

    return (
        <div
            css={css`
                position: fixed;
                z-index: 10;
                width: 100vw;
                display: flex;
                justify-content: center;
                background: ${theme.backgroundColor};
                height: 43px;
                border-bottom: ${isOnTop ? 'none' : '1px solid rgba(0, 0, 0, 0.2)'};

                @media (max-width: ${smartMenu}px) {
                    height: auto;
                }
            `}
        >
            {expanded && (
                <nav
                    css={css`
                        display: flex;

                        @media (max-width: ${smartMenu}px) {
                            flex-direction: column;
                        }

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
                    <span
                        css={[
                            spanStyle,
                            css`
                                @media (min-width: ${smartMenu}px) {
                                    display: none;
                                }
                            `
                        ]}
                        onClick={() => {
                            setExpanded(false);
                        }}
                    >
                        <FaAngleUp />
                    </span>
                </nav>
            )}

            {!expanded && (
                <span
                    css={spanStyle}
                    onClick={() => {
                        setExpanded(true);
                    }}
                >
                    <FaAngleDown />
                </span>
            )}
        </div>
    );
};

export { Menu };
