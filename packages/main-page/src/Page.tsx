/** @jsx jsx */
import { css, jsx } from '@emotion/core';
import { IoIosArrowDown } from 'react-icons/io';

const StandarSectionMaxWith = '1100px';
const Page = ({
    children,
    selector,
    marginBottom = '150px'
}: {
    children: any;
    selector: string;
    marginBottom?: string;
}) => {
    return (
        <section
            id={selector}
            css={css`
                margin-bottom: ${marginBottom};
                display: flex;
                position: relative;

                & > * {
                    width: 100%;
                    padding: 33px 20px;
                    margin: 0 auto;
                    max-width: ${StandarSectionMaxWith};
                }
            `}
        >
            {children}
            {false && (
                <div
                    css={css`
                        position: absolute;
                        display: flex;
                        bottom: 0;
                        justify-content: center;
                    `}
                >
                    <span>
                        <IoIosArrowDown />
                    </span>
                </div>
            )}
        </section>
    );
};
export { Page, StandarSectionMaxWith };
