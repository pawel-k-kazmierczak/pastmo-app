/**@jsx jsx */
import { css, jsx } from '@emotion/core';
import { useContext, useState } from 'react';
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
            },
            {
                name: 'Integracje',
                children: [
                    { name: 'Sevdesk.de', children: [] },
                    { name: 'Przelewy24', children: [] },
                    { name: 'DHL', children: [] },
                    { name: 'Nylas', children: [] },
                    { name: 'IMAP', children: [] },
                    { name: 'Gmail', children: [] },
                    { name: 'Microsoft Graph', children: [] }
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
            { name: 'Visual Studio Code', children: [] },
            { name: 'Netbeans', children: [] },
            { name: 'Git', children: [] },
            { name: 'Linux', children: [] },
            { name: 'Docker', children: [] },
            { name: 'Mikroserwisy', children: [] },
            { name: 'Bitbucket', children: [] },
            { name: 'Gitlab', children: [] },
            { name: 'Amazon Web Service', children: [] }
        ]
    },
    {
        name: 'Metodyki',
        children: [
            { name: 'SOLID', children: [] },
            { name: 'Clean code', children: [] },
            { name: 'TDD', children: [] },
            { name: 'Scrum', children: [] }
        ]
    }
];

const Technology = () => {
    const theme = useContext(ThemeContext);

    const [enableChildren, setEnableChildren] = useState([] as string[]);

    const printTechnology = (item: TechnologyItem, key: number) => {
        const children = item.children.map(printTechnology);
        const containerStyle = css`
            height: 15vh;
            max-width: 100%;
            cursor: ${item.children.length > 0 ? 'pointer' : 'normal'};
            display: flex;
            justify-content: center;
            align-items: center;
        `;
        const itemKey = item.name + key;

        return (
            <div
                key={itemKey}
                css={css`
                    margin: 0 auto;
                `}
            >
                {item.img ? (
                    <img
                        src={item.img}
                        title={item.name}
                        css={containerStyle}
                        onClick={() => {
                            toogleChild(itemKey);
                        }}
                    />
                ) : (
                    <span
                        css={[
                            containerStyle,
                            css`
                                padding: 0px 15px;
                            `
                        ]}
                        onClick={() => {
                            toogleChild(itemKey);
                        }}
                    >
                        {item.name}
                    </span>
                )}
                {enableChildren.includes(itemKey) && (
                    <div
                        css={css`
                            position: absolute;
                            display: flex;
                            flex-wrap: wrap;
                            z-index: 1;
                            background: ${theme.backgroundColor};

                            @media only screen and (max-width: 500px) {
                                width: 100vw;
                                left: 0;
                                flex-direction: column;
                            }
                        `}
                    >
                        {children}
                    </div>
                )}
            </div>
        );
    };

    const toogleChild = (itemKey: string) => {
        console.log('toogle child');

        if (enableChildren.includes(itemKey)) {
            const newTable = [...enableChildren.filter(key => key !== itemKey)];
            setEnableChildren(newTable);
        } else {
            const newTable = [...enableChildren, itemKey];
            setEnableChildren(newTable);
        }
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
                    align-items: center;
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
