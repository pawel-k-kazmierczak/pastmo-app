/** @jsx jsx */
import { css, jsx } from '@emotion/core';

interface ExpType {
    date: string;
    company: string;
    description: string;
}

const expData: ExpType[] = [
    { date: '06.2019 -', company: 'Talent Alpha Sp. z o.o.', description: 'Frontend Developer (Angular, React)' },
    { date: '08.2018 - 08.2019', company: 'Livespace Sp. z o.o. (livespace.io)', description: 'programista PHP' },
    {
        date: '05.2016 - 03-2020',
        company: 'Grupa Glasso',
        description: 'tworzenie dedykowanego systemu CRM/ERP, zarządzanie pracą zespołu programistów, Zend3/Angular7'
    },
    { date: '09.2015  -02.2016', company: 'Arubico', description: 'programista PHP/JavaScript' },
    { date: '06.2015 - 09.2016', company: 'Mediatech Sp. z o.o.', description: 'programista PHP/JavaScript' },
    { date: '03.2015 - 07.2015', company: 'BetterIT', description: 'programista PHP/JavaScript' },
    {
        date: '10.2013 - 08-2019',
        company: 'Pastmo',
        description: 'Własna działalność gospodarcza- wykonywanie aplikacji w językach Java, PHP, C++, C#, JavaScript'
    },
    {
        date: '07.2013-11.2014',
        company: 'Sygnity',
        description: 'programista JEE- tworzenie systemu bankowości elektronicznej'
    }
];

const Experience = () => {
    const data = expData.map(exp => (
        <div
            css={css`
                display: flex;
            `}
        >
            <div
                css={css`
                    flex: 0.2;
                `}
            >
                {exp.date}
            </div>
            <div
                css={css`
                    flex: 0.8;
                    display: flex;
                    flex-direction: column;
                `}
            >
                <strong>{exp.company}</strong>
                <span>{exp.description}</span>
            </div>
        </div>
    ));
    return (
        <div>
            <h1>Doświadczenie</h1>
            <div
                css={css`
                    display: flex;
                    flex-direction: column;
                `}
            >
                {data}
            </div>
        </div>
    );
};

export { Experience };
