/** @jsx jsx */
import { css, jsx } from '@emotion/core';
import { useContext, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { ThemeContext } from './App';
import { FiUser } from 'react-icons/fi';
import pr from './assets/pr2026.jpeg';
import { DisplayMode } from './DisplayMode';
import { SidebarHeader } from './SidebarHeader';
import { getDisplayName, useAnonymous } from './useAnonymous';
const Header = ({ mode = DisplayMode.Normal }: { mode?: DisplayMode }) => {
    const isPrinting = mode === DisplayMode.Print;
    const anonymous = useAnonymous();
    const name = getDisplayName(anonymous);

    const theme = useContext(ThemeContext);
    const { t } = useTranslation();

    useEffect(() => {
        document.title = name;
    }, [name]);
    return (
        (isPrinting ? (<div
            css={css`
                font-size: 12px;
                line-height: 1;
            `}
        >
            <img
                    src={pr}
                    alt={name}
                    css={css`
                        width: 85%;
                        max-width: 240px;
                        aspect-ratio: 1;
                        object-fit: cover;
                        object-position: 0 28%;
                        border-radius: 50%;
                        display: block;
                        margin: 0 auto 12px;
                    `}
                />

                <SidebarHeader>
                    <FiUser />
                    {t('Dane osobowe')}
                </SidebarHeader>
                <div>{t('mgr inż.')} {name}</div>
                <div
                    css={css`
                        font-size: 12px;
                        line-height: 1;
                        margin-top: 4px;
                    `}
                >
                    Senior Fullstack Developer
                </div>
                </div>
        ):(
            <header
            className="App-header"
            css={css`
                display: flex;
                flex-direction: column;
                align-items: flex-start;
                font-size: calc(10px + 2vmin);
                padding-top: 16px;

                background-color: ${theme.backgroundColor};
                color: ${theme.textColor};

                @media only print {
                    padding-top: 0;
                }
            `}
        >
            <div>
                <h1
                    css={css`
                        margin-bottom: 8px;
                    `}
                >
                    {t('mgr inż.')} {name}
                </h1>
                <div
                    css={css`
                        font-size: 22px;
                        margin-bottom: 28px;
                    `}
                >
                    Senior Fullstack Developer
                </div>
            </div>
            
        </header>)
    ));
};

export { Header };
