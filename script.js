/* =========================================
   THE BUZZZZ DATABASE
   Live connection to Google Sheets
   ========================================= */

const SHEET_ID = "17yh84dkZvJxyUOkxMYAQfyXgOfkBjIgwXI72LdWDRyY";
const SHEET_URL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:json`;

const DAILY_DASHBOARD = {
    date: "12 May 2026",
    markets: { usd_zar: "18.45", gbp_zar: "23.12", gold: "2,354.20", oil: "82.50" },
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
    
    // 1. Mobile Menu (Runs immediately)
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

    // 2. Fetch Live Data from Google Sheets
    fetch(SHEET_URL)
        .then(res => res.text())
        .then(text => {
            // Extract pure JSON from Google's response wrapper
            const jsonStr = text.substring(47).slice(0, -2);
            const json = JSON.parse(jsonStr);
            
            // Map the spreadsheet rows into our CURRENT_AFFAIRS array
            const CURRENT_AFFAIRS = json.table.rows.map((row, index) => {
                return {
                    id: "story-" + index,
                    category: row.c[0] && row.c[0].v ? row.c[0].v : "News",
                    title: row.c[1] && row.c[1].v ? row.c[1].v : "Breaking News",
                    image: row.c[2] && row.c[2].v ? row.c[2].v : "https://images.unsplash.com/photo-1527482797697-8795b05a13fe?q=80&w=800",
                    description: row.c[3] && row.c[3].v ? row.c[3].v : "No description provided.",
                    full_article: row.c[4] && row.c[4].v ? row.c[4].v : "<p>Story details coming soon.</p>"
                };
            }).reverse(); // Reverse so the newest rows appear first

            // 3. Render the website pages with the new live data
            renderPages(CURRENT_AFFAIRS);
        })
        .catch(err => {
            console.error("Error loading news from Google Sheets:", err);
            if(document.getElementById('news-container')) {
                document.getElementById('news-container').innerHTML = "<p style='color:red; font-weight:bold;'>Error connecting to the database. Please ensure your Google Sheet is published to the web (File > Share > Publish to web).</p>";
            }
        });

    // Function to build a card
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

    // Function that runs all your original page logic using the fetched data
    function renderPages(CURRENT_AFFAIRS) {
        
        // --- HOME PAGE LOGIC (index.html) ---
        if(document.getElementById('news-container')) {
            const container = document.getElementById('news-container');
            container.innerHTML = ''; 
            
            // Show first 6 articles on home page
            const homeArticles = CURRENT_AFFAIRS.filter(n => n.category !== 'Urgent').slice(0, 6);
            
            if(homeArticles.length > 0) {
                homeArticles.forEach(news => { container.innerHTML += createNewsCard(news); });
            } else {
                container.innerHTML = "<p>Waiting for stories to be published...</p>";
            }
        }

        // --- ECONOMY PAGE LOGIC (economy.html) ---
        if(document.getElementById('usd-zar')) {
            // Markets
            document.getElementById('dash-date').innerText = `(${DAILY_DASHBOARD.date})`;
            document.getElementById('usd-zar').innerText = `R${DAILY_DASHBOARD.markets.usd_zar}`;
            document.getElementById('gbp-zar').innerText = `R${DAILY_DASHBOARD.markets.gbp_zar}`;
            document.getElementById('gold-price').innerText = `$${DAILY_DASHBOARD.markets.gold}`;
            document.getElementById('oil-price').innerText = `$${DAILY_DASHBOARD.markets.oil}`;

            // Lotto
            document.getElementById('lotto-date').innerText = DAILY_DASHBOARD.lottery.lotto_date;
            const lottoContainer = document.getElementById('lotto-balls');
            DAILY_DASHBOARD.lottery.lotto_numbers.forEach(num => { lottoContainer.innerHTML += `<span class="lotto-ball">${num}</span>`; });
            lottoContainer.innerHTML += `<span class="lotto-ball bonus-ball">${DAILY_DASHBOARD.lottery.lotto_bonus}</span>`;

            document.getElementById('pb-date').innerText = DAILY_DASHBOARD.lottery.pb_date;
            const pbContainer = document.getElementById('pb-balls');
            DAILY_DASHBOARD.lottery.pb_numbers.forEach(num => { pbContainer.innerHTML += `<span class="lotto-ball">${num}</span>`; });
            pbContainer.innerHTML += `<span class="lotto-ball pb-ball">${DAILY_DASHBOARD.lottery.pb_bonus}</span>`;
            
            // Fuel
            if(document.getElementById('in-95')) {
                document.getElementById('fuel-date').innerText = `(Updated: ${DAILY_DASHBOARD.fuel.updated})`;
                document.getElementById('in-95').innerText = `R${DAILY_DASHBOARD.fuel.inland.ulp95.toFixed(2)}`;
                document.getElementById('in-93').innerText = `R${DAILY_DASHBOARD.fuel.inland.ulp93.toFixed(2)}`;
                document.getElementById('in-d50').innerText = `R${DAILY_DASHBOARD.fuel.inland.diesel50.toFixed(2)}`;
                document.getElementById('coast-95').innerText = `R${DAILY_DASHBOARD.fuel.coastal.ulp95.toFixed(2)}`;
                document.getElementById('coast-93').innerText = `R${DAILY_DASHBOARD.fuel.coastal.ulp93.toFixed(2)}`;
                document.getElementById('coast-d50').innerText = `R${DAILY_DASHBOARD.fuel.coastal.diesel50.toFixed(2)}`;
            }

            // Economy News Grid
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
                
                // Flexible match (ignoring case)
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
