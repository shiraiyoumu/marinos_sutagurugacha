const menu = [
    // トリコロールランド（東ゲート広場）
    { menu: "ストロベリーバブルワッフル", price: 1200, shop: "ベリーズベリー", area: "トリコロールランド", category: "sweets" },
    { menu: "ネギ塩牛タン丼", price: 1400, shop: "メディトリーナ", area: "トリコロールランド", category: "food" },
    { menu: "ケバブサンド", price: 800, shop: "カッパドキアキッチン", area: "トリコロールランド", category: "food" },
    { menu: "相模豚ミックス丼", price: 1700, shop: "炭火焼我が家のとん丼や", area: "トリコロールランド", category: "food" },
    { menu: "スペシャルティコーヒー", price: 650, shop: "WEEKEND", area: "トリコロールランド", category: "drink" },
    { menu: "トリコチュロス", price: 600, shop: "FIVE STARS", area: "トリコロールランド", category: "sweets" },
    { menu: "Lamb'zスペシャル２色丼", price: 1600, shop: "北海道ジンギスカンLamb'z", area: "トリコロールランド", category: "food" },
    { menu: "極上特製ローストビーフ丼", price: 1800, shop: "極みフーズ", area: "トリコロールランド", category: "food" },
    { menu: "ハブコロール", price: 700, shop: "HUB", area: "トリコロールランド", category: "sweets" },
    { menu: "牛たたきと帆立丼", price: 1400, shop: "宗谷岬間宮堂", area: "トリコロールランド", category: "food" },
    { menu: "炙りチーズタコライス", price: 1800, shop: "Hungry Drive", area: "トリコロールランド", category: "food" },
    { menu: "全部のせ丼", price: 1800, shop: "焼肉 里味亭", area: "トリコロールランド", category: "food" },
    { menu: "牛タンおろしグリルオニオンチーズバーガー", price: 1300, shop: "Hi!DINER", area: "トリコロールランド", category: "food" },
    { menu: "鮭虎丼", price: 1800, shop: "鮭虎", area: "トリコロールランド", category: "food" },
    { menu: "赤ねこコンボ丼", price: 1300, shop: "品川 赤ねこ", area: "トリコロールランド", category: "food" },
    { menu: "ハンバーグBENTO", price: 1600, shop: "BULL'S", area: "トリコロールランド", category: "food" },
    { menu: "牛たんハンバーグオムライス", price: 1200, shop: "ぐぅトラKitchen", area: "トリコロールランド", category: "food" },
    { menu: "ベビーカステラ", price: 800, shop: "TOKYO PUTICA", area: "トリコロールランド", category: "sweets" },
    { menu: "トリコロールだんご", price: 700, shop: "甘味処ぷー太郎", area: "トリコロールランド", category: "sweets" },

    // 西ゲート広場
    { menu: "黒毛和牛 温玉カルビ丼", price: 1900, shop: "TEN'S KITCHEN", area: "西ゲート広場", category: "food" },
    { menu: "ポルケッタ", price: 1500, shop: "コルポデラストレーガ", area: "西ゲート広場", category: "food" },
    { menu: "オムライス早矢仕ソース", price: 1400, shop: "Jigemon", area: "西ゲート広場", category: "food" },
    { menu: "スペシャルコンフィ弁当", price: 1800, shop: "アンドセジュール", area: "西ゲート広場", category: "food" },
    { menu: "よくばり豚まみれライス", price: 1100, shop: "KITCHEN REVEL", area: "西ゲート広場", category: "food" },
    { menu: "飛騨牛ボロネーゼの生パスタ", price: 1500, shop: "OGGI", area: "西ゲート広場", category: "food" },
    { menu: "マルゲリータ", price: 1200, shop: "pizza van", area: "西ゲート広場", category: "food" },
    { menu: "辛ネギとり天丼", price: 950, shop: "いちや", area: "西ゲート広場", category: "food" },
    { menu: "オムやきそば", price: 1000, shop: "よこちゃん", area: "西ゲート広場", category: "food" },
    { menu: "ロケットチキンセット (ライス・ポテト)", price: 1200, shop: "ROCKET CHICKEN", area: "西ゲート広場", category: "food" },
    { menu: "やみつき旨辛そうめん", price: 1000, shop: "そうめん専門甚-JIN-", area: "西ゲート広場", category: "food" },
    { menu: "季節の大福", price: 500, shop: "湘南しり餅", area: "西ゲート広場", category: "sweets" },
    { menu: "ハットトリックセット", price: 1600, shop: "GRILL TOKYO", area: "西ゲート広場", category: "food" },
    { menu: "ハワイアンサーモンポケ丼", price: 1500, shop: "nico's kitchen", area: "西ゲート広場", category: "food" },
    { menu: "台湾風まぜごはん", price: 1100, shop: "横浜点心屋台 吉清", area: "西ゲート広場", category: "food" },
    { menu: "ネギ玉トッピング", price: 1300, shop: "sunny side kitchen", area: "西ゲート広場", category: "food" },
    { menu: "本格うな重", price: 2500, shop: "うなぎのまんまる", area: "西ゲート広場", category: "food" },
    { menu: "げんこつミートコロッケ", price: 500, shop: "oka-tte", area: "西ゲート広場", category: "food" },
    { menu: "極丼", price: 1500, shop: "食堂新", area: "西ゲート広場", category: "food" },
    { menu: "燻製カヌレ", price: 700, shop: "燻製キッチンKEMUMAKI・KUN", area: "西ゲート広場", category: "sweets" },
    { menu: "炭火焙煎珈琲", price: 450, shop: "南蛮屋", area: "西ゲート広場", category: "drink" },

    // トリコロールポート
    { menu: "アサイービューティーボウル", price: 1200, shop: "THE_B", area: "トリコロールポート", category: "sweets" }
];

// サービスのURL（将来的にドメインを変えた場合はここだけ変更すればOK）
const SERVICE_URL = "https://fmarinos-sutagurugacha.com/marinos_sutagurugacha/";

let selectedBudget = 2000;
let isCustomBudget = false;

const budgetButtons = document.querySelectorAll(".budget-btn");
const customBudgetWrapper = document.getElementById("custom-budget-wrapper");
const customBudgetInput = document.getElementById("custom-budget-input");
const areaSelect = document.getElementById("area-select");
const categorySelect = document.getElementById("category-select");
const gachaButton = document.getElementById("gacha-button");
const resultDiv = document.getElementById("result");

budgetButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        budgetButtons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        if (btn.dataset.budget === "custom") {
            isCustomBudget = true;
            customBudgetWrapper.style.display = "flex";
            customBudgetInput.focus();
        } else {
            isCustomBudget = false;
            customBudgetWrapper.style.display = "none";
            selectedBudget = Number(btn.dataset.budget);
        }
    });
});

function pickMenu(targetBudget, area, mode) {
    let pool = [...menu];

    if (area !== "all") {
        pool = pool.filter(item => item.area === area);
    }

    if (mode === "food") {
        pool = pool.filter(item => item.category === "food");
    }

    // 予算内の商品だけを候補にし、シャッフルする
    const affordable = pool.filter(item => item.price <= targetBudget);
    const shuffled = affordable.sort(() => Math.random() - 0.5);
    const selectedItems = [];
    let total = 0;

    if (mode === "with-sweets") {
        const extras = shuffled.filter(item => item.category === "sweets" || item.category === "drink");
        if (extras.length > 0 && extras[0].price <= targetBudget) {
            selectedItems.push(extras[0]);
            total += extras[0].price;
        }
    }

    for (const item of shuffled) {
        if (selectedItems.includes(item)) continue;
        if (total + item.price <= targetBudget) {
            selectedItems.push(item);
            total += item.price;
        }
    }

    return { selectedItems, total };
}

function renderResult(selectedItems, total, budget) {
    if (selectedItems.length === 0) {
        resultDiv.innerHTML = `<p style="text-align:center;">条件に合う組み合わせが見つかりませんでした。予算やエリアを変えてもう一度回してみてください！</p>`;
        return;
    }

    const listHtml = selectedItems.map(item => `
        <li class="menu-card ${item.category}">
            <span class="area-badge">${item.area}</span>
            <div class="menu-name">${item.menu}</div>
            <div class="menu-meta">
                <span>${item.shop}</span>
                <span class="menu-price">${item.price.toLocaleString()}円</span>
            </div>
        </li>
    `).join("");

    const shareItemsText = selectedItems.map(item => `・${item.menu}（${item.shop} / ${item.area}）`).join("\n");
    const shareText = `今日のマリノススタグルはこれで決まり！🔵⚪️🔴\n\n予算${budget.toLocaleString()}円コースの結果👇\n${shareItemsText}\n合計：${total.toLocaleString()}円\n\nあなたも回してみる👇\n${SERVICE_URL}\n#fmarinos #マリノススタグルガチャ`;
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
    let activeBudget = selectedBudget;

    if (isCustomBudget) {
        const inputVal = Number(customBudgetInput.value);
        if (!inputVal || inputVal < 450) {
            resultDiv.innerHTML = `<p style="text-align:center; color:#e60012; font-weight:bold;">450円以上の金額を入力してください。</p>`;
            return;
        }
        activeBudget = inputVal;
    }

    const area = areaSelect.value;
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
            const { selectedItems, total } = pickMenu(activeBudget, area, mode);
            renderResult(selectedItems, total, activeBudget);
            gachaButton.disabled = false;
        }
    }, 80);
});
