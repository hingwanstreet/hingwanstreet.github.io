(function () {
  'use strict';

  /* ---------- Language copy and switcher ---------- */
  var translations = new Map([
    ["The Neighbourhood", ["漫遊灣仔", "漫游湾仔"]],
    ["Shopping", ["購物", "购物"]],
    ["QRE Plaza and the footbridge over Queen’s Road East", ["QRE Plaza 及橫跨皇后大道東的行人天橋", "QRE Plaza 及横跨皇后大道东的人行天桥"]],
    ["Shopping & dining", ["購物與餐飲", "购物与餐饮"]],
    ["© H220 BONAEIRBONUSHON · CC BY-SA 4.0 · Resized and converted to WebP", ["© H220 BONAEIRBONUSHON · CC BY-SA 4.0 · 已縮放及轉為 WebP", "© H220 BONAEIRBONUSHON · CC BY-SA 4.0 · 已缩放并转为 WebP"]],
    ["Across Queen’s Road East from Hopewell Centre, QRE Plaza brings restaurants and small shops together under one roof. Take the footbridge across for lunch.", ["QRE Plaza 位於皇后大道東，與合和中心隔街相望。沿天橋走到對面，便可挑間餐廳吃午飯，再逛逛小店。", "QRE Plaza 位于皇后大道东，与合和中心隔街相望。沿天桥走到对面，就能挑家餐厅吃午饭，再逛逛小店。"]],
    ["Hopewell Mall", ["合和商場", "合和商场"]],
    ["Head in from Queen’s Road East to browse homeware and lifestyle shops, then stop for lunch under the light-filled atrium.", ["從皇后大道東走進合和商場，可以逛逛家品店和生活選物店。挑好心頭好，再找間餐廳坐下來吃午飯。", "从皇后大道东走进合和商场，先逛逛家居和生活用品店，再找家餐厅坐下来吃午饭。"]],
    ["Thai kitchen", ["泰國菜", "泰国菜"]],
    ["Beside the Blue House, Samsen serves Thai boat noodles in a deep, rich broth. The Wagyu beef version is the dish to start with.", ["藍屋旁的 Samsen 主打泰式街頭菜。初次來，不妨點一碗招牌和牛船麵，先嚐一口濃湯，再拌開碗裡的米粉。", "蓝屋旁的 Samsen 主打泰式街头菜。初次来，可以点一碗招牌和牛船面，先尝一口浓汤，再拌开碗里的米粉。"]],
    ["Architecture", ["建築", "建筑"]],
    ["Old Wan Chai Post Office", ["舊灣仔郵政局", "旧湾仔邮政局"]],
    ["Look for green shutters and a low tiled roof at the corner of Wan Chai Gap Road. This is Hong Kong’s oldest surviving post office building.", ["沿灣仔峽道走到皇后大道東，街角一排綠色窗扇格外顯眼。這座瓦頂小樓是香港現存最古老的郵政局建築。", "沿湾仔峡道走到皇后大道东，街角一排绿色百叶窗格外显眼。这座瓦顶小楼是香港现存最古老的邮局建筑。"]],
    ["Lee Tung Avenue", ["利東街", "利东街"]],
    ["Take the tree-lined pedestrian street off Queen’s Road East. Boutiques and cafés open onto the avenue, with plenty of reasons to linger over coffee.", ["利東街是一條林蔭步行街，兩旁是小店和咖啡館。從皇后大道東拐進來，買杯咖啡，沿途慢慢逛。", "利东街是一条林荫步行街，两旁是小店和咖啡馆。从皇后大道东拐进来，买杯咖啡，沿街慢慢逛。"]],
    ["Neighbourhood culture", ["社區文化", "街区文化"]],
    ["Blue House Cluster", ["藍屋建築群", "蓝屋建筑群"]],
    ["Colour is the easiest way to find your bearings here. Start at the blue balconies on Stone Nullah Lane and turn into Hing Wan Street to see the yellow façades.", ["石水渠街的藍色露台是這一帶最易認的路標。從藍屋轉入慶雲街，眼前換成一排黃屋，兩種顏色只隔一個街角。", "石水渠街上的蓝色阳台是这一带最醒目的路标。从蓝屋拐入庆云街，迎面就是一排黄屋，两种颜色只隔一个街角。"]],
    ["Italian kitchen", ["意大利菜", "意大利菜"]],
    ["On Ship Street, pizzas are shaped to order and baked in a Neapolitan oven. Share a Margherita while the crust is still warm.", ["船街的 Motorino 即席製作拿坡里薄餅，揉好的麵糰入爐烤至餅邊微焦。約朋友來，點一個經典瑪格麗特趁熱分着吃。", "船街的 Motorino 做的是那不勒斯披萨，面团现做现烤，饼边带一点焦香。约上朋友，点一份经典玛格丽特趁热分享。"]],
    ["Bakery", ["烘焙", "烘焙"]],
    ["Follow the smell of baking along Tai Wong Street East. Pick up a sourdough egg tart for its crisp layers and soft custard, or settle in for breakfast.", ["大王東街的 Bakehouse 以酸種蛋撻聞名，酥皮層層鬆脆，襯着軟滑蛋餡。時間充裕的話，也可以坐下來吃一頓早餐。", "大王东街的 Bakehouse 以酸种蛋挞闻名，酥皮层层松脆，配上细滑的蛋奶馅。时间充裕的话，也可以坐下来吃顿早餐。"]],
    ["Heritage", ["古蹟", "古迹"]],
    ["Pak Tai Temple", ["灣仔北帝廟", "湾仔北帝庙"]],
    ["Turn into Lung On Street for a closer look at this 19th-century temple. Above the entrance, the three characters on its plaque read “Yuk Hui Kung”.", ["轉入隆安街，抬頭便見北帝廟門上的「玉虛宮」匾額。這座廟宇由灣仔居民於十九世紀集資興建。", "拐进隆安街，抬头便能看见北帝庙门上的“玉虚宫”匾额。这座庙宇由湾仔居民于十九世纪集资兴建。"]],
    ["Harbour walks", ["海旁漫步", "海滨漫步"]],
    ["Wan Chai Ferry Pier", ["灣仔渡輪碼頭", "湾仔渡轮码头"]],
    ["End a walk by the water watching the ferries come and go. For a view of both shores, board the Star Ferry to Tsim Sha Tsui.", ["沿海旁散步至灣仔碼頭，可以停下來看天星小輪靠岸。也可以登船前往尖沙咀，在甲板上欣賞維港兩岸的景色。", "沿海滨漫步到湾仔码头，停下来看看天星小轮靠岸，或搭船前往尖沙咀，在甲板上欣赏维港两岸的风景。"]],
    ["Hong Kong cafés", ["港式茶餐廳", "港式茶餐厅"]],
    ["Kam Fung Café", ["金鳳茶餐廳", "金凤茶餐厅"]],
    ["On Spring Garden Lane, order a pineapple bun with a slab of butter and a glass of cold milk tea. At Kam Fung the tea is chilled ahead and served without ice, so even the last sip is strong.", ["到春園街的金鳳吃下午茶，菠蘿油配一杯凍奶茶，正是這裏的經典。奶茶預先雪凍，上桌時不用加冰，喝到最後一口，茶味依然濃郁。", "到春园街的金凤吃下午茶，可以点一份菠萝油，配一杯招牌冰奶茶。奶茶提前冷藏，上桌时不用加冰，喝到最后一口，茶味依然浓郁。"]],
    ["Arts & culture", ["藝文空間", "艺术空间"]],
    ["7 Mallory Street", ["茂蘿街7號", "茂萝街7号"]],
    ["Look up from Mallory Street and you’ll see a row of balconies stretching along the block. Today the rooms behind them host exhibitions and workshops, with an open courtyard tucked between the buildings.", ["一排露台沿茂蘿街伸展，樓內不時舉辦展覽和工作坊。看完展覽，可到兩排建築之間的小廣場歇歇腳。", "沿茂萝街抬头望，一排阳台沿街展开。楼里不时举办展览和工作坊，两排建筑之间还有一个小广场，逛完可以在这里歇歇脚。"]],
    ["Hillside walks", ["山間漫步", "山间漫步"]],
    ["Bowen Road", ["寶雲道", "宝云道"]],
    ["Climb Wan Chai Gap Road to reach this tree-lined stretch above the neighbourhood. Through gaps in the canopy, the upper floors of Wan Chai’s towers come into view at eye level.", ["沿灣仔峽道上山，走到寶雲道，便可順着林蔭散步。偶爾樹影疏落，才發現剛才還要仰望的高樓，此刻就在眼前。", "沿湾仔峡道上山，到宝云道后便可沿着树荫散步。走到枝叶稀疏处才发现，刚才还要仰望的高楼，此刻就在眼前。"]],
    ["7 Hing Wan Street | Serviced Apartments in Wan Chai, Hong Kong",["慶雲街7號｜香港灣仔服務式住宅","庆云街7号｜香港湾仔服务式公寓"]],
    ["7 Hing Wan Street – 16 fully fitted serviced apartments in the heritage heart of Wan Chai, Hong Kong. Flexible terms from 1 month.",["慶雲街7號位於香港灣仔，提供16間服務式套房，租期由一個月起。步行約三分鐘即達皇后大道東。","香港湾仔庆云街7号设有16套服务式公寓，一个月起租，步行约三分钟即可到达皇后大道东。"]],
    ["Coming soon",["即將推出","即将推出"]],
    ["Preview password",["預覽密碼","预览密码"]],
    ["Password",["密碼","密码"]],
    ["Wrong password",["密碼不正確","密码不正确"]],
    ["Incorrect password.",["密碼不正確。","密码不正确。"]],
    ["Enter",["進入","进入"]],
    ["Language",["語言","语言"]],
    ["Suite & Rates",["套房及租金","套房及租金"]],
    ["Suites & Rates",["套房及租金","套房及租金"]],
    ["Features & Provision",["套房設備","房内设施"]],
    ["Amenities & Services",["住客服務","住客服务"]],
    ["Locations",["位置及交通","位置与交通"]],
    ["Leasing Enquires",["租務查詢","租赁咨询"]],
    ["Leasing",["租務","租赁"]],
    ["Enquires",["查詢","咨询"]],
    ["Bespoke Living",["品味細意生活","品味细意生活"]],
    ["Serviced Apartment in the heart of Wan Chai",["港島灣仔區\n標誌性服務式住宅","港岛湾仔区\n标志性服务式住宅"]],
    ["7 Hing Wan Street takes its character from the streets of Wan Chai. Our fully furnished suites offer the comfort and privacy of home, with the life of the neighbourhood just outside.",["慶雲街7號的套房備有傢俬及家電，讓人住得舒適自在。\n走出門外，便是灣仔熱鬧的街巷。","庆云街7号的套房配备家具和家电，住起来舒适自在。\n走出门外，便是湾仔热闹的街巷。"]],
    ["By exercising best practices in conservation and adaptive reuse, the building is refurbished into 16 spacious and fully fitted apartments with modern provisions and housekeeping services. Flexible term from 1 month is available.",["寓所設有16間服務式套房，由小巧的迷你套房，以至連私人露台的房型，各有特色。\n所有套房均備有傢俬及家電，並提供定期清潔服務。\n租期由一個月起。","公寓共有16套客房，可选择小巧的迷你套房，也可选择带私人露台的房型。\n所有套房均配备家具和家电，并提供定期清洁服务，一个月起租。"]],
    ["Enjoy thoughtful, complimentary touches for an effortless stay.",["備好一室所需，讓你安心入住。","日常所需一应俱全，让你安心入住。"]],
    ["Standard Suite",["標準套房","标准套房"]],
    ["Mini Suite",["迷你套房","迷你套房"]],
    ["Terrace Suite",["露台套房","露台套房"]],
    ["— of —",["／","／"]],
    ["Approx.",["約","约"]],
    ["square feet",["平方呎","平方英尺"]],
    ["Plus approx.",["另設約","另有约"]],
    ["square feet of terrace",["平方呎露台","平方英尺露台"]],
    ["Thoughtfully designed with clean lines and warm textures, our Standard Suite is a quiet sanctuary above the bustling street. An efficient, light-filled layout pairs restful comfort with functional living, making it an effortless home base in the city.",["標準套房採光充足，睡床與梳化各佔一角。柔和的色調配上簡潔的傢俬，逛過熱鬧的街巷，回來便可安靜歇息。","标准套房采光充足，卧床和沙发各占一角。柔和的色调搭配简洁的家具，逛过热闹的街区，回到房间便可安静休息。"]],
    ["A compact, smartly planned retreat with everything you need for city living. Equipped with fridge and microwave oven, the Mini Suite offers comfort and convenience at the heart of Wan Chai.",["迷你套房小巧實用，適合喜歡簡單生活的住客。房內設有雪櫃及微波爐，方便存放食材，或為自己準備一頓輕食。","迷你套房布局紧凑，适合喜欢简单生活的住客。房内配有冰箱和微波炉，方便储存食材、准备简餐。"]],
    ["Our Terrace Suite extends your living space outdoors, with a private terrace furnished with dining table and sunbed – a rare open-air escape above the city.",["套房連接私人露台，擺放了餐桌和躺椅。天氣晴好時，可以在戶外吃早餐，餐後倚在躺椅上，享受片刻寧靜。","套房连着一处私人露台，设有餐桌和躺椅。天气晴好时，可以在露台上吃早餐，饭后躺下来晒晒太阳。"]],
    ["Inclusive of",["租金包括","租金包括"]],
    ["Electricity and water supply / Government rates / Management fee",["水電費、差餉及管理費","水电费、差饷及管理费"]],
    ["View Floor Plan",["查看平面圖","查看平面图"]],
    ["Download PDF",["下載 PDF","下载 PDF"]],
    ["Close floor plan",["關閉平面圖","关闭平面图"]],
    ["The above rates are quoted per calendar month basis and are subject to changes without prior notice.",["租金按曆月計算。如有調整，恕不另行通知。","租金按自然月计算。如有调整，恕不另行通知。"]],
    ["From bespoke comforts to everyday essentials, every detail is curated to deliver the refined standards of hotel hospitality alongside the warmth and independence of home.",["套房備有日常所需設備，讓你住得自在。","套房备有日常所需设备，让你住得自在。"]],
    ["Electronic card access",["房卡門禁系統","房卡门禁系统"]],
    ["Queen Size Bed",["加大雙人床（Queen Size）","大号双人床（Queen Size）"]],
    ["Electronic safe",["電子保險箱","电子保险箱"]],
    ["Entertainment system",["影音組合","影音组合"]],
    ["Frette bed linens",["Frette 寢具","Frette 床上用品"]],
    ["Fully-equipped kitchenette (except Mini Suites*)",["小廚房連全套煮食設備（迷你套房除外*）","配备全套厨具的小厨房（迷你套房除外*）"]],
    ["In-suite washing & drying machine (except Mini suites)",["套房內設洗衣乾衣機（迷你套房除外）","房内配有洗烘一体机（迷你套房除外）"]],
    ["Nespresso coffee machine",["Nespresso 咖啡機","Nespresso 咖啡机"]],
    ["Rainforest shower",["雨淋花灑","雨淋花洒"]],
    ["Complimentary Wi-Fi access",["免費 Wi-Fi","免费 Wi-Fi"]],
    ["Terrace Suite (in addition to the above)",["露台套房另備","露台套房另配"]],
    ["Outdoor dining table and sunbed",["戶外餐桌及躺椅","户外餐桌和躺椅"]],
    ["Enjoy effortless living with regular housekeeping, fresh linen changes, and attentive residential care.",["我們會定期打掃套房，換上潔淨的床單和毛巾。各類套房的清潔安排如下。","我们会定期打扫房间，更换干净的床单和毛巾。不同房型的清洁安排如下。"]],
    ["Suite equipment",["套房設備","套房设备"]],
    ["Refrigerator and microwave oven",["雪櫃及微波爐","冰箱和微波炉"]],
    ["In-suite 2-in-1 washer/dryer",["套房內設洗衣乾衣機","房内配有洗烘一体机"]],
    ["Fully equipped kitchenette",["小廚房連全套煮食設備","配备全套厨具的小厨房"]],
    ["Electronic door lock",["電子鎖","电子锁"]],
    ["Daily",["每日","每日"]],
    ["Daily housekeeping service",["每日打掃","每日清洁"]],
    ["for Standard Suites and Terrace Suites",["標準套房及露台套房","标准套房和露台套房"]],
    ["(excluding Sundays & Public Holidays)",["（星期日及公眾假期除外）","（星期日及公众假期除外）"]],
    ["Twice a week housekeeping service",["每星期打掃兩次","每周清洁两次"]],
    ["for Mini Suites",["迷你套房","迷你套房"]],
    ["Linen change once a week",["床單每星期更換一次","床单每周更换一次"]],
    ["Towel change twice weekly",["毛巾每星期更換兩次","毛巾每周更换两次"]],
    ["Laundry & dry-cleaning services",["洗衣及乾洗服務","洗衣及干洗服务"]],
    ["(at additional fees)",["（另行收費）","（另行收费）"]],
    ["7 Hing Wan Street, Wan Chai, Hong Kong",["香港灣仔慶雲街7號","香港湾仔庆云街7号"]],
    ["Leasing Hotline:",["租務熱線：","租赁热线："]],
    ["Email:",["電郵：","电子邮箱："]],
    ["Name",["姓名","姓名"]],
    ["Email",["電郵","电子邮箱"]],
    ["Message",["查詢內容","咨询内容"]],
    ["Send",["送出查詢","提交咨询"]],
    ["7 Hing Wan Street. All Rights Reserved.",["慶雲街7號。版權所有。","庆云街7号。版权所有。"]],
    ["Vervain Resources",["豐資源","丰资源"]],
    ["發展項目",["發展項目","发展项目"]],
    ["Please complete all fields with a valid email.",["請填妥姓名、電郵及查詢內容，並確認電郵地址正確。","请填写姓名、邮箱和咨询内容，并确认邮箱地址正确。"]],
    ["Thank you – your email app should now open to send the enquiry.",["請在電郵程式內確認內容，再寄出查詢。","请在邮件应用中确认内容，然后发送咨询邮件。"]],
    ["Leasing enquiry",["租務查詢","租赁咨询"]],
    ["7 Hing Wan Street",["慶雲街7號","庆云街7号"]],
    ["Main",["主導覽","主导航"]],
    ["7 Hing Wan Street – back to top",["慶雲街7號，返回頁首","庆云街7号，返回页首"]],
    ["Open menu",["開啟選單","打开菜单"]],
    ["Close menu",["關閉選單","关闭菜单"]],
    ["7 Hing Wan Street facade",["慶雲街7號外觀","庆云街7号外观"]],
    ["Facade of 7 Hing Wan Street, a refurbished Chinese tenement building in Wan Chai",["慶雲街7號翻新後的唐樓外牆","庆云街7号翻新后的唐楼外立面"]],
    ["Suite interior with bed, sofa and coffee table",["套房內的睡床、梳化及茶几","套房内的床、沙发及茶几"]],
    ["Suite types",["套房類型","套房类型"]],
    ["Standard Suite dining table",["標準套房餐桌","标准套房餐桌"]],
    ["Standard Suite bedroom and lounge",["標準套房睡房及休息區","标准套房卧室及休息区"]],
    ["Standard Suite coffee station",["標準套房咖啡角","标准套房咖啡角"]],
    ["Standard Suite bathroom",["標準套房浴室","标准套房浴室"]],
    ["Standard Suite rainforest shower",["標準套房雨淋式花灑","标准套房雨淋式淋浴"]],
    ["Previous photo",["上一張相片","上一张照片"]],
    ["Next photo",["下一張相片","下一张照片"]],
    ["Mini Suite bedroom",["迷你套房睡房","迷你套房卧室"]],
    ["Mini Suite wall clock",["迷你套房掛牆時鐘","迷你套房挂钟"]],
    ["Mini Suite bathroom",["迷你套房浴室","迷你套房浴室"]],
    ["Terrace Suite bathroom",["露台套房浴室","露台套房浴室"]],
    ["Terrace Suite bathroom vanity",["露台套房浴室洗手枱","露台套房浴室洗手台"]],
    ["Terrace Suite living area and kitchenette",["露台套房起居區及小廚房","露台套房起居区及小厨房"]],
    ["Terrace Suite bathroom vanity",["露台套房浴室梳洗台","露台套房浴室洗漱台"]],
    ["Terrace Suite outdoor terrace",["露台套房戶外露台","露台套房户外露台"]],
    ["Standard Suite dining area and kitchenette", ["標準套房用餐區及小廚房", "标准套房用餐区及小厨房"]],
    ["Mini Suite refrigerator and microwave oven", ["迷你套房雪櫃及微波爐", "迷你套房冰箱和微波炉"]],
    ["Stainless steel kitchenette",["不鏽鋼小廚房","不锈钢小厨房"]],
    ["Living room with kitchenette and in-suite washing machine",["設有小廚房及洗衣機的客廳","设有小厨房及洗衣机的客厅"]],
    ["Bathroom vanity with toiletries",["浴室洗手枱及洗漱用品","浴室洗手台及洗漱用品"]],
    ["Bathroom",["浴室","浴室"]],
    ["Wall clock detail",["掛牆時鐘細節","挂钟细节"]],
    ["Open 7 Hing Wan Street in Google Maps",["在 Google 地圖開啟慶雲街7號","在 Google 地图打开庆云街7号"]],
    ["From Wan Chai MTR Exit A3, follow Tai Yuen Street and cross Queen’s Road East. Turn left, then right into Stone Nullah Lane. Pass King Sing Street and the Blue House, then turn left into Hing Wan Street. No. 7 is on the right, about a 6-minute walk from the station. Pacific Place is 15 minutes away on foot. By transport, allow 5 minutes to Admiralty or 10 minutes to Central or Causeway Bay.",["由灣仔站 A3 出口沿太原街直行，過皇后大道東後左轉，再右轉入石水渠街。經過景星街及藍屋後左轉入慶雲街，7 號在右邊。由車站步行約 6 分鐘。由慶雲街 7 號步行至太古廣場約 15 分鐘，乘車至金鐘約 5 分鐘，至中環或銅鑼灣約 10 分鐘。","从湾仔站 A3 出口沿太原街直行，过皇后大道东后左转，再右转入石水渠街。经过景星街及蓝屋后左转进入庆云街，7 号在右边。从车站步行约 6 分钟。从庆云街 7 号步行至太古广场约 15 分钟，乘车至金钟约 5 分钟，至中环或铜锣湾约 10 分钟。"]],
    ["Features photo gallery",["套房設備相片","房内设施照片"]]
  ]);

  translations.set('Photo viewer', ['相片檢視器', '照片查看器']);
  translations.set('Close photo viewer', ['關閉相片檢視器', '关闭照片查看器']);
  translations.set('Enlarge photo', ['放大相片', '放大照片']);
  document.querySelector('[data-year]').textContent = new Date().getFullYear();
  var language = 'en';
  var languageCodes = { en: 'EN', 'zh-Hant': '繁', 'zh-Hans': '简' };
  function translate(english) {
    var entry = translations.get(english);
    return entry && language !== 'en' ? entry[language === 'zh-Hant' ? 0 : 1] : english;
  }
  window.hwsTranslate = translate;
  var copyBindings = [];
  function bindCopy(value, apply) {
    var key = value.trim().replace(/\s+/g, ' ');
    if (!translations.has(key)) return;
    var prefix = value.match(/^\s*/)[0];
    var suffix = value.match(/\s*$/)[0];
    copyBindings.push(function () {
      apply(language === 'en' ? value : prefix + translate(key) + suffix);
    });
  }
  var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    if (!node.parentElement.closest('script, style, svg, .language-switch, .reserve__text, .intro__title')) {
      bindCopy(node.nodeValue, function (value) { node.nodeValue = value; });
    }
  }
  var introTitle = document.querySelector('.intro__title');
  var englishIntroTitle = Array.from(introTitle.childNodes);
  bindCopy(introTitle.textContent, function (value) {
    if (language === 'en') introTitle.replaceChildren(...englishIntroTitle);
    else introTitle.textContent = value;
  });
  bindCopy(document.title, function (value) { document.title = value; });
  document.querySelectorAll('[alt], [aria-label], [title], meta[name="description"]').forEach(function (element) {
    if (element.closest('.language-switch') || element.matches('.nav-toggle')) return;
    ['alt', 'aria-label', 'title', 'content'].forEach(function (attribute) {
      if (element.hasAttribute(attribute)) {
        bindCopy(element.getAttribute(attribute), function (value) { element.setAttribute(attribute, value); });
      }
    });
  });

  var languageSwitches = Array.from(document.querySelectorAll('.language-switch'));
  var locationMap = document.querySelector('.locations__map img');
  var locationMapVersion = new URL(locationMap.src).search;
  copyBindings.push(function () { locationMap.src = 'assets/img/wan-chai-' + language + '.svg' + locationMapVersion; });
  var mapViewport = locationMap.closest('.locations__map-viewport');
  function frameWalkingRoute() {
    var width = mapViewport.clientWidth;
    var artWidth = mapViewport.scrollWidth;
    if (!width || artWidth <= width) return;
    // Centre the opening view between Hopewell Centre (x=461) and the legend (x=1259).
    mapViewport.scrollLeft = artWidth * (860 / 1600) - width / 2;
  }
  new ResizeObserver(frameWalkingRoute).observe(mapViewport);
  function setDropdown(control, open) {
    control.querySelector('.language-switch__toggle').setAttribute('aria-expanded', String(open));
    control.querySelector('.language-switch__options').inert = !open;
    control.classList.toggle('is-open', open);
  }
  function setLanguage(next) {
    if (!Object.hasOwn(languageCodes, next)) return;
    language = next;
    document.documentElement.lang = next;
    copyBindings.forEach(function (apply) { apply(); });
    languageSwitches.forEach(function (control) {
      control.querySelector('.language-switch__toggle').setAttribute('aria-label', translate('Language') + ' (' + languageCodes[next] + ')');
      control.querySelector('.language-switch__code').textContent = languageCodes[next];
      control.querySelectorAll('[data-language]').forEach(function (option) {
        option.setAttribute('aria-pressed', String(option.dataset.language === next));
      });
    });
    try { localStorage.setItem('hws-language', next); } catch (error) {}
    document.dispatchEvent(new Event('hws:language'));
  }
  var languageFade = null;
  async function changeLanguage(next) {
    if (next === language || languageFade) return;
    function apply() {
      var url = new URL(window.location.href);
      url.searchParams.set('lang', next);
      history.replaceState(history.state, '', url);
      setLanguage(next);
    }
    if (next === 'en' || reducedMotion.matches || !Element.prototype.animate) {
      apply();
      return;
    }

    var veil = document.createElement('div');
    veil.className = 'language-fade';
    veil.setAttribute('aria-hidden', 'true');
    languageFade = veil;
    document.body.append(veil);
    try {
      await veil.animate([{ opacity: 0 }, { opacity: 1 }], {
        duration: 135, easing: 'ease-in', fill: 'forwards'
      }).finished;
      apply();
      await veil.animate([{ opacity: 1 }, { opacity: 0 }], {
        duration: 420, easing: 'ease-out', fill: 'forwards'
      }).finished;
    } finally {
      veil.remove();
      languageFade = null;
    }
  }

  languageSwitches.forEach(function (control) {
    var button = control.querySelector('.language-switch__toggle');
    function dismiss() {
      button.focus({ preventScroll: true });
      setDropdown(control, false);
    }
    button.addEventListener('click', function () {
      setDropdown(control, !control.classList.contains('is-open'));
    });
    control.querySelector('.language-switch__options').addEventListener('click', function (event) {
      var option = event.target.closest('[data-language]');
      if (!option) return;
      dismiss();
      changeLanguage(option.dataset.language);
    });
    control.addEventListener('keydown', function (event) {
      if (event.key !== 'Escape' || !control.classList.contains('is-open')) return;
      event.preventDefault();
      event.stopPropagation();
      dismiss();
    });
    control.addEventListener('focusout', function (event) {
      if (!control.contains(event.relatedTarget)) setDropdown(control, false);
    });
  });
  document.addEventListener('pointerdown', function (event) {
    languageSwitches.forEach(function (control) {
      if (!control.contains(event.target)) setDropdown(control, false);
    });
  });


  /* ---------- Compact header ---------- */
  var header = document.querySelector('.site-header');
  var headerHover = false;
  var sectionLinks = document.querySelectorAll('.nav__link, .mobile-menu a[href^="#"]');
  var navSections = Array.from(document.querySelectorAll('main > section[id]'));
  var currentSection;
  function updateCurrentSection() {
    var guide = header.getBoundingClientRect().bottom + 24;
    var section = navSections.find(function (el) {
      var bounds = el.getBoundingClientRect();
      return bounds.top <= guide && bounds.bottom > guide;
    });
    var id = section && (section.id === 'neighbourhood' ? 'locations' : section.id);
    if (id === currentSection) return;
    currentSection = id;
    sectionLinks.forEach(function (link) {
      if (link.hash === '#' + id) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }
  window.addEventListener('resize', updateCurrentSection);
  window.addEventListener('pageshow', updateCurrentSection);
  function onScroll() {
    updateCurrentSection();
    header.classList.toggle('is-scrolled', window.scrollY > 10);
    header.classList.toggle('is-compact', window.scrollY > 88 && !headerHover && !header.matches(':focus-within') && toggle.getAttribute('aria-expanded') !== 'true');
  }
  header.addEventListener('pointerenter', function (e) { if (e.pointerType !== 'touch') { headerHover = true; onScroll(); } });
  header.addEventListener('pointerleave', function () { headerHover = false; onScroll(); });
  header.addEventListener('focusin', onScroll);
  header.addEventListener('focusout', function () { requestAnimationFrame(onScroll); });
  window.addEventListener('scroll', onScroll, { passive: true });


  /* ---------- Mobile menu ---------- */
  var toggle = document.querySelector('.nav-toggle');
  var menu = document.getElementById('mobile-menu');
  var lightbox = document.querySelector('.photo-lightbox');
  var planLightbox = document.querySelector('.plan-lightbox');
  var page = document.documentElement;
  var lenis = window.Lenis ? new Lenis({
    autoRaf: true,
    lerp: .085,
    syncTouch: false,
    anchors: { offset: -parseFloat(getComputedStyle(header).height) }
  }) : null;
  var scrollLocked;
  function syncScrollLock() {
    if (!lenis) return;
    var locked = page.classList.contains('locked') || page.classList.contains('is-intro') || !menu.hidden || lightbox.open || planLightbox.open;
    // Lenis updates its own classes while scrolling; only react to a change in the site's lock state.
    if (locked === scrollLocked) return;
    scrollLocked = locked;
    if (locked) lenis.stop();
    else lenis.start();
  }
  if (lenis) {
    new MutationObserver(syncScrollLock).observe(page, { attributes: true, attributeFilter: ['class'] });
    syncScrollLock();
  }
  onScroll();
  document.querySelectorAll('a[href="#top"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      if (lenis) lenis.scrollTo(0);
      else window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });
  function setMenu(open) {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', translate(open ? 'Close menu' : 'Open menu'));
    menu.hidden = !open;
    document.body.style.overflow = open ? 'hidden' : '';
    syncScrollLock();
    onScroll();
  }
  toggle.addEventListener('click', function () { setMenu(menu.hidden); });
  menu.addEventListener('click', function (e) { if (e.target.tagName === 'A') setMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !menu.hidden) setMenu(false); });
  window.matchMedia('(min-width: 901px)').addEventListener('change', function (m) { if (m.matches) setMenu(false); });

  /* ---------- Floating CTA: hide when enquiry form is on screen ---------- */
  var cta = document.querySelector('.cta-leasing');
  var enq = document.getElementById('enquiries');
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      cta.classList.toggle('is-hidden', entries[0].isIntersecting);
    }, { threshold: 0.15 }).observe(enq);
  }

  var reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  var galleryInterval = 4500;
  var galleryTravel = 1050;
  var galleryArrowTravel = 750;

  /* ---------- Horizontal galleries ---------- */
  function scroller(track, prev, next, onUpdate, autoplay) {
    var photos = Array.from(track.children);
    var targetIndex = null;
    var frameId = 0;
    var visible = false;
    var timer;
    var pointerDown = false;
    var featureTrack = track.classList.contains('features__track');
    var canScroll = false;

    var wrapAnimations = [];
    var outgoing;
    function scrollLimit() {
      // Measure the laid-out photos before the entrance animation translates them.
      var last = photos[photos.length - 1];
      var width = featureTrack ? last.offsetLeft + last.offsetWidth : track.scrollWidth;
      return Math.max(0, width - track.clientWidth);
    }
    function position(index) {
      if (!featureTrack) return index * track.clientWidth;
      var limit = scrollLimit();
      return index === photos.length - 1 ? limit : Math.min(photos[index].offsetLeft - photos[0].offsetLeft, limit);
    }
    function nearest(left) {
      return photos.reduce(function (best, photo, index) {
        return Math.abs(position(index) - left) < Math.abs(position(best) - left) ? index : best;
      }, 0);
    }
    function update() {
      var max = scrollLimit();
      var changed = canScroll !== (max > 2);
      canScroll = max > 2;
      prev.disabled = next.disabled = !canScroll;
      if (featureTrack) track.classList.toggle('is-static', !canScroll);
      if (changed) {
        if (!canScroll) cancelTravel();
        schedule();
      }
      if (onUpdate) onUpdate(max, canScroll);
    }
    function cancelTravel() {
      wrapAnimations.forEach(function (animation) { animation.cancel(); });
      wrapAnimations = [];
      if (outgoing) { outgoing.remove(); outgoing = null; }
      cancelAnimationFrame(frameId);
      frameId = 0;
      targetIndex = null;
      track.classList.remove('is-sliding');
    }
    function goTo(index, duration) {
      cancelTravel();
      if (reducedMotion.matches) {
        track.scrollLeft = position(index);
        update();
        return;
      }
      targetIndex = index;
      track.classList.add('is-sliding');
      var origin = track.scrollLeft;
      var start = performance.now();
      function advance(now) {
        var fraction = Math.min(1, (now - start) / duration);
        var eased = (1 - Math.cos(Math.PI * fraction)) / 2;
        track.scrollLeft = origin + (position(index) - origin) * eased;
        if (fraction < 1) frameId = requestAnimationFrame(advance);
        else { cancelTravel(); update(); }
      }
      frameId = requestAnimationFrame(advance);
    }
    function wrapTo(index, direction, duration) {
      cancelTravel();
      if (reducedMotion.matches) { goTo(index, duration); return; }
      // Keep the outgoing viewport visible while the real track slides in.
      outgoing = track.cloneNode(true);
      outgoing.removeAttribute('id');
      outgoing.inert = true;
      outgoing.setAttribute('aria-hidden', 'true');
      outgoing.classList.add('gallery-outgoing', 'is-sliding');
      track.after(outgoing);
      outgoing.scrollLeft = track.scrollLeft;
      track.scrollLeft = position(index);
      update();
      var timing = { duration: duration, easing: 'ease-in-out' };
      function slide(element, from, to) {
        return element.animate([{ transform: 'translateX(' + from + '%)' },
          { transform: 'translateX(' + to + '%)' }], timing);
      }
      wrapAnimations = [slide(outgoing, 0, -100 * direction), slide(track, 100 * direction, 0)];
      wrapAnimations[1].onfinish = cancelTravel;
    }
    function move(direction, duration = galleryTravel) {
      if (featureTrack) {
        var left = targetIndex === null ? track.scrollLeft : position(targetIndex);
        var nextIndex = direction > 0
          ? photos.findIndex(function (photo, index) { return position(index) > left + 2; })
          : photos.findLastIndex(function (photo, index) { return position(index) < left - 2; });
        if (nextIndex !== -1) goTo(nextIndex, duration);
        else wrapTo(direction > 0 ? 0 : photos.length - 1, direction, duration);
      } else {
        var current = targetIndex === null ? nearest(track.scrollLeft) : targetIndex;
        var index = (current + direction + photos.length) % photos.length;
        if (index !== current + direction) wrapTo(index, direction, duration);
        else goTo(index, duration);
      }
    }
    function schedule() {
      clearTimeout(timer);
      if (!canScroll || !autoplay || !visible || document.hidden || reducedMotion.matches || pointerDown || lightbox.open) return;
      timer = setTimeout(function () {
        if (!autoplay.querySelector(':focus-visible')) {
          move(1);
        }
        schedule();
      }, galleryInterval);
    }
    prev.addEventListener('click', function () { move(-1, galleryArrowTravel); schedule(); });
    next.addEventListener('click', function () { move(1, galleryArrowTravel); schedule(); });
    track.addEventListener('scroll', update, { passive: true });
    track.addEventListener('galleryhide', function () {
      cancelTravel();
      visible = false;
      schedule();
    });
    track.addEventListener('wheel', function (event) {
      if (event.deltaX || event.shiftKey) { cancelTravel(); schedule(); }
    }, { passive: true });
    track.addEventListener('pointerdown', function () { cancelTravel(); pointerDown = true; schedule(); });
    window.addEventListener('pointerup', release);
    window.addEventListener('pointercancel', release);
    function release() {
      if (!pointerDown) return;
      pointerDown = false;
      schedule();
    }
    track.addEventListener('gallerydragstart', function () { cancelTravel(); pointerDown = true; schedule(); });
    track.addEventListener('gallerydragend', release);
    if ('ResizeObserver' in window) {
      var sizes = new ResizeObserver(update);
      sizes.observe(track);
    } else window.addEventListener('resize', update);
    if (autoplay && 'IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        visible = entries[0].intersectionRatio >= 0.25;
        schedule();
      }, { threshold: 0.25 }).observe(track);
      document.addEventListener('visibilitychange', schedule);
      reducedMotion.addEventListener('change', schedule);
      lightbox.addEventListener('close', schedule);
    }
    enablePhotoDrag(track, featureTrack ? null : function (momentum) {
      goTo(nearest(track.scrollLeft + momentum), 360);
    });
    update();
    return update;
  }

  var galleryUpdaters = [];
  document.querySelectorAll('[data-gallery]').forEach(function (g) {
    var track = g.querySelector('.suite__track');
    var cur = g.querySelector('[data-current]');
    galleryUpdaters.push(scroller(track, g.querySelector('.arrow--prev'), g.querySelector('.arrow--next'), function () {
      cur.textContent = Math.round(track.scrollLeft / Math.max(1, track.clientWidth)) + 1;
    }, g));
  });

  var equipmentChoices = document.querySelectorAll('input[name="equipment-suite"]');
  var equipmentGalleries = document.querySelectorAll('[data-equipment-gallery]');
  function showEquipmentGallery() {
    var active = document.querySelector('input[name="equipment-suite"]:checked');
    equipmentGalleries.forEach(function (gallery) {
      var show = gallery.dataset.equipmentGallery === active.id;
      if (!gallery.hidden === show) return;
      var track = gallery.querySelector('.features__track');
      if (show) {
        gallery.hidden = false;
        track.scrollLeft = 0;
      } else {
        track.dispatchEvent(new Event('galleryhide'));
        gallery.hidden = true;
      }
    });
  }
  equipmentChoices.forEach(function (choice) {
    choice.addEventListener('change', showEquipmentGallery);
  });
  if (equipmentGalleries.length) showEquipmentGallery();

  /* Features carousel (progress bar) */
  document.querySelectorAll('[data-carousel]').forEach(function (c) {
    var track = c.querySelector('.features__track');
    var bar = c.querySelector('.progress__bar');
    var progress = c.querySelector('.progress');
    var dragging = false, grabOffset = 0;
    progress.tabIndex = 0;
    progress.setAttribute('role', 'scrollbar');
    copyBindings.push(function () { progress.setAttribute('aria-label', translate('Features photo gallery')); });
    progress.setAttribute('aria-orientation', 'horizontal');
    progress.setAttribute('aria-valuemin', '0');
    progress.setAttribute('aria-valuemax', '100');
    track.id = track.id || (c.id ? c.id + '-track' : 'features-photo-track');
    progress.setAttribute('aria-controls', track.id);
    function movePointer(e) {
      var rect = progress.getBoundingClientRect();
      var travel = Math.max(1, rect.width - bar.getBoundingClientRect().width);
      var position = Math.max(0, Math.min(1, (e.clientX - rect.left - grabOffset) / travel));
      track.scrollLeft = position * (track.scrollWidth - track.clientWidth);
    }
    progress.addEventListener('pointerdown', function (e) {
      if (!e.isPrimary || (e.pointerType === 'mouse' && e.button !== 0)) return;
      e.preventDefault();
      var thumb = bar.getBoundingClientRect();
      grabOffset = e.clientX >= thumb.left && e.clientX <= thumb.right ? e.clientX - thumb.left : thumb.width / 2;
      dragging = true;
      progress.classList.add('is-dragging');
      track.classList.add('is-dragging');
      progress.setPointerCapture(e.pointerId);
      track.dispatchEvent(new Event('gallerydragstart'));
      progress.focus({ preventScroll: true });
      movePointer(e);
    });
    progress.addEventListener('pointermove', function (e) { if (dragging) movePointer(e); });
    function endDrag() {
      if (!dragging) return;
      dragging = false;
      progress.classList.remove('is-dragging');
      track.classList.remove('is-dragging');
      track.dispatchEvent(new Event('gallerydragend'));
    }
    progress.addEventListener('pointerup', endDrag);
    progress.addEventListener('pointercancel', endDrag);
    progress.addEventListener('lostpointercapture', endDrag);
    progress.addEventListener('keydown', function (e) {
      var max = track.scrollWidth - track.clientWidth;
      var target;
      if (e.key === 'Home') target = 0;
      else if (e.key === 'End') target = max;
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') target = track.scrollLeft + (e.key === 'ArrowRight' ? 1 : -1) * track.clientWidth * .25;
      else return;
      e.preventDefault();
      track.dispatchEvent(new Event('gallerydragstart'));
      track.dispatchEvent(new Event('gallerydragend'));
      track.scrollTo({ left: target, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    });
    scroller(track, c.querySelector('.arrow--prev'), c.querySelector('.arrow--next'), function (max, canScroll) {
      progress.hidden = !canScroll;
      if (!canScroll) return;
      var ratio = track.clientWidth / (track.clientWidth + max);
      var w = Math.max(ratio * 100, 12);
      var pos = max > 0 ? track.scrollLeft / max : 0;
      progress.setAttribute('aria-valuenow', String(Math.round(pos * 100)));
      bar.style.width = w + '%';
      bar.style.left = (pos * (100 - w)) + '%';
    }, c);
  });

  /* Mouse and pen dragging. Touch keeps the browser's native swipe. */
  function enablePhotoDrag(track, settle) {
    var pointerId = null;
    var startX, startScroll;
    var lastX, lastMove, velocity;
    var glideFrame = 0;
    var dragged = false;
    function stopGlide() {
      cancelAnimationFrame(glideFrame);
      glideFrame = 0;
    }
    track.closest('[data-carousel], [data-gallery]').addEventListener('pointerdown', stopGlide, true);
    track.addEventListener('wheel', stopGlide, { passive: true });
    track.addEventListener('galleryhide', stopGlide);
    track.addEventListener('pointerdown', function (e) {
      if (!e.isPrimary || e.button !== 0) return;
      dragged = false;
      if (e.pointerType === 'touch' || track.classList.contains('is-static')) return;
      pointerId = e.pointerId;
      startX = lastX = e.clientX;
      startScroll = track.scrollLeft;
      lastMove = e.timeStamp;
      velocity = 0;
    });
    window.addEventListener('pointermove', function (e) {
      if (e.pointerId !== pointerId) return;
      var delta = e.clientX - startX;
      var elapsed = Math.max(16, e.timeStamp - lastMove);
      velocity = velocity * .35 + ((lastX - e.clientX) / elapsed) * .65;
      lastX = e.clientX;
      lastMove = e.timeStamp;
      if (!dragged) {
        if (Math.abs(delta) < 6) return;
        dragged = true;
        track.setPointerCapture(pointerId);
        track.classList.add('is-dragging');
      }
      track.scrollLeft = startScroll - delta;
    });
    function finishDrag(e) {
      if (e.pointerId !== pointerId) return;
      pointerId = null;
      var flick = dragged && e.type === 'pointerup' && !reducedMotion.matches && e.timeStamp - lastMove <= 85;
      var distance = flick ? Math.max(-180, Math.min(180, velocity * 150)) : 0;
      if (dragged && settle) settle(distance);
      track.classList.remove('is-dragging');
      if (settle || !distance) return;
      var origin = track.scrollLeft;
      var target = Math.max(0, Math.min(track.scrollWidth - track.clientWidth, origin + distance));
      if (Math.abs(target - origin) < 4) return;
      var start = performance.now();
      function glide(now) {
        var progress = Math.min(1, (now - start) / 320);
        track.scrollLeft = origin + (target - origin) * (1 - Math.pow(1 - progress, 3));
        glideFrame = progress < 1 ? requestAnimationFrame(glide) : 0;
      }
      glideFrame = requestAnimationFrame(glide);
    }
    window.addEventListener('pointerup', finishDrag);
    window.addEventListener('pointercancel', finishDrag);
    track.addEventListener('lostpointercapture', finishDrag);
    track.addEventListener('click', function (e) {
      if (dragged && e.detail > 0) {
        e.preventDefault();
        e.stopPropagation();
      }
      dragged = false;
    }, true);
  }

  var enlargedPhoto = lightbox.querySelector('img');
  var openPhotos = [];
  var photoIndex = 0;
  function showPhoto(index) {
    photoIndex = (index + openPhotos.length) % openPhotos.length;
    var photo = openPhotos[photoIndex];
    enlargedPhoto.alt = photo.alt;
    enlargedPhoto.src = photo.currentSrc || photo.src;
  }
  document.querySelectorAll('.features__track, .suite__track').forEach(function (track) {
    var photos = Array.from(track.querySelectorAll('img'));
    photos.forEach(function (photo, index) {
      var description = photo.alt;
      photo.draggable = false;
      photo.tabIndex = 0;
      photo.setAttribute('role', 'button');
      photo.setAttribute('aria-haspopup', 'dialog');
      copyBindings.push(function () {
        photo.setAttribute('aria-label', translate('Enlarge photo') + ' · ' + translate(description));
      });
      function openPhoto() {
        openPhotos = photos;
        showPhoto(index);
        lightbox.showModal();
        syncScrollLock();
      }
      photo.addEventListener('click', openPhoto);
      photo.addEventListener('keydown', function (e) {
        if (e.key !== 'Enter' && e.key !== ' ') return;
        e.preventDefault();
        openPhoto();
      });
    });
  });
  lightbox.querySelector('.photo-lightbox__close').addEventListener('click', function () { lightbox.close(); });
  lightbox.querySelector('.arrow--prev').addEventListener('click', function () { showPhoto(photoIndex - 1); });
  lightbox.querySelector('.arrow--next').addEventListener('click', function () { showPhoto(photoIndex + 1); });
  lightbox.addEventListener('click', function (e) { if (e.target === lightbox) lightbox.close(); });
  lightbox.addEventListener('keydown', function (e) {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    showPhoto(photoIndex + (e.key === 'ArrowRight' ? 1 : -1));
  });
  lightbox.addEventListener('close', syncScrollLock);

  var planTitle = planLightbox.querySelector('h2');
  var planDownload = planLightbox.querySelector('.plan-lightbox__download');
  var planPages = planLightbox.querySelector('.plan-lightbox__pages');
  document.querySelectorAll('.suite__plan').forEach(function (link) {
    link.addEventListener('click', function (e) {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      planTitle.textContent = link.closest('.suite__info').querySelector('.suite__name').textContent;
      planDownload.href = link.href;
      var total = Number(link.dataset.planPages);
      var previews = [];
      for (var i = 1; i <= total; i++) {
        var image = new Image();
        image.alt = planTitle.textContent + (total > 1 ? ' (' + i + '/' + total + ')' : '');
        image.src = link.dataset.planPreview || link.href.replace(/\.pdf$/, '-' + i + '.webp');
        if (link.dataset.planPreview) image.className = 'plan-lightbox__preview--fit';
        previews.push(image);
      }
      planPages.replaceChildren(...previews);
      planPages.scrollLeft = 0;
      planLightbox.showModal();
      planPages.scrollTop = 0;
      syncScrollLock();
    });
  });
  planLightbox.querySelector('.photo-lightbox__close').addEventListener('click', function () { planLightbox.close(); });
  planLightbox.addEventListener('click', function (e) { if (e.target === planLightbox) planLightbox.close(); });
  planLightbox.addEventListener('close', syncScrollLock);

  /* ---------- Suite tabs ---------- */
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.tabs__btn'));
  function selectTab(tab, focus) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.classList.toggle('is-active', on);
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      var panel = document.getElementById(t.getAttribute('aria-controls'));
      if (on && panel.hidden) {
        panel.classList.remove('is-switching'); void panel.offsetWidth; panel.classList.add('is-switching');
      }
      panel.hidden = !on;
    });
    if (focus) tab.focus();
    galleryUpdaters.forEach(function (u) { u(); });
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { selectTab(t); });
    t.addEventListener('keydown', function (e) {
      var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (d) { e.preventDefault(); selectTab(tabs[(i + d + tabs.length) % tabs.length], true); }
    });
  });

  /* ---------- Reserve slideshow and caption ---------- */
  var reserve = document.querySelector('.reserve__media');
  if (reserve && 'IntersectionObserver' in window) {
    var slides = Array.from(reserve.querySelectorAll('img'));
    var caption = reserve.querySelector('figcaption');
    var captionText = caption.textContent.trim();
    function renderCaption() {
      var text = translate(captionText);
      var readable = document.createElement('span');
      readable.className = 'reserve__accessible';
      readable.textContent = text;
      var animated = document.createElement('span');
      animated.setAttribute('aria-hidden', 'true');
      var letterIndex = 0;
      function appendLetters(word, parent) {
        Array.from(word).forEach(function (character) {
          var letter = document.createElement('span');
          letter.className = 'reserve__letter';
          letter.style.setProperty('--letter', letterIndex++);
          letter.textContent = character;
          parent.append(letter);
        });
      }
      if (language === 'en') {
        text.split(/\s+/).forEach(function (word, index) {
          if (index) animated.append(' ');
          var group = document.createElement('span');
          group.className = 'reserve__word';
          appendLetters(word, group);
          animated.append(group);
        });
      } else {
        appendLetters(text, animated);
      }
      caption.replaceChildren(readable, animated);
    }
    copyBindings.push(renderCaption);

    var active = 0;
    var inView = false;
    var preparing = false;
    var ready = false;
    function syncReservePlayback() {
      var play = ready && inView && !document.hidden && !reducedMotion.matches;
      reserve.classList.toggle('is-playing', play);
      if (ready) reserve.classList.add('has-started');
    }
    reserve.addEventListener('animationend', function (event) {
      var outgoing = event.target;
      if (event.animationName === 'reserve-fade-out') {
        outgoing.classList.remove('is-leaving');
        return;
      }
      if (event.animationName !== 'reserve-hold' || outgoing !== slides[active]) return;
      var following = (active + 1) % slides.length;
      slides[following].classList.add('is-current');
      // Keep the outgoing zoom animation running above the incoming image.
      outgoing.classList.replace('is-current', 'is-leaving');
      active = following;
    });
    new IntersectionObserver(function (entries) {
      var entry = entries[0];
      inView = entry.isIntersecting;
      if (!preparing && entry.intersectionRatio >= .25) {
        preparing = true;
        slides.forEach(function (slide) { slide.loading = 'eager'; });
        Promise.all(slides.map(function (slide) {
          return slide.decode().then(function () { return slide; }, function () { return null; });
        })).then(function (decoded) {
          slides = decoded.filter(Boolean);
          if (slides.length < 2) return;
          var first = reserve.querySelector('.is-current');
          if (slides.indexOf(first) < 0) {
            first.classList.remove('is-current');
            slides[0].classList.add('is-current');
          }
          ready = true;
          syncReservePlayback();
        });
      }
      syncReservePlayback();
    }, { threshold: [0, .25] }).observe(reserve);
    document.addEventListener('visibilitychange', syncReservePlayback);
    reducedMotion.addEventListener('change', function () {
      if (reducedMotion.matches) {
        reserve.querySelectorAll('.is-leaving').forEach(function (slide) { slide.classList.remove('is-leaving'); });
      }
      syncReservePlayback();
    });
  }

  /* =========================================================
     Motion: scroll reveals, banner parallax, hero dim
     ========================================================= */
  var root = document.documentElement;
  if (root.classList.contains('anim')) {

    // [selector, reveal type, stagger ms, group-size for stagger reset]
    var plan = [
      ['.intro__content', ''],
      ['.suites__intro', ''],
      ['.reserve__media', 'fade'],
      ['.reserve__text', '', 0, 0, 500],
      ['.suites > .label', ''],
      ['.tabs', '', 0, 0, 150],
      ['#panel-standard .suite__gallery', 'img'],
      ['#panel-standard .suite__info > *', '', 90, 0, 250],
      ['#panel-standard .suite__count', '', 0, 0, 900],
      ['.features', 'line'],
      ['.features__title', ''],
      ['.features__lead', '', 0, 0, 100],
      ['.features .dash-list', 'fade', 0, 0, 145],
      ['.features__track img', 'right', 130],
      ['.progress', 'fade', 0, 0, 500],
      ['.amenities > .label', ''],
      ['.amenities__lead', '', 0, 0, 120],
      ['.amenities__grid li', '', 140, 3],
      ['.locations > .label', ''],
      ['.locations__address', '', 0, 0, 120],
      ['.enquiries > .label', ''],
      ['.enquiries__contact', '', 0, 0, 120],
      ['.form .field, .form .btn--send', '', 110],
      ['.site-footer > *', '', 100]
    ];
    var targets = [];
    plan.forEach(function (p) {
      var els = document.querySelectorAll(p[0]);
      Array.prototype.forEach.call(els, function (el, i) {
        if (p[1] === 'line') { targets.push(el); el.dataset.line = ''; return; }
        el.setAttribute('data-reveal', p[1] || '');
        var idx = p[3] ? i % p[3] : i;
        el.style.setProperty('--d', ((p[4] || 0) + idx * (p[2] || 0)) + 'ms');
        targets.push(el);
      });
    });

    function reveal(el) { el.classList.add('is-in'); io.unobserve(el); }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) reveal(e.target); });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.01 });

    // Safety sweep: anything on screen that hasn't animated in yet gets revealed
    // (covers the footer at page end, very tall screens, fast jumps, missed IO callbacks).
    var sweeping = false, observing = false;
    function sweep() {
      if (!observing) return;
      var vh = window.innerHeight;
      var atEnd = vh + window.scrollY >= document.documentElement.scrollHeight - 4;
      targets.forEach(function (el) {
        if (el.classList.contains('is-in')) return;
        var r = el.getBoundingClientRect();
        if (r.bottom > 0 && r.top < (atEnd ? vh : vh * 0.92)) reveal(el);
      });
    }
    function onSweep() { if (!sweeping) { sweeping = true; setTimeout(function () { sweeping = false; sweep(); }, 120); } }
    window.addEventListener('scroll', onSweep, { passive: true });
    window.addEventListener('resize', onSweep);

    /* ---------- Landing intro sequence ---------- */
    var short = root.classList.contains('intro-short');
    var T = short
      ? { logoIn: 0, logoOut: 0, image: 50, menu: 350, cta: 800, done: 1400 }
      : { logoIn: 150, logoOut: 1700, image: 2400, menu: 2900, cta: 3600, done: 4200 };
    function step(cls, at, fn) { setTimeout(function () { if (cls) root.classList.add(cls); if (fn) fn(); }, at); }
    function startIntro() {
      if (!short) step('st-logo-in', T.logoIn);
      if (!short) step('st-logo-out', T.logoOut);
      step('st-image', T.image, function () { root.classList.remove('is-intro'); });
      // content reveals start once the image is up, so the intro text animates in after it
      step('st-menu', T.menu, function () {
        observing = true;
        targets.forEach(function (el) { io.observe(el); });
        setTimeout(sweep, 400);
      });
      step('st-cta', T.cta);
      step(null, T.done, function () {
        var l = document.querySelector('.loader'); if (l) l.remove();
        try { sessionStorage.setItem('hws-intro', '1'); } catch (e) {}
      });
    }
    // wait for the hero photo + fonts (max 2.5s) so nothing pops in half-loaded
    var heroImg = document.querySelector('.hero img');
    var ready = [document.fonts ? document.fonts.ready : Promise.resolve()];
    if (heroImg && !heroImg.complete) ready.push(new Promise(function (r) { heroImg.addEventListener('load', r); heroImg.addEventListener('error', r); }));
    var started = false;
    function go() { if (!started) { started = true; startIntro(); } }
    function whenUnlocked(fn) {
      if (!root.classList.contains('locked')) return fn();
      document.addEventListener('hws:unlocked', fn, { once: true });
    }
    whenUnlocked(function () {
      Promise.all(ready).then(go);
      setTimeout(go, 2500);
    });

    // Hero dim, rAF-throttled (the Reserve banner pin is pure CSS)
    var hero = document.querySelector('.hero');
    var ticking = false;
    function frame() {
      ticking = false;
      var vh = window.innerHeight;
      if (hero) {
        var h = hero.offsetHeight || 1;
        var progress = Math.max(0, Math.min(window.scrollY / h, 1));
        hero.style.setProperty('--hero-shift', (progress * Math.min(h * .33, 240)) + 'px');
        hero.style.setProperty('--hero-dim', progress * .35);
      }
    }
    function onTick() { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }
    window.addEventListener('scroll', onTick, { passive: true });
    window.addEventListener('resize', onTick);
    frame();
  }

  /* ---------- Enquiry form (opens mail client; swap for a backend endpoint later) ---------- */
  var form = document.getElementById('enquiry-form');
  var status = form.querySelector('.form__status');
  var statusCopy = '';
  function showStatus(english) {
    statusCopy = english;
    status.textContent = translate(english);
  }
  document.addEventListener('hws:language', function () {
    toggle.setAttribute('aria-label', translate(menu.hidden ? 'Open menu' : 'Close menu'));
    showStatus(statusCopy);
  });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var ok = true;
    form.querySelectorAll('input, textarea').forEach(function (el) {
      var valid = el.value.trim() !== '' && el.checkValidity();
      el.closest('.field').classList.toggle('is-invalid', !valid);
      if (!valid) ok = false;
    });
    if (!ok) { showStatus('Please complete all fields with a valid email.'); return; }
    var d = new FormData(form);
    var body = translate('Name') + ': ' + d.get('name') + '\n' + translate('Email') + ': ' + d.get('email') + '\n\n' + d.get('message');
    window.location.href = 'mailto:enquiry@7hingwan.com?subject=' +
      encodeURIComponent(translate('Leasing enquiry') + ' – ' + d.get('name')) + '&body=' + encodeURIComponent(body);
    showStatus('Thank you – your email app should now open to send the enquiry.');
  });
  var initialLanguage = new URLSearchParams(window.location.search).get('lang');
  if (!Object.hasOwn(languageCodes, initialLanguage)) {
    try { initialLanguage = localStorage.getItem('hws-language'); } catch (error) {}
  }
  setLanguage(Object.hasOwn(languageCodes, initialLanguage) ? initialLanguage : 'en');
})();
