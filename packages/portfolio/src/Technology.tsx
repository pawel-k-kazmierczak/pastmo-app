/**@jsx jsx */
import { css, jsx } from '@emotion/core';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { ThemeContext } from './App';
import angular from './assets/technology/angular.svg';
import cypress from './assets/technology/cypress.svg';
import docker from './assets/technology/docker-logo-svg-vector.svg';
import git from './assets/technology/git.svg';
import jasmine from './assets/technology/jasmine.svg';
import jquery from './assets/technology/jquery-icon.svg';
import jsTs from './assets/technology/js-ts.svg';
import karma from './assets/technology/karma.svg';
import mysql from './assets/technology/mysql.svg';
import phpIcon from './assets/technology/PHP-logo.svg';
import phpunit from './assets/technology/PHPUnit_Logo.svg';
import postgresql from './assets/technology/Postgresql_elephant.svg';
import react from './assets/technology/React.svg';
import redis from './assets/technology/redis.svg';
import redux from './assets/technology/redux.svg';
import symfony from './assets/technology/symfony_black_03.svg';
import zend from './assets/technology/zf-logo-mark.png';
import { StandarSectionMaxWith } from './Page';

interface TechnologyItem {
    name: string;
    link?: string;
    img?: string;
    showChild?: boolean;
    hideText?: boolean;
    children?: TechnologyItem[];
}

const Technology = () => {
    const theme = useContext(ThemeContext);
    const { t, i18n } = useTranslation();

    const technologies: TechnologyItem[] = [
        {
            name: 'Backend',
            children: [
                {
                    name: 'PHP',
                    img: phpIcon
                },
                { name: 'Zend Framework', img: zend },
                { name: 'Symfony', img: symfony },
                { name: 'MySQL', img: mysql },
                { name: 'PostgreSQL', img: postgresql },
                { name: 'Redis', img: redis },
                { name: 'Git', img: git },
                { name: 'Docker', img: docker }
            ]
        },
        {
            name: 'Frontend',
            children: [
                {
                    name: 'Javascript/Typescript',
                    img: jsTs
                },
                {
                    name: 'React',
                    img: react
                },
                {
                    name: 'Angular',
                    img: angular
                },
                {
                    name: 'Redux',
                    img: redux
                },

                { name: 'JQuery', img: jquery }
            ]
        },

        {
            name: t('Testy'),
            children: [
                {
                    name: 'PHPUnit',
                    img: phpunit,
                    hideText: true
                },
                { name: 'Karma', img: karma },
                { name: 'Jasmine', img: jasmine },
                { name: 'Cypress', img: cypress }
            ]
        }
    ];

    const printTechnology = (item: TechnologyItem, key: number) => {
        const children = item.children ? item.children.map(secondLevel) : [];

        const containerStyle = css``;
        const itemKey = item.name + key;

        return (
            <div
                key={itemKey}
                css={css`
                    padding: 10px;
                    margin: 10px;
                    -moz-box-shadow: 0px 0px 6px -1px black;
                    -webkit-box-shadow: 0px 0px 6px -1px black;
                    box-shadow: 0px 0px 6px -1px black;

                    @media (max-width: 700px) {
                        padding: 20px;
                    }
                `}
            >
                <span
                    css={[
                        containerStyle,
                        css`
                            padding: 0px 15px;
                            text-transform: uppercase;
                            font-size: 23px;
                        `
                    ]}
                >
                    {item.name}
                </span>

                <div
                    css={css`
                        display: flex;
                        flex-wrap: wrap;
                        margin-top: 45px;
                        height: 77%;

                        justify-content: space-around;
                    `}
                >
                    {children}
                </div>
            </div>
        );
    };

    const secondLevel = (item: TechnologyItem, key: number) => {
        const itemKey = item.name + key;

        return (
            <div
                key={itemKey}
                css={css`
                    display: flex;
                    flex-direction: column;
                `}
            >
                <img
                    css={css`
                        margin: 11px;
                        height: 75px;
                        max-width: calc(100% - 10px);
                    `}
                    src={item.img}
                    title={item.name}
                />
                {!item.hideText && <span>{item.name}</span>}
            </div>
        );
    };

    const techItems = technologies.map(printTechnology);

    return (
        <div
            css={css`
                background-color: ${theme.backgroundColor};
                color: ${theme.textColor};
                max-width: 1317px;
            `}
        >
            <div></div>
            <h1
                className="section-title"
                css={css`
                    max-width: ${StandarSectionMaxWith};
                    margin-left: auto;
                    margin-right: auto;
                `}
            >
                {t('Technologie')}
            </h1>
            <hr
                css={css`
                    max-width: ${StandarSectionMaxWith};
                    margin-left: auto;
                    margin-right: auto;
                `}
            />
            <div
                css={css`
                    display: flex;
                    justify-content: space-around;
                    align-items: stretch !important;
                    text-align: center;

                    @media (max-width: 700px) {
                        flex-direction: column;
                    }
                `}
            >
                {techItems}
            </div>
        </div>
    );
};

export { Technology };
