/** @jsx jsx */
import { css, jsx } from '@emotion/core';
import { useTranslation } from 'react-i18next';
import { FiBriefcase } from 'react-icons/fi';
import arubico from './assets/experience/arubico.jpg';
import betterit from './assets/experience/betterit.png';
import backbase from './assets/experience/backbase.svg';
import bnyMellon from './assets/experience/bny-mellon.svg';
import glasso from './assets/experience/glasso.png';
import livespace from './assets/experience/livespace.svg';
import sensortech from './assets/experience/sensortech.png';
import sygnity from './assets/experience/sygnity.svg';
import talentAlpha from './assets/experience/talent-alpha.svg';
import hsbc from './assets/experience/hsbc-logo.svg';
import devqube from './assets/experience/devqube.svg';
import { DisplayMode } from './DisplayMode';
import { SectionHeader } from './SectionHeader';

interface ExpType {
    date: string;
    company: string;
    logo?: string;
    mainTechnology: string;
    role: string;
    description: string[];
}

const printPage = (pageData: ExpType[]) =>
    pageData.map((exp) => (
        <div
            css={css`
                display: flex;
                @media print {
                    page-break-after: avoid;
                }
            `}
            key={exp.company}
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
                        height: 50px;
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
                        {exp.role}
                    </span>
                    <p
                        css={css`
                            max-width: 600px;
                        `}
                    >
                        {exp.mainTechnology}
                    </p>
                    {exp.description.length > 0 && (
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
                    )}
                </div>
            </div>
        </div>
    ));

const Experience = ({ mode = DisplayMode.Normal }: { mode?: DisplayMode }) => {
    const isPrinting = mode === DisplayMode.Print;
    const { t } = useTranslation();

    const expData: ExpType[][] = [
        [
            {
                date: '09.2026 -',
                company: 'Devqube Sp. z o.o.',
                logo: devqube,
                role: 'Senior Fullstack Developer',
                mainTechnology: 'Angular, Signal Forms, RxJS, PHP, Symfony, Docker, Cursor/Grok Build, Figma',
                description: [
                    t('Projekt dla sektora publicznego'),
                    t('Konsultowałem wymagania biznesowe z przedstawicielami klienta'),
                    t('Utworzyłem standard działania formularzy'),
                    t('Ulepszyłem deployment aplikacji'),
                ],
            },
            {
                date: '08.2024 - 08.2026',
                company: 'Backbase',
                logo: backbase,
                role: 'Senior Frontend Developer',
                mainTechnology: 'Angular, RxJS, Backbase Libraries, Github Copilot, Cursor/Grok Build, Figma',
                description: [
                    t('Realizowałem projekty w międzynarodowych zespołach z ludźmi z USA, Kanady, Meksyku, Holandii, Kolumbii, Polski, Ukrainy, Indii, Angoli i Zimbabwe'),
                    t('Zespół liczył ok 30 osób: BE, FE, QA, PM, BA, UX plus osoby po stronie klienta'),
                    t('Konsultowałem wymagania biznesowe z przedstawicielami klienta z USA i Angoli'),
                    t('Przygotowałem PoC użycia feature flag w celu uniknięcia konfliktów przy mergowaniu dwóch branchy rozwijanych równolegle'),
                    t('Byłem doceniany przez przedstawicieli klienta za dokładność i zaangażowanie w rozwiązywanie problemów'),
                    t('Dwa projekty wdrożone zgodnie z harmonogramem'),
                ],
            },
            {
                date: '12.2021 - 07.2024',
                company: 'HSBC',
                logo: hsbc,
                role: 'Senior Frontend Developer',
                mainTechnology: 'Angular, RxJS, GCP, Java, Spring, Jenkins, Balsamiq Wireframes',
                description: [
                    t('Wdrożyłem testy automatyczne i skonfigurowałem CI/CD'),
                    t('Migrowałem stare aplikacje w COBOLu do Java/Angular'),
                    t('Brałem udział w tworzeniu systemu do obsługi GDPR, umożliwiającym Bankowi zarządzanie danymi klientów w różnych wewnętrznych systemach'),
                    t('Pracowałem w międzynarodowym zespole z ludźmi z Polski, Indii i Niemiec'),
                    t('Zespół liczył ok 6 osób: BE, FE, BA, Scrum Master'),
                    t('Z mojej inicjatywy zebrałem wymagania biznesowe i wdrożyłem z zespołem konkretne rozwiązanie w ciągu 2 miesięcy'),
                ],
            },
            {
                date: '06.2020 - 11.2021',
                company: 'BNY Mellon',
                logo: bnyMellon,
                role: 'Senior Frontend Developer',
                mainTechnology: 'Angular, AngularJS, SystemJS, RxJS, Webpack, NgRx, Microfrontends',
                description: [
                    t('Utworzyłem strategię migracji starej aplikacji hybrydowej (AngularJS/Angular) na nowszą z wykorzystaniem Mikrofrondu'),
                    t('Tworzyłem bibliotekę dla aplikacji angularowych'),
                    t('Pracowałem w międzynarodowym zespole z ludźmi z Polski, Ukrainy, Indii i USA'),
                    t('Zespół liczył ok 2-3 osoby: FE plus BA'),
                ],
            },
            {
                date: '06.2019 - 04.2020',
                company: 'Talent Alpha Sp. z o.o.',
                logo: talentAlpha,
                role: 'Frontend Developer',
                mainTechnology: 'Angular, RxJS, Webpack, NgRx, React',
                description: [
                    t('Pracowałem w międzynarodowym zespole z ludźmi z Polski i Anglii'),
                    t('Zespół liczył ok 7 osób: BE, FE, UX, PM, BA'),
                ],
            },
        ],
        [
            {
                date: '08.2018 - 08.2019',
                company: 'Livespace Sp. z o.o.',
                logo: livespace,
                role: t('Programista PHP'),
                mainTechnology: 'PHP7, Zend Framework 1/3, JQuery, PostgreSQL, Redis, Vagrant, Docker',
                description: [
                    t('Wdrożyłem testy automatyczne w projekcie, co pozwoliło szybciej wykrywać błędy i zabezpieczyć się przed powrotem istniejących.'),
                    t('Zintegrowałem aplikację z Microsoft Graph i Google Calendar'),
                    t('Zespół liczył ok 8 osób: BE, PM, BA'),
                ],
            },
            {
                date: '05.2016 - 03.2020',
                company: t('Grupa Glasso'),
                logo: glasso,
                role: 'FullStack Developer',
                mainTechnology:
                    'Angular7, PHP5/7, Zend Framework2/3, PostgreSQL, MySQL JavaScript, JQuery, Jasmine, Bootstrap, Karma, Git, Bitbucket, Redis',
                description: [
                    t('Przepisałem częściowo zaimplementowany projekt'),
                    t('Umożliwiłem sprawne zarządzanie stanami magazynowymi'),
                    t('Zbudowałem własny zespół liczący maksymalnie 3 osoby'),
                    t('Zoptymalizowałem działanie aplikacji — 10-krotne przyspieszenie działania stanów magazynowych'),
                    t('Aplikacja posiadała ok 1500 testów po stronie BE, co pozwoliło naszybkie wykrywanie błędów i odważne refaktoryzowanie kodu, plus np. zmianę bazy danych z MySQL na PostgreSQL'),
                ],
            },
            {
                date: '09.2015 - 02.2016',
                company: 'Arubico',
                logo: arubico,
                role: t('Programista PHP/JavaScript'),
                mainTechnology: 'JavaScript, PHP, Virtualbox',
                description: [
                    t('Utrzymywałem istniejącą aplikację dodając nowe funkcjonalności i poprawiając błędy'),
                    t('Pracowałem samodzielnie, konsultując się z właścicielem firmy'),
                ],
            },
            {
                date: '06.2015 - 09.2016',
                company: 'Mediatech Sp. z o.o.',
                role: t('Programista PHP/JavaScript'),
                mainTechnology: 'PHP, JavaScript, JQurey, CSS, HTML, Github, Photoshop, Wordpress',
                description: [
                    t('Utworzyłem grę polegającą na zaznaczaniu punktów na obrazku wraz z obsługą płatności i panelem administratora'),
                    t('Pracowałem samodzielnie, konsultując się z przedstawicielem firmy'),
                ],
            },
            
        ],
        [
            {
                date: '03.2015 - 07.2015',
                company: 'BetterIT',
                logo: betterit,
                role: t('Programista PHP/JavaScript'),
                mainTechnology: 'PHP, JavaScript, JQurey, CSS, HTML',
                description:[ 
                    t('Tworzyłem strony oparte na Wordpressie. Instalowałem systemy SuiteCRM, Redmine na infrastrukturze klienta'),
                    t('Pracowałem samodzielnie, konsultując się z właścicielem firmy'),],
            },
            {
                date: '07.2013 - 11.2014',
                company: 'Sygnity',
                logo: sygnity,
                role: t('Programista JEE'),
                mainTechnology: t('JEE, PrimeFace, Weblogic, SVN'),
                description: [
                    t('Tworzyłem system bankowości elektronicznej dla Narodowego Banku Polskiego'),
                    t('Zespół liczył ok 40 osób: BE, PM, BA, QA'),
                ],
            },
            {
                date: '05.2012 - 03.2013',
                company: 'SensorTech SA',
                logo: sensortech,
                role: t('Projektant Układów Elektroniki'),
                mainTechnology: 'C, C++, Eagle',
                description: [
                    t('Tworzyłem aplikację sterownika klimatyzacji'),
                    t('Tworzyłem aplikacje desktopowe wspomagające działanie produkcji'),
                    t('Tworzyłem makiety przyspieszające wgrywanie programu na mikrosterowniki'),
                    t('Zespół liczył ok 5 osób'),
                ],
            },
        ],
    ];

    if (isPrinting) {
        const allExperience = expData.flat();

        return (
            <div>
                <SectionHeader>
                    <FiBriefcase />
                    {t('Doświadczenie')}
                </SectionHeader>
                <ul
                    css={css`
                        margin: 0;
                        padding-left: 18px;
                        list-style-type: square;
                        font-size: 12px;
                        line-height: 1;

                        > li {
                            margin-bottom: 6px;
                            break-inside: avoid;
                            page-break-inside: avoid;
                        }

                        ul {
                            margin: 2px 0 0;
                            padding-left: 22px;
                            list-style-type: circle;
                        }

                        ul ul {
                            list-style: none;
                            padding-left: 16px;
                        }

                        ul ul li {
                            position: relative;
                            margin-bottom: 0;
                        }

                        ul ul li::before {
                            content: '-';
                            position: absolute;
                            left: -14px;
                        }
                    `}
                >
                    {allExperience.map((exp) => (
                        <li
                            key={`${exp.company}-${exp.date}`}
                            css={
                                exp.company === 'BetterIT'
                                    ? css`
                                          padding-top: 20px;
                                      `
                                    : undefined
                            }
                        >
                            <strong>
                                {exp.role} ({exp.date}) - {exp.company}
                            </strong>
                            <ul>
                                <li>
                                    {exp.mainTechnology}
                                    {exp.description.length > 0 ? ':' : ''}
                                    {exp.description.length > 0 && (
                                        <ul>
                                            {exp.description.map((item, index) => (
                                                <li key={index}>{item}</li>
                                            ))}
                                        </ul>
                                    )}
                                </li>
                            </ul>
                        </li>
                    ))}
                </ul>
            </div>
        );
    }

    const data1 = expData.map((page, index) => (
        <div
            key={index}
            css={css`
                display: flex;
                flex-direction: column;

                @media only print {
                    margin-top: 40px;
                    page-break-after: always;
                }
            `}
        >
            {printPage(page)}
        </div>
    ));

    return (
        <div
            css={css`
                page-break-after: always;
            `}
        >
            <h1 className="section-title">{t('Doświadczenie')}</h1>
            <hr />
            {data1}
        </div>
    );
};

export { Experience };
