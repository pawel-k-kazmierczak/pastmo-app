/** @jsx jsx */
import { css, jsx } from '@emotion/core';
import { IoIosArrowDown } from 'react-icons/io';

const StandarSectionMaxWith = '1100px';
const Page = ({ children, selector }: { children: any; selector: string }) => {
    return (
        <section
            id={selector}
            css={css`
                margin-bottom: 150px;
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
