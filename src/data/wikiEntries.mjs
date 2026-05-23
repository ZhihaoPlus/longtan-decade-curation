const source = (sourceId, path, type, note, quote) => ({
  sourceId,
  path,
  type,
  note,
  ...(quote ? { quote } : {})
});

const relation = (targetId, type, evidence) => ({
  targetId,
  type,
  evidence
});

export const wikiEntries = [
  {
    id: "person-zengwei",
    type: "person",
    title: "曾伟",
    aliases: ["曾伟｜抽象诗集", "黑色诗稿", "黑白诗集", "随喜文化"],
    years: ["2019", "2020", "2023"],
    summary: "艺术家、诗人与随喜文化创始人，用诗、绘画和展览为龙潭留下个人创作的侧影。",
    body:
      "曾伟的线索横跨诗稿、绘画日记和展览现场。他把个人经验、黑白图像和抽象文字编织在一起，让龙潭的艺术社群不只停留在空间和活动，也保留了创作者持续思考、记录和自我观看的部分。",
    tags: ["艺术家", "诗稿", "绘画", "展览", "随喜文化"],
    images: [
      "/assets/archive/zengwei-1.jpg",
      "/assets/archive/zengwei-2.jpg",
      "/assets/archive/zengwei-3.jpg",
      "/assets/archive/zengwei-4.jpg"
    ],
    sources: [
      source("source-zengwei-black-poems", "资料/黑 色 诗 稿 II 曾 伟.html", "html", "黑色诗稿与作品介绍"),
      source("source-zengwei-abstract", "资料/曾伟｜抽象_诗集.html", "html", "抽象诗集文章"),
      source("source-1a0d79236d7afa4904", "资料/曾伟 _ 黑白诗集.html", "html", "黑白诗集页面"),
      source("source-zengwei-diary", "资料/很艰难的一年 _ 2020年曾伟的绘画日记.html", "html", "2020 年绘画日记"),
      source("source-zengwei-exhibition", "资料/山之眉目·曾伟丽江画展.html", "html", "丽江画展资料")
    ],
    relations: [
      relation("theme-art-community", "related_to", "诗稿、展览和绘画日记共同构成龙潭艺术社群的创作层。"),
      relation("event-one-hundred-portraits", "related_to", "随喜文化的肖像计划延续了人物记录与艺术表达的线索。")
    ]
  },
  {
    id: "person-wangqing",
    type: "person",
    title: "王青",
    aliases: ["其祥居主理人", "王老师"],
    years: ["2018", "2026"],
    summary: "其祥居艺术空间主理人，2018 年来到龙潭，把家庭生活、手作教育和古宅更新放在一起。",
    body:
      "王青让其祥居成为一处既能停留、也能动手参与的空间。木艺、陶艺、自然教育、披萨窑和家庭沙龙在这里交汇，观众可以从她身上看到新村民如何把个人生活方式转化成一个开放的古村现场。",
    tags: ["空间主理人", "其祥居", "木艺", "陶艺", "自然教育"],
    images: ["/assets/archive/bonfire.jpg", "/assets/archive/yanwo-space.jpg"],
    sources: [
      source(
        "source-qixiangju-docx",
        "资料/资料库/龙潭关键信息/空间介绍/空间完整资料/3龙潭其祥居艺术空间、主理人、经营项目介绍.docx",
        "docx",
        "其祥居空间、主理人与经营项目介绍"
      ),
      source("source-qixiangju-bonfire", "资料/微信图片_20260520其祥居-篝火晚会.jpg", "image", "其祥居篝火晚会图片"),
      source("source-dccdf38a70200f6955", "资料/微信图片_20260520其祥居-畅聊.jpg", "image", "其祥居畅聊场景")
    ],
    relations: [
      relation("space-qixiangju", "created", "其祥居的空间介绍把王青列为主理人。"),
      relation("event-bonfire-2026", "related_to", "其祥居公共活动延伸了她对空间气质的经营。"),
      relation("theme-space-renewal", "related_to", "其祥居是古宅更新为复合文创空间的代表。")
    ]
  },
  {
    id: "person-silin",
    type: "person",
    title: "思林",
    aliases: ["燕窝空间经营者", "农场主理人"],
    years: ["2019", "2021", "2023"],
    summary: "从乡村考察来到龙潭，后来和小燕一起定居，经营燕窝空间和农场。",
    body:
      "思林的故事把外来者的好奇、在地经营的压力和对乡村生活的重新学习连接起来。他关注人与人的支持，也关心乡村能不能成为一种持续实践的生活方式，因此是理解龙潭新村民群体的重要入口。",
    tags: ["新村民", "燕窝空间", "农场", "朋友局"],
    images: ["/assets/archive/yanwo-space.jpg", "/assets/archive/friends-2021.jpg"],
    sources: [
      source("source-silin-profile", "资料/资料库/思林：在龙潭里，重新学习当一位农民｜X++ 人物志.html", "html", "思林人物志"),
      source(
        "source-friends-8-docx",
        "资料/资料库/龙潭关键信息/龙潭活动/2龙潭朋友局/第8期龙潭朋友局活动记录文档.docx",
        "docx",
        "第 8 期朋友局活动记录"
      )
    ],
    relations: [
      relation("space-yanwo", "related_to", "燕窝空间是思林和小燕的主要生活与经营现场。"),
      relation("event-longtan-friends", "participated_in", "朋友局记录保留了他的个人介绍和社区思考。"),
      relation("theme-new-villagers", "related_to", "他的经历体现了新村民在龙潭扎根的过程。")
    ]
  },
  {
    id: "person-jiujiu",
    type: "person",
    title: "九九",
    aliases: ["艺思谷主理人", "山居主理人"],
    years: ["2018", "2025"],
    summary: "艺思谷山居主理人，把舞动、展览、音乐和山居生活带入龙潭的空间实践。",
    body:
      "九九的线索连接公益艺术团队、跨文化活动、自由舞动和山居经营。艺思谷不只是住宿空间，更像一处把身体、自然、艺术和日常生活放在同一个场域里的实验现场。",
    tags: ["艺思谷", "舞动", "山居", "艺术活动", "主理人"],
    images: ["/assets/archive/yisigu.jpg", "/assets/archive/longyin-square.jpg"],
    sources: [
      source(
        "source-0254fc0ad697f31bb2",
        "资料/资料库/龙潭关键信息/空间介绍/空间完整资料/5九九照片/艺思谷山居简介to造梦星球.docx",
        "docx",
        "艺思谷山居与主理人介绍"
      ),
      source("source-yisigu-image", "资料/资料库/龙潭关键信息/空间介绍/空间完整资料/5九九照片/2025艺思谷山居外观.jpg", "image", "艺思谷山居外观"),
      source("source-6f01d772560cdfc18e", "资料/资料库/龙潭关键信息/空间介绍/空间完整资料/5九九照片/2025艺思谷自由舞动 (1).jpg", "image", "艺思谷自由舞动")
    ],
    relations: [
      relation("space-yisigu", "created", "艺思谷介绍把九九与山居空间直接连接。"),
      relation("event-free-dance-2025", "related_to", "自由舞动活动延续了她对身体和空间的关注。"),
      relation("theme-art-community", "related_to", "她的实践属于龙潭艺术社群的生活化表达。")
    ]
  },
  {
    id: "person-xiaoyan",
    type: "person",
    title: "小燕",
    aliases: ["燕窝空间主理人", "溪涧餐厅关联人物"],
    years: ["2021", "2025"],
    summary: "燕窝空间的重要经营者，与思林共同构成龙潭新村民生活网络中的一组家庭叙事。",
    body:
      "小燕的名字常和燕窝空间、农场、小院访谈、刺绣体验一起出现。她让龙潭的日常不只是项目和活动，也包含厨房、院落、手作和人与人之间慢慢建立起来的信任。",
    tags: ["燕窝空间", "小院访谈", "在地生活", "手作体验"],
    images: ["/assets/archive/yanwo-interview.jpg", "/assets/archive/yanwo-embroidery.jpg"],
    sources: [
      source(
        "source-dream-planet-docx",
        "资料/资料库/龙潭关键信息/空间介绍/空间完整资料/造梦星球及空间和主人介绍-报订版.docx",
        "docx",
        "造梦星球空间和主人介绍"
      ),
      source("source-yanwo-space-image", "资料/资料库/龙潭关键信息/空间介绍/空间完整资料/2燕窝照片/燕窝空间.jpg", "image", "燕窝空间照片"),
      source("source-5e424c42c4256e90e0", "资料/资料库/龙潭关键信息/空间介绍/空间完整资料/2燕窝照片/溪涧餐厅.jpg", "image", "溪涧餐厅照片")
    ],
    relations: [
      relation("person-silin", "related_to", "两人的资料共同指向燕窝空间和农场生活。"),
      relation("space-yanwo", "related_to", "燕窝空间是小燕相关资料出现最集中的地点。"),
      relation("event-yanwo-embroidery-2025", "related_to", "刺绣体验记录了燕窝空间对外开放的一种方式。")
    ]
  },
  {
    id: "person-huangxudan",
    type: "person",
    title: "黄旭丹",
    aliases: ["镜中个展艺术家"],
    years: ["2020"],
    summary: "《镜中》个人艺术展的艺术家，构成龙潭展览档案中的一条女性创作线索。",
    body:
      "黄旭丹通过《镜中》展览进入龙潭的艺术档案。这个条目让观众看到龙潭并非只有空间改造和活动策划，也持续承载具体艺术家的作品、观看方式和个人表达。",
    tags: ["艺术家", "个人展", "镜中", "女性创作"],
    images: ["/assets/archive/yisigu.jpg"],
    sources: [
      source("source-294d4e569564adf9b0", "资料/镜中・黄旭丹个人艺术展.html", "html", "《镜中》个人艺术展页面"),
      source("source-b17941134c62f7b1b9", "资料/资料库/“内外之美——龙潭女性艺术家的生命态度”画展回顾及作品集.html", "html", "女性艺术家画展回顾")
    ],
    relations: [
      relation("event-women-artists-exhibition", "related_to", "女性艺术家展览共同构成龙潭的女性创作档案。"),
      relation("theme-art-community", "related_to", "个人展让龙潭艺术社群具有可观看的作品层。")
    ]
  },
  {
    id: "person-pingzi",
    type: "person",
    title: "瓶子",
    aliases: ["镜头的视角", "红与黑画展"],
    years: ["2021", "2024"],
    summary: "以镜头和绘画进入龙潭展览档案的创作者，她的作品把观看本身变成主题。",
    body:
      "瓶子的资料同时出现摄影视角和画展回顾。她的条目适合观众从一位创作者的观看方式进入龙潭，看见古村里的展览如何保存个人经验、颜色关系和图像判断。",
    tags: ["摄影", "画展", "红与黑", "观看"],
    images: ["/assets/archive/yisigu.jpg"],
    sources: [
      source("source-4b963a571c6a1882f5", "资料/资料库/后记_ 瓶子画展——红与黑.html", "html", "《红与黑》画展后记"),
      source("source-1a360ffba05a05edf4", "资料/资料库/瓶子 _ 镜头的视角.html", "html", "《镜头的视角》文章")
    ],
    relations: [
      relation("theme-art-community", "related_to", "瓶子的资料补充了龙潭艺术社群中的视觉创作。"),
      relation("event-women-artists-exhibition", "related_to", "女性艺术家的展览档案为她的创作提供了更大的背景。")
    ]
  },
  {
    id: "person-shenminghui",
    type: "person",
    title: "沈明辉",
    aliases: ["不停的画，不停的说"],
    years: ["2023"],
    summary: "以持续绘画和表达进入龙潭艺术档案的创作者。",
    body:
      "沈明辉的资料标题带有鲜明的行动感：不停地画，也不停地说。这个人物条目把龙潭的艺术现场拉回到创作者本身，让观众看到作品背后的性格、节奏和表达欲。",
    tags: ["艺术家", "绘画", "人物访谈", "表达"],
    images: ["/assets/archive/zengwei-2.jpg"],
    sources: [
      source("source-fe2ce3a60a93ee215c", "资料/资料库/沈明辉：不停的画，不停的说.html", "html", "沈明辉人物与创作文章")
    ],
    relations: [
      relation("theme-art-community", "related_to", "他的资料扩展了龙潭艺术社群中的创作者谱系。"),
      relation("event-reappearance-exhibition", "related_to", "龙潭展讯类资料共同呈现展览作为公共入口的作用。")
    ]
  },
  {
    id: "person-shaocuifang",
    type: "person",
    title: "邵翠芳",
    aliases: ["沙漠里开花"],
    years: ["2024"],
    summary: "《沙漠里开花》个展艺术家，为龙潭艺术档案带来坚韧而明亮的个人叙事。",
    body:
      "邵翠芳的个展标题本身就像一条策展线索：在不容易的环境里长出花。这个人物条目把龙潭的展览资料转化成一种可感知的生命态度，也和女性艺术家的整体叙事形成呼应。",
    tags: ["艺术家", "个展", "女性艺术", "生命态度"],
    images: ["/assets/archive/yisigu.jpg"],
    sources: [
      source("source-63652a23924e5bc7de", "资料/资料库/云观展 _ 沙漠里开花——邵翠芳个展.html", "html", "《沙漠里开花》个展页面"),
      source("source-b17941134c62f7b1b9", "资料/资料库/“内外之美——龙潭女性艺术家的生命态度”画展回顾及作品集.html", "html", "女性艺术家画展回顾")
    ],
    relations: [
      relation("event-women-artists-exhibition", "related_to", "女性艺术家展览为邵翠芳的个展提供了策展背景。"),
      relation("theme-art-community", "related_to", "个展资料补充了龙潭艺术社群的女性创作面向。")
    ]
  },
  {
    id: "space-qixiangju",
    type: "space",
    title: "其祥居",
    aliases: ["龙潭其祥居艺术空间"],
    years: ["2018", "2026"],
    summary: "集木艺、陶艺、披萨窑、音乐咖啡和客房于一体的复合艺术空间。",
    body:
      "其祥居坐落在溪尾千年古廊桥旁，由明式土木建筑转化而来。它既保留老宅的木构温度，也容纳住宿、团建、游学、手作体验和小型聚会，是龙潭把古宅生活转化为文创体验的代表空间。",
    tags: ["空间", "手作", "陶艺", "木艺", "古宅生活"],
    images: ["/assets/archive/bonfire.jpg"],
    sources: [
      source(
        "source-qixiangju-docx",
        "资料/资料库/龙潭关键信息/空间介绍/空间完整资料/3龙潭其祥居艺术空间、主理人、经营项目介绍.docx",
        "docx",
        "其祥居空间介绍和体验服务"
      )
    ],
    relations: [
      relation("person-wangqing", "related_to", "王青是其祥居主理人。"),
      relation("event-bonfire-2026", "hosts", "篝火晚会发生在其祥居相关场景。"),
      relation("theme-space-renewal", "related_to", "其祥居呈现老宅更新后的复合使用。")
    ]
  },
  {
    id: "space-yanwo",
    type: "space",
    title: "燕窝空间",
    aliases: ["燕窝", "溪涧餐厅"],
    years: ["2017", "2021", "2025"],
    summary: "连接新村民生活、朋友局、农场和深度体验的重要空间。",
    body:
      "燕窝空间把小院、餐厅、农场、访谈和手作体验放在一起。它不是单纯的消费地点，更像一处能让外来者慢下来、进入对话、理解龙潭日常关系的入口。",
    tags: ["空间", "新村民", "朋友局", "农场", "深度体验"],
    images: [
      "/assets/archive/yanwo-space.jpg",
      "/assets/archive/yanwo-interview.jpg",
      "/assets/archive/yanwo-embroidery.jpg"
    ],
    sources: [
      source(
        "source-dream-planet-docx",
        "资料/资料库/龙潭关键信息/空间介绍/空间完整资料/造梦星球及空间和主人介绍-报订版.docx",
        "docx",
        "燕窝空间与主人介绍"
      ),
      source(
        "source-friends-8-docx",
        "资料/资料库/龙潭关键信息/龙潭活动/2龙潭朋友局/第8期龙潭朋友局活动记录文档.docx",
        "docx",
        "朋友局与燕窝经营者资料"
      ),
      source("source-yanwo-space-image", "资料/资料库/龙潭关键信息/空间介绍/空间完整资料/2燕窝照片/燕窝空间.jpg", "image", "燕窝空间照片")
    ],
    relations: [
      relation("person-silin", "related_to", "思林与燕窝空间、农场经营紧密相关。"),
      relation("person-xiaoyan", "related_to", "小燕的生活与经营线索集中在燕窝空间。"),
      relation("event-longtan-friends", "hosts", "朋友局记录中出现燕窝空间相关人物与活动。"),
      relation("theme-new-villagers", "related_to", "燕窝是新村民生活实践的重要入口。")
    ]
  },
  {
    id: "space-yisigu",
    type: "space",
    title: "艺思谷山居",
    aliases: ["艺思谷", "九九山居"],
    years: ["2018", "2025"],
    summary: "山居、舞动、艺术展和音乐活动交织形成的复合空间。",
    body:
      "艺思谷把老房子的肌理、山景、自由舞动和艺术活动融合在一起。它呈现了龙潭空间更新的另一种气质：不以热闹为目标，而是让身体、自然和创作在山居里相互靠近。",
    tags: ["空间", "山居", "自由舞动", "艺术活动", "古宅更新"],
    images: ["/assets/archive/yisigu.jpg", "/assets/archive/longyin-square.jpg"],
    sources: [
      source(
        "source-0254fc0ad697f31bb2",
        "资料/资料库/龙潭关键信息/空间介绍/空间完整资料/5九九照片/艺思谷山居简介to造梦星球.docx",
        "docx",
        "艺思谷山居简介"
      ),
      source("source-yisigu-image", "资料/资料库/龙潭关键信息/空间介绍/空间完整资料/5九九照片/2025艺思谷山居外观.jpg", "image", "艺思谷山居外观")
    ],
    relations: [
      relation("person-jiujiu", "related_to", "九九是艺思谷山居的主理人。"),
      relation("event-free-dance-2025", "hosts", "自由舞动活动与艺思谷的空间气质一致。"),
      relation("theme-space-renewal", "related_to", "艺思谷是老宅转化为艺术山居的案例。")
    ]
  },
  {
    id: "space-yunbian",
    type: "space",
    title: "雲邊公社",
    aliases: ["云边公社", "龙潭早期文创空间"],
    years: ["2018", "2025"],
    summary: "龙潭较早开放的文创空间之一，两栋老房子拼接出当代生活场景。",
    body:
      "雲邊公社从百年老宅中生长出来，褐黑柱梁和新的生活功能并置。它让观众看到龙潭空间更新并不是统一模板，而是每一栋房子根据主理人的生活想象长出不同性格。",
    tags: ["空间", "文创空间", "老宅", "公社"],
    images: ["/assets/archive/yisigu.jpg"],
    sources: [
      source(
        "source-12887bf66d468c03bc",
        "资料/资料库/龙潭关键信息/空间介绍/空间完整资料/4雲邊公社折页内容.docx",
        "docx",
        "雲邊公社折页内容"
      )
    ],
    relations: [
      relation("theme-space-renewal", "related_to", "雲邊公社代表龙潭早期老宅文创更新。"),
      relation("theme-art-community", "related_to", "空间经营为艺术与生活社群提供容器。")
    ]
  },
  {
    id: "space-tansheng-cafe",
    type: "space",
    title: "贪生咖啡厅",
    aliases: ["百年老宅咖啡馆"],
    years: ["2025"],
    summary: "由百年老宅改造而来的咖啡空间，以精品咖啡和厚切牛排形成在地停留点。",
    body:
      "贪生咖啡厅让龙潭的古宅从居住空间转向可停留、可消费、可相遇的日常节点。它在导览资料中承担轻松进入古村生活的功能，观众可以从一杯咖啡开始理解龙潭的空间更新。",
    tags: ["咖啡", "老宅", "餐饮", "停留点"],
    images: ["/assets/archive/yanwo-space.jpg"],
    sources: [
      source("source-space-overview-docx", "资料/龙潭空间简介.docx", "docx", "龙潭空间简介中的贪生咖啡厅"),
      source("source-be702e5b5d1b97db00", "资料/龙潭里导览（动线版）0604.docx", "docx", "导览动线资料")
    ],
    relations: [
      relation("theme-space-renewal", "related_to", "贪生咖啡厅体现老宅转化为日常消费空间。"),
      relation("space-yanwo", "related_to", "同属龙潭可停留、可进入的体验节点。")
    ]
  },
  {
    id: "space-xijian-restaurant",
    type: "space",
    title: "溪涧餐厅",
    aliases: ["燕窝餐厅", "溪涧"],
    years: ["2025"],
    summary: "与燕窝空间相连的餐饮节点，把农场、餐桌和小院体验连成一条生活线。",
    body:
      "溪涧餐厅让龙潭的在地生活有了味觉入口。它把院落、农场和餐桌组织在一起，观众可以通过这里理解燕窝空间不只是居住和活动，也是一种围绕食物建立关系的方式。",
    tags: ["餐厅", "燕窝空间", "农场", "在地生活"],
    images: ["/assets/archive/yanwo-space.jpg"],
    sources: [
      source("source-5e424c42c4256e90e0", "资料/资料库/龙潭关键信息/空间介绍/空间完整资料/2燕窝照片/溪涧餐厅.jpg", "image", "溪涧餐厅照片"),
      source("source-dream-planet-docx", "资料/资料库/龙潭关键信息/空间介绍/空间完整资料/造梦星球及空间和主人介绍-报订版.docx", "docx", "造梦星球空间介绍")
    ],
    relations: [
      relation("space-yanwo", "related_to", "溪涧餐厅与燕窝空间共同构成小院生活场景。"),
      relation("theme-new-villagers", "related_to", "餐桌是新村民与游客建立关系的入口。")
    ]
  },
  {
    id: "space-longyin-square",
    type: "space",
    title: "龙吟台广场",
    aliases: ["龙吟台", "广场活动场地"],
    years: ["2026"],
    summary: "开放的公共空间，承接集体活动、工作坊和户外相遇。",
    body:
      "龙吟台广场把龙潭的空间从古宅内部带到户外公共场域。图片资料中的围坐、工作坊和活动提示牌，让这个地点成为观察公共活动如何发生的开阔入口。",
    tags: ["公共空间", "广场", "活动", "户外"],
    images: ["/assets/archive/longyin-square.jpg"],
    sources: [
      source("source-longyin-square", "资料/微信图片_20260520龙吟台广场.jpg", "image", "龙吟台广场图片"),
      source("source-9d108264227262e0cb", "资料/微信图片_20260520龙吟台广场 (2).jpg", "image", "龙吟台广场补充图片")
    ],
    relations: [
      relation("event-digital-nomad-week", "related_to", "公共广场适合承载面向数字游民和访客的活动。"),
      relation("theme-space-renewal", "related_to", "龙吟台展示公共空间更新后的活动能力。")
    ]
  },
  {
    id: "space-longtan-theater",
    type: "space",
    title: "龙潭戏院",
    aliases: ["戏院", "春晚现场"],
    years: ["2026"],
    summary: "承载春晚、筹备和村庄节庆记忆的公共文化空间。",
    body:
      "龙潭戏院在春晚资料中被重新点亮。观众、红色春联、舞台和筹备现场共同构成一种熟悉又当代的公共文化气氛，让古村的节庆生活有了可观看的舞台。",
    tags: ["戏院", "公共文化", "春晚", "节庆"],
    images: ["/assets/archive/spring-gala.jpg"],
    sources: [
      source("source-spring-gala", "资料/2026_02_17_戏院春晚.JPG", "image", "戏院春晚现场图片"),
      source("source-spring-gala-prep", "资料/2026_02_15_戏院春晚筹备.JPG", "image", "戏院春晚筹备图片")
    ],
    relations: [
      relation("event-spring-gala-2026", "hosts", "戏院是春晚活动的发生地。"),
      relation("theme-space-renewal", "related_to", "公共文化空间延续古村的集体生活。")
    ]
  },
  {
    id: "event-bonfire-2026",
    type: "event",
    title: "其祥居篝火晚会",
    aliases: ["篝火晚会", "其祥居夜间聚会"],
    years: ["2026"],
    summary: "夜晚围火而坐的公共活动，呈现其祥居从空间到社群的温度。",
    body:
      "篝火晚会把其祥居的木作、院落和人群连接起来。火光、围坐和交谈让这个空间不只被参观，也被共同使用，成为龙潭夜间公共生活的一帧图像。",
    tags: ["活动", "其祥居", "公共聚会", "夜间场景"],
    images: ["/assets/archive/bonfire.jpg"],
    sources: [
      source("source-qixiangju-bonfire", "资料/微信图片_20260520其祥居-篝火晚会.jpg", "image", "其祥居篝火晚会现场图片"),
      source("source-dccdf38a70200f6955", "资料/微信图片_20260520其祥居-畅聊.jpg", "image", "其祥居畅聊场景")
    ],
    relations: [
      relation("space-qixiangju", "located_at", "图片文件名指向其祥居场景。"),
      relation("person-wangqing", "related_to", "其祥居主理人与空间活动紧密相关。"),
      relation("theme-new-villagers", "related_to", "晚会呈现新老朋友在空间里的社交方式。")
    ]
  },
  {
    id: "event-longtan-friends",
    type: "event",
    title: "龙潭朋友局",
    aliases: ["朋友局", "主题局"],
    years: ["2021", "2023"],
    summary: "以平等发言和深度讨论为核心的社区交流机制。",
    body:
      "龙潭朋友局让新村民、深度体验者和外部朋友围绕具体问题坐下来。它不是普通沙龙，而是一套帮助社区彼此认识、复盘经验、讨论可持续经营的公共方法。",
    tags: ["社区交流", "朋友局", "主题讨论", "新村民"],
    images: ["/assets/archive/friends-2021.jpg"],
    sources: [
      source(
        "source-friends-culture-docx",
        "资料/资料库/龙潭关键信息/龙潭活动/2龙潭朋友局/相关资料/龙潭文化交流常态化及国际化0511.docx",
        "docx",
        "朋友局项目背景和目标"
      ),
      source(
        "source-friends-8-docx",
        "资料/资料库/龙潭关键信息/龙潭活动/2龙潭朋友局/第8期龙潭朋友局活动记录文档.docx",
        "docx",
        "第 8 期朋友局记录"
      ),
      source(
        "source-c963af163249a1b9be",
        "资料/资料库/龙潭关键信息/龙潭活动/2龙潭朋友局/朋友局组织流程0103.docx",
        "docx",
        "朋友局组织流程"
      )
    ],
    relations: [
      relation("space-yanwo", "related_to", "朋友局资料和燕窝空间人物资料相互连接。"),
      relation("person-silin", "participated_in", "思林的个人介绍出现在朋友局活动记录中。"),
      relation("theme-new-villagers", "related_to", "朋友局回应新村民与社区交流的需求。")
    ]
  },
  {
    id: "event-spring-gala-2026",
    type: "event",
    title: "戏院春晚",
    aliases: ["龙潭春晚", "春晚筹备"],
    years: ["2026"],
    summary: "村庄公共节庆在戏院里重新聚合，保留了热闹、参与和现场组织的痕迹。",
    body:
      "戏院春晚让龙潭的公共文化从资料夹里变成一个拥挤、明亮、带着年味的现场。筹备与演出图片共同呈现出村庄如何组织节庆，也呈现外来者和在地居民共享同一空间的瞬间。",
    tags: ["春晚", "戏院", "公共文化", "节庆"],
    images: ["/assets/archive/spring-gala.jpg"],
    sources: [
      source("source-spring-gala", "资料/2026_02_17_戏院春晚.JPG", "image", "戏院春晚现场图片"),
      source("source-spring-gala-prep", "资料/2026_02_15_戏院春晚筹备.JPG", "image", "戏院春晚筹备图片")
    ],
    relations: [
      relation("space-longtan-theater", "located_at", "春晚现场图片指向戏院空间。"),
      relation("theme-new-villagers", "related_to", "公共文化活动连接新老村民与外来朋友。")
    ]
  },
  {
    id: "event-revival-2017",
    type: "event",
    title: "2017 龙潭文创复兴启动",
    aliases: ["龙潭复兴", "文创推进乡村振兴"],
    years: ["2017"],
    summary: "龙潭里在 2017 年 5 月启动文创推进乡村振兴项目，十年故事由此展开。",
    body:
      "2017 年的启动节点解释了为什么龙潭会在之后不断出现新空间、新村民、展览和公共活动。它像一条时间轴的起点，把古村修复、文创实践和生活方式迁移放进同一个叙事里。",
    tags: ["2017", "文创复兴", "乡村振兴", "时间节点"],
    images: ["/assets/archive/yanwo-space.jpg"],
    sources: [
      source(
        "source-guide-detail",
        "资料/龙潭里导览（详尽版）.docx",
        "docx",
        "导览详尽版中的复兴时间线",
        "龙潭里于2017年5月启动文创推进乡村振兴项目"
      ),
      source("source-b9df6dc159a7ff0391", "资料/资料库/龙潭关键信息/龙潭故事/《中华民居》龙潭特刊（1）-2019年11-12月号.pdf", "pdf", "《中华民居》龙潭特刊")
    ],
    relations: [
      relation("theme-art-community", "related_to", "文创复兴带动艺术社群形成。"),
      relation("theme-space-renewal", "related_to", "复兴项目与空间更新互为主线。"),
      relation("space-yanwo", "related_to", "2017 年后多个新空间被认领与改造。")
    ]
  },
  {
    id: "event-yanwo-embroidery-2025",
    type: "event",
    title: "燕窝刺绣体验",
    aliases: ["刺绣体验", "燕窝手作"],
    years: ["2025"],
    summary: "发生在燕窝线索中的手作体验，把小院访谈、女性手艺和访客参与联系起来。",
    body:
      "刺绣体验让燕窝空间的交流不只停留在谈话，也进入手的动作和材料的触感。图片中的参与者围绕手作聚在一起，构成龙潭深度体验里温柔而具体的一面。",
    tags: ["手作", "刺绣", "燕窝空间", "体验活动"],
    images: ["/assets/archive/yanwo-embroidery.jpg", "/assets/archive/yanwo-interview.jpg"],
    sources: [
      source("source-0ebcbba07d92d108bc", "资料/2025_02_06_燕窝-刺绣体验.JPG", "image", "燕窝刺绣体验图片"),
      source("source-d2f3478c2f2f5dcc38", "资料/2025_02_06_15_燕窝-刺绣体验2.JPG", "image", "燕窝刺绣体验补充图片"),
      source("source-b80887a93d69137f44", "资料/2025_02_06_22_燕窝-刺绣体验3.JPG", "image", "燕窝刺绣体验补充图片")
    ],
    relations: [
      relation("space-yanwo", "located_at", "图片文件名指向燕窝空间。"),
      relation("person-xiaoyan", "related_to", "小燕相关资料与燕窝空间体验活动相互连接。"),
      relation("theme-new-villagers", "related_to", "活动呈现新村民空间对访客的开放方式。")
    ]
  },
  {
    id: "event-free-dance-2025",
    type: "event",
    title: "戏台自由共舞",
    aliases: ["自由共舞", "戏台活动"],
    years: ["2025"],
    summary: "公共戏台上的身体活动，把艺术体验从展览墙面带到开放场地。",
    body:
      "自由共舞让龙潭的公共空间具有身体记忆。它把观众从观看者变成参与者，也让戏台、山居和艺术社群之间形成更轻盈的连接。",
    tags: ["舞动", "公共空间", "戏台", "参与"],
    images: ["/assets/archive/longyin-square.jpg"],
    sources: [
      source("source-dbe8cb60c470e7566d", "资料/2025_12_10_戏台自由共舞活动.JPG", "image", "戏台自由共舞活动图片"),
      source("source-6f01d772560cdfc18e", "资料/资料库/龙潭关键信息/空间介绍/空间完整资料/5九九照片/2025艺思谷自由舞动 (1).jpg", "image", "艺思谷自由舞动图片")
    ],
    relations: [
      relation("person-jiujiu", "related_to", "九九的艺思谷资料包含自由舞动线索。"),
      relation("space-yisigu", "related_to", "艺思谷山居与身体、自然、艺术体验相连。"),
      relation("theme-art-community", "related_to", "舞动活动拓展了龙潭艺术社群的表达方式。")
    ]
  },
  {
    id: "event-digital-nomad-week",
    type: "event",
    title: "数字游民生活周",
    aliases: ["DAO 龙潭", "数字游民基地"],
    years: ["2025", "2026"],
    summary: "围绕数字游民在龙潭的短期生活、协作和体验形成的活动计划。",
    body:
      "数字游民生活周把龙潭放进新的工作和生活方式讨论里。住宿、交通、活动指南与 DAO 龙潭方案共同指向一种尝试：让古村成为可以短住、协作、体验和重新组织日常的地方。",
    tags: ["数字游民", "DAO 龙潭", "生活周", "在地指南"],
    images: ["/assets/archive/longyin-square.jpg", "/assets/archive/friends-2021.jpg"],
    sources: [
      source("source-5e4db1f683905038ec", "资料/数字游民生活周活动指南.pdf", "pdf", "数字游民生活周活动指南"),
      source("source-84bcd1798c1ac41985", "资料/资料库/龙潭关键信息/空间介绍/DAO 龙潭数字游民基地方案.pdf", "pdf", "DAO 龙潭数字游民基地方案"),
      source("source-e65701dc9890252c70", "资料/资料库/龙潭关键信息/龙潭关键信息/龙潭在地生活指南0310.docx", "docx", "龙潭在地生活指南")
    ],
    relations: [
      relation("theme-new-villagers", "related_to", "数字游民是新村民和短期体验者之间的新群体。"),
      relation("space-longyin-square", "related_to", "公共空间承接面向访客的活动和工作坊。"),
      relation("event-longtan-friends", "related_to", "朋友局提供社区交流方法，生活周提供进入场景。")
    ]
  },
  {
    id: "event-one-hundred-portraits",
    type: "event",
    title: "一百张肖像计划",
    aliases: ["肖像计划", "随喜文化人物记录"],
    years: ["2025"],
    summary: "以肖像方式记录人与龙潭的相遇，把个体面孔纳入公共档案。",
    body:
      "一百张肖像计划让龙潭的资料从空间和事件回到人脸。它把一个个到访者、创作者或在地生活者放进同一个视觉序列，让观众感到古村十年不是抽象发展，而是由许多人共同组成。",
    tags: ["肖像", "人物记录", "随喜文化", "视觉档案"],
    images: ["/assets/archive/zengwei-1.jpg", "/assets/archive/friends-2021.jpg"],
    sources: [
      source("source-91c2087e6abeac7412", "资料/一百张肖像计划.pdf", "pdf", "一百张肖像计划")
    ],
    relations: [
      relation("person-zengwei", "related_to", "曾伟与随喜文化线索相连。"),
      relation("theme-art-community", "related_to", "肖像计划把人物记录转化为艺术档案。")
    ]
  },
  {
    id: "event-women-artists-exhibition",
    type: "event",
    title: "内外之美女性艺术家画展",
    aliases: ["内外之美", "女性艺术家的生命态度"],
    years: ["2024"],
    summary: "围绕女性艺术家的生命态度展开的展览回顾与作品集。",
    body:
      "《内外之美》把女性艺术家的作品和生命经验一起展示。这个条目让龙潭的艺术档案拥有更清晰的女性视角，也让黄旭丹、瓶子、邵翠芳等创作者可以被放在同一条策展线索中观看。",
    tags: ["女性艺术", "画展", "作品集", "生命态度"],
    images: ["/assets/archive/yisigu.jpg"],
    sources: [
      source("source-b17941134c62f7b1b9", "资料/资料库/“内外之美——龙潭女性艺术家的生命态度”画展回顾及作品集.html", "html", "女性艺术家画展回顾及作品集")
    ],
    relations: [
      relation("person-huangxudan", "related_to", "黄旭丹的个展属于女性创作线索。"),
      relation("person-pingzi", "related_to", "瓶子的画展和观看方式补充女性艺术档案。"),
      relation("person-shaocuifang", "related_to", "邵翠芳个展与女性艺术家的生命态度相互呼应。"),
      relation("theme-art-community", "related_to", "展览让艺术社群具有明确策展主题。")
    ]
  },
  {
    id: "event-reappearance-exhibition",
    type: "event",
    title: "重现双人艺术展",
    aliases: ["重现", "薛江赵大磊双人展"],
    years: ["2023"],
    summary: "龙潭展讯中的双人艺术展，体现古村艺术空间持续推出展览的能力。",
    body:
      "《重现》双人艺术展把龙潭放在更连续的展览节奏里。它提醒观众，这里的艺术不是单次热闹，而是通过一场场展讯、开幕和作品观看逐步沉淀成公共记忆。",
    tags: ["展讯", "双人展", "艺术展", "公共记忆"],
    images: ["/assets/archive/yisigu.jpg"],
    sources: [
      source("source-40dd88d8529ab6923c", "资料/资料库/龙潭展讯 ｜ 重现：薛江 赵大磊双人艺术展.html", "html", "《重现》双人艺术展展讯")
    ],
    relations: [
      relation("theme-art-community", "related_to", "展讯资料丰富了龙潭艺术社群的展览脉络。"),
      relation("person-shenminghui", "related_to", "同类展览文章共同呈现创作者谱系。")
    ]
  },
  {
    id: "theme-art-community",
    type: "theme",
    title: "龙潭艺术社群",
    aliases: ["艺术乡建", "文创社群"],
    years: ["2015", "2017", "2019", "2025"],
    summary: "由艺术教育、空间经营、展览、诗稿和公共活动共同形成的创作生态。",
    body:
      "龙潭艺术社群不是一个单一组织，而是一张由创作者、空间主理人、展览活动和日常生活组成的网络。它解释了为什么龙潭的十年资料里会同时出现诗、画、舞动、咖啡、农场和朋友局。",
    tags: ["艺术乡建", "文创复兴", "社群", "展览"],
    images: ["/assets/archive/yisigu.jpg", "/assets/archive/zengwei-4.jpg"],
    sources: [
      source("source-guide-detail", "资料/龙潭里导览（详尽版）.docx", "docx", "龙潭文创模式和导览资料"),
      source("source-ab953923ef261a7e6b", "资料/资料库/艺术乡建④‖ 在这里，人人都是艺术家.html", "html", "艺术乡建文章"),
      source("source-yisigu-image", "资料/资料库/龙潭关键信息/空间介绍/空间完整资料/5九九照片/2025艺思谷山居外观.jpg", "image", "艺思谷山居外观图片")
    ],
    relations: [
      relation("person-zengwei", "related_to", "曾伟相关艺术文章属于龙潭艺术内容生产。"),
      relation("event-revival-2017", "related_to", "2017 年龙潭文创复兴是社群形成的重要节点。"),
      relation("theme-space-renewal", "related_to", "艺术社群和空间更新共同构成文创生态。"),
      relation("event-women-artists-exhibition", "related_to", "女性艺术家画展为社群增加策展主题。")
    ]
  },
  {
    id: "theme-new-villagers",
    type: "theme",
    title: "新村民与在地生活",
    aliases: ["新移民", "数字游民", "共居生活"],
    years: ["2017", "2021", "2025"],
    summary: "新村民、短期体验者、空间主理人和外部朋友共同形成的生活网络。",
    body:
      "新村民与在地生活是理解龙潭的关键主题。人们来到这里经营空间、参与朋友局、尝试农场生活、短住办公或做一次深度体验，古村因此从静态景点变成持续有人进入和改变的生活现场。",
    tags: ["新村民", "数字游民", "生活方式", "社群"],
    images: ["/assets/archive/yanwo-interview.jpg", "/assets/archive/friends-2021.jpg"],
    sources: [
      source(
        "source-friends-culture-docx",
        "资料/资料库/龙潭关键信息/龙潭活动/2龙潭朋友局/相关资料/龙潭文化交流常态化及国际化0511.docx",
        "docx",
        "朋友局与社区交流资料"
      ),
      source("source-e65701dc9890252c70", "资料/资料库/龙潭关键信息/龙潭关键信息/龙潭在地生活指南0310.docx", "docx", "龙潭在地生活指南"),
      source("source-f544ddf68cabcad9ea", "资料/资料库/在地小伙伴说丨DAO龙潭，为每一首鲜活的生命之歌起舞.html", "html", "DAO 龙潭在地小伙伴文章")
    ],
    relations: [
      relation("space-yanwo", "related_to", "燕窝空间是新村民生活实践的重要入口。"),
      relation("event-longtan-friends", "related_to", "朋友局为新村民和朋友提供交流机制。"),
      relation("event-digital-nomad-week", "related_to", "数字游民生活周把短期体验者纳入龙潭生活网络。")
    ]
  },
  {
    id: "theme-space-renewal",
    type: "theme",
    title: "空间更新与古村再生",
    aliases: ["老宅改造", "空间运营", "古村再生"],
    years: ["2017", "2018", "2025", "2026"],
    summary: "古宅、戏院、广场、咖啡馆和艺术空间共同构成的空间更新线索。",
    body:
      "空间更新是龙潭十年资料中最直观的主线。老宅变成艺术空间和餐饮空间，戏院重新承载节庆，广场成为活动场地，空间主理人把古村生活转化为可停留、可参与、可继续生长的文化现场。",
    tags: ["空间更新", "古村再生", "文创", "公共空间"],
    images: ["/assets/archive/longyin-square.jpg", "/assets/archive/yisigu.jpg"],
    sources: [
      source("source-space-overview-docx", "资料/龙潭空间简介.docx", "docx", "龙潭空间介绍资料"),
      source("source-longyin-square", "资料/微信图片_20260520龙吟台广场.jpg", "image", "龙吟台广场图片"),
      source("source-b9df6dc159a7ff0391", "资料/资料库/龙潭关键信息/龙潭故事/《中华民居》龙潭特刊（1）-2019年11-12月号.pdf", "pdf", "《中华民居》龙潭特刊")
    ],
    relations: [
      relation("space-qixiangju", "related_to", "其祥居是老宅更新后的复合艺术空间。"),
      relation("space-yisigu", "related_to", "艺思谷把山居与艺术体验结合。"),
      relation("space-longtan-theater", "related_to", "戏院延续公共文化空间的作用。"),
      relation("theme-art-community", "related_to", "空间更新承载艺术社群和公共活动。")
    ]
  }
];

export const wikiEntryById = Object.fromEntries(
  wikiEntries.map((entry) => [entry.id, entry])
);
