import { useEffect } from 'react';

const SEO = ({ title }) => {
    useEffect(() => {
        document.title = `${title} | Solution Select`;
    }, [title]);

    return null;
};

export default SEO;
