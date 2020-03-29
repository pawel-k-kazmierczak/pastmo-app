/** @jsx jsx */
import { css, jsx } from '@emotion/core';
import { useContext } from 'react';
import { ThemeContext } from './App';
import pr from './assets/pr.png';

const Header = () => {
    const theme = useContext(ThemeContext);

    return (
        <header
            className="App-header"
            css={css`
                display: flex;
                align-items: center;
                justify-content: space-around;
                flex-wrap: wrap;
                font-size: calc(10px + 2vmin);
                background-color: ${theme.backgroundColor};
            `}
        >
            <img
                src={pr}
                css={css`
                    height: 80vmin;
                `}
            />
            <div
                css={css`
                    color: ${theme.textColor};
                    text-align: center;
                `}
            >
                <h1>Paweł Rymsza</h1>
                <div>Full Stac Developer</div>
            </div>
        </header>
    );
};

export { Header };
