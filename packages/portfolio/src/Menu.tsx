/** @jsx jsx */

import { css, jsx } from '@emotion/core';
import { RefObject, useContext, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FaAngleDown, FaAngleUp } from 'react-icons/fa';
import { FiPrinter } from 'react-icons/fi';
import ReactToPrint from 'react-to-print';
import { ThemeContext } from './App';
import { DEFAULT_LANG } from './i18n';
import { PrintComponent } from './PrintComponent';
import { PRINT_PAGE_MARGIN_X_MM, PRINT_PAGE_MARGIN_Y_MM } from './printPage';
import { SIDEBAR_BREAKPOINT, SIDEBAR_WIDTH, Theme } from './Style';
import { useAnonymous } from './useAnonymous';

const Menu = ({ setTheme }: { setTheme: (theme: Theme) => void }) => {
    const theme = useContext(ThemeContext);
    const [expanded, setExpanded] = useState(true);
    const [isOnTop, setIsOnTop] = useState(window.scrollY === 0);

    const [lang, setLang] = useState(DEFAULT_LANG);

    const { t, i18n } = useTranslation();
    const anonymous = useAnonymous();

    const header = useRef(null);
    const education = useRef(null);
    const projects = useRef(null);
    const technology = useRef(null);
    const experience = useRef(null);
    const certificates = useRef(null);
    const contact = useRef(null);
    const printRef = useRef(null);

    const smartMenu = 1280;

    const buttonStyle = `
        text-align: center;
        padding: 18px 10px;
        text-decoration: none;
        font-size: 16px;
        cursor:pointer;

        &:hover {
            color: ${theme.backgroundColor};
            background: ${theme.textColor};
        }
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
            @media print{
                display:none
            }

                position: fixed;
                z-index: 10;
                left: ${SIDEBAR_WIDTH};
                width: calc(100% - ${SIDEBAR_WIDTH});
                display: flex;
                justify-content: center;
                background: ${theme.backgroundColor};
                height: 60px;
                border-bottom: ${isOnTop ? 'none' : '1px solid rgba(0, 0, 0, 0.2)'};

                ${!isOnTop ? boxShadow : ''}

                @media (max-width: ${SIDEBAR_BREAKPOINT}) {
                    left: 0;
                    width: 100%;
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
                            color: ${theme.textColor};
                            text-transform: uppercase;

                            ${buttonStyle}
                        }
                    `}
                >
                    <a ref={header} href="#header" onClick={() => scrollToRef(header)}>
                        {t('O mnie')}
                    </a>
                    <a ref={technology} href="#technology" onClick={() => scrollToRef(technology)}>
                        {t('Umiejętności')}
                    </a>
                    <a ref={education} href="#education" onClick={() => scrollToRef(education)}>
                        {t('Edukacja')}
                    </a>
                    <a ref={experience} href="#experience" onClick={() => scrollToRef(experience)}>
                        {t('Doświadczenie')}
                    </a>
                    <a ref={certificates} href="#certificates" onClick={() => scrollToRef(certificates)}>
                        {t('Certyfikaty')}
                    </a>
                    <a ref={projects} href="#projects" onClick={() => scrollToRef(projects)}>
                        {t('Projekty')}
                    </a>
                    {!anonymous && (
                        <a ref={contact} href="#contact" onClick={() => scrollToRef(contact)}>
                            {t('Kontakt')}
                        </a>
                    )}
                    <ReactToPrint
                        trigger={() => (
                            <span
                                css={css`
                                    ${buttonStyle}
                                `}
                            >
                                {' '}
                                <FiPrinter />
                            </span>
                        )}
                        content={() => printRef.current}
                        pageStyle={`
                            @page {
                                margin: ${PRINT_PAGE_MARGIN_Y_MM}mm ${PRINT_PAGE_MARGIN_X_MM}mm;
                            }
                            @media print {
                                html, body {
                                    font-size: 12px;
                                    line-height: 1.1;
                                    -webkit-print-color-adjust: exact;
                                    print-color-adjust: exact;
                                    background: transparent;
                                }
                                html::before {
                                    content: '';
                                    position: fixed;
                                    top: 0;
                                    bottom: 0;
                                    left: 0;
                                    width: 32%;
                                    background-color: #c8d1d4;
                                    z-index: -1;
                                    -webkit-print-color-adjust: exact;
                                    print-color-adjust: exact;
                                }
                            }
                        `}
                    />

                    <div
                        ref={printRef}
                        css={css`
                            @media not print {
                                display: none;
                            }
                        `}
                    >
                        <PrintComponent />
                    </div>

                    <span
                        css={css`
                            text-align: center;
                            display: flex;
                            justify-content: center;

                            span {
                                font-size: 20px;
                                cursor: pointer;
                                padding: 17px 10px;

                                &:hover {
                                    color: ${theme.backgroundColor};
                                    background: ${theme.textColor};
                                }
                                &.selected {
                                    color: ${theme.backgroundColor};
                                    background: rgba(40, 44, 52, 0.25);
                                    cursor: default;
                                }
                            }
                        `}
                    >
                        <span
                            className={lang == 'pl' ? 'selected' : ''}
                            onClick={() => {
                                i18n.changeLanguage('pl');
                                setLang('pl');
                            }}
                        >
                            PL
                        </span>
                        <span
                            className={lang == 'en' ? 'selected' : ''}
                            css={css``}
                            onClick={() => {
                                i18n.changeLanguage('en');
                                setLang('en');
                            }}
                        >
                            EN
                        </span>
                    </span>

                    <span
                        css={[
                            css`
                                ${buttonStyle}
                            `,
                            css`
                                @media (min-width: ${smartMenu}px) {
                                    display: none;
                                }
                            `,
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
                    css={css`
                        ${buttonStyle}
                    `}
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
