/** @jsx jsx */
import { css, jsx } from '@emotion/core';

import { ColorsVariable, SIDEBAR_BREAKPOINT, SIDEBAR_WIDTH } from './Style';

const Sidebar = ({ isPrint = false, children }: { isPrint?: boolean, children?: React.ReactNode }) => {
    return (
        <aside
            css={css`
                flex: 0 0 ${SIDEBAR_WIDTH};
                width: ${SIDEBAR_WIDTH};
                background-color: ${ColorsVariable.sidebar};
                color: ${ColorsVariable.sidebarText};
                box-sizing: border-box;

                @media (max-width: ${SIDEBAR_BREAKPOINT}) {
                    ${!isPrint ? 'flex-basis: auto; width: 100%;' : ''}
                }

                @media print {
                    float: left;
                    flex: none;
                    width: 32%;
                    overflow: visible;
                    break-inside: auto;
                    page-break-inside: auto;
                    background-color: transparent;
                    border: none;
                    outline: none;
                    box-shadow: none;
                    -webkit-box-decoration-break: clone;
                    box-decoration-break: clone;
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
                        overflow: visible;
                        padding: 24px 18px;
                        -webkit-box-decoration-break: clone;
                        box-decoration-break: clone;
                    }
                `}
            >
                

                

                {children}
            </div>
        </aside>
    );
};

export { Sidebar };
