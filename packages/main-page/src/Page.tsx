/** @jsx jsx */
import { css, jsx } from '@emotion/core';
import { IoIosArrowDown } from 'react-icons/io';

const Page = ({ children, selector }: { children: any; selector: string }) => {
    return (
        <section
            id={selector}
            css={css`
                min-height: 100vh;
                display: flex;
                position: relative;

                & > * {
                    width: 100%;
                    padding: 15px 20px;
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
export { Page };
