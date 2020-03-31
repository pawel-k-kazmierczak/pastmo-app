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
            padding-top:70px;

            background-color: $ {
                theme.backgroundColor
            }

            ;
            `}
        >
            <div
                css={css` color: $ {
                theme.textColor
            }

            ;
            text-align: center;
            `}
            >
                <h1>mgr inż. Paweł Rymsza</h1> <div>Full Stack Developer</div>
            </div>
            <img
                src={pr}
                css={css`
                    width: 60vmin;
                    height: 60vmin;
                    object-fit: cover;
                    object-position: 0 10%;
                    border-radius: 50%;
                `}
            />
            <p
                css={css`
                    font-size: 21px;
                `}
            >
                <div>Jestem absolwentem studiów magisterskich na wydziale Elektroniki Politechniki Wrocławskiej.</div>
                <div>
                    Od 7 lat zajmuję się programowaniem, a w głównej mierze tworzeniem systemów CRM/ERP, które
                    szczególnie mnie interesują. Niemniej jednak uczestniczyłem również w realizacji innego typu
                    projektów, od prostych stron internetowych aż do dużych aplikacji biznesowych.
                </div>
            </p>
        </header>
    );
};

export { Header };
