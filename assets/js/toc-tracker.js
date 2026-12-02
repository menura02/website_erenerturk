window.addEventListener('DOMContentLoaded', () => {
    const tocItems = Array.from(document.querySelectorAll('section[id]'))
        .map(section => {
            const id = section.getAttribute('id');
            const link = document.querySelector(`#TableOfContents li a[href="#${CSS.escape(id)}"]`);
            return link ? { section, li: link.parentElement } : null;
        })
        .filter(Boolean);

    if (tocItems.length === 0) return;

    let currentActive = null;
    let ticking = false;

    const updateActive = () => {
        ticking = false;
        const offset = 120;
        let nextActive = tocItems[0].li;

        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
            nextActive = tocItems[tocItems.length - 1].li;
        } else {
            for (const item of tocItems) {
                if (item.section.getBoundingClientRect().top <= offset) {
                    nextActive = item.li;
                }
            }
        }

        if (currentActive === nextActive) return;

        tocItems.forEach(item => item.li.classList.remove('active'));
        nextActive.classList.add('active');
        currentActive = nextActive;
    };

    const onScroll = () => {
        if (!ticking) {
            window.requestAnimationFrame(updateActive);
            ticking = true;
        }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    updateActive();
});
