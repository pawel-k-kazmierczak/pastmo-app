/**@jsx jsx */
import { css, jsx } from '@emotion/core';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { MdTranslate } from 'react-icons/md';
import { ThemeContext } from './App';
import { DisplayMode } from './DisplayMode';
import { StandarSectionMaxWith } from './Page';
import { SidebarHeader } from './SidebarHeader';

interface SkillItem {
    name: string;
    level: string;
}

const languageListStyle = css`
    margin: 0;
    padding-left: 20px;
    font-size: 14px;
    line-height: 1.6;
`;

const AditionalSkills = ({ mode = DisplayMode.Normal }: { mode?: DisplayMode }) => {
    const isPrinting = mode === DisplayMode.Print;
    const theme = useContext(ThemeContext);
    const { t } = useTranslation();

    const languages: SkillItem[] = [
        { name: t('Polski'), level: t('Native') },
        { name: t('Angielski'), level: 'B2/C1' },
        { name: t('Niemiecki'), level: 'A2' },
    ];

    const languageList = (
        <ul css={languageListStyle}>
            {languages.map((item) => (
                <li key={item.name}>
                    {item.name}: {item.level}
                </li>
            ))}
        </ul>
    );

    if (isPrinting) {
        return (
            <div
                css={css`
                    display: block;

                    ul {
                        font-size: 12px;
                        line-height: 1;
                    }
                `}
            >
                <SidebarHeader>
                    <MdTranslate />
                    {t('Języki')}
                </SidebarHeader>
                {languageList}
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
                {t('Języki')}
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
                {languageList}
            </div>
        </div>
    );
};

export { AditionalSkills };
