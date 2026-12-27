/* 常識科互動溫習平台 — 視覺圖解與重點筆記資產 (data/gs_assets.js)
 * 包含：8 張原創教學 SVG 圖解 (GS_SVGS) 與 4 單元重點筆記 (GS_NOTES)
 */
(function (global) {
  'use strict';

    const GS_SVGS = {
      male_system: `
        <svg viewBox="0 0 420 230" width="400" xmlns="http://www.w3.org/2000/svg">
          <rect x="0" y="0" width="420" height="230" rx="12" fill="#FFFDF8"/>
          <!-- 膀胱 -->
          <ellipse cx="205" cy="52" rx="42" ry="26" fill="#FCE8D5" stroke="#2A3535" stroke-width="2.2"/>
          <text x="205" y="56" text-anchor="middle" font-size="12" fill="#6D5C4D" font-weight="700">膀胱</text>
          <!-- 陰莖外形 -->
          <path d="M180,82 C160,115 152,155 158,185 C163,200 185,200 192,184 C196,162 200,130 212,102" fill="#F9DFC7" stroke="#2A3535" stroke-width="2.4"/>
          <!-- 包皮虛線提示 -->
          <path d="M156,174 C166,184 182,184 192,174" fill="none" stroke="#C84B4B" stroke-width="2" stroke-dasharray="4,3"/>
          <!-- 尿道 -->
          <path d="M198,78 C184,115 174,155 175,193" fill="none" stroke="#2B8A84" stroke-width="3.5"/>
          <!-- 陰囊 -->
          <path d="M210,126 C248,128 265,162 252,194 C240,214 205,212 198,188" fill="#F4D3B8" stroke="#2A3535" stroke-width="2.2"/>
          <!-- 睪丸 -->
          <ellipse cx="228" cy="172" rx="18" ry="23" fill="#E8A98C" stroke="#2A3535" stroke-width="2"/>
          <!-- 輸精管 -->
          <path d="M236,150 C258,120 264,76 235,58 C222,52 212,72 202,92" fill="none" stroke="#D96B27" stroke-width="3"/>
          <!-- 標註線 A~E -->
          <line x1="244" y1="172" x2="328" y2="172" stroke="#2A3535" stroke-width="1.6"/>
          <circle cx="342" cy="172" r="14" fill="#2B8A84"/><text x="342" y="177" text-anchor="middle" fill="#fff" font-weight="900" font-size="14">A</text>
          <line x1="168" y1="145" x2="86" y2="145" stroke="#2A3535" stroke-width="1.6"/>
          <circle cx="72" cy="145" r="14" fill="#2B8A84"/><text x="72" y="150" text-anchor="middle" fill="#fff" font-weight="900" font-size="14">B</text>
          <line x1="176" y1="118" x2="86" y2="104" stroke="#2A3535" stroke-width="1.6"/>
          <circle cx="72" cy="102" r="14" fill="#2B8A84"/><text x="72" y="107" text-anchor="middle" fill="#fff" font-weight="900" font-size="14">C</text>
          <line x1="254" y1="88" x2="328" y2="88" stroke="#2A3535" stroke-width="1.6"/>
          <circle cx="342" cy="88" r="14" fill="#2B8A84"/><text x="342" y="93" text-anchor="middle" fill="#fff" font-weight="900" font-size="14">D</text>
          <line x1="230" y1="205" x2="328" y2="210" stroke="#2A3535" stroke-width="1.6"/>
          <circle cx="342" cy="210" r="14" fill="#2B8A84"/><text x="342" y="215" text-anchor="middle" fill="#fff" font-weight="900" font-size="14">E</text>
        </svg>`,

      female_system: `
        <svg viewBox="0 0 420 225" width="400" xmlns="http://www.w3.org/2000/svg">
          <rect x="0" y="0" width="420" height="225" rx="12" fill="#FFFDF8"/>
          <!-- 輸卵管左右 -->
          <path d="M168,72 C132,52 102,60 94,88 C90,100 100,108 110,104" fill="none" stroke="#D97878" stroke-width="12" stroke-linecap="round"/>
          <path d="M252,72 C288,52 318,60 326,88 C330,100 320,108 310,104" fill="none" stroke="#D97878" stroke-width="12" stroke-linecap="round"/>
          <!-- 子宮 -->
          <path d="M162,64 C180,46 240,46 258,64 C264,96 244,132 232,146 L232,205 L188,205 L188,146 C176,132 156,96 162,64 Z" fill="#F2B6B6" stroke="#2A3535" stroke-width="2.4"/>
          <!-- 子宮腔 -->
          <path d="M180,76 C195,66 225,66 240,76 C236,104 224,126 210,136 C196,126 184,104 180,76 Z" fill="#FFF3F3" stroke="#C84B4B" stroke-width="1.8"/>
          <!-- 陰道通道線 -->
          <line x1="200" y1="146" x2="200" y2="204" stroke="#C84B4B" stroke-width="1.5" stroke-dasharray="4,3"/>
          <line x1="220" y1="146" x2="220" y2="204" stroke="#C84B4B" stroke-width="1.5" stroke-dasharray="4,3"/>
          <!-- 卵巢 -->
          <ellipse cx="122" cy="112" rx="22" ry="14" fill="#F7CE76" stroke="#2A3535" stroke-width="2"/>
          <ellipse cx="298" cy="112" rx="22" ry="14" fill="#F7CE76" stroke="#2A3535" stroke-width="2"/>
          <!-- 標註 A~D -->
          <line x1="115" y1="62" x2="62" y2="48" stroke="#2A3535" stroke-width="1.6"/>
          <circle cx="48" cy="48" r="14" fill="#2B8A84"/><text x="48" y="53" text-anchor="middle" fill="#fff" font-weight="900" font-size="14">A</text>
          <line x1="242" y1="86" x2="352" y2="66" stroke="#2A3535" stroke-width="1.6"/>
          <circle cx="368" cy="66" r="14" fill="#2B8A84"/><text x="368" y="71" text-anchor="middle" fill="#fff" font-weight="900" font-size="14">B</text>
          <line x1="100" y1="116" x2="62" y2="128" stroke="#2A3535" stroke-width="1.6"/>
          <circle cx="48" cy="128" r="14" fill="#2B8A84"/><text x="48" y="133" text-anchor="middle" fill="#fff" font-weight="900" font-size="14">C</text>
          <line x1="226" y1="178" x2="352" y2="178" stroke="#2A3535" stroke-width="1.6"/>
          <circle cx="368" cy="178" r="14" fill="#2B8A84"/><text x="368" y="183" text-anchor="middle" fill="#fff" font-weight="900" font-size="14">D</text>
        </svg>`,

      landforms: `
        <svg viewBox="0 0 500 130" width="490" xmlns="http://www.w3.org/2000/svg">
          <g transform="translate(5,10)">
            <rect width="90" height="82" rx="10" fill="#F2F8F5" stroke="#DDD4C3" stroke-width="2"/>
            <path d="M6,62 Q22,22 36,62 Q48,72 60,62 Q74,22 84,62 L84,78 L6,78 Z" fill="#A6C89B" stroke="#2A3535" stroke-width="1.8"/>
            <text x="45" y="104" text-anchor="middle" font-size="13" font-weight="800" fill="#2A3535">A. 盆地</text>
          </g>
          <g transform="translate(105,10)">
            <rect width="90" height="82" rx="10" fill="#F2F8F5" stroke="#DDD4C3" stroke-width="2"/>
            <path d="M6,74 L26,20 L44,54 L62,16 L84,74 Z" fill="#8FB886" stroke="#2A3535" stroke-width="1.8"/>
            <text x="45" y="104" text-anchor="middle" font-size="13" font-weight="800" fill="#2A3535">B. 山地</text>
          </g>
          <g transform="translate(205,10)">
            <rect width="90" height="82" rx="10" fill="#F2F8F5" stroke="#DDD4C3" stroke-width="2"/>
            <path d="M6,56 L84,56 L84,78 L6,78 Z" fill="#C7DF9B" stroke="#2A3535" stroke-width="1.8"/>
            <line x1="20" y1="64" x2="72" y2="64" stroke="#5F8D4E" stroke-width="1.5"/>
            <line x1="14" y1="71" x2="78" y2="71" stroke="#5F8D4E" stroke-width="1.5"/>
            <text x="45" y="104" text-anchor="middle" font-size="13" font-weight="800" fill="#2A3535">C. 平原</text>
          </g>
          <g transform="translate(305,10)">
            <rect width="90" height="82" rx="10" fill="#F2F8F5" stroke="#DDD4C3" stroke-width="2"/>
            <path d="M6,74 L20,30 L72,30 L84,74 Z" fill="#D4BA88" stroke="#2A3535" stroke-width="1.8"/>
            <text x="45" y="104" text-anchor="middle" font-size="13" font-weight="800" fill="#2A3535">D. 高原</text>
          </g>
          <g transform="translate(405,10)">
            <rect width="90" height="82" rx="10" fill="#FFF9EC" stroke="#DDD4C3" stroke-width="2"/>
            <circle cx="68" cy="22" r="9" fill="#F2A93B"/>
            <path d="M6,64 Q28,44 50,60 Q68,70 84,54 L84,78 L6,78 Z" fill="#ECC97E" stroke="#2A3535" stroke-width="1.8"/>
            <text x="45" y="104" text-anchor="middle" font-size="13" font-weight="800" fill="#2A3535">E. 沙漠</text>
          </g>
        </svg>`,

      earth_layers: `
        <svg viewBox="0 0 420 220" width="390" xmlns="http://www.w3.org/2000/svg">
          <rect width="420" height="220" rx="12" fill="#FFFDF8"/>
          <circle cx="170" cy="110" r="92" fill="#5D4037" stroke="#2A3535" stroke-width="2.5"/>
          <circle cx="170" cy="110" r="82" fill="#E07A3F"/>
          <circle cx="170" cy="110" r="46" fill="#F4B942"/>
          <circle cx="170" cy="110" r="24" fill="#FFF1A8" stroke="#D96B27" stroke-width="1.5"/>
          <!-- 標註 A, B, C, D -->
          <line x1="230" y1="42" x2="310" y2="42" stroke="#2A3535" stroke-width="1.8"/>
          <circle cx="326" cy="42" r="14" fill="#2B8A84"/><text x="326" y="47" text-anchor="middle" fill="#fff" font-weight="900" font-size="14">A</text>
          <text x="348" y="47" font-size="12" fill="#5F6F6E" font-weight="700">最外薄層</text>

          <line x1="234" y1="88" x2="310" y2="88" stroke="#2A3535" stroke-width="1.8"/>
          <circle cx="326" cy="88" r="14" fill="#2B8A84"/><text x="326" y="93" text-anchor="middle" fill="#fff" font-weight="900" font-size="14">B</text>
          <text x="348" y="93" font-size="12" fill="#5F6F6E" font-weight="700">中間厚層</text>

          <line x1="205" y1="130" x2="310" y2="136" stroke="#2A3535" stroke-width="1.8"/>
          <circle cx="326" cy="136" r="14" fill="#2B8A84"/><text x="326" y="141" text-anchor="middle" fill="#fff" font-weight="900" font-size="14">C</text>
          <text x="348" y="141" font-size="12" fill="#5F6F6E" font-weight="700">液態外層</text>

          <line x1="184" y1="115" x2="310" y2="182" stroke="#2A3535" stroke-width="1.8"/>
          <circle cx="326" cy="182" r="14" fill="#2B8A84"/><text x="326" y="187" text-anchor="middle" fill="#fff" font-weight="900" font-size="14">D</text>
          <text x="348" y="187" font-size="12" fill="#5F6F6E" font-weight="700">固態中心</text>
        </svg>`,

      volcano: `
        <svg viewBox="0 0 430 220" width="400" xmlns="http://www.w3.org/2000/svg">
          <rect width="430" height="220" rx="12" fill="#FFFDF8"/>
          <!-- 火山雲 -->
          <path d="M175,40 C165,24 190,14 205,22 C222,12 248,24 238,42 C250,52 232,64 212,56 C192,64 166,54 175,40 Z" fill="#D5D8DC" stroke="#7F8C8D" stroke-width="1.5"/>
          <!-- 主體山錐 -->
          <path d="M60,196 L186,62 L226,62 L352,196 Z" fill="#A67C52" stroke="#2A3535" stroke-width="2.2"/>
          <!-- 寄生錐 -->
          <path d="M276,142 L302,118 L314,118 L342,162 Z" fill="#8E6743" stroke="#2A3535" stroke-width="1.8"/>
          <!-- 岩漿庫與火山通道 -->
          <ellipse cx="206" cy="196" rx="68" ry="18" fill="#E74C3C"/>
          <path d="M196,192 L198,62 L214,62 L216,192 Z" fill="#E74C3C"/>
          <path d="M214,142 L304,118 L310,122 L214,152 Z" fill="#E74C3C"/>
          <!-- 標註 A~D -->
          <line x1="206" y1="62" x2="96" y2="52" stroke="#2A3535" stroke-width="1.6"/>
          <circle cx="80" cy="52" r="14" fill="#2B8A84"/><text x="80" y="57" text-anchor="middle" fill="#fff" font-weight="900" font-size="14">A</text>
          <line x1="198" y1="126" x2="96" y2="126" stroke="#2A3535" stroke-width="1.6"/>
          <circle cx="80" cy="126" r="14" fill="#2B8A84"/><text x="80" y="131" text-anchor="middle" fill="#fff" font-weight="900" font-size="14">B</text>
          <line x1="145" y1="158" x2="96" y2="174" stroke="#2A3535" stroke-width="1.6"/>
          <circle cx="80" cy="174" r="14" fill="#2B8A84"/><text x="80" y="179" text-anchor="middle" fill="#fff" font-weight="900" font-size="14">C</text>
          <line x1="308" y1="118" x2="368" y2="96" stroke="#2A3535" stroke-width="1.6"/>
          <circle cx="384" cy="96" r="14" fill="#2B8A84"/><text x="384" y="101" text-anchor="middle" fill="#fff" font-weight="900" font-size="14">D</text>
        </svg>`,

      china_stairs: `
        <svg viewBox="0 0 440 165" width="420" xmlns="http://www.w3.org/2000/svg">
          <rect width="440" height="165" rx="12" fill="#FFFDF8"/>
          <path d="M22,140 L22,36 L142,36 L154,78 L272,78 L286,114 L372,114 L384,140 Z" fill="#D4BA88" stroke="#2A3535" stroke-width="2.2"/>
          <rect x="372" y="122" width="52" height="18" fill="#7CC4E0"/>
          <text x="82" y="28" text-anchor="middle" font-size="13" font-weight="900" fill="#1F6B66">第一級階梯</text>
          <text x="82" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#2A3535">青藏高原 (4000m+)</text>
          <text x="214" y="70" text-anchor="middle" font-size="13" font-weight="900" fill="#1F6B66">第二級階梯</text>
          <text x="214" y="104" text-anchor="middle" font-size="12" font-weight="700" fill="#2A3535">黃土高原等</text>
          <text x="330" y="106" text-anchor="middle" font-size="13" font-weight="900" fill="#1F6B66">第三級階梯</text>
          <text x="330" y="132" text-anchor="middle" font-size="12" font-weight="700" fill="#2A3535">華北平原</text>
          <text x="398" y="135" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">太平洋</text>
          <text x="36" y="156" font-size="12" font-weight="800" fill="#5F6F6E">← 西（高）</text>
          <text x="348" y="156" font-size="12" font-weight="800" fill="#5F6F6E">東（低）→</text>
        </svg>`,

      city_landmarks: `
        <svg viewBox="0 0 480 126" width="470" xmlns="http://www.w3.org/2000/svg">
          <!-- A. 北京天壇 -->
          <g transform="translate(6,8)">
            <rect width="108" height="86" rx="10" fill="#F6FBF9" stroke="#DDD4C3" stroke-width="2"/>
            <path d="M22,74 L86,74 M28,66 L80,66 M34,54 L74,54" stroke="#2A3535" stroke-width="2"/>
            <path d="M32,54 L54,36 L76,54 Z" fill="#4E8FA8" stroke="#2A3535" stroke-width="1.8"/>
            <path d="M38,40 L54,24 L70,40 Z" fill="#4E8FA8" stroke="#2A3535" stroke-width="1.8"/>
            <path d="M44,28 L54,14 L64,28 Z" fill="#4E8FA8" stroke="#2A3535" stroke-width="1.8"/>
            <rect x="42" y="54" width="24" height="12" fill="#D96B52" stroke="#2A3535" stroke-width="1.6"/>
            <text x="54" y="108" text-anchor="middle" font-size="13" font-weight="800" fill="#2A3535">A. 北京（天壇）</text>
          </g>
          <!-- B. 香港金紫荊 -->
          <g transform="translate(126,8)">
            <rect width="108" height="86" rx="10" fill="#F6FBF9" stroke="#DDD4C3" stroke-width="2"/>
            <rect x="34" y="62" width="40" height="14" rx="3" fill="#8C7B6B" stroke="#2A3535" stroke-width="1.8"/>
            <path d="M54,62 C40,50 32,36 44,26 C50,36 54,40 54,20 C58,40 62,36 68,26 C76,38 68,50 54,62 Z" fill="#F2B84B" stroke="#2A3535" stroke-width="1.8"/>
            <text x="54" y="108" text-anchor="middle" font-size="13" font-weight="800" fill="#2A3535">B. 香港（紫荊）</text>
          </g>
          <!-- C. 上海東方明珠 -->
          <g transform="translate(246,8)">
            <rect width="108" height="86" rx="10" fill="#F6FBF9" stroke="#DDD4C3" stroke-width="2"/>
            <line x1="54" y1="12" x2="54" y2="74" stroke="#2A3535" stroke-width="3"/>
            <line x1="54" y1="54" x2="36" y2="76" stroke="#2A3535" stroke-width="2.2"/>
            <line x1="54" y1="54" x2="72" y2="76" stroke="#2A3535" stroke-width="2.2"/>
            <circle cx="54" cy="28" r="7" fill="#E67E8A" stroke="#2A3535" stroke-width="1.8"/>
            <circle cx="54" cy="52" r="10" fill="#E67E8A" stroke="#2A3535" stroke-width="1.8"/>
            <text x="54" y="108" text-anchor="middle" font-size="13" font-weight="800" fill="#2A3535">C. 上海（明珠）</text>
          </g>
          <!-- D. 澳門大三巴 -->
          <g transform="translate(366,8)">
            <rect width="108" height="86" rx="10" fill="#F6FBF9" stroke="#DDD4C3" stroke-width="2"/>
            <path d="M26,76 L26,38 L38,38 L38,26 L54,14 L70,26 L70,38 L82,38 L82,76 Z" fill="#E6D7BE" stroke="#2A3535" stroke-width="2"/>
            <path d="M47,76 L47,58 A7,7 0 0 1 61,58 L61,76" fill="#7D6B5D" stroke="#2A3535" stroke-width="1.5"/>
            <rect x="33" y="46" width="8" height="10" fill="#fff" stroke="#2A3535" stroke-width="1.4"/>
            <rect x="67" y="46" width="8" height="10" fill="#fff" stroke="#2A3535" stroke-width="1.4"/>
            <text x="54" y="108" text-anchor="middle" font-size="13" font-weight="800" fill="#2A3535">D. 澳門（大三巴）</text>
          </g>
        </svg>`,

      china_seas: `
        <svg viewBox="0 0 420 235" width="400" xmlns="http://www.w3.org/2000/svg">
          <rect width="420" height="235" rx="12" fill="#E3F2FA"/>
          <!-- 中國東部海岸簡圖 -->
          <path d="M18,16 L245,16 L236,42 L200,52 L212,68 L244,72 L226,102 L252,126 L230,164 L182,190 L132,192 L116,220 L18,220 Z" fill="#F3E5C0" stroke="#2A3535" stroke-width="2.2"/>
          <!-- 台灣島與海南島 -->
          <ellipse cx="262" cy="166" rx="8" ry="20" transform="rotate(14 262 166)" fill="#F3E5C0" stroke="#2A3535" stroke-width="1.8"/>
          <text x="278" y="170" font-size="11" font-weight="800" fill="#5F6F6E">台灣島</text>
          <ellipse cx="164" cy="212" rx="12" ry="8" fill="#F3E5C0" stroke="#2A3535" stroke-width="1.8"/>
          <text x="128" y="216" font-size="11" font-weight="800" fill="#5F6F6E">海南島</text>
          <!-- 澳門紅點 -->
          <circle cx="192" cy="186" r="4.5" fill="#C84B4B"/>
          <text x="148" y="182" font-size="11" font-weight="900" fill="#C84B4B">澳門★</text>
          <text x="86" y="110" font-size="16" font-weight="900" fill="#8C7355">中國大陸</text>
          <!-- 四大海域標註 A~D -->
          <circle cx="222" cy="52" r="14" fill="#2B8A84"/><text x="222" y="57" text-anchor="middle" fill="#fff" font-weight="900" font-size="14">A</text>
          <circle cx="272" cy="88" r="14" fill="#2B8A84"/><text x="272" y="93" text-anchor="middle" fill="#fff" font-weight="900" font-size="14">B</text>
          <circle cx="294" cy="136" r="14" fill="#2B8A84"/><text x="294" y="141" text-anchor="middle" fill="#fff" font-weight="900" font-size="14">C</text>
          <circle cx="236" cy="208" r="14" fill="#2B8A84"/><text x="236" y="213" text-anchor="middle" fill="#fff" font-weight="900" font-size="14">D</text>
          <text x="352" y="118" font-size="13" font-weight="800" fill="#2B6B8A">太平洋</text>
          <text x="380" y="34" font-size="12" font-weight="900" fill="#2A3535">北 ↑</text>
        </svg>`
    };

    const GS_NOTES = {
      u1: `
        <h4>課題 1：青春期的生理變化</h4>
        <ul>
          <li>約 10 歲開始（女生一般較早）。<strong>男第二性徵</strong>：喉結、鬍子、變聲低沉、陰莖陰囊變大、肌肉結實；<strong>女第二性徵</strong>：胸部發育、臀部渾圓；<strong>共同</strong>：身高體重急增、長腋毛陰毛。</li>
          <li><strong>女性</strong>：卵巢（排卵，每月約 1 顆）、輸卵管（受精處）、子宮（子宮內膜<strong>增厚</strong>迎接受精卵；未受精則剝落成月經，約 3–7 日）、陰道。</li>
          <li><strong>男性</strong>：睪丸（製造精子）、陰囊（調節溫度）、輸精管、陰莖（含包皮需清潔）、尿道；睡覺時排出過多精子稱<strong>夢遺</strong>。</li>
          <li><strong>受孕與分娩</strong>：輸卵管受精 → 子宮內膜<strong>著床</strong> → 經<strong>臍帶</strong>吸收營養，孕期約 <strong>40 周</strong>，性別由爸爸精子決定。</li>
        </ul>
        <h4>課題 2：青春期的身心健康</h4>
        <ul>
          <li>影響發育：先天不可控＝<strong>遺傳</strong>；後天可控＝飲食、運動、休息。</li>
          <li>少吃<strong>刺激性</strong>食物、保持清潔可防<strong>暗瘡</strong>與<strong>體臭</strong>；欣賞獨一無二的自己。</li>
          <li>運動標準：每週最少 <strong>3 次</strong>，每次最少 <strong>20 分鐘</strong>。</li>
        </ul>
        <h4>課題 3：兩性相處</h4>
        <ul>
          <li>破除性別刻板印象；<code>性經驗 ≠ 成熟</code>、<code>相愛 ≠ 性行為</code>。</li>
          <li>澳門《刑法典》保護未成年人（未滿 14 歲 1–8 年徒刑；14–16 歲最高 4 年）。</li>
          <li>遠離危險：不單獨約見陌生網友、不與異性獨處一室、不飲酒、不深夜獨行。</li>
        </ul>`,
      u2: `
        <h4>課題 4：地球上的中國</h4>
        <ul>
          <li>位置：<strong>亞洲東部、東臨太平洋</strong>，形似雄雞；澳門位於中國東南部、<strong>珠江口西岸</strong>（2020 年面積 <strong>30.5 平方公里</strong>）。</li>
          <li>陸地面積：<strong>960 萬平方公里</strong>（世界第三，僅次俄羅斯、加拿大）；<strong>56 個民族</strong>以<strong>漢族</strong>為主體。</li>
          <li><strong style="color:#C84B4B;">⚠️ 時事更新</strong>：課本 2018 舊數據寫中國人口世界第一，但<strong>截至 2026 年，中國為世界第二大人口國</strong>（印度第一），考試請按最新事實作答！</li>
          <li><strong>14 個陸上鄰國</strong>（東有朝鮮、西有阿富汗等、北有俄羅斯、南有越南緬甸等）＋<strong>6 個隔海相望國家</strong>（韓、日、菲、汶、馬、印尼）。</li>
          <li>四至點：最北<strong>黑龍江省</strong>（漠河以北）、最南<strong>海南省</strong>（南沙群島）、最東黑瞎子島、最西帕米爾高原。</li>
        </ul>
        <h4>課題 5：中國的地理面貌</h4>
        <ul>
          <li>地勢：<strong>西高東低</strong>，呈三級階梯（第一級青藏高原 → 第二級黃土高原 → 第三級華北平原，平原適合耕作）。</li>
          <li>五大地形：平原（200m 以下平坦）、山地（陡峭起伏大）、盆地（四周高中間低）、高原（高而平緩）、丘陵。</li>
          <li>四大海域：<strong>渤海、黃海、東海、南海</strong>；主要河流：<strong>長江</strong>（6300km 第一長）、<strong>黃河</strong>（5500km 母親河）、<strong>珠江</strong>（澳門食水取自<strong>西江</strong>）；最大湖泊：<strong>青海湖</strong>。</li>
        </ul>
        <h4>課題 6：中國的行政區域</h4>
        <ul>
          <li><strong>34 個省級行政區</strong>：23 省、5 自治區（西藏、廣西、內蒙古、新疆、寧夏）、4 直轄市（北京、上海、天津、重慶）、2 特別行政區（香港、澳門）。</li>
          <li>常見簡稱：黑龍江（黑／哈爾濱）、北京（京）、上海（滬／東方明珠）、廣東（粵／廣州）、澳門（澳）。</li>
        </ul>`,
      u3: `
        <h4>課題 7：動物的分類</h4>
        <ul>
          <li><strong>脊椎動物</strong>（內骨骼）：魚類、哺乳類、鳥類、爬行類、兩棲類；<strong>無脊椎動物</strong>（外骨骼，如昆蟲、蜘蛛）。</li>
          <li><strong>易混陷阱</strong>：<strong>蝙蝠</strong>（胎生哺乳）＝哺乳類；<strong>鯨鯊／海馬</strong>＝魚類；<strong>企鵝</strong>＝鳥類；<strong>海龜</strong>＝爬行類；<strong>蜘蛛</strong>（8 隻腳）<strong>不是昆蟲</strong>（昆蟲 3 對足＝6 隻腳）。</li>
          <li><strong>兩棲類 vs 爬行類</strong>：兩棲類幼體用鰓、成體用肺與濕潤皮膚；爬行類體表有乾燥堅硬鱗片、完全用肺呼吸。</li>
        </ul>
        <h4>課題 8：動物的繁殖</h4>
        <ul>
          <li>求偶：獅子吼叫、蝴蝶跳舞、孔雀開屏、羚羊打鬥、雄蛙鳴囊發聲。</li>
          <li><strong>胎生</strong>（產仔少、存活率高，如哺乳類）vs <strong>卵生</strong>（產卵多、存活率低，如魚、鳥、昆蟲、爬行、兩棲）。</li>
          <li><strong>變態發育</strong>：蝴蝶（卵 → 幼蟲 → 蛹 → 成蟲）；青蛙（卵 → 蝌蚪 → <strong>先長後肢 → 再長前肢</strong> → 成蛙）。</li>
          <li>市售雞蛋多為<strong>非受精卵</strong>，故孵不出小雞。</li>
        </ul>`,
      u4: `
        <h4>課題 9：地表</h4>
        <ul>
          <li>海陸比例：<strong>海洋 71%、陸地 29%</strong>。</li>
          <li>五大陸地代表：亞馬遜平原、青藏高原、珠穆朗瑪峰、柴達木盆地（「聚寶盆」）、哈薩克丘陵。</li>
          <li>澳門地勢南高北低，山高<strong>不足 200 米</strong>，屬<strong>丘陵</strong>；路環南岸石景（龍爪角、駱駝石、竹灣等）應保護，反對塗鴉。</li>
        </ul>
        <h4>課題 10：地球內部的秘密</h4>
        <ul>
          <li>三圈層（類比溫泉蛋）：<strong>地殼</strong>（最薄固態）→ <strong>地幔</strong>（固態，上部軟流層為岩漿來源）→ <strong>地核</strong>（外核液態、內核固態）。</li>
          <li><strong>岩石圈</strong>＝地殼＋地幔頂部；全球六大板塊，澳門位於<strong>歐亞板塊</strong>；火山與地震多分佈於板塊交界（環太平洋火山地震帶）。</li>
        </ul>
        <h4>課題 11：自然災害</h4>
        <ul>
          <li>板塊運動：張裂（東非大裂谷）、碰撞（喜馬拉雅山、日本群島）、錯動（聖安德烈斯斷層）。</li>
          <li>火山三類：死火山（阿空加瓜山）、休眠火山（富士山）、活火山（維蘇威火山）；構造含火山口、火山通道、主錐、寄生錐。</li>
          <li>防震：躲堅固桌下、走樓梯（勿用升降機）、室外到空曠處；海嘯四大成因：海底地震、海底火山、山崩滑坡、隕石撞擊。</li>
        </ul>`
    };

    const UNIT_LABELS = {
      u1: '單元 1：人之初',
      u2: '單元 2：祖國面面觀',
      u3: '單元 3：生物的繁殖（二）',
      u4: '單元 4：地球秘密',
      stage1: '第一段大測模擬（單元 1–2）',
      stage2: '第二段大測模擬（單元 3–4）',
      all: '五上全冊綜合測驗',
      wrong: '🔥 錯題本專項攻克'
    };

    const TYPE_LABELS = {
      wordbank: '供詞填充',
      fill: '不供詞填充',
      classify: '分類題',
      diagram: 'SVG 填圖題',
      match: '連線配對題',
      tf_correct: '是非改錯題',
      mcq: '選擇題',
      short: '簡答題',
      img_judge: '看圖判斷題',
      img_order: '看圖排序題'
    };

  global.GS_SVGS = GS_SVGS;
  global.GS_NOTES = GS_NOTES;
})(typeof window !== 'undefined' ? window : globalThis);
