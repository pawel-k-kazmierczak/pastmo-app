/**@jsx jsx */
import { css, jsx } from '@emotion/core';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { FiUsers } from 'react-icons/fi';
import { ThemeContext } from './App';
import { DisplayMode } from './DisplayMode';
import { StandarSectionMaxWith } from './Page';
import { SidebarHeader } from './SidebarHeader';

const SoftSkills = ({ mode = DisplayMode.Normal }: { mode?: DisplayMode }) => {
    const isPrinting = mode === DisplayMode.Print;
    const theme = useContext(ThemeContext);
    const { t } = useTranslation();

    const skills = [
        t('Mentor juniorów'),
        t('Rekruter'),
        t('Osoba dzieląca się wiedzą'),
        t('Współpracownik międzynarodowych zespołów'),
        t('Budowniczy własnego zespołu'),
        t('Fireman w sytuacjach kryzysowych'),
        t('Empatyczny rozmówca'),
        t('Innowator i wizjoner'),
    ];

    const skillList = (
        <ul
            css={css`
                margin: 0;
                padding-left: 20px;
                font-size: 14px;
                line-height: 1.6;
            `}
        >
            {skills.map((name) => (
                <li key={name}>{name}</li>
            ))}
        </ul>
    );

    if (isPrinting) {
        return (
            <div
                css={css`
                    display: block;
                    margin-bottom: 30px;
                    break-inside: auto;
                    page-break-inside: auto;

                    ul {
                        font-size: 12px;
                        line-height: 1;
                    }
                `}
            >
                <SidebarHeader>
                    <FiUsers />
                    {t('Soft-skills')}
                </SidebarHeader>
                {skillList}
            </div>
        );
    }

    return (
        <div
            css={css`
                background-color: ${theme.backgroundColor};
                color: ${theme.textColor};
                max-width: 1317px;
            `}
        >
            <h1
                className="section-title"
                css={css`
                    max-width: ${StandarSectionMaxWith};
                    margin-left: auto;
                    margin-right: auto;
                `}
            >
                {t('Soft-skills')}
            </h1>
            <hr
                css={css`
                    max-width: ${StandarSectionMaxWith};
                    margin-left: auto;
                    margin-right: auto;
                `}
            />
            <div
                css={css`
                    padding: 10px;
                    margin: 10px;
                    -moz-box-shadow: 0px 0px 6px -1px black;
                    -webkit-box-shadow: 0px 0px 6px -1px black;
                    box-shadow: 0px 0px 6px -1px black;
                    page-break-inside: avoid;

                    @media (max-width: 700px) {
                        padding: 20px;
                    }
                `}
            >
                {skillList}
            </div>
        </div>
    );
};

export { SoftSkills };
