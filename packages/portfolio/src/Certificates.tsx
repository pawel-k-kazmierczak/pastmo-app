/**@jsx jsx */

import { css, jsx } from '@emotion/core';
import { useTranslation } from 'react-i18next';
import ImageGallery from 'react-image-gallery';
import llm from './assets/certificates/llm.png';
import dwton from './assets/certificates/dwoton-2026.png';
import agenticAI from './assets/certificates/agentic-ai.png';
import { DisplayMode } from './DisplayMode';

interface ProjectType {
    imgs: string[];
    name: string;
    description: string;
    developmentDates: string;
    technology: string;
    repoLink?: string;
    pdfLink: string[];
    login?: string;
    password?: string;
}

const Certificates = ({ mode = DisplayMode.Normal }: { mode?: DisplayMode }) => {
    const isPrinting = mode === DisplayMode.Print;
    const { t, i18n } = useTranslation();

    const CertificatesData: ProjectType[] = [
        {
            name: 'Agentic AI',
            description: t(
                'Zaawansowany kurs dotyczący tworzenia agentów AI, którzy mogą wykonywać złożone zadania autonomicznie. Kurs obejmuje projektowanie, implementację i optymalizację agentów AI, a także tworzenie Leader Boardów umożliwiających porównywanie wyników różnych modeli LLM.',
            ),
            developmentDates: '2026',
            technology: 'WebGl, BabylonJS, Java, Spring Boot',
            imgs: [agenticAI],
            repoLink: '',
            pdfLink: ['agentic-ai.pdf'],
        },
        {
            name: 'DWthon | Software 3.0 (LLM Engineering) program',
            description: t('DWthon miał na celu użycie modelu Bielik w kontekście inżynierii oprogramowania 3.0.'),
            developmentDates: '2025',
            technology: 'WebGl, BabylonJS, Java, Spring Boot',
            imgs: [dwton],
            repoLink: '',
            pdfLink: ['dwton.pdf'],
        },
        {
            name: 'Practical LLM',
            description: t(
                'Praktyczny kurs dotyczący modeli językowych (LLM), koncentrujący się na ich zastosowaniach w rzeczywistych scenariuszach. Kurs obejmował komunikację poprzez API, Structured Output, RAG i integrację z ML.',
            ),
            developmentDates: '2025',
            technology: 'WebGl, BabylonJS, Java, Spring Boot',
            imgs: [llm],
            repoLink: '',
            pdfLink: ['llm.pdf'],
        },
    ];

    const Certificates = CertificatesData.map((data) => {
        const images = data.imgs.map((img) => ({
            original: img,
            thumbnail: img,
        }));

        const links = data.pdfLink.map((link: string) => {
            return (
                <a href={'./' + link} target="_blank" key={link}>
                    {' '}
                    http://pr.pastmo.pl/{link}
                </a>
            );
        });

        return (
            <div key={data.name}>
                {!isPrinting ? (
                    <div
                        css={css`
                            display: flex;
                            flex-direction: column;

                            margin-top: 70px;
                            padding: 10px;

                            -moz-box-shadow: 0px 0px 6px -1px black;
                            -webkit-box-shadow: 0px 0px 6px -1px black;
                            box-shadow: 0px 0px 6px -1px black;
                        `}
                    >
                        <span
                            css={css`
                                text-align: center;
                                padding: 0px 15px;
                                text-transform: uppercase;
                                font-size: 23px;
                            `}
                        >
                            {data.name}
                        </span>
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
                                <ImageGallery items={images} showThumbnails={false} showPlayButton={false} />{' '}
                            </div>
                        </div>{' '}
                        <div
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
                            {' '}
                            <div className="project-row">
                                <div className="label">{t('Opis')}:</div>
                                <div className="value">{data.description}</div>
                            </div>
                            <div className="project-row">
                                <div className="label">Download URL:</div>
                                <div className="value">{links}</div>
                            </div>
                            {data.login && (
                                <div className="project-row">
                                    <div className="label">Login:</div>
                                    <div className="value">{data.login}</div>
                                </div>
                            )}
                            {data.password && (
                                <div className="project-row">
                                    <div className="label">{t('Hasło')}:</div>
                                    <div className="value">{data.password}</div>
                                </div>
                            )}
                        </div>{' '}
                    </div>
                ) : (
                    <div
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
                            <div className="label">{t('Opis')}:</div>
                            <div className="value">{data.description}</div>
                        </div>
                        <div className="project-row">
                            <div className="label">Download URL:</div>
                            <div className="value">{links}</div>
                        </div>
                    </div>
                )}
            </div>
        );
    });

    return (
        <div>
            {' '}
            <h1 className="section-title">{t('Certyfikaty')}</h1>
            <hr />
            <div> {Certificates}</div>
        </div>
    );
};

export { Certificates };
