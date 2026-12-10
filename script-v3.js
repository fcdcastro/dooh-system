// --- CONFIGURAÇÃO ---
const HARDCODED_WEATHER_KEY = '70ade7bd675907645ae4a62fe903f525';

// Configuration State
let settings = JSON.parse(localStorage.getItem('dooh_settings')) || {
    interval: 25,
    weatherCity: 'Rio de Janeiro',
    weatherKey: HARDCODED_WEATHER_KEY,
    activeSources: ['bbc-world', 'aljazeera', 'france24', 'dw', 'euronews-pt', 'nytimes-world', 'ap-international', 'reuters-world', 'agencia-brasil', 'noticias-argentinas', 'prensa-latina', 'tass', 'press-association', 'espn-brasil', 'esporte-news-mundo', 'maquina-do-esporte', 'bbc-news-video', 'ap-video', 'reuters-video', 'sky-news-video', 'dw-news-video', 'aljazeera-video', 'euronews-video', 'france24-video', 'nhk-video', 'abc-news-video', 'cnn-video', 'bloomberg-video', 'newsflare-video', 'trt-world-video', 'cna-video', 'cnn-brasil-video', 'tv-brasil-video', 'uol-video'],
        sourceUrls: [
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
            { id: 'press-association', name: 'Press Association', url: 'https://www.pressassociation.com/' },
            { id: 'espn-brasil', name: 'ESPN Brasil', url: 'https://www.espn.com.br/espn/rss/news' },
            { id: 'esporte-news-mundo', name: 'Esporte News Mundo', url: 'https://esportenewsmundo.com.br/feed' },
            { id: 'maquina-do-esporte', name: 'Máquina do Esporte', url: 'https://maquinadoesporte.com.br/feed' },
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
};
settings.interval = 25;

// State Variables
let newsItems = [];
let currentIndex = 0;
let progressInterval;
let displayGeneration = 0;

// Elements
const newsImg = document.getElementById('news-img');
const newsVideo = document.getElementById('news-video');
const newsVideoEmbed = document.getElementById('news-video-embed');
const newsSource = document.getElementById('news-source');
const newsTitle = document.getElementById('news-title');
const newsSummary = document.getElementById('news-summary');
const newsTranslation = document.getElementById('news-translation');
const newsDate = document.getElementById('news-date');
const newsAdBadge = document.getElementById('news-ad-badge');
const progressBar = document.getElementById('progress-bar');
const loadingOverlay = document.getElementById('loading-overlay');
const btnNewsSpeak = document.getElementById('btn-news-speak');
if (btnNewsSpeak) btnNewsSpeak.addEventListener('click', speakCurrentNewsInEnglish);

// Ícone de configurações: impede que o clique abra também a notícia (container.onclick)
const configIcon = document.getElementById('config-icon');
if (configIcon) configIcon.addEventListener('click', (event) => event.stopPropagation());

async function init() {
    console.log('Iniciando DOOH News Dashboard...');
    
    updateClock();
    setInterval(updateClock, 1000);
    
    // Esconde loading imediatamente (não espera APIs)
    setTimeout(hideLoading, 1000);

    // Carrega dados em segundo plano, sem travar a tela
    (async () => {
        await Promise.allSettled([
            fetchCurrencies(),
            fetchWeather(),
            refreshNews()
        ]);
    })().catch(() => {});

    setInterval(fetchCurrencies, 300000);
    setInterval(fetchWeather, 900000);
    setInterval(refreshNews, 1800000);

    loadVoices();
    if (speechSynthesis.onvoiceschanged !== undefined) {
        speechSynthesis.onvoiceschanged = loadVoices;
    }
}

function hideLoading() {
    if (loadingOverlay && loadingOverlay.style.display !== 'none') {
        loadingOverlay.style.opacity = '0';
        setTimeout(() => loadingOverlay.style.display = 'none', 500);
    }
}

function loadVoices() {
    // Prioridade para vozes naturais e de alta qualidade
    const allVoices = window.speechSynthesis.getVoices();
    // Procura por vozes Google ou Microsoft que soam melhor
    voices = allVoices.filter(v => v.lang.includes('pt-BR'));
    
    // Tenta encontrar uma voz específica conhecida por ser boa
    const premiumVoice = voices.find(v => v.name.includes('Google')) || 
                        voices.find(v => v.name.includes('Maria')) ||
                        voices.find(v => v.name.includes('Heloisa')) ||
                        voices[0];
    
    if (premiumVoice) {
        // Coloca a melhor voz no topo
        voices = [premiumVoice, ...voices.filter(v => v !== premiumVoice)];
    }
}

async function showBriefing() {
    const briefingOverlay = document.getElementById('briefing-overlay');
    const briefingList = document.getElementById('briefing-list');
    if (!briefingOverlay || !briefingList) return;

    const highlights = newsItems.slice(0, 5);
    briefingList.innerHTML = '';
    
    let newsText = "Bom dia! Iniciando o sistema. Aqui estão os destaques das últimas notícias. ";
    
    highlights.forEach((item, index) => {
        const div = document.createElement('div');
        div.className = 'briefing-item';
        div.textContent = item.title;
        briefingList.appendChild(div);

        const itemDate = formatNewsDate(item.date);
        if (itemDate) {
            const dateEl = document.createElement('span');
            dateEl.className = 'briefing-date';
            dateEl.textContent = ` · ${itemDate}`;
            div.appendChild(dateEl);
        }

        // Adiciona à narração
        newsText += `${index + 1}: ${item.title}${itemDate ? ` (${itemDate})` : ''}. `;
    });

    briefingOverlay.style.display = 'flex';
    briefingOverlay.style.opacity = '1';

    // Locução de todas as notícias (Agora via clique para bypassar autoplay)
    const btnBriefingSpeak = document.getElementById('btn-briefing-speak');
    if (btnBriefingSpeak) {
        btnBriefingSpeak.onclick = () => {
            try {
                const utterance = new SpeechSynthesisUtterance(newsText);
                utterance.lang = 'pt-BR';
                utterance.voice = voices[0];
                utterance.rate = 1.0;
                window.speechSynthesis.speak(utterance);
                btnBriefingSpeak.style.display = 'none'; // Esconde após clicar
            } catch(e) {}
        };
    }

    // Aguardar 45 segundos para dar tempo de ler as 5 manchetes com folga
    return new Promise(resolve => {
    setTimeout(async () => {
            briefingOverlay.style.opacity = '0';
    setTimeout(async () => {
                briefingOverlay.style.display = 'none';
                resolve();
            }, 800);
        }, 45000);
    });
}

const NATURAL_ENGLISH_VOICE_NAMES = ['Google US English', 'Microsoft Zira', 'Microsoft Aria', 'Google UK English Male', 'Google UK English Female', 'Microsoft David', 'Microsoft Jenny'];

function getNaturalEnglishVoice() {
    const voices = window.speechSynthesis.getVoices();
    const enUS = voices.filter(v => v.lang && v.lang.toLowerCase().startsWith('en-us'));
    return enUS.find(v => NATURAL_ENGLISH_VOICE_NAMES.includes(v.name)) || enUS[0] || null;
}

function speakCurrentNewsInEnglish() {
    if (window.speechSynthesis.speaking) {
        window.speechSynthesis.cancel();
        return;
    }
    if (newsItems.length === 0) return;
    const item = newsItems[currentIndex];
    if (!item || item.isAd) return;
    const text = `${item.title}. ${item.summary}`;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    const voice = getNaturalEnglishVoice();
    if (voice) utterance.voice = voice;
    window.speechSynthesis.speak(utterance);
}

function toggleSpeech() {
    if (window.speechSynthesis.speaking) {
        window.speechSynthesis.cancel();
        updateSpeechUI(false);
        return;
    }
    if (newsItems.length === 0) return;

    const item = newsItems[currentIndex];
    // Ao clicar manualmente, lê o título E o resumo completo
    const text = `${item.title}. Detalhes: ${item.summary}`; 
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'pt-BR';
    utterance.rate = 0.95; // Um pouco mais lento para soar mais natural
    
    if (voices[0]) utterance.voice = voices[0];

    utterance.onstart = () => updateSpeechUI(true);
    utterance.onend = () => updateSpeechUI(false);
    utterance.onerror = () => updateSpeechUI(false);
    window.speechSynthesis.speak(utterance);
}

function updateSpeechUI(isSpeaking) {
    // Botão de áudio foi removido — função mantida para compatibilidade
}

function stopSpeech() {
    window.speechSynthesis.cancel();
}

async function fetchCurrencies() {
    try {
        const response = await fetchWithTimeout('https://economia.awesomeapi.com.br/last/USD-BRL,EUR-BRL', {}, 10000);
        const data = await response.json();
        document.getElementById('usd-rate').textContent = `R$ ${parseFloat(data.USDBRL.bid).toFixed(2)}`;
        document.getElementById('eur-rate').textContent = `R$ ${parseFloat(data.EURBRL.bid).toFixed(2)}`;
    } catch (e) { console.error('Erro moedas:', e); }
}

async function fetchWeather() {
    const apiKey = settings.weatherKey || HARDCODED_WEATHER_KEY;
    if (!apiKey) return;

    const city = settings.weatherCity || 'Rio de Janeiro';
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=metric&lang=pt_br&appid=${apiKey}`;

    try {
        const response = await fetchWithTimeout(url, {}, 10000);
        const data = await response.json();
        if (data.cod === 200) {
            document.getElementById('weather-city').textContent = data.name;
            document.getElementById('weather-temp').textContent = `${Math.round(data.main.temp)}°C`;
            document.getElementById('weather-desc').textContent = data.weather[0].description;
            const iconEl = document.getElementById('weather-icon');
            iconEl.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
            iconEl.style.display = 'block';
        }
    } catch (e) { console.error('Erro clima:', e); }
}

// Palavras-chave por categoria (valores configurados no admin.html)
const CATEGORY_KEYWORDS = {
    conflitos: ['guerra', 'guerre', 'conflito', 'war', 'conflict', 'ukraine', 'ucran', 'russia', 'putin', 'israel', 'irã', 'coreia', 'sanção', 'sanções', 'sanctions', 'united states', 'eua', 'otan', 'oriente médio', 'palestina', 'siria'],
    economia: ['economia', 'mercado', 'inflação', 'inflation', 'market', 'economy', 'trade', 'exportação', 'importação', 'fiscal'],
    saude: ['saúde', 'vacina', 'hospital', 'doença', 'pandemia', 'outbreak', 'health', 'covid', 'gripe', 'câncer'],
    justica: ['justiça', 'tribunal', 'juiz', 'court', 'justice', 'prisão', 'arrested', 'julgamento', 'trial'],
    eleicoes: ['eleição', 'eleições', 'election', 'vote', 'voto', 'governo', 'government', 'política', 'politics'],
    ciencia: ['ciência', 'science', 'pesquisa', 'espaço', 'space', 'nasa', 'cientistas', 'estudo'],
    cultura: ['cultura', 'arte', 'cinema', 'filme', 'movie', 'exposição', 'art', 'museu'],
    esportes: ['esport', 'sports', 'gol', 'goal', 'campeonato', 'copa', 'liga', 'league', 'futebol', 'olympic', 'olímpico', 'partida', 'treinador', 'medalha'],
    meioambiente: ['meio ambiente', 'clima', 'environment', 'temperature', 'temperatura', 'emissões', 'climate'],
    tecnologia: ['tecnologia', 'technology', 'inteligência artificial', 'ai ', 'chip', 'software', 'google', 'apple'],
    viagens: ['viagem', 'viagens', 'travel', 'turismo', 'tourism', 'voo', 'flight', 'hotel'],
    gastronomia: ['gastronomia', 'culinária', 'receita', 'food', 'restaurante', 'chef'],
    financas: ['finanças', 'investimento', 'investment', 'bolsa', 'stocks', 'dólar', 'euro', 'banco central'],
    casa: ['casa', 'imóvel', 'housing', 'home', 'construção', 'construction', 'aluguel'],
    mobilidade: ['transporte', 'transport', 'trânsito', 'carros', 'cars', 'veículo', 'vehicle'],
    banca: ['banca', 'bancos', 'banks', 'crédito', 'credit', 'empréstimo', 'loan', 'financ'],
    musica: ['música', 'music', 'álbum', 'album', 'cantor', 'show', 'festival'],
    imprensa: ['imprensa', 'press', 'jornal', 'news', 'mídia', 'media', 'jornalista'],
    resgate: ['resgate', 'rescue', 'terremoto', 'earthquake', 'inundação', 'flood', 'incêndio', 'wildfire', 'desastre'],
    aventura: ['aventura', 'adventure', 'expedição', 'mountain', 'montanha', 'outdoor']
};

function getActiveKeywords() {
    const categories = settings.activeCategories && settings.activeCategories.length > 0
        ? settings.activeCategories
        : ['conflitos'];
    const keywords = [];
    categories.forEach(cat => {
        const list = CATEGORY_KEYWORDS[cat];
        if (list) keywords.push(...list);
    });
    return keywords;
}

function isAllowedNews(item) {
    const keywords = getActiveKeywords();
    if (keywords.length === 0) return true;
    const text = `${item.title || ''} ${item.summary || ''}`.toLowerCase();
    return keywords.some(k => text.includes(k.toLowerCase()));
}

function getActiveAds() {
    const now = Date.now();
    return (settings.ads || []).filter(ad => {
        if (!ad || !ad.media) return false;
        if (ad.startsAt && now < new Date(ad.startsAt + 'T00:00:00').getTime()) return false;
        if (ad.endsAt && now > new Date(ad.endsAt + 'T23:59:59').getTime()) return false;
        return true;
    });
}

function adToItem(ad) {
    const media = String(ad.media || '');
    const ytMatch = media.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/);
    const isVideo = !!ytMatch || /\.(mp4|webm|mov)(\?|#|$)/i.test(media) || media.startsWith('data:video');
    return {
        isAd: true,
        title: ad.title || ad.client,
        summary: ad.title ? ad.client : '',
        source: ad.client,
        date: null,
        image: isVideo ? '' : ad.media,
        hasRealImage: !isVideo,
        media: ytMatch ? { type: 'youtube', id: ytMatch[1] } : (isVideo ? { type: 'direct', url: ad.media } : null),
        link: ad.link || (ytMatch ? `https://www.youtube.com/watch?v=${ytMatch[1]}` : '')
    };
}

function buildPlaylist(items) {
    const ads = getActiveAds();
    if (ads.length === 0) return items;
    let every = parseInt(settings.adEvery) || 4;
    if (every < 1) every = 4;
    const playlist = [];
    let adIndex = 0;
    items.forEach((item, idx) => {
        playlist.push(item);
        if ((idx + 1) % every === 0) {
            playlist.push(adToItem(ads[adIndex % ads.length]));
            adIndex++;
        }
    });
    if (playlist.length === 0) ads.forEach(ad => playlist.push(adToItem(ad)));
    return playlist;
}

async function refreshNews() {
    const sources = settings.sourceUrls && settings.sourceUrls.length > 0 ? settings.sourceUrls : [
        { id: 'bbc-world', name: 'BBC News - Mundo', url: 'http://feeds.bbci.co.uk/news/world/rss.xml' },
        { id: 'euronews-pt', name: 'Euronews - Portugal', url: 'https://pt.euronews.com/rss' },
        { id: 'nytimes-world', name: 'NY Times - Mundo', url: 'https://rss.nytimes.com/services/xml/rss/nyt/World.xml' },
        { id: 'ap-international', name: 'AP - Internacional', url: 'https://flipboard.com/@associatedpress/international-news-miluvhmaz.rss' },
        { id: 'reuters-world', name: 'Reuters - Mundo', url: 'https://feeds.reuters.com/reuters/worldNews' },
        { id: 'agencia-brasil', name: 'Agência Brasil', url: 'https://agenciabrasil.ebc.com.br/rss.xml' },
        { id: 'noticias-argentinas', name: 'Noticias Argentinas', url: 'https://noticiasargentinas.com/' },
        { id: 'prensa-latina', name: 'Prensa Latina', url: 'https://www.prensa-latina.cu/' },
        { id: 'tass', name: 'TASS', url: 'https://tass.com/rss/v2.xml' },
        { id: 'press-association', name: 'Press Association', url: 'https://www.pressassociation.com/' },
        { id: 'espn-brasil', name: 'ESPN Brasil', url: 'https://www.espn.com.br/espn/rss/news' },
        { id: 'esporte-news-mundo', name: 'Esporte News Mundo', url: 'https://esportenewsmundo.com.br/feed' },
        { id: 'maquina-do-esporte', name: 'Máquina do Esporte', url: 'https://maquinadoesporte.com.br/feed' },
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
    ];

    const fetchSource = async (source) => {
        try {
            const proxyUrl = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(source.url)}`;
            const response = await fetchWithTimeout(proxyUrl, {}, 12000);
            const data = await response.json();
            if (data.status === 'ok') {
                return data.items.map(item => {
                    const realImg = item.enclosure?.link || item.thumbnail || extractImg(item.content);
                    const video = extractVideo(item);
                    return {
                        title: item.title,
                        summary: cleanHTML(item.description || item.content),
                        source: source.name,
                        image: realImg || `https://picsum.photos/seed/${Math.random()}/1200/800`,
                        hasRealImage: !!realImg,
                        media: video,
                        date: item.pubDate ? new Date(item.pubDate) : null,
                        link: item.link
                    };
                });
            }
        } catch (e) { console.error(`Erro ${source.name}:`, e); }
        return [];
    };

    const results = await Promise.all(sources.map(fetchSource));
    const allNews = results.flat().filter(isAllowedNews);

    const fiveDaysAgo = Date.now() - (10 * 24 * 60 * 60 * 1000);
    const recentNews = allNews.filter(item => {
        return item.date instanceof Date && !isNaN(item.date.getTime()) && item.date.getTime() >= fiveDaysAgo;
    });

    recentNews.sort((a, b) => b.date - a.date);
    newsItems = buildPlaylist(recentNews.slice(0, 50));
    if (newsItems.length > 0) {
        startCycling();
    }
}

function startCycling() {
    if (progressInterval) clearInterval(progressInterval);
    if (currentIndex >= newsItems.length) currentIndex = 0;
    displayNews(currentIndex);
    let timeLeft = settings.interval;
    progressInterval = setInterval(() => {
        timeLeft -= 0.1;
        const progress = ((settings.interval - timeLeft) / settings.interval) * 100;
        if (progressBar) progressBar.style.width = `${progress}%`;
        if (timeLeft <= 0) {
            currentIndex = (currentIndex + 1) % newsItems.length;
            displayNews(currentIndex);
            timeLeft = settings.interval;
        }
    }, 100);
}

async function displayNews(index) {
    const generation = ++displayGeneration;
    const item = newsItems[index];
    if (!item) return;

    // Limpa mídia anterior
    newsImg.style.display = 'none';
    newsImg.classList.remove('ken-burns');
    const bgImg = document.getElementById('news-img-bg');
    if (bgImg) bgImg.style.display = 'none';
    if (newsVideo) {
        newsVideo.style.display = 'none';
        newsVideo.pause();
        newsVideo.src = '';
    }
    if (newsVideoEmbed) {
        newsVideoEmbed.style.display = 'none';
        newsVideoEmbed.src = '';
    }
    document.getElementById('news-container').classList.remove('has-featured-image');

    const container = document.getElementById('news-container');
    container.onclick = () => {
        if (item.link) {
            window.open(item.link, '_blank');
        }
    };
    container.style.cursor = 'pointer';
    container.style.opacity = '0.7';

    setTimeout(async () => {
        if (generation !== displayGeneration) return;
        newsSource.textContent = item.source;
        if (newsDate) {
            newsDate.textContent = formatNewsDate(item.date);
            newsDate.style.display = newsDate.textContent ? 'inline-flex' : 'none';
        }
        if (newsAdBadge) newsAdBadge.style.display = item.isAd ? 'inline-flex' : 'none';
        newsTitle.textContent = item.title;
        newsSummary.textContent = item.summary.length > 250 ? item.summary.substring(0, 250) + '...' : item.summary;

        container.style.opacity = '1';
        container.classList.remove('fade-in');
        void container.offsetWidth;
        container.classList.add('fade-in');

        if (item.media) {
            if (item.media.type === 'direct' && newsVideo) {
                newsVideo.src = item.media.url;
                newsVideo.style.display = 'block';
                newsVideo.play().catch(() => {});
            } else if ((item.media.type === 'youtube' || item.media.type === 'vimeo') && newsVideoEmbed) {
                let embedUrl = '';
                if (item.media.type === 'youtube') {
                    embedUrl = `https://www.youtube.com/embed/${item.media.id}?autoplay=1&mute=1&loop=1&playlist=${item.media.id}`;
                } else if (item.media.type === 'vimeo') {
                    embedUrl = `https://player.vimeo.com/video/${item.media.id}?autoplay=1&muted=1&loop=1`;
                }
                newsVideoEmbed.src = embedUrl;
                newsVideoEmbed.style.display = 'block';
            }
        } else {
            newsImg.src = item.image;
            if (bgImg) bgImg.src = item.image;
            if (bgImg) bgImg.style.display = 'block';

            if (item.hasRealImage) {
                container.classList.add('has-featured-image');
            }
            newsImg.style.display = 'block';
            void newsImg.offsetWidth;
            newsImg.classList.add('ken-burns');
        }

        // Tradução automática para português (título e resumo em paralelo).
        // Se a ciclagem já avançou, o resultado é descartado para não
        // sobrescrever a notícia atual com a anterior. Anúncios não são traduzidos.
        if (!item.isAd) {
            const textToTranslate = item.summary.length > 250 ? item.summary.substring(0, 250) + '...' : item.summary;
            const [translated, translatedTitle] = await Promise.all([
                translateText(textToTranslate, 'pt'),
                translateText(item.title, 'pt')
            ]);
            if (generation !== displayGeneration) return;
            if (translated && newsTranslation) {
                newsTranslation.textContent = translated;
                newsTranslation.style.display = 'block';
            } else if (newsTranslation) {
                newsTranslation.style.display = 'none';
            }
            if (translatedTitle) newsTitle.textContent = translatedTitle;
        }
    }, 400);
}

function formatNewsDate(date) {
    if (!date || !(date instanceof Date) || isNaN(date.getTime())) return '';
    return date.toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
}

function updateClock() {
    const now = new Date();
    document.getElementById('clock').textContent = now.toLocaleTimeString('pt-BR');
    document.getElementById('date').textContent = now.toLocaleDateString('pt-BR', { 
        weekday: 'short', day: '2-digit', month: 'short', year: 'numeric' 
    }).replace('.', '');
}

function cleanHTML(html) {
    const div = document.createElement('div');
    div.innerHTML = html;
    return div.textContent || div.innerText || "";
}

function extractImg(html) {
    const div = document.createElement('div');
    div.innerHTML = html;
    const img = div.querySelector('img');
    return img ? img.src : null;
}

function extractVideo(item) {
    // 0. Link do próprio item (ex.: RSS de canal do YouTube traz watch/shorts na URL)
    const linkMatch = ((item && item.link) || '').match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/i);
    if (linkMatch) return { type: 'youtube', id: linkMatch[1] };

    if (item.media) {
        const contents = Array.isArray(item.media.content) ? item.media.content : [item.media.content];
        for (const c of contents) {
            if (c.type && c.type.startsWith('video') && c.url) return { type: 'direct', url: c.url };
        }
        if (item.media.thumbnail && item.media.thumbnail.url) {
            // thumbnails são imagem, não vídeo, ignorar aqui
        }
    }

    // 2. enclosure de vídeo
    if (item.enclosure && item.enclosure.type && item.enclosure.type.startsWith('video') && item.enclosure.link) {
        return { type: 'direct', url: item.enclosure.link };
    }

    // 3. links diretos de arquivo de vídeo no conteúdo/descrição
    const html = item.content || item.description || '';
    const directMatch = html.match(/https?:\/\/[^"'<>\s]+\.(mp4|webm|ogg|mov)([?#][^"'<>\s]*)?/i);
    if (directMatch) return { type: 'direct', url: directMatch[0] };

    // 4. YouTube
    const ytMatch = html.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([a-zA-Z0-9_-]{11})/i);
    if (ytMatch) return { type: 'youtube', id: ytMatch[1] };

    const ytEmbed = html.match(/youtube\.com\/embed\/([a-zA-Z0-9_-]{11})/i);
    if (ytEmbed) return { type: 'youtube', id: ytEmbed[1] };

    // 5. Vimeo
    const vimMatch = html.match(/vimeo\.com\/(\d+)/i);
    if (vimMatch) return { type: 'vimeo', id: vimMatch[1] };

    return null;
}

async function fetchWithTimeout(url, options = {}, ms = 10000) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), ms);
    try {
        const response = await fetch(url, { ...options, signal: controller.signal });
        clearTimeout(timeout);
        return response;
    } finally {
        clearTimeout(timeout);
    }
}

const translationCache = new Map();

async function translateText(text, target = 'pt') {
    if (!text || text.length === 0) return '';
    const cacheKey = `${target}:${text}`;
    if (translationCache.has(cacheKey)) return translationCache.get(cacheKey);
    try {
        // MyMemory API: gratuita, sem chave, suporta CORS
        const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=en|${target}`;
        const response = await fetchWithTimeout(url, {}, 10000);
        const data = await response.json();
        if (data && data.responseData && data.responseData.translatedText && !data.responseData.translatedText.startsWith('MYMEMORY WARNING')) {
            translationCache.set(cacheKey, data.responseData.translatedText);
            return data.responseData.translatedText;
        }
    } catch (e) { /* segue para o fallback */ }

    // Fallback: endpoint não-oficial do Google Translate (sem chave)
    try {
        const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=${encodeURIComponent(target)}&dt=t&q=${encodeURIComponent(text)}`;
        const response = await fetchWithTimeout(url, {}, 10000);
        if (!response.ok) return '';
        const data = await response.json();
        if (Array.isArray(data) && data[0] && Array.isArray(data[0][0]) && data[0][0][0]) {
            translationCache.set(cacheKey, data[0][0][0]);
            return data[0][0][0];
        }
    } catch (e) { /* ignora */ }
    return '';
}

init();


