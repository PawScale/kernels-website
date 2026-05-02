document.addEventListener('DOMContentLoaded', () => {
    const copyBtn = document.querySelector('.copy-btn');
    const benchmarkFills = document.querySelectorAll('.benchmark-fill');
    let benchmarksAnimated = false;

    // Copy to clipboard
    if (copyBtn) {
        copyBtn.addEventListener('click', () => {
            const targetId = copyBtn.getAttribute('data-target');
            const target = document.getElementById(targetId);
            if (target) {
                const text = target.textContent || target.innerText;
                navigator.clipboard.writeText(text).then(() => {
                    copyBtn.classList.add('copied');
                    copyBtn.innerHTML = `
                        <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                            <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                        </svg>
                        Copied!
                    `;
                    setTimeout(() => {
                        copyBtn.classList.remove('copied');
                        copyBtn.innerHTML = `
                            <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                                <path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z"/>
                            </svg>
                            Copy
                        `;
                    }, 2000);
                });
            }
        });
    }

    // Animate benchmark bars on scroll
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !benchmarksAnimated) {
                benchmarksAnimated = true;
                benchmarkFills.forEach(fill => {
                    const width = fill.getAttribute('data-width');
                    setTimeout(() => {
                        fill.style.width = width;
                    }, 200);
                });
            }
        });
    }, { threshold: 0.3 });

    const benchmarkSection = document.querySelector('.benchmarks');
    if (benchmarkSection) {
        observer.observe(benchmarkSection);
    }
});
