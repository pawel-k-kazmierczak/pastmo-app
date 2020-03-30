/** @jsx jsx */
import { css, jsx } from '@emotion/core';
import linkedinIcon from './assets/contact/Linkedin_icon.svg';

const Contact = () => (
    <div>
        <h1>Kontakt</h1>
        <div
            css={css`
                display: flex;
                justify-content: space-around;
                align-items: center;
                flex-wrap: wrap;
            `}
        >
            <a href="https://www.linkedin.com/in/pawe%C5%82-rymsza-a8aa3844/" target="_blank">
                <img src={linkedinIcon} />
            </a>

            <div>Email: pawel.rymsza[at]pastmo.pl</div>
        </div>
    </div>
);
export { Contact };
