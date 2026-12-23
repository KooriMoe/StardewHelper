/* checkup-guides.js
 * Story quest list and golden walnut directions used by stardew-checkup.js.
 * Quest names and goals are the game's own zh-CN text; walnut rules and drop rates were checked against game version 1.6.15.
 */
(function (root) {
	"use strict";

	// The game writes "questComplete_<id>" when most quests finish. Quests that it silently removes instead
	// are recognized by the mail flag or event they leave behind:
	//   mail / event: evidence of completion, farm: check the host's mail instead of the player's own
	//   depth: mine level that finishes the quest, letter: mail that offers the quest, start: how to get it
	//   only: "standard" or "meadowlands" farm, host: host player only, optional: listed only once started or finished
	var quests = [
		{ id: "9", name: "介绍", goal: "跟镇上的所有人打招呼。", start: "开局自动获得" },
		{ id: "6", name: "开始", goal: "播种并收割防风草。", start: "打开农舍里的礼物盒", only: "standard" },
		{ id: "7", name: "养殖动物", goal: "建造一个鸡舍。", start: "完成“开始”", only: "standard", host: true },
		{ id: "132", name: "新手入门", goal: "收获一个鸡下的蛋。", start: "打开农舍里的礼物盒", only: "meadowlands" },
		{ id: "133", name: "喂养动物", goal: "建造筒仓。", start: "完成“新手入门”", only: "meadowlands" },
		{ id: "8", name: "进阶", goal: "达到耕种 1 级，打造一个稻草人。", start: "完成开局的收获任务" },
		{ id: "25", name: "交友指南", goal: "给某个人一份礼物。", start: "完成“介绍”" },
		{ id: "13", name: "前往沙滩", goal: "在下午 5 点之前抵达镇子南方的沙滩。", event: ["739330"], letter: "spring_2_1" },
		{ id: "26", name: "“老鼠肆虐”", goal: "调查社区活动中心。", mail: ["seenJunimoNote", "JojaMember"], start: "第 5 天起，晴天 8:00–13:00 进入小镇" },
		{ id: "1", name: "会见法师", goal: "进入法师塔。", letter: "wizardJunimoNote", start: "查看社区中心的献祭卷轴后等法师来信" },
		{ id: "14", name: "探索矿场", goal: "到达矿井的 5 层。", depth: 5, start: "第一次进入矿井" },
		{ id: "17", name: "矿场深处", goal: "在矿场中达到 40 层。", depth: 40, start: "完成“探索矿场”" },
		{ id: "18", name: "深入地底？", goal: "抵达矿场地底（120 层）。", depth: 120, start: "完成“矿场深处”" },
		{ id: "15", name: "入门（一）", goal: "击杀 10 只史莱姆。", letter: "guildQuest", start: "探索矿井后等探险家公会来信" },
		{ id: "16", name: "入门（二）", goal: "进入探险家公会。", mail: ["guildMember"], start: "完成“入门（一）”" },
		{ id: "11", name: "开始铸造", goal: "打造一个熔炉。", start: "捡到铜矿石后的早晨，克林特来访" },
		{ id: "12", name: "打铁", goal: "使用熔炉打出一个铜锭。", start: "完成“开始铸造”" },
		{ id: "23", name: "考古发现（一）", goal: "去博物馆拜访冈瑟。", event: ["0"], start: "第一次找到古物" },
		{ id: "24", name: "考古发现（二）", goal: "向博物馆捐献一个古物或矿石。", mail: ["somethingWasDonated"], start: "带着可捐赠的物品拜访冈瑟" },
		{ id: "19", name: "头骨钥匙", goal: "寻找头骨钥匙的用途：打开沙漠里的骷髅洞穴。", mail: ["HasUnlockedSkullDoor"], start: "打开矿井 120 层的宝箱" },
		{ id: "20", name: "齐先生的挑战", goal: "到达骷髅洞穴的第 25 层。", mail: ["QiChallengeComplete"], letter: "skullCave", start: "打开骷髅洞穴的门后等来信" },
		{ id: "2", name: "神秘的齐（一）", goal: "在火车站台的箱子里留下一个彩虹贝壳。", mail: ["TH_Railroad"], start: "把电池组放进巴士站左侧隧道里的加密箱" },
		{ id: "3", name: "神秘的齐（二）", goal: "将 10 个甜菜放在刘易斯镇长的冰箱中。", mail: ["TH_MayorFridge"], start: "完成“神秘的齐（一）”" },
		{ id: "4", name: "神秘的齐（三）", goal: "把太阳精华交给沙漠里的沙之巨龙。", mail: ["TH_SandDragon"], start: "完成“神秘的齐（二）”" },
		{ id: "5", name: "神秘的齐（四）", goal: "检查你房子旁边的木材堆，获得会员卡。", mail: ["TH_LumberPile"], start: "完成“神秘的齐（三）”" },
		{ id: "31", name: "冬日谜团", goal: "找到模糊的身影：检查小镇游乐场旁的灌木丛。", mail: ["HasMagnifyingGlass"], start: "冬季 6:00–16:00 从农场进入巴士站" },
		{ id: "28", name: "暗黑护身符", goal: "进入下水道，询问科罗布斯有关暗黑护身符的事情。", mail: ["krobusUnseal"], start: "社区中心或 Joja 路线完成后进入铁路" },
		{ id: "27", name: "哥布林问题", goal: "把虚空蛋黄酱送给女巫沼泽的哥布林。", mail: ["henchmanGone"], start: "在女巫沼泽跟哥布林对话" },
		{ id: "29", name: "奇怪纸条", goal: "将“沨唐酱”（枫糖浆）带到秘密森林，6:00–19:00。", event: ["2120303"], start: "阅读秘密纸条 #23" },
		{ id: "30", name: "秘文纸条", goal: "到达骷髅洞穴第 100 层。", mail: ["qiCave"], start: "阅读秘密纸条 #10" },
		{ id: "21", name: "玛妮的请求", goal: "9:00–17:00 带一个山洞萝卜到玛妮的店铺。", event: ["92"], start: "玛妮 3 心，早晨走出农舍" },
		{ id: "22", name: "砂锅鱼", goal: "晚上 7 点带着一条大嘴鲈鱼前往乔迪的家。", event: ["94", "95"], start: "乔迪 4 心，周一早晨走出农舍" },
		{ id: "134", name: "大树桩", goal: "用 100 块硬木修复煤矿森林的大树桩。", mail: ["raccoonMovedIn"], farm: true, start: "大树被刮倒后，检查树桩" },
		{ id: "130", name: "海盗的妻子", goal: "帮贝啼找回她丈夫的纪念品。", mail: ["birdieQuestFinished"], start: "在姜岛西部跟贝啼对话" },
		{ id: "100", name: "罗宾丢失的斧子", goal: "找到罗宾丢失的斧子：煤矿森林，下水道入口附近。", letter: "spring_11_1" },
		{ id: "101", name: "乔迪的请求", goal: "带给乔迪一株花椰菜。", letter: "spring_19_1" },
		{ id: "102", name: "镇长的“短裤”", goal: "从玛妮的房间找回刘易斯的紫色短裤并交还。", letter: "summer_3_1" },
		{ id: "103", name: "潘姆渴了", goal: "带给潘姆一瓶淡啤酒。", letter: "summer_14_1" },
		{ id: "104", name: "作物研究", goal: "带给德米特里厄斯一个甜瓜。", letter: "summer_20_1" },
		{ id: "105", name: "膝盖疗养", goal: "带给乔治一个辣椒。", letter: "summer_25_1" },
		{ id: "106", name: "讨牛欢心", goal: "带给玛妮一捆苋菜。", letter: "fall_3_1" },
		{ id: "107", name: "黑莓篮子", goal: "在边远森林找到莱纳斯的篮子并归还。", letter: "fall_8_1" },
		{ id: "108", name: "雕刻南瓜", goal: "带给卡洛琳一个南瓜。", letter: "fall_19_1" },
		{ id: "109", name: "捕条鱿鱼", goal: "带给威利一条鱿鱼。", letter: "winter_2_1" },
		{ id: "110", name: "克林特的努力", goal: "带给艾米丽一个紫水晶。", letter: "winter_6_1" },
		{ id: "111", name: "黑暗试剂", goal: "带给法师一个虚空精华。", letter: "winter_12_1" },
		{ id: "112", name: "克林特的小忙", goal: "带给克林特一个铁锭。", letter: "winter_17_1" },
		{ id: "113", name: "罗宾的请求", goal: "带给罗宾 10 块硬木。", letter: "winter_21_1" },
		{ id: "114", name: "烩鱼汤", goal: "带给格斯一条青花鱼。", letter: "winter_26_1" },
		{ id: "115", name: "新鲜水果", goal: "带给艾米丽一个杏子。", letter: "spring_6_2" },
		{ id: "116", name: "奶奶的礼物", goal: "带给艾芙琳一根韭葱。", letter: "spring_15_2" },
		{ id: "117", name: "皮埃尔的布告", goal: "带给皮埃尔一份生鱼片。", letter: "spring_21_2" },
		{ id: "118", name: "水产调查", goal: "带给德米特里厄斯一条河豚。", letter: "summer_6_2" },
		{ id: "119", name: "士兵的星星", goal: "带给肯特一个杨桃。", letter: "summer_15_2" },
		{ id: "120", name: "镇长的需求", goal: "带给镇长刘易斯一瓶松露油。", letter: "summer_21_2" },
		{ id: "121", name: "征集：龙虾", goal: "带给格斯一只龙虾。", letter: "fall_6_2" },
		{ id: "122", name: "潘姆需要电池", goal: "带给潘姆一个电池组。", letter: "fall_19_2" },
		{ id: "123", name: "力量法杖", goal: "带给法师一个铱锭。", letter: "winter_5_2" },
		{ id: "124", name: "捕捞蛇齿单线鱼", goal: "带给威利一条蛇齿单线鱼。", letter: "winter_13_2" },
		{ id: "125", name: "异域饮品", goal: "带给格斯一个椰子。", letter: "winter_19_2" },
		{ id: "126", name: "妻子的差事", goal: "给艾米丽带 200 份纤维。", mail: ["emilyFiber"], optional: true },
		{ id: "127", name: "海莉的蛋糕竞走赛", goal: "在一个阳光明媚的早晨，带一个巧克力蛋糕到镇上去。", event: ["6184644"], optional: true }
	];

	var GEMS = { "60": "绿宝石", "62": "海蓝宝石", "64": "红宝石", "66": "紫水晶", "68": "黄水晶" };
	var BIRDIE_STEPS = [
		["864", "战争纪念物", "肯特"],
		["865", "美食家番茄盐", "格斯"],
		["866", "星露谷玫瑰", "桑迪（沙漠绿洲商店）"],
		["867", "高级电视遥控器", "乔治"],
		["868", "极寒碎片", "法师"],
		["869", "蠕动蚯蚓", "威利"],
		["870", "海盗项链", "贝啼"]
	];

	function birdie(save) {
		var chain = BIRDIE_STEPS.map(function (s) { return s[1] + " → " + s[2]; }).join("；");
		var next = BIRDIE_STEPS.filter(function (s) { return s[0] === save.birdieItem; })[0];
		if (next) {
			return ["下一步：把" + next[1] + "交给" + next[2] + "。", "全部步骤：" + chain + "。"];
		}
		return ["去姜岛西部海边的小屋找贝啼接任务，再依次送出换来的物品：", chain + "。"];
	}

	function darts(save) {
		return ["海盗只在偶数日、岛上不下雨时出现，20:00 以后进海盗湾的洞穴，跟飞镖伙计对话。",
			"把 301 分正好减到 0 才算赢。三局分别限 20、15、10 镖，每赢一局得 1 颗；下一局限 " + [20, 15, 10][Math.min(save.dartsWon, 2)] + " 镖。"];
	}

	function shrine(save) {
		var lines = ["岛上下雨时，会有一只宝石鸟出现在东、南、西、北其中一处，靠近它就会掉下宝石。"];
		if (save.gems) {
			lines.push("这个存档的答案：" + [["north", "北"], ["east", "东"], ["south", "南"], ["west", "西"]].map(function (d) {
				var gem = save.gems[d[0]];
				return d[1] + "侧底座放" + GEMS[gem.need] + (gem.placed ? "（已放好）" : "");
			}).join("，") + "。");
		} else {
			lines.push("在哪个方向捡到的宝石，就放到神庙同方向的底座上。");
		}
		return lines;
	}

	// Donation slots 0-5 are the large skeleton, 6-8 the snake.
	function fossils(slots) {
		return function (save) {
			var lines = [];
			slots.forEach(function (slot) {
				var missing = slot[0].filter(function (n) { return !save.donated[n]; }).length;
				if (missing > 0) {
					lines.push("还缺" + slot[1] + (slot[0].length > 1 ? " ×" + missing : "") + "：" + slot[2]);
				}
			});
			return lines.concat("集齐后在办事处捐给蜗牛教授。");
		};
	}

	function gourmand(order, crop) {
		return function (save) {
			var wait = order - save.gourmandDone;
			return ["在姜岛农场种" + crop + "，成熟后先别收，去农场东边洞穴跟饕餮青蛙对话。" +
				(wait > 0 ? "要先完成前 " + order + " 个请求。" : "")];
		};
	}

	function scrap(num, where) {
		return function (save) {
			return [(save.scraps[1000 + num] ? "" : "先找到并阅读日记残页 #" + num + "，否则挖不出来。") + where];
		};
	}

	function bush(id, where) {
		return { id: id, num: 1, name: "摇晃灌木", how: [where] };
	}
	function dig(id, where) {
		return { id: id, num: 1, name: "用锄头挖", how: [where] };
	}

	// type "limited" is counted in limitedNutDrops, "coconut" has its own flag, everything else is in collectedNutTracker.
	var walnuts = [
		{ area: "姜岛南部与东部丛林", items: [
			bush("Bush_IslandSouth_31_5", "从姜岛北部楼梯东边的隐藏小路进入 (31,5)。"),
			bush("Bush_IslandEast_17_37", "丛林中央空地 (17,37)。"),
			{ id: "TreeNut", num: 1, name: "雷欧树屋里的树", how: ["走进雷欧的树屋，用斧头砍屋里的树。"] },
			{ id: "BananaShrine", num: 3, name: "香蕉神龛", how: ["把一根香蕉放到丛林里的神龛上，等大猩猩来取。"] },
			bush("Bush_IslandShrine_23_34", "宝石鸟神庙那张地图的南侧边缘 (23,34)。"),
			{ id: "IslandShrinePuzzle", num: 5, name: "宝石鸟神庙", how: shrine }
		] },
		{ area: "姜岛北部", items: [
			bush("Bush_IslandNorth_9_84", "码头上来的楼梯西边，树林中的隐蔽空地 (9,84)。"),
			bush("Bush_IslandNorth_20_26", "火山前西侧树林中的隐蔽空地 (20,26)。"),
			bush("Bush_IslandNorth_56_27", "火山前东侧的椰子树后面 (56,27)。"),
			bush("Bush_IslandNorth_4_42", "挖掘场上方的草地 (4,42)。"),
			bush("Bush_IslandNorth_45_38", "办事处上方的草地 (45,38)。"),
			bush("Bush_IslandNorth_47_40", "办事处上方的草地 (47,40)。"),
			bush("Bush_IslandNorth_13_33", "从火山入口的秘密通道到达的河边 (13,33)。"),
			bush("Bush_IslandNorth_5_30", "从火山入口的秘密通道到达的河边 (5,30)。"),
			dig("Buried_IslandNorth_19_39", "挖掘场楼梯顶端，一圈小石头中间 (19,39)。"),
			dig("Buried_IslandNorth_19_13", "火山西侧悬崖边，一圈小石头中间 (19,13)。"),
			dig("Buried_IslandNorth_57_79", "东南角草地中的沙地，一圈小石头中间 (57,79)。"),
			dig("Buried_IslandNorth_54_21", "火山东侧边缘，岩石与植物之间 (54,21)。"),
			dig("Buried_IslandNorth_42_77", "码头楼梯东北方的深色草地，两丛长草之间 (42,77)。"),
			dig("Buried_IslandNorth_62_54", "码头与办事处之间小路的东北角，略微隆起的沙地 (62,54)。"),
			dig("Buried_IslandNorth_26_81", "码头楼梯西边的弯树下，一圈小石头中间 (26,81)。"),
			{ id: "TreeNutShot", num: 1, name: "棕榈树上的核桃", how: ["火山东侧的棕榈树上能看到一颗核桃，用弹弓朝它射击 (58,10)。"] },
			{ id: "Island_N_BuriedTreasureNut", type: "limited", num: 1, name: "日记残页 #10 的宝藏",
				how: scrap(10, "用锄头挖火山入口西南方的弯树旁 (27,28)。") }
		] },
		{ area: "姜岛办事处", items: [
			{ id: "IslandLeftPlantRestored", num: 1, name: "岛屿调查：紫色花", how: ["在办事处回答岛屿调查，答案是 22。答错要等第二天再答。"] },
			{ id: "IslandRightPlantRestored", num: 1, name: "岛屿调查：紫色海星", how: ["在办事处回答岛屿调查，答案是 18。答错要等第二天再答。"] },
			{ id: "IslandCenterSkeletonRestored", num: 6, name: "大型动物骨架", how: fossils([
				[[5], "颅骨化石", "让克林特敲开金色椰子。"],
				[[4], "脊柱化石", "修好挖掘场的桥后，在姜岛北部钓鱼。"],
				[[0, 2], "腿骨化石", "敲碎挖掘场的骨头石，几率 10%。"],
				[[1], "肋骨化石", "敲碎挖掘场的骨头石，几率约 1.5%。"],
				[[3], "尾巴化石", "修好挖掘场的桥后，在姜岛北部淘金，几率 20%。"]
			]) },
			{ id: "IslandSnakeRestored", num: 3, name: "蛇骨架", how: fossils([
				[[8], "蛇头骨", "在姜岛西部钓鱼，或挖姜岛的远古斑点。"],
				[[6, 7], "蛇脊椎骨", "挖姜岛西部的远古斑点；敲石头、打怪约 1%，敲贝壳石 2.5%。"]
			]) },
			{ id: "IslandBatRestored", num: 1, name: "蝙蝠木乃伊", how: ["在火山里敲普通石头掉落，几率约 0.5%，捐给办事处。"] },
			{ id: "IslandFrogRestored", num: 1, name: "青蛙木乃伊", how: ["割姜岛丛林里的杂草掉落，捐给办事处。救出蜗牛教授后第一只的几率是 10%。"] }
		] },
		{ area: "姜岛西部", items: [
			bush("Bush_IslandWest_104_3", "地图东北部，穿过茂密树林的隐藏小路尽头 (104,3)。"),
			bush("Bush_IslandWest_31_24", "老虎史莱姆区域的桃花心木后面 (31,24)。"),
			bush("Bush_IslandWest_38_56", "贝啼小屋西边，池塘旁的棕榈树后面 (38,56)。"),
			bush("Bush_IslandWest_75_29", "农舍上方的树前 (75,29)。"),
			bush("Bush_IslandWest_64_30", "河西侧的高地，从老虎史莱姆处沿小路逆时针走 (64,30)。"),
			bush("Bush_IslandWest_54_18", "老虎史莱姆与吊桥之间的小路旁，被茂密树林遮住 (54,18)。"),
			bush("Bush_IslandWest_25_30", "核桃门东南方的墙边 (25,30)。"),
			bush("Bush_IslandWest_15_3", "经过核桃门后沿海岸线往北 (15,3)。"),
			bush("Bush_CaptainRoom_2_4", "从左侧走进沉船，在船舱里 (2,4)。"),
			dig("Buried_IslandWest_21_81", "西南海岸的深色沙地，圆形凹痕之间 (21,81)。"),
			dig("Buried_IslandWest_62_76", "农场南边的杂物堆里，蓝色海星之间 (62,76)。"),
			dig("Buried_IslandWest_39_24", "老虎史莱姆区域，两丛长草之间 (39,24)。"),
			dig("Buried_IslandWest_88_14", "东北角草地，会动的草之间 (88,14)。"),
			dig("Buried_IslandWest_43_74", "潮池旁，蓝色和黄色海星之间 (43,74)；先敲掉挡路的巨石。"),
			dig("Buried_IslandWest_30_75", "潮池之间的 X 标记处 (30,75)。"),
			{ id: "Island_W_BuriedTreasureNut", type: "limited", num: 1, name: "日记残页 #4 的宝藏",
				how: scrap(4, "用锄头挖贝啼小屋北边海滩上的两丛灌木之间 (18,42)。") },
			{ id: "Island_W_BuriedTreasureNut2", type: "limited", num: 1, name: "日记残页 #6 的宝藏",
				how: scrap(6, "用锄头挖农场东南角海滩的墙边 (104,74)。") },
			{ id: "IslandWestCavePuzzle", num: 3, name: "音乐水晶洞穴", how: ["进入吊桥北边的隐藏洞穴，按水晶亮起的顺序敲回去。顺序逐轮变长，最长 7 个音。"] },
			{ id: "SandDuggy", num: 1, name: "沙地掘地虫", how: ["掘地虫会躲开身边 2 格内的人。用物品堵住其他洞，等它冒头时用工具敲它。"] },
			{ id: "TigerSlimeNut", type: "limited", num: 1, name: "老虎史莱姆", how: ["一次清光老虎史莱姆区域，最后一只会掉核桃。"] },
			{ id: "Birdie", type: "limited", num: 5, name: "海盗的妻子", how: birdie }
		] },
		{ area: "姜岛农场", items: [
			{ id: "IslandGourmand1", num: 5, name: "饕餮青蛙：甜瓜", how: gourmand(0, "甜瓜") },
			{ id: "IslandGourmand2", num: 5, name: "饕餮青蛙：小麦", how: gourmand(1, "小麦") },
			{ id: "IslandGourmand3", num: 5, name: "饕餮青蛙：蒜", how: gourmand(2, "蒜") },
			{ id: "IslandFarming", type: "limited", num: 5, name: "收获作物", how: ["在姜岛收获作物，每次有 5% 几率。小麦这类长得快的作物最省时间。"] },
			{ id: "MusselStone", type: "limited", num: 5, name: "贝壳石", how: ["用镐敲碎农场南边海滩上的贝壳石，每块有 10% 几率。每天都会补充。"] }
		] },
		{ area: "海盗湾（姜岛东南）", items: [
			dig("Buried_IslandSouthEast_25_17", "星星形水池东北方，黄色海星之间 (25,17)。"),
			dig("Buried_IslandSouthEastCave_36_26", "洞穴里，码头对面的木桶之间 (36,26)。"),
			{ id: "StardropPool", num: 1, name: "星星形水池", how: ["在星星形的水池里钓鱼，第一竿就是核桃。"] },
			{ id: "Mermaid", num: 5, name: "美人鱼谜题", how: ["下雨天美人鱼才会出现。在海滩上从左到右放 5 个长笛块，分别点 0、9、7、3、5 下调音，再从左到右走过去。"] },
			{ id: "Darts", type: "limited", num: 3, name: "海盗飞镖", how: darts }
		] },
		{ area: "火山", items: [
			bush("Bush_Caldera_28_36", "火山顶（10 层）南侧边缘 (28,36)。"),
			bush("Bush_Caldera_9_34", "火山顶（10 层）南侧边缘 (9,34)。"),
			{ id: "VolcanoNormalChest", type: "limited", num: 1, name: "普通宝箱", how: ["打开火山里的任意普通宝箱，第一个必得。"] },
			{ id: "VolcanoRareChest", type: "limited", num: 1, name: "稀有宝箱", how: ["打开火山里的任意稀有宝箱，第一个必得。"] },
			{ id: "VolcanoBarrel", type: "limited", num: 5, name: "木桶", how: ["打破火山里的木桶，每个有 10% 几率。"] },
			{ id: "VolcanoMining", type: "limited", num: 5, name: "采矿", how: ["敲碎火山里的石头，每块有 3% 几率。"] },
			{ id: "VolcanoMonsterDrop", type: "limited", num: 5, name: "怪物", how: ["消灭火山里的怪物，每只有 5% 几率。"] }
		] },
		{ area: "全岛", items: [
			{ id: "IslandFishing", type: "limited", num: 5, name: "钓鱼", how: ["在姜岛任意水域钓鱼，每竿有 15% 几率。"] },
			{ id: "GoldenCoconut", type: "coconut", num: 1, name: "金色椰子", how: ["把第一个金色椰子交给克林特敲开，必得。摇姜岛的棕榈树、挖远古斑点都可能掉落。"] }
		] }
	];

	root.CheckupGuides = { quests: quests, walnuts: walnuts };
}(window));
