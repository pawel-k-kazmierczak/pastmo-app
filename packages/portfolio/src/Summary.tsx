/** @jsx jsx */
import { css, jsx } from '@emotion/core';
import { useTranslation } from 'react-i18next';
import { FiMessageSquare } from 'react-icons/fi';
import { SectionHeader } from './SectionHeader';

const Summary = () => {
    const { t } = useTranslation();

    const dateStart = new Date('01-05-2012');
    const now = new Date();

    const years = Math.floor((now.getTime() - dateStart.getTime()) / (1000 * 60 * 60 * 24 * 365));

    return (
        <div
            css={css`
                max-width: 100%;
                overflow: hidden;
                isolation: isolate;
            `}
        >
            <SectionHeader>
                <FiMessageSquare />
                {t('Podsumowanie')}
            </SectionHeader>
            <div
                css={css`
                    font-size: 15px;
                    max-width: 100%;

                    p {
                        margin: 0 0 8px;
                    }

                    @media print {
                        font-size: 12px;
                        line-height: 1;

                        p {
                            margin: 0 0 4px;
                        }
                    }
                `}
            >
                <p>
                    {t('Full-Stack Developer zorientowany na architekturę i innowacje produktowe.')}{' '}
                    <span>
                        {years}
                        {t(' lat w software.')}
                        <br />
                        {t('Łączę pragmatyzm techniczny z biznesowym spojrzeniem na produkt.')}
                    </span>
                </p>
                <p>
                    {t(
                        'Bankowość i CRM/ERP produkcyjny: skala enterprise. Aplikacje oparte o LLM. Rekrutacja i mentoring juniorów — dzielenie się wiedzą w zespole (prezentacje, strony Confluence).',
                    )}
                </p>
                <p>
                    {t(
                        'Specjalizuję się w projektowaniu systemów od zera, optymalizacji wąskich gardeł oraz szybkim prototypowaniu (PoC). Równocześnie buduję solidne, otestowane rozwiązania. ',
                    )}
                </p>
                <p>
                    {t(
                        'Empatyczny Strateg. Fireman w projektach kryzysowych.',
                    )}
                </p>
            </div>
        </div>
    );
};

export { Summary };
