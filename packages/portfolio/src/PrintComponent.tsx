/** @jsx jsx */
import { css, jsx } from '@emotion/core';
import { useTranslation } from 'react-i18next';
import { Contact } from './Contact';
import { DisplayMode } from './DisplayMode';
import { Education } from './Education';
import { Experience } from './Experience';
import { Header } from './Header';
import { PagePrint } from './PagePrint';
import { Projects } from './Projects';
import { Sidebar } from './Sidebar';
import { Technology } from './Technology';
import { SoftSkills } from './SoftSkills';
import { AditionalSkills } from './AditionalSkills';
import { Certificates } from './Certificates';
import { Summary } from './Summary';
import { Hobby } from './Hobby';

const PrintComponent = () => {
    const { t } = useTranslation();

    return (
        <div
            css={css`
                font-size: 12px;
                line-height: 1.1;
                padding: 0;
                max-width: none;

                @media print {
                    font-size: 12px;
                    line-height: 1.1;
                    -webkit-print-color-adjust: exact;
                    print-color-adjust: exact;
                }
            `}
        >
            {/*
              Main content first in DOM so drag-selection in the center column
              cannot include the sidebar. Visual order keeps sidebar on the left.
            */}
            <div
                css={css`
                    display: flex;
                    flex-direction: row-reverse;
                    align-items: flex-start;
                    width: 100%;
                `}
            >
                <main
                    css={css`
                        width: 68%;
                        max-width: 68%;
                        box-sizing: border-box;
                        padding: 24px 32px;
                        overflow: hidden;
                        word-break: break-word;
                        user-select: text;
                        -webkit-user-select: text;

                        @media print {
                            padding: 24px;
                        }
                    `}
                >
                    <PagePrint newLineAfter={false}>
                        <Summary />
                    </PagePrint>

                    <PagePrint newLineAfter={false}>
                        <Experience mode={DisplayMode.Print} />
                    </PagePrint>

                    <PagePrint newLineAfter={false}>
                        <Education mode={DisplayMode.Print} />
                    </PagePrint>
                    <PagePrint newLineAfter={false}>
                        <Certificates mode={DisplayMode.Print} />
                    </PagePrint>
                    <PagePrint newLineAfter={false}>
                        <Projects mode={DisplayMode.Print} />
                    </PagePrint>

                    <div
                        css={css`
                            position:absolute;
                            bottom:-68pc;
                            padding: 8px 0 0;
                            border-top: 1px solid rgba(0, 0, 0, 0.15);
                            font-size: 9px;
                            line-height: 1;
                            opacity: 0.85;
                            page-break-inside: avoid;
                            break-inside: avoid;
                            page-break-before: avoid;
                            break-before: avoid;
                        `}
                    >
                        {t(
                            'Wyrażam zgodę na przetwarzanie moich danych osobowych zawartych w CV dla potrzeb niezbędnych do realizacji procesu rekrutacji (zgodnie z RODO).',
                        )}
                    </div>
                </main>

                <aside
                    css={css`
                        width: 32%;
                        max-width: 32%;
                        box-sizing: border-box;
                        overflow: hidden;
                        clip-path: inset(0);
                        word-break: break-word;
                        user-select: none;
                        -webkit-user-select: none;
                        -moz-user-select: none;

                        &,
                        & * {
                            user-select: none !important;
                            -webkit-user-select: none !important;
                        }

                        &::selection,
                        & *::selection {
                            background: transparent !important;
                            color: inherit !important;
                        }
                    `}
                >
                    <Sidebar isPrint>
                        <Header mode={DisplayMode.Print} />
                        <Contact mode={DisplayMode.Print} />
                        <AditionalSkills mode={DisplayMode.Print} />
                        <Technology mode={DisplayMode.Print} />
                        <SoftSkills mode={DisplayMode.Print} />
                        <Hobby />
                    </Sidebar>
                </aside>
            </div>
        </div>
    );
};

export { PrintComponent };
