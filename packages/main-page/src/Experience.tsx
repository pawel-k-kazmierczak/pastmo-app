/** @jsx jsx */
import { css, jsx } from '@emotion/core';
import arubico from './assets/experience/arubico.jpg';
import betterit from './assets/experience/betterit.png';
import glasso from './assets/experience/glasso.png';
import livespace from './assets/experience/livespace.svg';
import sensortech from './assets/experience/sensortech.png';
import sygnity from './assets/experience/sygnity.svg';
import talentAlpha from './assets/experience/talent-alpha.svg';

interface ExpType {
    date: string;
    company: string;
    logo?: string;
    mainTechnology: string;
    role: string;
    description: string;
}

const expData: ExpType[][] = [
    [
        {
            date: '06.2019 -',
            company: 'Talent Alpha Sp. z o.o.',
            logo: talentAlpha,
            role: 'Frontend Developer',
            mainTechnology: 'Angular, React',
            description: 'Implementacja otrzymanych designów, dbanie o jakość kodu z pomocą testów i core review'
        },
        {
            date: '08.2018 - 08.2019',
            company: 'Livespace Sp. z o.o.',
            logo: livespace,
            role: 'Programista PHP',
            mainTechnology: 'PHP7, Zend Framework 1/3, JQuery, PostgreSQL, Redis, Vagrant, Docker',
            description:
                'Implementacja nowych funkcjonalności zgodnie z wymaganiami biznesowymi, utrzymywanie istniejącego kodu. Integracja z Microsoft Graph i Google Calendar'
        },
        {
            date: '05.2016 -',
            company: 'Grupa Glasso',
            logo: glasso,
            role: 'FullStack Developer',
            mainTechnology:
                'Angular7, PHP5/7, Zend Framework2/3, PostgreSQL, MySQL JavaScript, Jquery, Jasmine, Bootstrap, Karma, Git, Bitbucket, Redis',
            description:
                'Tworzenie dedykowanego systemu CRM/ERP, zarządzanie pracą zespołu programistów, Zend3/Angular7'
        },
        {
            date: '09.2015 - 02.2016',
            company: 'Arubico',
            logo: arubico,
            role: 'Programista PHP/JavaScript',
            mainTechnology: 'JavaScript, PHP, Virtualbox',
            description: 'Tworzenie aplikacji ERP w technologii php/javascript'
        }
    ],
    [
        {
            date: '06.2015 - 09.2016',
            company: 'Mediatech Sp. z o.o.',
            role: 'Programista PHP/JavaScript',
            mainTechnology: 'PHP, JavaScript, JQurey, CSS, HTML, Github, Photoshop',
            description: 'Tworzenie gry przeglądarkowej'
        },
        {
            date: '03.2015 - 07.2015',
            company: 'BetterIT',
            logo: betterit,
            role: 'Programista PHP/JavaScript',
            mainTechnology: 'PHP, JavaScript, JQurey, CSS, HTML',
            description: 'Tworzenie stron opartych na Wordpresie. Integracja systemów SuiteCRM, Redmine'
        },
        {
            date: '07.2013 - 11.2014',
            company: 'Sygnity',
            logo: sygnity,
            role: 'Programista JEE',
            mainTechnology: 'JEE, PrimeFace, Weblogic, SVN',
            description: 'programista JEE- tworzenie systemu bankowości elektronicznej'
        },
        {
            date: '07.2013 - 11.2014',
            company: 'SensorTech SA',
            logo: sensortech,
            role: 'Projektant Układów Elektroniki',
            mainTechnology: 'C, C++, Eagle',
            description:
                'Tworzenie aplikacji na sterowniki cyfrowe. Tworzenie aplikacji desktopowych wspomagających działanie produkcji. Tworzenie makiet testowych'
        }
    ]
];

const printPage = (pageData: ExpType[]) =>
    pageData.map(exp => (
        <div
            css={css`
                display: flex;
                @media print {
                    page-break-after: always;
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
                    <p
                        css={css`
                            max-width: 600px;
                        `}
                    >
                        {exp.description}
                    </p>
                </div>
            </div>
        </div>
    ));

const Experience = () => {
    const data1 = expData.map(page => (
        <div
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
    const data2 = printPage(expData[1]);
    return (
        <div>
            <h1 className="section-title">Doświadczenie</h1>
            <hr />
            {data1}
        </div>
    );
};

export { Experience };
