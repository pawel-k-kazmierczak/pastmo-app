/**@jsx jsx */
import { css, jsx } from '@emotion/core';
import { useContext } from 'react';
import { ThemeContext } from './App';
import angular from './assets/technology/angular.svg';
import cypress from './assets/technology/cypress.svg';
import docker from './assets/technology/docker-logo-svg-vector.svg';
import git from './assets/technology/git.svg';
import jasmine from './assets/technology/jasmine.svg';
import jquery from './assets/technology/jquery-icon.svg';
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

interface TechnologyItem {
    name: string;
    link?: string;
    img?: string;
    showChild?: boolean;
    children?: TechnologyItem[];
}

const technologies: TechnologyItem[] = [
    {
        name: 'Backend',
        children: [
            {
                name: 'PHP',
                img: phpIcon
            },
            { name: 'Zend', img: zend },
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
                name: 'React',
                img: react
            },
            {
                name: 'Redux',
                img: redux
            },
            {
                name: 'Angular',
                img: angular
            },

            { name: 'JQuery', img: jquery }
        ]
    },

    {
        name: 'Testy',
        children: [
            {
                name: 'PHPUnit',
                img: phpunit
            },
            { name: 'Jasmine', img: jasmine },
            { name: 'Karma', img: karma },
            { name: 'Cypress', img: cypress }
        ]
    }
];

const Technology = () => {
    const theme = useContext(ThemeContext);

    const printTechnology = (item: TechnologyItem, key: number) => {
        const children = item.children ? item.children.map(secondLevel) : [];

        const containerStyle = css`
            height: 15vh;
            max-width: 100%;
        `;
        const itemKey = item.name + key;

        return (
            <div
                key={itemKey}
                css={css`
                    margin-top: 25px;
                    flex: 1;
                `}
            >
                <span
                    css={[
                        containerStyle,
                        css`
                            padding: 0px 15px;
                        `
                    ]}
                >
                    {item.name}
                </span>

                <div
                    css={css`
                        display: flex;
                        flex-wrap: wrap;
                    `}
                >
                    {children}
                </div>
            </div>
        );
    };

    const secondLevel = (item: TechnologyItem, key: number) => {
        const containerStyle = css`
            height: 15vh;
            max-width: 100%;
            display: flex;
            justify-content: center;
            align-items: center;
        `;
        const itemKey = item.name + key;

        return (
            <div
                key={itemKey}
                css={css`
                    display: flex;
                `}
            >
                {item.img ? (
                    <img src={item.img} title={item.name} css={containerStyle} />
                ) : (
                    <span
                        css={[
                            containerStyle,
                            css`
                                padding: 0px 15px;
                            `
                        ]}
                    >
                        {item.name}
                    </span>
                )}
            </div>
        );
    };

    const techItems = technologies.map(printTechnology);

    return (
        <div
            css={css`
                background-color: ${theme.backgroundColor};
                color: ${theme.textColor};
            `}
        >
            <div></div>
            <h1>Technologie</h1>
            <div
                css={css`
                    display: flex;
                    justify-content: space-around;
                    flex-wrap: wrap;
                `}
            >
                {techItems}
            </div>
        </div>
    );
};

export { Technology };
