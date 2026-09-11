/** @jsx jsx */
import { css, jsx } from '@emotion/core';

const PagePrint = ({ children, newLineAfter = true }: { children: any; newLineAfter?: boolean }) => {
    return (
        <section
            css={css`
                display: block;
                position: relative;

                padding-bottom: 24px;
                page-break-after: ${newLineAfter ? 'always' : 'auto'};
                break-inside: auto;
                page-break-inside: auto;

                hr {
                    margin-bottom: 50px;
                }

                & > * {
                    width: 100%;
                    margin: 0 auto;
                    min-height: ${newLineAfter ? 'calc(100vh - 70px)' : 'none'};
                }

                h1{
                    margin-top: 0;
                }
            `}
        >
            {children}
        </section>
    );
};
export { PagePrint };
