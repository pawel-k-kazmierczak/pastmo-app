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
        <div>
            <SectionHeader>
                <FiMessageSquare />
                {t('Podsumowanie')}
            </SectionHeader>
            <div
                css={css`
                    font-size: 15px;    

                    p {
                        margin: 0 0 8px;
                    }
                `}
            >
                <p>
                    {t('Full-Stack Developer zorientowany na architekturę i innowacje produktowe.')}
                    <div>{years}
                    {t(' lat w software. Łączę pragmatyzm techniczny z biznesowym spojrzeniem na produkt.')}</div>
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
                        'Empatyczny Strateg. Fireman w projektach kryzysowych. Po pracy: hodowca grzybów i winiarz.',
                    )}
                </p>
            </div>
        </div>
    );
};

export { Summary };
