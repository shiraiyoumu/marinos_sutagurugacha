const menu = [
    { menu: "シュラスコMIXイチボプレート", price: 1600, shop: "Bear's kitchen", category: "food" },
    { menu: "国産牛100%!!武骨BEEFハンバーグ BENTO", price: 1400, shop: "BULL'S", category: "food" },
    { menu: "チャンピオン弁当", price: 1700, shop: "北海道ジンギスカン Lamb'z", category: "food" },
    { menu: "温玉とり天丼", price: 950, shop: "いちや", category: "food" },
    { menu: "ハブコロール", price: 700, shop: "HUB", category: "food" },
    { menu: "ストロベリーバブルワッフル", price: 950, shop: "ベリーズベリー", category: "sweets" },
    { menu: "松坂牛ローストビーフ丼", price: 1800, shop: "極みフーズ", category: "food" },
    { menu: "チーズタコライス", price: 1500, shop: "Hungry Drive 1991", category: "food" },
    { menu: "ケバブサンド", price: 800, shop: "カッパドキアキッチン", category: "food" },
    { menu: "相模豚ミックス丼", price: 1400, shop: "炭火焼我が家のとん丼や", category: "food" },
    { menu: "スペシャリティコーヒー", price: 600, shop: "WEEKEND", category: "drink" },
    { menu: "燻製バターのカヌレ", price: 700, shop: "燻製キッチンKEMUMAKI・KUN", category: "sweets" },
    { menu: "魚介豚骨琉球まぜそば", price: 1000, shop: "M&M", category: "food" },
    { menu: "鮭虎丼", price: 1800, shop: "鮭虎", category: "food" },
    { menu: "ネギ塩牛タン丼", price: 1200, shop: "メディトリーナ", category: "food" },
    { menu: "赤ねこコンボ丼", price: 1200, shop: "赤ねこ", category: "food" },
    { menu: "レイソルカリーライス", price: 950, shop: "日立台カリーぶ", category: "food" },
    { menu: "たこザンギ", price: 600, shop: "小樽飯櫃", category: "food" },
    { menu: "チュロス", price: 500, shop: "Dandy Kitchen", category: "sweets" },
    { menu: "ヘーゼルナッツ香る贅沢チョコバナナクレープ", price: 850, shop: "ねこもち", category: "sweets" }
];

let selectedBudget = 2000;

const budgetButtons = document.querySelectorAll(".budget-btn");
const categorySelect = document.getElementById("category-select");
const gachaButton = document.getElementById("gacha-button");
const resultDiv = document.getElementById("result");

budgetButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        budgetButtons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        selectedBudget = Number(btn.dataset.budget);
    });
});

function pickMenu(targetBudget, mode) {
    const tolerance = targetBudget <= 1000 ? 300 : 500;
    let pool = [...menu];

    if (mode === "food") {
        pool = pool.filter(item => item.category === "food");
    }

    const shuffled = pool.sort(() => Math.random() - 0.5);
    const selectedItems = [];
    let total = 0;

    if (mode === "with-sweets") {
        const extras = shuffled.filter(item => item.category === "sweets" || item.category === "drink");
        if (extras.length > 0 && extras[0].price <= targetBudget + tolerance) {
            selectedItems.push(extras[0]);
            total += extras[0].price;
        }
    }

    for (const item of shuffled) {
        if (selectedItems.includes(item)) continue;
        if (total + item.price <= targetBudget + tolerance) {
            selectedItems.push(item);
            total += item.price;
        }
        if (total >= targetBudget - tolerance) {
            break;
        }
    }

    return { selectedItems, total };
}

function renderResult(selectedItems, total) {
    if (selectedItems.length === 0) {
        resultDiv.innerHTML = `<p style="text-align:center;">条件に合う組み合わせが見つかりませんでした。もう一度回してみてください！</p>`;
        return;
    }

    const listHtml = selectedItems.map(item => `
        <li class="menu-card ${item.category}">
            <div class="menu-name">${item.menu}</div>
            <div class="menu-meta">
                <span>${item.shop}</span>
                <span class="menu-price">${item.price.toLocaleString()}円</span>
            </div>
        </li>
    `).join("");

    const shareItemsText = selectedItems.map(item => `・${item.menu}（${item.shop}）`).join("\n");
    const shareText = `【マリノススタグルガチャ結果】\n予算${selectedBudget.toLocaleString()}円コース\n${shareItemsText}\n合計：${total.toLocaleString()}円\n#fmarinos #マリノススタグルガチャ`;
    const shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}`;

    resultDiv.innerHTML = `
        <h2 class="result-title">🎯 ガチャ結果</h2>
        <ul class="menu-list">${listHtml}</ul>
        <div class="total-box">
            <span>合計金額</span>
            <span class="total-price">${total.toLocaleString()}円</span>
        </div>
        <a href="${shareUrl}" target="_blank" rel="noopener noreferrer" class="share-btn">
            結果をXでシェアする
        </a>
    `;
}

gachaButton.addEventListener("click", () => {
    const mode = categorySelect.value;
    gachaButton.disabled = true;

    let count = 0;
    const maxCount = 10;

    const timer = setInterval(() => {
        const randomItem = menu[Math.floor(Math.random() * menu.length)];
        resultDiv.innerHTML = `
            <div class="rolling-box">
                <div>抽選中...</div>
                <div class="rolling-text">${randomItem.menu}</div>
            </div>
        `;
        count++;

        if (count >= maxCount) {
            clearInterval(timer);
            const { selectedItems, total } = pickMenu(selectedBudget, mode);
            renderResult(selectedItems, total);
            gachaButton.disabled = false;
        }
    }, 80);
});
