/* =========================================
   THE BUZZZZ DATABASE
   Update your markets, lottery, and news here daily!
   ========================================= */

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

const CURRENT_AFFAIRS = [
    {
        id: "interest-rates-2026",
        category: "Economy",
        title: "Interest Rates Hold Steady Amid Inflation Fears",
        image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        description: "The Reserve Bank announces no changes to the repo rate this quarter, providing brief relief to homeowners.",
        full_article: `
            <p>In a highly anticipated announcement today, the South African Reserve Bank (SARB) opted to keep the repurchase rate unchanged at its current levels. This decision provides temporary, albeit crucial, relief to consumers who have been battling a significantly high cost of living over the past two years.</p>
            <p>Economists from major financial institutions had largely predicted this move, citing a recent stabilization in core inflation data. The Consumer Price Index (CPI) showed a slight dip last month, largely driven by a temporary easing in global food supply chains.</p>
            <h3>What the Governor Said</h3>
            <p>"While we are seeing positive signs in domestic inflation containment, we remain highly vigilant," stated the SARB governor during the afternoon press briefing. "Global oil prices and geopolitical tensions remain significant risk factors going into the winter months. We are not yet in a position to begin a cutting cycle."</p>
            <h3>What This Means For You</h3>
            <p>If you have a home loan, vehicle finance, or credit card debt linked to the prime lending rate, your monthly repayments will not increase this month. However, financial advisors across the board are warning consumers against taking on new, unnecessary debt.</p>
            <p>Market analysts suggest that a true rate-cutting cycle is not expected to begin until the fourth quarter of 2026, meaning household budgets will need to remain tight for the foreseeable future.</p>
        `
    },
    {
        id: "election-gauteng-polls",
        category: "Politics",
        title: "Election 2026: The Final Countdown in Gauteng",
        image: "https://images.unsplash.com/photo-1540910419892-4a36d2c3266c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        description: "Key battlegrounds are heating up as the latest polls show an incredibly tight race across the province.",
        full_article: `
            <p>With just weeks remaining until the 2026 national and provincial elections, political parties are heavily concentrating their resources in Gauteng. The province, holding the largest portion of registered voters, has officially become the most contested battleground in South African political history.</p>
            <p>Recent independent polling released this morning suggests a major shift in voter sentiment. Data indicates that a coalition government is almost certain for the province, as no single political party is currently tracking to win an outright 50+1% majority.</p>
            <h3>The Urban vs. Rural Divide</h3>
            <p>Analysts point to a growing disconnect between urban centers like Johannesburg and Pretoria, where independent candidates and smaller opposition parties are gaining immense traction, compared to the more traditional voting patterns on the provincial outskirts.</p>
            <p>"Voters in 2026 are highly pragmatic," noted Dr. Sipho Mthembu, an independent political analyst. "They are looking past historical loyalties and are voting strictly on service delivery metrics: water, electricity, and local infrastructure."</p>
            <h3>What to Expect on Voting Day</h3>
            <p>The IEC has assured the public that all voting stations are fully equipped to handle what is expected to be a record voter turnout. Citizens are urged to check their registration status online before heading to the polls next month.</p>
        `
    },
    {
        id: "tyla-wins-award",
        category: "Mzansi News",
        title: "Tyla Scoops Yet Another International Award",
        image: "https://images.unsplash.com/photo-1493225457124-a1a2a5f5f921?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        description: "The South African superstar continues her global dominance with a massive win at last night's ceremony.",
        full_article: `
            <p>South African music sensation Tyla has done it again. The 24-year-old artist took home the top prize for Best Global African Artist at last night's prestigious music awards in Los Angeles, further cementing her status as a global pop icon.</p>
            <p>Dressed in a stunning custom gown designed by a local Johannesburg designer, Tyla accepted the award to a standing ovation. Her hit single, which dominated the Billboard charts for 14 consecutive weeks, was praised by the academy for its innovative blend of Amapiano beats and contemporary R&B.</p>
            <h3>A Win for Mzansi</h3>
            <p>"This isn't just my award, this is for everyone back home," Tyla said during her emotional acceptance speech. "To every kid in South Africa making beats in their bedroom: the world is listening to us now. Keep going."</p>
            <p>Fans took to social media immediately, pushing #TylaWins to the number one trending topic worldwide within minutes of the announcement. She is expected to return to South Africa next month for a highly anticipated, sold-out homecoming tour.</p>
        `
    },
    {
        id: "eskom-grid-update",
        category: "Economy",
        title: "Eskom Grid Update: Weekend Outlook Improves",
        image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        description: "The latest schedule shows a positive trend for generation capacity heading into the weekend.",
        full_article: `
            <p>In a rare piece of good news for businesses and households alike, Eskom has released its grid projection for the upcoming weekend, noting a significantly improved generation capacity.</p>
            <p>According to the utility's latest system status report, the return to service of three major generation units at the Kusile and Medupi power stations has bolstered the grid's reserves. As a result, load shedding will be fully suspended from 05:00 on Saturday morning until 16:00 on Sunday afternoon.</p>
            <h3>The Long-Term Outlook</h3>
            <p>While the weekend reprieve is welcomed, the Minister of Electricity cautioned during a morning briefing that the system remains vulnerable. "We are seeing the fruits of our aggressive maintenance schedule," the Minister stated, "but we urge consumers to continue using electricity sparingly, particularly during the evening peaks."</p>
            <p>Local business chambers have praised the improved stability, noting that uninterrupted weekends are vital for the recovery of the retail and hospitality sectors which rely heavily on weekend foot traffic.</p>
        `
    },
    {
        id: "siya-documentary",
        category: "Mzansi News",
        title: "Siya Kolisi's New Documentary Finally Drops",
        image: "https://images.unsplash.com/photo-1519315901367-f34f915fa8e7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        description: "A behind-the-scenes look at the Springbok captain's grueling journey to the World Cup.",
        full_article: `
            <p>The highly anticipated documentary chronicling Siya Kolisi's incredible road to leading the Springboks to another World Cup victory is finally available to stream globally, and the reviews are universally glowing.</p>
            <p>Titled "Captain's Call," the two-hour feature offers an unprecedented, raw look behind the scenes of the Springbok camp. It details Kolisi's grueling rehabilitation from a severe knee injury just months before the tournament, featuring intimate interviews with the medical team that got him back on the field.</p>
            <h3>More Than Just Rugby</h3>
            <p>While the rugby action sequences are thrilling, critics have highlighted the film's emotional core as its strongest asset. The documentary explores Kolisi's leadership style, his deep connection to his community, and the immense pressure of uniting a nation through sport.</p>
            <p>"It is a masterclass in resilience," wrote one prominent film critic this morning. "You don't need to understand a single rule of rugby to be moved to tears by what this team, and this man, managed to achieve."</p>
            <p>The documentary is currently the number one most-streamed film in South Africa today.</p>
        `
    },
    {
        id: "coalition-talks",
        category: "Politics",
        title: "New Coalition Scenarios Emerge Post-Election",
        image: "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        description: "Experts weigh in on the most likely political alliances as the landscape shifts rapidly.",
        full_article: `
            <p>With the political landscape looking more fractured than ever, political analysts are working overtime to draft new models for potential national and provincial coalitions following the upcoming 2026 elections.</p>
            <p>The era of single-party dominance appears to be drawing to a close, forcing historically opposed political rivals to open back-channel negotiations. Reports surfaced this morning of high-level meetings occurring between key opposition leaders in an attempt to form a unified front in critical metros.</p>
            <h3>The Sticking Points</h3>
            <p>While the willingness to govern jointly seems higher than in previous election cycles, major policy differences remain massive hurdles. Key sticking points include economic policy, state-owned enterprise privatization, and land reform strategies.</p>
            <p>"A coalition is easy to form on paper, but incredibly difficult to execute in government," warned an independent researcher from the Institute for Security Studies. "If these parties cannot agree on a fundamental economic framework before the election, any resulting coalition will be highly unstable."</p>
            <p>Citizens are watching these developments closely, as the resulting alliances will dictate the trajectory of the country's economic recovery for the next five years.</p>
        `
    },
    {
        id: "national-disaster",
        category: "Urgent",
        title: "National Disaster Declared: What You Need to Know",
        image: "https://images.unsplash.com/photo-1527482797697-8795b05a13fe?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        description: "Severe storm systems have triggered a massive response from the government.",
        full_article: `
            <p>The Department of Cooperative Governance and Traditional Affairs (COGTA) has officially classified the severe storm systems currently battering multiple provinces as a National Disaster, unlocking emergency funding and military support for rescue operations.</p>
            <p>The Western Cape remains the epicenter of the crisis and is currently operating under a Level 8 weather warning issued by the South African Weather Service (SAWS). Significant flooding has been reported across coastal towns, with infrastructure damage severing access to several remote communities.</p>
            <h3>Relief Efforts Underway</h3>
            <p>The South African National Defence Force (SANDF) has been deployed to assist local emergency services with evacuations and the distribution of crucial supplies. Non-governmental organizations (NGOs) like Gift of the Givers are already on the ground, setting up temporary shelters in community halls and schools.</p>
            <p>Citizens in affected areas are strongly advised to remain indoors, avoid crossing flooded roads or bridges, and keep emergency supplies readily available.</p>
            <h3>Emergency Contacts</h3>
            <ul>
                <li><strong>National Emergency Number:</strong> 112 from any cellphone</li>
                <li><strong>Ambulance and Fire:</strong> 10177</li>
                <li><strong>Police:</strong> 10111</li>
            </ul>
        `
    }
];

/* =========================================
   WEBSITE AUTOMATION LOGIC (DO NOT TOUCH)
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

    // --- HOME PAGE LOGIC (index.html) ---
    if(document.getElementById('news-container')) {
        const container = document.getElementById('news-container');
        container.innerHTML = ''; 
        // Show first 6 articles on home page (exclude the urgent one used in hero)
        const homeArticles = CURRENT_AFFAIRS.filter(n => n.category !== 'Urgent').slice(0, 6);
        homeArticles.forEach(news => { container.innerHTML += createNewsCard(news); });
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
            const econNews = CURRENT_AFFAIRS.filter(n => n.category === 'Economy');
            econNews.forEach(news => { econContainer.innerHTML += createNewsCard(news); });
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
            
            const filteredNews = CURRENT_AFFAIRS.filter(n => n.category === categoryFilter);
            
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
            document.getElementById('error-message').style.display = 'block';
        }
    }
});