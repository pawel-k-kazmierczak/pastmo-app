import { useSearchParams } from 'react-router-dom';

const ANONYMOUS_NAME = 'Paweł R.';
const FULL_NAME = 'Paweł Rymsza';

const useAnonymous = () => {
    const [searchParams] = useSearchParams();
    return searchParams.has('anonymous');
};

const getDisplayName = (anonymous: boolean) => (anonymous ? ANONYMOUS_NAME : FULL_NAME);

export { useAnonymous, getDisplayName };
