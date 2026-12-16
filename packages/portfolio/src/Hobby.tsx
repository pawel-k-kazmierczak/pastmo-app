/** @jsx jsx */
import { css, jsx } from '@emotion/core';
import { useTranslation } from 'react-i18next';
import { FiHeart } from 'react-icons/fi';
import { SidebarHeader } from './SidebarHeader';

const Hobby = () => {
    const { t } = useTranslation();

    return (
        <div>
            <SidebarHeader>
                <FiHeart />
                {t('Hobby')}
            </SidebarHeader>
            <p
                css={css`
                    margin: 0;
                    font-size: 14px;
                    line-height: 1.6;

                    @media print {
                        font-size: 12px;
                        line-height: 1;
                    }
                `}
            >
                {t(
                    'Zaprzęganie małych organizmów żeby pracowały dla mnie: robienie domowego wina, hodowla zakwasu żytniego, hodowla dżownic i grzybów. Lubię łączyć to w systemy: np. mam dafnie w oczku wodnym i przywożę je dla rybek, a wodą z akwarium podlewam warzywa na parapecie.',
                )}
            </p>
        </div>
    );
};

export { Hobby };
