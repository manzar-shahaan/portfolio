// support pages inside subfolders
const pathPrefix = window.location.pathname.includes('/PD2/') ? '../' : '';
const headerUrl = pathPrefix + 'header.html';
const footerUrl = pathPrefix + 'footer.html';

async function loadContent(url, targetId) {
    try {
        const response = await fetch(url);
        
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        
        const content = await response.text();
        const targetElement = document.getElementById(targetId);
        
        if (targetElement) {
            targetElement.innerHTML = content;
            // keep relative links working
            if (targetId === 'header') {
                document.querySelectorAll('#header a').forEach(a => {
                    const href = a.getAttribute('href');
                    if (href && !href.startsWith('http')) {
                        a.setAttribute('href', pathPrefix + href);
                    }
                });
            }
        }

    } catch (error) {
        console.error(`Could not load ${url}:`, error);
        const targetElement = document.getElementById(targetId);
        if (targetElement) {
            targetElement.innerHTML = `<p style="color: red;">Error loading page components.</p>`;
        }
    }
}

loadContent(headerUrl, 'header');
loadContent(footerUrl, 'footer');
