// 2027年1月周中 · 江浙皖上海自驾5小时内「房间私汤」度假酒店结构化数据（严格忠于Spec）
window.HOTSPRING_DATA = {
  meta: {
    title: '江浙皖·上海自驾5h私汤酒店对比',
    sub: '2027年1月非节假日周中（周一至周四）· 夫妻轻度假 · 房间真私汤',
    budgetRule: '房费按1月周中主力区间；油费+高速约¥1.05–¥1.15/km；餐饮按本地正餐+特色菜估算（酒店多含双早）；宠物费按公开政策预留。'
  },
  filters: [
    { id: 'all', label: '全部 (6)' },
    { id: 'pet', label: '🐾 宠物友好 (4)' },
    { id: 'luxury', label: '✨ 顶奢避世 (3)' },
    { id: 'value', label: '💰 高性价比 (2)' }
  ],
  hotels: [
    {
      id: 'hs1',
      name: '天目湖御水温泉·竹溪谷酒店',
      shortName: '天目湖御水·竹溪谷',
      province: '江苏 · 溧阳',
      img: './images/hs_gallery/hs1-env.webp',
      gallery: [
        { tag: '环境', label: '万亩竹海溪谷环境', src: './images/hs_gallery/hs1-env.webp' },
        { tag: '酒店', label: '竹溪谷建筑与公区', src: './images/hs_gallery/hs1-hotel.webp' },
        { tag: '房间', label: '私汤套房与泡池', src: './images/hs_gallery/hs1-room.webp' },
        { tag: '餐厅', label: '餐厅与天目湖美食', src: './images/hs_gallery/hs1-food.webp' }
      ],
      highlight: '万亩竹海溪谷秘境，专设 153㎡「伴宠山居」私汤套房',
      priceNight: '¥2,400–¥3,600',
      priceNote: '周中主力约 ¥2,600/晚',
      petType: 'partial', // 'yes' | 'partial' | 'no'
      petBadge: '🐾 部分房型宠物友好',
      petShort: '部分房型友好（伴宠山居/悦宠雅墅）',
      categories: ['pet', 'luxury'],
      tags: ['部分房型宠物友好', '奢华避世', '真温泉入户'],
      location: '江苏省常州市溧阳市南山竹海与御水温泉中间溪谷地带（近天目湖镇/戴埠镇）',
      copyAddr: '天目湖御水温泉竹溪谷酒店 江苏省常州市溧阳市戴埠镇',
      drive: '约 3 小时',
      driveDetail: '单程约 3 小时 · 上海往返约 520 km',
      springShort: '真温泉入户（庭院/露台）',
      spring: '真温泉入户（与御水温泉同源的碳酸氢钙型天然矿泉）；全套房及独栋别墅设计，带独立庭院或露台私汤泡池（部分花坞房型还带独立泳池），推窗即见万亩竹海。',
      pet: '部分房型宠物友好。专设「伴宠山居」宠物友好一房一厅（153㎡）及「悦宠雅墅」两房独栋别墅（274㎡）；其余常规房型不可带宠。清洁费与限重以预订页面及前台确认为准（预算预留 ¥0–¥300）。',
      play: '酒店正门步行约 5 分钟达御水温泉景区，步行 10–15 分钟达南山竹海（乘竹林小火车、看大熊猫）；自驾约 25 分钟达天目湖山水园。',
      eat: '天目湖镇/戴埠镇高分农家菜馆：鑫宜·湖畔人家·砂锅鱼头、鱼味楼土菜；必点天目湖砂锅鱼头、溧阳扎肝、乌米饭、清炒野山笋。',
      budgets: {
        '2d1n': {
          total: '¥3,600 – ¥5,100',
          items: [
            { label: '1晚房费', val: '¥2,400 – ¥3,600' },
            { label: '往返油费+高速', val: '约 ¥550' },
            { label: '双人餐饮', val: '约 ¥650' },
            { label: '宠物费预留', val: '¥0 – ¥300' }
          ]
        },
        '3d2n': {
          total: '¥6,450 – ¥9,150',
          items: [
            { label: '2晚房费', val: '¥4,800 – ¥7,200' },
            { label: '往返油费+高速', val: '约 ¥550' },
            { label: '双人餐饮', val: '约 ¥1,100' },
            { label: '宠物费预留', val: '¥0 – ¥300' }
          ]
        }
      }
    },
    {
      id: 'hs2',
      name: '南京园博园悦榕庄',
      shortName: '南京园博园悦榕庄',
      province: '江苏 · 南京汤山',
      img: './images/hs_gallery/hs2-env.webp',
      gallery: [
        { tag: '环境', label: '矿坑崖壁与园博园', src: './images/hs_gallery/hs2-env.webp' },
        { tag: '酒店', label: '悦榕庄建筑与大堂', src: './images/hs_gallery/hs2-hotel.webp' },
        { tag: '房间', label: '崖景阳台真温泉私汤', src: './images/hs_gallery/hs2-room.webp' },
        { tag: '餐厅', label: '特色餐厅与金陵风味', src: './images/hs_gallery/hs2-food.webp' }
      ],
      highlight: '建于石灰岩矿坑崖壁之上，全房型标配汤山真温泉阳台私汤',
      priceNight: '¥2,100–¥2,800',
      priceNote: '周中云池/梦谷崖景房主力约 ¥2,250/晚',
      petType: 'no',
      petBadge: '🚫 不可带宠',
      petShort: '不可带宠',
      categories: ['luxury'],
      tags: ['不可带宠', '奢华避世', '真温泉入户'],
      location: '江苏省南京市江宁区汤山街道梦悦路 8 号（江苏园博园内）',
      copyAddr: '南京园博园悦榕庄 南京市江宁区汤山街道梦悦路8号',
      drive: '约 3.5 小时',
      driveDetail: '单程约 3.5 小时 · 上海往返约 560 km',
      springShort: '汤山真温泉（全房型阳台）',
      spring: '汤山真温泉入户，全房型标配独立阳台或露台私汤泡池；酒店依废弃石灰岩矿坑崖壁而建，泡汤直面瀑雾崖景，私密性与视觉冲击力极强。',
      pet: '不可带宠（酒店明确规定不允许携带宠物及服务性动物入住），适合纯夫妻二人世界静谧度假。',
      play: '酒店即在江苏园博园内，可乘接驳车或步行慢逛十三园、矿坑栈道与自然探索乐园；开车约 15 分钟可达千佛崖。',
      eat: '汤山街道老牌土菜馆「撮一顿农家土菜」（汤山镇老店）及金陵风味小店；必吃汤山土鸡煲、笋干烧肉、老南京鸭血粉丝汤、盐水鸭（酒店内亦可体验珺喜来庭院餐厅）。',
      budgets: {
        '2d1n': {
          total: '¥3,400 – ¥4,100',
          items: [
            { label: '1晚房费', val: '¥2,100 – ¥2,800' },
            { label: '往返油费+高速', val: '约 ¥600' },
            { label: '双人餐饮', val: '约 ¥700' },
            { label: '宠物费', val: '¥0' }
          ]
        },
        '3d2n': {
          total: '¥6,000 – ¥7,400',
          items: [
            { label: '2晚房费', val: '¥4,200 – ¥5,600' },
            { label: '往返油费+高速', val: '约 ¥600' },
            { label: '双人餐饮', val: '约 ¥1,200' },
            { label: '宠物费', val: '¥0' }
          ]
        }
      }
    },
    {
      id: 'hs3',
      name: '溧阳美岕山野温泉度假村',
      shortName: '溧阳美岕山野树屋',
      province: '江苏 · 溧阳',
      img: './images/hs_gallery/hs3-env.webp',
      gallery: [
        { tag: '环境', label: '山野茶园与竹林', src: './images/hs_gallery/hs3-env.webp' },
        { tag: '酒店', label: '独栋树屋群与公区', src: './images/hs_gallery/hs3-hotel.webp' },
        { tag: '房间', label: '270°观景树屋私汤', src: './images/hs_gallery/hs3-room.webp' },
        { tag: '餐厅', label: '云顶餐厅与溧阳土菜', src: './images/hs_gallery/hs3-food.webp' }
      ],
      highlight: '隐于山林茶园的 270° 独栋树屋，阳台观景私汤 + 明确宠物政策',
      priceNight: '¥1,700–¥2,600',
      priceNote: '周中一居室私汤树屋主力约 ¥1,850/晚',
      petType: 'yes',
      petBadge: '🐾 宠物友好 · ¥300/次',
      petShort: '宠物友好（¥300/只/次）',
      categories: ['pet'],
      tags: ['宠物友好', '树屋野趣', '真温泉入户'],
      location: '江苏省常州市溧阳市戴埠镇竹海大道 258 号',
      copyAddr: '溧阳美岕山野温泉度假村 常州市溧阳市戴埠镇竹海大道258号',
      drive: '约 3 小时',
      driveDetail: '单程约 3 小时 · 上海往返约 500 km',
      springShort: '山野真温泉（树屋阳台）',
      spring: '山野真温泉入户，全区为散落山坡的独栋木屋/树屋别墅，配备 270° 山野景观阳台私汤泡池（二居室及以上配独立室外泡池），私密出片。',
      pet: '宠物友好。支持携宠入住独栋树屋，宠物清洁费明确为 ¥300 / 只 / 次入住；园区山林步道开阔，非常适合带毛孩子撒欢散步。',
      play: '度假村自带山道滑车、萤火虫生态园与茶园徒步小径；自驾约 10–15 分钟可达南山竹海。',
      eat: '戴埠镇及天目湖镇周边农家馆：鱼味楼土菜、鑫宜·湖畔人家；必点溧阳扎肝、农家土鸡汤、天目湖砂锅鱼头、乌米饭。',
      budgets: {
        '2d1n': {
          total: '¥3,120 – ¥4,020',
          items: [
            { label: '1晚房费', val: '¥1,700 – ¥2,600' },
            { label: '往返油费+高速', val: '约 ¥520' },
            { label: '双人餐饮', val: '约 ¥600' },
            { label: '宠物清洁费', val: '¥300' }
          ]
        },
        '3d2n': {
          total: '¥5,220 – ¥7,020',
          items: [
            { label: '2晚房费', val: '¥3,400 – ¥5,200' },
            { label: '往返油费+高速', val: '约 ¥520' },
            { label: '双人餐饮', val: '约 ¥1,000' },
            { label: '宠物清洁费', val: '¥300' }
          ]
        }
      }
    },
    {
      id: 'hs4',
      name: '宁海安岚 The Chedi Ninghai',
      shortName: '宁海安岚',
      province: '浙江 · 宁波宁海',
      img: './images/hs_gallery/hs4-env.webp',
      gallery: [
        { tag: '环境', label: '茶山竹海山野秘境', src: './images/hs_gallery/hs4-env.webp' },
        { tag: '酒店', label: '安岚建筑与极乐汤', src: './images/hs_gallery/hs4-hotel.webp' },
        { tag: '房间', label: '独栋别墅南溪私汤', src: './images/hs_gallery/hs4-room.webp' },
        { tag: '餐厅', label: '南溪阁餐厅与宁海风味', src: './images/hs_gallery/hs4-food.webp' }
      ],
      highlight: '全独栋茶山竹海别墅，南溪真温泉直接入户的顶奢避世之选',
      priceNight: '¥2,000–¥2,900',
      priceNote: '1月周中低至 ¥2,000–¥2,200/晚，远低于周末',
      petType: 'no',
      petBadge: '🚫 不可带宠',
      petShort: '不可带宠',
      categories: ['luxury'],
      tags: ['不可带宠', '奢华避世', '真温泉入户'],
      location: '浙江省宁波市宁海县深甽镇温泉路 1888 号',
      copyAddr: '宁海安岚 宁波市宁海县深甽镇温泉路1888号',
      drive: '约 3.5–4 小时',
      driveDetail: '单程约 3.5–4 小时 · 上海往返约 580 km（含跨海大桥）',
      springShort: '南溪真温泉（别墅露台）',
      spring: '南溪真温泉直接入户。全独栋别墅设计（叠翠/依山别墅等），露台或庭院配花岗岩私汤泡池，直面连绵茶山与竹林，山野静谧感极强。',
      pet: '不可带宠（明确不允许携带宠物入住），适合追求极致安静、私密顶奢汤泉体验的夫妻。',
      play: '自驾约 15 分钟达原生态低商业化的前童古镇（八卦水系绕巷慢逛）；酒店内可打卡马术中心及山顶无边泡池「极乐汤」。',
      eat: '前童古镇老街「好义堂餐厅」（宁海十大碗入选店），必吃前童三宝、十味豆腐；街头必买现烙霞客麦饼（宁海麦饼）、宁海汤包、麦糊头、状元糕及本地小海鲜。',
      budgets: {
        '2d1n': {
          total: '¥3,350 – ¥4,250',
          items: [
            { label: '1晚房费', val: '¥2,000 – ¥2,900' },
            { label: '往返油费+高速', val: '约 ¥650' },
            { label: '双人餐饮', val: '约 ¥700' },
            { label: '宠物费', val: '¥0' }
          ]
        },
        '3d2n': {
          total: '¥5,850 – ¥7,650',
          items: [
            { label: '2晚房费', val: '¥4,000 – ¥5,800' },
            { label: '往返油费+高速', val: '约 ¥650' },
            { label: '双人餐饮', val: '约 ¥1,200' },
            { label: '宠物费', val: '¥0' }
          ]
        }
      }
    },
    {
      id: 'hs5',
      name: '临安温泉物语宠上天民宿',
      shortName: '临安温泉物语宠上天',
      province: '浙江 · 杭州临安湍口',
      img: './images/hs_gallery/hs5-env.webp',
      gallery: [
        { tag: '环境', label: '湍口山野温泉环境', src: './images/hs_gallery/hs5-env.webp' },
        { tag: '酒店', label: '民宿外观与休闲庭院', src: './images/hs_gallery/hs5-hotel.webp' },
        { tag: '房间', label: '一房一池独立私汤', src: './images/hs_gallery/hs5-room.webp' },
        { tag: '餐厅', label: '湍口昌化农家土菜', src: './images/hs_gallery/hs5-food.webp' }
      ],
      highlight: '紧邻湍口温泉源头，周中 ¥400+ 即可实现「带宠 + 一房一私汤」',
      priceNight: '¥350–¥750',
      priceNote: '周中私汤大床房主力约 ¥450/晚',
      petType: 'yes',
      petBadge: '🐾 宠物友好 · 高性价比',
      petShort: '宠物友好',
      categories: ['pet', 'value'],
      tags: ['宠物友好', '高性价比', '房间私汤'],
      location: '浙江省杭州市临安区湍口镇湍口村西溪街',
      copyAddr: '临安温泉物语宠上天民宿 杭州市临安区湍口镇湍口村西溪街',
      drive: '约 3.5 小时',
      driveDetail: '单程约 3.5 小时 · 上海往返约 580 km',
      springShort: '房间独立私汤（近湍口源头）',
      spring: '紧邻湍口温泉源头区，每间客房内均配有独立私汤泡池（一房一池，私密性好），主打冬日山野高性价比私汤体验。',
      pet: '宠物友好。专为带宠夫妻及家庭打造的宠物友好型温泉民宿，可放心带毛孩子入住（下单前建议确认犬型限制及清洁费，预算预留 ¥0–¥100）。',
      play: '步行或短途可达湍口众安氡温泉；自驾约 30–40 分钟可达大明山风景区（1月正值冬季，可滑雪或山野徒步赏冬景）。',
      eat: '湍口镇及大明山/昌化沿线地道农家土菜馆（大明山腰「小明家」「老王家」等口碑馆）；必吃昌化石斑鱼、笋干老鸭煲、清炖土鸡、红烧土猪肉。',
      budgets: {
        '2d1n': {
          total: '¥1,400 – ¥1,900',
          items: [
            { label: '1晚房费', val: '¥350 – ¥750' },
            { label: '往返油费+高速', val: '约 ¥600' },
            { label: '双人餐饮', val: '约 ¥450' },
            { label: '宠物费预留', val: '¥0 – ¥100' }
          ]
        },
        '3d2n': {
          total: '¥2,050 – ¥2,950',
          items: [
            { label: '2晚房费', val: '¥700 – ¥1,500' },
            { label: '往返油费+高速', val: '约 ¥600' },
            { label: '双人餐饮', val: '约 ¥750' },
            { label: '宠物费预留', val: '¥0 – ¥100' }
          ]
        }
      }
    },
    {
      id: 'hs6',
      name: '巢湖御泉庄温泉度假酒店 · 深业半汤',
      shortName: '巢湖御泉庄（半汤）',
      province: '安徽 · 合肥巢湖',
      img: './images/hs_gallery/hs6-env.webp',
      gallery: [
        { tag: '环境', label: '半汤湖与度假区风光', src: './images/hs_gallery/hs6-env.webp' },
        { tag: '酒店', label: '御泉庄建筑与露天汤池', src: './images/hs_gallery/hs6-hotel.webp' },
        { tag: '房间', label: '临湖枕水私汤汤屋', src: './images/hs_gallery/hs6-room.webp' },
        { tag: '餐厅', label: '餐厅与巢湖湖鲜美食', src: './images/hs_gallery/hs6-food.webp' }
      ],
      highlight: '安徽半汤千年冷热双泉，湖畔私汤汤屋 + 宠物友好高性价比',
      priceNight: '¥550–¥1,100',
      priceNote: '周中私汤汤屋含双早+公汤主力约 ¥750/晚',
      petType: 'yes',
      petBadge: '🐾 宠物友好 · 含公汤',
      petShort: '宠物友好',
      categories: ['pet', 'value'],
      tags: ['宠物友好', '高性价比', '真温泉入户'],
      location: '安徽省合肥市巢湖市经济开发区半汤温泉养生度假区（紧邻深业半汤御泉庄温泉）',
      copyAddr: '巢湖御泉庄温泉度假酒店 安徽省合肥市巢湖市半汤温泉养生度假区',
      drive: '约 4.5 小时',
      driveDetail: '单程约 4.5 小时 · 上海往返约 840 km',
      springShort: '半汤真温泉（汤屋私汤+公汤）',
      spring: '引入半汤天然地下水真温泉（千年冷热双泉），「临湖枕水私汤·汤屋」自带独立私汤泡池，套餐常含双人御泉庄公共温泉门票，室内外双泡拉满。',
      pet: '宠物友好。明确支持携宠入住，片区内有宽阔室外草坪与半汤湖步道可供遛宠（具体宠物房型及清洁费建议下单前向酒店确认，预算预留 ¥0–¥200）。',
      play: '步行即达半汤湖公园与半汤温泉养生度假区；自驾约 25 分钟可达巢湖岸上草原露营散步、看湖景日落。',
      eat: '半汤及巢湖市区本地湖鲜土菜馆；必吃巢湖银鱼炒蛋、散养土鸡慢炖合肥老母鸡汤、巢湖白丝鱼、庐州烤鸭。',
      budgets: {
        '2d1n': {
          total: '¥1,930 – ¥2,680',
          items: [
            { label: '1晚房费', val: '¥550 – ¥1,100' },
            { label: '往返油费+高速', val: '约 ¥880' },
            { label: '双人餐饮', val: '约 ¥500' },
            { label: '宠物费预留', val: '¥0 – ¥200' }
          ]
        },
        '3d2n': {
          total: '¥2,830 – ¥4,130',
          items: [
            { label: '2晚房费', val: '¥1,100 – ¥2,200' },
            { label: '往返油费+高速', val: '约 ¥880' },
            { label: '双人餐饮', val: '约 ¥850' },
            { label: '宠物费预留', val: '¥0 – ¥200' }
          ]
        }
      }
    }
  ],
  picks: [
    {
      icon: '🐾',
      title: '带宠品质首选',
      targetId: 'hs1',
      hotel: '天目湖御水温泉·竹溪谷酒店',
      reason: '153㎡「伴宠山居」独门独院，真温泉入户+万亩竹海，服务与私密性兼顾。'
    },
    {
      icon: '✨',
      title: '顶奢避世首选（不带宠）',
      targetId: 'hs4',
      hotel: '宁海安岚 / 南京园博园悦榕庄',
      reason: '茶山独栋别墅+南溪真温泉，或矿坑崖壁瀑雾+全房型阳台私汤，1月周中价极具性价比。'
    },
    {
      icon: '🌲',
      title: '树屋野趣 + 带宠首选',
      targetId: 'hs3',
      hotel: '溧阳美岕山野温泉度假村',
      reason: '270°山野观景树屋+阳台真温泉私汤，宠物清洁费明确 ¥300/只/次。'
    },
    {
      icon: '💰',
      title: '高性价比 + 带宠首选',
      targetId: 'hs5',
      hotel: '临安温泉物语宠上天 / 巢湖御泉庄',
      reason: '临安3天2晚全包仅约 ¥2,050–¥2,950；巢湖真温泉汤屋+双人公汤+湖畔草坪约 ¥2,830–¥4,130。'
    }
  ]
};
