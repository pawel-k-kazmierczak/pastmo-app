/** @jsx jsx */
import { css, jsx } from '@emotion/core';
import { useContext } from 'react';
import { ThemeContext } from './App';
import logoBlue from './logo-blue.png';
import logoRed from './logo-red.png';

const Header = () => {
    const theme = useContext(ThemeContext);
    const toggleLayout = () => {
        // setLayout(layout === THEMES.LIGHT ? THEMES.DARK : THEMES.LIGHT);
    };

    return (
        <header
            className="App-header"
            css={css`
                min-height: 100vh;
                display: flex;
                align-items: center;
                justify-content: space-around;
                flex-wrap: wrap;
                font-size: calc(10px + 2vmin);
                background-color: ${theme.BACKGROUND_COLOR};
            `}
        >
            <img src={theme.NAME === 'light' ? logoBlue : logoRed} />
            <div
                css={css`
                    color: ${theme.TEXT_COLOR};
                `}
            >
                {' '}
                Profesjonalne usługi IT
            </div>
        </header>
    );
};

export { Header };
