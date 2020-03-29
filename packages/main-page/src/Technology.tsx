/**@jsx jsx */
import { css, jsx } from '@emotion/core';
import { useContext } from 'react';
import { ThemeContext } from './App';

const Technology = () => {
    const theme = useContext(ThemeContext);

    return (
        <div
            css={css`
                background-color: ${theme.backgroundColor2};
            `}
        >
            Technology
        </div>
    );
};

export { Technology };
