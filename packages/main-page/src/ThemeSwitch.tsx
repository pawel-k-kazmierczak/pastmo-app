/** @jsx jsx */
import { css, jsx } from '@emotion/core';
import { useContext } from 'react';
import { ThemeContext } from './App';
import { COLORS, Theme } from './Colors';

const ThemeSwitch = ({ onThemeChange }: { onThemeChange: (theme: Theme) => void }) => {
    const theme = useContext(ThemeContext);

    const toggleLayout = () => {
        onThemeChange(theme === COLORS.light ? COLORS.dark : COLORS.light);
    };

    return (
        <div
            css={css`
                position: absolute;
                right: 0;
                cursor: pointer;
                font-size: 10px;
                color: ${theme.TEXT_COLOR};
            `}
            onClick={toggleLayout}
        >
            change layout
        </div>
    );
};

export { ThemeSwitch };
