/**@jsx jsx */
import { css, jsx } from '@emotion/core';
import { useContext } from 'react';
import { ThemeContext } from './App';
import angular from './assets/technology/angular.svg';
import jsTs from './assets/technology/js-ts.svg';
import phpIcon from './assets/technology/PHP-logo.svg';
import react from './assets/technology/React.svg';

interface TechnologyItem {
    name: string;
    link?: string;
    img?: string;
    showChild?: boolean;
    children: TechnologyItem[];
}

const technologies: TechnologyItem[] = [
    {
        name: 'PHP',
        link: 'https://www.php.net/',
        img: phpIcon,
        children: [
            {
                name: 'Frameworki',
                children: [
                    { name: 'Zend', children: [] },
                    { name: 'Symfony', children: [] },
                    { name: 'CodeIgniter', children: [] },
                    { name: 'Wordpress', children: [] }
                ]
            },
            {
                name: 'Bazy Danych',
                children: [
                    { name: 'MySQL', children: [] },
                    { name: 'PostgreSQL', children: [] },
                    { name: 'Redis', children: [] }
                ]
            },
            {
                name: 'Biblioteki',
                children: [
                    { name: 'PHPUnit', children: [] },
                    { name: 'Composer', children: [] },
                    { name: 'Dompdf', children: [] },
                    { name: 'Doctrine', children: [] }
                ]
            }
        ]
    },
    {
        name: 'JavaScript/TypeScript',
        link: 'https://www.php.net/',
        img: jsTs,
        children: [
            {
                name: 'React',
                link: 'https://reactjs.org/',
                img: react,
                children: [
                    { name: 'EmotionJs', children: [] },
                    { name: 'Jest', children: [] }
                ]
            },
            {
                name: 'Angular',
                link: 'https://angular.io/',
                img: angular,
                children: [
                    { name: 'Ng-bootstrap', children: [] },
                    { name: 'NGRX', children: [] },
                    { name: 'RxJS', children: [] },
                    { name: 'Angular Material', children: [] },
                    { name: 'Jasmine', children: [] },
                    { name: 'Karma', children: [] }
                ]
            },
            {
                name: 'Inne',
                children: [
                    { name: 'JQuery', children: [] },
                    { name: 'Cypress', children: [] }
                ]
            }
        ]
    },
    {
        name: 'Narzędzia',
        children: [
            {
                name: '',
                children: [
                    { name: 'Git', children: [] },
                    { name: 'Docker', children: [] }
                ]
            }
        ]
    }
];

const Technology = () => {
    const theme = useContext(ThemeContext);

    const printTechnology = (item: TechnologyItem, key: number) => {
        const children = item.children.map(secondLevel);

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
                <div
                    css={css`
                        display: flex;
                        flex-wrap: wrap;
                        flex-direction: column;
                    `}
                >
                    {children}
                </div>
            </div>
        );
    };

    const secondLevel = (item: TechnologyItem, key: number) => {
        const children = item.children.map(thirdLevel);

        const containerStyle = css`
            max-height: 15vh;
            max-width: 100%;
            display: flex;
            justify-content: center;
            align-items: center;
            flex: 0.2;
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
                <div
                    css={css`
                        display: flex;
                        background: ${theme.backgroundColor};
                        flex: 0.8;
                        align-items: center;
                    `}
                >
                    {children}
                </div>
            </div>
        );
    };

    const thirdLevel = (item: TechnologyItem, key: number) => {
        const containerStyle = css`
            max-width: 100%;
            display: flex;
            justify-content: center;
            align-items: center;
        `;
        const itemKey = item.name + key;

        return (
            <div key={itemKey}>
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
            <div>{techItems}</div>
        </div>
    );
};

export { Technology };
