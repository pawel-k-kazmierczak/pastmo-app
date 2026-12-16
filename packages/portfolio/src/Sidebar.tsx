/** @jsx jsx */
import { css, jsx } from '@emotion/core';

import { ColorsVariable, SIDEBAR_BREAKPOINT, SIDEBAR_WIDTH } from './Style';

const Sidebar = ({ isPrint = false, children }: { isPrint?: boolean, children?: React.ReactNode }) => {
    return (
        <aside
            css={css`
                ${isPrint
                    ? `
                width: 100%;
                min-width: 0;
                overflow: hidden;
                isolation: isolate;
                `
                    : `
                flex: 0 0 ${SIDEBAR_WIDTH};
                width: ${SIDEBAR_WIDTH};
                `}
                background-color: ${ColorsVariable.sidebar};
                color: ${ColorsVariable.sidebarText};
                box-sizing: border-box;

                @media (max-width: ${SIDEBAR_BREAKPOINT}) {
                    ${!isPrint ? 'flex-basis: auto; width: 100%;' : ''}
                }

                @media print {
                    width: 100%;
                    min-width: 0;
                    overflow: hidden;
                    break-inside: auto;
                    page-break-inside: auto;
                    background-color: transparent;
                    border: none;
                    outline: none;
                    box-shadow: none;
                }
            `}
        >
            <div
                css={css`
                    ${!isPrint
                        ? `
                    position: sticky;
                    top: 0;
                    height: 100vh;
                    overflow-y: auto;
                    `
                        : ''}
                    padding: 32px 28px 40px;
                    box-sizing: border-box;

                    @media (max-width: ${SIDEBAR_BREAKPOINT}) {
                        position: relative;
                        height: auto;
                        padding-top: 80px;
                    }

                    @media print {
                        position: static;
                        height: auto;
                        overflow: hidden;
                        padding: 24px 18px;
                        font-size: 12px;
                        line-height: 1;
                    }
                `}
            >
                

                

                {children}
            </div>
        </aside>
    );
};

export { Sidebar };
