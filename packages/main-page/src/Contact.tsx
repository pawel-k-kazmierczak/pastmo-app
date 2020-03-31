/** @jsx jsx */
import { css, jsx } from '@emotion/core';
import linkedinIcon from './assets/contact/Linkedin_icon.svg';

const Contact = () => (
    <div
        css={css`
            min-height: calc(100vh - 210px);
        `}
    >
        <h1 className="section-title">Kontakt</h1>
        <hr />
        <div
            css={css`
                display: flex;
                justify-content: space-around;
                align-items: center;
                flex-wrap: wrap;
            `}
        >
            <div>
                <a href="https://www.linkedin.com/in/pawe%C5%82-rymsza-a8aa3844/" target="_blank">
                    <img src={linkedinIcon} />
                </a>
            </div>
            <div>
                Email: <a href="mailto:pr@pastmo.pl">pr@pastmo.pl</a>
            </div>
        </div>
    </div>
);
export { Contact };
