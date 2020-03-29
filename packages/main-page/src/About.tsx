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
    img: string;
    children: TechnologyItem[];
}

const technologies: TechnologyItem[] = [
    { name: 'PHP', link: 'https://www.php.net/', img: phpIcon, children: [] },
    { name: 'React', link: 'https://reactjs.org/', img: react, children: [] },
    { name: 'Angular', link: 'https://angular.io/', img: angular, children: [] }
];

const About = () => {
    const theme = useContext(ThemeContext);

    const techItems = technologies.map(item => (
        <img
            src={item.img}
            title={item.name}
            css={css`
                height: 30vh;
                max-width: 100%;
            `}
        />
    ));

    return (
        <div
            css={css`
                background-color: ${theme.backgroundColor2};
                color: ${theme.textColor};

                p {
                    font-size: 21px;
                }
            `}
        >
            <div>
                <p>
                    Od kilku lat zajmuję się tworzeniem systemów CRM/ERP. Bardzo duży nacisk kładę na jakość kodu,
                    staram się tworzyć odpowiednią ilość testów jednostkowych i integracyjnych. Pracowałem zarówno przy
                    dużych jak i przy małych projektach, gdzie dodatkowo zarządzałem pracą zespołu programistów.
                </p>
            </div>
            <h1>Główne technologie</h1>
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

export { About };
