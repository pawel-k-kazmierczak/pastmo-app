/**@jsx jsx */

import { css, jsx } from '@emotion/core';
import cremini from './assets/projects/cremini-moduly.png';
import podejmijdecyzje3 from './assets/projects/podejmijdecyzje-opis.png';
import podejmijdecyzje2 from './assets/projects/podejmijdecyzje-z wynikiem.png';
import podejmijdecyzje from './assets/projects/podejmijdecyzje.png';
import portfolio from './assets/projects/portfolio.png';

interface ProjectType {
    imgs: string[];
    name: string;
    description: string;
    technology: string;
    repoLink?: string;
}
const projectsData: ProjectType[] = [
    {
        name: 'Podejmij Decyzje',
        technology: 'PHP, Zend3, JQuery',
        imgs: [podejmijdecyzje, podejmijdecyzje2, podejmijdecyzje3],
        description:
            'Sytem do podejmowania decyzji. Pierwszy własny projekt spółki Pastmo Monika Rymsza Paweł Rymsza. Mimo, że nie odniósł komercyjnego sukcesu, to pozwolił zdobyć cenne doświadczenie z dziedziny marketingu i relacji z klientem. Obecnie jest interesującą ciekawostką z punktu widzenia programistycznego.',
        repoLink: 'https://bitbucket.org/pastmo/podejmij-decyzje'
    },
    {
        name: 'Cremini',
        technology: 'PHP, Zend3, JQuery',
        imgs: [cremini],
        description:
            'Czyli mini system CRM. Pomysł pojawił się z doświadczenia wziętego w tworzeniu podobnych systemów dla zewnętrznych firm. W planie była rozbudowa o dodatkowe moduły.',
        repoLink: 'https://bitbucket.org/pastmo/cremini'
    },
    {
        name: 'Strona z portfolio',
        technology: 'React, EmotionJS',
        imgs: [portfolio],
        description: 'Czyli bieżąca strona, realizowana z silnym ukierunkowaniem na "Time to Market"',
        repoLink: 'https://bitbucket.org/pastmo/pastmo-app/src/master/packages/main-page/'
    }
];

const Projects = () => {
    const projects = projectsData.map(data => {
        const images = data.imgs.map(img => (
            <img
                css={css`
                    max-width: 100%;
                `}
                src={img}
            />
        ));
        return (
            <div
                css={css`
                    display: flex;
                `}
            >
                <div
                    css={css`
                        flex: 0.5;
                    `}
                >
                    <strong>{data.name}</strong>
                    <div>{data.description}</div>
                    <div>
                        <a href={data.repoLink}>Repozytorium</a>
                    </div>
                </div>
                <div
                    css={css`
                        flex: 0.5;
                    `}
                >
                    {images}
                </div>
            </div>
        );
    });

    return (
        <div>
            <h1>Przykładowe Projekty</h1>
            <div>{projects}</div>
        </div>
    );
};

export { Projects };
