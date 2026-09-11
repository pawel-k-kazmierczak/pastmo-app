/** @jsx jsx */
import { css, jsx } from '@emotion/core';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { ThemeContext } from './App';
import { Summary } from './Summary';
import { FiUser } from 'react-icons/fi';
import pr from './assets/pr2026.jpeg';
import { DisplayMode } from './DisplayMode';
import { SidebarHeader } from './SidebarHeader';
const Header = ({ mode = DisplayMode.Normal }: { mode?: DisplayMode }) => {
    const isPrinting = mode === DisplayMode.Print;

    const theme = useContext(ThemeContext);
    const { t } = useTranslation();
    return (
        (isPrinting ? (<div>
            <img
                    src={pr}
                    alt="Paweł Rymsza"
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
                <div>{t('mgr inż.')} Paweł Rymsza</div>
                <div
                    css={css`
                        font-size: 14px;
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
                    {t('mgr inż.')} Paweł Rymsza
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
