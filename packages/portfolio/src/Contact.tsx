/** @jsx jsx */
/** @jsxFrag Fragment */
import { css, jsx } from '@emotion/core';
import { Fragment } from 'react';
import { useTranslation } from 'react-i18next';
import { useSearchParams } from 'react-router-dom';
import { DisplayMode } from './DisplayMode';
import linkedinIcon from './assets/contact/Linkedin_icon.svg';
import { ColorsVariable } from './Style';
import { FiGlobe, FiMail, FiPhone } from 'react-icons/fi';
import { FaLinkedin } from 'react-icons/fa';
import { SidebarHeader } from './SidebarHeader';
import { Page } from './Page';
import { useAnonymous } from './useAnonymous';

const Contact = ({ mode = DisplayMode.Normal }: { mode?: DisplayMode }) => {
    const isPrinting = mode === DisplayMode.Print;
    const anonymous = useAnonymous();

    const linkedin = 'https://www.linkedin.com/in/pawel-rymsza/';
    const portfolio = 'http://pr.pastmo.pl';
    const email = 'pr@pastmo.pl';
    const [searchParams] = useSearchParams();
    const { t } = useTranslation();

    const phone = searchParams.get('phone');

    if (anonymous) {
        return null;
    }

    const contactRow = css`
    display: flex;
    align-items: flex-start;
    gap: 10px;
    margin: 10px 0;
    font-size: 14px;
    line-height: 1.4;
    word-break: break-word;

    a {
        color: ${ColorsVariable.sidebarText};
    }

    svg {
        flex-shrink: 0;
        margin-top: 2px;
    }
`;

const rowColumn = css`
flex-direction: column;

display: flex;
align-items: flex-start;
gap: 10px;
margin: 10px 0;
font-size: 14px;
line-height: 1.4;
word-break: break-word;

a {
    color: ${ColorsVariable.sidebarText};
}

svg {
    flex-shrink: 0;
    margin-top: 2px;
}
`;

    return (
        <div>

            {!isPrinting ? (
                <div>
                    <h1 className="section-title">{t('Kontakt')}</h1>
                    <hr />
                    <div
                        css={css`
                        display: flex;
                        justify-content: space-around;
                        align-items: center;

                        @media print {
                            flex-direction: column;
                            align-items: start;
                        }
                    `}
                    >
                        <div
                            css={css`
                            margin-bottom: 50px;
                        `}
                        >
                            <a href={linkedin} target="_blank">
                                <img
                                    src={linkedinIcon}
                                    css={css`
                                    @media print {
                                        max-width: 70px;
                                    }
                                `}
                                />
                            </a>
                        </div>
                        <div>
                            {phone && (
                                <div>
                                    {' '}
                                    +48 {phone}
                                </div>
                            )}
                            <div>
                                {' '}
                                Email: <a href={'mailto:' + email}>{email}</a>
                            </div>
                        </div>
                    </div>
                </div>
            ) : (
                <div
                    css={css`
                        display: flex;
                        flex-direction: column;

                        .project-row {
                            display: flex;

                            .label {
                                flex: 0.3;
                            }

                            .value {
                                flex: 0.7;
                            }
                        }
                    `}
                >

                    <SidebarHeader>
                        <FiMail />
                        {t('Kontakt')}
                    </SidebarHeader>
                    {phone && (
                        <div css={contactRow}>
                            <FiPhone />
                            <span>
                                +48 {phone}
                            </span>
                        </div>
                    )}
                    <div css={contactRow}>
                        <FiMail />
                        <a href={'mailto:' + email}>{email}</a>
                    </div>
                    <div css={rowColumn}>
                        <FaLinkedin />
                       
                        <a href={linkedin} target="_blank" rel="noopener noreferrer">
                        {linkedin}
                        </a>
                       
                    </div>
                    <div css={contactRow}>
                        <FiGlobe />
                        <a href={portfolio} target="_blank" rel="noopener noreferrer">
                            {portfolio.replace('http://', '')}
                        </a>
                    </div>
                </div>
            )}
        </div>
    );
};

const ContactSection = () => {
    const anonymous = useAnonymous();

    if (anonymous) {
        return null;
    }

    return (
        <Page selector="contact">
            <Contact />
        </Page>
    );
};

export { Contact, ContactSection };
