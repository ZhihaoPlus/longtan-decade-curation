export const wikiEntries = [
  {
    id: "person-zengwei",
    type: "person",
    title: "曾伟",
    aliases: ["曾伟｜抽象诗集", "黑色诗稿", "黑白诗集", "随喜文化"],
    years: ["2019", "2020", "2023"],
    summary: "艺术家、诗人、随喜文化创始人，资料中关联诗稿、绘画日记和多个展览页面。",
    body: "曾伟在资料中以艺术家、诗人与随喜文化创始人的身份出现。相关材料包括《黑色诗稿 II 曾伟》《曾伟｜抽象诗集》《曾伟｜黑白诗集》《很艰难的一年｜2020年曾伟的绘画日记》和《山之眉目·曾伟丽江画展》。这组资料适合输出人物小传、艺术线索摘要和展览导览词。",
    tags: ["艺术家", "诗稿", "绘画", "展览", "随喜文化"],
    images: [
      "/assets/archive/zengwei-1.jpg",
      "/assets/archive/zengwei-2.jpg",
      "/assets/archive/zengwei-3.jpg",
      "/assets/archive/zengwei-4.jpg"
    ],
    sources: [
      {
        sourceId: "source-zengwei-black-poems",
        path: "资料/黑 色 诗 稿 II 曾 伟.html",
        type: "html",
        note: "诗稿与作品介绍"
      },
      {
        sourceId: "source-zengwei-abstract",
        path: "资料/曾伟｜抽象_诗集.html",
        type: "html",
        note: "抽象诗集文章"
      },
      {
        sourceId: "source-zengwei-diary",
        path: "资料/很艰难的一年 _ 2020年曾伟的绘画日记.html",
        type: "html",
        note: "2020 年绘画日记"
      },
      {
        sourceId: "source-zengwei-exhibition",
        path: "资料/山之眉目·曾伟丽江画展.html",
        type: "html",
        note: "丽江画展资料"
      }
    ],
    relations: [
      {
        targetId: "theme-art-community",
        type: "related_to",
        evidence: "多个展览、诗稿和绘画日记页面呈现其艺术创作。"
      }
    ]
  },
  {
    id: "person-wangqing",
    type: "person",
    title: "王青",
    aliases: ["其祥居主理人", "王老师"],
    years: ["2018", "2026"],
    summary: "其祥居艺术空间主理人，2018 年携家人定居龙潭。",
    body: "资料显示，王青曾是设计师，2018 年携家人定居龙潭古村，并将自然教育、木艺、陶艺、披萨窑、家庭教育沙龙等实践带入其祥居。她的资料把人物、家庭生活、古村空间改造和公共活动连接在一起。",
    tags: ["空间主理人", "其祥居", "木艺", "陶艺", "自然教育"],
    images: ["/assets/archive/bonfire.jpg"],
    sources: [
      {
        sourceId: "source-qixiangju-docx",
        path: "资料/资料库/龙潭关键信息/空间介绍/空间完整资料/3龙潭其祥居艺术空间、主理人、经营项目介绍.docx",
        type: "docx",
        note: "其祥居空间、主理人与经营项目介绍"
      },
      {
        sourceId: "source-qixiangju-bonfire",
        path: "资料/微信图片_20260520其祥居-篝火晚会.jpg",
        type: "image",
        note: "2026 年其祥居篝火晚会图片"
      }
    ],
    relations: [
      {
        targetId: "space-qixiangju",
        type: "created",
        evidence: "文档介绍王青为其祥居艺术空间主理人。"
      },
      {
        targetId: "event-bonfire-2026",
        type: "related_to",
        evidence: "2026 年其祥居篝火晚会图片资料。"
      }
    ]
  },
  {
    id: "space-qixiangju",
    type: "space",
    title: "其祥居",
    aliases: ["龙潭其祥居艺术空间"],
    years: ["2018", "2026"],
    summary: "集木艺、陶艺、披萨窑、音乐咖啡和客房于一体的复合艺术空间。",
    body: "其祥居坐落在溪尾千年古廊桥旁，是典型明式土木建筑改造出的复合空间，承接住宿、团建、游学、小型音乐会、陶艺体验、木艺体验和意式窑烤披萨。它是龙潭从古宅生活到复合文创体验的代表节点。",
    tags: ["空间", "手作", "陶艺", "木艺", "古村生活"],
    images: ["/assets/archive/bonfire.jpg"],
    sources: [
      {
        sourceId: "source-qixiangju-docx",
        path: "资料/资料库/龙潭关键信息/空间介绍/空间完整资料/3龙潭其祥居艺术空间、主理人、经营项目介绍.docx",
        type: "docx",
        note: "空间介绍和体验服务"
      }
    ],
    relations: [
      {
        targetId: "person-wangqing",
        type: "related_to",
        evidence: "王青为其祥居主理人。"
      },
      {
        targetId: "theme-space-renewal",
        type: "related_to",
        evidence: "老宅改造为复合文创空间。"
      }
    ]
  },
  {
    id: "event-bonfire-2026",
    type: "event",
    title: "其祥居篝火晚会",
    aliases: ["篝火晚会", "其祥居畅聊"],
    years: ["2026"],
    summary: "2026 年资料中记录的其祥居公共活动，呈现古村空间的聚会属性。",
    body: "其祥居篝火晚会以图片资料的形式出现，和其祥居的主理人、手作体验、公共聚会场景相关。它适合作为演示中“资料可以从一张图片回到人物和空间”的案例。",
    tags: ["活动", "其祥居", "公共聚会", "夜间场景"],
    images: ["/assets/archive/bonfire.jpg"],
    sources: [
      {
        sourceId: "source-qixiangju-bonfire",
        path: "资料/微信图片_20260520其祥居-篝火晚会.jpg",
        type: "image",
        note: "其祥居篝火晚会现场图片"
      }
    ],
    relations: [
      {
        targetId: "space-qixiangju",
        type: "located_at",
        evidence: "文件名指向其祥居场景。"
      },
      {
        targetId: "person-wangqing",
        type: "related_to",
        evidence: "其祥居主理人与空间活动相关。"
      }
    ]
  },
  {
    id: "space-yanwo",
    type: "space",
    title: "燕窝空间",
    aliases: ["燕窝", "溪涧餐厅"],
    years: ["2017", "2021", "2025"],
    summary: "龙潭新村民、朋友局与深度体验的重要空间节点。",
    body: "燕窝空间在资料中关联思林、小燕、农场、溪涧餐厅、龙潭朋友局、小院访谈和刺绣体验，是龙潭社区交流与深度体验的重要入口。它能把人物故事、空间运营、乡村生活和游客体验串联起来。",
    tags: ["空间", "新村民", "朋友局", "农场", "深度体验"],
    images: [
      "/assets/archive/yanwo-space.jpg",
      "/assets/archive/yanwo-interview.jpg",
      "/assets/archive/yanwo-embroidery.jpg"
    ],
    sources: [
      {
        sourceId: "source-dream-planet-docx",
        path: "资料/资料库/龙潭关键信息/空间介绍/空间完整资料/造梦星球及空间和主人介绍-报订版.docx",
        type: "docx",
        note: "燕窝空间与主人介绍"
      },
      {
        sourceId: "source-friends-8-docx",
        path: "资料/资料库/龙潭关键信息/龙潭活动/2龙潭朋友局/第8期龙潭朋友局活动记录文档.docx",
        type: "docx",
        note: "朋友局与燕窝经营者资料"
      },
      {
        sourceId: "source-yanwo-space-image",
        path: "资料/资料库/龙潭关键信息/空间介绍/空间完整资料/2燕窝照片/燕窝空间.jpg",
        type: "image",
        note: "燕窝空间照片"
      }
    ],
    relations: [
      {
        targetId: "person-silin",
        type: "related_to",
        evidence: "资料中提及思林和爱人小燕经营燕窝空间和农场。"
      },
      {
        targetId: "event-longtan-friends",
        type: "hosts",
        evidence: "朋友局记录中出现燕窝空间相关人物与活动。"
      },
      {
        targetId: "theme-new-villagers",
        type: "related_to",
        evidence: "燕窝是新村民生活实践的重要入口。"
      }
    ]
  },
  {
    id: "person-silin",
    type: "person",
    title: "思林",
    aliases: ["燕窝空间经营者", "农场主理人"],
    years: ["2019", "2021", "2023"],
    summary: "2019 年因乡村考察来到龙潭，后与小燕定居并经营燕窝空间和农场。",
    body: "思林在人物志和朋友局资料中作为乡村生活实践者出现。他关注乡村自我实现、人与人的支持，以及乡村不同发展方式，是理解龙潭新村民群体的关键人物之一。",
    tags: ["新村民", "燕窝空间", "农场", "朋友局"],
    images: ["/assets/archive/yanwo-space.jpg"],
    sources: [
      {
        sourceId: "source-silin-profile",
        path: "资料/资料库/思林：在龙潭里，重新学习当一位农民｜X++ 人物志.html",
        type: "html",
        note: "人物志文章"
      },
      {
        sourceId: "source-friends-8-docx",
        path: "资料/资料库/龙潭关键信息/龙潭活动/2龙潭朋友局/第8期龙潭朋友局活动记录文档.docx",
        type: "docx",
        note: "朋友局活动记录"
      }
    ],
    relations: [
      {
        targetId: "space-yanwo",
        type: "related_to",
        evidence: "资料中提及经营燕窝空间和农场。"
      },
      {
        targetId: "event-longtan-friends",
        type: "participated_in",
        evidence: "第 8 期朋友局记录中出现个人介绍。"
      }
    ]
  },
  {
    id: "event-longtan-friends",
    type: "event",
    title: "龙潭朋友局",
    aliases: ["朋友局", "主题局"],
    years: ["2021", "2023"],
    summary: "龙潭新村民、游客和朋友之间进行深度交流的社区活动机制。",
    body: "龙潭朋友局被设计为高质量交流场域，通过平等发言和主题讨论连接新村民、消费者和外部朋友，回应龙潭社区交流常态化的需求。它适合生成活动复盘、关系摘要和导览中的社区故事。",
    tags: ["社区交流", "朋友局", "主题局", "新村民"],
    images: ["/assets/archive/friends-2021.jpg"],
    sources: [
      {
        sourceId: "source-friends-culture-docx",
        path: "资料/资料库/龙潭关键信息/龙潭活动/2龙潭朋友局/相关资料/龙潭文化交流常态化及国际化0511.docx",
        type: "docx",
        note: "朋友局项目背景和目标"
      },
      {
        sourceId: "source-friends-8-docx",
        path: "资料/资料库/龙潭关键信息/龙潭活动/2龙潭朋友局/第8期龙潭朋友局活动记录文档.docx",
        type: "docx",
        note: "第 8 期朋友局记录"
      }
    ],
    relations: [
      {
        targetId: "space-yanwo",
        type: "related_to",
        evidence: "朋友局资料和燕窝空间人物资料相互关联。"
      },
      {
        targetId: "theme-new-villagers",
        type: "related_to",
        evidence: "朋友局关注新村民与社区交流。"
      }
    ]
  },
  {
    id: "event-spring-gala-2026",
    type: "event",
    title: "戏院春晚",
    aliases: ["龙潭春晚", "春晚筹备"],
    years: ["2026"],
    summary: "2026 年龙潭戏院春晚资料，呈现公共文化活动的组织现场。",
    body: "戏院春晚和春晚筹备图片展示了龙潭公共文化活动的当代形态。它可以作为从年度事件进入空间、居民和节庆生活的资料节点。",
    tags: ["春晚", "戏院", "公共文化", "节庆"],
    images: ["/assets/archive/spring-gala.jpg"],
    sources: [
      {
        sourceId: "source-spring-gala",
        path: "资料/2026_02_17_戏院春晚.JPG",
        type: "image",
        note: "戏院春晚现场图片"
      },
      {
        sourceId: "source-spring-gala-prep",
        path: "资料/2026_02_15_戏院春晚筹备.JPG",
        type: "image",
        note: "戏院春晚筹备图片"
      }
    ],
    relations: [
      {
        targetId: "theme-new-villagers",
        type: "related_to",
        evidence: "公共文化活动连接新老村民与外来朋友。"
      }
    ]
  },
  {
    id: "theme-art-community",
    type: "theme",
    title: "龙潭艺术社群",
    aliases: ["艺术乡建", "文创社群"],
    years: ["2015", "2017", "2019", "2025"],
    summary: "以艺术教育、空间改造、展览和社区交流共同形成的龙潭文创生态。",
    body: "资料中的龙潭艺术社群由公益画室、艺术家、新村民、展览、诗稿、空间运营和社区活动共同构成，是龙潭文创复兴的重要表现。",
    tags: ["艺术乡建", "文创复兴", "社区"],
    images: ["/assets/archive/yisigu.jpg"],
    sources: [
      {
        sourceId: "source-guide-detail",
        path: "资料/龙潭里导览（详尽版）.docx",
        type: "docx",
        note: "龙潭文创模式和导览资料"
      },
      {
        sourceId: "source-yisigu-image",
        path: "资料/资料库/龙潭关键信息/空间介绍/空间完整资料/5九九照片/2025艺思谷山居外观.jpg",
        type: "image",
        note: "艺思谷山居外观图片"
      }
    ],
    relations: [
      {
        targetId: "person-zengwei",
        type: "related_to",
        evidence: "曾伟相关艺术文章属于龙潭艺术内容生产。"
      },
      {
        targetId: "event-revival-2017",
        type: "related_to",
        evidence: "2017 年龙潭文创复兴启动。"
      },
      {
        targetId: "theme-space-renewal",
        type: "related_to",
        evidence: "艺术社群和空间改造共同构成文创生态。"
      }
    ]
  },
  {
    id: "theme-new-villagers",
    type: "theme",
    title: "新村民与在地生活",
    aliases: ["新移民", "数字游民", "共居生活"],
    years: ["2017", "2021", "2025"],
    summary: "龙潭资料中持续出现的新村民、消费者、朋友和空间主理人之间的生活网络。",
    body: "新村民是龙潭资料中的关键群体。他们通过空间经营、农场实践、公共活动和朋友局进入古村生活，也把新的工作方式、审美和社群关系带入龙潭。",
    tags: ["新村民", "数字游民", "生活方式", "社群"],
    images: ["/assets/archive/yanwo-interview.jpg", "/assets/archive/friends-2021.jpg"],
    sources: [
      {
        sourceId: "source-friends-culture-docx",
        path: "资料/资料库/龙潭关键信息/龙潭活动/2龙潭朋友局/相关资料/龙潭文化交流常态化及国际化0511.docx",
        type: "docx",
        note: "朋友局与社区交流资料"
      },
      {
        sourceId: "source-guide-detail",
        path: "资料/龙潭里导览（详尽版）.docx",
        type: "docx",
        note: "导览详尽版中的龙潭复兴叙事"
      }
    ],
    relations: [
      {
        targetId: "space-yanwo",
        type: "related_to",
        evidence: "燕窝空间是新村民实践的重要节点。"
      },
      {
        targetId: "event-longtan-friends",
        type: "related_to",
        evidence: "朋友局为新村民和朋友提供交流机制。"
      }
    ]
  },
  {
    id: "theme-space-renewal",
    type: "theme",
    title: "空间更新与古村再生",
    aliases: ["老宅改造", "空间运营", "古村再生"],
    years: ["2017", "2018", "2025", "2026"],
    summary: "由古宅、戏院、广场和艺术空间共同构成的龙潭空间更新线索。",
    body: "空间更新是龙潭资料的主线之一：古宅被改造为艺术空间和体验空间，戏院、龙吟台广场等公共节点承载活动，空间经营者把古村生活转化为可参观、可体验、可继续生长的文化现场。",
    tags: ["空间更新", "古村再生", "文创", "公共空间"],
    images: ["/assets/archive/longyin-square.jpg", "/assets/archive/yisigu.jpg"],
    sources: [
      {
        sourceId: "source-space-overview-docx",
        path: "资料/龙潭空间简介.docx",
        type: "docx",
        note: "龙潭空间介绍资料"
      },
      {
        sourceId: "source-longyin-square",
        path: "资料/微信图片_20260520龙吟台广场.jpg",
        type: "image",
        note: "龙吟台广场图片"
      }
    ],
    relations: [
      {
        targetId: "space-qixiangju",
        type: "related_to",
        evidence: "其祥居是老宅更新后的复合艺术空间。"
      },
      {
        targetId: "theme-art-community",
        type: "related_to",
        evidence: "空间更新承载艺术社群和公共活动。"
      }
    ]
  },
  {
    id: "event-revival-2017",
    type: "event",
    title: "2017 龙潭文创复兴启动",
    aliases: ["龙潭复兴", "文创推进乡村振兴"],
    years: ["2017"],
    summary: "龙潭里于 2017 年 5 月启动文创推进乡村振兴项目。",
    body: "导览资料显示，龙潭里于 2017 年 5 月启动文创推进乡村振兴项目，吸引国内外新移民修复古村并带来新的生活方式与经营理念。这是理解十年资料的关键时间节点。",
    tags: ["2017", "文创复兴", "乡村振兴"],
    images: ["/assets/archive/yanwo-space.jpg"],
    sources: [
      {
        sourceId: "source-guide-detail",
        path: "资料/龙潭里导览（详尽版）.docx",
        type: "docx",
        quote: "龙潭里于2017年5月启动文创推进乡村振兴项目",
        note: "导览详尽版中的复兴时间线"
      }
    ],
    relations: [
      {
        targetId: "theme-art-community",
        type: "related_to",
        evidence: "文创复兴带动艺术社群形成。"
      },
      {
        targetId: "space-yanwo",
        type: "related_to",
        evidence: "2017 年后多个新空间被认领与改造。"
      },
      {
        targetId: "theme-space-renewal",
        type: "related_to",
        evidence: "复兴项目与空间更新互为主线。"
      }
    ]
  }
];

export const wikiEntryById = Object.fromEntries(
  wikiEntries.map((entry) => [entry.id, entry])
);
