// =========================================================================
// 1. МУҲАРРИКИ 3D-И ВОҚЕИИ LEO PUMP (БО ГРАФИКАИ МЕТАЛЛӢ ВА ЧАРХЗАНАНДА)
// =========================================================================
function create3DPump(containerId, bodyColor = "#00995d") {
    const container = document.getElementById(containerId);
    if (!container) return null;

    container.innerHTML = `
        <div style="width:100%; height:100%; display:flex; align-items:center; justify-content:center; perspective:1200px; overflow:hidden; user-select:none;">
            <div class="rig" style="position:relative; width:500px; height:280px; transform-style:preserve-3d; transition: transform 0.08s ease-out;">
                
                <!-- Сояи зери мотор -->
                <div style="position:absolute; left:60px; bottom:10px; width:360px; height:30px; background:radial-gradient(ellipse at center, rgba(0,242,254,0.35) 0%, transparent 70%); filter:blur(6px);"></div>

                <!-- 1. ВЕНТИЛЯТОРИ ХУНУККУНӢ (АҚИБ) -->
                <div class="p-fan" style="position:absolute; left:15px; top:55px; width:68px; height:155px; background:linear-gradient(180deg, #ff0055 0%, #8a002e 50%, #3d0014 100%); border-radius:28px 6px 6px 28px; border:2px solid #ff6699; box-shadow:-8px 0 25px rgba(255,0,85,0.6), inset 0 0 15px rgba(255,255,255,0.3); display:flex; flex-direction:column; align-items:center; justify-content:center; transition:transform 0.2s;">
                    <div style="width:45px; height:6px; background:#1a0009; margin:4px 0; border-radius:3px;"></div>
                    <div style="width:45px; height:6px; background:#1a0009; margin:4px 0; border-radius:3px;"></div>
                    <div style="width:45px; height:6px; background:#1a0009; margin:4px 0; border-radius:3px;"></div>
                    <div style="width:45px; height:6px; background:#1a0009; margin:4px 0; border-radius:3px;"></div>
                    <span style="font-size:9px; font-weight:900; color:#fff; margin-top:4px;">COOLER</span>
                </div>

                <!-- 2. ПЕЧИ МИСИНИ ДОХИЛӢ (100% COPPER WINDING) -->
                <div class="p-copper" style="position:absolute; left:95px; top:68px; width:145px; height:130px; background:repeating-linear-gradient(90deg, #f59e0b 0px, #d97706 6px, #78350f 6px, #78350f 12px); border-radius:12px; border:2px solid #fcd34d; box-shadow:0 0 25px rgba(245,158,11,0.6); display:flex; align-items:center; justify-content:center; transition:transform 0.2s;">
                    <span style="background:rgba(0,0,0,0.75); color:#fcd34d; padding:3px 8px; font-size:10px; font-weight:900; border-radius:4px;">100% COPPER</span>
                </div>

                <!-- 3. КОРПУСИ АСОСИИ LEO (CAST ALUMINUM) -->
                <div class="p-body" style="position:absolute; left:88px; top:48px; width:180px; height:170px; background:linear-gradient(180deg, ${bodyColor} 0%, #053b26 60%, #021a10 100%); border-radius:14px; border:2px solid #00f2fe; box-shadow:0 20px 40px rgba(0,0,0,0.85), inset 0 4px 15px rgba(255,255,255,0.35); display:flex; flex-direction:column; align-items:center; justify-content:center; transition:transform 0.2s;">
                    <div style="font-family:'Orbitron',sans-serif; font-size:32px; font-weight:900; color:#fff; letter-spacing:4px; text-shadow:0 0 15px #00f2fe;">LEO</div>
                    <div style="background:#fcee09; color:#000; font-size:10px; font-weight:900; padding:2px 8px; border-radius:3px; margin-top:2px;">HYDRO TURBO</div>
                    <div style="width:88%; height:5px; background:rgba(0,0,0,0.55); margin-top:14px; border-radius:2px;"></div>
                    <div style="width:88%; height:5px; background:rgba(0,0,0,0.55); margin-top:6px; border-radius:2px;"></div>
                    <div style="width:88%; height:5px; background:rgba(0,0,0,0.55); margin-top:6px; border-radius:2px;"></div>
                </div>

                <!-- 4. ҚУТТИИ ИДОРАКУНИИ SMART (БОЛО) -->
                <div class="p-box" style="position:absolute; left:132px; top:-10px; width:92px; height:52px; background:linear-gradient(135deg, #00f2fe 0%, #0284c7 100%); border-radius:8px; border:2px solid #fff; box-shadow:0 0 25px rgba(0,242,254,0.8); display:flex; flex-direction:column; align-items:center; justify-content:center; color:#000; font-weight:900; transition:transform 0.2s;">
                    <span style="font-family:'Orbitron',sans-serif; font-size:11px;">LEO ECU</span>
                    <span style="font-size:9px;">220V / 50Hz</span>
                </div>

                <!-- 5. ПАРРАИ ОБКАШИИ БИРИНҶӢ / AISI 304 (IMPELLER) -->
                <div class="p-imp" style="position:absolute; left:278px; top:68px; width:36px; height:130px; background:repeating-linear-gradient(0deg, #fcee09 0px, #fcee09 9px, #92400e 9px, #92400e 18px); border-radius:8px; border:2px solid #fff; box-shadow:0 0 25px rgba(252,238,9,0.9); transition:transform 0.2s;"></div>

                <!-- 6. САРПӮШИ ЧӮЯНИИ ПЕШ (VOLUTE CASING) -->
                <div class="p-head" style="position:absolute; left:322px; top:42px; width:102px; height:182px; background:linear-gradient(180deg, #334155 0%, #1e293b 50%, #090d16 100%); border-radius:12px 42px 42px 12px; border:2px solid #00f2fe; box-shadow:10px 15px 35px rgba(0,0,0,0.9), inset 0 0 18px rgba(0,242,254,0.25); display:flex; align-items:center; justify-content:center; transition:transform 0.2s;">
                    <!-- Қубури баромад (Боло) -->
                    <div style="position:absolute; top:-32px; left:28px; width:38px; height:32px; background:linear-gradient(90deg, #475569, #1e293b); border:2px solid #00f2fe; border-bottom:none;"></div>
                    <!-- Қубури даромад (Пеш) -->
                    <div style="position:absolute; right:-28px; top:68px; width:28px; height:46px; background:linear-gradient(180deg, #475569, #1e293b); border:2px solid #ff0055; border-left:none;"></div>
                    <div style="text-align:center;">
                        <div style="font-family:'Orbitron',sans-serif; font-size:11px; color:#00f2fe; font-weight:900;">CAST IRON</div>
                        <div style="font-size:9px; color:#fff;">MAX 9.8 BAR</div>
                    </div>
                </div>

                <!-- Пояи металлии мотор -->
                <div style="position:absolute; left:105px; bottom:24px; width:146px; height:26px; background:#1e293b; border-bottom:4px solid #ff0055; border-radius:4px;"></div>
            </div>
        </div>
    `;

    const rig = container.querySelector('.rig');
    const fan = container.querySelector('.p-fan');
    const copper = container.querySelector('.p-copper');
    const body = container.querySelector('.p-body');
    const box = container.querySelector('.p-box');
    const imp = container.querySelector('.p-imp');
    const head = container.querySelector('.p-head');

    return {
        update(exp, rotY = -18, rotX = 12) {
            rig.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg)`;
            fan.style.transform = `translateX(${-exp * 80}px)`;
            copper.style.transform = `translateY(${exp * 55}px)`;
            body.style.transform = `translateY(${-exp * 20}px)`;
            box.style.transform = `translateY(${-exp * 60}px)`;
            imp.style.transform = `translateX(${exp * 55}px) rotateX(${exp * 540}deg)`;
            head.style.transform = `translateX(${exp * 115}px)`;
        }
    };
}

// Оғози 3D-и асосӣ дар саҳифа
const mainPump = create3DPump('hero3DCanvas', '#00995d');
let manualExplode = false;
let angle = 0;

function toggleAutoExplode() {
    manualExplode = !manualExplode;
}

setInterval(() => {
    if (!mainPump) return;
    angle += 0.04;
    const sec = document.getElementById('scrolly-3d');
    const rect = sec.getBoundingClientRect();
    const maxScroll = sec.offsetHeight - window.innerHeight;
    let exp = manualExplode ? 1 : 0;

    if (!manualExplode && rect.top <= 0 && maxScroll > 0) {
        exp = Math.min(1, Math.max(0, Math.abs(rect.top) / maxScroll));
    }

    mainPump.update(exp, Math.sin(angle) * 32, 14);
    const statusEl = document.getElementById('explodeStatus');
    if (statusEl) statusEl.textContent = `${Math.round(exp * 100)}%`;
}, 30);
// =========================================================================
// 2. ГЕНЕРАТОРИ СУРАТҲОИ 100% КАФОЛАТНОКИ НАСОСҲОИ LEO
// =========================================================================
function createPumpSVGImage(modelName, powerText, mainColor) {
    const svg = `
    <svg xmlns="http://w3.org" width="600" height="380" viewBox="0 0 600 380">
        <defs>
            <radialGradient id="bg" cx="50%" cy="50%" r="70%">
                <stop offset="0%" stop-color="#1b2847"/>
                <stop offset="100%" stop-color="#070b17"/>
            </radialGradient>
            <linearGradient id="motorGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stop-color="${mainColor}"/>
                <stop offset="100%" stop-color="#04291b"/>
            </linearGradient>
        </defs>
        <rect width="600" height="380" fill="url(#bg)"/>
        <circle cx="300" cy="190" r="130" fill="none" stroke="#00f2fe" stroke-opacity="0.15" stroke-width="2"/>
        <circle cx="300" cy="190" r="165" fill="none" stroke="#ff0055" stroke-opacity="0.15" stroke-width="2"/>
        <!-- Вентилятор -->
        <rect x="115" y="130" width="50" height="120" rx="15" fill="#ff0055" stroke="#fff" stroke-width="2"/>
        <!-- Корпуси LEO -->
        <rect x="165" y="118" width="165" height="144" rx="12" fill="url(#motorGrad)" stroke="#00f2fe" stroke-width="3"/>
        <text x="247" y="195" font-family="Arial Black, sans-serif" font-size="38" fill="#ffffff" text-anchor="middle" letter-spacing="4">LEO</text>
        <text x="247" y="220" font-family="Arial, sans-serif" font-size="13" fill="#fcee09" font-weight="bold" text-anchor="middle">${powerText}</text>
        <!-- Қуттии барқ -->
        <rect x="205" y="82" width="85" height="36" rx="6" fill="#00f2fe" stroke="#fff" stroke-width="2"/>
        <text x="247" y="103" font-family="Arial, sans-serif" font-size="12" fill="#000" font-weight="bold" text-anchor="middle">SMART BOX</text>
        <!-- Қисми пеш -->
        <rect x="330" y="110" width="95" height="160" rx="22" fill="#1e293b" stroke="#00f2fe" stroke-width="3"/>
        <rect x="360" y="75" width="35" height="35" fill="#334155" stroke="#00f2fe" stroke-width="2"/>
        <rect x="425" y="168" width="30" height="44" fill="#334155" stroke="#ff0055" stroke-width="2"/>
        <text x="300" y="340" font-family="Arial, sans-serif" font-size="20" fill="#00f2fe" font-weight="bold" text-anchor="middle">${modelName}</text>
    </svg>`;
    return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

const pumps = [
    { name: "LEO AJm75S (0.75 кВт)", power: "0.75 kW • 48m", price: "1,450 сом.", color: "#00995d", realImg: "https://pexels.com" },
    { name: "LEO AJm110 (1.1 кВт)", power: "1.1 kW • 54m", price: "1,890 сом.", color: "#00a86b", realImg: "https://pexels.com" },
    { name: "LEO ACm150 (1.5 кВт)", power: "1.5 kW • 47m", price: "2,350 сом.", color: "#0077b6", realImg: "https://pexels.com" },
    { name: "LEO ACm220B3 (2.2 кВт)", power: "2.2 kW • 650 л/д", price: "3,400 сом.", color: "#0096c7", realImg: "https://pexels.com" },
    { name: "LEO XKm60-1 (0.37 кВт)", power: "0.37 kW • 38m", price: "780 сом.", color: "#2ec4b6", realImg: "https://pexels.com" },
    { name: "LEO 4XRm2/16 (Погружной)", power: "1.1 kW • 98m", price: "2,650 сом.", color: "#0284c7", realImg: "https://pexels.com" },
    { name: "LEO MAC550 Smart", power: "0.55 kW • AUTO", price: "2,150 сом.", color: "#ff0055", realImg: "https://pexels.com" },
    { name: "LEO EKJ-1202P (1.2 кВт)", power: "1.2 kW • 46m", price: "1,650 сом.", color: "#00995d", realImg: "https://pexels.com" },
    { name: "LEO LRP25-60/130", power: "0.10 kW • 6m", price: "650 сом.", color: "#d97706", realImg: "https://pexels.com" },
    { name: "LEO APm37 (0.37 кВт)", power: "0.37 kW • 40m", price: "890 сом.", color: "#00995d", realImg: "https://pexels.com" },
    { name: "LEO ACm300 (3.0 кВт)", power: "3.0 kW • 58m", price: "4,850 сом.", color: "#0077b6", realImg: "https://pexels.com" },
    { name: "LEO 3XRm2.5/21 (Чоҳӣ)", power: "0.75 kW • 85m", price: "2,100 сом.", color: "#0284c7", realImg: "https://pexels.com" }
];

const grid = document.getElementById('pumpsGrid');
if (grid) {
    grid.innerHTML = '';
    pumps.forEach(p => {
        const fallbackImg = createPumpSVGImage(p.name, p.power, p.color);
        const card = document.createElement('div');
        card.className = 'pump-card';
        card.onclick = () => openModal(p);

        card.innerHTML = `
            <span class="badge-3d">3D VIEW</span>
            <img src="${p.realImg}" alt="${p.name}" onerror="this.onerror=null; this.src='${fallbackImg}';">
            <div class="pump-card-info">
                <div>
                    <h3>${p.name}</h3>
                    <small style="color:#00f2fe; font-weight:700;">${p.power}</small>
                </div>
                <span>${p.price}</span>
            </div>
        `;
        grid.appendChild(card);
    });
}

// =========================================================================
// 3. MODAL 3D БАРОИ ҲАР ЯК СУРАТ (БО ГАРДИШИ 360° БО МУШ Ё АНГУШТ)
// =========================================================================
let modalPump = null;
let modalExp = false;
let modalRot = -20;
let dragging = false;
let lastX = 0;

function openModal(p) {
    document.getElementById('pump3DModal').style.display = 'flex';
    document.getElementById('modalTitle').textContent = `${p.name} — ${p.price}`;
    modalExp = false;
    modalRot = -20;

    modalPump = create3DPump('modal3DCanvas', p.color);
    if (modalPump) modalPump.update(0, modalRot, 14);

    const box = document.getElementById('modal3DCanvas');
    box.onmousedown = e => { dragging = true; lastX = e.clientX; };
    window.onmouseup = () => dragging = false;
    window.onmousemove = e => {
        if (dragging && modalPump) {
            modalRot += (e.clientX - lastX) * 0.6;
            lastX = e.clientX;
            modalPump.update(modalExp ? 1 : 0, modalRot, 14);
        }
    };

    // Дастгирии экранҳои сенсорӣ (Телефон)
    box.ontouchstart = e => { dragging = true; lastX = e.touches.clientX; };
    window.ontouchend = () => dragging = false;
    window.ontouchmove = e => {
        if (dragging && modalPump) {
            modalRot += (e.touches.clientX - lastX) * 0.6;
            lastX = e.touches.clientX;
            modalPump.update(modalExp ? 1 : 0, modalRot, 14);
        }
    };
}

function toggleModalExplode() {
    modalExp = !modalExp;
    if (modalPump) modalPump.update(modalExp ? 1 : 0, modalRot, 14);
}

function closeModal() {
    document.getElementById('pump3DModal').style.display = 'none';
}
