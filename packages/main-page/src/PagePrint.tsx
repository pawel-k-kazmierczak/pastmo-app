/** @jsx jsx */
import { css, jsx } from '@emotion/core';

const PagePrint = ({ children }: { children: any }) => {
    return (
        <section
            css={css`
                display: flex;
                position: relative;
                page-break-after: always;

                hr {
                    margin-bottom: 50px;
                }

                & > * {
                    width: 100%;
                    padding: 20px 50px;
                    margin: 0 auto;
                    min-height: calc(100vh - 70px);
                }
            `}
        >
            {children}
        </section>
    );
};
export { PagePrint };
