document.addEventListener('DOMContentLoaded', () => {
    const mapContainer = document.getElementById('japan-map-container');
    const popup = document.getElementById('prefecture-popup');
    const popupText = document.getElementById('popup-text');
    const closeBtn = document.getElementById('close-popup');

    // svg-japan initialization
    // The library expects a selector STRING, not a DOM element
    if (typeof svgJapan === 'function') {
        svgJapan({
            element: '#japan-map-container',
            type: 'dense',
            stroked: true,
            strokeColor: '#ffffff',
            strokeWidth: '1px',
            activeColor: '#ffeb3b', // Highlight color (yellow)
            regional: false,
            uniformColor: '#9acd32', // YellowGreen
        }).then((map) => {
            setupInteractions();
        }).catch(err => {
            console.error('Map generation failed:', err);
            mapContainer.innerHTML = '<p style="color:red; text-align:center;">地図の読み込みに失敗しました。</p>';
        });
    } else {
        console.error('svgJapan library not loaded correctly.');
        mapContainer.innerHTML = '<p style="color:red; text-align:center;">ライブラリの読み込みに失敗しました。<br>インターネット接続を確認してください。</p>';
    }

    function setupInteractions() {
        // svg-japan generates paths with data-name attributes
        const paths = mapContainer.querySelectorAll('path');

        paths.forEach(path => {
            // CSS handles color now via !important, but we keep the click listener.

            path.addEventListener('click', (e) => {
                const prefectureName = e.target.getAttribute('data-name') || e.target.getAttribute('title');

                if (prefectureName) {
                    showPopup(prefectureName, e);
                }
            });
        });
    }

    function showPopup(name, event) {
        popupText.textContent = name;
        popup.classList.remove('hidden');
        popup.classList.add('visible');

        const rect = event.target.getBoundingClientRect();

        const top = rect.top + window.scrollY;
        const left = rect.left + window.scrollX + (rect.width / 2);

        popup.style.top = `${top}px`;
        popup.style.left = `${left}px`;
    }

    closeBtn.addEventListener('click', () => {
        popup.classList.remove('visible');
        setTimeout(() => {
            popup.classList.add('hidden');
        }, 200);
    });

    document.addEventListener('click', (e) => {
        if (!popup.contains(e.target) && !mapContainer.contains(e.target)) {
            popup.classList.remove('visible');
            setTimeout(() => {
                popup.classList.add('hidden');
            }, 200);
        }
    });
});
