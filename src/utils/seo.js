/**
 * SEO Utility to update document head tags dynamically
 * @param {Object} seoData 
 */
export const updateMetaTags = ({ title, description, url, image }) => {
    // Basic Title and Description
    if (title) {
        document.title = `${title} | NeuZenAI`;
    }

    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription && description) {
        metaDescription.setAttribute('content', description);
    }

    // Canonical
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical && url) {
        canonical.setAttribute('href', url);
    }

    // Open Graph
    const ogTags = {
        'og:title': title,
        'og:description': description,
        'og:url': url,
        'og:image': image || 'https://neuzenai.com/og-image.jpg'
    };

    Object.entries(ogTags).forEach(([property, content]) => {
        if (!content) return;
        const element = document.querySelector(`meta[property="${property}"]`);
        if (element) {
            element.setAttribute('content', content);
        }
    });

    // Twitter
    const twitterTags = {
        'twitter:title': title,
        'twitter:description': description,
        'twitter:image': image || 'https://neuzenai.com/og-image.jpg'
    };

    Object.entries(twitterTags).forEach(([name, content]) => {
        if (!content) return;
        const element = document.querySelector(`meta[name="${name}"]`);
        if (element) {
            element.setAttribute('content', content);
        }
    });
};
