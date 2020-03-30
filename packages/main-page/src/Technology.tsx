/**@jsx jsx */
import { css, jsx } from '@emotion/core';
import { useContext } from 'react';
import { ThemeContext } from './App';
import angular from './assets/technology/angular.svg';
import phpIcon from './assets/technology/PHP-logo.svg';
import react from './assets/technology/React.svg';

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
                link: 'https://www.php.net/',
                img: phpIcon
            },
            { name: 'Zend' },
            { name: 'Symfony' },
            { name: 'MySQL' },
            { name: 'PostgreSQL' },
            { name: 'Redis' },
            { name: 'Git' },
            { name: 'Docker' }
        ]
    },
    {
        name: 'Frontend',
        children: [
            {
                name: 'React',
                link: 'https://reactjs.org/',
                img: react
            },
            {
                name: 'Redux'
            },
            {
                name: 'AnRegular',
                link: 'https://angular.io/',
                img: angular
            },

            { name: 'JQuery' }
        ]
    },

    {
        name: 'Testy',
        children: [
            {
                name: 'PHPUnit'
            },
            { name: 'Jasmine' },
            { name: 'Karma' },
            { name: 'Cypress' }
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
