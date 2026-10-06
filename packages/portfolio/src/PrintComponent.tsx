/** @jsx jsx */
import { css, jsx } from '@emotion/core';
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
    return (
        <div
            css={css`
                        display: flex;
                        align-items: stretch;
                        padding: 0;
                        max-width: none;

                        @media print {
                            display: block;
                            -webkit-print-color-adjust: exact;
                            print-color-adjust: exact;
                            -webkit-box-decoration-break: clone;
                            box-decoration-break: clone;

                            &::after {
                                content: '';
                                display: table;
                                clear: both;
                            }
                        }
                    `}
        >
            <Sidebar isPrint>
                    <Header  mode={DisplayMode.Print} />
                    <Contact mode={DisplayMode.Print} />
                    <AditionalSkills mode={DisplayMode.Print} />
                    <Technology mode={DisplayMode.Print} />
                    <SoftSkills mode={DisplayMode.Print} />
                    <Hobby />

            </Sidebar>
            <div
                css={css`
                            flex: 1;
                            min-width: 0;
                            padding: 24px 32px;
                            box-sizing: border-box;

                            @media print {
                                margin-left: 32%;
                                width: 68%;
                                padding: 24px;
                                border: none;
                                box-shadow: none;
                                -webkit-box-decoration-break: clone;
                                box-decoration-break: clone;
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
            
            </div>
        </div>
    );
};

export { PrintComponent };
