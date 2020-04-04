/**@jsx jsx */

import { css, jsx } from '@emotion/core';
import { useTranslation } from 'react-i18next';
import ImageGallery from 'react-image-gallery';
import creminiFaktury from './assets/projects/cremini-faktury.png';
import creminiKalendarz from './assets/projects/cremini-kalendarz.png';
import creminiKlienci from './assets/projects/cremini-klienci1.png';
import creminiPoczta from './assets/projects/cremini-poczta2.png';
import creminiPulpit from './assets/projects/cremini-pulpit.png';
import creminiZlecenia from './assets/projects/cremini-zleceniab.png';
import podejmijdecyzje3 from './assets/projects/podejmijdecyzje-opis.png';
import podejmijdecyzje2 from './assets/projects/podejmijdecyzje-z wynikiem.png';
import podejmijdecyzje from './assets/projects/podejmijdecyzje.png';
import { DisplayMode } from './DisplayMode';

interface ProjectType {
    imgs: string[];
    name: string;
    technology: string;
    repoLink?: string;
    demoLink: string;
    login: string;
    password: string;
}

const Projects = ({ mode = DisplayMode.Normal }: { mode?: DisplayMode }) => {
    const isPrinting = mode === DisplayMode.Print;
    const { t, i18n } = useTranslation();

    const projectsData: ProjectType[] = [
        {
            name: t('Podejmij Decyzje'),
            technology: 'PHP, Zend3, JQuery',
            imgs: [podejmijdecyzje, podejmijdecyzje2, podejmijdecyzje3],
            repoLink: 'https://bitbucket.org/pastmo/podejmij-decyzje',
            demoLink: 'http://podejmijdecyzje.pastmo.pl/',
            login: 'test@pastmo.pl',
            password: 'testoweKonto654!'
        },

        {
            name: 'Cremini',
            technology: 'PHP, Zend3, JQuery',
            imgs: [creminiPulpit, creminiPoczta, creminiKalendarz, creminiZlecenia, creminiKlienci, creminiFaktury],
            repoLink: 'https://bitbucket.org/pastmo/cremini',
            demoLink: 'http://cremini.pastmo.pl/',
            login: 'test@pastmo.pl',
            password: 'testoweKonto76!'
        }
    ];

    const projects = projectsData.map(data => {
        const images = data.imgs.map(img => ({
            original: img,
            thumbnail: img
        }));

        return (
            <div>
                {!isPrinting ? (
                    <div
                        key={data.name}
                        css={css`
                            display: flex;
                            flex-direction: column;

                            margin-top: 120px;

                            &:first-of-type {
                                margin-bottom: 100px;
                            }
                        `}
                    >
                        {' '}
                        <div
                            css={css`
                                margin-bottom: 30px;
                                display: flex;
                                justify-content: center;
                            `}
                        >
                            {' '}
                            <span>
                                <a href={data.demoLink} target="_blank">
                                    {' '}
                                    {data.demoLink}
                                </a>
                                <small
                                    css={css`
                                        font-size: 12px;
                                    `}
                                >
                                    ({t('Konto demo')}: login: {data.login} {t('hasło')}: {data.password})
                                </small>
                                <a href={data.repoLink} target="_blank">
                                    {' '}
                                    {t('Repozytorium')}
                                </a>
                            </span>{' '}
                        </div>{' '}
                        <div
                            css={css`
                                @media (min-width: 1200px) {
                                    .image-gallery-left-nav {
                                        left: -80px;
                                    }

                                    .image-gallery-right-nav {
                                        right: -80px;
                                    }
                                }
                            `}
                        >
                            <div
                                css={css`
                                    width: 80%;
                                    margin: 0 auto;

                                    @media (max-width: 400px) {
                                        width: 100%;
                                    }
                                `}
                            >
                                <ImageGallery items={images} showThumbnails={false} />{' '}
                            </div>
                        </div>{' '}
                    </div>
                ) : (
                    <div
                        key={data.name}
                        css={css`
                            display: flex;
                            flex-direction: column;
                            margin-bottom: 30px;

                            .project-row {
                                display: flex;

                                .label {
                                    flex: 0.3;
                                }

                                .value {
                                    flex: 0.7;
                                }
                            }
                        `}
                    >
                        <h4>{data.name}</h4>
                        <div className="project-row">
                            <div className="label">{t('Repozytorium')}:</div>
                            <div className="value">
                                <a href={data.repoLink} target="_blank">
                                    {data.repoLink}
                                </a>
                            </div>
                        </div>
                        <div className="project-row">
                            <div className="label">Demo:</div>
                            <div className="value">
                                <a href={data.demoLink} target="_blank">
                                    {data.demoLink}
                                </a>
                            </div>
                        </div>
                        <div className="project-row">
                            <div className="label">Login:</div>
                            <div className="value">{data.login}</div>
                        </div>
                        <div className="project-row">
                            <div className="label">{t('Hasło')}:</div>
                            <div className="value">{data.password}</div>
                        </div>
                    </div>
                )}
            </div>
        );
    });

    return (
        <div>
            {' '}
            <h1 className="section-title">{t('Przykładowe Projekty')}</h1>
            <hr />
            <div> {projects}</div>
        </div>
    );
};

export { Projects };
