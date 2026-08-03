// ===== 关卡数据（可扩展：新增关卡只需在此文件追加） =====
const LEVELS=[
  // 第一章：新手 (1-4)
  {id:'c1-01',name:'初识农场',r:4,c:6,types:2,moves:18,preview:8,objective:{primary:'clear_all',bonus:[{type:'no_mistake',star:2},{type:'moves_left',min:2,star:3}]}},
  {id:'c1-02',name:'记忆练习',r:4,c:6,types:2,moves:16,preview:7,objective:{primary:'clear_all',bonus:[{type:'moves_left',min:2,star:2},{type:'max_combo',min:2,star:3}]}},
  {id:'c1-03',name:'步步为营',r:4,c:6,types:2,moves:14,preview:7,objective:{primary:'clear_all',bonus:[{type:'no_mistake',star:2},{type:'moves_left',min:1,star:3}]}},
  {id:'c1-04',name:'记忆收紧',r:4,c:6,types:2,moves:12,preview:6,objective:{primary:'clear_all',bonus:[{type:'max_combo',min:2,star:2},{type:'moves_left',min:1,star:3}]}},
  // 第二章：进阶 (5-7) 彩虹卡
  {id:'c2-01',name:'彩虹初现',r:6,c:6,types:3,moves:20,preview:6,specialCards:{rainbow:1},objective:{primary:'clear_all',bonus:[{type:'no_mistake',star:2},{type:'moves_left',min:2,star:3}]}},
  {id:'c2-02',name:'猜猜看',r:6,c:6,types:3,moves:18,preview:6,specialCards:{rainbow:1},objective:{primary:'clear_all',bonus:[{type:'max_combo',min:2,star:2},{type:'moves_left',min:1,star:3}]}},
  {id:'c2-03',name:'双彩虹',r:6,c:6,types:3,moves:16,preview:5,specialCards:{rainbow:2},objective:{primary:'clear_all',bonus:[{type:'no_mistake',star:2},{type:'max_combo',min:2,star:3}]}},
  // 第三章：挑战 (8-11) 锁定+冰冻
  {id:'c3-01',name:'上锁了',r:6,c:6,types:4,moves:22,preview:5,specialCards:{rainbow:1,locked:2},objective:{primary:'clear_all',bonus:[{type:'moves_left',min:2,star:2},{type:'no_mistake',star:3}]}},
  {id:'c3-02',name:'连锁解锁',r:6,c:6,types:4,moves:20,preview:5,specialCards:{rainbow:1,locked:2},objective:{primary:'clear_all',bonus:[{type:'max_combo',min:2,star:2},{type:'moves_left',min:1,star:3}]}},
  {id:'c3-03',name:'破冰行动',r:6,c:6,types:4,moves:18,preview:4,specialCards:{locked:2,frozen:1},objective:{primary:'clear_all',bonus:[{type:'no_mistake',star:2},{type:'moves_left',min:1,star:3}]}},
  {id:'c3-04',name:'冰封田野',r:6,c:6,types:4,moves:16,preview:4,specialCards:{locked:2,frozen:2},objective:{primary:'clear_all',bonus:[{type:'max_combo',min:2,star:2},{type:'no_mistake',star:3}]}},
  // 第四章：高手 (12-14) 幽灵卡
  {id:'c4-01',name:'幽灵出没',r:6,c:6,types:6,moves:24,preview:4,specialCards:{rainbow:1,ghost:2},objective:{primary:'clear_all',bonus:[{type:'moves_left',min:3,star:2},{type:'max_combo',min:2,star:3}]}},
  {id:'c4-02',name:'迷雾重重',r:6,c:6,types:6,moves:22,preview:4,specialCards:{rainbow:1,ghost:2,locked:2},objective:{primary:'clear_all',bonus:[{type:'no_mistake',star:2},{type:'moves_left',min:2,star:3}]}},
  {id:'c4-03',name:'幽灵牧场',r:6,c:6,types:6,moves:20,preview:3,specialCards:{rainbow:1,ghost:3,locked:2},objective:{primary:'clear_all',bonus:[{type:'max_combo',min:2,star:2},{type:'no_mistake',star:3}]}},
  // 第五章：大师 (15-17) 定时卡 — 略增容错，衔接第六章
  {id:'c5-01',name:'与时间赛跑',r:6,c:6,types:6,moves:22,preview:3,specialCards:{ghost:2,timer:2},objective:{primary:'clear_all',bonus:[{type:'no_mistake',star:2},{type:'moves_left',min:2,star:3}]}},
  {id:'c5-02',name:'滴答滴答',r:6,c:6,types:6,moves:22,preview:3,specialCards:{ghost:2,timer:2,frozen:1},objective:{primary:'clear_all',bonus:[{type:'max_combo',min:2,star:2},{type:'moves_left',min:2,star:3}]}},
  {id:'c5-03',name:'极限计时',r:6,c:6,types:6,moves:20,preview:2,specialCards:{ghost:2,timer:2},objective:{primary:'clear_all',bonus:[{type:'no_mistake',star:2},{type:'max_combo',min:2,star:3}]}},
  // 第六章：终极 (18-20) 地雷
  {id:'c6-01',name:'小心地雷',r:6,c:6,types:6,moves:22,preview:3,specialCards:{timer:2},mines:2,objective:{primary:'clear_all',bonus:[{type:'no_mistake',star:2},{type:'moves_left',min:2,star:3}]}},
  {id:'c6-02',name:'排雷专家',r:6,c:6,types:6,moves:22,preview:2,specialCards:{timer:2,locked:2},mines:2,objective:{primary:'clear_all',bonus:[{type:'max_combo',min:2,star:2},{type:'moves_left',min:2,star:3}]}},
  {id:'c6-03',name:'零踩雷挑战',r:6,c:6,types:4,moves:20,preview:3,specialCards:{ghost:2},mines:2,objective:{primary:'clear_all',bonus:[{type:'no_mistake',star:2},{type:'moves_left',min:1,star:3}]}},
  // 第七章：疯狂 (21-25) — 压低峰值，与第 6/8 章平滑衔接
  {id:'c7-01',name:'混合风暴',r:6,c:6,types:6,moves:24,preview:3,specialCards:{rainbow:1,ghost:2,timer:1},mines:1,objective:{primary:'clear_all',bonus:[{type:'moves_left',min:2,star:2},{type:'max_combo',min:2,star:3}]}},
  {id:'c7-02',name:'四面楚歌',r:6,c:6,types:6,moves:24,preview:3,specialCards:{rainbow:1,ghost:2,timer:2,locked:1},mines:1,objective:{primary:'clear_all',bonus:[{type:'no_mistake',star:2},{type:'moves_left',min:2,star:3}]}},
  {id:'c7-03',name:'冰火两重',r:6,c:6,types:6,moves:22,preview:3,specialCards:{ghost:2,timer:2,frozen:1},mines:1,objective:{primary:'clear_all',bonus:[{type:'max_combo',min:2,star:2},{type:'moves_left',min:2,star:3}]}},
  {id:'c7-04',name:'疯狂连击',r:6,c:6,types:6,moves:22,preview:2,specialCards:{rainbow:1,ghost:2,timer:1},mines:1,objective:{primary:'clear_all',bonus:[{type:'max_combo',min:2,star:2},{type:'moves_left',min:2,star:3}]}},
  {id:'c7-05',name:'Boss：疯狂收获',r:6,c:6,types:6,moves:24,preview:3,specialCards:{ghost:2,timer:2,locked:1,frozen:1},mines:1,objective:{primary:'clear_all',bonus:[{type:'no_mistake',star:2},{type:'max_combo',min:2,star:3}]}},
  // 第八章：极限 (26-30) — 与第 7/9 章衔接，削尖峰
  {id:'c8-01',name:'终极试炼',r:6,c:6,types:6,moves:22,preview:3,specialCards:{rainbow:1,ghost:2,timer:2,locked:1},mines:1,objective:{primary:'clear_all',bonus:[{type:'moves_left',min:2,star:2},{type:'no_mistake',star:3}]}},
  {id:'c8-02',name:'深渊边缘',r:6,c:6,types:6,moves:22,preview:2,specialCards:{ghost:2,timer:2,frozen:1},mines:2,objective:{primary:'clear_all',bonus:[{type:'max_combo',min:2,star:2},{type:'moves_left',min:2,star:3}]}},
  {id:'c8-03',name:'精简作战',r:6,c:6,types:4,moves:20,preview:2,specialCards:{ghost:2,timer:2},mines:1,objective:{primary:'clear_all',bonus:[{type:'no_mistake',star:2},{type:'moves_left',min:1,star:3}]}},
  {id:'c8-04',name:'地狱模式',r:6,c:6,types:6,moves:22,preview:2,specialCards:{rainbow:1,ghost:2,timer:2,locked:2},mines:1,objective:{primary:'clear_all',bonus:[{type:'max_combo',min:2,star:2},{type:'moves_left',min:2,star:3}]}},
  {id:'c8-05',name:'Boss：极限之巅',r:6,c:6,types:6,moves:22,preview:2,specialCards:{ghost:2,timer:2,frozen:2},mines:1,objective:{primary:'clear_all',bonus:[{type:'no_mistake',star:2},{type:'max_combo',min:2,star:3}]}},

  // 第九章：新作物园 (31-36) — 贴近第 8 章，避免回落
  {id:'c9-01',name:'土豆登场',r:6,c:6,types:7,moves:20,preview:2,specialCards:{ghost:1,timer:1},objective:{primary:'clear_all',bonus:[{type:'no_mistake',star:2},{type:'moves_left',min:2,star:3}]}},
  {id:'c9-02',name:'双面初识',r:6,c:6,types:7,moves:20,preview:2,specialCards:{flip:2,ghost:1,timer:1},objective:{primary:'clear_all',bonus:[{type:'max_combo',min:2,star:2},{type:'moves_left',min:2,star:3}]}},
  {id:'c9-03',name:'种子发芽',r:6,c:6,types:7,moves:20,preview:2,specialCards:{seed:2,locked:2},mines:1,objective:{primary:'clear_all',bonus:[{type:'no_mistake',star:2},{type:'max_combo',min:2,star:3}]}},
  {id:'c9-04',name:'草莓园',r:6,c:6,types:8,moves:20,preview:2,specialCards:{flip:2,seed:1,timer:1},mines:1,objective:{primary:'clear_all',bonus:[{type:'match_crop',crop:'strawberry',min:2,star:2},{type:'moves_left',min:2,star:3}]}},
  {id:'c9-05',name:'正反迷局',r:6,c:6,types:8,moves:20,preview:2,specialCards:{flip:4,rainbow:1,timer:1,ghost:1},objective:{primary:'clear_all',bonus:[{type:'no_mistake',star:2},{type:'max_combo',min:2,star:3}]}},
  {id:'c9-06',name:'Boss：新芽战场',r:6,c:6,types:8,moves:20,preview:2,specialCards:{flip:2,seed:2,locked:2,ghost:1},mines:1,objective:{primary:'clear_all',bonus:[{type:'max_combo',min:2,star:2},{type:'moves_left',min:2,star:3}]}},

  // 第十章：连锁田野 (37-42) — 持续抬升至终章前
  {id:'c10-01',name:'连锁反应',r:6,c:6,types:8,moves:20,preview:2,specialCards:{chain:2,ghost:1,timer:1},mines:1,objective:{primary:'clear_all',bonus:[{type:'moves_left',min:2,star:2},{type:'max_combo',min:2,star:3}]}},
  {id:'c10-02',name:'虫蛀告急',r:6,c:6,types:8,moves:20,preview:2,specialCards:{pest:2,chain:1,locked:1,timer:1},objective:{primary:'clear_all',bonus:[{type:'no_mistake',star:2},{type:'moves_left',min:2,star:3}]}},
  {id:'c10-03',name:'茄子田',r:6,c:6,types:9,moves:20,preview:2,specialCards:{chain:2,pest:2,ghost:1},mines:1,objective:{primary:'clear_all',bonus:[{type:'match_crop',crop:'eggplant',min:2,star:2},{type:'max_combo',min:2,star:3}]}},
  {id:'c10-04',name:'虫链交织',r:6,c:6,types:9,moves:20,preview:2,specialCards:{chain:2,pest:2,flip:2},mines:1,objective:{primary:'clear_all',bonus:[{type:'no_mistake',star:2},{type:'moves_left',min:2,star:3}]}},
  {id:'c10-05',name:'西瓜爆棚',r:6,c:6,types:10,moves:20,preview:2,specialCards:{chain:2,seed:1,pest:2,timer:1},mines:1,objective:{primary:'clear_all',bonus:[{type:'match_crop',crop:'watermelon',min:2,star:2},{type:'max_combo',min:2,star:3}]}},
  {id:'c10-06',name:'Boss：虫群连锁',r:6,c:6,types:9,moves:20,preview:2,specialCards:{chain:2,pest:2,locked:2,ghost:1},mines:1,objective:{primary:'clear_all',bonus:[{type:'no_mine_hit',star:2},{type:'moves_left',min:2,star:3}]}},

  // 第十一章：四季终章 (43-48) — 略高于第 10，铺垫扩容章
  {id:'c11-01',name:'起雾了',r:6,c:6,types:10,moves:22,preview:2,fog:true,specialCards:{ghost:1,flip:2},objective:{primary:'clear_all',bonus:[{type:'moves_left',min:2,star:2},{type:'max_combo',min:2,star:3}]}},
  {id:'c11-02',name:'白菜垄',r:6,c:6,types:11,moves:22,preview:2,specialCards:{seed:2,chain:1,pest:1,locked:1},objective:{primary:'clear_all',bonus:[{type:'match_crop',crop:'cabbage',min:2,star:2},{type:'moves_left',min:2,star:3}]}},
  {id:'c11-03',name:'葡萄藤雾',r:6,c:6,types:12,moves:22,preview:2,fog:true,specialCards:{flip:2,timer:1,ghost:1},objective:{primary:'clear_all',bonus:[{type:'match_crop',crop:'grape',min:1,star:2},{type:'moves_left',min:2,star:3}]}},
  {id:'c11-04',name:'万象齐发',r:6,c:6,types:12,moves:22,preview:2,specialCards:{flip:2,seed:1,chain:1,pest:1,locked:1},mines:1,objective:{primary:'clear_all',bonus:[{type:'no_mine_hit',star:2},{type:'max_combo',min:2,star:3}]}},
  {id:'c11-05',name:'深雾终章',r:6,c:6,types:12,moves:22,preview:2,fog:true,specialCards:{ghost:1,timer:1,flip:2,chain:1},mines:1,objective:{primary:'clear_all',bonus:[{type:'no_mistake',star:2},{type:'no_mine_hit',star:3}]}},
  {id:'c11-06',name:'Boss：丰收终章',r:6,c:6,types:12,moves:24,preview:2,fog:true,specialCards:{flip:2,seed:1,chain:1,pest:1,timer:1},mines:1,objective:{primary:'clear_all',bonus:[{type:'max_combo',min:2,star:2},{type:'moves_left',min:2,star:3}]}},

  // 第十二章：扩容新园 (49-54) — 更大棋盘 + 新作物牌组
  {id:'c12-01',name:'黄瓜季',r:6,c:9,types:14,moves:28,preview:2,specialCards:{ghost:1,timer:1,flip:2},objective:{primary:'clear_all',bonus:[{type:'match_crop',crop:'cucumber',min:2,star:2},{type:'moves_left',min:2,star:3}]}},
  {id:'c12-02',name:'蘑菇林',r:6,c:9,types:15,moves:28,preview:2,specialCards:{flip:2,seed:1,ghost:1},objective:{primary:'clear_all',bonus:[{type:'match_crop',crop:'mushroom',min:2,star:2},{type:'max_combo',min:2,star:3}]}},
  {id:'c12-03',name:'大蒜田',r:6,c:10,types:16,moves:30,preview:2,specialCards:{locked:2,chain:1,timer:1},mines:1,objective:{primary:'clear_all',bonus:[{type:'match_crop',crop:'garlic',min:2,star:2},{type:'no_mistake',star:3}]}},
  {id:'c12-04',name:'桃园飘香',r:7,c:9,types:17,moves:32,preview:2,fog:true,specialCards:{flip:2,pest:1,ghost:1},mines:1,objective:{primary:'clear_all',bonus:[{type:'match_crop',crop:'peach',min:2,star:2},{type:'moves_left',min:2,star:3}]}},
  {id:'c12-05',name:'柠檬园',r:7,c:9,types:18,moves:32,preview:2,specialCards:{seed:2,chain:1,timer:1,flip:2},mines:1,objective:{primary:'clear_all',bonus:[{type:'match_crop',crop:'lemon',min:2,star:2},{type:'max_combo',min:2,star:3}]}},
  {id:'c12-06',name:'Boss：十八物语',r:7,c:9,types:18,moves:34,preview:2,fog:true,specialCards:{flip:2,seed:1,chain:1,pest:1,timer:1,ghost:1},mines:1,objective:{primary:'clear_all',bonus:[{type:'match_crop',crop:'radish',min:2,star:2},{type:'moves_left',min:2,star:3}]}},
];

const CHAPTERS=[
  {start:0,end:3,name:'新手农场'},
  {start:4,end:6,name:'进阶田园'},
  {start:7,end:10,name:'繁茂田野'},
  {start:11,end:13,name:'高手牧场'},
  {start:14,end:16,name:'大师农庄'},
  {start:17,end:19,name:'终极挑战'},
  {start:20,end:24,name:'疯狂收获'},
  {start:25,end:29,name:'极限之巅'},
  {start:30,end:35,name:'新作物园'},
  {start:36,end:41,name:'连锁田野'},
  {start:42,end:47,name:'四季终章'},
  {start:48,end:53,name:'扩容新园'},
];
