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
    },
    {
        id: 'video',
        label: '🎬 Vídeo (YouTube)',
        sources: [
            { id: 'bbc-news-video', name: 'BBC News — Vídeo (YouTube)', url: 'https://www.youtube.com/feeds/videos.xml?channel_id=UC16niRr50-MSBwiO3YDb3RA' },
            { id: 'ap-video', name: 'Associated Press — Vídeo (YouTube)', url: 'https://www.youtube.com/feeds/videos.xml?channel_id=UC52X5wxOL_s5yw0dQk7NtgA' },
            { id: 'reuters-video', name: 'Reuters — Vídeo (YouTube)', url: 'https://www.youtube.com/feeds/videos.xml?channel_id=UChqUTb7kYRX8-EiaN3XFrSQ' },
            { id: 'sky-news-video', name: 'Sky News — Vídeo (YouTube)', url: 'https://www.youtube.com/feeds/videos.xml?channel_id=UCkFclpi8U9VJjfxLYoms7Aw' },
            { id: 'dw-news-video', name: 'DW News — Vídeo (YouTube)', url: 'https://www.youtube.com/feeds/videos.xml?channel_id=UCbbS1GE942k3UVqpLklyhIA' },
            { id: 'aljazeera-video', name: 'Al Jazeera — Vídeo (YouTube)', url: 'https://www.youtube.com/feeds/videos.xml?channel_id=UCfiwzLy-8yKzIbsmZTzxDgw' },
            { id: 'euronews-video', name: 'Euronews — Vídeo (YouTube)', url: 'https://www.youtube.com/feeds/videos.xml?channel_id=UCSrZ3UV4jOidv8ppoVuvW9Q' },
            { id: 'france24-video', name: 'France 24 — Vídeo (YouTube)', url: 'https://www.youtube.com/feeds/videos.xml?channel_id=UCQfwfsi5VrQ8yKZ-UWmAEFg' },
            { id: 'nhk-video', name: 'NHK World — Vídeo (YouTube)', url: 'https://www.youtube.com/feeds/videos.xml?channel_id=UCSPEjw8F2nQDtmUKPFNF7_A' },
            { id: 'abc-news-video', name: 'ABC News — Vídeo (YouTube)', url: 'https://www.youtube.com/feeds/videos.xml?channel_id=UCBi2mrWuNuyYy4gbM6fU18Q' },
            { id: 'cnn-video', name: 'CNN — Vídeo (YouTube)', url: 'https://www.youtube.com/feeds/videos.xml?channel_id=UCupvZG-5ko_eiXAupbDfxWw' },
            { id: 'bloomberg-video', name: 'Bloomberg Originals — Vídeo (YouTube)', url: 'https://www.youtube.com/feeds/videos.xml?channel_id=UCYWpWVSfndpbq1dDsWVslzA' },
            { id: 'newsflare-video', name: 'Newsflare — Vídeo (YouTube)', url: 'https://www.youtube.com/feeds/videos.xml?channel_id=UCzSSoloGEz10HALUAbYhngQ' },
            { id: 'trt-world-video', name: 'TRT World — Vídeo (YouTube)', url: 'https://www.youtube.com/feeds/videos.xml?channel_id=UC7fWeaHhqgM4Ry-RMpM2YYw' },
            { id: 'cna-video', name: 'CNA — Vídeo (YouTube)', url: 'https://www.youtube.com/feeds/videos.xml?channel_id=UC83jt4dlz1Gjl58fzQrrKZg' },
            { id: 'cnn-brasil-video', name: 'CNN Brasil — Vídeo (YouTube)', url: 'https://www.youtube.com/feeds/videos.xml?channel_id=UCvdwhh_fDyWccR42-rReZLw' },
            { id: 'tv-brasil-video', name: 'TV Brasil — Vídeo (YouTube)', url: 'https://www.youtube.com/feeds/videos.xml?channel_id=UCSv9d0kQegylHWpP83jWSQg' },
            { id: 'uol-video', name: 'UOL — Vídeo (YouTube)', url: 'https://www.youtube.com/feeds/videos.xml?channel_id=UCVFbXI6Gu8U2f9Gjtxw4A-Q' }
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
    const adsList = document.getElementById('ads-list');
    const addAdBtn = document.getElementById('add-ad');
    const adFileInput = document.getElementById('ad-media-file');
    const adFileName = document.getElementById('ad-file-name');
    let uploadedAdMedia = '';
    let adFileLoading = false;

    let settings = JSON.parse(localStorage.getItem('dooh_settings')) || {
        interval: 25,
        weatherCity: 'Rio de Janeiro',
        weatherKey: HARDCODED_WEATHER_KEY,
        activeSources: DEFAULT_SOURCES.map(s => s.id),
        customSources: [],
        ads: [],
        adEvery: 4,
        activeCategories: ['conflitos'],
        sourceUrls: DEFAULT_SOURCES
    };

    // Initialize fields
    document.getElementById('news-interval').value = settings.interval;
    document.getElementById('weather-city-input').value = settings.weatherCity;
    document.getElementById('weather-api-key').value = settings.weatherKey || HARDCODED_WEATHER_KEY;
    document.getElementById('ad-every').value = settings.adEvery || 4;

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

    // Publicidades de clientes
    function adPeriodText(ad) {
        const now = Date.now();
        let status = ' · ativo';
        if (ad.startsAt && now < new Date(ad.startsAt + 'T00:00:00').getTime()) status = ' · ainda não iniciou';
        else if (ad.endsAt && now > new Date(ad.endsAt + 'T23:59:59').getTime()) status = ' · encerrado';
        const fmt = (d) => d ? d.split('-').reverse().join('/') : '';
        return `${fmt(ad.startsAt) || 'imediato'} até ${fmt(ad.endsAt) || 'sem fim'}${status}`;
    }

    function renderAds() {
        if (!adsList) return;
        adsList.innerHTML = '';
        const ads = settings.ads || [];
        if (ads.length === 0) {
            const p = document.createElement('p');
            p.style.color = 'var(--text-secondary)';
            p.textContent = 'Nenhum anúncio cadastrado.';
            adsList.appendChild(p);
            return;
        }
        ads.forEach(ad => {
            const item = document.createElement('div');
            item.className = 'ad-item';
            const isVideo = /\.(mp4|webm|mov)(\?|#|$)/i.test(ad.media || '') || (ad.media || '').startsWith('data:video') || /(?:youtube\.com|youtu\.be)/.test(ad.media || '');
            if (isVideo) {
                const thumb = document.createElement('div');
                thumb.className = 'ad-thumb-video';
                thumb.textContent = '🎬 Vídeo';
                item.appendChild(thumb);
            } else {
                const img = document.createElement('img');
                img.src = ad.media;
                img.alt = ad.client;
                item.appendChild(img);
            }
            const info = document.createElement('div');
            info.style.flex = '1';
            const name = document.createElement('div');
            name.textContent = ad.client + (ad.title ? ` — ${ad.title}` : '');
            name.style.fontWeight = '700';
            const period = document.createElement('div');
            period.textContent = adPeriodText(ad);
            period.style.fontSize = '13px';
            period.style.color = 'var(--text-secondary)';
            info.appendChild(name);
            info.appendChild(period);
            item.appendChild(info);
            const delBtn = document.createElement('button');
            delBtn.textContent = '×';
            delBtn.style.cssText = 'background: transparent; border: none; color: #ff4444; font-size: 24px; cursor: pointer;';
            delBtn.onclick = () => {
                settings.ads = (settings.ads || []).filter(a => a.id !== ad.id);
                renderAds();
            };
            item.appendChild(delBtn);
            adsList.appendChild(item);
        });
    }

    if (adFileInput) adFileInput.addEventListener('change', () => {
        const file = adFileInput.files && adFileInput.files[0];
        if (!file) return;
        // O arquivo vira base64 no localStorage (limite de poucos MB no navegador).
        // Video grande nao cabe: deve ser hospedado e informado pela URL direta.
        if (file.size > 3 * 1024 * 1024) {
            alert('Arquivo muito grande para salvar no navegador (limite de ~3 MB). Para vídeos, hospede o arquivo numa URL pública terminando em .mp4 e cole no campo "URL da imagem ou vídeo".');
            adFileInput.value = '';
            uploadedAdMedia = '';
            return;
        }
        adFileLoading = true;
        const reader = new FileReader();
        reader.onload = () => {
            uploadedAdMedia = reader.result;
            adFileLoading = false;
            if (adFileName) adFileName.textContent = `Arquivo: ${file.name}`;
        };
        reader.onerror = () => {
            adFileLoading = false;
            uploadedAdMedia = '';
            alert('Não foi possível ler o arquivo selecionado. Tente uma imagem menor ou informe a URL da mídia.');
        };
        reader.readAsDataURL(file);
    });

    if (addAdBtn) addAdBtn.addEventListener('click', () => {
        const client = document.getElementById('ad-client').value.trim();
        const title = document.getElementById('ad-title').value.trim();
        const media = document.getElementById('ad-media').value.trim() || uploadedAdMedia;
        const link = document.getElementById('ad-link').value.trim();
        const startsAt = document.getElementById('ad-start').value;
        const endsAt = document.getElementById('ad-end').value;
        if (adFileLoading) { alert('Aguarde o arquivo terminar de carregar e tente novamente.'); return; }
        if (!client || !media) { alert('Informe o cliente e a URL ou o arquivo da mídia do anúncio.'); return; }
        if (startsAt && endsAt && endsAt < startsAt) { alert('O fim da vigência não pode ser anterior ao início.'); return; }
        settings.ads = settings.ads || [];
        settings.ads.push({ id: 'ad-' + Date.now(), client, title, media, link, startsAt, endsAt });
        ['ad-client', 'ad-title', 'ad-media', 'ad-link', 'ad-start', 'ad-end'].forEach(id => document.getElementById(id).value = '');
        uploadedAdMedia = '';
        adFileLoading = false;
        if (adFileInput) adFileInput.value = '';
        if (adFileName) adFileName.textContent = '';
        renderAds();
    });

    renderAds();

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
            ads: settings.ads || [],
            adEvery: parseInt(document.getElementById('ad-every').value) || 4,
            activeCategories: activeCategories,
            sourceUrls: allSources.filter(s => activeIds.includes(s.id))
        };

        try {
            localStorage.setItem('dooh_settings', JSON.stringify(newSettings));
        } catch (e) {
            alert('Não foi possível salvar: o armazenamento deste navegador está cheio. Arquivos grandes (principalmente vídeos enviados do computador) não cabem no navegador — hospede o vídeo numa URL pública terminando em .mp4 e cole no campo de URL do anúncio.');
            return;
        }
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
