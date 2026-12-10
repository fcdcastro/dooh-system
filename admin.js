const HARDCODED_WEATHER_KEY = '70ade7bd675907645ae4a62fe903f525';

const SOURCE_CATEGORIES = [
    {
        id: 'conflitos-geopolitica',
        label: '🚨 Conflitos e Geopolítica (Ucrânia, Rússia, Israel, Irã, Oriente Médio)',
        sources: [
            { id: 'bbc-world', name: 'BBC News - Mundo', url: 'http://feeds.bbci.co.uk/news/world/rss.xml' },
            { id: 'aljazeera', name: 'Al Jazeera - Internacional', url: 'https://www.aljazeera.com/xml/rss/all.xml' },
            { id: 'france24', name: 'France 24 - Internacional', url: 'https://www.france24.com/en/rss' },
            { id: 'dw', name: 'Deutsche Welle - Mundo', url: 'https://rss.dw.com/xml/rss-en-all' },
            { id: 'euronews-pt', name: 'Euronews - Portugal', url: 'https://pt.euronews.com/rss' },
            { id: 'nytimes-world', name: 'NY Times - Mundo', url: 'https://rss.nytimes.com/services/xml/rss/nyt/World.xml' },
            { id: 'ap-international', name: 'AP - Internacional', url: 'https://flipboard.com/@associatedpress/international-news-miluvhmaz.rss' },
            { id: 'reuters-world', name: 'Reuters - Mundo', url: 'https://feeds.reuters.com/reuters/worldNews' },
            { id: 'agencia-brasil', name: 'Agência Brasil', url: 'https://agenciabrasil.ebc.com.br/rss.xml' },
            { id: 'noticias-argentinas', name: 'Noticias Argentinas', url: 'https://noticiasargentinas.com/' },
            { id: 'prensa-latina', name: 'Prensa Latina', url: 'https://www.prensa-latina.cu/' },
            { id: 'tass', name: 'TASS', url: 'https://tass.com/rss/v2.xml' },
            { id: 'press-association', name: 'Press Association', url: 'https://www.pressassociation.com/' }
        ]
    },
    {
        id: 'esportes',
        label: '⚽ Esportes',
        sources: [
            { id: 'espn-brasil', name: 'ESPN Brasil', url: 'https://www.espn.com.br/espn/rss/news' },
            { id: 'esporte-news-mundo', name: 'Esporte News Mundo', url: 'https://esportenewsmundo.com.br/feed' },
            { id: 'maquina-do-esporte', name: 'Máquina do Esporte', url: 'https://maquinadoesporte.com.br/feed' }
        ]
    }
];

// Flat list of all default sources for backward compatibility
const DEFAULT_SOURCES = SOURCE_CATEGORIES.flatMap(cat => cat.sources);

document.addEventListener('DOMContentLoaded', () => {
    const sourcesList = document.getElementById('sources-list');
    const saveBtn = document.getElementById('save-settings');
    const viewPlayerBtn = document.getElementById('view-player');
    const addSourceBtn = document.getElementById('add-source');
    const testTTSBtn = document.getElementById('test-tts');

    let settings = JSON.parse(localStorage.getItem('dooh_settings')) || {
        interval: 25,
        weatherCity: 'Rio de Janeiro',
        weatherKey: HARDCODED_WEATHER_KEY,
        activeSources: DEFAULT_SOURCES.map(s => s.id),
        customSources: [],
        activeCategories: ['conflitos'],
        sourceUrls: DEFAULT_SOURCES
    };

    // Initialize fields
    document.getElementById('news-interval').value = settings.interval;
    document.getElementById('weather-city-input').value = settings.weatherCity;
    document.getElementById('weather-api-key').value = settings.weatherKey || HARDCODED_WEATHER_KEY;

    // Initialize category checkboxes
    const savedCategories = settings.activeCategories || ['conflitos'];
    document.querySelectorAll('.news-category').forEach(cb => {
        cb.checked = savedCategories.includes(cb.value);
    });

    function createSourceItem(source, isCustom) {
        const item = document.createElement('div');
        item.className = 'source-item';

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.id = `source-${source.id}`;
        checkbox.checked = settings.activeSources.includes(source.id);

        const label = document.createElement('label');
        label.htmlFor = `source-${source.id}`;
        label.textContent = source.name;
        label.style.flex = '1';
        label.style.cursor = 'pointer';

        item.appendChild(checkbox);
        item.appendChild(label);

        if (isCustom) {
            const delBtn = document.createElement('button');
            delBtn.textContent = '×';
            delBtn.style.background = 'transparent';
            delBtn.style.color = '#ff4444';
            delBtn.style.border = 'none';
            delBtn.style.fontSize = '24px';
            delBtn.style.cursor = 'pointer';
            delBtn.onclick = () => {
                settings.customSources = settings.customSources.filter(s => s.id !== source.id);
                settings.activeSources = settings.activeSources.filter(id => id !== source.id);
                renderSources();
            };
            item.appendChild(delBtn);
        }
        return item;
    }

    function renderSources() {
        sourcesList.innerHTML = '';

        // Render categorized default sources
        SOURCE_CATEGORIES.forEach(category => {
            // Category header
            const catHeader = document.createElement('div');
            catHeader.className = 'source-category-header';

            const catTitle = document.createElement('span');
            catTitle.textContent = category.label;

            const selectAllBtn = document.createElement('button');
            selectAllBtn.textContent = 'Selecionar todos';
            selectAllBtn.className = 'btn-select-all';
            selectAllBtn.dataset.category = category.id;
            selectAllBtn.onclick = () => toggleCategoryAll(category.id, category.sources);

            catHeader.appendChild(catTitle);
            catHeader.appendChild(selectAllBtn);
            sourcesList.appendChild(catHeader);

            // Sources grid for this category
            const catGrid = document.createElement('div');
            catGrid.className = 'sources-grid';
            catGrid.id = `cat-grid-${category.id}`;

            category.sources.forEach(source => {
                catGrid.appendChild(createSourceItem(source, false));
            });
            sourcesList.appendChild(catGrid);
        });

        // Custom sources section
        const customSources = settings.customSources || [];
        if (customSources.length > 0) {
            const customHeader = document.createElement('div');
            customHeader.className = 'source-category-header';
            customHeader.innerHTML = '<span>⚙️ Fontes Personalizadas</span>';
            sourcesList.appendChild(customHeader);

            const customGrid = document.createElement('div');
            customGrid.className = 'sources-grid';
            customSources.forEach(source => {
                customGrid.appendChild(createSourceItem(source, true));
            });
            sourcesList.appendChild(customGrid);
        }
    }

    function toggleCategoryAll(categoryId, sources) {
        const allChecked = sources.every(s => document.getElementById(`source-${s.id}`)?.checked);
        sources.forEach(s => {
            const cb = document.getElementById(`source-${s.id}`);
            if (cb) cb.checked = !allChecked;
        });
    }

    renderSources();

    // Add Custom Source
    addSourceBtn.addEventListener('click', () => {
        const name = document.getElementById('custom-source-name').value;
        const url = document.getElementById('custom-source-url').value;

        if (name && url) {
            const id = 'custom-' + Date.now();
            settings.customSources = settings.customSources || [];
            settings.customSources.push({ id, name, url });
            settings.activeSources.push(id);
            
            document.getElementById('custom-source-name').value = '';
            document.getElementById('custom-source-url').value = '';
            renderSources();
        } else {
            alert('Por favor, preencha nome e URL do RSS.');
        }
    });

    // Save Settings
    saveBtn.addEventListener('click', () => {
        const allSources = [...DEFAULT_SOURCES, ...(settings.customSources || [])];
        const activeIds = allSources
            .filter(s => document.getElementById(`source-${s.id}`).checked)
            .map(s => s.id);

        const activeCategories = Array.from(document.querySelectorAll('.news-category'))
            .filter(cb => cb.checked)
            .map(cb => cb.value);

        const newSettings = {
            interval: parseInt(document.getElementById('news-interval').value),
            weatherCity: document.getElementById('weather-city-input').value,
            weatherKey: document.getElementById('weather-api-key').value,
            activeSources: activeIds,
            customSources: settings.customSources || [],
            activeCategories: activeCategories,
            sourceUrls: allSources.filter(s => activeIds.includes(s.id))
        };

        localStorage.setItem('dooh_settings', JSON.stringify(newSettings));
        alert('Configurações salvas com sucesso!');
    });

    // Test TTS
    testTTSBtn.addEventListener('click', () => {
        const text = 'Teste de áudio do sistema DOOH. Se você está ouvindo isso, a síntese de voz está funcionando corretamente.';
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'pt-BR';
        window.speechSynthesis.speak(utterance);
    });

    viewPlayerBtn.addEventListener('click', () => {
        window.location.href = 'index.html';
    });
});
