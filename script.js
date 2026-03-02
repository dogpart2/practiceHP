// 全域變數
let allGrants = [];
let filteredGrants = [];

// 頁面載入時執行
document.addEventListener('DOMContentLoaded', function() {
    loadGrantsData();
    setupEventListeners();
});

// 載入補助資料
async function loadGrantsData() {
    try {
        const response = await fetch('data.json');
        allGrants = await response.json();
        filteredGrants = allGrants;
        displayResults(allGrants);
        updateResultCount(allGrants.length);
    } catch (error) {
        console.error('載入資料失敗:', error);
        document.getElementById('results').innerHTML = 
            '<p style="text-align: center; color: red;">資料載入失敗，請稍後再試</p>';
    }
}

// 設定事件監聽器
function setupEventListeners() {
    // 搜尋按鈕
    document.getElementById('searchBtn').addEventListener('click', performSearch);
    
    // 搜尋框按 Enter
    document.getElementById('searchInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
    
    // 篩選器變更
    document.getElementById('categoryFilter').addEventListener('change', performSearch);
    document.getElementById('areaFilter').addEventListener('change', performSearch);
    
    // 重置按鈕
    document.getElementById('resetBtn').addEventListener('click', resetFilters);
}

// 執行搜尋
function performSearch() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const category = document.getElementById('categoryFilter').value;
    const area = document.getElementById('areaFilter').value;
    
    filteredGrants = allGrants.filter(grant => {
        // 關鍵字搜尋
        const matchesSearch = !searchTerm || 
            grant.name.toLowerCase().includes(searchTerm) ||
            grant.description.toLowerCase().includes(searchTerm) ||
            grant.organization.toLowerCase().includes(searchTerm);
        
        // 類別篩選
        const matchesCategory = !category || grant.category === category;
        
        // 地區篩選
        const matchesArea = !area || grant.area === area;
        
        return matchesSearch && matchesCategory && matchesArea;
    });
    
    displayResults(filteredGrants);
    updateResultCount(filteredGrants.length);
}

// 顯示結果
function displayResults(grants) {
    const resultsContainer = document.getElementById('results');
    const noResultsDiv = document.getElementById('noResults');
    
    if (grants.length === 0) {
        resultsContainer.style.display = 'none';
        noResultsDiv.style.display = 'block';
        return;
    }
    
    resultsContainer.style.display = 'grid';
    noResultsDiv.style.display = 'none';
    
    resultsContainer.innerHTML = grants.map(grant => `
        <div class="result-card">
            <h3>${grant.name}</h3>
            <div class="charity-name">🏢 ${grant.organization}</div>
            <div>
                <span class="tag category">${grant.category}</span>
                <span class="tag area">${grant.area}</span>
            </div>
            <p>${grant.description}</p>
            <div class="amount">💰 補助金額: ${grant.amount}</div>
            <p><strong>申請資格:</strong> ${grant.eligibility}</p>
            <div class="contact">
                <p>📞 聯絡電話: ${grant.phone}</p>
                ${grant.website ? `<p>🌐 網站: <a href="${grant.website}" target="_blank">${grant.website}</a></p>` : ''}
            </div>
        </div>
    `).join('');
}

// 更新結果數量
function updateResultCount(count) {
    const countElement = document.getElementById('resultCount');
    countElement.textContent = `共找到 ${count} 筆補助方案`;
}

// 重置篩選
function resetFilters() {
    document.getElementById('searchInput').value = '';
    document.getElementById('categoryFilter').value = '';
    document.getElementById('areaFilter').value = '';
    filteredGrants = allGrants;
    displayResults(allGrants);
    updateResultCount(allGrants.length);
}