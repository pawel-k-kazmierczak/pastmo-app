import React from 'react';
import { Contact } from './Contact';
import { DisplayMode } from './DisplayMode';
import { Experience } from './Experience';
import { Header } from './Header';
import { PagePrint } from './PagePrint';
import { Projects } from './Projects';
import { Technology } from './Technology';

const PrintComponent = () => {
    return (
        <div>
            <PagePrint>
                <Header />
            </PagePrint>

            <PagePrint>
                <Technology />
            </PagePrint>
            <PagePrint>
                <Experience />
            </PagePrint>
            <PagePrint>
                <Projects mode={DisplayMode.Print} />
            </PagePrint>
            <PagePrint>
                <Contact mode={DisplayMode.Print} />
            </PagePrint>
        </div>
    );
};

export { PrintComponent };
