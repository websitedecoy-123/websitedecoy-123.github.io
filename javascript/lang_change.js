document.addEventListener('DOMContentLoaded', () => {
    const languageButton = document.getElementById('language');
    let currentLanguage = localStorage.getItem('preferredLanguage') || 'es';

    function loadContent(language) {
        fetch('javascript/lang_change.json')
            .then(response => {
                if (!response.ok) throw new Error(`HTTP error ${response.status}`);
                return response.json();
            })
            .then(data => {
                const translations = data[language];

                // Actualiza el <title> de la pestaña
                document.title = translations.info_title;

                // Actualiza el atributo lang del <html>
                document.documentElement.lang = language;

                // Recorre todos los IDs del JSON y actualiza el contenido
                Object.keys(translations).forEach(id => {
                    const el = document.getElementById(id);
                    if (el) {
                        el.textContent = translations[id];
                    } else {
                        console.warn(`Elemento con id "${id}" no encontrado en el DOM.`);
                    }
                });

                // Actualiza el texto del botón de idioma
                languageButton.textContent = language === 'es' ? 'EN' : 'ES';

                // Guarda el idioma en localStorage
                localStorage.setItem('preferredLanguage', language);
            })
            .catch(error => {
                console.error('Error al cargar el archivo de idioma:', error);
            });
    }

    // Alterna el idioma al hacer clic en el botón
    languageButton?.addEventListener('click', () => {
        currentLanguage = currentLanguage === 'es' ? 'en' : 'es';
        loadContent(currentLanguage);
    });

    // Carga inicial con idioma recordado
    loadContent(currentLanguage);
});
