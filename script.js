/* =========================================
   THE BUZZZZ DATABASE
   Live connection to Google Sheets & Live Financial Markets
   ========================================= */

const SHEET_ID = "17yh84dkZvJxyUOkxMYAQfyXgOfkBjIgwXI72LdWDRyY";
const SHEET_URL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:json&gid=0`;

// Manual fallbacks for data that doesn't have a free live API
const DAILY_DASHBOARD = {
    markets: { gold: "2,354.20", oil: "82.50" },
    lottery: {
        lotto_date: "(Draw: 09 May)", lotto_numbers: [12, 24, 33, 41, 45, 49], lotto_bonus: 7,
        pb_date: "(Draw: 08 May)", pb_numbers: [5, 18, 22, 37, 42], pb_bonus: 14
    },
    fuel: {
        updated: "May 2026",
        inland: { ulp95: 26.63, ulp93: 26.52, diesel50: 31.88 },
        coastal: { ulp95: 25.76, ulp93: 25.73, diesel50: 30.62 }
    }
};

/* =========================================
   WEBSITE AUTOMATION LOGIC
   ========================================= */

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Mobile Menu 
    const menuToggle = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');
    if(menuToggle) {
        menuToggle.addEventListener('click', () => {
            if (navLinks.style.display === 'flex') { navLinks.style.display = 'none'; } 
            else {
                navLinks.style.display = 'flex'; navLinks.style.flexDirection = 'column';
                navLinks.style.position = 'absolute'; navLinks.style.top = '70px';
                navLinks.style.right = '5%'; navLinks.style.backgroundColor = '#111';
                navLinks.style.padding = '20px'; navLinks.style.border = '1px solid #FFC000';
            }
        });
    }

    // 2. Fetch Live News Data from Google Sheets
    fetch(SHEET_URL)
        .then(res => res.text())
        .then(text => {
            const start = text.indexOf('{');
            const end = text.lastIndexOf('}');
            if (start === -1 || end === -1) throw new Error("Invalid response format from Google.");
            
            const jsonStr = text.substring(start, end + 1);
            const json = JSON.parse(jsonStr);
            
            if (!json.table || !json.table.rows || json.table.rows.length === 0) {
                throw new Error("The Google Sheet is empty. Please add a story to Row 2.");
            }

            const CURRENT_AFFAIRS = json.table.rows.map((row, index) => {
                return {
                    id: "story-" + index,
                    category: row.c[0] && row.c[0].v ? row.c[0].v : "News",
                    title: row.c[1] && row.c[1].v ? row.c[1].v : "Breaking News",
                    image: row.c[2] && row.c[2].v ? row.c[2].v : "https://images.unsplash.com/photo-1527482797697-8795b05a13fe?q=80&w=800",
                    description: row.c[3] && row.c[3].v ? row.c[3].v : "No description provided.",
                    full_article: row.c[4] && row.c[4].v ? row.c[4].v : "<p>Story details coming soon.</p>"
                };
            }).reverse();

            // 3. Render the website pages
            renderPages(CURRENT_AFFAIRS);
        })
        .catch(err => {
            console.error("Database Connection Error:", err);
            if(document.getElementById('news-container')) {
                document.getElementById('news-container').innerHTML = `<p style='color:red; font-weight:bold;'>Database Error: ${err.message}</p>`;
            }
        });

    function createNewsCard(news) {
        const bgStyle = news.image ? `background-image: url('${news.image}'); background-size: cover; background-position: center;` : `background-color: #333;`;
        return `
            <a href="article.html?id=${news.id}" class="card-link">
                <article class="news-card">
                    <div class="card-img" style="${bgStyle}"></div>
                    <div class="card-content">
                        <span class="card-category">${news.category}</span>
                        <h4>${news.title}</h4>
                        <p>${news.description}</p>
                    </div>
                </article>
            </a>
        `;
    }

    function renderPages(CURRENT_AFFAIRS) {
        
        // --- HOME PAGE LOGIC (index.html) ---
        if(document.getElementById('news-container')) {
            const container = document.getElementById('news-container');
            container.innerHTML = ''; 
            
            const homeArticles = CURRENT_AFFAIRS.filter(n => n.category !== 'Urgent').slice(0, 6);
            if(homeArticles.length > 0) {
                homeArticles.forEach(news => { container.innerHTML += createNewsCard(news); });
            } else {
                container.innerHTML = "<p>Waiting for stories to be published...</p>";
            }
        }

        // --- ECONOMY PAGE LOGIC (economy.html) ---
        if(document.getElementById('usd-zar')) {
            
            // 1. Auto-generate today's date
            const today = new Date();
            const dateStr = today.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
            document.getElementById('dash-date').innerText = `(${dateStr})`;

            // 2. Fetch Live Currencies from free API
            document.getElementById('usd-zar').innerText = "Loading...";
            document.getElementById('gbp-zar').innerText = "Loading...";
            
            fetch('https://open.er-api.com/v6/latest/USD')
                .then(res => res.json())
                .then(data => {
                    const usdZar = data.rates.ZAR.toFixed(2);
                    const gbpZar = (data.rates.ZAR / data.rates.GBP).toFixed(2);
                    document.getElementById('usd-zar').innerText = `R${usdZar}`;
                    document.getElementById('gbp-zar').innerText = `R${gbpZar}`;
                })
                .catch(() => {
                    // Fallback if API fails
                    document.getElementById('usd-zar').innerText = `R18.50`;
                    document.getElementById('gbp-zar').innerText = `R23.20`;
                });

            // 3. Static Commodities
            document.getElementById('gold-price').innerText = `$${DAILY_DASHBOARD.markets.gold}`;
            document.getElementById('oil-price').innerText = `$${DAILY_DASHBOARD.markets.oil}`;

            // 4. Lotto
            document.getElementById('lotto-date').innerText = DAILY_DASHBOARD.lottery.lotto_date;
            const lottoContainer = document.getElementById('lotto-balls');
            DAILY_DASHBOARD.lottery.lotto_numbers.forEach(num => { lottoContainer.innerHTML += `<span class="lotto-ball">${num}</span>`; });
            lottoContainer.innerHTML += `<span class="lotto-ball bonus-ball">${DAILY_DASHBOARD.lottery.lotto_bonus}</span>`;

            document.getElementById('pb-date').innerText = DAILY_DASHBOARD.lottery.pb_date;
            const pbContainer = document.getElementById('pb-balls');
            DAILY_DASHBOARD.lottery.pb_numbers.forEach(num => { pbContainer.innerHTML += `<span class="lotto-ball">${num}</span>`; });
            pbContainer.innerHTML += `<span class="lotto-ball pb-ball">${DAILY_DASHBOARD.lottery.pb_bonus}</span>`;
            
            // 5. Fuel
            if(document.getElementById('in-95')) {
                document.getElementById('fuel-date').innerText = `(Updated: ${DAILY_DASHBOARD.fuel.updated})`;
                document.getElementById('in-95').innerText = `R${DAILY_DASHBOARD.fuel.inland.ulp95.toFixed(2)}`;
                document.getElementById('in-93').innerText = `R${DAILY_DASHBOARD.fuel.inland.ulp93.toFixed(2)}`;
                document.getElementById('in-d50').innerText = `R${DAILY_DASHBOARD.fuel.inland.diesel50.toFixed(2)}`;
                document.getElementById('coast-95').innerText = `R${DAILY_DASHBOARD.fuel.coastal.ulp95.toFixed(2)}`;
                document.getElementById('coast-93').innerText = `R${DAILY_DASHBOARD.fuel.coastal.ulp93.toFixed(2)}`;
                document.getElementById('coast-d50').innerText = `R${DAILY_DASHBOARD.fuel.coastal.diesel50.toFixed(2)}`;
            }

            // 6. Economy News Grid
            const econContainer = document.getElementById('economy-news-container');
            if(econContainer) {
                econContainer.innerHTML = '';
                const econNews = CURRENT_AFFAIRS.filter(n => n.category.toLowerCase() === 'economy');
                if(econNews.length > 0) {
                    econNews.forEach(news => { econContainer.innerHTML += createNewsCard(news); });
                } else {
                    econContainer.innerHTML = '<p>No recent economy news found.</p>';
                }
            }
        }

        // --- CATEGORY PAGE LOGIC (category.html) ---
        if(document.getElementById('cat-news-container')) {
            const urlParams = new URLSearchParams(window.location.search);
            const categoryFilter = urlParams.get('cat');
            
            if(categoryFilter) {
                document.title = `${categoryFilter} | The Buzzzz`;
                document.getElementById('cat-page-title').innerText = `Latest ${categoryFilter}`;
                
                const catContainer = document.getElementById('cat-news-container');
                catContainer.innerHTML = '';
                
                const filteredNews = CURRENT_AFFAIRS.filter(n => n.category.toLowerCase() === categoryFilter.toLowerCase());
                if(filteredNews.length > 0) {
                    filteredNews.forEach(news => { catContainer.innerHTML += createNewsCard(news); });
                } else {
                    catContainer.innerHTML = `<p>No recent news found for this category.</p>`;
                }
            }
        }

        // --- ARTICLE PAGE LOGIC (article.html) ---
        if(document.getElementById('article-container')) {
            const urlParams = new URLSearchParams(window.location.search);
            const articleId = urlParams.get('id');
            const articleData = CURRENT_AFFAIRS.find(item => item.id === articleId);

            if (articleData) {
                document.title = `${articleData.title} | The Buzzzz`;
                document.getElementById('art-title').innerText = articleData.title;
                document.getElementById('art-category').innerText = articleData.category;
                document.getElementById('art-content').innerHTML = articleData.full_article;
                
                if(articleData.image) {
                    const imgContainer = document.getElementById('art-image-container');
                    imgContainer.style.backgroundImage = `url('${articleData.image}')`;
                    imgContainer.style.display = 'block';
                }
            } else {
                document.getElementById('article-container').style.display = 'none';
                const errorMsg = document.getElementById('error-message');
                if(errorMsg) errorMsg.style.display = 'block';
            }
        }
    }
});
