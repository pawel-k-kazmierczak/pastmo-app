/** @jsx jsx */

import { css, jsx } from '@emotion/core';
import { RefObject, useContext, useEffect, useRef, useState } from 'react';
import { FaAngleDown, FaAngleUp } from 'react-icons/fa';
import { ThemeContext } from './App';
import { Theme } from './Style';

const Menu = ({ setTheme }: { setTheme: (theme: Theme) => void }) => {
    const theme = useContext(ThemeContext);
    const [expanded, setExpanded] = useState(true);
    const [isOnTop, setIsOnTop] = useState(window.scrollY === 0);

    const header = useRef(null);
    const projects = useRef(null);
    const technology = useRef(null);
    const experience = useRef(null);
    const contact = useRef(null);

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

    const scrollToRef = (ref: RefObject<HTMLLinkElement>) =>
        window.scrollTo(0, ref.current ? ref.current.offsetTop : 0);

    const boxShadow = ` -moz-box-shadow: 0px 0px 20px -8px black;
        -webkit-box-shadow: 0px 0px 20px -8px black;
        box-shadow: 0px 0px 20px -8px black;`;

    return (
        <div
            css={css`
                position: fixed;
                z-index: 10;
                width: 100vw;
                display: flex;
                justify-content: center;
                background: ${theme.backgroundColor};
                height: 60px;
                border-bottom: ${isOnTop ? 'none' : '1px solid rgba(0, 0, 0, 0.2)'};

                ${!isOnTop ? boxShadow : ''}
            }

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
                            padding: 18px 16px;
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
                    <a ref={header} href="#header" onClick={() => scrollToRef(header)}>
                        O mnie
                    </a>
                    <a ref={technology} href="#technology" onClick={() => scrollToRef(technology)}>
                        Technologie
                    </a>
                    <a ref={experience} href="#experience" onClick={() => scrollToRef(experience)}>
                        Doświadczenie
                    </a>
                    <a ref={projects} href="#projects" onClick={() => scrollToRef(projects)}>
                        Przykładowe Projekty
                    </a>
                    <a ref={contact} href="#contact" onClick={() => scrollToRef(contact)}>
                        Kontakt
                    </a>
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
