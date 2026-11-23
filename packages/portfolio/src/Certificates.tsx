/**@jsx jsx */

import { css, jsx } from '@emotion/core';
import { useTranslation } from 'react-i18next';
import ImageGallery from 'react-image-gallery';
import llm from './assets/certificates/llm.png';
import dwthon from './assets/certificates/dwothon-2026.png';
import agenticAI from './assets/certificates/agentic-ai.png';
import dwthonMemory from './assets/certificates/dwthon-memory.png';
import dwthonTools from './assets/certificates/dwthon-tools.png';
import { DisplayMode } from './DisplayMode';
import { FiAward } from 'react-icons/fi';
import { SectionHeader } from './SectionHeader';
import { useAnonymous } from './useAnonymous';

interface ProjectType {
    imgs: string[];
    name: string;
    description: string;
    pdfLink: string[];
}

const Certificates = ({ mode = DisplayMode.Normal }: { mode?: DisplayMode }) => {
    const isPrinting = mode === DisplayMode.Print;
    const anonymous = useAnonymous();
    const { t, i18n } = useTranslation();

    const CertificatesData: ProjectType[] = [
        {
            name: 'Agentic AI',
            description: t(
                'Zaawansowany kurs dotyczący tworzenia agentów AI, którzy mogą wykonywać złożone zadania autonomicznie. Kurs obejmuje projektowanie, implementację i optymalizację agentów AI, a także tworzenie Leader Boardów umożliwiających porównywanie wyników różnych modeli LLM.',
            ),
            imgs: [agenticAI],
            pdfLink: ['agentic-ai.pdf'],
        },
        {
            name: 'Practical LLM',
            description: t(
                'Praktyczny kurs dotyczący modeli językowych (LLM), koncentrujący się na ich zastosowaniach w rzeczywistych scenariuszach. Kurs obejmował komunikację poprzez API, Structured Output, RAG i integrację z ML.',
            ),
            imgs: [llm],
            pdfLink: ['llm.pdf'],
        },
        {
            name: 'DWthon | Software 3.0- seria kilkudniowych eventów',
            description: t(
                'Program Software 3.0: LLM Engineering (model Bielik), Agent Memory (produkcyjne agenty z pamięcią trwałą) oraz Agent Tools (godni zaufania agenci AI poza promptami i demonstracjami MCP).',
            ),
            imgs: [dwthonTools, dwthonMemory, dwthon],
            pdfLink: ['dwthon-tools_08-2026.pdf', 'dwthon-memory_07-2026.pdf', 'dwthon-2026.pdf'],
        },
    ];

    if (isPrinting) {
        return (
            <div>
                <SectionHeader>
                    <FiAward />
                    {t('Certyfikaty')}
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
                    {CertificatesData.map((data) => (
                        <li key={data.name}>
                            <strong>{data.name}</strong>
                            <ul>
                                <li>
                                    {data.description}
                                    {!anonymous && data.pdfLink.length > 0 ? ':' : ''}
                                    {!anonymous && data.pdfLink.length > 0 && (
                                        <ul>
                                            {data.pdfLink.map((link) => (
                                                <li key={link}>
                                                    <a href={'./' + link} target="_blank" rel="noopener noreferrer">
                                                        http://pr.pastmo.pl/{link}
                                                    </a>
                                                </li>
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
                        {!anonymous && (
                            <div className="project-row">
                                <div className="label">Download URL:</div>
                                <div className="value">{links}</div>
                            </div>
                        )}
                    </div>{' '}
                </div>
            </div>
        );
    });

    return (
        <div>
            <div>
                <h1 className="section-title">{t('Certyfikaty')}</h1>
                <hr />
            </div>
            <div> {Certificates}</div>
        </div>
    );
};

export { Certificates };
