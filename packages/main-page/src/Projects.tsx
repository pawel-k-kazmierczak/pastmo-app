/**@jsx jsx */

import { css, jsx } from '@emotion/core';
import ImageGallery from 'react-image-gallery';
import creminiFaktury from './assets/projects/cremini-faktury.png';
import creminiKalendarz from './assets/projects/cremini-kalendarz.png';
import creminiKlienci from './assets/projects/cremini-klienci1.png';
import creminiPoczta from './assets/projects/cremini-poczta2.png';
import creminiPulpit from './assets/projects/cremini-pulpit.png';
import creminiZlecenia from './assets/projects/cremini-zleceniab.png';
import podejmijdecyzje3 from './assets/projects/podejmijdecyzje-opis.png';
import podejmijdecyzje2 from './assets/projects/podejmijdecyzje-z wynikiem.png';
import podejmijdecyzje from './assets/projects/podejmijdecyzje.png';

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
        imgs: [creminiPulpit, creminiPoczta, creminiKalendarz, creminiZlecenia, creminiKlienci, creminiFaktury],
        description:
            'Czyli mini system CRM. Pomysł pojawił się z doświadczenia wziętego w tworzeniu podobnych systemów dla zewnętrznych firm. W planie była rozbudowa o dodatkowe moduły.',
        repoLink: 'https://bitbucket.org/pastmo/cremini'
    }
];

const Projects = () => {
    const projects = projectsData.map(data => {
        const images = data.imgs.map(img => ({ original: img, thumbnail: img }));
        return (
            <div
                css={css`
                    display: flex;
                    flex-direction: column;
                `}
            >
                <div css={css``}>
                    <strong>{data.name}</strong>
                    <div>
                        <a href={data.repoLink}>Repozytorium</a>
                    </div>
                </div>
                <div css={css``}>
                    <ImageGallery items={images} showThumbnails={false} />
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
