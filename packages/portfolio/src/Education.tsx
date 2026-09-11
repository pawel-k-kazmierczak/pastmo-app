/** @jsx jsx */
import { css, jsx } from '@emotion/core';
import { useTranslation } from 'react-i18next';
import { FiBook } from 'react-icons/fi';
import pwr from './assets/education/pwr.png';
import { DisplayMode } from './DisplayMode';
import { SectionHeader } from './SectionHeader';

interface EduType {
    date: string;
    faculcy: string;
    company: string;
    logo?: string;
    degree: string;
    description: string[];
    displayInPrintMode?: boolean;
}

const printPage = (pageData: EduType[]) =>
    pageData.map((exp) => (
        <div
            css={css`
                display: flex;
                @media print {
                    page-break-after: avoid;
                }
            `}
            key={exp.faculcy}
        >
            <div
                css={css`
                    flex: 0.2;
                    padding: 25px 0;
                `}
            >
                {exp.date}
            </div>
            <div
                css={css`
                    flex: 0.8;
                    display: flex;
                    border-left: 2px solid black;
                    padding: 25px;

                    @media not print {
                        flex-wrap: wrap;
                    }
                `}
            >
                <div
                    css={css`
                        width: 100px;
                        height: 104px;
                        background: url(${exp.logo ? exp.logo : ''}) no-repeat center;
                        background-size: 100% auto;
                        margin-right: 20px;
                        @media print {
                            flex: 0.3;
                        }
                    `}
                ></div>
                <div
                    css={css`
                        display: flex;
                        flex-direction: column;

                        @media print {
                            flex: 1;
                        }

                        p {
                            margin-bottom: 0;
                        }
                    `}
                >
                    <strong>{exp.company}</strong>
                    <span
                        css={css`
                            max-width: 600px;
                            font-style: italic;
                        `}
                    >
                        {exp.degree}
                    </span>
                    <ul
                        css={css`
                            max-width: 600px;
                            margin: 8px 0 0;
                            padding-left: 20px;
                        `}
                    >
                        {exp.description.map((item, index) => (
                            <li key={index}>{item}</li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    ));

const Education = ({ mode = DisplayMode.Normal }: { mode?: DisplayMode }) => {
    const isPrinting = mode === DisplayMode.Print;
    const { t } = useTranslation();

    const expData: EduType[] = [
        {
            date: '2012 - 2013',
            company: t('Politechnika Wrocławska'),
            logo: pwr,
            faculcy: 'weka',
            degree: t('Studia magisterskie'),
            description: [t('Wydział Elektroniki'), t('Kierunek informatyka')],
            displayInPrintMode: true,
        },
        {
            date: '2007 - 2012',
            company: t('Politechnika Wrocławska'),
            logo: pwr,
            faculcy: 'wemif',
            degree: t('Studia inżynierskie'),
            description: [t('Wydział Elektroniki Mikrosystemów i Fotoniki'), t('Kierunek Elektronika i Telekomunikacja')],
        },
    ];

    if (isPrinting) {
        return (
            <div>
                <SectionHeader>
                    <FiBook />
                    {t('Edukacja')}
                </SectionHeader>
                <ul
                    css={css`
                        margin: 0;
                        padding-left: 18px;
                        list-style-type: square;
                        font-size: 15px;
                        line-height: 1.45;

                        > li {
                            margin-bottom: 14px;
                        }

                        ul {
                            margin: 6px 0 0;
                            padding-left: 22px;
                            list-style-type: circle;
                        }

                        ul ul {
                            list-style: none;
                            padding-left: 16px;
                        }

                        ul ul li {
                            position: relative;
                            margin-bottom: 2px;
                        }

                        ul ul li::before {
                            content: '-';
                            position: absolute;
                            left: -14px;
                        }
                    `}
                >
                    {expData.filter((edu) => edu.displayInPrintMode).map((edu) => {
                        const [headline, ...details] = edu.description;

                        return (
                            <li key={edu.faculcy}>
                                <strong>
                                    {edu.degree} ({edu.date}) - {edu.company}
                                </strong>
                                {headline && (
                                    <ul>
                                        <li>
                                            {headline}
                                            {details.length > 0 && (
                                                <ul>
                                                    {details.map((item, index) => (
                                                        <li key={index}>{item}</li>
                                                    ))}
                                                </ul>
                                            )}
                                        </li>
                                    </ul>
                                )}
                            </li>
                        );
                    })}
                </ul>
            </div>
        );
    }

    return (
        <div
            css={css`
                page-break-after: always;
            `}
        >
            <h1 className="section-title">{t('Edukacja')}</h1>
            <hr />
            <div
                css={css`
                    display: flex;
                    flex-direction: column;

                    @media only print {
                        margin-top: 40px;
                    }
                `}
            >
                {printPage(expData)}
            </div>
        </div>
    );
};

export { Education };
