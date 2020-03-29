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
            <div
                css={css`
                    color: ${theme.textColor};
                    text-align: center;
                `}
            >
                <h1>mgr inż. Paweł Rymsza</h1>
                <div>Full Stack Developer</div>
            </div>
            <img
                src={pr}
                css={css`
                    height: 60vmin;
                    border-radius: 50%;
                `}
            />
            <p
                css={css`
                    font-size: 21px;
                `}
            >
                Od kilku lat zajmuję się tworzeniem systemów CRM/ERP. Bardzo duży nacisk kładę na jakość kodu, staram
                się tworzyć odpowiednią ilość testów jednostkowych i integracyjnych. Pracowałem zarówno przy dużych jak
                i przy małych projektach, gdzie dodatkowo zarządzałem pracą zespołu programistów.
            </p>
        </header>
    );
};

export { Header };
