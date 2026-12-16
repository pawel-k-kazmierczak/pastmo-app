/** @jsx jsx */
import { css, jsx } from '@emotion/core';
import { ReactNode } from 'react';

const SectionHeader = ({ children }: { children: ReactNode }) => {
    return (
        <div
            css={css`
                display: flex;
                align-items: center;
                gap: 8px;
                font-weight: 700;
                width: 100%;
                padding-bottom: 6px;
                border-bottom: 1px solid currentColor;
                margin-bottom: 20px;
                font-size: 22px;
                box-sizing: border-box;

                @media print {
                    margin-bottom: 8px;
                    font-size: 14px;
                    line-height: 1;
                }
            `}
        >
            {children}
        </div>
    );
};

export { SectionHeader };
