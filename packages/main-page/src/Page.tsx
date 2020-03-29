/** @jsx jsx */
import { css, jsx } from '@emotion/core';

const Page = ({ children, selector }: { children: any; selector: string }) => {
    return (
        <section
            id={selector}
            css={css`
                min-height: 100vh;
                display: flex;

                & > * {
                    width: 100%;
                }
            `}
        >
            {children}
        </section>
    );
};
export { Page };
