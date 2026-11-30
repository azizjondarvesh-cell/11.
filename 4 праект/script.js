// =========================================================================
// 1. МОДЕЛИ КАЛОНИ 3D-И СТАНСИЯИ ОФТОБӢ (7 ҚИСМИ ҶУДОШАВАНДА МИСЛИ ВИДЕО)
// =========================================================================
function buildSolar3D(containerId, isGiant = false) {
    const container = document.getElementById(containerId);
    if (!container) return null;

    const scaleBase = isGiant ? 1.48 : 0.92;

    container.innerHTML = `
        <div style="width:100%; height:100%; display:flex; align-items:center; justify-content:center; perspective:1400px; overflow:hidden; user-select:none;">
            <div class="solar-rig" style="position:relative; width:380px; height:290px; transform-style:preserve-3d; transition:transform 0.08s ease-out;">
                
                <!-- 1. ШИШАИ МУҲОФИЗАТИИ ЗИДДИЗАРБА (ҚАБАТИ БОЛОӢ) -->
                <div class="s-glass" style="position:absolute; left:30px; top:10px; width:320px; height:130px; background:linear-gradient(135deg, rgba(255,255,255,0.35), rgba(0,242,254,0.12)); border:2px solid #fff; border-radius:10px; box-shadow:0 0 25px rgba(255,255,255,0.25); transform:rotateX(40deg); transition:transform 0.12s; pointer-events:none;">
                    <span style="position:absolute; top:6px; right:10px; font-size:9px; font-weight:900; color:#fff; background:rgba(0,0,0,0.6); padding:2px 6px; border-radius:4px;">TEMPERED GLASS 3.2MM</span>
                </div>

                <!-- 2. ПАНЕЛИ ОФТОБИИ N-TYPE 580W (ҲУҶАЙРАҲОИ 3D) -->
                <div class="s-panel" style="position:absolute; left:30px; top:18px; width:320px; height:130px; background:linear-gradient(135deg, #07193d 0%, #103c8c 50%, #051129 100%); border:3px solid #ffb703; border-radius:10px; box-shadow:0 18px 40px rgba(255,183,3,0.45); display:grid; grid-template-columns:repeat(6, 1fr); gap:4px; padding:6px; transform:rotateX(40deg); transition:transform 0.12s;">
                    ${Array(18).fill('<div style="background:linear-gradient(180deg, rgba(0,210,255,0.35), rgba(0,100,255,0.15)); border:1px solid rgba(255,215,0,0.4); border-radius:2px;"></div>').join('')}
                </div>

                <!-- 3. КОНТРОЛЛЕРИ MPPT (ҚАБАТИ МИЁНА) -->
                <div class="s-mppt" style="position:absolute; left:115px; top:112px; width:150px; height:32px; background:linear-gradient(90deg, #ff006e, #fb5607); border:2px solid #ffd166; border-radius:6px; display:flex; align-items:center; justify-content:center; font-family:'Orbitron',sans-serif; font-size:10px; font-weight:900; color:#fff; box-shadow:0 0 20px rgba(255,0,110,0.6); transition:transform 0.12s;">
                    MPPT TRACKER 120A
                </div>

                <!-- 4. ИНВЕРТОРИ ГИБРИДИИ SMART 6.2kW (ЧАП) -->
                <div class="s-inverter" style="position:absolute; left:35px; top:152px; width:145px; height:120px; background:linear-gradient(180deg, #ffffff 0%, #cbd5e1 100%); border-radius:12px; border:3px solid #fb5607; box-shadow:0 15px 35px rgba(0,0,0,0.8); display:flex; flex-direction:column; align-items:center; justify-content:center; color:#0f172a; transition:transform 0.12s;">
                    <div style="width:95px; height:34px; background:#090d16; border-radius:6px; color:#00f5d4; font-family:'Orbitron',sans-serif; font-size:12px; font-weight:900; display:flex; align-items:center; justify-content:center; margin-bottom:6px; border:1px solid #00f5d4;">6.2 kW PRO</div>
                    <div style="font-size:11px; font-weight:900; color:#fb5607;">HYBRID INVERTER</div>
                    <div style="font-size:9px; color:#475569; font-weight:700;">PURE SINE WAVE 220V</div>
                </div>

                <!-- 5. БАТАРЕЯИ ЛИТИЙИИ LiFePO4 5.12kWh (РОСТ) -->
                <div class="s-battery" style="position:absolute; left:195px; top:152px; width:150px; height:120px; background:linear-gradient(180deg, #2d0a42 0%, #12051c 100%); border-radius:12px; border:3px solid #ffb703; box-shadow:0 15px 35px rgba(255,183,3,0.4); display:flex; flex-direction:column; align-items:center; justify-content:center; transition:transform 0.12s;">
                    <div style="font-family:'Orbitron',sans-serif; font-size:15px; font-weight:900; color:#ffb703;">LiFePO4</div>
                    <div style="font-size:11px; color:#fff; font-weight:700; margin-top:3px;">51.2V • 100Ah</div>
                    <div style="width:78%; height:10px; background:#1e293b; border-radius:5px; margin-top:10px; overflow:hidden; border:1px solid #ffb703;">
                        <div class="bat-fill" style="width:94%; height:100%; background:linear-gradient(90deg, #00e676, #ffb703);"></div>
                    </div>
                    <div style="font-size:9px; color:#00e676; margin-top:4px; font-weight:800;">CHARGE: 94% ACTIVE</div>
                </div>

            </div>
        </div>
    `;

    const rig = container.querySelector('.solar-rig');
    const glass = container.querySelector('.s-glass');
    const panel = container.querySelector('.s-panel');
    const mppt = container.querySelector('.s-mppt');
    const inverter = container.querySelector('.s-inverter');
    const battery = container.querySelector('.s-battery');

    return {
        setTransform(rotY, rotX = 12, explodeFactor = 0) {
            rig.style.transform = `scale(${scaleBase}) rotateX(${rotX}deg) rotateY(${rotY}deg)`;
            glass.style.transform = `rotateX(40deg) translateY(${-explodeFactor * 75}px) translateZ(${explodeFactor * 55}px)`;
            panel.style.transform = `rotateX(40deg) translateY(${-explodeFactor * 35}px) translateZ(${explodeFactor * 25}px)`;
            mppt.style.transform = `translateY(${-explodeFactor * 10}px) translateZ(${explodeFactor * 45}px)`;
            inverter.style.transform = `translateX(${-explodeFactor * 55}px) translateY(${explodeFactor * 28}px)`;
            battery.style.transform = `translateX(${explodeFactor * 55}px) translateY(${explodeFactor * 28}px)`;
        }
    };
}

// 1. 3D-и Калони Hero (бо гардиши зинда ва муш)
const heroSolar = buildSolar3D('heroSolar3D', true);
let heroAngle = -15;
let heroDragging = false;
let heroLastX = 0;

const heroBox = document.getElementById('heroSolar3D');
if (heroBox) {
    heroBox.onmousedown = e => { heroDragging = true; heroLastX = e.clientX; };
    window.addEventListener('mouseup', () => heroDragging = false);
    window.addEventListener('mousemove', e => {
        if (heroDragging && heroSolar) {
            heroAngle += (e.clientX - heroLastX) * 0.6;
            heroLastX = e.clientX;
            heroSolar.setTransform(heroAngle, 12, 0.15);
        }
    });
}

// 2. 3D-и Лаборатория (ҲАНГОМИ СКРОЛЛ МИСЛИ ВИДЕО ҚИСМ-ҚИСМ ҶУДО МЕШАВАД)
const labSolar = buildSolar3D('labSolar3D', true);
let labManualExplode = false;
let nightMode = false;
let smoothScrollProgress = 0;

function toggleSolarExplode() {
    labManualExplode = !labManualExplode;
}

function toggleNightMode() {
    nightMode = !nightMode;
    const viewer = document.querySelector('.lab-viewer');
    if (viewer) {
        viewer.style.background = nightMode
            ? "radial-gradient(circle, #061826 0%, #02060d 90%)"
            : "radial-gradient(circle, #38124a 0%, #14081c 80%)";
    }
}

// Пайваст кардани ҳаракати скролл ба 3D (Scrollytelling мисли видео)
setInterval(() => {
    heroAngle += 0.45;
    if (!heroDragging && heroSolar) {
        heroSolar.setTransform(Math.sin(heroAngle * 0.03) * 32, 13, 0.12);
    }

    const labSection = document.getElementById('solar-3d-lab');
    if (labSection && labSolar) {
        const rect = labSection.getBoundingClientRect();
        const winH = window.innerHeight;
        // Ҳисоби дақиқи мавқеи скролл (аз 0 то 1)
        let rawProgress = (winH - rect.top) / (rect.height + winH * 0.4);
        rawProgress = Math.min(1, Math.max(0, rawProgress));

        const targetExp = labManualExplode ? 1 : rawProgress;
        smoothScrollProgress += (targetExp - smoothScrollProgress) * 0.12;

        const rotY = -28 + (smoothScrollProgress * 56);
        const rotX = 16 - (smoothScrollProgress * 8);
        labSolar.setTransform(rotY, rotX, smoothScrollProgress);
    }
}, 25);
// =========================================================================
// 2. ҲИСОБКУНАКИ ДАҚИҚИ БАРҚИ ХОНА БАРОИ ТОҶИКИСТОН
// =========================================================================
function calculateSolarSystem() {
    const checks = document.querySelectorAll('.app-check input:checked');
    let totalWatts = 0;
    checks.forEach(c => totalWatts += parseInt(c.value));

    const resultBox = document.getElementById('solarCalcResult');
    if (totalWatts === 0) {
        resultBox.style.display = 'block';
        resultBox.innerHTML = "Лутфан ҳадди ақал як таҷҳизоти хонаро интихоб кунед!";
        return;
    }

    const recommendedInverter = totalWatts <= 2500 ? "3.5 кВт Гибрид" : totalWatts <= 5000 ? "6.2 кВт Гибрид" : "10.2 кВт Гибрид";
    const panelsCount = Math.ceil((totalWatts * 1.4) / 580);
    const estPrice = (panelsCount * 1450) + (totalWatts <= 2500 ? 4800 : 8500);

    resultBox.style.display = 'block';
    resultBox.innerHTML = `
        <h3 style="color:#ffb703; margin-bottom:8px;">⚡ НАТИҶАИ ҲИСОБИ СТАНСИЯИ ШУМО:</h3>
        <p>• Иқтидори умумии таҷҳизоти интихобшуда: <b>${totalWatts} Вт</b></p>
        <p>• Инвертори тавсияшаванда: <b style="color:#00f5d4;">${recommendedInverter}</b></p>
        <p>• Шумораи панелҳои офтобӣ (580W): <b>${panelsCount} дона</b></p>
        <p>• Арзиши тахминии комплект бо насб дар Тоҷикистон: <b style="color:#ffb703; font-size:20px;">${estPrice.toLocaleString()} сомонӣ</b></p>
    `;
}

// =========================================================================
// 3. КАТАЛОГИ 3D-И ТАҶҲИЗОТИ ОФТОБӢ
// =========================================================================
const solarProducts = [
    {
        id: 1,
        name: "Комплекти «Хонаи Ором 3.5 кВт»",
        desc: "4 панел (580W) + Инвертор 3.5кВт + Аккумулятор 2.5кВт/соат. Барои рӯшноӣ, ТВ, яхдон ва Wi-Fi.",
        price: "11,800 сомонӣ",
        specs: "Кафолат: 10 сол | Насб дар Душанбе ва Хатлон ройгон"
    },
    {
        id: 2,
        name: "Комплекти «Оилаи Калон 6.2 кВт»",
        desc: "8 панел (580W) + Инвертор 6.2кВт + Батареяи LiFePO4 5.12кВт/соат. Кондитсионер ва насосро мебардорад.",
        price: "21,500 сомонӣ",
        specs: "Кафолат: 15 сол | Кори бефосила 24/7"
    },
    {
        id: 3,
        name: "Комплекти «Бизнес ва Ҳавлӣ 10.2 кВт»",
        desc: "14 панел (580W) + Инвертор 10.2кВт + 2 Батареяи LiFePO4 (10.24кВт/соат). Истиқлолияти пурраи барқ.",
        price: "36,900 сомонӣ",
        specs: "Кафолат: 25 сол ба панелҳо | Мониторинг тавассути телефон"
    },
    {
        id: 4,
        name: "Батареяи LiFePO4 51.2V 100Ah (5.12 кВт·с)",
        desc: "Аккумулятори литийии насли нав бо дисплейи Smart BMS. 6000 давраи пуркунӣ.",
        price: "8,900 сомонӣ",
        specs: "Вазн: 45 кг | Муҳлати хизмат: 15 сол"
    },
    {
        id: 5,
        name: "Панели Офтобии Longi Hi-MO 6 (580W)",
        desc: "Панели дутарафа (Bifacial) бо шишаи мустаҳкам. Ҳатто дар ҳавои абрнок барқ медиҳад.",
        price: "1,450 сомонӣ",
        specs: "Андоза: 2278×1134 мм | Самаранокӣ: 22.8%"
    },
    {
        id: 6,
        name: "Инвертори Гибридии Must / Deye 6.2 кВт",
        desc: "Бо функсияи Wi-Fi ва кори бе аккумулятор (танҳо аз офтоб ва шабака).",
        price: "5,400 сомонӣ",
        specs: "Шиддат: 48V | Муҳофизат аз расиши кӯтоҳ"
    }
];

const prodGrid = document.getElementById('solarProductsGrid');
if (prodGrid) {
    solarProducts.forEach((item, index) => {
        const card = document.createElement('div');
        card.className = 'solar-card';
        card.onclick = () => openSolarModal(item);

        const miniId = `mini3d_${index}`;
        card.innerHTML = `
            <div id="${miniId}" class="mini-3d-stage"></div>
            <h3>${item.name}</h3>
            <p>${item.desc}</p>
            <div class="price-row">
                <b>${item.price}</b>
                <span class="view-3d-pill"><i class="fas fa-cube"></i> 3D VIEW</span>
            </div>
        `;
        prodGrid.appendChild(card);

        const mini3D = buildSolar3D(miniId, false);
        if (mini3D) mini3D.setTransform(-18 + (index * 6), 12, 0.25);
    });
}

// Modal 3D барои ҳар як таҷҳизот
let modalSolar3D = null;
let modalAngle = -15;
let modalDrag = false;
let modalLastX = 0;

function openSolarModal(item) {
    document.getElementById('solarModal').style.display = 'flex';
    document.getElementById('modalSolarDetails').innerHTML = `
        <span style="color:#ffb703; font-weight:800; font-size:12px;">3D МОДЕЛИ ТАҶҲИЗОТ</span>
        <h2 style="font-family:'Orbitron',sans-serif; margin:8px 0;">${item.name}</h2>
        <div style="font-size:26px; font-weight:900; color:#ffb703; margin-bottom:12px;">${item.price}</div>
        <p style="color:#ffd6a5; line-height:1.6; margin-bottom:15px;">${item.desc}</p>
        <p style="background:rgba(255,183,3,0.12); padding:10px; border-left:3px solid #ffb703; margin-bottom:18px; font-size:14px;">${item.specs}</p>
        <button class="btn-sunset-primary" style="width:100%;" onclick="alert('Фармоиш барои ${item.name} қабул шуд! Мутахассисони мо бо шумо тамос мегиранд.')">
            <i class="fas fa-phone-alt"></i> ФАРМОИШ ВА НАСБ ДАР ТОҶИКИСТОН
        </button>
    `;

    modalSolar3D = buildSolar3D('modalSolar3D', true);
    if (modalSolar3D) modalSolar3D.setTransform(modalAngle, 14, 0.85);

    const mBox = document.getElementById('modalSolar3D');
    mBox.onmousedown = e => { modalDrag = true; modalLastX = e.clientX; };
    window.onmouseup = () => modalDrag = false;
    window.onmousemove = e => {
        if (modalDrag && modalSolar3D) {
            modalAngle += (e.clientX - modalLastX) * 0.6;
            modalLastX = e.clientX;
            modalSolar3D.setTransform(modalAngle, 14, 0.85);
        }
    };
}

function closeSolarModal() {
    document.getElementById('solarModal').style.display = 'none';
}
