/** @jsx jsx */
import { css, jsx } from '@emotion/core';
import { ReactNode } from 'react';
import { ColorsVariable } from './Style';

const SidebarHeader = ({ children }: { children: ReactNode }) => {
    return (
        <div
            css={css`
                display: flex;
                align-items: center;
                gap: 8px;
                font-weight: 700;
                font-size: 16px;
                margin: 28px 0 8px;

                @media print {
                    margin: 14px 0 4px;
                    font-size: 12px;
                    line-height: 1;
                }
                padding-bottom: 6px;
                border-bottom: 1px solid ${ColorsVariable.sidebarText};
                break-after: avoid;
                page-break-after: avoid;
            `}
        >
            {children}
        </div>
    );
};

export { SidebarHeader };
