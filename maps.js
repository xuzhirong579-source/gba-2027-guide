// 4条路线定制杂志感 SVG 放射状/空间动线导览图
window.ROUTE_MAPS = {
  // 路线一：珠海仁恒洲际为圆心的放射状空间图
  r1: `
  <svg viewBox="0 0 360 285" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="珠海与澳门空间动线导览图">
    <defs>
      <pattern id="grid1" width="24" height="24" patternUnits="userSpaceOnUse">
        <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#0E6BA8" stroke-opacity="0.06" stroke-width="1"/>
      </pattern>
    </defs>
    <rect width="360" height="285" fill="#FCFBF8"/>
    <rect width="360" height="285" fill="url(#grid1)"/>
    <!-- 伶仃洋海域弧面 -->
    <path d="M 215 0 C 230 75, 255 155, 215 285 L 360 285 L 360 0 Z" fill="#E3F1FA"/>
    <path d="M 215 0 C 230 75, 255 155, 215 285" fill="none" stroke="#0E6BA8" stroke-opacity="0.24" stroke-width="1.5" stroke-dasharray="4 4"/>
    <text x="315" y="132" font-size="10" fill="#0E6BA8" fill-opacity="0.55" font-weight="600" text-anchor="middle">伶仃洋海域</text>
    <!-- 港珠澳大桥示意 -->
    <path d="M 218 152 Q 285 150 355 162" fill="none" stroke="#0E6BA8" stroke-width="2" stroke-dasharray="6 3" opacity="0.5"/>
    <text x="304" y="169" font-size="9" fill="#0E6BA8" text-anchor="middle" opacity="0.75">港珠澳大桥方向</text>

    <!-- 放射状交通连线（以仁恒洲际 165,146 为圆心） -->
    <!-- 北线 Day 2 情侣路 -->
    <path d="M 165 146 Q 180 96 196 42" fill="none" stroke="#0E6BA8" stroke-width="2.2" stroke-dasharray="5 3"/>
    <!-- 西南线 机场/珠机城际 -->
    <path d="M 165 146 Q 100 132 58 84" fill="none" stroke="#64748B" stroke-width="1.8" stroke-dasharray="4 3"/>
    <!-- 南线 横琴/湾仔 Day 4 -->
    <path d="M 165 146 Q 108 188 74 232" fill="none" stroke="#0E6BA8" stroke-width="2" stroke-dasharray="4 3"/>
    <!-- 东南线 澳门 Day 3 -->
    <path d="M 165 146 Q 195 198 228 242" fill="none" stroke="#B8332A" stroke-width="2.4"/>

    <!-- 圆心：核心住宿 珠海仁恒洲际酒店 -->
    <circle cx="165" cy="146" r="24" fill="#0E6BA8" fill-opacity="0.12"/>
    <circle cx="165" cy="146" r="14" fill="#0E6BA8"/>
    <circle cx="165" cy="146" r="5" fill="#FFF"/>
    <rect x="92" y="114" width="146" height="22" rx="11" fill="#0E6BA8"/>
    <text x="165" y="129" font-size="10.5" fill="#FFF" font-weight="700" text-anchor="middle">★ 珠海仁恒洲际（4晚连住）</text>
    <rect x="92" y="162" width="146" height="17" rx="8.5" fill="#FFFFFF" fill-opacity="0.92" stroke="#0E6BA8" stroke-opacity="0.2"/>
    <text x="165" y="174" font-size="9.2" fill="#0E6BA8" font-weight="600" text-anchor="middle">步行4分湾区九号 · 5分金悦轩</text>

    <!-- 节点1：北·情侣路一线 Day 2 -->
    <circle cx="196" cy="42" r="6" fill="#0E6BA8"/>
    <rect x="206" y="20" width="140" height="44" rx="8" fill="#FFF" stroke="#0E6BA8" stroke-opacity="0.35"/>
    <text x="214" y="36" font-size="10.5" fill="#1A1B1F" font-weight="700">D2 情侣路看海日落线</text>
    <text x="214" y="50" font-size="9.5" fill="#4F535E">爱情邮局→渔女→日月贝</text>
    <rect x="130" y="64" width="70" height="17" rx="8.5" fill="#EDF5FB" stroke="#0E6BA8" stroke-opacity="0.3"/>
    <text x="165" y="76" font-size="9" fill="#0E6BA8" font-weight="700" text-anchor="middle">🚕 10分钟</text>

    <!-- 节点2：西北·金湾机场/珠海站 -->
    <circle cx="58" cy="84" r="5.5" fill="#64748B"/>
    <rect x="10" y="34" width="142" height="40" rx="8" fill="#FFF" stroke="#CBD5E1"/>
    <text x="18" y="50" font-size="10" fill="#1A1B1F" font-weight="700">金湾机场 ⇄ 珠海站</text>
    <text x="18" y="64" font-size="9" fill="#64748B">🚆珠机城际35分(¥26)+🚕5分</text>

    <!-- 节点3：西南·横琴/湾仔 Day 4 -->
    <circle cx="74" cy="232" r="6" fill="#0E6BA8"/>
    <rect x="12" y="206" width="128" height="44" rx="8" fill="#FFF" stroke="#0E6BA8" stroke-opacity="0.35"/>
    <text x="20" y="222" font-size="10.5" fill="#1A1B1F" font-weight="700">D4 励骏庞都·湾仔海鲜</text>
    <text x="20" y="237" font-size="9.2" fill="#4F535E">🚕 22分抵横琴 · 12分海鲜街</text>

    <!-- 节点4：东南·澳门不过夜 Day 3 -->
    <circle cx="228" cy="242" r="7" fill="#B8332A"/>
    <rect x="176" y="218" width="170" height="54" rx="9" fill="#FDF1F0" stroke="#B8332A" stroke-opacity="0.45"/>
    <text x="184" y="234" font-size="10.5" fill="#B8332A" font-weight="700">D3 澳门当日往返（零换房）</text>
    <text x="184" y="248" font-size="9.2" fill="#4F535E">🚶10-15分拱北 / 🚕5分青茂进</text>
    <text x="184" y="262" font-size="9.2" fill="#4F535E">🚆晚21:00横琴口岸24h轻轨回</text>

    <!-- 方位标 -->
    <text x="20" y="20" font-size="9.5" fill="#7C818E" font-weight="700">N ↑ 北</text>
  </svg>`,

  // 路线二：深圳东部山海 + 深圳湾市区 双核东西轴线图
  r2: `
  <svg viewBox="0 0 360 285" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="深圳大鹏与深圳湾空间动线导览图">
    <defs>
      <pattern id="grid2" width="24" height="24" patternUnits="userSpaceOnUse">
        <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#0D7377" stroke-opacity="0.06" stroke-width="1"/>
      </pattern>
    </defs>
    <rect width="360" height="285" fill="#FCFBF8"/>
    <rect width="360" height="285" fill="url(#grid2)"/>
    <!-- 南部大亚湾/深圳湾海岸线 -->
    <path d="M 0 218 Q 95 196, 178 214 T 360 198 L 360 285 L 0 285 Z" fill="#DFF3F3"/>
    <path d="M 0 218 Q 95 196, 178 214 T 360 198" fill="none" stroke="#0D7377" stroke-opacity="0.3" stroke-width="1.6"/>
    <text x="85" y="268" font-size="10" fill="#0D7377" opacity="0.6" font-weight="600">深圳湾海岸</text>
    <text x="285" y="268" font-size="10" fill="#0D7377" opacity="0.6" font-weight="600">大鹏玻璃海</text>

    <!-- 动线弧线 -->
    <!-- 机场 -> 桔钓沙 -->
    <path d="M 52 54 Q 175 22 272 118" fill="none" stroke="#64748B" stroke-width="1.8" stroke-dasharray="5 3"/>
    <!-- 桔钓沙 -> 鹿嘴山庄 -->
    <path d="M 272 118 Q 308 162 296 196" fill="none" stroke="#D95D24" stroke-width="2.2"/>
    <!-- 桔钓沙 -> 深圳湾 (Day 3 换酒店) -->
    <path d="M 272 118 Q 186 146 104 148" fill="none" stroke="#0D7377" stroke-width="2.6"/>
    <!-- 深圳湾 -> 海上世界 -->
    <path d="M 104 148 Q 74 176 58 202" fill="none" stroke="#D95D24" stroke-width="2" stroke-dasharray="4 3"/>
    <!-- 深圳湾 -> 宝安机场 (Day 5) -->
    <path d="M 104 148 Q 70 105 52 54" fill="none" stroke="#0D7377" stroke-width="1.8" stroke-dasharray="4 3"/>

    <!-- 节点：宝安机场 -->
    <circle cx="48" cy="54" r="6" fill="#475569"/>
    <rect x="60" y="34" width="152" height="36" rx="8" fill="#FFF" stroke="#CBD5E1"/>
    <text x="68" y="49" font-size="10" fill="#1A1B1F" font-weight="700">深圳宝安国际机场</text>
    <text x="68" y="63" font-size="9" fill="#64748B">D1专车1.5h东行 · D5返程35分</text>

    <!-- 核1：东·桔钓沙莱华 (前2晚) -->
    <circle cx="272" cy="118" r="20" fill="#0D7377" fill-opacity="0.14"/>
    <circle cx="272" cy="118" r="10" fill="#0D7377"/>
    <rect x="194" y="74" width="154" height="34" rx="9" fill="#0D7377"/>
    <text x="271" y="89" font-size="10" fill="#FFF" font-weight="700" text-anchor="middle">★ 桔钓沙莱华（前2晚）</text>
    <text x="271" y="101" font-size="8.8" fill="#D5F3F4" text-anchor="middle">独享1km白沙滩 + 玻璃海</text>

    <!-- 节点：鹿嘴山庄/杨梅坑 -->
    <circle cx="296" cy="196" r="6" fill="#D95D24"/>
    <rect x="196" y="206" width="150" height="40" rx="8" fill="#FEF3ED" stroke="#D95D24" stroke-opacity="0.45"/>
    <text x="204" y="222" font-size="10" fill="#D95D24" font-weight="700">D2 鹿嘴山庄 / 杨梅坑</text>
    <text x="204" y="236" font-size="9.2" fill="#4F535E">🚕 10分钟 · 悬崖海景与美人鱼洞</text>

    <!-- 换场耗时胶囊 -->
    <rect x="148" y="128" width="84" height="19" rx="9.5" fill="#FFF" stroke="#0D7377" stroke-opacity="0.4"/>
    <text x="190" y="141" font-size="9" fill="#0D7377" font-weight="700" text-anchor="middle">D3 🚕 1.2h进城</text>

    <!-- 核2：西·深圳湾安达仕/木棉花 (后2晚) -->
    <circle cx="104" cy="148" r="19" fill="#D95D24" fill-opacity="0.14"/>
    <circle cx="104" cy="148" r="10" fill="#D95D24"/>
    <rect x="12" y="112" width="134" height="34" rx="9" fill="#D95D24"/>
    <text x="79" y="127" font-size="10" fill="#FFF" font-weight="700" text-anchor="middle">★ 深圳湾安达仕/木棉花</text>
    <text x="79" y="139" font-size="8.8" fill="#FDE6D8" text-anchor="middle">后2晚 · 万象城与海滨栈道</text>

    <!-- 节点：蛇口海上世界 -->
    <circle cx="58" cy="202" r="6" fill="#0D7377"/>
    <rect x="12" y="212" width="146" height="40" rx="8" fill="#FFF" stroke="#0D7377" stroke-opacity="0.35"/>
    <text x="20" y="228" font-size="10" fill="#1A1B1F" font-weight="700">D4 蛇口海上世界艺术中心</text>
    <text x="20" y="242" font-size="9.2" fill="#4F535E">海景看展 + 蘩楼早茶/八合里</text>
  </svg>`,

  // 路线三：广州珠江新城 + 顺德大良容桂 南北双城寻味图
  r3: `
  <svg viewBox="0 0 360 285" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="广州与顺德空间动线导览图">
    <defs>
      <pattern id="grid3" width="24" height="24" patternUnits="userSpaceOnUse">
        <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#1B6B4A" stroke-opacity="0.06" stroke-width="1"/>
      </pattern>
    </defs>
    <rect width="360" height="285" fill="#FCFBF8"/>
    <rect width="360" height="285" fill="url(#grid3)"/>
    <!-- 珠江水脉示意 -->
    <path d="M 0 112 Q 110 124, 196 104 T 360 116" fill="none" stroke="#1B6B4A" stroke-opacity="0.16" stroke-width="14"/>
    <text x="322" y="119" font-size="9" fill="#1B6B4A" opacity="0.65" font-weight="600">珠江水道</text>

    <!-- 动线连线 -->
    <!-- 白云机场 -> 珠江新城 -->
    <path d="M 194 26 L 194 74" fill="none" stroke="#64748B" stroke-width="1.8" stroke-dasharray="4 3"/>
    <!-- 珠江新城 -> 东山口/沙面/永庆坊 -->
    <path d="M 194 82 Q 130 74 78 96" fill="none" stroke="#B86B11" stroke-width="2.2"/>
    <!-- 广州 -> 顺德 (城际/跨城) -->
    <path d="M 194 82 Q 186 146 168 192" fill="none" stroke="#1B6B4A" stroke-width="2.6"/>
    <!-- 美的万豪 -> 清晖园/华盖路 -->
    <path d="M 168 192 Q 116 196 76 218" fill="none" stroke="#B86B11" stroke-width="2" stroke-dasharray="4 3"/>
    <!-- 美的万豪 -> 容桂猪肉婆/渔人码头 -->
    <path d="M 168 192 Q 222 216 266 234" fill="none" stroke="#B86B11" stroke-width="2"/>

    <!-- 节点：白云机场 -->
    <circle cx="194" cy="26" r="5" fill="#64748B"/>
    <rect x="206" y="14" width="136" height="26" rx="7" fill="#FFF" stroke="#CBD5E1"/>
    <text x="214" y="30" font-size="9.5" fill="#475569" font-weight="600">白云机场 · 🚕/🚇约45分</text>

    <!-- 核1：广州瑰丽/柏悦 (前2晚) -->
    <circle cx="194" cy="82" r="18" fill="#1B6B4A" fill-opacity="0.14"/>
    <circle cx="194" cy="82" r="9.5" fill="#1B6B4A"/>
    <rect x="194" y="54" width="154" height="34" rx="9" fill="#1B6B4A"/>
    <text x="271" y="69" font-size="10" fill="#FFF" font-weight="700" text-anchor="middle">★ 广州瑰丽/柏悦（前2晚）</text>
    <text x="271" y="81" font-size="8.8" fill="#D5F1E3" text-anchor="middle">珠江新城云端 · 花城广场广州塔</text>

    <!-- 节点：沙面+永庆坊+东山口 -->
    <circle cx="78" cy="96" r="6" fill="#B86B11"/>
    <rect x="12" y="42" width="144" height="44" rx="8" fill="#FCF5EA" stroke="#B86B11" stroke-opacity="0.45"/>
    <text x="20" y="58" font-size="10" fill="#B86B11" font-weight="700">D2 老广漫步+陶陶居总店</text>
    <text x="20" y="73" font-size="9.2" fill="#4F535E">沙面岛 → 永庆坊 → 东山口</text>

    <!-- 跨城轻轨胶囊 -->
    <rect x="114" y="132" width="138" height="20" rx="10" fill="#FFF" stroke="#1B6B4A" stroke-opacity="0.45"/>
    <text x="183" y="145" font-size="9.2" fill="#1B6B4A" font-weight="700" text-anchor="middle">D3 🚆轻轨10-15分 / 🚕50分</text>

    <!-- 核2：顺德美的万豪 (后2晚) -->
    <circle cx="168" cy="192" r="18" fill="#B86B11" fill-opacity="0.14"/>
    <circle cx="168" cy="192" r="9.5" fill="#B86B11"/>
    <rect x="184" y="170" width="162" height="34" rx="9" fill="#B86B11"/>
    <text x="265" y="185" font-size="10" fill="#FFF" font-weight="700" text-anchor="middle">★ 顺德美的万豪（后2晚）</text>
    <text x="265" y="197" font-size="8.8" fill="#FCECD4" text-anchor="middle">大良核心 · 紧邻欢乐海岸PLUS</text>

    <!-- 节点：清晖园+华盖路 -->
    <circle cx="76" cy="218" r="6" fill="#1B6B4A"/>
    <rect x="12" y="228" width="146" height="42" rx="8" fill="#FFF" stroke="#1B6B4A" stroke-opacity="0.35"/>
    <text x="20" y="244" font-size="10" fill="#1A1B1F" font-weight="700">D3 清晖园 + 华盖路步行街</text>
    <text x="20" y="258" font-size="9.2" fill="#4F535E">民信老铺双皮奶 · 岭南名园</text>

    <!-- 节点：容桂美食+渔人码头 -->
    <circle cx="266" cy="234" r="6" fill="#1B6B4A"/>
    <rect x="180" y="226" width="168" height="44" rx="8" fill="#ECF6F1" stroke="#1B6B4A" stroke-opacity="0.4"/>
    <text x="188" y="242" font-size="10" fill="#1B6B4A" font-weight="700">D4 容桂寻味 + 渔人码头日落</text>
    <text x="188" y="256" font-size="9.2" fill="#4F535E">猪肉婆私房菜 / 红星光发煲仔饭</text>
  </svg>`,

  // 路线四：深圳福田 + 香港尖沙咀/中环 14分钟高铁双城图
  r4: `
  <svg viewBox="0 0 360 285" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="深圳与香港维港空间动线导览图">
    <defs>
      <pattern id="grid4" width="24" height="24" patternUnits="userSpaceOnUse">
        <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#1E3A8A" stroke-opacity="0.06" stroke-width="1"/>
      </pattern>
    </defs>
    <rect width="360" height="285" fill="#FCFBF8"/>
    <rect width="360" height="285" fill="url(#grid4)"/>
    <!-- 深圳河边境虚线与维多利亚港海域 -->
    <path d="M 0 124 Q 180 112 360 126" fill="none" stroke="#94A3B8" stroke-width="1.5" stroke-dasharray="6 4"/>
    <text x="308" y="116" font-size="8.8" fill="#64748B" font-weight="600">深港跨境线</text>
    <path d="M 0 205 Q 160 192, 360 212 L 360 242 Q 160 226, 0 236 Z" fill="#DDE6FA"/>
    <text x="295" y="224" font-size="9.5" fill="#1E3A8A" opacity="0.7" font-weight="700">维多利亚港</text>

    <!-- 动线连线 -->
    <!-- 深圳福田 -> 西九龙高铁 -->
    <path d="M 118 76 L 154 164" fill="none" stroke="#1E3A8A" stroke-width="3"/>
    <!-- 西九龙 -> 尖沙咀瑰丽/丽晶 -->
    <path d="M 154 164 L 228 178" fill="none" stroke="#B45309" stroke-width="2.2"/>
    <!-- 尖沙咀 -> 佐敦美食 -->
    <path d="M 228 178 Q 214 150 250 144" fill="none" stroke="#B45309" stroke-width="1.8" stroke-dasharray="4 3"/>
    <!-- 尖沙咀 -> 天星小轮过海 -> 中环/太平山顶 -->
    <path d="M 228 178 Q 204 218 168 250" fill="none" stroke="#1E3A8A" stroke-width="2.2" stroke-dasharray="5 3"/>

    <!-- 核1：深圳福田/南山 (前2晚) -->
    <circle cx="118" cy="76" r="18" fill="#1E3A8A" fill-opacity="0.14"/>
    <circle cx="118" cy="76" r="9.5" fill="#1E3A8A"/>
    <rect x="14" y="20" width="212" height="44" rx="9" fill="#1E3A8A"/>
    <text x="24" y="37" font-size="10.2" fill="#FFF" font-weight="700">★ 福田香格里拉/四季 · 安达仕（前2晚）</text>
    <text x="24" y="52" font-size="8.8" fill="#DBEAFE">D1-D2 蘩楼早茶 · 深圳湾公园 · 步行/5分达高铁站</text>

    <!-- 14分钟高铁标注 -->
    <rect x="34" y="108" width="154" height="22" rx="11" fill="#FFF" stroke="#1E3A8A" stroke-opacity="0.5"/>
    <text x="111" y="123" font-size="9.5" fill="#1E3A8A" font-weight="700" text-anchor="middle">🚆 广深港高铁 14–18分（一地两检）</text>

    <!-- 节点：西九龙高铁站/西九文化区 -->
    <circle cx="164" cy="164" r="6" fill="#1E3A8A"/>
    <rect x="10" y="148" width="146" height="40" rx="8" fill="#FFF" stroke="#1E3A8A" stroke-opacity="0.35"/>
    <text x="18" y="164" font-size="10" fill="#1A1B1F" font-weight="700">西九龙站 &amp; 西九文化区</text>
    <text x="18" y="178" font-size="8.9" fill="#4F535E">D3海滨晒太阳 · 🚕10分抵酒店</text>

    <!-- 核2：香港瑰丽/丽晶 (后2晚) -->
    <circle cx="228" cy="178" r="18" fill="#B45309" fill-opacity="0.14"/>
    <circle cx="228" cy="178" r="9.5" fill="#B45309"/>
    <rect x="196" y="138" width="152" height="34" rx="9" fill="#B45309"/>
    <text x="272" y="153" font-size="10" fill="#FFF" font-weight="700" text-anchor="middle">★ 香港瑰丽/丽晶（后2晚）</text>
    <text x="272" y="165" font-size="8.8" fill="#FEF3C7" text-anchor="middle">尖沙咀维港一线 · 星光大道夜景</text>

    <!-- 节点：天星小轮 -> 中环/湾仔/山顶 -->
    <circle cx="168" cy="250" r="6.5" fill="#1E3A8A"/>
    <rect x="18" y="236" width="236" height="40" rx="8" fill="#EEF2FA" stroke="#1E3A8A" stroke-opacity="0.4"/>
    <text x="26" y="252" font-size="10" fill="#1E3A8A" font-weight="700">D4 ⛴天星小轮过海 → 中环 & 湾仔 & 太平山顶</text>
    <text x="26" y="266" font-size="9.2" fill="#4F535E">佐敦澳牛 → 兰芳园/甘牌烧鹅 → 佳佳甜品宵夜</text>
  </svg>`
};
