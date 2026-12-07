window.QUESTION_BANK = [
  {
    "id": 1,
    "topic": "Whole Numbers",
    "question": "On the 1st day of a school camp, there were 396 children. 27 boys left the camp on the 2nd day. If there were 2 times as many boys as girls who remained at the camp, how many boys were there on the 1st day of the camp?",
    "answer": "273 boys",
    "model": "bar-change",
    "hint": "1st find how many children remained. Split that total into 2 equal units for boys and 1 equal unit for girls, then restore the boys who left.",
    "questionZh": "在学校营地的第1天，有396名儿童。第2天，有27名男孩离开了营地。若留在营地的男孩人数是女孩人数的2倍，那么营地第1天有多少名男孩？",
    "hintZh": "第1步，求还剩多少名儿童。把该总数分成男孩的2个相等单位和女孩的1个相等单位，再把离开的男孩人数加回去。",
    "solution": {
      "en": {
        "strategy": "Find the children who stayed, split them into boys and girls, then add back the boys who left.",
        "steps": [
          {
            "title": "Draw a model",
            "text": "Draw 2 units for the boys who stayed and 1 unit for the girls. Add a small part of 27 for the boys who left."
          },
          {
            "title": "Find the children who stayed",
            "text": "27 boys left the camp, so take them away. 396 − 27 = 369 children stayed."
          },
          {
            "title": "Find 1 unit",
            "text": "Boys and girls who stayed make 2 + 1 = 3 units. 3 units → 369, so 1 unit → 369 ÷ 3 = 123."
          },
          {
            "title": "Find the boys on the 1st day",
            "text": "The boys who stayed are 2 units. 2 × 123 = 246. Add the 27 who left: 246 + 27 = 273."
          },
          {
            "title": "Check",
            "text": "Girls = 123. 273 + 123 = 396 children on the 1st day. 273 − 27 = 246, which is 2 × 123."
          }
        ],
        "answerCheck": "273 boys"
      },
      "zh-Hans": {
        "strategy": "先求留下的儿童人数，再分成男孩和女孩，最后加回离开的男孩。",
        "steps": [
          {
            "title": "画模型",
            "text": "留下的男孩画2份，女孩画1份。男孩那里再加上离开的27人。"
          },
          {
            "title": "求留下的儿童",
            "text": "有27名男孩离开了，所以要减去。396 − 27 = 369名儿童留下。"
          },
          {
            "title": "求1份",
            "text": "留下的男孩和女孩共2 + 1 = 3份。3份 → 369，所以1份 → 369 ÷ 3 = 123。"
          },
          {
            "title": "求第1天的男孩",
            "text": "留下的男孩是2份。2 × 123 = 246。加上离开的27人：246 + 27 = 273。"
          },
          {
            "title": "检查",
            "text": "女孩 = 123。273 + 123 = 396，正是第1天的儿童人数。273 − 27 = 246，是123的2倍。"
          }
        ],
        "answerCheck": "答案：273名男孩。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 42,
      "sourceMethod": "Printed method: before/after comparison bar model; remove the departing boys, partition those remaining as boys:girls = 2:1, then restore the removed boys. Discrepancy with canonical data: none.",
      "en": {
        "viewBox": "0 0 680 300",
        "svg": "<text x=\"24\" y=\"28\" fill=\"#1d2939\" font-size=\"16\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"700\">Day 1</text><text x=\"24\" y=\"48\" fill=\"#667085\" font-size=\"12\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">After 27 leave</text><text x=\"30\" y=\"85\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">Boys</text><rect x=\"120\" y=\"65\" width=\"75\" height=\"28\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"195\" y=\"65\" width=\"75\" height=\"28\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"270\" y=\"65\" width=\"75\" height=\"28\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"345\" y=\"65\" width=\"60\" height=\"28\" fill=\"#fef0c7\" stroke=\"#f79009\" rx=\"3\" stroke-dasharray=\"4 3\"/><text x=\"375\" y=\"84\" fill=\"#f79009\" font-size=\"11\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">27 leave</text><text x=\"30\" y=\"155\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">Girls</text><rect x=\"120\" y=\"135\" width=\"75\" height=\"28\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><text x=\"30\" y=\"120\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">Boys</text><rect x=\"120\" y=\"100\" width=\"75\" height=\"28\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"195\" y=\"100\" width=\"75\" height=\"28\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><path d=\"M 120 180 v 6 H 345 v -6\" stroke=\"#667085\" fill=\"none\" stroke-width=\"1.2\"/><text x=\"232.5\" y=\"200\" fill=\"#667085\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">3 equal parts = 369</text><path d=\"M 120 94 v -6 H 195 v 6\" stroke=\"#667085\" fill=\"none\" stroke-width=\"1.2\"/><text x=\"157.5\" y=\"82\" fill=\"#667085\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">remaining boys = 246</text><path d=\"M 270 94 v -6 H 345 v 6\" stroke=\"#667085\" fill=\"none\" stroke-width=\"1.2\"/><text x=\"307.5\" y=\"82\" fill=\"#667085\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">1 part = 123</text><line x1=\"405\" y1=\"115\" x2=\"520\" y2=\"115\" stroke=\"#1d2939\" stroke-width=\"1.5\"/><path d=\"M 513 111 L 520 115 L 513 119\" stroke=\"#1d2939\" fill=\"none\" stroke-width=\"1.5\"/><text x=\"462.5\" y=\"108\" fill=\"#667085\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">add back 27</text><rect x=\"530\" y=\"94\" width=\"125\" height=\"42\" fill=\"#ffffff\" stroke=\"#1d2939\" rx=\"3\" /><text x=\"592.5\" y=\"120.0\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"600\">? boys on Day 1</text>",
        "alt": "Before-and-after bar model: 27 boys leave a total of 396; the remaining 369 is split into two boys units and one girls unit before restoring 27."
      },
      "zh-Hans": {
        "viewBox": "0 0 680 300",
        "svg": "<text x=\"24\" y=\"28\" fill=\"#1d2939\" font-size=\"16\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"700\">第1天</text><text x=\"24\" y=\"48\" fill=\"#667085\" font-size=\"12\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">离开27人后</text><text x=\"30\" y=\"85\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">男孩</text><rect x=\"120\" y=\"65\" width=\"75\" height=\"28\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"195\" y=\"65\" width=\"75\" height=\"28\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"270\" y=\"65\" width=\"75\" height=\"28\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"345\" y=\"65\" width=\"60\" height=\"28\" fill=\"#fef0c7\" stroke=\"#f79009\" rx=\"3\" stroke-dasharray=\"4 3\"/><text x=\"375\" y=\"84\" fill=\"#f79009\" font-size=\"11\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">离开27人</text><text x=\"30\" y=\"155\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">女孩</text><rect x=\"120\" y=\"135\" width=\"75\" height=\"28\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><text x=\"30\" y=\"120\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">男孩</text><rect x=\"120\" y=\"100\" width=\"75\" height=\"28\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"195\" y=\"100\" width=\"75\" height=\"28\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><path d=\"M 120 180 v 6 H 345 v -6\" stroke=\"#667085\" fill=\"none\" stroke-width=\"1.2\"/><text x=\"232.5\" y=\"200\" fill=\"#667085\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">3个等份 = 369</text><path d=\"M 120 94 v -6 H 195 v 6\" stroke=\"#667085\" fill=\"none\" stroke-width=\"1.2\"/><text x=\"157.5\" y=\"82\" fill=\"#667085\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">留下的男孩 = 246</text><path d=\"M 270 94 v -6 H 345 v 6\" stroke=\"#667085\" fill=\"none\" stroke-width=\"1.2\"/><text x=\"307.5\" y=\"82\" fill=\"#667085\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">1份 = 123</text><line x1=\"405\" y1=\"115\" x2=\"520\" y2=\"115\" stroke=\"#1d2939\" stroke-width=\"1.5\"/><path d=\"M 513 111 L 520 115 L 513 119\" stroke=\"#1d2939\" fill=\"none\" stroke-width=\"1.5\"/><text x=\"462.5\" y=\"108\" fill=\"#667085\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">加回27人</text><rect x=\"530\" y=\"94\" width=\"125\" height=\"42\" fill=\"#ffffff\" stroke=\"#1d2939\" rx=\"3\" /><text x=\"592.5\" y=\"120.0\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"600\">第1天男孩 ? 人</text>",
        "alt": "前后单位条：396名儿童中离开27名男孩后，369名剩余儿童按男孩2份、女孩1份分配，再加回27。"
      }
    }
  },
  {
    "id": 2,
    "topic": "Whole Numbers",
    "question": "On Monday, Farmer Tom collected 3 times as many eggs as Farmer Jack. On Tuesday, Farmer Tom sold 160 eggs. Farmer Jack then had 2 times as many eggs as Farmer Tom. How many eggs did Farmer Jack have?",
    "answer": "64 eggs",
    "model": "bar-change",
    "hint": "Draw Jack as 2 units, so Tom is 6 units before the sale. After the sale, Tom has 1/2 of Jack's eggs, which is 1 unit. The 160 eggs sold are the units Tom lost.",
    "questionZh": "周一，汤姆农夫收集的鸡蛋数是杰克农夫的3倍。周二，汤姆农夫卖出了160个鸡蛋。此后，杰克农夫拥有的鸡蛋数是汤姆农夫的2倍。杰克农夫有多少个鸡蛋？",
    "hintZh": "卖出前，把杰克画成2个单位，汤姆就是6个单位。卖出后，汤姆的鸡蛋是杰克的1/2，也就是1个单位。卖出的160个鸡蛋就是汤姆少掉的单位。",
    "solution": {
      "en": {
        "strategy": "Cut each unit into smaller units, find 1 small unit from the 160 eggs sold, then find Jack's eggs.",
        "steps": [
          {
            "title": "Draw a model",
            "text": "Tom has 3 units and Jack has 1 unit. Cut each unit into 2 small units. Now Tom has 6 and Jack has 2."
          },
          {
            "title": "See what Tom has left",
            "text": "After the sale, Jack has 2 times as many as Tom. Jack has 2 small units, so Tom has 1 left."
          },
          {
            "title": "Find 1 small unit",
            "text": "Tom sold 6 − 1 = 5 small units. 5 units → 160, so 1 unit → 160 ÷ 5 = 32."
          },
          {
            "title": "Find Jack's eggs",
            "text": "Jack has 2 small units. 2 × 32 = 64."
          },
          {
            "title": "Check",
            "text": "Tom had 6 × 32 = 192, which is 3 × 64. After selling, 192 − 160 = 32. 64 = 2 × 32, which is correct."
          }
        ],
        "answerCheck": "64 eggs"
      },
      "zh-Hans": {
        "strategy": "把每份分成更小的份，用卖出的160个鸡蛋求出1小份，再求杰克农夫的鸡蛋。",
        "steps": [
          {
            "title": "画模型",
            "text": "汤姆农夫有3份，杰克农夫有1份。把每份分成2小份。现在汤姆农夫有6小份，杰克农夫有2小份。"
          },
          {
            "title": "看汤姆农夫剩下多少",
            "text": "卖出后，杰克农夫的鸡蛋是汤姆农夫的2倍。杰克农夫有2小份，所以汤姆农夫剩1小份。"
          },
          {
            "title": "求1小份",
            "text": "汤姆农夫卖出了6 − 1 = 5小份。5份 → 160，所以1份 → 160 ÷ 5 = 32。"
          },
          {
            "title": "求杰克农夫的鸡蛋",
            "text": "杰克农夫有2小份。2 × 32 = 64。"
          },
          {
            "title": "检查",
            "text": "汤姆农夫原有6 × 32 = 192个，是64的3倍。卖出后剩192 − 160 = 32个。64 = 2 × 32，正确。"
          }
        ],
        "answerCheck": "答案：64个鸡蛋。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 42,
      "sourceMethod": "Printed method: transformed before/after bars for Tom and Jack; the sale creates a five-small-unit gap, then Jack occupies two such units. Discrepancy with canonical data: none.",
      "en": {
        "viewBox": "0 0 680 300",
        "svg": "<text x=\"24\" y=\"28\" fill=\"#1d2939\" font-size=\"16\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"700\">Monday</text><text x=\"24\" y=\"48\" fill=\"#667085\" font-size=\"12\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">Tuesday: Tom sells 160</text><text x=\"30\" y=\"90\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">Tom</text><rect x=\"105\" y=\"68\" width=\"90\" height=\"32\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"195\" y=\"68\" width=\"90\" height=\"32\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"285\" y=\"68\" width=\"90\" height=\"32\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><text x=\"30\" y=\"140\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">Jack</text><rect x=\"105\" y=\"118\" width=\"90\" height=\"32\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><path d=\"M 105 58 v -6 H 375 v 6\" stroke=\"#667085\" fill=\"none\" stroke-width=\"1.2\"/><text x=\"240.0\" y=\"46\" fill=\"#667085\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">3 equal large parts</text><line x1=\"30\" y1=\"170\" x2=\"650\" y2=\"170\" stroke=\"#98a2b3\" stroke-dasharray=\"5 4\"/><text x=\"30\" y=\"202\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">Tom</text><rect x=\"105\" y=\"180\" width=\"38\" height=\"30\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"143\" y=\"180\" width=\"38\" height=\"30\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"181\" y=\"180\" width=\"38\" height=\"30\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"219\" y=\"180\" width=\"38\" height=\"30\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"257\" y=\"180\" width=\"38\" height=\"30\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"295\" y=\"180\" width=\"38\" height=\"30\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><text x=\"30\" y=\"252\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">Jack</text><rect x=\"105\" y=\"230\" width=\"38\" height=\"30\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"143\" y=\"230\" width=\"38\" height=\"30\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><path d=\"M 181 220 v 6 H 371 v -6\" stroke=\"#667085\" fill=\"none\" stroke-width=\"1.2\"/><text x=\"276.0\" y=\"240\" fill=\"#667085\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">160 = 5 small units</text><text x=\"412\" y=\"201\" fill=\"#667085\" font-size=\"12\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">split to small units</text><text x=\"105\" y=\"286\" fill=\"#7f56d9\" font-size=\"12\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">1 small unit = 32</text><path d=\"M 105 225 v -6 H 181 v 6\" stroke=\"#667085\" fill=\"none\" stroke-width=\"1.2\"/><text x=\"143.0\" y=\"213\" fill=\"#667085\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">Jack = 2 small units</text><line x1=\"190\" y1=\"245\" x2=\"420\" y2=\"245\" stroke=\"#1d2939\" stroke-width=\"1.5\"/><path d=\"M 413 241 L 420 245 L 413 249\" stroke=\"#1d2939\" fill=\"none\" stroke-width=\"1.5\"/><rect x=\"435\" y=\"224\" width=\"92\" height=\"42\" fill=\"#ffffff\" stroke=\"#1d2939\" rx=\"3\" /><text x=\"481.0\" y=\"250.0\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"600\">? eggs</text>",
        "alt": "Tom and Jack bars show Tom as three large parts on Monday, then a 160-egg five-small-unit change and Jack as two small units."
      },
      "zh-Hans": {
        "viewBox": "0 0 680 300",
        "svg": "<text x=\"24\" y=\"28\" fill=\"#1d2939\" font-size=\"16\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"700\">周一</text><text x=\"24\" y=\"48\" fill=\"#667085\" font-size=\"12\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">周二：Tom卖出160个</text><text x=\"30\" y=\"90\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">Tom</text><rect x=\"105\" y=\"68\" width=\"90\" height=\"32\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"195\" y=\"68\" width=\"90\" height=\"32\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"285\" y=\"68\" width=\"90\" height=\"32\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><text x=\"30\" y=\"140\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">Jack</text><rect x=\"105\" y=\"118\" width=\"90\" height=\"32\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><path d=\"M 105 58 v -6 H 375 v 6\" stroke=\"#667085\" fill=\"none\" stroke-width=\"1.2\"/><text x=\"240.0\" y=\"46\" fill=\"#667085\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">3个相等大份</text><line x1=\"30\" y1=\"170\" x2=\"650\" y2=\"170\" stroke=\"#98a2b3\" stroke-dasharray=\"5 4\"/><text x=\"30\" y=\"202\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">Tom</text><rect x=\"105\" y=\"180\" width=\"38\" height=\"30\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"143\" y=\"180\" width=\"38\" height=\"30\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"181\" y=\"180\" width=\"38\" height=\"30\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"219\" y=\"180\" width=\"38\" height=\"30\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"257\" y=\"180\" width=\"38\" height=\"30\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"295\" y=\"180\" width=\"38\" height=\"30\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><text x=\"30\" y=\"252\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">Jack</text><rect x=\"105\" y=\"230\" width=\"38\" height=\"30\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"143\" y=\"230\" width=\"38\" height=\"30\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><path d=\"M 181 220 v 6 H 371 v -6\" stroke=\"#667085\" fill=\"none\" stroke-width=\"1.2\"/><text x=\"276.0\" y=\"240\" fill=\"#667085\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">160 = 5个小份</text><text x=\"412\" y=\"201\" fill=\"#667085\" font-size=\"12\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">拆成小份</text><text x=\"105\" y=\"286\" fill=\"#7f56d9\" font-size=\"12\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">1小份 = 32</text><path d=\"M 105 225 v -6 H 181 v 6\" stroke=\"#667085\" fill=\"none\" stroke-width=\"1.2\"/><text x=\"143.0\" y=\"213\" fill=\"#667085\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">Jack = 2个小份</text><line x1=\"190\" y1=\"245\" x2=\"420\" y2=\"245\" stroke=\"#1d2939\" stroke-width=\"1.5\"/><path d=\"M 413 241 L 420 245 L 413 249\" stroke=\"#1d2939\" fill=\"none\" stroke-width=\"1.5\"/><rect x=\"435\" y=\"224\" width=\"92\" height=\"42\" fill=\"#ffffff\" stroke=\"#1d2939\" rx=\"3\" /><text x=\"481.0\" y=\"250.0\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"600\">? 个鸡蛋</text>",
        "alt": "Tom和Jack单位条显示周一Tom为3个大份，之后160个鸡蛋对应5个小份，Jack为2个小份。"
      }
    }
  },
  {
    "id": 3,
    "topic": "Whole Numbers",
    "question": "When George is 15 years old, his sister is 8 years old and his father is 45 years old. How old will George's sister be when George is 1/2 his father's age?",
    "answer": "23 years old",
    "model": "bar-change",
    "hint": "The father is always 30 years older than George. Find George's age when he is 1/2 his father's age, then add the same number of years to his sister's age.",
    "questionZh": "当乔治15岁时，他的妹妹8岁，父亲45岁。当乔治的年龄是父亲年龄的1/2时，他的妹妹将几岁？",
    "hintZh": "父亲始终比乔治大30岁。求出乔治的年龄等于父亲年龄的1/2时他几岁，再在妹妹的年龄上加上相同的年数。",
    "solution": {
      "en": {
        "strategy": "Use the age gap between George and his father to find how many years pass, then add them to the sister's age.",
        "steps": [
          {
            "title": "Find the age gap",
            "text": "The father is 45 − 15 = 30 years older than George. This gap never changes."
          },
          {
            "title": "Find George's age then",
            "text": "At that time, the father is 2 units and George is 1 unit. The gap is 1 unit, so 1 unit = 30."
          },
          {
            "title": "Find the years that pass",
            "text": "George will be 30. He is 15 now, so 30 − 15 = 15 years pass."
          },
          {
            "title": "Find the sister's age",
            "text": "The sister also gets 15 years older. 8 + 15 = 23."
          },
          {
            "title": "Check",
            "text": "In 15 years George is 30 and his father is 45 + 15 = 60. 30 is 1/2 of 60, which is correct."
          }
        ],
        "answerCheck": "23 years old"
      },
      "zh-Hans": {
        "strategy": "用乔治和父亲的年龄差求出要过多少年，再加到妹妹的年龄上。",
        "steps": [
          {
            "title": "求年龄差",
            "text": "父亲比乔治大45 − 15 = 30岁。这个年龄差永远不变。"
          },
          {
            "title": "求那时乔治的年龄",
            "text": "那时，父亲是2份，乔治是1份。年龄差是1份，所以1份 = 30。"
          },
          {
            "title": "求过了多少年",
            "text": "乔治那时30岁。他现在15岁，所以要过30 − 15 = 15年。"
          },
          {
            "title": "求妹妹的年龄",
            "text": "妹妹也长大15岁。8 + 15 = 23。"
          },
          {
            "title": "检查",
            "text": "15年后乔治30岁，父亲45 + 15 = 60岁。30是60的1/2，正确。"
          }
        ],
        "answerCheck": "答案：23岁。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 42,
      "sourceMethod": "Printed method: age-difference bar model; retain the 30-year father–George gap and advance the sister by the same elapsed time. Discrepancy with canonical data: none.",
      "en": {
        "viewBox": "0 0 680 300",
        "svg": "<text x=\"24\" y=\"28\" fill=\"#1d2939\" font-size=\"16\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"700\">Ages now</text><text x=\"24\" y=\"48\" fill=\"#667085\" font-size=\"12\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">target: Father = 2 × George</text><text x=\"30\" y=\"90\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">Sister</text><rect x=\"115\" y=\"70\" width=\"80\" height=\"28\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><text x=\"155.0\" y=\"90\" fill=\"#1d2939\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"600\">8</text><text x=\"30\" y=\"140\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">George</text><rect x=\"115\" y=\"120\" width=\"150\" height=\"28\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><text x=\"190.0\" y=\"140\" fill=\"#1d2939\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"600\">15</text><text x=\"30\" y=\"190\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">Father</text><rect x=\"115\" y=\"170\" width=\"300\" height=\"28\" fill=\"#ebe9fe\" stroke=\"#98a2b3\" rx=\"3\" /><text x=\"265.0\" y=\"190\" fill=\"#1d2939\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"600\">45</text><line x1=\"265\" y1=\"134\" x2=\"415\" y2=\"134\" stroke=\"#f79009\" stroke-width=\"2\"/><path d=\"M 265 134 l 8 -5 v 10 z\" stroke=\"#f79009\" fill=\"#f79009\" /><path d=\"M 265 150 v 6 H 415 v -6\" stroke=\"#667085\" fill=\"none\" stroke-width=\"1.2\"/><text x=\"340.0\" y=\"170\" fill=\"#667085\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">fixed gap = 30 years</text><rect x=\"115\" y=\"218\" width=\"150\" height=\"28\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"265\" y=\"218\" width=\"150\" height=\"28\" fill=\"#ebe9fe\" stroke=\"#98a2b3\" rx=\"3\" /><text x=\"265\" y=\"207\" fill=\"#667085\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">target: Father = 2 × George</text><path d=\"M 115 270 v 6 H 265 v -6\" stroke=\"#667085\" fill=\"none\" stroke-width=\"1.2\"/><text x=\"190.0\" y=\"290\" fill=\"#667085\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">elapsed = 15 years</text><line x1=\"195\" y1=\"275\" x2=\"470\" y2=\"275\" stroke=\"#1d2939\" stroke-width=\"1.5\"/><path d=\"M 463 271 L 470 275 L 463 279\" stroke=\"#1d2939\" fill=\"none\" stroke-width=\"1.5\"/><text x=\"332.5\" y=\"268\" fill=\"#667085\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">+15 years</text><rect x=\"485\" y=\"254\" width=\"125\" height=\"42\" fill=\"#ffffff\" stroke=\"#1d2939\" rx=\"3\" /><text x=\"547.5\" y=\"280.0\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"600\">? years old</text>",
        "alt": "Age bars preserve the 30-year father–George gap, derive a 15-year elapsed interval, and advance the sister from age 8."
      },
      "zh-Hans": {
        "viewBox": "0 0 680 300",
        "svg": "<text x=\"24\" y=\"28\" fill=\"#1d2939\" font-size=\"16\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"700\">现在年龄</text><text x=\"24\" y=\"48\" fill=\"#667085\" font-size=\"12\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">目标：父亲 = George的2倍</text><text x=\"30\" y=\"90\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">妹妹</text><rect x=\"115\" y=\"70\" width=\"80\" height=\"28\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><text x=\"155.0\" y=\"90\" fill=\"#1d2939\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"600\">8</text><text x=\"30\" y=\"140\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">George</text><rect x=\"115\" y=\"120\" width=\"150\" height=\"28\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><text x=\"190.0\" y=\"140\" fill=\"#1d2939\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"600\">15</text><text x=\"30\" y=\"190\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">父亲</text><rect x=\"115\" y=\"170\" width=\"300\" height=\"28\" fill=\"#ebe9fe\" stroke=\"#98a2b3\" rx=\"3\" /><text x=\"265.0\" y=\"190\" fill=\"#1d2939\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"600\">45</text><line x1=\"265\" y1=\"134\" x2=\"415\" y2=\"134\" stroke=\"#f79009\" stroke-width=\"2\"/><path d=\"M 265 134 l 8 -5 v 10 z\" stroke=\"#f79009\" fill=\"#f79009\" /><path d=\"M 265 150 v 6 H 415 v -6\" stroke=\"#667085\" fill=\"none\" stroke-width=\"1.2\"/><text x=\"340.0\" y=\"170\" fill=\"#667085\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">固定年龄差 = 30年</text><rect x=\"115\" y=\"218\" width=\"150\" height=\"28\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"265\" y=\"218\" width=\"150\" height=\"28\" fill=\"#ebe9fe\" stroke=\"#98a2b3\" rx=\"3\" /><text x=\"265\" y=\"207\" fill=\"#667085\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">目标：父亲 = George的2倍</text><path d=\"M 115 270 v 6 H 265 v -6\" stroke=\"#667085\" fill=\"none\" stroke-width=\"1.2\"/><text x=\"190.0\" y=\"290\" fill=\"#667085\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">经过 = 15年</text><line x1=\"195\" y1=\"275\" x2=\"470\" y2=\"275\" stroke=\"#1d2939\" stroke-width=\"1.5\"/><path d=\"M 463 271 L 470 275 L 463 279\" stroke=\"#1d2939\" fill=\"none\" stroke-width=\"1.5\"/><text x=\"332.5\" y=\"268\" fill=\"#667085\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">+15年</text><rect x=\"485\" y=\"254\" width=\"125\" height=\"42\" fill=\"#ffffff\" stroke=\"#1d2939\" rx=\"3\" /><text x=\"547.5\" y=\"280.0\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"600\">? 岁</text>",
        "alt": "年龄条保留父亲与George相差30年，求得经过15年，并从妹妹8岁向后推进。"
      }
    }
  },
  {
    "id": 4,
    "topic": "Whole Numbers",
    "question": "Linda and Serene had an equal number of balloons. After Linda used 16 balloons, Serene had 3 times as many balloons as Linda. How many balloons did Serene have?",
    "answer": "24 balloons",
    "model": "bar-change",
    "hint": "After Linda uses balloons, Serene's unchanged amount is 3 equal units while Linda has 1. The 2-unit difference is 16.",
    "questionZh": "琳达和塞琳原有同样多的气球。琳达用了16个气球后，塞琳的气球数是琳达的3倍。塞琳有多少个气球？",
    "hintZh": "琳达用掉气球后，塞琳未变的数量是3个相等单位，而琳达是1个单位。2个单位的差额是16。",
    "solution": {
      "en": {
        "strategy": "Use the 16 balloons Linda used to find 1 unit, then find Serene's balloons.",
        "steps": [
          {
            "title": "Draw a model",
            "text": "Linda has 1 unit left. Serene has 3 times as many, so she has 3 units."
          },
          {
            "title": "See what Linda used",
            "text": "They began with the same number, so Linda also had 3 units. She used 3 − 1 = 2 units."
          },
          {
            "title": "Find 1 unit",
            "text": "2 units → 16, so 1 unit → 16 ÷ 2 = 8."
          },
          {
            "title": "Find Serene's balloons",
            "text": "Serene has 3 units. 3 × 8 = 24."
          },
          {
            "title": "Check",
            "text": "Linda had 24 and used 16, so 24 − 16 = 8 left. 24 = 3 × 8, which is correct."
          }
        ],
        "answerCheck": "24 balloons"
      },
      "zh-Hans": {
        "strategy": "用琳达用掉的16个气球求出1份，再求塞琳的气球。",
        "steps": [
          {
            "title": "画模型",
            "text": "琳达剩下1份。塞琳的气球是琳达的3倍，所以有3份。"
          },
          {
            "title": "看琳达用了多少",
            "text": "她们原来一样多，所以琳达原来也有3份。她用了3 − 1 = 2份。"
          },
          {
            "title": "求1份",
            "text": "2份 → 16，所以1份 → 16 ÷ 2 = 8。"
          },
          {
            "title": "求塞琳的气球",
            "text": "塞琳有3份。3 × 8 = 24。"
          },
          {
            "title": "检查",
            "text": "琳达原有24个，用了16个，剩24 − 16 = 8个。24 = 3 × 8，正确。"
          }
        ],
        "answerCheck": "答案：24个气球。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 42,
      "sourceMethod": "Printed method: equal-start bar model; Linda's used segment converts the equal original amounts into a 1:3 remainder comparison. Discrepancy with canonical data: none.",
      "en": {
        "viewBox": "0 0 680 300",
        "svg": "<text x=\"24\" y=\"28\" fill=\"#1d2939\" font-size=\"16\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"700\">Original: equal</text><text x=\"24\" y=\"48\" fill=\"#667085\" font-size=\"12\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">after use</text><text x=\"30\" y=\"85\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">Linda</text><rect x=\"120\" y=\"65\" width=\"300\" height=\"28\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><text x=\"30\" y=\"130\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">Serene</text><rect x=\"120\" y=\"110\" width=\"300\" height=\"28\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"120\" y=\"175\" width=\"75\" height=\"30\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"195\" y=\"175\" width=\"150\" height=\"30\" fill=\"#fef0c7\" stroke=\"#f79009\" rx=\"3\" stroke-dasharray=\"4 3\"/><text x=\"270\" y=\"195\" fill=\"#f79009\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">used 16</text><text x=\"30\" y=\"195\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">Linda</text><text x=\"30\" y=\"245\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">Serene</text><rect x=\"120\" y=\"225\" width=\"75\" height=\"30\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"195\" y=\"225\" width=\"75\" height=\"30\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"270\" y=\"225\" width=\"75\" height=\"30\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><path d=\"M 195 215 v -6 H 345 v 6\" stroke=\"#667085\" fill=\"none\" stroke-width=\"1.2\"/><text x=\"270.0\" y=\"203\" fill=\"#667085\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">2 units = 16</text><text x=\"120\" y=\"275\" fill=\"#7f56d9\" font-size=\"12\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">1 unit = 8</text><line x1=\"345\" y1=\"240\" x2=\"490\" y2=\"240\" stroke=\"#1d2939\" stroke-width=\"1.5\"/><path d=\"M 483 236 L 490 240 L 483 244\" stroke=\"#1d2939\" fill=\"none\" stroke-width=\"1.5\"/><rect x=\"502\" y=\"219\" width=\"110\" height=\"42\" fill=\"#ffffff\" stroke=\"#1d2939\" rx=\"3\" /><text x=\"557.0\" y=\"245.0\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"600\">? balloons</text>",
        "alt": "Equal original Linda and Serene bars become a one-to-three remainder comparison after Linda uses 16 balloons."
      },
      "zh-Hans": {
        "viewBox": "0 0 680 300",
        "svg": "<text x=\"24\" y=\"28\" fill=\"#1d2939\" font-size=\"16\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"700\">原来：相等</text><text x=\"24\" y=\"48\" fill=\"#667085\" font-size=\"12\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">用掉后</text><text x=\"30\" y=\"85\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">Linda</text><rect x=\"120\" y=\"65\" width=\"300\" height=\"28\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><text x=\"30\" y=\"130\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">Serene</text><rect x=\"120\" y=\"110\" width=\"300\" height=\"28\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"120\" y=\"175\" width=\"75\" height=\"30\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"195\" y=\"175\" width=\"150\" height=\"30\" fill=\"#fef0c7\" stroke=\"#f79009\" rx=\"3\" stroke-dasharray=\"4 3\"/><text x=\"270\" y=\"195\" fill=\"#f79009\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">用掉16个</text><text x=\"30\" y=\"195\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">Linda</text><text x=\"30\" y=\"245\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">Serene</text><rect x=\"120\" y=\"225\" width=\"75\" height=\"30\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"195\" y=\"225\" width=\"75\" height=\"30\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"270\" y=\"225\" width=\"75\" height=\"30\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><path d=\"M 195 215 v -6 H 345 v 6\" stroke=\"#667085\" fill=\"none\" stroke-width=\"1.2\"/><text x=\"270.0\" y=\"203\" fill=\"#667085\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">2份 = 16</text><text x=\"120\" y=\"275\" fill=\"#7f56d9\" font-size=\"12\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">1份 = 8</text><line x1=\"345\" y1=\"240\" x2=\"490\" y2=\"240\" stroke=\"#1d2939\" stroke-width=\"1.5\"/><path d=\"M 483 236 L 490 240 L 483 244\" stroke=\"#1d2939\" fill=\"none\" stroke-width=\"1.5\"/><rect x=\"502\" y=\"219\" width=\"110\" height=\"42\" fill=\"#ffffff\" stroke=\"#1d2939\" rx=\"3\" /><text x=\"557.0\" y=\"245.0\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"600\">? 个气球</text>",
        "alt": "Linda和Serene原来相等的单位条，在Linda用掉16个气球后变成1比3的剩余比较。"
      }
    }
  },
  {
    "id": 5,
    "topic": "Whole Numbers",
    "question": "Jennifer had a party. She wanted to give an equal number of balloons to her 6 friends. If 1 of her friends did not turn up for the party, the rest would be able to receive another 2 balloons each. How many balloons did Jennifer have?",
    "answer": "60 balloons",
    "model": "unit-bar",
    "hint": "With 1 friend absent, 5 friends each receive 2 more balloons. That extra distribution accounts for 10 balloons; use it to find each original share.",
    "questionZh": "珍妮弗举办了一场派对。她想把气球平均分给她的6位朋友。如果其中1位朋友没有来参加派对，其余的人每人就能多得到2个气球。珍妮弗有多少个气球？",
    "hintZh": "有1位朋友缺席时，5位朋友每人多分到2个气球。这部分额外分配的气球共计10个；利用它求出最初每人应得的数量。",
    "solution": {
      "en": {
        "strategy": "Find the balloons meant for the missing friend, which is 1 share, then find all 6 shares.",
        "steps": [
          {
            "title": "Draw a model",
            "text": "Draw 6 equal parts for the 6 friends. Each part is 1 friend's share."
          },
          {
            "title": "See what happens",
            "text": "1 friend does not come. That friend's share is given out to the other 6 − 1 = 5 friends."
          },
          {
            "title": "Find 1 share",
            "text": "Each of the 5 friends gets 2 more balloons. 5 × 2 = 10. So 1 share is 10 balloons."
          },
          {
            "title": "Find all the balloons",
            "text": "There are 6 equal shares. 6 × 10 = 60."
          },
          {
            "title": "Check",
            "text": "60 ÷ 6 = 10 each for 6 friends. 60 ÷ 5 = 12 each for 5 friends. 12 − 10 = 2 more, which is correct."
          }
        ],
        "answerCheck": "60 balloons"
      },
      "zh-Hans": {
        "strategy": "先求没来的朋友那1份气球，再求全部6份。",
        "steps": [
          {
            "title": "画模型",
            "text": "画6个相等的部分代表6位朋友。每部分是1位朋友的那1份。"
          },
          {
            "title": "看发生了什么",
            "text": "1位朋友没来。他那1份分给其余6 − 1 = 5位朋友。"
          },
          {
            "title": "求1份",
            "text": "5位朋友每人多得2个气球。5 × 2 = 10。所以1份是10个气球。"
          },
          {
            "title": "求全部气球",
            "text": "一共有6个相等的份。6 × 10 = 60。"
          },
          {
            "title": "检查",
            "text": "6位朋友每人60 ÷ 6 = 10个。5位朋友每人60 ÷ 5 = 12个。12 − 10 = 2，多得2个，正确。"
          }
        ],
        "answerCheck": "答案：60个气球。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 43,
      "sourceMethod": "Printed method: six-recipient unit strip comparing attendance with one friend absent; the extra two per attending friend fixes the amount in each original share. Discrepancy with canonical data: none.",
      "en": {
        "viewBox": "0 0 680 300",
        "svg": "<text x=\"24\" y=\"28\" fill=\"#1d2939\" font-size=\"16\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"700\">All 6 friends</text><text x=\"24\" y=\"48\" fill=\"#667085\" font-size=\"12\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">one absent</text><rect x=\"65\" y=\"70\" width=\"70\" height=\"34\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"135\" y=\"70\" width=\"70\" height=\"34\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"205\" y=\"70\" width=\"70\" height=\"34\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"275\" y=\"70\" width=\"70\" height=\"34\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"345\" y=\"70\" width=\"70\" height=\"34\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"415\" y=\"70\" width=\"70\" height=\"34\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><text x=\"275\" y=\"62\" fill=\"#667085\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">original share</text><rect x=\"65\" y=\"155\" width=\"70\" height=\"34\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"135\" y=\"155\" width=\"70\" height=\"34\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"205\" y=\"155\" width=\"70\" height=\"34\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"275\" y=\"155\" width=\"70\" height=\"34\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"345\" y=\"155\" width=\"70\" height=\"34\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"415\" y=\"155\" width=\"70\" height=\"34\" fill=\"#f2f4f7\" stroke=\"#98a2b3\" rx=\"3\" stroke-dasharray=\"4 3\"/><text x=\"450\" y=\"176\" fill=\"#667085\" font-size=\"10\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">one absent</text><text x=\"100\" y=\"148\" fill=\"#f79009\" font-size=\"10\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">+2 each</text><text x=\"170\" y=\"148\" fill=\"#f79009\" font-size=\"10\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">+2 each</text><text x=\"240\" y=\"148\" fill=\"#f79009\" font-size=\"10\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">+2 each</text><text x=\"310\" y=\"148\" fill=\"#f79009\" font-size=\"10\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">+2 each</text><text x=\"380\" y=\"148\" fill=\"#f79009\" font-size=\"10\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">+2 each</text><path d=\"M 65 205 v 6 H 415 v -6\" stroke=\"#667085\" fill=\"none\" stroke-width=\"1.2\"/><text x=\"240.0\" y=\"225\" fill=\"#667085\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">5 × 2 = 10</text><text x=\"65\" y=\"240\" fill=\"#7f56d9\" font-size=\"13\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">1 share = 10</text><line x1=\"250\" y1=\"260\" x2=\"485\" y2=\"260\" stroke=\"#1d2939\" stroke-width=\"1.5\"/><path d=\"M 478 256 L 485 260 L 478 264\" stroke=\"#1d2939\" fill=\"none\" stroke-width=\"1.5\"/><rect x=\"495\" y=\"239\" width=\"135\" height=\"42\" fill=\"#ffffff\" stroke=\"#1d2939\" rx=\"3\" /><text x=\"562.5\" y=\"265.0\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"600\">? balloons in all</text>",
        "alt": "Six equal friend shares are compared with five attendees receiving two more each."
      },
      "zh-Hans": {
        "viewBox": "0 0 680 300",
        "svg": "<text x=\"24\" y=\"28\" fill=\"#1d2939\" font-size=\"16\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"700\">原来6位朋友</text><text x=\"24\" y=\"48\" fill=\"#667085\" font-size=\"12\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">1人缺席</text><rect x=\"65\" y=\"70\" width=\"70\" height=\"34\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"135\" y=\"70\" width=\"70\" height=\"34\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"205\" y=\"70\" width=\"70\" height=\"34\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"275\" y=\"70\" width=\"70\" height=\"34\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"345\" y=\"70\" width=\"70\" height=\"34\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"415\" y=\"70\" width=\"70\" height=\"34\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><text x=\"275\" y=\"62\" fill=\"#667085\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">原来每份</text><rect x=\"65\" y=\"155\" width=\"70\" height=\"34\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"135\" y=\"155\" width=\"70\" height=\"34\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"205\" y=\"155\" width=\"70\" height=\"34\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"275\" y=\"155\" width=\"70\" height=\"34\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"345\" y=\"155\" width=\"70\" height=\"34\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"415\" y=\"155\" width=\"70\" height=\"34\" fill=\"#f2f4f7\" stroke=\"#98a2b3\" rx=\"3\" stroke-dasharray=\"4 3\"/><text x=\"450\" y=\"176\" fill=\"#667085\" font-size=\"10\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">1人缺席</text><text x=\"100\" y=\"148\" fill=\"#f79009\" font-size=\"10\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">每人多2个</text><text x=\"170\" y=\"148\" fill=\"#f79009\" font-size=\"10\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">每人多2个</text><text x=\"240\" y=\"148\" fill=\"#f79009\" font-size=\"10\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">每人多2个</text><text x=\"310\" y=\"148\" fill=\"#f79009\" font-size=\"10\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">每人多2个</text><text x=\"380\" y=\"148\" fill=\"#f79009\" font-size=\"10\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">每人多2个</text><path d=\"M 65 205 v 6 H 415 v -6\" stroke=\"#667085\" fill=\"none\" stroke-width=\"1.2\"/><text x=\"240.0\" y=\"225\" fill=\"#667085\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">5×2 = 10</text><text x=\"65\" y=\"240\" fill=\"#7f56d9\" font-size=\"13\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">1份 = 10</text><line x1=\"250\" y1=\"260\" x2=\"485\" y2=\"260\" stroke=\"#1d2939\" stroke-width=\"1.5\"/><path d=\"M 478 256 L 485 260 L 478 264\" stroke=\"#1d2939\" fill=\"none\" stroke-width=\"1.5\"/><rect x=\"495\" y=\"239\" width=\"135\" height=\"42\" fill=\"#ffffff\" stroke=\"#1d2939\" rx=\"3\" /><text x=\"562.5\" y=\"265.0\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"600\">共 ? 个气球</text>",
        "alt": "6位朋友的相等分配与5位到场、每人多得2个的情形相比较。"
      }
    }
  },
  {
    "id": 6,
    "topic": "Whole Numbers",
    "question": "Anna had 3 times as many beads as Zoe. They had 480 beads altogether. Mrs Taylor gave an equal number of beads to each of them. Zoe then had 1/2 the number of beads that Anna had. How many beads did Mrs Taylor give them?",
    "answer": "240 beads",
    "model": "bar-change",
    "hint": "At 1st, Anna and Zoe are 3 units and 1 unit. Equal additions do not change their difference; after the gifts, Anna is 2 units more than Zoe.",
    "questionZh": "安娜的珠子数是佐伊的3倍。她们一共有480颗珠子。泰勒太太给她们每人同样多的珠子。此后，佐伊的珠子数是安娜的1/2。泰勒太太一共给了她们多少颗珠子？",
    "hintZh": "起初，安娜和佐伊分别是3个单位和1个单位。两人增加同样多的珠子，差不会变；收到珠子后，安娜仍比佐伊多2个单位。",
    "solution": {
      "en": {
        "strategy": "Find 1 unit from the 480 beads, use the gap between the girls, then find the beads given to them.",
        "steps": [
          {
            "title": "Draw a model",
            "text": "Anna has 3 units and Zoe has 1 unit. Together they have 3 + 1 = 4 units."
          },
          {
            "title": "Find 1 unit",
            "text": "4 units → 480, so 1 unit → 480 ÷ 4 = 120. Zoe has 120 beads."
          },
          {
            "title": "Use the gap",
            "text": "Both get the same number of beads, so Anna still has 2 units more. In the end Anna is 2 times Zoe. So the 2-unit gap equals Zoe's beads. Zoe ends with 2 units."
          },
          {
            "title": "Find the beads given",
            "text": "Zoe went from 1 unit to 2 units, so each girl got 1 unit. 2 girls got 2 units. 2 × 120 = 240."
          },
          {
            "title": "Check",
            "text": "Each got 120. Anna: 360 + 120 = 480. Zoe: 120 + 120 = 240. 240 is 1/2 of 480, which is correct."
          }
        ],
        "answerCheck": "240 beads"
      },
      "zh-Hans": {
        "strategy": "先用480颗珠子求出1份，再用2人之间的差，求出泰勒太太给的珠子。",
        "steps": [
          {
            "title": "画模型",
            "text": "安娜有3份，佐伊有1份。她们一共有3 + 1 = 4份。"
          },
          {
            "title": "求1份",
            "text": "4份 → 480，所以1份 → 480 ÷ 4 = 120。佐伊有120颗珠子。"
          },
          {
            "title": "用2人的差",
            "text": "2人得到的珠子一样多，所以安娜仍比佐伊多2份。最后安娜是佐伊的2倍。所以多出的2份正好等于佐伊的珠子。佐伊最后有2份。"
          },
          {
            "title": "求给出的珠子",
            "text": "佐伊从1份变成2份，所以每人得到1份。2人共得到2份。2 × 120 = 240。"
          },
          {
            "title": "检查",
            "text": "每人得到120颗。安娜：360 + 120 = 480。佐伊：120 + 120 = 240。240是480的1/2，正确。"
          }
        ],
        "answerCheck": "答案：240颗珠子。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 43,
      "sourceMethod": "Printed method: before/after bars and an invariant difference; equal gifts leave Anna's two-unit lead unchanged even when Zoe becomes half of Anna. Discrepancy with canonical data: none.",
      "en": {
        "viewBox": "0 0 680 300",
        "svg": "<text x=\"24\" y=\"28\" fill=\"#1d2939\" font-size=\"16\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"700\">Before</text><text x=\"24\" y=\"48\" fill=\"#667085\" font-size=\"12\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">After equal gifts</text><text x=\"30\" y=\"88\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">Anna</text><rect x=\"115\" y=\"68\" width=\"60\" height=\"28\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"175\" y=\"68\" width=\"60\" height=\"28\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"235\" y=\"68\" width=\"60\" height=\"28\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><text x=\"30\" y=\"133\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">Zoe</text><rect x=\"115\" y=\"113\" width=\"60\" height=\"28\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><path d=\"M 115 158 v 6 H 355 v -6\" stroke=\"#667085\" fill=\"none\" stroke-width=\"1.2\"/><text x=\"235.0\" y=\"178\" fill=\"#667085\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">480 across 4 units</text><text x=\"115\" y=\"180\" fill=\"#7f56d9\" font-size=\"12\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">1 unit = 120</text><text x=\"400\" y=\"88\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">Anna</text><rect x=\"470\" y=\"68\" width=\"34\" height=\"28\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"504\" y=\"68\" width=\"34\" height=\"28\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"538\" y=\"68\" width=\"34\" height=\"28\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"572\" y=\"68\" width=\"45\" height=\"28\" fill=\"#fef0c7\" stroke=\"#f79009\" rx=\"3\" stroke-dasharray=\"4 3\"/><text x=\"594\" y=\"60\" fill=\"#f79009\" font-size=\"10\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">equal gifts</text><text x=\"400\" y=\"133\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">Zoe</text><rect x=\"470\" y=\"113\" width=\"34\" height=\"28\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"504\" y=\"113\" width=\"45\" height=\"28\" fill=\"#fef0c7\" stroke=\"#f79009\" rx=\"3\" stroke-dasharray=\"4 3\"/><path d=\"M 504 165 v 6 H 572 v -6\" stroke=\"#667085\" fill=\"none\" stroke-width=\"1.2\"/><text x=\"538.0\" y=\"185\" fill=\"#667085\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">same 2-unit lead</text><text x=\"470\" y=\"190\" fill=\"#667085\" font-size=\"12\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">Zoe = 1/2 Anna</text><line x1=\"540\" y1=\"230\" x2=\"540\" y2=\"255\" stroke=\"#1d2939\" stroke-width=\"1.5\"/><path d=\"M 533 251 L 540 255 L 533 259\" stroke=\"#1d2939\" fill=\"none\" stroke-width=\"1.5\"/><rect x=\"460\" y=\"260\" width=\"175\" height=\"30\" fill=\"#ffffff\" stroke=\"#1d2939\" rx=\"3\" /><text x=\"547.5\" y=\"280.0\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"600\">? beads given altogether</text>",
        "alt": "Before-and-after Anna and Zoe bars show a fixed two-unit difference through equal gifts."
      },
      "zh-Hans": {
        "viewBox": "0 0 680 300",
        "svg": "<text x=\"24\" y=\"28\" fill=\"#1d2939\" font-size=\"16\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"700\">之前</text><text x=\"24\" y=\"48\" fill=\"#667085\" font-size=\"12\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">收到相同礼物后</text><text x=\"30\" y=\"88\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">Anna</text><rect x=\"115\" y=\"68\" width=\"60\" height=\"28\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"175\" y=\"68\" width=\"60\" height=\"28\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"235\" y=\"68\" width=\"60\" height=\"28\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><text x=\"30\" y=\"133\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">Zoe</text><rect x=\"115\" y=\"113\" width=\"60\" height=\"28\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><path d=\"M 115 158 v 6 H 355 v -6\" stroke=\"#667085\" fill=\"none\" stroke-width=\"1.2\"/><text x=\"235.0\" y=\"178\" fill=\"#667085\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">4份合计480</text><text x=\"115\" y=\"180\" fill=\"#7f56d9\" font-size=\"12\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">1份 = 120</text><text x=\"400\" y=\"88\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">Anna</text><rect x=\"470\" y=\"68\" width=\"34\" height=\"28\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"504\" y=\"68\" width=\"34\" height=\"28\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"538\" y=\"68\" width=\"34\" height=\"28\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"572\" y=\"68\" width=\"45\" height=\"28\" fill=\"#fef0c7\" stroke=\"#f79009\" rx=\"3\" stroke-dasharray=\"4 3\"/><text x=\"594\" y=\"60\" fill=\"#f79009\" font-size=\"10\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">相同礼物</text><text x=\"400\" y=\"133\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">Zoe</text><rect x=\"470\" y=\"113\" width=\"34\" height=\"28\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"504\" y=\"113\" width=\"45\" height=\"28\" fill=\"#fef0c7\" stroke=\"#f79009\" rx=\"3\" stroke-dasharray=\"4 3\"/><path d=\"M 504 165 v 6 H 572 v -6\" stroke=\"#667085\" fill=\"none\" stroke-width=\"1.2\"/><text x=\"538.0\" y=\"185\" fill=\"#667085\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">相同的2份差额</text><text x=\"470\" y=\"190\" fill=\"#667085\" font-size=\"12\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">Zoe = Anna的1/2</text><line x1=\"540\" y1=\"230\" x2=\"540\" y2=\"255\" stroke=\"#1d2939\" stroke-width=\"1.5\"/><path d=\"M 533 251 L 540 255 L 533 259\" stroke=\"#1d2939\" fill=\"none\" stroke-width=\"1.5\"/><rect x=\"460\" y=\"260\" width=\"175\" height=\"30\" fill=\"#ffffff\" stroke=\"#1d2939\" rx=\"3\" /><text x=\"547.5\" y=\"280.0\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"600\">共给 ? 颗珠子</text>",
        "alt": "Anna与Zoe的前后单位条显示收到相同礼物后仍保持2份差额。"
      }
    }
  },
  {
    "id": 7,
    "topic": "Whole Numbers",
    "question": "Helen had to arrange some chairs in a fixed number of rows. She estimated that there were more than 30 but fewer than 70 chairs. If she put 8 chairs in 1 row, she would be 7 chairs short. If she put 7 chairs in 1 row, she would have 2 chairs left. How many chairs were there?",
    "answer": "65 chairs",
    "model": "guess-check",
    "hint": "Look for a number between 31 and 69 that is 2 more than a multiple of 7 and 7 less than a multiple of 8.",
    "questionZh": "海伦要把一些椅子排成固定行数。她估计椅子超过30把但少于70把。如果每1行放8把椅子，她就会差7把；如果每1行放7把椅子，就会剩2把。共有多少把椅子？",
    "hintZh": "寻找31到69之间的一个数：它比7的倍数多2，并且比8的倍数少7。",
    "solution": {
      "en": {
        "strategy": "Compare 7 chairs per row with 8 chairs per row to find the rows, then find the chairs.",
        "steps": [
          {
            "title": "Draw diagrams",
            "text": "Draw the same rows with 7 chairs each. There are 2 chairs left over. With 8 chairs each, 7 chairs are missing."
          },
          {
            "title": "Find the extra chairs needed",
            "text": "Going from 7 to 8 chairs needs 1 more chair in every row. The 2 spare chairs plus 7 short make 2 + 7 = 9 chairs."
          },
          {
            "title": "Find the rows",
            "text": "Each row needs 1 more chair, and 9 more chairs are needed. So there are 9 rows."
          },
          {
            "title": "Find the chairs",
            "text": "9 rows of 7 chairs, plus 2 left over. 7 × 9 = 63. 63 + 2 = 65."
          },
          {
            "title": "Check",
            "text": "8 × 9 = 72, and 72 − 65 = 7 chairs short, which is correct. 65 is more than 30 and fewer than 70."
          }
        ],
        "answerCheck": "65 chairs"
      },
      "zh-Hans": {
        "strategy": "比较每行7把和每行8把，求出行数，再求椅子数。",
        "steps": [
          {
            "title": "画图",
            "text": "画同样多的行，每行7把椅子，会剩下2把。每行8把椅子，会差7把。"
          },
          {
            "title": "求还要多少把椅子",
            "text": "从每行7把变成8把，每行都要多1把。剩下的2把加上差的7把，共2 + 7 = 9把。"
          },
          {
            "title": "求行数",
            "text": "每行多要1把，一共多要9把。所以有9行。"
          },
          {
            "title": "求椅子数",
            "text": "9行，每行7把，再加剩下的2把。7 × 9 = 63。63 + 2 = 65。"
          },
          {
            "title": "检查",
            "text": "8 × 9 = 72，72 − 65 = 7，正好差7把，正确。65超过30且少于70。"
          }
        ],
        "answerCheck": "答案：65把椅子。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 43,
      "sourceMethod": "Printed method: both a guess-and-check table and two spatial row diagrams; nine rows simultaneously satisfy the seven-per-row surplus and eight-per-row shortage conditions. Discrepancy with canonical data: none.",
      "en": {
        "viewBox": "0 0 680 300",
        "svg": "<text x=\"24\" y=\"28\" fill=\"#1d2939\" font-size=\"16\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"700\">Guess &amp; check</text><text x=\"24\" y=\"48\" fill=\"#667085\" font-size=\"12\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">rows</text><rect x=\"30\" y=\"65\" width=\"150\" height=\"130\" fill=\"#fff\" stroke=\"#98a2b3\" rx=\"3\" /><line x1=\"30\" y1=\"95\" x2=\"180\" y2=\"95\" stroke=\"#98a2b3\" /><line x1=\"80\" y1=\"65\" x2=\"80\" y2=\"195\" stroke=\"#98a2b3\" /><text x=\"55\" y=\"85\" fill=\"#667085\" font-size=\"11\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">rows</text><text x=\"130\" y=\"85\" fill=\"#667085\" font-size=\"11\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">7n + 2</text><line x1=\"30\" y1=\"128\" x2=\"180\" y2=\"128\" stroke=\"#98a2b3\" /><text x=\"55\" y=\"120\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">5</text><text x=\"130\" y=\"120\" fill=\"#667085\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">no</text><line x1=\"30\" y1=\"153\" x2=\"180\" y2=\"153\" stroke=\"#98a2b3\" /><text x=\"55\" y=\"145\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">7</text><text x=\"130\" y=\"145\" fill=\"#667085\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">no</text><line x1=\"30\" y1=\"178\" x2=\"180\" y2=\"178\" stroke=\"#98a2b3\" /><text x=\"55\" y=\"170\" fill=\"#12b76a\" font-size=\"13\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"700\">9</text><text x=\"130\" y=\"170\" fill=\"#12b76a\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">yes</text><text x=\"230\" y=\"85\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"600\">7 per row + 2</text><rect x=\"235\" y=\"98\" width=\"18\" height=\"14\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"253\" y=\"98\" width=\"18\" height=\"14\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"271\" y=\"98\" width=\"18\" height=\"14\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"289\" y=\"98\" width=\"18\" height=\"14\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"307\" y=\"98\" width=\"18\" height=\"14\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"325\" y=\"98\" width=\"18\" height=\"14\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"343\" y=\"98\" width=\"18\" height=\"14\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"235\" y=\"120\" width=\"18\" height=\"14\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"253\" y=\"120\" width=\"18\" height=\"14\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"271\" y=\"120\" width=\"18\" height=\"14\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"289\" y=\"120\" width=\"18\" height=\"14\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"307\" y=\"120\" width=\"18\" height=\"14\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"325\" y=\"120\" width=\"18\" height=\"14\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"343\" y=\"120\" width=\"18\" height=\"14\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"235\" y=\"142\" width=\"18\" height=\"14\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"253\" y=\"142\" width=\"18\" height=\"14\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"271\" y=\"142\" width=\"18\" height=\"14\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"289\" y=\"142\" width=\"18\" height=\"14\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"307\" y=\"142\" width=\"18\" height=\"14\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"325\" y=\"142\" width=\"18\" height=\"14\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"343\" y=\"142\" width=\"18\" height=\"14\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><text x=\"235\" y=\"178\" fill=\"#667085\" font-size=\"11\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">… 9 rows</text><rect x=\"375\" y=\"164\" width=\"18\" height=\"14\" fill=\"#fef0c7\" stroke=\"#f79009\" rx=\"3\" /><rect x=\"397\" y=\"164\" width=\"18\" height=\"14\" fill=\"#fef0c7\" stroke=\"#f79009\" rx=\"3\" /><text x=\"455\" y=\"85\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"600\">8 per row − 7</text><rect x=\"460\" y=\"98\" width=\"18\" height=\"14\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"478\" y=\"98\" width=\"18\" height=\"14\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"496\" y=\"98\" width=\"18\" height=\"14\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"514\" y=\"98\" width=\"18\" height=\"14\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"532\" y=\"98\" width=\"18\" height=\"14\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"550\" y=\"98\" width=\"18\" height=\"14\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"568\" y=\"98\" width=\"18\" height=\"14\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"586\" y=\"98\" width=\"18\" height=\"14\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"460\" y=\"120\" width=\"18\" height=\"14\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"478\" y=\"120\" width=\"18\" height=\"14\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"496\" y=\"120\" width=\"18\" height=\"14\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"514\" y=\"120\" width=\"18\" height=\"14\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"532\" y=\"120\" width=\"18\" height=\"14\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"550\" y=\"120\" width=\"18\" height=\"14\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"568\" y=\"120\" width=\"18\" height=\"14\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"586\" y=\"120\" width=\"18\" height=\"14\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"460\" y=\"142\" width=\"18\" height=\"14\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"478\" y=\"142\" width=\"18\" height=\"14\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"496\" y=\"142\" width=\"18\" height=\"14\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"514\" y=\"142\" width=\"18\" height=\"14\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"532\" y=\"142\" width=\"18\" height=\"14\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"550\" y=\"142\" width=\"18\" height=\"14\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"568\" y=\"142\" width=\"18\" height=\"14\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"586\" y=\"142\" width=\"18\" height=\"14\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><text x=\"460\" y=\"178\" fill=\"#667085\" font-size=\"11\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">… 9 rows</text><text x=\"525\" y=\"198\" fill=\"#f79009\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">7 short</text><line x1=\"370\" y1=\"230\" x2=\"480\" y2=\"230\" stroke=\"#1d2939\" stroke-width=\"1.5\"/><path d=\"M 473 226 L 480 230 L 473 234\" stroke=\"#1d2939\" fill=\"none\" stroke-width=\"1.5\"/><line x1=\"565\" y1=\"230\" x2=\"480\" y2=\"230\" stroke=\"#1d2939\" stroke-width=\"1.5\"/><path d=\"M 473 226 L 480 230 L 473 234\" stroke=\"#1d2939\" fill=\"none\" stroke-width=\"1.5\"/><rect x=\"430\" y=\"245\" width=\"100\" height=\"34\" fill=\"#ffffff\" stroke=\"#1d2939\" rx=\"3\" /><text x=\"480.0\" y=\"267.0\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"600\">? chairs</text>",
        "alt": "Guess-and-check panel highlights nine rows and pairs it with seven-per-row and eight-per-row chair arrays."
      },
      "zh-Hans": {
        "viewBox": "0 0 680 300",
        "svg": "<text x=\"24\" y=\"28\" fill=\"#1d2939\" font-size=\"16\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"700\">猜测与检验</text><text x=\"24\" y=\"48\" fill=\"#667085\" font-size=\"12\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">行数</text><rect x=\"30\" y=\"65\" width=\"150\" height=\"130\" fill=\"#fff\" stroke=\"#98a2b3\" rx=\"3\" /><line x1=\"30\" y1=\"95\" x2=\"180\" y2=\"95\" stroke=\"#98a2b3\" /><line x1=\"80\" y1=\"65\" x2=\"80\" y2=\"195\" stroke=\"#98a2b3\" /><text x=\"55\" y=\"85\" fill=\"#667085\" font-size=\"11\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">行数</text><text x=\"130\" y=\"85\" fill=\"#667085\" font-size=\"11\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">7n + 2</text><line x1=\"30\" y1=\"128\" x2=\"180\" y2=\"128\" stroke=\"#98a2b3\" /><text x=\"55\" y=\"120\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">5</text><text x=\"130\" y=\"120\" fill=\"#667085\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">no</text><line x1=\"30\" y1=\"153\" x2=\"180\" y2=\"153\" stroke=\"#98a2b3\" /><text x=\"55\" y=\"145\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">7</text><text x=\"130\" y=\"145\" fill=\"#667085\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">no</text><line x1=\"30\" y1=\"178\" x2=\"180\" y2=\"178\" stroke=\"#98a2b3\" /><text x=\"55\" y=\"170\" fill=\"#12b76a\" font-size=\"13\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"700\">9</text><text x=\"130\" y=\"170\" fill=\"#12b76a\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">yes</text><text x=\"230\" y=\"85\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"600\">每行7把，余2把</text><rect x=\"235\" y=\"98\" width=\"18\" height=\"14\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"253\" y=\"98\" width=\"18\" height=\"14\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"271\" y=\"98\" width=\"18\" height=\"14\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"289\" y=\"98\" width=\"18\" height=\"14\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"307\" y=\"98\" width=\"18\" height=\"14\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"325\" y=\"98\" width=\"18\" height=\"14\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"343\" y=\"98\" width=\"18\" height=\"14\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"235\" y=\"120\" width=\"18\" height=\"14\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"253\" y=\"120\" width=\"18\" height=\"14\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"271\" y=\"120\" width=\"18\" height=\"14\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"289\" y=\"120\" width=\"18\" height=\"14\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"307\" y=\"120\" width=\"18\" height=\"14\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"325\" y=\"120\" width=\"18\" height=\"14\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"343\" y=\"120\" width=\"18\" height=\"14\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"235\" y=\"142\" width=\"18\" height=\"14\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"253\" y=\"142\" width=\"18\" height=\"14\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"271\" y=\"142\" width=\"18\" height=\"14\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"289\" y=\"142\" width=\"18\" height=\"14\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"307\" y=\"142\" width=\"18\" height=\"14\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"325\" y=\"142\" width=\"18\" height=\"14\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"343\" y=\"142\" width=\"18\" height=\"14\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><text x=\"235\" y=\"178\" fill=\"#667085\" font-size=\"11\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">… 9 rows</text><rect x=\"375\" y=\"164\" width=\"18\" height=\"14\" fill=\"#fef0c7\" stroke=\"#f79009\" rx=\"3\" /><rect x=\"397\" y=\"164\" width=\"18\" height=\"14\" fill=\"#fef0c7\" stroke=\"#f79009\" rx=\"3\" /><text x=\"455\" y=\"85\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"600\">每行8把，差7把</text><rect x=\"460\" y=\"98\" width=\"18\" height=\"14\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"478\" y=\"98\" width=\"18\" height=\"14\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"496\" y=\"98\" width=\"18\" height=\"14\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"514\" y=\"98\" width=\"18\" height=\"14\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"532\" y=\"98\" width=\"18\" height=\"14\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"550\" y=\"98\" width=\"18\" height=\"14\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"568\" y=\"98\" width=\"18\" height=\"14\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"586\" y=\"98\" width=\"18\" height=\"14\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"460\" y=\"120\" width=\"18\" height=\"14\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"478\" y=\"120\" width=\"18\" height=\"14\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"496\" y=\"120\" width=\"18\" height=\"14\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"514\" y=\"120\" width=\"18\" height=\"14\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"532\" y=\"120\" width=\"18\" height=\"14\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"550\" y=\"120\" width=\"18\" height=\"14\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"568\" y=\"120\" width=\"18\" height=\"14\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"586\" y=\"120\" width=\"18\" height=\"14\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"460\" y=\"142\" width=\"18\" height=\"14\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"478\" y=\"142\" width=\"18\" height=\"14\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"496\" y=\"142\" width=\"18\" height=\"14\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"514\" y=\"142\" width=\"18\" height=\"14\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"532\" y=\"142\" width=\"18\" height=\"14\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"550\" y=\"142\" width=\"18\" height=\"14\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"568\" y=\"142\" width=\"18\" height=\"14\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"586\" y=\"142\" width=\"18\" height=\"14\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><text x=\"460\" y=\"178\" fill=\"#667085\" font-size=\"11\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">… 9 rows</text><text x=\"525\" y=\"198\" fill=\"#f79009\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">7 short</text><line x1=\"370\" y1=\"230\" x2=\"480\" y2=\"230\" stroke=\"#1d2939\" stroke-width=\"1.5\"/><path d=\"M 473 226 L 480 230 L 473 234\" stroke=\"#1d2939\" fill=\"none\" stroke-width=\"1.5\"/><line x1=\"565\" y1=\"230\" x2=\"480\" y2=\"230\" stroke=\"#1d2939\" stroke-width=\"1.5\"/><path d=\"M 473 226 L 480 230 L 473 234\" stroke=\"#1d2939\" fill=\"none\" stroke-width=\"1.5\"/><rect x=\"430\" y=\"245\" width=\"100\" height=\"34\" fill=\"#ffffff\" stroke=\"#1d2939\" rx=\"3\" /><text x=\"480.0\" y=\"267.0\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"600\">? 把椅子</text>",
        "alt": "猜测与检验表高亮9行，并配有每行7把和每行8把的两种椅子阵列。"
      }
    }
  },
  {
    "id": 8,
    "topic": "Whole Numbers",
    "question": "Zack and Mandy shared 120 sweets. After Zack gave Mandy 10 sweets, he had 2 times as many sweets as Mandy. How many sweets did each of them have at 1st?",
    "answer": "Mandy: 30 sweets; Zack: 90 sweets",
    "model": "bar-change",
    "hint": "After the transfer, Zack and Mandy are in a 2:1 ratio. Use the total of 120 to find their after-transfer amounts, then reverse the 10-sweet transfer.",
    "questionZh": "扎克和曼迪分120颗糖果。扎克给曼迪10颗糖果后，他的糖果数是曼迪的2倍。他们一开始各有多少颗糖果？",
    "hintZh": "转移后，扎克和曼迪的糖果数之比为2:1。利用总数120求出转移后各自的数量，再还原这次10颗糖果的转移。",
    "solution": {
      "en": {
        "strategy": "Find the sweets each child had at the end, then undo the 10 sweets that Zack gave.",
        "steps": [
          {
            "title": "Draw a model",
            "text": "At the end, Zack has 2 units and Mandy has 1 unit. The total is still 120 sweets."
          },
          {
            "title": "Find 1 unit",
            "text": "2 + 1 = 3 units. 3 units → 120, so 1 unit → 120 ÷ 3 = 40. Mandy ends with 40."
          },
          {
            "title": "Find Mandy's sweets at 1st",
            "text": "Mandy got 10 sweets from Zack, so take them away. 40 − 10 = 30."
          },
          {
            "title": "Find Zack's sweets at 1st",
            "text": "Zack ends with 2 × 40 = 80. He gave away 10, so add them back. 80 + 10 = 90."
          },
          {
            "title": "Check",
            "text": "30 + 90 = 120. After the gift, Zack has 80 and Mandy has 40. 80 = 2 × 40, which is correct."
          }
        ],
        "answerCheck": "Mandy: 30 sweets; Zack: 90 sweets"
      },
      "zh-Hans": {
        "strategy": "先求最后每人有多少颗糖果，再还原扎克给的10颗。",
        "steps": [
          {
            "title": "画模型",
            "text": "最后，扎克有2份，曼迪有1份。总数仍是120颗。"
          },
          {
            "title": "求1份",
            "text": "2 + 1 = 3份。3份 → 120，所以1份 → 120 ÷ 3 = 40。曼迪最后有40颗。"
          },
          {
            "title": "求曼迪一开始的糖果",
            "text": "曼迪从扎克那里得到10颗，所以要减去。40 − 10 = 30。"
          },
          {
            "title": "求扎克一开始的糖果",
            "text": "扎克最后有2 × 40 = 80颗。他给出了10颗，所以加回来。80 + 10 = 90。"
          },
          {
            "title": "检查",
            "text": "30 + 90 = 120。给了以后，扎克有80颗，曼迪有40颗。80 = 2 × 40，正确。"
          }
        ],
        "answerCheck": "答案：曼迪30颗糖；扎克90颗糖。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 44,
      "sourceMethod": "Printed method: transfer bar model; a 10-sweet transfer creates a three-unit total partition for Mandy's pre-transfer amount, then reverses the transfer for both children. Discrepancy with canonical data: none.",
      "en": {
        "viewBox": "0 0 680 300",
        "svg": "<text x=\"24\" y=\"28\" fill=\"#1d2939\" font-size=\"16\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"700\">Before transfer</text><text x=\"24\" y=\"48\" fill=\"#667085\" font-size=\"12\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">After Zack gives 10</text><text x=\"30\" y=\"90\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">Zack</text><rect x=\"105\" y=\"70\" width=\"180\" height=\"28\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><text x=\"30\" y=\"135\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">Mandy</text><rect x=\"105\" y=\"115\" width=\"120\" height=\"28\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><line x1=\"285\" y1=\"85\" x2=\"225\" y2=\"130\" stroke=\"#1d2939\" stroke-width=\"1.5\"/><path d=\"M 218 126 L 225 130 L 218 134\" stroke=\"#1d2939\" fill=\"none\" stroke-width=\"1.5\"/><text x=\"255.0\" y=\"78\" fill=\"#667085\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">10 sweets</text><text x=\"365\" y=\"90\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">Zack</text><rect x=\"440\" y=\"70\" width=\"65\" height=\"28\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"505\" y=\"70\" width=\"65\" height=\"28\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><text x=\"365\" y=\"135\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">Mandy</text><rect x=\"440\" y=\"115\" width=\"65\" height=\"28\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><path d=\"M 440 158 v 6 H 635 v -6\" stroke=\"#667085\" fill=\"none\" stroke-width=\"1.2\"/><text x=\"537.5\" y=\"178\" fill=\"#667085\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">120 = 3 units</text><text x=\"440\" y=\"184\" fill=\"#7f56d9\" font-size=\"12\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">1 unit = 40</text><path d=\"M 505 215 C 430 245 350 245 270 215\" stroke=\"#f79009\" fill=\"none\" stroke-width=\"1.5\"/><path d=\"M 277 213 l -7 2 l 4 6\" stroke=\"#f79009\" fill=\"none\" /><text x=\"385\" y=\"260\" fill=\"#f79009\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">reverse 10</text><rect x=\"80\" y=\"252\" width=\"145\" height=\"32\" fill=\"#ffffff\" stroke=\"#1d2939\" rx=\"3\" /><text x=\"152.5\" y=\"273.0\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"600\">? Zack at first</text><rect x=\"255\" y=\"252\" width=\"155\" height=\"32\" fill=\"#ffffff\" stroke=\"#1d2939\" rx=\"3\" /><text x=\"332.5\" y=\"273.0\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"600\">? Mandy at first</text>",
        "alt": "Zack-to-Mandy transfer diagram splits 120 into a two-to-one comparison and reverses the 10-sweet transfer."
      },
      "zh-Hans": {
        "viewBox": "0 0 680 300",
        "svg": "<text x=\"24\" y=\"28\" fill=\"#1d2939\" font-size=\"16\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"700\">转移前</text><text x=\"24\" y=\"48\" fill=\"#667085\" font-size=\"12\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">Zack给出10颗后</text><text x=\"30\" y=\"90\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">Zack</text><rect x=\"105\" y=\"70\" width=\"180\" height=\"28\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><text x=\"30\" y=\"135\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">Mandy</text><rect x=\"105\" y=\"115\" width=\"120\" height=\"28\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><line x1=\"285\" y1=\"85\" x2=\"225\" y2=\"130\" stroke=\"#1d2939\" stroke-width=\"1.5\"/><path d=\"M 218 126 L 225 130 L 218 134\" stroke=\"#1d2939\" fill=\"none\" stroke-width=\"1.5\"/><text x=\"255.0\" y=\"78\" fill=\"#667085\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">10颗糖</text><text x=\"365\" y=\"90\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">Zack</text><rect x=\"440\" y=\"70\" width=\"65\" height=\"28\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"505\" y=\"70\" width=\"65\" height=\"28\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><text x=\"365\" y=\"135\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">Mandy</text><rect x=\"440\" y=\"115\" width=\"65\" height=\"28\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><path d=\"M 440 158 v 6 H 635 v -6\" stroke=\"#667085\" fill=\"none\" stroke-width=\"1.2\"/><text x=\"537.5\" y=\"178\" fill=\"#667085\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">3份 = 120</text><text x=\"440\" y=\"184\" fill=\"#7f56d9\" font-size=\"12\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">1份 = 40</text><path d=\"M 505 215 C 430 245 350 245 270 215\" stroke=\"#f79009\" fill=\"none\" stroke-width=\"1.5\"/><path d=\"M 277 213 l -7 2 l 4 6\" stroke=\"#f79009\" fill=\"none\" /><text x=\"385\" y=\"260\" fill=\"#f79009\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">还原10颗</text><rect x=\"80\" y=\"252\" width=\"145\" height=\"32\" fill=\"#ffffff\" stroke=\"#1d2939\" rx=\"3\" /><text x=\"152.5\" y=\"273.0\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"600\">Zack原来 ?</text><rect x=\"255\" y=\"252\" width=\"155\" height=\"32\" fill=\"#ffffff\" stroke=\"#1d2939\" rx=\"3\" /><text x=\"332.5\" y=\"273.0\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"600\">Mandy原来 ?</text>",
        "alt": "Zack给Mandy转移糖果的图将120分为2比1，并还原10颗糖的转移。"
      }
    }
  },
  {
    "id": 9,
    "topic": "Whole Numbers",
    "question": "A basket contained 4 times as many blue balls as red balls. After 21 blue balls were taken away, there were 2 times as many red balls as blue balls. How many balls were there in the basket at 1st?",
    "answer": "30 balls",
    "model": "bar-change",
    "hint": "Draw the blue balls as 8 units and the red balls as 2 units, so that after the removal the new blue amount is exactly 1 unit. The 21 balls taken away are then 7 units.",
    "questionZh": "1个篮子里蓝球的数量是红球的4倍。取走21个蓝球后，红球数量是蓝球数量的2倍。篮子里一开始共有多少个球？",
    "hintZh": "把蓝球表示为8份，红球表示为2份，使取走后新的蓝球数正好是1份。取走的21个球就是7份。",
    "solution": {
      "en": {
        "strategy": "Use units to show the blue balls before and after, find 1 unit from the 21 taken, then find all the balls.",
        "steps": [
          {
            "title": "Draw a model",
            "text": "After, the red balls are 2 times the blue. Give red 2 units and blue 1 unit left."
          },
          {
            "title": "Find blue at 1st",
            "text": "At 1st, blue was 4 times red. 4 × 2 = 8 units of blue."
          },
          {
            "title": "Find 1 unit",
            "text": "21 blue balls were taken. That is 8 − 1 = 7 units. 7 units → 21, so 1 unit → 21 ÷ 7 = 3."
          },
          {
            "title": "Find all the balls at 1st",
            "text": "Blue 8 units + red 2 units = 10 units. 10 × 3 = 30."
          },
          {
            "title": "Check",
            "text": "Red = 6 and blue = 24. 24 = 4 × 6. After, 24 − 21 = 3 blue. 6 = 2 × 3, which is correct."
          }
        ],
        "answerCheck": "30 balls"
      },
      "zh-Hans": {
        "strategy": "用份数表示蓝球前后的数量，用取走的21个求出1份，再求全部的球。",
        "steps": [
          {
            "title": "画模型",
            "text": "取走后，红球是蓝球的2倍。红球画2份，剩下的蓝球画1份。"
          },
          {
            "title": "求一开始的蓝球",
            "text": "一开始蓝球是红球的4倍。4 × 2 = 8份蓝球。"
          },
          {
            "title": "求1份",
            "text": "取走了21个蓝球，就是8 − 1 = 7份。7份 → 21，所以1份 → 21 ÷ 7 = 3。"
          },
          {
            "title": "求一开始全部的球",
            "text": "蓝球8份 + 红球2份 = 10份。10 × 3 = 30。"
          },
          {
            "title": "检查",
            "text": "红球 = 6，蓝球 = 24。24 = 4 × 6。取走后剩24 − 21 = 3个蓝球。6 = 2 × 3，正确。"
          }
        ],
        "answerCheck": "答案：30个球。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 44,
      "sourceMethod": "Printed method: rescaled before/after ratio bars; model the initial 4:1 blue:red ratio as 8:2 units so removing 21 blue balls leaves the required 1:2 blue:red relation. Discrepancy with canonical data: none.",
      "en": {
        "viewBox": "0 0 680 300",
        "svg": "<text x=\"24\" y=\"28\" fill=\"#1d2939\" font-size=\"16\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"700\">Initial ratio 4 : 1</text><text x=\"24\" y=\"48\" fill=\"#667085\" font-size=\"12\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">after removal</text><text x=\"30\" y=\"85\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">Blue</text><rect x=\"105\" y=\"65\" width=\"48\" height=\"28\" fill=\"#fef0c7\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"153\" y=\"65\" width=\"48\" height=\"28\" fill=\"#fef0c7\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"201\" y=\"65\" width=\"48\" height=\"28\" fill=\"#fef0c7\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"249\" y=\"65\" width=\"48\" height=\"28\" fill=\"#fef0c7\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"297\" y=\"65\" width=\"48\" height=\"28\" fill=\"#fef0c7\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"345\" y=\"65\" width=\"48\" height=\"28\" fill=\"#fef0c7\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"393\" y=\"65\" width=\"48\" height=\"28\" fill=\"#fef0c7\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"441\" y=\"65\" width=\"48\" height=\"28\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><text x=\"30\" y=\"135\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">Red</text><rect x=\"105\" y=\"115\" width=\"48\" height=\"28\" fill=\"#fee4e2\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"153\" y=\"115\" width=\"48\" height=\"28\" fill=\"#fee4e2\" stroke=\"#98a2b3\" rx=\"3\" /><path d=\"M 105 55 v -6 H 441 v 6\" stroke=\"#667085\" fill=\"none\" stroke-width=\"1.2\"/><text x=\"273.0\" y=\"43\" fill=\"#667085\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">Initial ratio 4 : 1</text><path d=\"M 105 158 v 6 H 441 v -6\" stroke=\"#667085\" fill=\"none\" stroke-width=\"1.2\"/><text x=\"273.0\" y=\"178\" fill=\"#667085\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">remove 21</text><path d=\"M 285 185 L 285 215\" stroke=\"#f79009\" fill=\"none\" stroke-width=\"1.5\"/><path d=\"M 278 208 L 285 215 L 292 208\" stroke=\"#f79009\" fill=\"none\" stroke-width=\"1.5\"/><text x=\"30\" y=\"240\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">Blue</text><rect x=\"105\" y=\"220\" width=\"48\" height=\"28\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><text x=\"30\" y=\"285\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">Red</text><rect x=\"105\" y=\"265\" width=\"48\" height=\"28\" fill=\"#fee4e2\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"153\" y=\"265\" width=\"48\" height=\"28\" fill=\"#fee4e2\" stroke=\"#98a2b3\" rx=\"3\" /><text x=\"235\" y=\"238\" fill=\"#7f56d9\" font-size=\"12\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">1 unit = 3</text><path d=\"M 105 294 v 6 H 489 v -6\" stroke=\"#667085\" fill=\"none\" stroke-width=\"1.2\"/><text x=\"297.0\" y=\"314\" fill=\"#667085\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">? balls at first</text>",
        "alt": "Eight blue units and two red units show removal of seven blue units labelled 21, leaving a one-to-two relationship."
      },
      "zh-Hans": {
        "viewBox": "0 0 680 300",
        "svg": "<text x=\"24\" y=\"28\" fill=\"#1d2939\" font-size=\"16\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"700\">初始比4 : 1</text><text x=\"24\" y=\"48\" fill=\"#667085\" font-size=\"12\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">取走后</text><text x=\"30\" y=\"85\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">蓝球</text><rect x=\"105\" y=\"65\" width=\"48\" height=\"28\" fill=\"#fef0c7\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"153\" y=\"65\" width=\"48\" height=\"28\" fill=\"#fef0c7\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"201\" y=\"65\" width=\"48\" height=\"28\" fill=\"#fef0c7\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"249\" y=\"65\" width=\"48\" height=\"28\" fill=\"#fef0c7\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"297\" y=\"65\" width=\"48\" height=\"28\" fill=\"#fef0c7\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"345\" y=\"65\" width=\"48\" height=\"28\" fill=\"#fef0c7\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"393\" y=\"65\" width=\"48\" height=\"28\" fill=\"#fef0c7\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"441\" y=\"65\" width=\"48\" height=\"28\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><text x=\"30\" y=\"135\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">红球</text><rect x=\"105\" y=\"115\" width=\"48\" height=\"28\" fill=\"#fee4e2\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"153\" y=\"115\" width=\"48\" height=\"28\" fill=\"#fee4e2\" stroke=\"#98a2b3\" rx=\"3\" /><path d=\"M 105 55 v -6 H 441 v 6\" stroke=\"#667085\" fill=\"none\" stroke-width=\"1.2\"/><text x=\"273.0\" y=\"43\" fill=\"#667085\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">初始比4 : 1</text><path d=\"M 105 158 v 6 H 441 v -6\" stroke=\"#667085\" fill=\"none\" stroke-width=\"1.2\"/><text x=\"273.0\" y=\"178\" fill=\"#667085\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">取走21个</text><path d=\"M 285 185 L 285 215\" stroke=\"#f79009\" fill=\"none\" stroke-width=\"1.5\"/><path d=\"M 278 208 L 285 215 L 292 208\" stroke=\"#f79009\" fill=\"none\" stroke-width=\"1.5\"/><text x=\"30\" y=\"240\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">蓝球</text><rect x=\"105\" y=\"220\" width=\"48\" height=\"28\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><text x=\"30\" y=\"285\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">红球</text><rect x=\"105\" y=\"265\" width=\"48\" height=\"28\" fill=\"#fee4e2\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"153\" y=\"265\" width=\"48\" height=\"28\" fill=\"#fee4e2\" stroke=\"#98a2b3\" rx=\"3\" /><text x=\"235\" y=\"238\" fill=\"#7f56d9\" font-size=\"12\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">1份 = 3</text><path d=\"M 105 294 v 6 H 489 v -6\" stroke=\"#667085\" fill=\"none\" stroke-width=\"1.2\"/><text x=\"297.0\" y=\"314\" fill=\"#667085\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">起初 ? 个球</text>",
        "alt": "蓝球8份、红球2份的图中取走标为21的7份蓝球，剩下蓝球1份对红球2份。"
      }
    }
  },
  {
    "id": 10,
    "topic": "Fractions",
    "question": "Nancy had 1/3 as much money as Ben. Lucy had $20 more than Ben. They had $132 altogether. How much did each of them have?",
    "answer": "Nancy: $16; Ben: $48; Lucy: $68",
    "model": "money-units",
    "hint": "Let Nancy be 1 unit and Ben be 3 units. Remove Lucy's extra $20 from the total before dividing the remaining 7 units.",
    "questionZh": "南希的钱是本的1/3。露西的钱比本多$20。他们一共有$132。每个人各有多少钱？",
    "hintZh": "设南希为1个单位，本为3个单位。先从总数中减去露西多出的$20，再把剩余部分按7个单位分配。",
    "solution": {
      "en": {
        "strategy": "Take away Lucy's extra $20, find 1 unit, then find each person's money.",
        "steps": [
          {
            "title": "Draw a model",
            "text": "Nancy has 1 unit. Ben has 3 units. Lucy has 3 units and $20 more."
          },
          {
            "title": "Take away the extra",
            "text": "Lucy's extra $20 is not a unit, so take it away. $132 − $20 = $112."
          },
          {
            "title": "Find 1 unit",
            "text": "1 + 3 + 3 = 7 units. 7 units → $112, so 1 unit → $112 ÷ 7 = $16. Nancy has $16."
          },
          {
            "title": "Find Ben and Lucy",
            "text": "Ben has 3 units. 3 × $16 = $48. Lucy has $20 more than Ben. $48 + $20 = $68."
          },
          {
            "title": "Check",
            "text": "$16 + $48 + $68 = $132. $16 × 3 = $48, so Nancy has 1/3 of Ben's money, which is correct."
          }
        ],
        "answerCheck": "Nancy: $16; Ben: $48; Lucy: $68"
      },
      "zh-Hans": {
        "strategy": "先去掉露西多出的$20，求出1份，再求每个人的钱。",
        "steps": [
          {
            "title": "画模型",
            "text": "南希有1份。本有3份。露西有3份再多$20。"
          },
          {
            "title": "去掉多出的部分",
            "text": "露西多出的$20不是份，所以先减去。$132 − $20 = $112。"
          },
          {
            "title": "求1份",
            "text": "1 + 3 + 3 = 7份。7份 → $112，所以1份 → $112 ÷ 7 = $16。南希有$16。"
          },
          {
            "title": "求本和露西的钱",
            "text": "本有3份。3 × $16 = $48。露西比本多$20。$48 + $20 = $68。"
          },
          {
            "title": "检查",
            "text": "$16 + $48 + $68 = $132。$16 × 3 = $48，所以南希的钱是本的1/3，正确。"
          }
        ],
        "answerCheck": "答案：南希$16；本$48；露西$68。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 44,
      "sourceMethod": "Printed method: money-unit bars; remove Lucy's fixed extra amount, then partition the remaining total into Nancy's one unit, Ben's three, and Lucy's three. Discrepancy with canonical data: none.",
      "en": {
        "viewBox": "0 0 680 300",
        "svg": "<text x=\"24\" y=\"28\" fill=\"#1d2939\" font-size=\"16\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"700\">Total $132</text><text x=\"24\" y=\"48\" fill=\"#667085\" font-size=\"12\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">7 equal units</text><text x=\"25\" y=\"85\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">Nancy</text><rect x=\"105\" y=\"65\" width=\"52\" height=\"28\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><text x=\"25\" y=\"130\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">Ben</text><rect x=\"105\" y=\"110\" width=\"52\" height=\"28\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"157\" y=\"110\" width=\"52\" height=\"28\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"209\" y=\"110\" width=\"52\" height=\"28\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><text x=\"25\" y=\"175\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">Lucy</text><rect x=\"105\" y=\"155\" width=\"52\" height=\"28\" fill=\"#ebe9fe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"157\" y=\"155\" width=\"52\" height=\"28\" fill=\"#ebe9fe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"209\" y=\"155\" width=\"52\" height=\"28\" fill=\"#ebe9fe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"261\" y=\"155\" width=\"70\" height=\"28\" fill=\"#fef0c7\" stroke=\"#f79009\" rx=\"3\" stroke-dasharray=\"4 3\"/><text x=\"296\" y=\"174\" fill=\"#f79009\" font-size=\"11\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">$20 more</text><path d=\"M 105 205 v 6 H 331 v -6\" stroke=\"#667085\" fill=\"none\" stroke-width=\"1.2\"/><text x=\"218.0\" y=\"225\" fill=\"#667085\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">Total $132</text><line x1=\"335\" y1=\"170\" x2=\"455\" y2=\"170\" stroke=\"#1d2939\" stroke-width=\"1.5\"/><path d=\"M 448 166 L 455 170 L 448 174\" stroke=\"#1d2939\" fill=\"none\" stroke-width=\"1.5\"/><text x=\"395.0\" y=\"163\" fill=\"#667085\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">remove $20</text><text x=\"390\" y=\"208\" fill=\"#7f56d9\" font-size=\"13\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">7 equal units</text><line x1=\"455\" y1=\"225\" x2=\"455\" y2=\"245\" stroke=\"#1d2939\" stroke-width=\"1.5\"/><path d=\"M 448 241 L 455 245 L 448 249\" stroke=\"#1d2939\" fill=\"none\" stroke-width=\"1.5\"/><rect x=\"375\" y=\"252\" width=\"90\" height=\"30\" fill=\"#ffffff\" stroke=\"#1d2939\" rx=\"3\" /><text x=\"420.0\" y=\"272.0\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"600\">? Nancy</text><rect x=\"475\" y=\"252\" width=\"80\" height=\"30\" fill=\"#ffffff\" stroke=\"#1d2939\" rx=\"3\" /><text x=\"515.0\" y=\"272.0\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"600\">? Ben</text><rect x=\"565\" y=\"252\" width=\"80\" height=\"30\" fill=\"#ffffff\" stroke=\"#1d2939\" rx=\"3\" /><text x=\"605.0\" y=\"272.0\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"600\">? Lucy</text>",
        "alt": "Nancy, Ben, and Lucy money-unit bars separate Lucy’s additional $20 from the seven equal units."
      },
      "zh-Hans": {
        "viewBox": "0 0 680 300",
        "svg": "<text x=\"24\" y=\"28\" fill=\"#1d2939\" font-size=\"16\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"700\">合计$132</text><text x=\"24\" y=\"48\" fill=\"#667085\" font-size=\"12\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">7个等份</text><text x=\"25\" y=\"85\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">Nancy</text><rect x=\"105\" y=\"65\" width=\"52\" height=\"28\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><text x=\"25\" y=\"130\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">Ben</text><rect x=\"105\" y=\"110\" width=\"52\" height=\"28\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"157\" y=\"110\" width=\"52\" height=\"28\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"209\" y=\"110\" width=\"52\" height=\"28\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><text x=\"25\" y=\"175\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">Lucy</text><rect x=\"105\" y=\"155\" width=\"52\" height=\"28\" fill=\"#ebe9fe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"157\" y=\"155\" width=\"52\" height=\"28\" fill=\"#ebe9fe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"209\" y=\"155\" width=\"52\" height=\"28\" fill=\"#ebe9fe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"261\" y=\"155\" width=\"70\" height=\"28\" fill=\"#fef0c7\" stroke=\"#f79009\" rx=\"3\" stroke-dasharray=\"4 3\"/><text x=\"296\" y=\"174\" fill=\"#f79009\" font-size=\"11\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">多$20</text><path d=\"M 105 205 v 6 H 331 v -6\" stroke=\"#667085\" fill=\"none\" stroke-width=\"1.2\"/><text x=\"218.0\" y=\"225\" fill=\"#667085\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">合计$132</text><line x1=\"335\" y1=\"170\" x2=\"455\" y2=\"170\" stroke=\"#1d2939\" stroke-width=\"1.5\"/><path d=\"M 448 166 L 455 170 L 448 174\" stroke=\"#1d2939\" fill=\"none\" stroke-width=\"1.5\"/><text x=\"395.0\" y=\"163\" fill=\"#667085\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">减去$20</text><text x=\"390\" y=\"208\" fill=\"#7f56d9\" font-size=\"13\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">7个等份</text><line x1=\"455\" y1=\"225\" x2=\"455\" y2=\"245\" stroke=\"#1d2939\" stroke-width=\"1.5\"/><path d=\"M 448 241 L 455 245 L 448 249\" stroke=\"#1d2939\" fill=\"none\" stroke-width=\"1.5\"/><rect x=\"375\" y=\"252\" width=\"90\" height=\"30\" fill=\"#ffffff\" stroke=\"#1d2939\" rx=\"3\" /><text x=\"420.0\" y=\"272.0\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"600\">Nancy ?</text><rect x=\"475\" y=\"252\" width=\"80\" height=\"30\" fill=\"#ffffff\" stroke=\"#1d2939\" rx=\"3\" /><text x=\"515.0\" y=\"272.0\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"600\">Ben ?</text><rect x=\"565\" y=\"252\" width=\"80\" height=\"30\" fill=\"#ffffff\" stroke=\"#1d2939\" rx=\"3\" /><text x=\"605.0\" y=\"272.0\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"600\">Lucy ?</text>",
        "alt": "Nancy、Ben和Lucy的金额单位条将Lucy多出的$20与7个等份分开。"
      }
    }
  },
  {
    "id": 11,
    "topic": "Fractions",
    "question": "There were 3 parcels, A, B and C. The mass of Parcel B was 3/4 kg less than the mass of Parcel A. The mass of Parcel C was 2/3 kg more than the mass of Parcel B. If the mass of Parcel A was 4 1/2 kg, what was the mass of Parcel C?",
    "answer": "4 5/12 kg",
    "model": "mass-bar",
    "hint": "Parcel A is 4 1/2 kg. Subtract 3/4 kg to find Parcel B, then add 2/3 kg to find Parcel C. Change to a common denominator before adding or subtracting.",
    "questionZh": "有3个包裹，A、B和C。包裹B的质量比包裹A少3/4 kg。包裹C的质量比包裹B多2/3 kg。若包裹A的质量是4 1/2 kg，包裹C的质量是多少？",
    "hintZh": "从4 1/2 kg中减去3/4 kg，求出包裹B的质量，再加上2/3 kg。分数相加或相减时，使用公分母。",
    "solution": {
      "en": {
        "strategy": "Find Parcel B from Parcel A, then find Parcel C from Parcel B.",
        "steps": [
          {
            "title": "Draw a model",
            "text": "Draw A as 4 1/2 kg. B is 3/4 kg shorter than A. C is 2/3 kg longer than B."
          },
          {
            "title": "Find Parcel B",
            "text": "B is 3/4 kg less, so subtract. Change to quarters: 4 1/2 = 18/4. 18/4 − 3/4 = 15/4 = 3 3/4 kg."
          },
          {
            "title": "Find Parcel C",
            "text": "C is 2/3 kg more than B, so add. Change to twelfths: 15/4 = 45/12 and 2/3 = 8/12."
          },
          {
            "title": "Add the masses",
            "text": "45/12 + 8/12 = 53/12. 53/12 = 4 5/12 kg."
          },
          {
            "title": "Check",
            "text": "Work backwards. 4 5/12 − 2/3 = 3 3/4 kg. 3 3/4 + 3/4 = 4 1/2 kg, which is Parcel A."
          }
        ],
        "answerCheck": "4 5/12 kg"
      },
      "zh-Hans": {
        "strategy": "先由包裹A求包裹B，再由包裹B求包裹C。",
        "steps": [
          {
            "title": "画模型",
            "text": "A画成4 1/2 kg。B比A短3/4 kg。C比B长2/3 kg。"
          },
          {
            "title": "求包裹B",
            "text": "B少3/4 kg，所以用减法。化成分母是4的分数：4 1/2 = 18/4。18/4 − 3/4 = 15/4 = 3 3/4 kg。"
          },
          {
            "title": "求包裹C",
            "text": "C比B多2/3 kg，所以用加法。化成分母是12的分数：15/4 = 45/12，2/3 = 8/12。"
          },
          {
            "title": "把质量相加",
            "text": "45/12 + 8/12 = 53/12。53/12 = 4 5/12 kg。"
          },
          {
            "title": "检查",
            "text": "倒推。4 5/12 − 2/3 = 3 3/4 kg。3 3/4 + 3/4 = 4 1/2 kg，正是包裹A。"
          }
        ],
        "answerCheck": "答案：4 5/12 kg。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 45,
      "sourceMethod": "Printed method: mass-offset bars followed by fraction arithmetic with common denominators; step from A down to B, then from B up to C. Discrepancy with canonical data: none.",
      "en": {
        "viewBox": "0 0 680 300",
        "svg": "<text x=\"24\" y=\"28\" fill=\"#1d2939\" font-size=\"16\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"700\">Mass comparison</text><text x=\"24\" y=\"48\" fill=\"#667085\" font-size=\"12\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">A − ¾ → B; B + ⅔ → C</text><text x=\"25\" y=\"85\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">Parcel A</text><rect x=\"125\" y=\"65\" width=\"360\" height=\"28\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><text x=\"305\" y=\"85\" fill=\"#1d2939\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"600\">4½ kg</text><text x=\"25\" y=\"135\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">Parcel B</text><rect x=\"125\" y=\"115\" width=\"300\" height=\"28\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><path d=\"M 425 110 v 6 H 485 v -6\" stroke=\"#667085\" fill=\"none\" stroke-width=\"1.2\"/><text x=\"455.0\" y=\"130\" fill=\"#667085\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">¾ kg less</text><text x=\"25\" y=\"185\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">Parcel C</text><rect x=\"125\" y=\"165\" width=\"300\" height=\"28\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"425\" y=\"165\" width=\"60\" height=\"28\" fill=\"#ebe9fe\" stroke=\"#98a2b3\" rx=\"3\" /><path d=\"M 425 160 v -6 H 485 v 6\" stroke=\"#667085\" fill=\"none\" stroke-width=\"1.2\"/><text x=\"455.0\" y=\"148\" fill=\"#667085\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">⅔ kg more</text><rect x=\"520\" y=\"70\" width=\"120\" height=\"34\" fill=\"#fff\" stroke=\"#98a2b3\" rx=\"3\" /><text x=\"580\" y=\"92\" fill=\"#1d2939\" font-size=\"11\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">A − ¾ → B</text><rect x=\"520\" y=\"115\" width=\"120\" height=\"34\" fill=\"#fff\" stroke=\"#98a2b3\" rx=\"3\" /><text x=\"580\" y=\"137\" fill=\"#1d2939\" font-size=\"11\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">B + ⅔ → C</text><text x=\"580\" y=\"170\" fill=\"#667085\" font-size=\"10\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">3/4 = 9/12; 2/3 = 8/12</text><line x1=\"485\" y1=\"230\" x2=\"560\" y2=\"230\" stroke=\"#1d2939\" stroke-width=\"1.5\"/><path d=\"M 553 226 L 560 230 L 553 234\" stroke=\"#1d2939\" fill=\"none\" stroke-width=\"1.5\"/><rect x=\"565\" y=\"213\" width=\"90\" height=\"34\" fill=\"#ffffff\" stroke=\"#1d2939\" rx=\"3\" /><text x=\"610.0\" y=\"235.0\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"600\">C为 ? kg</text>",
        "alt": "Parcel mass bars show A, B shorter by three-quarters kilogram, and C longer than B by two-thirds kilogram with a common-denominator work lane."
      },
      "zh-Hans": {
        "viewBox": "0 0 680 300",
        "svg": "<text x=\"24\" y=\"28\" fill=\"#1d2939\" font-size=\"16\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"700\">质量比较</text><text x=\"24\" y=\"48\" fill=\"#667085\" font-size=\"12\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">A − ¾ → B; B + ⅔ → C</text><text x=\"25\" y=\"85\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">包裹A</text><rect x=\"125\" y=\"65\" width=\"360\" height=\"28\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><text x=\"305\" y=\"85\" fill=\"#1d2939\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"600\">4½ kg</text><text x=\"25\" y=\"135\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">包裹B</text><rect x=\"125\" y=\"115\" width=\"300\" height=\"28\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><path d=\"M 425 110 v 6 H 485 v -6\" stroke=\"#667085\" fill=\"none\" stroke-width=\"1.2\"/><text x=\"455.0\" y=\"130\" fill=\"#667085\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">少¾ kg</text><text x=\"25\" y=\"185\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">包裹C</text><rect x=\"125\" y=\"165\" width=\"300\" height=\"28\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"425\" y=\"165\" width=\"60\" height=\"28\" fill=\"#ebe9fe\" stroke=\"#98a2b3\" rx=\"3\" /><path d=\"M 425 160 v -6 H 485 v 6\" stroke=\"#667085\" fill=\"none\" stroke-width=\"1.2\"/><text x=\"455.0\" y=\"148\" fill=\"#667085\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">多⅔ kg</text><rect x=\"520\" y=\"70\" width=\"120\" height=\"34\" fill=\"#fff\" stroke=\"#98a2b3\" rx=\"3\" /><text x=\"580\" y=\"92\" fill=\"#1d2939\" font-size=\"11\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">A − ¾ → B</text><rect x=\"520\" y=\"115\" width=\"120\" height=\"34\" fill=\"#fff\" stroke=\"#98a2b3\" rx=\"3\" /><text x=\"580\" y=\"137\" fill=\"#1d2939\" font-size=\"11\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">B + ⅔ → C</text><text x=\"580\" y=\"170\" fill=\"#667085\" font-size=\"10\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">3/4 = 9/12; 2/3 = 8/12</text><line x1=\"485\" y1=\"230\" x2=\"560\" y2=\"230\" stroke=\"#1d2939\" stroke-width=\"1.5\"/><path d=\"M 553 226 L 560 230 L 553 234\" stroke=\"#1d2939\" fill=\"none\" stroke-width=\"1.5\"/><rect x=\"565\" y=\"213\" width=\"90\" height=\"34\" fill=\"#ffffff\" stroke=\"#1d2939\" rx=\"3\" /><text x=\"610.0\" y=\"235.0\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"600\">C为 ? kg</text>",
        "alt": "包裹质量条显示A，B比A少¾ kg，C比B多⅔ kg，并附通分运算轨迹。"
      }
    }
  },
  {
    "id": 12,
    "topic": "Fractions",
    "question": "Mr Rice spent 1/5 of his salary on food and 2/3 on clothing. 1/2 of the remaining amount was given to his wife and he saved the rest. If he had saved $520, what was Mr Rice's salary?",
    "answer": "$7800",
    "model": "fraction-of-remainder",
    "hint": "Express 1/5 and 2/3 in fifteenths. After food and clothing, split the remaining fraction equally between his wife and his savings.",
    "questionZh": "赖斯先生把工资的1/5花在食物上，把2/3花在衣物上。剩余金额的1/2给了妻子，其余存起来。如果他存了$520，赖斯先生的工资是多少？",
    "hintZh": "将1/5和2/3化为以15为分母的分数。扣除食物和衣物的开支后，把剩余的分数在妻子和储蓄之间平均分配。",
    "solution": {
      "en": {
        "strategy": "Split the salary into 15 units, find the units he saved, then find the whole salary.",
        "steps": [
          {
            "title": "Use the same units",
            "text": "Change both fractions to fifteenths. 1/5 = 3/15 and 2/3 = 10/15."
          },
          {
            "title": "Draw a model",
            "text": "Draw 15 units. Food is 3 units and clothing is 10 units."
          },
          {
            "title": "Find the savings",
            "text": "15 − 3 − 10 = 2 units are left. 1/2 of 2 units goes to his wife. So he saves 1 unit."
          },
          {
            "title": "Find the salary",
            "text": "1 unit → $520. The salary is 15 units. 15 × $520 = $7800."
          },
          {
            "title": "Check",
            "text": "Food 3 × $520 = $1560. Clothing 10 × $520 = $5200. $7800 − $1560 − $5200 = $1040. 1/2 of $1040 is $520."
          }
        ],
        "answerCheck": "$7800"
      },
      "zh-Hans": {
        "strategy": "把工资分成15份，求出存的是几份，再求全部工资。",
        "steps": [
          {
            "title": "化成同样的份",
            "text": "把2个分数都化成分母是15的分数。1/5 = 3/15，2/3 = 10/15。"
          },
          {
            "title": "画模型",
            "text": "画15份。食物是3份，衣物是10份。"
          },
          {
            "title": "求存款",
            "text": "剩下15 − 3 − 10 = 2份。2份的1/2给妻子，所以他存了1份。"
          },
          {
            "title": "求工资",
            "text": "1份 → $520。工资是15份。15 × $520 = $7800。"
          },
          {
            "title": "检查",
            "text": "食物3 × $520 = $1560。衣物10 × $520 = $5200。$7800 − $1560 − $5200 = $1040。$1040的1/2是$520。"
          }
        ],
        "answerCheck": "答案：$7800。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 45,
      "sourceMethod": "Printed method: convert the spending fractions to fifteenths, then use a 15-unit salary strip in which savings is one unit. Discrepancy with canonical data: none.",
      "en": {
        "viewBox": "0 0 680 300",
        "svg": "<text x=\"24\" y=\"28\" fill=\"#1d2939\" font-size=\"16\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"700\">Salary in 15 equal units</text><text x=\"24\" y=\"48\" fill=\"#667085\" font-size=\"12\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">Food 1/5 = 3/15     Clothing 2/3 = 10/15</text><rect x=\"35\" y=\"85\" width=\"38\" height=\"34\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"73\" y=\"85\" width=\"38\" height=\"34\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"111\" y=\"85\" width=\"38\" height=\"34\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"149\" y=\"85\" width=\"38\" height=\"34\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"187\" y=\"85\" width=\"38\" height=\"34\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"225\" y=\"85\" width=\"38\" height=\"34\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"263\" y=\"85\" width=\"38\" height=\"34\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"301\" y=\"85\" width=\"38\" height=\"34\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"339\" y=\"85\" width=\"38\" height=\"34\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"377\" y=\"85\" width=\"38\" height=\"34\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"415\" y=\"85\" width=\"38\" height=\"34\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"453\" y=\"85\" width=\"38\" height=\"34\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"491\" y=\"85\" width=\"38\" height=\"34\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"529\" y=\"85\" width=\"38\" height=\"34\" fill=\"#ebe9fe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"567\" y=\"85\" width=\"38\" height=\"34\" fill=\"#fef0c7\" stroke=\"#98a2b3\" rx=\"3\" /><path d=\"M 35 75 v -6 H 149 v 6\" stroke=\"#667085\" fill=\"none\" stroke-width=\"1.2\"/><text x=\"92.0\" y=\"63\" fill=\"#667085\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">Food</text><path d=\"M 149 75 v -6 H 529 v 6\" stroke=\"#667085\" fill=\"none\" stroke-width=\"1.2\"/><text x=\"339.0\" y=\"63\" fill=\"#667085\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">Clothing</text><path d=\"M 529 75 v -6 H 567 v 6\" stroke=\"#667085\" fill=\"none\" stroke-width=\"1.2\"/><text x=\"548.0\" y=\"63\" fill=\"#667085\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">Wife</text><path d=\"M 567 75 v -6 H 605 v 6\" stroke=\"#667085\" fill=\"none\" stroke-width=\"1.2\"/><text x=\"586.0\" y=\"63\" fill=\"#667085\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">Savings</text><text x=\"586\" y=\"140\" fill=\"#f79009\" font-size=\"11\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"700\">$520</text><text x=\"35\" y=\"190\" fill=\"#667085\" font-size=\"12\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">F = Food   C = Clothing   W = Wife   S = Savings</text><line x1=\"235\" y1=\"240\" x2=\"470\" y2=\"240\" stroke=\"#1d2939\" stroke-width=\"1.5\"/><path d=\"M 463 236 L 470 240 L 463 244\" stroke=\"#1d2939\" fill=\"none\" stroke-width=\"1.5\"/><rect x=\"475\" y=\"220\" width=\"165\" height=\"40\" fill=\"#ffffff\" stroke=\"#1d2939\" rx=\"3\" /><text x=\"557.5\" y=\"245.0\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"600\">15 units × one-unit value → ? salary</text>",
        "alt": "Fifteen-cell salary strip allocates food, clothing, wife, and savings, with the savings cell labelled $520."
      },
      "zh-Hans": {
        "viewBox": "0 0 680 300",
        "svg": "<text x=\"24\" y=\"28\" fill=\"#1d2939\" font-size=\"16\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"700\">工资的15个等份</text><text x=\"24\" y=\"48\" fill=\"#667085\" font-size=\"12\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">食物1/5 = 3/15     衣服2/3 = 10/15</text><rect x=\"35\" y=\"85\" width=\"38\" height=\"34\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"73\" y=\"85\" width=\"38\" height=\"34\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"111\" y=\"85\" width=\"38\" height=\"34\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"149\" y=\"85\" width=\"38\" height=\"34\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"187\" y=\"85\" width=\"38\" height=\"34\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"225\" y=\"85\" width=\"38\" height=\"34\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"263\" y=\"85\" width=\"38\" height=\"34\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"301\" y=\"85\" width=\"38\" height=\"34\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"339\" y=\"85\" width=\"38\" height=\"34\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"377\" y=\"85\" width=\"38\" height=\"34\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"415\" y=\"85\" width=\"38\" height=\"34\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"453\" y=\"85\" width=\"38\" height=\"34\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"491\" y=\"85\" width=\"38\" height=\"34\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"529\" y=\"85\" width=\"38\" height=\"34\" fill=\"#ebe9fe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"567\" y=\"85\" width=\"38\" height=\"34\" fill=\"#fef0c7\" stroke=\"#98a2b3\" rx=\"3\" /><path d=\"M 35 75 v -6 H 149 v 6\" stroke=\"#667085\" fill=\"none\" stroke-width=\"1.2\"/><text x=\"92.0\" y=\"63\" fill=\"#667085\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">食物</text><path d=\"M 149 75 v -6 H 529 v 6\" stroke=\"#667085\" fill=\"none\" stroke-width=\"1.2\"/><text x=\"339.0\" y=\"63\" fill=\"#667085\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">衣服</text><path d=\"M 529 75 v -6 H 567 v 6\" stroke=\"#667085\" fill=\"none\" stroke-width=\"1.2\"/><text x=\"548.0\" y=\"63\" fill=\"#667085\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">妻子</text><path d=\"M 567 75 v -6 H 605 v 6\" stroke=\"#667085\" fill=\"none\" stroke-width=\"1.2\"/><text x=\"586.0\" y=\"63\" fill=\"#667085\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">储蓄</text><text x=\"586\" y=\"140\" fill=\"#f79009\" font-size=\"11\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"700\">$520</text><text x=\"35\" y=\"190\" fill=\"#667085\" font-size=\"12\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">F = 食物   C = 衣服   W = 妻子   S = 储蓄</text><line x1=\"235\" y1=\"240\" x2=\"470\" y2=\"240\" stroke=\"#1d2939\" stroke-width=\"1.5\"/><path d=\"M 463 236 L 470 240 L 463 244\" stroke=\"#1d2939\" fill=\"none\" stroke-width=\"1.5\"/><rect x=\"475\" y=\"220\" width=\"165\" height=\"40\" fill=\"#ffffff\" stroke=\"#1d2939\" rx=\"3\" /><text x=\"557.5\" y=\"245.0\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"600\">15份 × 1份金额 → 工资 ?</text>",
        "alt": "15格工资条分配食物、衣服、妻子和储蓄，储蓄格标为$520。"
      }
    }
  },
  {
    "id": 13,
    "topic": "Fractions",
    "question": "Sam had some marbles. He gave 1/7 of them to his brother. 2/3 of the remaining marbles were given to his cousin. The rest were kept in a box. If 48 marbles were kept in the box, how many more marbles did Sam give to his cousin than to his brother?",
    "answer": "72 marbles",
    "model": "fraction-of-remainder",
    "hint": "After giving 1/7 away, the remaining 6/7 is split into 2/3 for the cousin and 1/3 kept. Work backwards from the 48 kept marbles.",
    "questionZh": "萨姆有一些弹珠。他把其中的1/7给了弟弟。剩余弹珠的2/3给了表亲，其余放在一个盒子里。如果盒子里有48颗弹珠，萨姆给表亲的弹珠比给弟弟的多多少颗？",
    "hintZh": "给出1/7后，剩余的6/7分为给表亲的2/3和保留的1/3。从盒中保留的48颗弹珠倒推。",
    "solution": {
      "en": {
        "strategy": "Split the marbles into 7 units, find 1 unit from the box, then compare the cousin's and brother's shares.",
        "steps": [
          {
            "title": "Draw a model",
            "text": "Draw 7 units. The brother gets 1 unit. 7 − 1 = 6 units remain."
          },
          {
            "title": "Split the remaining marbles",
            "text": "The cousin gets 2/3 of 6 units, which is 4 units. The box keeps 6 − 4 = 2 units."
          },
          {
            "title": "Find 1 unit",
            "text": "The box has 48 marbles. 2 units → 48, so 1 unit → 48 ÷ 2 = 24."
          },
          {
            "title": "Find how many more",
            "text": "The cousin has 4 units and the brother has 1 unit. 4 − 1 = 3 units. 3 × 24 = 72."
          },
          {
            "title": "Check",
            "text": "Brother 24, cousin 4 × 24 = 96, box 48. 96 − 24 = 72. After the brother, 96 + 48 = 144 remain. 2/3 of 144 is 96."
          }
        ],
        "answerCheck": "72 marbles"
      },
      "zh-Hans": {
        "strategy": "把弹珠分成7份，用盒子里的弹珠求出1份，再比较表亲和弟弟得到的弹珠。",
        "steps": [
          {
            "title": "画模型",
            "text": "画7份。弟弟得到1份。剩下7 − 1 = 6份。"
          },
          {
            "title": "分剩下的弹珠",
            "text": "表亲得到6份的2/3，就是4份。盒子里有6 − 4 = 2份。"
          },
          {
            "title": "求1份",
            "text": "盒子里有48颗弹珠。2份 → 48，所以1份 → 48 ÷ 2 = 24。"
          },
          {
            "title": "求多多少",
            "text": "表亲有4份，弟弟有1份。4 − 1 = 3份。3 × 24 = 72。"
          },
          {
            "title": "检查",
            "text": "弟弟24颗，表亲4 × 24 = 96颗，盒子48颗。96 − 24 = 72。给弟弟后剩96 + 48 = 144颗。144的2/3是96。"
          }
        ],
        "answerCheck": "答案：72颗弹珠。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 45,
      "sourceMethod": "Printed method: fraction-of-remainder strip; the original amount resolves into brother 1 unit, cousin 4 units, and kept 2 units. Discrepancy with canonical data: none.",
      "en": {
        "viewBox": "0 0 680 300",
        "svg": "<text x=\"24\" y=\"28\" fill=\"#1d2939\" font-size=\"16\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"700\">Original marbles: 7 equal units</text><text x=\"24\" y=\"48\" fill=\"#667085\" font-size=\"12\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">cousin exceeds brother by 3 units</text><rect x=\"55\" y=\"95\" width=\"65\" height=\"36\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><text x=\"87.5\" y=\"118.0\" fill=\"#1d2939\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"600\">B</text><rect x=\"120\" y=\"95\" width=\"65\" height=\"36\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><text x=\"152.5\" y=\"118.0\" fill=\"#1d2939\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"600\">C</text><rect x=\"185\" y=\"95\" width=\"65\" height=\"36\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><text x=\"217.5\" y=\"118.0\" fill=\"#1d2939\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"600\">C</text><rect x=\"250\" y=\"95\" width=\"65\" height=\"36\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><text x=\"282.5\" y=\"118.0\" fill=\"#1d2939\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"600\">C</text><rect x=\"315\" y=\"95\" width=\"65\" height=\"36\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><text x=\"347.5\" y=\"118.0\" fill=\"#1d2939\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"600\">C</text><rect x=\"380\" y=\"95\" width=\"65\" height=\"36\" fill=\"#ebe9fe\" stroke=\"#98a2b3\" rx=\"3\" /><text x=\"412.5\" y=\"118.0\" fill=\"#1d2939\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"600\">K</text><rect x=\"445\" y=\"95\" width=\"65\" height=\"36\" fill=\"#ebe9fe\" stroke=\"#98a2b3\" rx=\"3\" /><text x=\"477.5\" y=\"118.0\" fill=\"#1d2939\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"600\">K</text><text x=\"55\" y=\"75\" fill=\"#12b76a\" font-size=\"11\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">brother</text><text x=\"220\" y=\"75\" fill=\"#3b82f6\" font-size=\"11\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">cousin</text><text x=\"390\" y=\"75\" fill=\"#7f56d9\" font-size=\"11\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">kept</text><path d=\"M 380 142 v 6 H 510 v -6\" stroke=\"#667085\" fill=\"none\" stroke-width=\"1.2\"/><text x=\"445.0\" y=\"162\" fill=\"#667085\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">2 kept units = 48</text><text x=\"380\" y=\"185\" fill=\"#7f56d9\" font-size=\"12\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">1 unit = 24</text><path d=\"M 120 215 v 6 H 380 v -6\" stroke=\"#667085\" fill=\"none\" stroke-width=\"1.2\"/><text x=\"250.0\" y=\"235\" fill=\"#667085\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">cousin exceeds brother by 3 units</text><line x1=\"380\" y1=\"230\" x2=\"500\" y2=\"230\" stroke=\"#1d2939\" stroke-width=\"1.5\"/><path d=\"M 493 226 L 500 230 L 493 234\" stroke=\"#1d2939\" fill=\"none\" stroke-width=\"1.5\"/><rect x=\"510\" y=\"210\" width=\"135\" height=\"40\" fill=\"#ffffff\" stroke=\"#1d2939\" rx=\"3\" /><text x=\"577.5\" y=\"235.0\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"600\">? more marbles</text>",
        "alt": "Seven-unit marble bar separates brother, cousin, and two kept units labelled 48."
      },
      "zh-Hans": {
        "viewBox": "0 0 680 300",
        "svg": "<text x=\"24\" y=\"28\" fill=\"#1d2939\" font-size=\"16\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"700\">原有弹珠：7个等份</text><text x=\"24\" y=\"48\" fill=\"#667085\" font-size=\"12\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">表亲比兄弟多3份</text><rect x=\"55\" y=\"95\" width=\"65\" height=\"36\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><text x=\"87.5\" y=\"118.0\" fill=\"#1d2939\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"600\">B</text><rect x=\"120\" y=\"95\" width=\"65\" height=\"36\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><text x=\"152.5\" y=\"118.0\" fill=\"#1d2939\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"600\">C</text><rect x=\"185\" y=\"95\" width=\"65\" height=\"36\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><text x=\"217.5\" y=\"118.0\" fill=\"#1d2939\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"600\">C</text><rect x=\"250\" y=\"95\" width=\"65\" height=\"36\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><text x=\"282.5\" y=\"118.0\" fill=\"#1d2939\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"600\">C</text><rect x=\"315\" y=\"95\" width=\"65\" height=\"36\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><text x=\"347.5\" y=\"118.0\" fill=\"#1d2939\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"600\">C</text><rect x=\"380\" y=\"95\" width=\"65\" height=\"36\" fill=\"#ebe9fe\" stroke=\"#98a2b3\" rx=\"3\" /><text x=\"412.5\" y=\"118.0\" fill=\"#1d2939\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"600\">K</text><rect x=\"445\" y=\"95\" width=\"65\" height=\"36\" fill=\"#ebe9fe\" stroke=\"#98a2b3\" rx=\"3\" /><text x=\"477.5\" y=\"118.0\" fill=\"#1d2939\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"600\">K</text><text x=\"55\" y=\"75\" fill=\"#12b76a\" font-size=\"11\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">兄弟</text><text x=\"220\" y=\"75\" fill=\"#3b82f6\" font-size=\"11\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">表亲</text><text x=\"390\" y=\"75\" fill=\"#7f56d9\" font-size=\"11\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">留在盒中</text><path d=\"M 380 142 v 6 H 510 v -6\" stroke=\"#667085\" fill=\"none\" stroke-width=\"1.2\"/><text x=\"445.0\" y=\"162\" fill=\"#667085\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">留下2份 = 48</text><text x=\"380\" y=\"185\" fill=\"#7f56d9\" font-size=\"12\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">1份 = 24</text><path d=\"M 120 215 v 6 H 380 v -6\" stroke=\"#667085\" fill=\"none\" stroke-width=\"1.2\"/><text x=\"250.0\" y=\"235\" fill=\"#667085\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">表亲比兄弟多3份</text><line x1=\"380\" y1=\"230\" x2=\"500\" y2=\"230\" stroke=\"#1d2939\" stroke-width=\"1.5\"/><path d=\"M 493 226 L 500 230 L 493 234\" stroke=\"#1d2939\" fill=\"none\" stroke-width=\"1.5\"/><rect x=\"510\" y=\"210\" width=\"135\" height=\"40\" fill=\"#ffffff\" stroke=\"#1d2939\" rx=\"3\" /><text x=\"577.5\" y=\"235.0\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"600\">多 ? 颗弹珠</text>",
        "alt": "7份弹珠条分为兄弟、表亲和留下的2份，留下部分标为48。"
      }
    }
  },
  {
    "id": 14,
    "topic": "Fractions",
    "question": "Mrs Anderson bought 60 eggs. She used 2/5 of them to bake cakes. She used some eggs to bake cookies. She had 12 eggs left. How many eggs did she use for baking cookies?",
    "answer": "24 eggs",
    "model": "fraction-of-remainder",
    "hint": "Find 2/5 of 60 for the cakes, then subtract both the cake eggs and the eggs left from 60.",
    "questionZh": "安德森太太买了60个鸡蛋。她用其中的2/5烤蛋糕，又用一些鸡蛋烤饼干。她还剩12个鸡蛋。她烤饼干用了多少个鸡蛋？",
    "hintZh": "先求出60的2/5用于烤蛋糕，再从60中减去烤蛋糕用的鸡蛋和剩下的鸡蛋。",
    "solution": {
      "en": {
        "strategy": "Find the eggs used for cakes, then take away the cake eggs and the eggs left.",
        "steps": [
          {
            "title": "Draw a model",
            "text": "Draw 60 eggs as 5 units. Cakes use 2 units. The other 3 units are cookies and the 12 left."
          },
          {
            "title": "Find 1 unit",
            "text": "5 units → 60, so 1 unit → 60 ÷ 5 = 12."
          },
          {
            "title": "Find the eggs for cakes",
            "text": "Cakes use 2 units. 2 × 12 = 24."
          },
          {
            "title": "Find the eggs for cookies",
            "text": "Take away the cake eggs and the 12 eggs left. 60 − 24 − 12 = 24."
          },
          {
            "title": "Check",
            "text": "24 + 24 + 12 = 60 eggs. 24 is 2/5 of 60, which is correct."
          }
        ],
        "answerCheck": "24 eggs"
      },
      "zh-Hans": {
        "strategy": "先求烤蛋糕用的鸡蛋，再减去蛋糕用的和剩下的鸡蛋。",
        "steps": [
          {
            "title": "画模型",
            "text": "把60个鸡蛋画成5份。蛋糕用2份。另外3份是饼干用的和剩下的12个。"
          },
          {
            "title": "求1份",
            "text": "5份 → 60，所以1份 → 60 ÷ 5 = 12。"
          },
          {
            "title": "求烤蛋糕的鸡蛋",
            "text": "蛋糕用2份。2 × 12 = 24。"
          },
          {
            "title": "求烤饼干的鸡蛋",
            "text": "减去蛋糕用的和剩下的12个。60 − 24 − 12 = 24。"
          },
          {
            "title": "检查",
            "text": "24 + 24 + 12 = 60个鸡蛋。24是60的2/5，正确。"
          }
        ],
        "answerCheck": "答案：24个鸡蛋。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 46,
      "sourceMethod": "Printed method: five-unit whole bar; allocate two units to cakes and one unit to the 12 eggs left, leaving the cookie segment by subtraction. Discrepancy with canonical data: none.",
      "en": {
        "viewBox": "0 0 680 300",
        "svg": "<text x=\"24\" y=\"28\" fill=\"#1d2939\" font-size=\"16\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"700\">60 eggs = 5 equal units</text><text x=\"24\" y=\"48\" fill=\"#667085\" font-size=\"12\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">5 units = 60</text><rect x=\"80\" y=\"105\" width=\"95\" height=\"42\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"175\" y=\"105\" width=\"95\" height=\"42\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"270\" y=\"105\" width=\"95\" height=\"42\" fill=\"#fef0c7\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"365\" y=\"105\" width=\"95\" height=\"42\" fill=\"#fef0c7\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"460\" y=\"105\" width=\"95\" height=\"42\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><path d=\"M 80 95 v -6 H 270 v 6\" stroke=\"#667085\" fill=\"none\" stroke-width=\"1.2\"/><text x=\"175.0\" y=\"83\" fill=\"#667085\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">cakes</text><path d=\"M 270 95 v -6 H 460 v 6\" stroke=\"#667085\" fill=\"none\" stroke-width=\"1.2\"/><text x=\"365.0\" y=\"83\" fill=\"#667085\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">cookies</text><text x=\"507\" y=\"130\" fill=\"#12b76a\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"700\">12 left</text><path d=\"M 270 160 v 6 H 460 v -6\" stroke=\"#667085\" fill=\"none\" stroke-width=\"1.2\"/><text x=\"365.0\" y=\"180\" fill=\"#667085\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">? used for cookies</text><text x=\"80\" y=\"205\" fill=\"#7f56d9\" font-size=\"13\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">5 units = 60</text><text x=\"80\" y=\"230\" fill=\"#7f56d9\" font-size=\"13\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">1 unit = 12</text>",
        "alt": "Five-unit egg bar partitions 60 eggs into cakes, cookies, and 12 eggs left."
      },
      "zh-Hans": {
        "viewBox": "0 0 680 300",
        "svg": "<text x=\"24\" y=\"28\" fill=\"#1d2939\" font-size=\"16\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"700\">60个鸡蛋 = 5个等份</text><text x=\"24\" y=\"48\" fill=\"#667085\" font-size=\"12\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">5份 = 60</text><rect x=\"80\" y=\"105\" width=\"95\" height=\"42\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"175\" y=\"105\" width=\"95\" height=\"42\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"270\" y=\"105\" width=\"95\" height=\"42\" fill=\"#fef0c7\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"365\" y=\"105\" width=\"95\" height=\"42\" fill=\"#fef0c7\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"460\" y=\"105\" width=\"95\" height=\"42\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><path d=\"M 80 95 v -6 H 270 v 6\" stroke=\"#667085\" fill=\"none\" stroke-width=\"1.2\"/><text x=\"175.0\" y=\"83\" fill=\"#667085\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">做蛋糕</text><path d=\"M 270 95 v -6 H 460 v 6\" stroke=\"#667085\" fill=\"none\" stroke-width=\"1.2\"/><text x=\"365.0\" y=\"83\" fill=\"#667085\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">做饼干</text><text x=\"507\" y=\"130\" fill=\"#12b76a\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"700\">剩12个</text><path d=\"M 270 160 v 6 H 460 v -6\" stroke=\"#667085\" fill=\"none\" stroke-width=\"1.2\"/><text x=\"365.0\" y=\"180\" fill=\"#667085\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">做饼干用 ?</text><text x=\"80\" y=\"205\" fill=\"#7f56d9\" font-size=\"13\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">5份 = 60</text><text x=\"80\" y=\"230\" fill=\"#7f56d9\" font-size=\"13\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">1份 = 12</text>",
        "alt": "5份鸡蛋条将60个鸡蛋分为做蛋糕、做饼干和剩12个。"
      }
    }
  },
  {
    "id": 15,
    "topic": "Fractions",
    "question": "2/7 of the members in a country club are men. 1050 women in the country club are below 50 years old. If there are 960 more women than men in the country club, how many women are above 50 years old?",
    "answer": "550 women",
    "model": "unit-bar",
    "hint": "If men are 2/7 of the club, women are 5/7. The difference between women and men is 3 equal units, which is 960.",
    "questionZh": "某乡村俱乐部的成员中，2/7是男性。俱乐部中有1050名女性在50岁以下。如果俱乐部中女性比男性多960人，那么50岁以上的女性有多少人？",
    "hintZh": "如果男性占俱乐部成员的2/7，那么女性占5/7。女性与男性的差是3个相等单位，即960人。",
    "solution": {
      "en": {
        "strategy": "Use the 960 more women to find 1 unit, find all the women, then take away those below 50.",
        "steps": [
          {
            "title": "Draw a model",
            "text": "Draw 7 units for the members. Men are 2 units, so women are 7 − 2 = 5 units."
          },
          {
            "title": "Find 1 unit",
            "text": "Women have 5 − 2 = 3 units more than men. 3 units → 960, so 1 unit → 960 ÷ 3 = 320."
          },
          {
            "title": "Find all the women",
            "text": "Women are 5 units. 5 × 320 = 1600."
          },
          {
            "title": "Find women above 50",
            "text": "1050 women are below 50 years old, so take them away. 1600 − 1050 = 550."
          },
          {
            "title": "Check",
            "text": "Men = 2 × 320 = 640. 1600 − 640 = 960 more women. 550 + 1050 = 1600 women, which is correct."
          }
        ],
        "answerCheck": "550 women"
      },
      "zh-Hans": {
        "strategy": "用女性比男性多的960人求出1份，求出全部女性，再减去50岁以下的女性。",
        "steps": [
          {
            "title": "画模型",
            "text": "成员画成7份。男性是2份，所以女性是7 − 2 = 5份。"
          },
          {
            "title": "求1份",
            "text": "女性比男性多5 − 2 = 3份。3份 → 960，所以1份 → 960 ÷ 3 = 320。"
          },
          {
            "title": "求全部女性",
            "text": "女性是5份。5 × 320 = 1600。"
          },
          {
            "title": "求50岁以上的女性",
            "text": "有1050名女性在50岁以下，所以要减去。1600 − 1050 = 550。"
          },
          {
            "title": "检查",
            "text": "男性 = 2 × 320 = 640。1600 − 640 = 960，女性多960人。550 + 1050 = 1600名女性，正确。"
          }
        ],
        "answerCheck": "答案：550名女性。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 46,
      "sourceMethod": "Printed method: seven-unit membership bar; men occupy two units and women five, so the 960 excess is the three-unit difference before subtracting women below age 50. Discrepancy with canonical data: none.",
      "en": {
        "viewBox": "0 0 680 300",
        "svg": "<text x=\"24\" y=\"28\" fill=\"#1d2939\" font-size=\"16\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"700\">Club membership: 7 equal units</text><text x=\"24\" y=\"48\" fill=\"#667085\" font-size=\"12\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">women</text><rect x=\"65\" y=\"95\" width=\"70\" height=\"36\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><text x=\"100.0\" y=\"118.0\" fill=\"#1d2939\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"600\">M</text><rect x=\"135\" y=\"95\" width=\"70\" height=\"36\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><text x=\"170.0\" y=\"118.0\" fill=\"#1d2939\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"600\">M</text><rect x=\"205\" y=\"95\" width=\"70\" height=\"36\" fill=\"#ebe9fe\" stroke=\"#98a2b3\" rx=\"3\" /><text x=\"240.0\" y=\"118.0\" fill=\"#1d2939\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"600\">W</text><rect x=\"275\" y=\"95\" width=\"70\" height=\"36\" fill=\"#ebe9fe\" stroke=\"#98a2b3\" rx=\"3\" /><text x=\"310.0\" y=\"118.0\" fill=\"#1d2939\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"600\">W</text><rect x=\"345\" y=\"95\" width=\"70\" height=\"36\" fill=\"#ebe9fe\" stroke=\"#98a2b3\" rx=\"3\" /><text x=\"380.0\" y=\"118.0\" fill=\"#1d2939\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"600\">W</text><rect x=\"415\" y=\"95\" width=\"70\" height=\"36\" fill=\"#ebe9fe\" stroke=\"#98a2b3\" rx=\"3\" /><text x=\"450.0\" y=\"118.0\" fill=\"#1d2939\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"600\">W</text><rect x=\"485\" y=\"95\" width=\"70\" height=\"36\" fill=\"#ebe9fe\" stroke=\"#98a2b3\" rx=\"3\" /><text x=\"520.0\" y=\"118.0\" fill=\"#1d2939\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"600\">W</text><path d=\"M 205 85 v -6 H 415 v 6\" stroke=\"#667085\" fill=\"none\" stroke-width=\"1.2\"/><text x=\"310.0\" y=\"73\" fill=\"#667085\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">960 (3 units)</text><text x=\"65\" y=\"160\" fill=\"#3b82f6\" font-size=\"12\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">men</text><text x=\"275\" y=\"160\" fill=\"#7f56d9\" font-size=\"12\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">women</text><path d=\"M 205 195 v 6 H 555 v -6\" stroke=\"#667085\" fill=\"none\" stroke-width=\"1.2\"/><text x=\"380.0\" y=\"215\" fill=\"#667085\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">5 women units</text><line x1=\"400\" y1=\"235\" x2=\"515\" y2=\"235\" stroke=\"#1d2939\" stroke-width=\"1.5\"/><path d=\"M 508 231 L 515 235 L 508 239\" stroke=\"#1d2939\" fill=\"none\" stroke-width=\"1.5\"/><text x=\"457.5\" y=\"228\" fill=\"#667085\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">minus 1050 below 50</text><rect x=\"520\" y=\"215\" width=\"135\" height=\"40\" fill=\"#ffffff\" stroke=\"#1d2939\" rx=\"3\" /><text x=\"587.5\" y=\"240.0\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"600\">? women above 50</text>",
        "alt": "Seven-unit club bar shows two men units, five women units, and the three-unit excess labelled 960."
      },
      "zh-Hans": {
        "viewBox": "0 0 680 300",
        "svg": "<text x=\"24\" y=\"28\" fill=\"#1d2939\" font-size=\"16\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"700\">俱乐部成员：7个等份</text><text x=\"24\" y=\"48\" fill=\"#667085\" font-size=\"12\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">女性</text><rect x=\"65\" y=\"95\" width=\"70\" height=\"36\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><text x=\"100.0\" y=\"118.0\" fill=\"#1d2939\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"600\">M</text><rect x=\"135\" y=\"95\" width=\"70\" height=\"36\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><text x=\"170.0\" y=\"118.0\" fill=\"#1d2939\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"600\">M</text><rect x=\"205\" y=\"95\" width=\"70\" height=\"36\" fill=\"#ebe9fe\" stroke=\"#98a2b3\" rx=\"3\" /><text x=\"240.0\" y=\"118.0\" fill=\"#1d2939\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"600\">W</text><rect x=\"275\" y=\"95\" width=\"70\" height=\"36\" fill=\"#ebe9fe\" stroke=\"#98a2b3\" rx=\"3\" /><text x=\"310.0\" y=\"118.0\" fill=\"#1d2939\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"600\">W</text><rect x=\"345\" y=\"95\" width=\"70\" height=\"36\" fill=\"#ebe9fe\" stroke=\"#98a2b3\" rx=\"3\" /><text x=\"380.0\" y=\"118.0\" fill=\"#1d2939\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"600\">W</text><rect x=\"415\" y=\"95\" width=\"70\" height=\"36\" fill=\"#ebe9fe\" stroke=\"#98a2b3\" rx=\"3\" /><text x=\"450.0\" y=\"118.0\" fill=\"#1d2939\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"600\">W</text><rect x=\"485\" y=\"95\" width=\"70\" height=\"36\" fill=\"#ebe9fe\" stroke=\"#98a2b3\" rx=\"3\" /><text x=\"520.0\" y=\"118.0\" fill=\"#1d2939\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"600\">W</text><path d=\"M 205 85 v -6 H 415 v 6\" stroke=\"#667085\" fill=\"none\" stroke-width=\"1.2\"/><text x=\"310.0\" y=\"73\" fill=\"#667085\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">960（3份）</text><text x=\"65\" y=\"160\" fill=\"#3b82f6\" font-size=\"12\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">男性</text><text x=\"275\" y=\"160\" fill=\"#7f56d9\" font-size=\"12\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">女性</text><path d=\"M 205 195 v 6 H 555 v -6\" stroke=\"#667085\" fill=\"none\" stroke-width=\"1.2\"/><text x=\"380.0\" y=\"215\" fill=\"#667085\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">女性5份</text><line x1=\"400\" y1=\"235\" x2=\"515\" y2=\"235\" stroke=\"#1d2939\" stroke-width=\"1.5\"/><path d=\"M 508 231 L 515 235 L 508 239\" stroke=\"#1d2939\" fill=\"none\" stroke-width=\"1.5\"/><text x=\"457.5\" y=\"228\" fill=\"#667085\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">减去50岁以下1050人</text><rect x=\"520\" y=\"215\" width=\"135\" height=\"40\" fill=\"#ffffff\" stroke=\"#1d2939\" rx=\"3\" /><text x=\"587.5\" y=\"240.0\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"600\">50岁以上女性 ? 人</text>",
        "alt": "7份会员条显示男性2份、女性5份，并将多出的3份标为960。"
      }
    }
  },
  {
    "id": 16,
    "topic": "Fractions",
    "question": "Stephanie had a total of 80 pieces of $2 and $10 notes. After spending 2/5 of her $2 notes and 8 pieces of her $10 notes, she had an equal number of $2 and $10 notes left. How much money did Stephanie have at 1st?",
    "answer": "$440",
    "model": "money-units",
    "hint": "The 2 kinds of notes left are equal. Since 8 $10 notes were spent, use the total note count to find each original count before calculating the money.",
    "questionZh": "斯蒂芬妮共有80张$2和$10钞票。她花掉$2钞票的2/5以及8张$10钞票后，剩下的$2和$10钞票数量相同。斯蒂芬妮一开始有多少钱？",
    "hintZh": "剩下的2种纸币数量相同。既然她花掉了8张$10纸币，利用纸币总张数求出每种纸币最初的张数，再计算金额。",
    "solution": {
      "en": {
        "strategy": "Put the notes into units, find 1 unit, count each kind of note, then find the money.",
        "steps": [
          {
            "title": "Draw a model",
            "text": "Draw the $2 notes as 5 units. 2 units are spent and 3 units are left. The $10 notes left are 3 units too."
          },
          {
            "title": "Find 1 unit",
            "text": "So the $10 notes are 3 units plus 8. Take away the 8: 80 − 8 = 72. 5 + 3 = 8 units → 72. 1 unit → 72 ÷ 8 = 9."
          },
          {
            "title": "Find the $2 notes",
            "text": "The $2 notes are 5 units. 5 × 9 = 45 notes."
          },
          {
            "title": "Find the $10 notes",
            "text": "3 units → 3 × 9 = 27. Add the 8 spent: 27 + 8 = 35 notes."
          },
          {
            "title": "Find the money",
            "text": "45 × $2 = $90. 35 × $10 = $350. $90 + $350 = $440."
          },
          {
            "title": "Check",
            "text": "45 + 35 = 80 notes. She spent 2/5 of 45, which is 18, so 27 are left. 35 − 8 = 27, which is equal."
          }
        ],
        "answerCheck": "$440"
      },
      "zh-Hans": {
        "strategy": "把钞票画成份，求出1份，数出每种钞票的张数，再求钱数。",
        "steps": [
          {
            "title": "画模型",
            "text": "$2钞票画成5份。花掉2份，剩下3份。剩下的$10钞票也是3份。"
          },
          {
            "title": "求1份",
            "text": "所以$10钞票是3份再加8张。先减去8张：80 − 8 = 72。5 + 3 = 8份 → 72。1份 → 72 ÷ 8 = 9。"
          },
          {
            "title": "求$2钞票",
            "text": "$2钞票是5份。5 × 9 = 45张。"
          },
          {
            "title": "求$10钞票",
            "text": "3份 → 3 × 9 = 27。加上花掉的8张：27 + 8 = 35张。"
          },
          {
            "title": "求钱数",
            "text": "45 × $2 = $90。35 × $10 = $350。$90 + $350 = $440。"
          },
          {
            "title": "检查",
            "text": "45 + 35 = 80张。她花掉45张的2/5，就是18张，剩27张。35 − 8 = 27，两种一样多。"
          }
        ],
        "answerCheck": "答案：$440。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 46,
      "sourceMethod": "Printed method: note-count before/after bars; after eight $10 notes are spent, the 72 remaining notes form eight equal units, which reconstruct the two note counts and their original value. Discrepancy with canonical data: none.",
      "en": {
        "viewBox": "0 0 680 300",
        "svg": "<text x=\"24\" y=\"28\" fill=\"#1d2939\" font-size=\"16\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"700\">80 notes at first</text><text x=\"24\" y=\"48\" fill=\"#667085\" font-size=\"12\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">8 equal units</text><text x=\"20\" y=\"90\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">$2 notes</text><rect x=\"115\" y=\"70\" width=\"45\" height=\"28\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"160\" y=\"70\" width=\"45\" height=\"28\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"205\" y=\"70\" width=\"45\" height=\"28\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"250\" y=\"70\" width=\"45\" height=\"28\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"295\" y=\"70\" width=\"45\" height=\"28\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"340\" y=\"70\" width=\"65\" height=\"28\" fill=\"#fef0c7\" stroke=\"#f79009\" rx=\"3\" stroke-dasharray=\"4 3\"/><text x=\"372\" y=\"89\" fill=\"#f79009\" font-size=\"10\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">spent</text><text x=\"20\" y=\"140\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">$10 notes</text><rect x=\"115\" y=\"120\" width=\"45\" height=\"28\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"160\" y=\"120\" width=\"45\" height=\"28\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"205\" y=\"120\" width=\"45\" height=\"28\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"250\" y=\"120\" width=\"155\" height=\"28\" fill=\"#fef0c7\" stroke=\"#f79009\" rx=\"3\" stroke-dasharray=\"4 3\"/><text x=\"327\" y=\"139\" fill=\"#f79009\" font-size=\"10\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">8 pieces spent</text><rect x=\"450\" y=\"80\" width=\"165\" height=\"62\" fill=\"#fff\" stroke=\"#98a2b3\" rx=\"3\" /><text x=\"532\" y=\"105\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"600\">80 − 8 = 72</text><text x=\"532\" y=\"128\" fill=\"#667085\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">8 equal units</text><text x=\"115\" y=\"195\" fill=\"#7f56d9\" font-size=\"13\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">1 unit = 9</text><line x1=\"285\" y1=\"230\" x2=\"460\" y2=\"230\" stroke=\"#1d2939\" stroke-width=\"1.5\"/><path d=\"M 453 226 L 460 230 L 453 234\" stroke=\"#1d2939\" fill=\"none\" stroke-width=\"1.5\"/><text x=\"372.5\" y=\"223\" fill=\"#667085\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">denomination × note count</text><rect x=\"470\" y=\"210\" width=\"145\" height=\"40\" fill=\"#ffffff\" stroke=\"#1d2939\" rx=\"3\" /><text x=\"542.5\" y=\"235.0\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"600\">? amount at first</text>",
        "alt": "Note-count bars show five retained $2-note units, three retained $10-note units, and the eight $10 notes spent."
      },
      "zh-Hans": {
        "viewBox": "0 0 680 300",
        "svg": "<text x=\"24\" y=\"28\" fill=\"#1d2939\" font-size=\"16\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"700\">最初80张钞票</text><text x=\"24\" y=\"48\" fill=\"#667085\" font-size=\"12\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">8个等份</text><text x=\"20\" y=\"90\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">$2纸币</text><rect x=\"115\" y=\"70\" width=\"45\" height=\"28\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"160\" y=\"70\" width=\"45\" height=\"28\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"205\" y=\"70\" width=\"45\" height=\"28\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"250\" y=\"70\" width=\"45\" height=\"28\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"295\" y=\"70\" width=\"45\" height=\"28\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"340\" y=\"70\" width=\"65\" height=\"28\" fill=\"#fef0c7\" stroke=\"#f79009\" rx=\"3\" stroke-dasharray=\"4 3\"/><text x=\"372\" y=\"89\" fill=\"#f79009\" font-size=\"10\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">已花</text><text x=\"20\" y=\"140\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">$10纸币</text><rect x=\"115\" y=\"120\" width=\"45\" height=\"28\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"160\" y=\"120\" width=\"45\" height=\"28\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"205\" y=\"120\" width=\"45\" height=\"28\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"250\" y=\"120\" width=\"155\" height=\"28\" fill=\"#fef0c7\" stroke=\"#f79009\" rx=\"3\" stroke-dasharray=\"4 3\"/><text x=\"327\" y=\"139\" fill=\"#f79009\" font-size=\"10\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">花了8张</text><rect x=\"450\" y=\"80\" width=\"165\" height=\"62\" fill=\"#fff\" stroke=\"#98a2b3\" rx=\"3\" /><text x=\"532\" y=\"105\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"600\">80 − 8 = 72</text><text x=\"532\" y=\"128\" fill=\"#667085\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">8个等份</text><text x=\"115\" y=\"195\" fill=\"#7f56d9\" font-size=\"13\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">1份 = 9</text><line x1=\"285\" y1=\"230\" x2=\"460\" y2=\"230\" stroke=\"#1d2939\" stroke-width=\"1.5\"/><path d=\"M 453 226 L 460 230 L 453 234\" stroke=\"#1d2939\" fill=\"none\" stroke-width=\"1.5\"/><text x=\"372.5\" y=\"223\" fill=\"#667085\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">面额 × 张数</text><rect x=\"470\" y=\"210\" width=\"145\" height=\"40\" fill=\"#ffffff\" stroke=\"#1d2939\" rx=\"3\" /><text x=\"542.5\" y=\"235.0\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"600\">最初金额 ?</text>",
        "alt": "纸币数量条显示留下的5份$2纸币、留下的3份$10纸币和花掉的8张$10纸币。"
      }
    }
  },
  {
    "id": 17,
    "topic": "Fractions",
    "question": "3/5 of the animals on a farm are ducks and the rest are chickens. 1/5 of the chickens are brown and the rest are white. If there are 24 white chickens, how many more ducks than chickens are there on the farm?",
    "answer": "15 more ducks",
    "model": "fraction-of-remainder",
    "hint": "White chickens are 4/5 of all chickens. Find the total chickens 1st, then use the 3:2 ratio of ducks to chickens.",
    "questionZh": "农场里的动物中，3/5是鸭子，其余是鸡。鸡中有1/5是棕色的，其余是白色的。如果有24只白鸡，农场里鸭子比鸡多多少只？",
    "hintZh": "白鸡占所有鸡的4/5。第1步求鸡的总数，再利用鸭与鸡的3:2比例。",
    "solution": {
      "en": {
        "strategy": "Cut the units so the chickens fit, find 1 unit from the white chickens, then find the difference.",
        "steps": [
          {
            "title": "Use the same units",
            "text": "Cut each 1/5 into 5 smaller units. Then 3/5 = 15/25 and 2/5 = 10/25."
          },
          {
            "title": "Draw a model",
            "text": "Ducks are 15 units and chickens are 10 units. 1/5 of the chickens is 2 units, so brown is 2 units."
          },
          {
            "title": "Find 1 unit",
            "text": "White chickens are 10 − 2 = 8 units. 8 units → 24, so 1 unit → 24 ÷ 8 = 3."
          },
          {
            "title": "Find how many more",
            "text": "Ducks have 15 − 10 = 5 units more than chickens. 5 × 3 = 15."
          },
          {
            "title": "Check",
            "text": "Ducks 15 × 3 = 45. Chickens 10 × 3 = 30. 45 − 30 = 15. White = 30 − 6 = 24, which is correct."
          }
        ],
        "answerCheck": "15 more ducks"
      },
      "zh-Hans": {
        "strategy": "把份再分小，让鸡的份数正好，用白鸡求出1份，再求相差多少。",
        "steps": [
          {
            "title": "化成同样的份",
            "text": "把每个1/5分成5个小份。这样3/5 = 15/25，2/5 = 10/25。"
          },
          {
            "title": "画模型",
            "text": "鸭子是15份，鸡是10份。鸡的1/5是2份，所以棕色鸡是2份。"
          },
          {
            "title": "求1份",
            "text": "白鸡是10 − 2 = 8份。8份 → 24，所以1份 → 24 ÷ 8 = 3。"
          },
          {
            "title": "求多多少",
            "text": "鸭子比鸡多15 − 10 = 5份。5 × 3 = 15。"
          },
          {
            "title": "检查",
            "text": "鸭子15 × 3 = 45只。鸡10 × 3 = 30只。45 − 30 = 15。白鸡 = 30 − 6 = 24，正确。"
          }
        ],
        "answerCheck": "答案：多15只鸭。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 47,
      "sourceMethod": "Printed method: common-unit fraction bar; convert ducks and chickens to 15 and 10 small units, then split chickens into two brown and eight white units. Discrepancy with canonical data: none.",
      "en": {
        "viewBox": "0 0 680 300",
        "svg": "<text x=\"24\" y=\"28\" fill=\"#1d2939\" font-size=\"16\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"700\">Farm animals: 25 equal units</text><text x=\"24\" y=\"48\" fill=\"#667085\" font-size=\"12\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">ducks exceed chickens by 5 units</text><rect x=\"30\" y=\"90\" width=\"22\" height=\"34\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"52\" y=\"90\" width=\"22\" height=\"34\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"74\" y=\"90\" width=\"22\" height=\"34\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"96\" y=\"90\" width=\"22\" height=\"34\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"118\" y=\"90\" width=\"22\" height=\"34\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"140\" y=\"90\" width=\"22\" height=\"34\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"162\" y=\"90\" width=\"22\" height=\"34\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"184\" y=\"90\" width=\"22\" height=\"34\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"206\" y=\"90\" width=\"22\" height=\"34\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"228\" y=\"90\" width=\"22\" height=\"34\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"250\" y=\"90\" width=\"22\" height=\"34\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"272\" y=\"90\" width=\"22\" height=\"34\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"294\" y=\"90\" width=\"22\" height=\"34\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"316\" y=\"90\" width=\"22\" height=\"34\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"338\" y=\"90\" width=\"22\" height=\"34\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"360\" y=\"90\" width=\"22\" height=\"34\" fill=\"#ebe9fe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"382\" y=\"90\" width=\"22\" height=\"34\" fill=\"#ebe9fe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"404\" y=\"90\" width=\"22\" height=\"34\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"426\" y=\"90\" width=\"22\" height=\"34\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"448\" y=\"90\" width=\"22\" height=\"34\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"470\" y=\"90\" width=\"22\" height=\"34\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"492\" y=\"90\" width=\"22\" height=\"34\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"514\" y=\"90\" width=\"22\" height=\"34\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"536\" y=\"90\" width=\"22\" height=\"34\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"558\" y=\"90\" width=\"22\" height=\"34\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><path d=\"M 30 80 v -6 H 360 v 6\" stroke=\"#667085\" fill=\"none\" stroke-width=\"1.2\"/><text x=\"195.0\" y=\"68\" fill=\"#667085\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">Ducks</text><path d=\"M 360 80 v -6 H 580 v 6\" stroke=\"#667085\" fill=\"none\" stroke-width=\"1.2\"/><text x=\"470.0\" y=\"68\" fill=\"#667085\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">Chickens</text><path d=\"M 404 138 v 6 H 580 v -6\" stroke=\"#667085\" fill=\"none\" stroke-width=\"1.2\"/><text x=\"492.0\" y=\"158\" fill=\"#667085\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">24 white chickens</text><text x=\"360\" y=\"175\" fill=\"#7f56d9\" font-size=\"11\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">brown</text><text x=\"475\" y=\"175\" fill=\"#12b76a\" font-size=\"11\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">white</text><path d=\"M 250 215 v 6 H 360 v -6\" stroke=\"#667085\" fill=\"none\" stroke-width=\"1.2\"/><text x=\"305.0\" y=\"235\" fill=\"#667085\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">ducks exceed chickens by 5 units</text><line x1=\"360\" y1=\"240\" x2=\"480\" y2=\"240\" stroke=\"#1d2939\" stroke-width=\"1.5\"/><path d=\"M 473 236 L 480 240 L 473 244\" stroke=\"#1d2939\" fill=\"none\" stroke-width=\"1.5\"/><rect x=\"490\" y=\"220\" width=\"130\" height=\"40\" fill=\"#ffffff\" stroke=\"#1d2939\" rx=\"3\" /><text x=\"555.0\" y=\"245.0\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"600\">? more ducks</text>",
        "alt": "Twenty-five-unit animal bar shows 15 duck units and 10 chicken units, including two brown and eight white chicken units labelled 24."
      },
      "zh-Hans": {
        "viewBox": "0 0 680 300",
        "svg": "<text x=\"24\" y=\"28\" fill=\"#1d2939\" font-size=\"16\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"700\">农场动物：25个等份</text><text x=\"24\" y=\"48\" fill=\"#667085\" font-size=\"12\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">鸭比鸡多5份</text><rect x=\"30\" y=\"90\" width=\"22\" height=\"34\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"52\" y=\"90\" width=\"22\" height=\"34\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"74\" y=\"90\" width=\"22\" height=\"34\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"96\" y=\"90\" width=\"22\" height=\"34\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"118\" y=\"90\" width=\"22\" height=\"34\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"140\" y=\"90\" width=\"22\" height=\"34\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"162\" y=\"90\" width=\"22\" height=\"34\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"184\" y=\"90\" width=\"22\" height=\"34\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"206\" y=\"90\" width=\"22\" height=\"34\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"228\" y=\"90\" width=\"22\" height=\"34\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"250\" y=\"90\" width=\"22\" height=\"34\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"272\" y=\"90\" width=\"22\" height=\"34\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"294\" y=\"90\" width=\"22\" height=\"34\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"316\" y=\"90\" width=\"22\" height=\"34\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"338\" y=\"90\" width=\"22\" height=\"34\" fill=\"#dbeafe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"360\" y=\"90\" width=\"22\" height=\"34\" fill=\"#ebe9fe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"382\" y=\"90\" width=\"22\" height=\"34\" fill=\"#ebe9fe\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"404\" y=\"90\" width=\"22\" height=\"34\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"426\" y=\"90\" width=\"22\" height=\"34\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"448\" y=\"90\" width=\"22\" height=\"34\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"470\" y=\"90\" width=\"22\" height=\"34\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"492\" y=\"90\" width=\"22\" height=\"34\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"514\" y=\"90\" width=\"22\" height=\"34\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"536\" y=\"90\" width=\"22\" height=\"34\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><rect x=\"558\" y=\"90\" width=\"22\" height=\"34\" fill=\"#d1fadf\" stroke=\"#98a2b3\" rx=\"3\" /><path d=\"M 30 80 v -6 H 360 v 6\" stroke=\"#667085\" fill=\"none\" stroke-width=\"1.2\"/><text x=\"195.0\" y=\"68\" fill=\"#667085\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">鸭</text><path d=\"M 360 80 v -6 H 580 v 6\" stroke=\"#667085\" fill=\"none\" stroke-width=\"1.2\"/><text x=\"470.0\" y=\"68\" fill=\"#667085\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">鸡</text><path d=\"M 404 138 v 6 H 580 v -6\" stroke=\"#667085\" fill=\"none\" stroke-width=\"1.2\"/><text x=\"492.0\" y=\"158\" fill=\"#667085\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">24只白鸡</text><text x=\"360\" y=\"175\" fill=\"#7f56d9\" font-size=\"11\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">棕鸡</text><text x=\"475\" y=\"175\" fill=\"#12b76a\" font-size=\"11\" text-anchor=\"start\" font-family=\"Arial, sans-serif\" font-weight=\"400\">白鸡</text><path d=\"M 250 215 v 6 H 360 v -6\" stroke=\"#667085\" fill=\"none\" stroke-width=\"1.2\"/><text x=\"305.0\" y=\"235\" fill=\"#667085\" font-size=\"12\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"400\">鸭比鸡多5份</text><line x1=\"360\" y1=\"240\" x2=\"480\" y2=\"240\" stroke=\"#1d2939\" stroke-width=\"1.5\"/><path d=\"M 473 236 L 480 240 L 473 244\" stroke=\"#1d2939\" fill=\"none\" stroke-width=\"1.5\"/><rect x=\"490\" y=\"220\" width=\"130\" height=\"40\" fill=\"#ffffff\" stroke=\"#1d2939\" rx=\"3\" /><text x=\"555.0\" y=\"245.0\" fill=\"#1d2939\" font-size=\"13\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-weight=\"600\">多 ? 只鸭</text>",
        "alt": "25份动物条显示鸭15份、鸡10份，鸡中有2份棕鸡和标为24的8份白鸡。"
      }
    }
  },
  {
    "id": 18,
    "topic": "Fractions",
    "question": "Susan earns $2450 a month. She spends 2/5 of it and saves the rest. Andy earns $800 less than Susan. He spends $180 more than Susan each month and saves the rest. How much more can Susan save than Andy in 1/2 a year?",
    "answer": "$5880",
    "model": "money-units",
    "hint": "Find Susan's monthly saving, then subtract Andy's lower income and extra spending to get his monthly saving. Multiply the monthly difference by 6.",
    "questionZh": "苏珊每月赚 $2450。她花掉其中的 2/5，剩下的存起来。安迪每月比苏珊少赚 $800。他每月比苏珊多花 $180，其余的钱存起来。在 1/2 年内，苏珊比安迪能多存多少钱？",
    "hintZh": "先求苏珊每月的储蓄额，再从安迪较低的收入中扣除额外支出，求出他每月的储蓄额。将每月的差额乘以 6。",
    "solution": {
      "en": {
        "strategy": "Find what each person saves in 1 month, find the difference, then multiply by 6 months.",
        "steps": [
          {
            "title": "Draw a model",
            "text": "Draw Susan's $2450 as 5 units. She spends 2 units and saves 3 units."
          },
          {
            "title": "Find Susan's savings",
            "text": "5 units → $2450, so 1 unit → $2450 ÷ 5 = $490. 3 units → 3 × $490 = $1470."
          },
          {
            "title": "Find Andy's savings",
            "text": "Andy earns $800 less and spends $180 more than Susan. Both make his savings smaller. $1470 − $800 − $180 = $490."
          },
          {
            "title": "Find the difference in 1 month",
            "text": "Susan saves $1470 and Andy saves $490. $1470 − $490 = $980."
          },
          {
            "title": "Find the difference in 1/2 a year",
            "text": "1/2 a year is 6 months. 6 × $980 = $5880."
          },
          {
            "title": "Check",
            "text": "Andy earns $2450 − $800 = $1650. He spends $980 + $180 = $1160. $1650 − $1160 = $490, which is correct."
          }
        ],
        "answerCheck": "The difference over 6 months is $5880."
      },
      "zh-Hans": {
        "strategy": "先求每人1个月存多少钱，求出相差多少，再乘6个月。",
        "steps": [
          {
            "title": "画模型",
            "text": "把苏珊的$2450画成5份。她花2份，存3份。"
          },
          {
            "title": "求苏珊的存款",
            "text": "5份 → $2450，所以1份 → $2450 ÷ 5 = $490。3份 → 3 × $490 = $1470。"
          },
          {
            "title": "求安迪的存款",
            "text": "安迪比苏珊少赚$800，又多花$180。这2样都让他存得更少。$1470 − $800 − $180 = $490。"
          },
          {
            "title": "求1个月相差多少",
            "text": "苏珊存$1470，安迪存$490。$1470 − $490 = $980。"
          },
          {
            "title": "求1/2年相差多少",
            "text": "1/2年是6个月。6 × $980 = $5880。"
          },
          {
            "title": "检查",
            "text": "安迪赚$2450 − $800 = $1650。他花$980 + $180 = $1160。$1650 − $1160 = $490，正确。"
          }
        ],
        "answerCheck": "6个月的储蓄差是$5880。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 47,
      "sourceMethod": "Printed two-row income bar: Susan is five equal units (two spending, three savings); Andy starts from Susan's savings and removes the $800 income gap and $180 extra spending. Canonical discrepancy: none.",
      "en": {
        "viewBox": "0 0 500 250",
        "svg": "<g><text x=\"12\" y=\"20\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"start\">Monthly saving bars</text><text x=\"12\" y=\"38\" font-family=\"Arial, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"#475569\" text-anchor=\"start\">$2450 split into 5 equal parts</text><text x=\"12\" y=\"75\" font-family=\"Arial, sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"start\">Susan</text><rect x=\"85\" y=\"53\" width=\"48\" height=\"30\" rx=\"3\" fill=\"#fecaca\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"133\" y=\"53\" width=\"48\" height=\"30\" rx=\"3\" fill=\"#fecaca\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"181\" y=\"53\" width=\"48\" height=\"30\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"229\" y=\"53\" width=\"48\" height=\"30\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"277\" y=\"53\" width=\"48\" height=\"30\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><line x1=\"85\" y1=\"53\" x2=\"85\" y2=\"45\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"85\" y1=\"45\" x2=\"325\" y2=\"45\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"325\" y1=\"45\" x2=\"325\" y2=\"53\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"205.0\" y=\"40\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">$2450</text><text x=\"133\" y=\"100\" font-family=\"Arial, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"#b91c1c\" text-anchor=\"middle\">spend 2/5</text><text x=\"253\" y=\"100\" font-family=\"Arial, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"#166534\" text-anchor=\"middle\">save 3/5</text><text x=\"205\" y=\"122\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">1 part = $2450 ÷ 5 = $490</text><text x=\"12\" y=\"155\" font-family=\"Arial, sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"start\">Susan saves</text><rect x=\"85\" y=\"137\" width=\"48\" height=\"30\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"133\" y=\"137\" width=\"48\" height=\"30\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"181\" y=\"137\" width=\"48\" height=\"30\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><line x1=\"85\" y1=\"167\" x2=\"85\" y2=\"175\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"85\" y1=\"175\" x2=\"229\" y2=\"175\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"229\" y1=\"175\" x2=\"229\" y2=\"167\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"157.0\" y=\"191\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">3 parts = $1470</text><text x=\"12\" y=\"218\" font-family=\"Arial, sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"start\">Andy saves</text><rect x=\"85\" y=\"200\" width=\"48\" height=\"30\" rx=\"3\" fill=\"#fef3c7\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"133\" y=\"200\" width=\"48\" height=\"30\" rx=\"3\" fill=\"#fef3c7\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"181\" y=\"200\" width=\"48\" height=\"30\" rx=\"3\" fill=\"#fef3c7\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><line x1=\"181\" y1=\"200\" x2=\"181\" y2=\"230\" stroke=\"#b91c1c\" stroke-width=\"2\"/><line x1=\"229\" y1=\"200\" x2=\"229\" y2=\"230\" stroke=\"#b91c1c\" stroke-width=\"2\"/><text x=\"181\" y=\"248\" font-family=\"Arial, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"#b91c1c\" text-anchor=\"middle\">−$800</text><text x=\"229\" y=\"248\" font-family=\"Arial, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"#b91c1c\" text-anchor=\"middle\">−$180</text><line x1=\"275\" y1=\"215\" x2=\"350\" y2=\"215\" stroke=\"#7c3aed\" stroke-width=\"2\"/><polygon points=\"350,215 343,211 343,219\" fill=\"#7c3aed\"/><text x=\"312.5\" y=\"208.0\" font-family=\"Arial, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"#7c3aed\" text-anchor=\"middle\">monthly saving gap × 6 months</text><rect x=\"355\" y=\"194\" width=\"100\" height=\"40\" rx=\"3\" fill=\"#ede9fe\" stroke=\"#7c3aed\" stroke-width=\"1.5\" /><text x=\"405\" y=\"219\" font-family=\"Arial, sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"#5b21b6\" text-anchor=\"middle\">6 months</text><text x=\"405\" y=\"249\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"600\" fill=\"#5b21b6\" text-anchor=\"middle\">?</text></g>",
        "alt": "Five-part monthly income bar compares Susan’s three saving parts with Andy’s saving after $800 less income and $180 more spending; the monthly gap is multiplied by six months."
      },
      "zh-Hans": {
        "viewBox": "0 0 500 250",
        "svg": "<g><text x=\"12\" y=\"20\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"start\">每月储蓄条</text><text x=\"12\" y=\"38\" font-family=\"Arial, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"#475569\" text-anchor=\"start\">$2450 分成5个相等部分</text><text x=\"12\" y=\"75\" font-family=\"Arial, sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"start\">Susan</text><rect x=\"85\" y=\"53\" width=\"48\" height=\"30\" rx=\"3\" fill=\"#fecaca\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"133\" y=\"53\" width=\"48\" height=\"30\" rx=\"3\" fill=\"#fecaca\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"181\" y=\"53\" width=\"48\" height=\"30\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"229\" y=\"53\" width=\"48\" height=\"30\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"277\" y=\"53\" width=\"48\" height=\"30\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><line x1=\"85\" y1=\"53\" x2=\"85\" y2=\"45\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"85\" y1=\"45\" x2=\"325\" y2=\"45\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"325\" y1=\"45\" x2=\"325\" y2=\"53\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"205.0\" y=\"40\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">$2450</text><text x=\"133\" y=\"100\" font-family=\"Arial, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"#b91c1c\" text-anchor=\"middle\">支出 2/5</text><text x=\"253\" y=\"100\" font-family=\"Arial, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"#166534\" text-anchor=\"middle\">储蓄 3/5</text><text x=\"205\" y=\"122\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">1 份 = $2450 ÷ 5 = $490</text><text x=\"12\" y=\"155\" font-family=\"Arial, sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"start\">Susan 储蓄</text><rect x=\"85\" y=\"137\" width=\"48\" height=\"30\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"133\" y=\"137\" width=\"48\" height=\"30\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"181\" y=\"137\" width=\"48\" height=\"30\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><line x1=\"85\" y1=\"167\" x2=\"85\" y2=\"175\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"85\" y1=\"175\" x2=\"229\" y2=\"175\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"229\" y1=\"175\" x2=\"229\" y2=\"167\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"157.0\" y=\"191\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">3 份 = $1470</text><text x=\"12\" y=\"218\" font-family=\"Arial, sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"start\">Andy 储蓄</text><rect x=\"85\" y=\"200\" width=\"48\" height=\"30\" rx=\"3\" fill=\"#fef3c7\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"133\" y=\"200\" width=\"48\" height=\"30\" rx=\"3\" fill=\"#fef3c7\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"181\" y=\"200\" width=\"48\" height=\"30\" rx=\"3\" fill=\"#fef3c7\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><line x1=\"181\" y1=\"200\" x2=\"181\" y2=\"230\" stroke=\"#b91c1c\" stroke-width=\"2\"/><line x1=\"229\" y1=\"200\" x2=\"229\" y2=\"230\" stroke=\"#b91c1c\" stroke-width=\"2\"/><text x=\"181\" y=\"248\" font-family=\"Arial, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"#b91c1c\" text-anchor=\"middle\">−$800</text><text x=\"229\" y=\"248\" font-family=\"Arial, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"#b91c1c\" text-anchor=\"middle\">−$180</text><line x1=\"275\" y1=\"215\" x2=\"350\" y2=\"215\" stroke=\"#7c3aed\" stroke-width=\"2\"/><polygon points=\"350,215 343,211 343,219\" fill=\"#7c3aed\"/><text x=\"312.5\" y=\"208.0\" font-family=\"Arial, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"#7c3aed\" text-anchor=\"middle\">每月储蓄差 × 6个月</text><rect x=\"355\" y=\"194\" width=\"100\" height=\"40\" rx=\"3\" fill=\"#ede9fe\" stroke=\"#7c3aed\" stroke-width=\"1.5\" /><text x=\"405\" y=\"219\" font-family=\"Arial, sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"#5b21b6\" text-anchor=\"middle\">6 个月</text><text x=\"405\" y=\"249\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"600\" fill=\"#5b21b6\" text-anchor=\"middle\">?</text></g>",
        "alt": "五等份月收入条比较 Susan 的三份储蓄与 Andy 扣除少赚的$800和多花的$180后的储蓄；每月差额再乘6个月。"
      }
    }
  },
  {
    "id": 19,
    "topic": "Fractions",
    "question": "On Monday, a shopkeeper sold 12 1/2 kg of flour. He sold 5/6 kg more flour on Tuesday than on Monday. On Wednesday, he sold 1 1/3 kg less flour than on Tuesday. He then had 1/3 kg of flour left in his shop. How much flour did he have at 1st?",
    "answer": "38 1/6 kg",
    "model": "mass-bar",
    "hint": "Calculate Tuesday from Monday, then Wednesday from Tuesday. Add the 3 daily sales and the flour left, using sixths as a common denominator.",
    "questionZh": "星期一，某店主卖出 12 1/2 kg 面粉。星期二卖出的面粉比星期一多 5/6 kg。星期三卖出的面粉比星期二少 1 1/3 kg。之后，他店里还剩 1/3 kg 面粉。他起初有多少面粉？",
    "hintZh": "先根据星期一求出星期二的销量，再根据星期二求出星期三的销量。用 6 作公分母，将 3 天的销量和剩余的面粉相加。",
    "solution": {
      "en": {
        "strategy": "Find the flour sold on Tuesday and Wednesday, then add all the flour sold and the flour left.",
        "steps": [
          {
            "title": "Find Tuesday's flour",
            "text": "He sold 5/6 kg more than Monday, so add. 12 1/2 = 75/6. 75/6 + 5/6 = 80/6 = 13 1/3 kg."
          },
          {
            "title": "Find Wednesday's flour",
            "text": "He sold 1 1/3 kg less than Tuesday, so subtract. 13 1/3 − 1 1/3 = 12 kg."
          },
          {
            "title": "Draw a model",
            "text": "Draw 1 bar for all the flour. It has Monday, Tuesday, Wednesday and the 1/3 kg left."
          },
          {
            "title": "Add all the parts",
            "text": "Change to sixths: 12 3/6 + 13 2/6 + 12 + 2/6 = 37 7/6. 7/6 = 1 1/6, so the total is 38 1/6 kg."
          },
          {
            "title": "Check",
            "text": "Take away each day from 38 1/6 kg. 38 1/6 − 12 1/2 − 13 1/3 − 12 = 1/3 kg left, which is correct."
          }
        ],
        "answerCheck": "He had 38 1/6 kg at 1st."
      },
      "zh-Hans": {
        "strategy": "先求星期二和星期三卖出的面粉，再把卖出的和剩下的面粉全部相加。",
        "steps": [
          {
            "title": "求星期二的面粉",
            "text": "比星期一多5/6 kg，所以用加法。12 1/2 = 75/6。75/6 + 5/6 = 80/6 = 13 1/3 kg。"
          },
          {
            "title": "求星期三的面粉",
            "text": "比星期二少1 1/3 kg，所以用减法。13 1/3 − 1 1/3 = 12 kg。"
          },
          {
            "title": "画模型",
            "text": "画1条表示全部面粉。它包括星期一、星期二、星期三和剩下的1/3 kg。"
          },
          {
            "title": "把各部分相加",
            "text": "化成分母是6的分数：12 3/6 + 13 2/6 + 12 + 2/6 = 37 7/6。7/6 = 1 1/6，所以一共是38 1/6 kg。"
          },
          {
            "title": "检查",
            "text": "从38 1/6 kg里减去每天卖出的。38 1/6 − 12 1/2 − 13 1/3 − 12 = 1/3 kg，正好剩1/3 kg，正确。"
          }
        ],
        "answerCheck": "开始时有38 1/6 kg面粉。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 48,
      "sourceMethod": "Printed stacked day bars derive Tuesday from Monday by adding 5/6 kg, then derive Wednesday by subtracting 1 1/3 kg; a final timeline adds all three sales and the leftover. Canonical discrepancy: none.",
      "en": {
        "viewBox": "0 0 500 250",
        "svg": "<g><text x=\"12\" y=\"20\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"start\">Flour sold each day</text><text x=\"12\" y=\"38\" font-family=\"Arial, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"#475569\" text-anchor=\"start\">Use sixths for the changes</text><text x=\"15\" y=\"72\" font-family=\"Arial, sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"start\">Monday</text><rect x=\"105\" y=\"52\" width=\"250\" height=\"25\" rx=\"3\" fill=\"#bfdbfe\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><text x=\"230\" y=\"70\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"middle\">12 1/2 kg</text><text x=\"15\" y=\"112\" font-family=\"Arial, sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"start\">Tuesday</text><rect x=\"105\" y=\"92\" width=\"250\" height=\"25\" rx=\"3\" fill=\"#bfdbfe\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"355\" y=\"92\" width=\"35\" height=\"25\" rx=\"3\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"1.5\" /><text x=\"372\" y=\"110\" font-family=\"Arial, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"#92400e\" text-anchor=\"middle\">+ 5/6</text><text x=\"15\" y=\"152\" font-family=\"Arial, sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"start\">Wednesday</text><rect x=\"105\" y=\"132\" width=\"250\" height=\"25\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"355\" y=\"132\" width=\"35\" height=\"25\" rx=\"3\" fill=\"#fee2e2\" stroke=\"#b91c1c\" stroke-width=\"1.5\" stroke-dasharray=\"4 3\"/><text x=\"372\" y=\"150\" font-family=\"Arial, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#b91c1c\" text-anchor=\"middle\">−1 1/3</text><text x=\"12\" y=\"193\" font-family=\"Arial, sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"start\">starting flour = ?</text><rect x=\"125\" y=\"180\" width=\"105\" height=\"28\" rx=\"3\" fill=\"#bfdbfe\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"230\" y=\"180\" width=\"110\" height=\"28\" rx=\"3\" fill=\"#bfdbfe\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"340\" y=\"180\" width=\"100\" height=\"28\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"440\" y=\"180\" width=\"48\" height=\"28\" rx=\"3\" fill=\"#fef3c7\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><text x=\"177\" y=\"199\" font-family=\"Arial, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"middle\">Monday</text><text x=\"285\" y=\"199\" font-family=\"Arial, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"middle\">Tuesday</text><text x=\"390\" y=\"199\" font-family=\"Arial, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"middle\">Wednesday</text><text x=\"464\" y=\"199\" font-family=\"Arial, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#92400e\" text-anchor=\"middle\">left 1/3 kg</text><line x1=\"125\" y1=\"216\" x2=\"125\" y2=\"208\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"125\" y1=\"208\" x2=\"488\" y2=\"208\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"488\" y1=\"208\" x2=\"488\" y2=\"216\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"306.5\" y=\"203\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">?</text></g>",
        "alt": "Monday, Tuesday and Wednesday flour-sale bars show the two stated changes and a strip accounting for all three sales plus one-third kilogram left."
      },
      "zh-Hans": {
        "viewBox": "0 0 500 250",
        "svg": "<g><text x=\"12\" y=\"20\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"start\">每天卖出的面粉</text><text x=\"12\" y=\"38\" font-family=\"Arial, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"#475569\" text-anchor=\"start\">把变化量化成六分之一</text><text x=\"15\" y=\"72\" font-family=\"Arial, sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"start\">星期一</text><rect x=\"105\" y=\"52\" width=\"250\" height=\"25\" rx=\"3\" fill=\"#bfdbfe\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><text x=\"230\" y=\"70\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"middle\">12 1/2 kg</text><text x=\"15\" y=\"112\" font-family=\"Arial, sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"start\">星期二</text><rect x=\"105\" y=\"92\" width=\"250\" height=\"25\" rx=\"3\" fill=\"#bfdbfe\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"355\" y=\"92\" width=\"35\" height=\"25\" rx=\"3\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"1.5\" /><text x=\"372\" y=\"110\" font-family=\"Arial, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"#92400e\" text-anchor=\"middle\">+ 5/6</text><text x=\"15\" y=\"152\" font-family=\"Arial, sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"start\">星期三</text><rect x=\"105\" y=\"132\" width=\"250\" height=\"25\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"355\" y=\"132\" width=\"35\" height=\"25\" rx=\"3\" fill=\"#fee2e2\" stroke=\"#b91c1c\" stroke-width=\"1.5\" stroke-dasharray=\"4 3\"/><text x=\"372\" y=\"150\" font-family=\"Arial, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#b91c1c\" text-anchor=\"middle\">−1 1/3</text><text x=\"12\" y=\"193\" font-family=\"Arial, sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"start\">原有面粉 = ？</text><rect x=\"125\" y=\"180\" width=\"105\" height=\"28\" rx=\"3\" fill=\"#bfdbfe\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"230\" y=\"180\" width=\"110\" height=\"28\" rx=\"3\" fill=\"#bfdbfe\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"340\" y=\"180\" width=\"100\" height=\"28\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"440\" y=\"180\" width=\"48\" height=\"28\" rx=\"3\" fill=\"#fef3c7\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><text x=\"177\" y=\"199\" font-family=\"Arial, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"middle\">星期一</text><text x=\"285\" y=\"199\" font-family=\"Arial, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"middle\">星期二</text><text x=\"390\" y=\"199\" font-family=\"Arial, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"middle\">星期三</text><text x=\"464\" y=\"199\" font-family=\"Arial, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#92400e\" text-anchor=\"middle\">剩余 1/3 kg</text><line x1=\"125\" y1=\"216\" x2=\"125\" y2=\"208\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"125\" y1=\"208\" x2=\"488\" y2=\"208\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"488\" y1=\"208\" x2=\"488\" y2=\"216\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"306.5\" y=\"203\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">?</text></g>",
        "alt": "星期一、星期二和星期三的面粉销量条展示两次变化，并用一条总量条表示三天销量和剩余的三分之一千克。"
      }
    }
  },
  {
    "id": 20,
    "topic": "Fractions",
    "question": "2/7 of the toy cars in a box are silver. 1/10 of the remainder are yellow and the rest are black. If there are 28 silver toy cars, how many black toy cars are there in the box?",
    "answer": "63 black toy cars",
    "model": "fraction-of-remainder",
    "hint": "Use the silver cars to find the total. Yellow cars are 1/10 of the 5/7 remainder; subtract silver and yellow from the total.",
    "questionZh": "某个盒子中有 2/7 的玩具汽车是银色的。剩余玩具汽车中的 1/10 是黄色的，其余是黑色的。如果有 28 辆银色玩具汽车，盒子里有多少辆黑色玩具汽车？",
    "hintZh": "利用银色玩具汽车的数量求出总数。黄色玩具汽车是剩余 5/7 中的 1/10；从总数中减去银色和黄色玩具汽车。",
    "solution": {
      "en": {
        "strategy": "Split the cars into 14 units, find 1 unit from the silver cars, then find the black cars.",
        "steps": [
          {
            "title": "Use the same units",
            "text": "The remainder is 1 − 2/7 = 5/7. Change to fourteenths: 2/7 = 4/14 and 5/7 = 10/14."
          },
          {
            "title": "Draw a model",
            "text": "Draw 14 units. Silver is 4 units. 1/10 of the 10 remaining units is 1 unit of yellow. Black is 10 − 1 = 9 units."
          },
          {
            "title": "Find 1 unit",
            "text": "4 units → 28, so 1 unit → 28 ÷ 4 = 7."
          },
          {
            "title": "Find the black cars",
            "text": "Black is 9 units. 9 × 7 = 63."
          },
          {
            "title": "Check",
            "text": "Silver 28, yellow 7, black 63. 28 + 7 + 63 = 98. 2/7 of 98 is 28, which is correct."
          }
        ],
        "answerCheck": "There are 63 black toy cars."
      },
      "zh-Hans": {
        "strategy": "把玩具汽车分成14份，用银色汽车求出1份，再求黑色汽车。",
        "steps": [
          {
            "title": "化成同样的份",
            "text": "剩余部分是1 − 2/7 = 5/7。化成分母是14的分数：2/7 = 4/14，5/7 = 10/14。"
          },
          {
            "title": "画模型",
            "text": "画14份。银色是4份。剩下10份的1/10是1份黄色。黑色是10 − 1 = 9份。"
          },
          {
            "title": "求1份",
            "text": "4份 → 28，所以1份 → 28 ÷ 4 = 7。"
          },
          {
            "title": "求黑色汽车",
            "text": "黑色是9份。9 × 7 = 63。"
          },
          {
            "title": "检查",
            "text": "银色28辆，黄色7辆，黑色63辆。28 + 7 + 63 = 98。98的2/7是28，正确。"
          }
        ],
        "answerCheck": "有63辆黑色玩具车。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 48,
      "sourceMethod": "Printed 14-part car bar converts the 5/7 remainder to 10/14, with 4 silver units, 1 yellow unit, and 9 black units. Canonical discrepancy: none.",
      "en": {
        "viewBox": "0 0 500 250",
        "svg": "<g><text x=\"12\" y=\"20\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"start\">Cars in one box</text><text x=\"12\" y=\"38\" font-family=\"Arial, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"#475569\" text-anchor=\"start\">14 equal parts</text><rect x=\"30\" y=\"70\" width=\"29\" height=\"32\" rx=\"3\" fill=\"#cbd5e1\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"59\" y=\"70\" width=\"29\" height=\"32\" rx=\"3\" fill=\"#cbd5e1\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"88\" y=\"70\" width=\"29\" height=\"32\" rx=\"3\" fill=\"#cbd5e1\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"117\" y=\"70\" width=\"29\" height=\"32\" rx=\"3\" fill=\"#cbd5e1\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"146\" y=\"70\" width=\"29\" height=\"32\" rx=\"3\" fill=\"#fde68a\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"175\" y=\"70\" width=\"29\" height=\"32\" rx=\"3\" fill=\"#1f2937\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"204\" y=\"70\" width=\"29\" height=\"32\" rx=\"3\" fill=\"#1f2937\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"233\" y=\"70\" width=\"29\" height=\"32\" rx=\"3\" fill=\"#1f2937\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"262\" y=\"70\" width=\"29\" height=\"32\" rx=\"3\" fill=\"#1f2937\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"291\" y=\"70\" width=\"29\" height=\"32\" rx=\"3\" fill=\"#1f2937\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"320\" y=\"70\" width=\"29\" height=\"32\" rx=\"3\" fill=\"#1f2937\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"349\" y=\"70\" width=\"29\" height=\"32\" rx=\"3\" fill=\"#1f2937\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"378\" y=\"70\" width=\"29\" height=\"32\" rx=\"3\" fill=\"#1f2937\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"407\" y=\"70\" width=\"29\" height=\"32\" rx=\"3\" fill=\"#1f2937\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><line x1=\"30\" y1=\"63\" x2=\"30\" y2=\"55\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"30\" y1=\"55\" x2=\"146\" y2=\"55\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"146\" y1=\"55\" x2=\"146\" y2=\"63\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"88.0\" y=\"50\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">silver: 2/7 = 4/14</text><line x1=\"146\" y1=\"63\" x2=\"146\" y2=\"55\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"146\" y1=\"55\" x2=\"175\" y2=\"55\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"175\" y1=\"55\" x2=\"175\" y2=\"63\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"160.5\" y=\"50\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">yellow: 1/10 of remainder</text><line x1=\"175\" y1=\"63\" x2=\"175\" y2=\"55\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"175\" y1=\"55\" x2=\"436\" y2=\"55\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"436\" y1=\"55\" x2=\"436\" y2=\"63\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"305.5\" y=\"50\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">black: rest</text><line x1=\"30\" y1=\"108\" x2=\"30\" y2=\"116\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"30\" y1=\"116\" x2=\"146\" y2=\"116\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"146\" y1=\"116\" x2=\"146\" y2=\"108\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"88.0\" y=\"132\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">28</text><text x=\"233\" y=\"142\" font-family=\"Arial, sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">1 part = 28 ÷ 4 = 7</text><line x1=\"175\" y1=\"108\" x2=\"175\" y2=\"116\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"175\" y1=\"116\" x2=\"436\" y2=\"116\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"436\" y1=\"116\" x2=\"436\" y2=\"108\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"305.5\" y=\"132\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">?</text></g>",
        "alt": "Fourteen-part toy-car bar shows four silver parts worth 28, one yellow part, and nine black parts left as an unknown."
      },
      "zh-Hans": {
        "viewBox": "0 0 500 250",
        "svg": "<g><text x=\"12\" y=\"20\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"start\">盒中的玩具车</text><text x=\"12\" y=\"38\" font-family=\"Arial, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"#475569\" text-anchor=\"start\">14个相等单位</text><rect x=\"30\" y=\"70\" width=\"29\" height=\"32\" rx=\"3\" fill=\"#cbd5e1\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"59\" y=\"70\" width=\"29\" height=\"32\" rx=\"3\" fill=\"#cbd5e1\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"88\" y=\"70\" width=\"29\" height=\"32\" rx=\"3\" fill=\"#cbd5e1\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"117\" y=\"70\" width=\"29\" height=\"32\" rx=\"3\" fill=\"#cbd5e1\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"146\" y=\"70\" width=\"29\" height=\"32\" rx=\"3\" fill=\"#fde68a\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"175\" y=\"70\" width=\"29\" height=\"32\" rx=\"3\" fill=\"#1f2937\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"204\" y=\"70\" width=\"29\" height=\"32\" rx=\"3\" fill=\"#1f2937\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"233\" y=\"70\" width=\"29\" height=\"32\" rx=\"3\" fill=\"#1f2937\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"262\" y=\"70\" width=\"29\" height=\"32\" rx=\"3\" fill=\"#1f2937\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"291\" y=\"70\" width=\"29\" height=\"32\" rx=\"3\" fill=\"#1f2937\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"320\" y=\"70\" width=\"29\" height=\"32\" rx=\"3\" fill=\"#1f2937\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"349\" y=\"70\" width=\"29\" height=\"32\" rx=\"3\" fill=\"#1f2937\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"378\" y=\"70\" width=\"29\" height=\"32\" rx=\"3\" fill=\"#1f2937\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"407\" y=\"70\" width=\"29\" height=\"32\" rx=\"3\" fill=\"#1f2937\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><line x1=\"30\" y1=\"63\" x2=\"30\" y2=\"55\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"30\" y1=\"55\" x2=\"146\" y2=\"55\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"146\" y1=\"55\" x2=\"146\" y2=\"63\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"88.0\" y=\"50\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">银色：2/7 = 4/14</text><line x1=\"146\" y1=\"63\" x2=\"146\" y2=\"55\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"146\" y1=\"55\" x2=\"175\" y2=\"55\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"175\" y1=\"55\" x2=\"175\" y2=\"63\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"160.5\" y=\"50\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">黄色：剩余的1/10</text><line x1=\"175\" y1=\"63\" x2=\"175\" y2=\"55\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"175\" y1=\"55\" x2=\"436\" y2=\"55\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"436\" y1=\"55\" x2=\"436\" y2=\"63\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"305.5\" y=\"50\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">黑色：其余</text><line x1=\"30\" y1=\"108\" x2=\"30\" y2=\"116\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"30\" y1=\"116\" x2=\"146\" y2=\"116\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"146\" y1=\"116\" x2=\"146\" y2=\"108\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"88.0\" y=\"132\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">28</text><text x=\"233\" y=\"142\" font-family=\"Arial, sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">1份 = 28 ÷ 4 = 7</text><line x1=\"175\" y1=\"108\" x2=\"175\" y2=\"116\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"175\" y1=\"116\" x2=\"436\" y2=\"116\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"436\" y1=\"116\" x2=\"436\" y2=\"108\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"305.5\" y=\"132\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">？</text></g>",
        "alt": "十四等份玩具车条显示4份银色车为28，1份黄色车，余下9份黑色车未知。"
      }
    }
  },
  {
    "id": 21,
    "topic": "Fractions",
    "question": "Andrew and Ryan shared some chocolates. Andrew gave away 1/4 of his chocolates. 1/4 of the given chocolates were taken by Ryan. Ryan then had the same number of chocolates as Andrew. If Andrew gave away 12 chocolates, how many chocolates did each of them have at 1st?",
    "answer": "Andrew: 48 chocolates; Ryan: 33 chocolates",
    "model": "fraction-of-remainder",
    "hint": "The 12 chocolates given away are 1/4 of Andrew's original amount. Ryan receives 1/4 of those 12; use the equal final amounts to work backwards.",
    "questionZh": "安德鲁和瑞安分了若干巧克力。安德鲁送出了自己巧克力的 1/4。送出的巧克力中有 1/4 被瑞安拿走。此后，瑞安的巧克力数量与安德鲁相同。如果安德鲁送出了 12 块巧克力，他们起初各有多少块巧克力？",
    "hintZh": "送出的 12 块巧克力是安德鲁原有数量的 1/4。瑞安得到这 12 块中的 1/4；利用 2 人最后数量相等这个条件倒推。",
    "solution": {
      "en": {
        "strategy": "Find Andrew's chocolates from the 12 given away, then work back to Ryan's chocolates.",
        "steps": [
          {
            "title": "Draw a model",
            "text": "Draw Andrew's chocolates as 4 units. He gives away 1 unit, so 3 units are left."
          },
          {
            "title": "Find Andrew's chocolates",
            "text": "He gave away 12, so 1 unit → 12. 4 units → 4 × 12 = 48."
          },
          {
            "title": "Find what Ryan took",
            "text": "Ryan took 1/4 of the 12 given chocolates. 1/4 × 12 = 3."
          },
          {
            "title": "Find Ryan's chocolates at 1st",
            "text": "Ryan then had the same as Andrew, 3 units. 3 × 12 = 36. Take away the 3 he took: 36 − 3 = 33."
          },
          {
            "title": "Check",
            "text": "Andrew: 48 − 12 = 36. Ryan: 33 + 3 = 36. They have the same number, which is correct."
          }
        ],
        "answerCheck": "Andrew: 48 chocolates; Ryan: 33 chocolates."
      },
      "zh-Hans": {
        "strategy": "用送出的12块求出安德鲁的巧克力，再倒推瑞安的巧克力。",
        "steps": [
          {
            "title": "画模型",
            "text": "把安德鲁的巧克力画成4份。他送出1份，剩下3份。"
          },
          {
            "title": "求安德鲁的巧克力",
            "text": "他送出了12块，所以1份 → 12。4份 → 4 × 12 = 48。"
          },
          {
            "title": "求瑞安拿走的",
            "text": "瑞安拿走了送出的12块的1/4。1/4 × 12 = 3。"
          },
          {
            "title": "求瑞安起初的巧克力",
            "text": "之后瑞安和安德鲁一样多，是3份。3 × 12 = 36。减去他拿走的3块：36 − 3 = 33。"
          },
          {
            "title": "检查",
            "text": "安德鲁：48 − 12 = 36。瑞安：33 + 3 = 36。2人一样多，正确。"
          }
        ],
        "answerCheck": "安德鲁有48颗巧克力；瑞安有33颗巧克力。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 48,
      "sourceMethod": "Printed transfer bar treats Andrew's given amount as one of four equal original units, shows Ryan receiving one quarter of that transfer, then matches their final lengths. Canonical discrepancy: none.",
      "en": {
        "viewBox": "0 0 500 250",
        "svg": "<g><text x=\"12\" y=\"20\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"start\">Andrew and Ryan: transfer</text><text x=\"105\" y=\"50\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#475569\" text-anchor=\"middle\">before</text><text x=\"355\" y=\"50\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#475569\" text-anchor=\"middle\">after</text><text x=\"12\" y=\"88\" font-family=\"Arial, sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"start\">Andrew</text><rect x=\"85\" y=\"68\" width=\"42\" height=\"28\" rx=\"3\" fill=\"#bfdbfe\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"127\" y=\"68\" width=\"42\" height=\"28\" rx=\"3\" fill=\"#bfdbfe\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"169\" y=\"68\" width=\"42\" height=\"28\" rx=\"3\" fill=\"#bfdbfe\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"211\" y=\"68\" width=\"42\" height=\"28\" rx=\"3\" fill=\"#bfdbfe\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><line x1=\"211\" y1=\"62\" x2=\"211\" y2=\"54\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"211\" y1=\"54\" x2=\"253\" y2=\"54\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"253\" y1=\"54\" x2=\"253\" y2=\"62\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"232.0\" y=\"49\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">12</text><line x1=\"253\" y1=\"82\" x2=\"320\" y2=\"82\" stroke=\"#7c3aed\" stroke-width=\"2\"/><polygon points=\"320,82 313,78 313,86\" fill=\"#7c3aed\"/><text x=\"286.5\" y=\"75.0\" font-family=\"Arial, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"#7c3aed\" text-anchor=\"middle\">gives away 1/4</text><rect x=\"335\" y=\"68\" width=\"42\" height=\"28\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"377\" y=\"68\" width=\"42\" height=\"28\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"419\" y=\"68\" width=\"42\" height=\"28\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><text x=\"12\" y=\"148\" font-family=\"Arial, sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"start\">Ryan</text><rect x=\"85\" y=\"128\" width=\"125\" height=\"28\" rx=\"3\" fill=\"#fde68a\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><text x=\"147\" y=\"147\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"600\" fill=\"#92400e\" text-anchor=\"middle\">?</text><line x1=\"235\" y1=\"142\" x2=\"300\" y2=\"142\" stroke=\"#7c3aed\" stroke-width=\"2\"/><polygon points=\"300,142 293,138 293,146\" fill=\"#7c3aed\"/><text x=\"267.5\" y=\"135.0\" font-family=\"Arial, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"#7c3aed\" text-anchor=\"middle\">Ryan takes 1/4</text><rect x=\"335\" y=\"128\" width=\"34\" height=\"28\" rx=\"3\" fill=\"#fde68a\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"369\" y=\"128\" width=\"42\" height=\"28\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"411\" y=\"128\" width=\"42\" height=\"28\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"453\" y=\"128\" width=\"42\" height=\"28\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><line x1=\"335\" y1=\"112\" x2=\"461\" y2=\"112\" stroke=\"#7c3aed\" stroke-width=\"2\"/><text x=\"398\" y=\"125\" font-family=\"Arial, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"#5b21b6\" text-anchor=\"middle\">equal final amounts</text><text x=\"148\" y=\"180\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"600\" fill=\"#92400e\" text-anchor=\"middle\">?</text><text x=\"397\" y=\"180\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"600\" fill=\"#5b21b6\" text-anchor=\"middle\">?</text></g>",
        "alt": "Before-and-after chocolate bars show Andrew’s four parts, a transfer of one quarter of 12 to Ryan, and equal final three-part amounts."
      },
      "zh-Hans": {
        "viewBox": "0 0 500 250",
        "svg": "<g><text x=\"12\" y=\"20\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"start\">Andrew 和 Ryan：转移</text><text x=\"105\" y=\"50\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#475569\" text-anchor=\"middle\">原来</text><text x=\"355\" y=\"50\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#475569\" text-anchor=\"middle\">之后</text><text x=\"12\" y=\"88\" font-family=\"Arial, sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"start\">Andrew</text><rect x=\"85\" y=\"68\" width=\"42\" height=\"28\" rx=\"3\" fill=\"#bfdbfe\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"127\" y=\"68\" width=\"42\" height=\"28\" rx=\"3\" fill=\"#bfdbfe\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"169\" y=\"68\" width=\"42\" height=\"28\" rx=\"3\" fill=\"#bfdbfe\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"211\" y=\"68\" width=\"42\" height=\"28\" rx=\"3\" fill=\"#bfdbfe\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><line x1=\"211\" y1=\"62\" x2=\"211\" y2=\"54\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"211\" y1=\"54\" x2=\"253\" y2=\"54\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"253\" y1=\"54\" x2=\"253\" y2=\"62\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"232.0\" y=\"49\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">12</text><line x1=\"253\" y1=\"82\" x2=\"320\" y2=\"82\" stroke=\"#7c3aed\" stroke-width=\"2\"/><polygon points=\"320,82 313,78 313,86\" fill=\"#7c3aed\"/><text x=\"286.5\" y=\"75.0\" font-family=\"Arial, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"#7c3aed\" text-anchor=\"middle\">送出 1/4</text><rect x=\"335\" y=\"68\" width=\"42\" height=\"28\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"377\" y=\"68\" width=\"42\" height=\"28\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"419\" y=\"68\" width=\"42\" height=\"28\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><text x=\"12\" y=\"148\" font-family=\"Arial, sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"start\">Ryan</text><rect x=\"85\" y=\"128\" width=\"125\" height=\"28\" rx=\"3\" fill=\"#fde68a\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><text x=\"147\" y=\"147\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"600\" fill=\"#92400e\" text-anchor=\"middle\">？</text><line x1=\"235\" y1=\"142\" x2=\"300\" y2=\"142\" stroke=\"#7c3aed\" stroke-width=\"2\"/><polygon points=\"300,142 293,138 293,146\" fill=\"#7c3aed\"/><text x=\"267.5\" y=\"135.0\" font-family=\"Arial, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"#7c3aed\" text-anchor=\"middle\">Ryan 取走 1/4</text><rect x=\"335\" y=\"128\" width=\"34\" height=\"28\" rx=\"3\" fill=\"#fde68a\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"369\" y=\"128\" width=\"42\" height=\"28\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"411\" y=\"128\" width=\"42\" height=\"28\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"453\" y=\"128\" width=\"42\" height=\"28\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><line x1=\"335\" y1=\"112\" x2=\"461\" y2=\"112\" stroke=\"#7c3aed\" stroke-width=\"2\"/><text x=\"398\" y=\"125\" font-family=\"Arial, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"#5b21b6\" text-anchor=\"middle\">最后数量相等</text><text x=\"148\" y=\"180\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"600\" fill=\"#92400e\" text-anchor=\"middle\">？</text><text x=\"397\" y=\"180\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"600\" fill=\"#5b21b6\" text-anchor=\"middle\">？</text></g>",
        "alt": "巧克力原来和之后的单位条显示 Andrew 的4份、从12的四分之一转给 Ryan，以及最后相等的3份。"
      }
    }
  },
  {
    "id": 22,
    "topic": "Fractions",
    "question": "Boxes A and B contained 112 pencils. When 1/5 of the pencils in box A were transferred to box B, both boxes contained the same number of pencils. How many more pencils were there in box A than in box B at 1st?",
    "answer": "28 pencils",
    "model": "bar-change",
    "hint": "After transferring 1/5 of Box A, both boxes are equal. Draw Box A as 5 units and compare the before-and-after total of 112.",
    "questionZh": "盒子 A 和 B 中共有 112 支铅笔。当盒子 A 中的 1/5 铅笔转移到盒子 B 后，2 个盒子中的铅笔数量相同。起初盒子 A 比盒子 B 多多少支铅笔？",
    "hintZh": "转移盒子 A 中的 1/5 后，2 个盒子中的数量相等。将盒子 A 画成 5 个单位，并结合转移前后的总数 112 进行比较。",
    "solution": {
      "en": {
        "strategy": "Show both boxes in units, find 1 unit from the 112 pencils, then find the gap at 1st.",
        "steps": [
          {
            "title": "Draw a model",
            "text": "Draw box A as 5 units. 1 unit moves to box B. Box A then has 4 units."
          },
          {
            "title": "Find box B at 1st",
            "text": "After the move, box B also has 4 units. So box B had 4 − 1 = 3 units at 1st."
          },
          {
            "title": "Find 1 unit",
            "text": "5 + 3 = 8 units. 8 units → 112, so 1 unit → 112 ÷ 8 = 14."
          },
          {
            "title": "Find how many more",
            "text": "Box A had 5 − 3 = 2 units more than box B. 2 × 14 = 28."
          },
          {
            "title": "Check",
            "text": "Box A = 70 and box B = 42. 70 − 42 = 28. 1/5 of 70 is 14. 70 − 14 = 56 and 42 + 14 = 56."
          }
        ],
        "answerCheck": "Box A had 28 pencils more than box B at 1st."
      },
      "zh-Hans": {
        "strategy": "用份数表示2个盒子，用112支铅笔求出1份，再求起初相差多少。",
        "steps": [
          {
            "title": "画模型",
            "text": "盒子A画成5份。1份转到盒子B。盒子A剩下4份。"
          },
          {
            "title": "求盒子B起初的份数",
            "text": "转移后，盒子B也是4份。所以盒子B起初有4 − 1 = 3份。"
          },
          {
            "title": "求1份",
            "text": "5 + 3 = 8份。8份 → 112，所以1份 → 112 ÷ 8 = 14。"
          },
          {
            "title": "求多多少",
            "text": "盒子A比盒子B多5 − 3 = 2份。2 × 14 = 28。"
          },
          {
            "title": "检查",
            "text": "盒子A = 70，盒子B = 42。70 − 42 = 28。70的1/5是14。70 − 14 = 56，42 + 14 = 56。"
          }
        ],
        "answerCheck": "开始时盒A比盒B多28支铅笔。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 49,
      "sourceMethod": "Printed five-unit box-A bar transfers one unit to a three-unit box B so both finish at four units. Canonical discrepancy: none.",
      "en": {
        "viewBox": "0 0 500 250",
        "svg": "<g><text x=\"12\" y=\"20\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"start\">Pencils transferred</text><text x=\"135\" y=\"48\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#475569\" text-anchor=\"middle\">before</text><text x=\"385\" y=\"48\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#475569\" text-anchor=\"middle\">after</text><text x=\"12\" y=\"84\" font-family=\"Arial, sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"start\">Box A</text><rect x=\"80\" y=\"64\" width=\"34\" height=\"27\" rx=\"3\" fill=\"#bfdbfe\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"114\" y=\"64\" width=\"34\" height=\"27\" rx=\"3\" fill=\"#bfdbfe\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"148\" y=\"64\" width=\"34\" height=\"27\" rx=\"3\" fill=\"#bfdbfe\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"182\" y=\"64\" width=\"34\" height=\"27\" rx=\"3\" fill=\"#bfdbfe\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"216\" y=\"64\" width=\"34\" height=\"27\" rx=\"3\" fill=\"#bfdbfe\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><line x1=\"80\" y1=\"59\" x2=\"80\" y2=\"51\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"80\" y1=\"51\" x2=\"250\" y2=\"51\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"250\" y1=\"51\" x2=\"250\" y2=\"59\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"165.0\" y=\"46\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">5 parts</text><rect x=\"330\" y=\"64\" width=\"34\" height=\"27\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"364\" y=\"64\" width=\"34\" height=\"27\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"398\" y=\"64\" width=\"34\" height=\"27\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"432\" y=\"64\" width=\"34\" height=\"27\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><text x=\"12\" y=\"130\" font-family=\"Arial, sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"start\">Box B</text><rect x=\"80\" y=\"110\" width=\"34\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"114\" y=\"110\" width=\"34\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"148\" y=\"110\" width=\"34\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><line x1=\"216\" y1=\"123\" x2=\"330\" y2=\"123\" stroke=\"#7c3aed\" stroke-width=\"2\"/><polygon points=\"330,123 323,119 323,127\" fill=\"#7c3aed\"/><text x=\"273.0\" y=\"116.0\" font-family=\"Arial, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"#7c3aed\" text-anchor=\"middle\">move 1/5</text><rect x=\"330\" y=\"110\" width=\"34\" height=\"27\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"364\" y=\"110\" width=\"34\" height=\"27\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"398\" y=\"110\" width=\"34\" height=\"27\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"432\" y=\"110\" width=\"34\" height=\"27\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><line x1=\"80\" y1=\"154\" x2=\"80\" y2=\"162\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"80\" y1=\"162\" x2=\"182\" y2=\"162\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"182\" y1=\"162\" x2=\"182\" y2=\"154\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"131.0\" y=\"178\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">112 pencils in 8 equal parts</text><line x1=\"80\" y1=\"99\" x2=\"80\" y2=\"107\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"80\" y1=\"107\" x2=\"148\" y2=\"107\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"148\" y1=\"107\" x2=\"148\" y2=\"99\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"114.0\" y=\"123\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">initial excess</text><text x=\"240\" y=\"180\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">1 part = 112 ÷ 8 = 14</text><line x1=\"182\" y1=\"99\" x2=\"182\" y2=\"107\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"182\" y1=\"107\" x2=\"250\" y2=\"107\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"250\" y1=\"107\" x2=\"250\" y2=\"99\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"216.0\" y=\"123\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">initial excess ?</text></g>",
        "alt": "Five-part Box A and three-part Box B bars show one part moving from A to B, producing equal four-part after-bars."
      },
      "zh-Hans": {
        "viewBox": "0 0 500 250",
        "svg": "<g><text x=\"12\" y=\"20\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"start\">铅笔的转移</text><text x=\"135\" y=\"48\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#475569\" text-anchor=\"middle\">原来</text><text x=\"385\" y=\"48\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#475569\" text-anchor=\"middle\">之后</text><text x=\"12\" y=\"84\" font-family=\"Arial, sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"start\">盒 A</text><rect x=\"80\" y=\"64\" width=\"34\" height=\"27\" rx=\"3\" fill=\"#bfdbfe\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"114\" y=\"64\" width=\"34\" height=\"27\" rx=\"3\" fill=\"#bfdbfe\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"148\" y=\"64\" width=\"34\" height=\"27\" rx=\"3\" fill=\"#bfdbfe\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"182\" y=\"64\" width=\"34\" height=\"27\" rx=\"3\" fill=\"#bfdbfe\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"216\" y=\"64\" width=\"34\" height=\"27\" rx=\"3\" fill=\"#bfdbfe\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><line x1=\"80\" y1=\"59\" x2=\"80\" y2=\"51\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"80\" y1=\"51\" x2=\"250\" y2=\"51\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"250\" y1=\"51\" x2=\"250\" y2=\"59\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"165.0\" y=\"46\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">5 份</text><rect x=\"330\" y=\"64\" width=\"34\" height=\"27\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"364\" y=\"64\" width=\"34\" height=\"27\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"398\" y=\"64\" width=\"34\" height=\"27\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"432\" y=\"64\" width=\"34\" height=\"27\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><text x=\"12\" y=\"130\" font-family=\"Arial, sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"start\">盒 B</text><rect x=\"80\" y=\"110\" width=\"34\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"114\" y=\"110\" width=\"34\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"148\" y=\"110\" width=\"34\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><line x1=\"216\" y1=\"123\" x2=\"330\" y2=\"123\" stroke=\"#7c3aed\" stroke-width=\"2\"/><polygon points=\"330,123 323,119 323,127\" fill=\"#7c3aed\"/><text x=\"273.0\" y=\"116.0\" font-family=\"Arial, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"#7c3aed\" text-anchor=\"middle\">转走 1/5</text><rect x=\"330\" y=\"110\" width=\"34\" height=\"27\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"364\" y=\"110\" width=\"34\" height=\"27\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"398\" y=\"110\" width=\"34\" height=\"27\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"432\" y=\"110\" width=\"34\" height=\"27\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><line x1=\"80\" y1=\"154\" x2=\"80\" y2=\"162\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"80\" y1=\"162\" x2=\"182\" y2=\"162\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"182\" y1=\"162\" x2=\"182\" y2=\"154\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"131.0\" y=\"178\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">112支铅笔，共8份</text><line x1=\"80\" y1=\"99\" x2=\"80\" y2=\"107\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"80\" y1=\"107\" x2=\"148\" y2=\"107\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"148\" y1=\"107\" x2=\"148\" y2=\"99\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"114.0\" y=\"123\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">原来多出的部分</text><text x=\"240\" y=\"180\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">1 份 = 112 ÷ 8 = 14</text><line x1=\"182\" y1=\"99\" x2=\"182\" y2=\"107\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"182\" y1=\"107\" x2=\"250\" y2=\"107\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"250\" y1=\"107\" x2=\"250\" y2=\"99\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"216.0\" y=\"123\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">原来多出的部分 ？</text></g>",
        "alt": "盒A的5份和盒B的3份单位条显示从A转移1份给B，之后两盒都是4份。"
      }
    }
  },
  {
    "id": 23,
    "topic": "Fractions",
    "question": "Andrea spent 1/5 of her salary on food and 1/10 on transport. She gave the remaining amount to her 3 brothers equally. 1 of her brothers spent all his money on a radio and a watch that cost $86 and $145 respectively. What was Andrea's salary?",
    "answer": "$990",
    "model": "fraction-of-remainder",
    "hint": "1 brother received $86 + $145. Multiply by 3 for the total remainder, then recognise that this remainder is 7/10 of Andrea's salary.",
    "questionZh": "安德烈娅将薪水的 1/5 用于食物，1/10 用于交通。她把剩余的钱平均给了她的 3 位兄弟。其中 1 位兄弟把所有钱都花在了 1 台收音机和 1 块手表上，价格分别为 $86 和 $145。安德烈娅的薪水是多少？",
    "hintZh": "1 位兄弟得到的钱为 $86 + $145。乘以 3 得到剩余金额的总数，再注意到这笔剩余金额是安德烈娅薪水的 7/10。",
    "solution": {
      "en": {
        "strategy": "Find the money given to the brothers, find 1 unit, then find the whole salary.",
        "steps": [
          {
            "title": "Draw a model",
            "text": "Change 1/5 to 2/10. Draw the salary as 10 units. Food is 2 units and transport is 1 unit."
          },
          {
            "title": "Find the units left",
            "text": "10 − 2 − 1 = 7 units are left. She gives these to her 3 brothers."
          },
          {
            "title": "Find 1 brother's money",
            "text": "1 brother spent all his money on the radio and the watch. $86 + $145 = $231."
          },
          {
            "title": "Find the money for 3 brothers",
            "text": "Each brother got the same amount. 3 × $231 = $693. So 7 units → $693."
          },
          {
            "title": "Find the salary",
            "text": "1 unit → $693 ÷ 7 = $99. 10 units → 10 × $99 = $990."
          },
          {
            "title": "Check",
            "text": "Food 2 × $99 = $198. Transport $99. $990 − $198 − $99 = $693. $693 ÷ 3 = $231, which is correct."
          }
        ],
        "answerCheck": "Andrea's salary was $990."
      },
      "zh-Hans": {
        "strategy": "先求给兄弟们的钱，求出1份，再求全部薪水。",
        "steps": [
          {
            "title": "画模型",
            "text": "把1/5化成2/10。把薪水画成10份。食物是2份，交通是1份。"
          },
          {
            "title": "求剩下的份数",
            "text": "剩下10 − 2 − 1 = 7份。她把这些钱给了3位兄弟。"
          },
          {
            "title": "求1位兄弟的钱",
            "text": "1位兄弟把所有钱都花在收音机和手表上。$86 + $145 = $231。"
          },
          {
            "title": "求3位兄弟的钱",
            "text": "每位兄弟得到的钱一样多。3 × $231 = $693。所以7份 → $693。"
          },
          {
            "title": "求薪水",
            "text": "1份 → $693 ÷ 7 = $99。10份 → 10 × $99 = $990。"
          },
          {
            "title": "检查",
            "text": "食物2 × $99 = $198。交通$99。$990 − $198 − $99 = $693。$693 ÷ 3 = $231，正确。"
          }
        ],
        "answerCheck": "安德烈娅的薪水是$990。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 49,
      "sourceMethod": "Printed ten-unit salary bar allocates two food units and one transport unit, leaving seven equal units for three brothers; it first totals one brother's radio and watch. Canonical discrepancy: none.",
      "en": {
        "viewBox": "0 0 500 250",
        "svg": "<g><text x=\"12\" y=\"20\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"start\">Andrea’s salary model</text><rect x=\"22\" y=\"62\" width=\"42\" height=\"30\" rx=\"3\" fill=\"#fecaca\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"64\" y=\"62\" width=\"42\" height=\"30\" rx=\"3\" fill=\"#fecaca\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"106\" y=\"62\" width=\"42\" height=\"30\" rx=\"3\" fill=\"#fde68a\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"148\" y=\"62\" width=\"42\" height=\"30\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"190\" y=\"62\" width=\"42\" height=\"30\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"232\" y=\"62\" width=\"42\" height=\"30\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"274\" y=\"62\" width=\"42\" height=\"30\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"316\" y=\"62\" width=\"42\" height=\"30\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"358\" y=\"62\" width=\"42\" height=\"30\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"400\" y=\"62\" width=\"42\" height=\"30\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><line x1=\"22\" y1=\"54\" x2=\"22\" y2=\"46\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"22\" y1=\"46\" x2=\"106\" y2=\"46\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"106\" y1=\"46\" x2=\"106\" y2=\"54\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"64.0\" y=\"41\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">food 2/10</text><line x1=\"106\" y1=\"54\" x2=\"106\" y2=\"46\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"106\" y1=\"46\" x2=\"148\" y2=\"46\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"148\" y1=\"46\" x2=\"148\" y2=\"54\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"127.0\" y=\"41\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">transport 1/10</text><line x1=\"148\" y1=\"54\" x2=\"148\" y2=\"46\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"148\" y1=\"46\" x2=\"442\" y2=\"46\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"442\" y1=\"46\" x2=\"442\" y2=\"54\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"295.0\" y=\"41\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">given to 3 brothers: 7/10</text><rect x=\"32\" y=\"125\" width=\"172\" height=\"36\" rx=\"3\" fill=\"#ede9fe\" stroke=\"#7c3aed\" stroke-width=\"1.5\" /><text x=\"118\" y=\"148\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#5b21b6\" text-anchor=\"middle\">radio $86 + watch $145</text><line x1=\"205\" y1=\"143\" x2=\"260\" y2=\"143\" stroke=\"#7c3aed\" stroke-width=\"2\"/><polygon points=\"260,143 253,139 253,147\" fill=\"#7c3aed\"/><rect x=\"265\" y=\"125\" width=\"130\" height=\"36\" rx=\"3\" fill=\"#f3e8ff\" stroke=\"#7c3aed\" stroke-width=\"1.5\" /><text x=\"330\" y=\"148\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#5b21b6\" text-anchor=\"middle\">one brother = $231</text><line x1=\"148\" y1=\"108\" x2=\"148\" y2=\"116\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"148\" y1=\"116\" x2=\"442\" y2=\"116\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"442\" y1=\"116\" x2=\"442\" y2=\"108\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"295.0\" y=\"132\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">3 equal shares = $693</text><text x=\"290\" y=\"197\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">1 part = $99</text><line x1=\"22\" y1=\"210\" x2=\"22\" y2=\"218\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"22\" y1=\"218\" x2=\"442\" y2=\"218\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"442\" y1=\"218\" x2=\"442\" y2=\"210\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"232.0\" y=\"234\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">salary = ?</text></g>",
        "alt": "Ten-part salary bar shows food, transport, and seven remaining parts divided among three brothers, linked to radio and watch costs."
      },
      "zh-Hans": {
        "viewBox": "0 0 500 250",
        "svg": "<g><text x=\"12\" y=\"20\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"start\">Andrea 的工资模型</text><rect x=\"22\" y=\"62\" width=\"42\" height=\"30\" rx=\"3\" fill=\"#fecaca\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"64\" y=\"62\" width=\"42\" height=\"30\" rx=\"3\" fill=\"#fecaca\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"106\" y=\"62\" width=\"42\" height=\"30\" rx=\"3\" fill=\"#fde68a\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"148\" y=\"62\" width=\"42\" height=\"30\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"190\" y=\"62\" width=\"42\" height=\"30\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"232\" y=\"62\" width=\"42\" height=\"30\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"274\" y=\"62\" width=\"42\" height=\"30\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"316\" y=\"62\" width=\"42\" height=\"30\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"358\" y=\"62\" width=\"42\" height=\"30\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"400\" y=\"62\" width=\"42\" height=\"30\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><line x1=\"22\" y1=\"54\" x2=\"22\" y2=\"46\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"22\" y1=\"46\" x2=\"106\" y2=\"46\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"106\" y1=\"46\" x2=\"106\" y2=\"54\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"64.0\" y=\"41\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">食物 2/10</text><line x1=\"106\" y1=\"54\" x2=\"106\" y2=\"46\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"106\" y1=\"46\" x2=\"148\" y2=\"46\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"148\" y1=\"46\" x2=\"148\" y2=\"54\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"127.0\" y=\"41\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">交通 1/10</text><line x1=\"148\" y1=\"54\" x2=\"148\" y2=\"46\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"148\" y1=\"46\" x2=\"442\" y2=\"46\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"442\" y1=\"46\" x2=\"442\" y2=\"54\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"295.0\" y=\"41\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">给3位兄弟：7/10</text><rect x=\"32\" y=\"125\" width=\"172\" height=\"36\" rx=\"3\" fill=\"#ede9fe\" stroke=\"#7c3aed\" stroke-width=\"1.5\" /><text x=\"118\" y=\"148\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#5b21b6\" text-anchor=\"middle\">收音机 $86 + 手表 $145</text><line x1=\"205\" y1=\"143\" x2=\"260\" y2=\"143\" stroke=\"#7c3aed\" stroke-width=\"2\"/><polygon points=\"260,143 253,139 253,147\" fill=\"#7c3aed\"/><rect x=\"265\" y=\"125\" width=\"130\" height=\"36\" rx=\"3\" fill=\"#f3e8ff\" stroke=\"#7c3aed\" stroke-width=\"1.5\" /><text x=\"330\" y=\"148\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#5b21b6\" text-anchor=\"middle\">一位兄弟 = $231</text><line x1=\"148\" y1=\"108\" x2=\"148\" y2=\"116\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"148\" y1=\"116\" x2=\"442\" y2=\"116\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"442\" y1=\"116\" x2=\"442\" y2=\"108\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"295.0\" y=\"132\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">3份相等 = $693</text><text x=\"290\" y=\"197\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">1份 = $99</text><line x1=\"22\" y1=\"210\" x2=\"22\" y2=\"218\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"22\" y1=\"218\" x2=\"442\" y2=\"218\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"442\" y1=\"218\" x2=\"442\" y2=\"210\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"232.0\" y=\"234\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">工资 = ？</text></g>",
        "alt": "十等份工资条显示食物、交通和给3位兄弟的7份，并连接到收音机和手表的价格。"
      }
    }
  },
  {
    "id": 24,
    "topic": "Fractions",
    "question": "Ann and James had some stickers. After Ann gave James 1/4 of her stickers, James had 2 times as many stickers as Ann. If they had a total of 117 stickers, how many stickers did each of them have in the beginning?",
    "answer": "James: 65 stickers; Ann: 52 stickers",
    "model": "bar-change",
    "hint": "Treat Ann's original amount as 4 equal parts. After 1 part moves to James, the final ratio is 2:1; use the unchanged total of 117.",
    "questionZh": "安和詹姆斯有若干贴纸。安给了詹姆斯自己贴纸的 1/4 后，詹姆斯的贴纸数量是安的 2 倍。如果他们共有 117 张贴纸，起初 2 人各有多少张贴纸？",
    "hintZh": "将安起初的数量视为 4 个相等部分。转移 1 个部分给詹姆斯后，最终比为 2:1；利用不变的总数 117。",
    "solution": {
      "en": {
        "strategy": "Show the stickers after the gift in units, find 1 unit from the total, then work back to the start.",
        "steps": [
          {
            "title": "Draw a model",
            "text": "Draw Ann's stickers as 4 units. She gives 1 unit to James, so she keeps 3 units."
          },
          {
            "title": "Find James's units",
            "text": "James then has 2 times Ann's 3 units, which is 6 units. So he had 6 − 1 = 5 units at 1st."
          },
          {
            "title": "Find 1 unit",
            "text": "The total does not change. 3 + 6 = 9 units. 9 units → 117, so 1 unit → 117 ÷ 9 = 13."
          },
          {
            "title": "Find each person's stickers",
            "text": "James had 5 units. 5 × 13 = 65. Ann had 4 units. 4 × 13 = 52."
          },
          {
            "title": "Check",
            "text": "65 + 52 = 117. Ann gives 1/4 of 52, which is 13. Ann has 39 and James has 78. 78 = 2 × 39."
          }
        ],
        "answerCheck": "James: 65 stickers; Ann: 52 stickers."
      },
      "zh-Hans": {
        "strategy": "用份数表示给了以后的贴纸，用总数求出1份，再倒推起初的数量。",
        "steps": [
          {
            "title": "画模型",
            "text": "把安的贴纸画成4份。她给詹姆斯1份，自己留3份。"
          },
          {
            "title": "求詹姆斯的份数",
            "text": "之后詹姆斯是安的3份的2倍，就是6份。所以他起初有6 − 1 = 5份。"
          },
          {
            "title": "求1份",
            "text": "总数不变。3 + 6 = 9份。9份 → 117，所以1份 → 117 ÷ 9 = 13。"
          },
          {
            "title": "求每人的贴纸",
            "text": "詹姆斯起初有5份。5 × 13 = 65。安起初有4份。4 × 13 = 52。"
          },
          {
            "title": "检查",
            "text": "65 + 52 = 117。安给出52的1/4，就是13张。安剩39张，詹姆斯有78张。78 = 2 × 39。"
          }
        ],
        "answerCheck": "詹姆斯有65张贴纸；安有52张贴纸。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 49,
      "sourceMethod": "Printed unit bars set Ann's original amount to four units, transfer one to James, and make James's final six units twice Ann's remaining three. Canonical discrepancy: none.",
      "en": {
        "viewBox": "0 0 500 250",
        "svg": "<g><text x=\"12\" y=\"20\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"start\">Sticker transfer and ratio</text><text x=\"135\" y=\"48\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#475569\" text-anchor=\"middle\">before</text><text x=\"390\" y=\"48\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#475569\" text-anchor=\"middle\">after</text><text x=\"12\" y=\"84\" font-family=\"Arial, sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"start\">Ann</text><rect x=\"70\" y=\"64\" width=\"35\" height=\"27\" rx=\"3\" fill=\"#bfdbfe\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"105\" y=\"64\" width=\"35\" height=\"27\" rx=\"3\" fill=\"#bfdbfe\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"140\" y=\"64\" width=\"35\" height=\"27\" rx=\"3\" fill=\"#bfdbfe\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"175\" y=\"64\" width=\"35\" height=\"27\" rx=\"3\" fill=\"#bfdbfe\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><line x1=\"210\" y1=\"77\" x2=\"290\" y2=\"77\" stroke=\"#7c3aed\" stroke-width=\"2\"/><polygon points=\"290,77 283,73 283,81\" fill=\"#7c3aed\"/><text x=\"250.0\" y=\"70.0\" font-family=\"Arial, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"#7c3aed\" text-anchor=\"middle\">gives 1 part</text><rect x=\"320\" y=\"64\" width=\"35\" height=\"27\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"355\" y=\"64\" width=\"35\" height=\"27\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"390\" y=\"64\" width=\"35\" height=\"27\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><text x=\"12\" y=\"130\" font-family=\"Arial, sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"start\">James</text><rect x=\"70\" y=\"110\" width=\"35\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"105\" y=\"110\" width=\"35\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"140\" y=\"110\" width=\"35\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"175\" y=\"110\" width=\"35\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"210\" y=\"110\" width=\"35\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"320\" y=\"110\" width=\"35\" height=\"27\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"355\" y=\"110\" width=\"35\" height=\"27\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"390\" y=\"110\" width=\"35\" height=\"27\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"425\" y=\"110\" width=\"35\" height=\"27\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"460\" y=\"110\" width=\"35\" height=\"27\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"495\" y=\"110\" width=\"35\" height=\"27\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><text x=\"425\" y=\"91\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#5b21b6\" text-anchor=\"middle\">Ann : James = 1 : 2</text><line x1=\"70\" y1=\"154\" x2=\"70\" y2=\"162\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"162\" x2=\"245\" y2=\"162\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"245\" y1=\"162\" x2=\"245\" y2=\"154\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"157.5\" y=\"178\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">9 parts = 117</text><text x=\"155\" y=\"191\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">1 part = 13</text><text x=\"122\" y=\"208\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">4 parts = ?</text><text x=\"157\" y=\"228\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">5 parts = ?</text></g>",
        "alt": "Ann and James sticker bars show one part transferred from Ann’s four parts to James, producing a two-to-one final ratio."
      },
      "zh-Hans": {
        "viewBox": "0 0 500 250",
        "svg": "<g><text x=\"12\" y=\"20\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"start\">贴纸转移和比例</text><text x=\"135\" y=\"48\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#475569\" text-anchor=\"middle\">原来</text><text x=\"390\" y=\"48\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#475569\" text-anchor=\"middle\">之后</text><text x=\"12\" y=\"84\" font-family=\"Arial, sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"start\">Ann</text><rect x=\"70\" y=\"64\" width=\"35\" height=\"27\" rx=\"3\" fill=\"#bfdbfe\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"105\" y=\"64\" width=\"35\" height=\"27\" rx=\"3\" fill=\"#bfdbfe\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"140\" y=\"64\" width=\"35\" height=\"27\" rx=\"3\" fill=\"#bfdbfe\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"175\" y=\"64\" width=\"35\" height=\"27\" rx=\"3\" fill=\"#bfdbfe\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><line x1=\"210\" y1=\"77\" x2=\"290\" y2=\"77\" stroke=\"#7c3aed\" stroke-width=\"2\"/><polygon points=\"290,77 283,73 283,81\" fill=\"#7c3aed\"/><text x=\"250.0\" y=\"70.0\" font-family=\"Arial, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"#7c3aed\" text-anchor=\"middle\">给出1份</text><rect x=\"320\" y=\"64\" width=\"35\" height=\"27\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"355\" y=\"64\" width=\"35\" height=\"27\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"390\" y=\"64\" width=\"35\" height=\"27\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><text x=\"12\" y=\"130\" font-family=\"Arial, sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"start\">James</text><rect x=\"70\" y=\"110\" width=\"35\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"105\" y=\"110\" width=\"35\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"140\" y=\"110\" width=\"35\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"175\" y=\"110\" width=\"35\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"210\" y=\"110\" width=\"35\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"320\" y=\"110\" width=\"35\" height=\"27\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"355\" y=\"110\" width=\"35\" height=\"27\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"390\" y=\"110\" width=\"35\" height=\"27\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"425\" y=\"110\" width=\"35\" height=\"27\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"460\" y=\"110\" width=\"35\" height=\"27\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"495\" y=\"110\" width=\"35\" height=\"27\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><text x=\"425\" y=\"91\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#5b21b6\" text-anchor=\"middle\">Ann : James = 1 : 2</text><line x1=\"70\" y1=\"154\" x2=\"70\" y2=\"162\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"162\" x2=\"245\" y2=\"162\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"245\" y1=\"162\" x2=\"245\" y2=\"154\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"157.5\" y=\"178\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">9份 = 117</text><text x=\"155\" y=\"191\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">1份 = 13</text><text x=\"122\" y=\"208\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">4份 = ？</text><text x=\"157\" y=\"228\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">5份 = ？</text></g>",
        "alt": "Ann 和 James 的贴纸条显示 Ann 的4份中转移1份给 James，最后形成二比一关系。"
      }
    }
  },
  {
    "id": 25,
    "topic": "Fractions",
    "question": "Mrs Brown gave 4/7 of her money to her son. He spent 2/5 of the money on a pair of shoes and the rest on 2 books that cost $18 each. How much did Mrs Brown have at 1st?",
    "answer": "$105",
    "model": "fraction-of-remainder",
    "hint": "The books cost $36, which is the 3/5 of the son's money left after shoes. Find the son's amount, then scale from 4/7 to all of Mrs Brown's money.",
    "questionZh": "布朗太太将自己钱的 4/7 给了儿子。儿子将其中的 2/5 用来买 1 双鞋，剩下的钱买了 2 本书，每本书售价 $18。布朗太太起初有多少钱？",
    "hintZh": "书的总价是 $36，这相当于儿子买鞋后剩下的钱的 3/5。先求儿子得到的钱，再由 4/7 推算布朗太太所有的钱。",
    "solution": {
      "en": {
        "strategy": "Use the book money to find what the son got, then use that to find Mrs Brown's money.",
        "steps": [
          {
            "title": "Draw the son's model",
            "text": "Draw the son's money as 5 units. Shoes are 2 units, so books are 5 − 2 = 3 units."
          },
          {
            "title": "Find the son's money",
            "text": "2 books cost 2 × $18 = $36. 3 units → $36, so 1 unit → $36 ÷ 3 = $12. 5 units → 5 × $12 = $60."
          },
          {
            "title": "Draw Mrs Brown's model",
            "text": "Draw her money as 7 units. The son got 4 units, so 4 units → $60."
          },
          {
            "title": "Find Mrs Brown's money",
            "text": "1 unit → $60 ÷ 4 = $15. 7 units → 7 × $15 = $105."
          },
          {
            "title": "Check",
            "text": "4/7 of $105 is $60. Shoes cost 2/5 of $60, which is $24. $60 − $24 = $36, which buys 2 books at $18."
          }
        ],
        "answerCheck": "Mrs Brown had $105 at 1st."
      },
      "zh-Hans": {
        "strategy": "先用买书的钱求出儿子得到的钱，再用它求布朗太太的钱。",
        "steps": [
          {
            "title": "画儿子的模型",
            "text": "把儿子的钱画成5份。鞋子是2份，所以书是5 − 2 = 3份。"
          },
          {
            "title": "求儿子的钱",
            "text": "2本书花了2 × $18 = $36。3份 → $36，所以1份 → $36 ÷ 3 = $12。5份 → 5 × $12 = $60。"
          },
          {
            "title": "画布朗太太的模型",
            "text": "把她的钱画成7份。儿子得到4份，所以4份 → $60。"
          },
          {
            "title": "求布朗太太的钱",
            "text": "1份 → $60 ÷ 4 = $15。7份 → 7 × $15 = $105。"
          },
          {
            "title": "检查",
            "text": "$105的4/7是$60。鞋子花了$60的2/5，就是$24。$60 − $24 = $36，正好买2本$18的书。"
          }
        ],
        "answerCheck": "布朗太太开始时有$105。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 49,
      "sourceMethod": "Printed two linked money models: the son's five-unit gift has two shoe units and three book units; a second seven-unit Mrs Brown bar marks the son's four-unit share. Canonical discrepancy: none.",
      "en": {
        "viewBox": "0 0 500 250",
        "svg": "<g><text x=\"12\" y=\"20\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"start\">Linked money bars</text><text x=\"12\" y=\"55\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#475569\" text-anchor=\"start\">son: 5 equal parts</text><rect x=\"160\" y=\"38\" width=\"43\" height=\"28\" rx=\"3\" fill=\"#fecaca\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"203\" y=\"38\" width=\"43\" height=\"28\" rx=\"3\" fill=\"#fecaca\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"246\" y=\"38\" width=\"43\" height=\"28\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"289\" y=\"38\" width=\"43\" height=\"28\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"332\" y=\"38\" width=\"43\" height=\"28\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><line x1=\"160\" y1=\"31\" x2=\"160\" y2=\"23\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"160\" y1=\"23\" x2=\"246\" y2=\"23\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"246\" y1=\"23\" x2=\"246\" y2=\"31\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"203.0\" y=\"18\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">shoes 2/5</text><line x1=\"246\" y1=\"31\" x2=\"246\" y2=\"23\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"246\" y1=\"23\" x2=\"375\" y2=\"23\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"375\" y1=\"23\" x2=\"375\" y2=\"31\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"310.5\" y=\"18\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">books 3/5</text><line x1=\"246\" y1=\"75\" x2=\"246\" y2=\"83\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"246\" y1=\"83\" x2=\"375\" y2=\"83\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"375\" y1=\"83\" x2=\"375\" y2=\"75\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"310.5\" y=\"99\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">2 × $18 = $36</text><line x1=\"268\" y1=\"90\" x2=\"268\" y2=\"120\" stroke=\"#7c3aed\" stroke-width=\"2\"/><polygon points=\"268,120 264,127 272,127\" fill=\"#7c3aed\"/><text x=\"268.0\" y=\"98.0\" font-family=\"Arial, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"#7c3aed\" text-anchor=\"middle\">son receives $60</text><text x=\"12\" y=\"145\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#475569\" text-anchor=\"start\">Mrs Brown: 7 equal parts</text><rect x=\"160\" y=\"128\" width=\"43\" height=\"28\" rx=\"3\" fill=\"#bfdbfe\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"203\" y=\"128\" width=\"43\" height=\"28\" rx=\"3\" fill=\"#bfdbfe\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"246\" y=\"128\" width=\"43\" height=\"28\" rx=\"3\" fill=\"#bfdbfe\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"289\" y=\"128\" width=\"43\" height=\"28\" rx=\"3\" fill=\"#bfdbfe\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"332\" y=\"128\" width=\"43\" height=\"28\" rx=\"3\" fill=\"#f1f5f9\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"375\" y=\"128\" width=\"43\" height=\"28\" rx=\"3\" fill=\"#f1f5f9\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"418\" y=\"128\" width=\"43\" height=\"28\" rx=\"3\" fill=\"#f1f5f9\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><line x1=\"160\" y1=\"121\" x2=\"160\" y2=\"113\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"160\" y1=\"113\" x2=\"332\" y2=\"113\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"332\" y1=\"113\" x2=\"332\" y2=\"121\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"246.0\" y=\"108\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">given to son: 4/7</text><text x=\"310\" y=\"182\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">1 part = $15</text><line x1=\"160\" y1=\"172\" x2=\"160\" y2=\"180\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"160\" y1=\"180\" x2=\"461\" y2=\"180\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"461\" y1=\"180\" x2=\"461\" y2=\"172\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"310.5\" y=\"196\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">all money = ?</text></g>",
        "alt": "Linked money bars show the son’s five parts split between shoes and books, then four of Mrs Brown’s seven parts given to him."
      },
      "zh-Hans": {
        "viewBox": "0 0 500 250",
        "svg": "<g><text x=\"12\" y=\"20\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"start\">相连的金额条</text><text x=\"12\" y=\"55\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#475569\" text-anchor=\"start\">儿子：5个相等单位</text><rect x=\"160\" y=\"38\" width=\"43\" height=\"28\" rx=\"3\" fill=\"#fecaca\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"203\" y=\"38\" width=\"43\" height=\"28\" rx=\"3\" fill=\"#fecaca\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"246\" y=\"38\" width=\"43\" height=\"28\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"289\" y=\"38\" width=\"43\" height=\"28\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"332\" y=\"38\" width=\"43\" height=\"28\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><line x1=\"160\" y1=\"31\" x2=\"160\" y2=\"23\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"160\" y1=\"23\" x2=\"246\" y2=\"23\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"246\" y1=\"23\" x2=\"246\" y2=\"31\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"203.0\" y=\"18\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">鞋子 2/5</text><line x1=\"246\" y1=\"31\" x2=\"246\" y2=\"23\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"246\" y1=\"23\" x2=\"375\" y2=\"23\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"375\" y1=\"23\" x2=\"375\" y2=\"31\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"310.5\" y=\"18\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">书本 3/5</text><line x1=\"246\" y1=\"75\" x2=\"246\" y2=\"83\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"246\" y1=\"83\" x2=\"375\" y2=\"83\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"375\" y1=\"83\" x2=\"375\" y2=\"75\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"310.5\" y=\"99\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">2 × $18 = $36</text><line x1=\"268\" y1=\"90\" x2=\"268\" y2=\"120\" stroke=\"#7c3aed\" stroke-width=\"2\"/><polygon points=\"268,120 264,127 272,127\" fill=\"#7c3aed\"/><text x=\"268.0\" y=\"98.0\" font-family=\"Arial, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"#7c3aed\" text-anchor=\"middle\">儿子得到 $60</text><text x=\"12\" y=\"145\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#475569\" text-anchor=\"start\">Brown 太太：7个相等单位</text><rect x=\"160\" y=\"128\" width=\"43\" height=\"28\" rx=\"3\" fill=\"#bfdbfe\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"203\" y=\"128\" width=\"43\" height=\"28\" rx=\"3\" fill=\"#bfdbfe\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"246\" y=\"128\" width=\"43\" height=\"28\" rx=\"3\" fill=\"#bfdbfe\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"289\" y=\"128\" width=\"43\" height=\"28\" rx=\"3\" fill=\"#bfdbfe\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"332\" y=\"128\" width=\"43\" height=\"28\" rx=\"3\" fill=\"#f1f5f9\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"375\" y=\"128\" width=\"43\" height=\"28\" rx=\"3\" fill=\"#f1f5f9\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"418\" y=\"128\" width=\"43\" height=\"28\" rx=\"3\" fill=\"#f1f5f9\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><line x1=\"160\" y1=\"121\" x2=\"160\" y2=\"113\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"160\" y1=\"113\" x2=\"332\" y2=\"113\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"332\" y1=\"113\" x2=\"332\" y2=\"121\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"246.0\" y=\"108\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">给儿子：4/7</text><text x=\"310\" y=\"182\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">1份 = $15</text><line x1=\"160\" y1=\"172\" x2=\"160\" y2=\"180\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"160\" y1=\"180\" x2=\"461\" y2=\"180\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"461\" y1=\"180\" x2=\"461\" y2=\"172\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"310.5\" y=\"196\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">所有钱 = ？</text></g>",
        "alt": "相连的金额条显示儿子的5份分给鞋子和书本，再显示 Brown 太太7份中的4份给儿子。"
      }
    }
  },
  {
    "id": 26,
    "topic": "Fractions",
    "question": "Ray sold 2/3 of the charity tickets that Cindy sold. Cindy sold 3/4 of the charity tickets that Gina sold. Each charity ticket cost $2. The children collected a total of $648. How many charity tickets did Gina sell?",
    "answer": "144 charity tickets",
    "model": "unit-bar",
    "hint": "1st convert $648 to a total number of tickets. Use a common unit bar: Gina, Cindy, and Ray can be represented by 4, 3, and 2 units.",
    "questionZh": "雷卖出的慈善票数是辛迪的 2/3。辛迪卖出的慈善票数是吉娜的 3/4。每张慈善票售价 $2。孩子们共筹得 $648。吉娜卖出了多少张慈善票？",
    "hintZh": "第 1 步，先将 $648 换算成慈善票总数。使用共同单位条：吉娜、辛迪和雷可分别表示为 4、3 和 2 个单位。",
    "solution": {
      "en": {
        "strategy": "Find the total tickets sold, split them into units, then find Gina's tickets.",
        "steps": [
          {
            "title": "Draw a model",
            "text": "Gina has 4 units. Cindy sold 3/4 of Gina's, so 3 units. Ray sold 2/3 of Cindy's, so 2 units."
          },
          {
            "title": "Find all the tickets",
            "text": "Each ticket cost $2, so divide the money by $2. $648 ÷ $2 = 324 tickets."
          },
          {
            "title": "Find 1 unit",
            "text": "4 + 3 + 2 = 9 units. 9 units → 324, so 1 unit → 324 ÷ 9 = 36."
          },
          {
            "title": "Find Gina's tickets",
            "text": "Gina sold 4 units. 4 × 36 = 144."
          },
          {
            "title": "Check",
            "text": "Cindy 3 × 36 = 108 and Ray 2 × 36 = 72. 144 + 108 + 72 = 324. 324 × $2 = $648, which is correct."
          }
        ],
        "answerCheck": "Gina sold 144 charity tickets."
      },
      "zh-Hans": {
        "strategy": "先求卖出的票的总数，分成份，再求吉娜的票数。",
        "steps": [
          {
            "title": "画模型",
            "text": "吉娜有4份。辛迪卖出吉娜的3/4，就是3份。雷卖出辛迪的2/3，就是2份。"
          },
          {
            "title": "求全部票数",
            "text": "每张票$2，所以用钱数除以$2。$648 ÷ $2 = 324张。"
          },
          {
            "title": "求1份",
            "text": "4 + 3 + 2 = 9份。9份 → 324，所以1份 → 324 ÷ 9 = 36。"
          },
          {
            "title": "求吉娜的票数",
            "text": "吉娜卖出4份。4 × 36 = 144。"
          },
          {
            "title": "检查",
            "text": "辛迪3 × 36 = 108张，雷2 × 36 = 72张。144 + 108 + 72 = 324。324 × $2 = $648，正确。"
          }
        ],
        "answerCheck": "吉娜卖出144张慈善票。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 50,
      "sourceMethod": "Printed aligned bars normalize Ray, Cindy, Gina to 2:3:4 units after converting the takings to ticket count. Canonical discrepancy: none.",
      "en": {
        "viewBox": "0 0 500 250",
        "svg": "<g><text x=\"12\" y=\"20\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"start\">Charity-ticket ratio</text><text x=\"12\" y=\"38\" font-family=\"Arial, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"#475569\" text-anchor=\"start\">$648 ÷ $2 = 324 tickets</text><text x=\"15\" y=\"85\" font-family=\"Arial, sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"start\">Ray</text><rect x=\"100\" y=\"65\" width=\"45\" height=\"26\" rx=\"3\" fill=\"#bfdbfe\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"145\" y=\"65\" width=\"45\" height=\"26\" rx=\"3\" fill=\"#bfdbfe\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><text x=\"15\" y=\"125\" font-family=\"Arial, sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"start\">Cindy</text><rect x=\"100\" y=\"105\" width=\"45\" height=\"26\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"145\" y=\"105\" width=\"45\" height=\"26\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"190\" y=\"105\" width=\"45\" height=\"26\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><text x=\"15\" y=\"165\" font-family=\"Arial, sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"start\">Gina</text><rect x=\"100\" y=\"145\" width=\"45\" height=\"26\" rx=\"3\" fill=\"#fde68a\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"145\" y=\"145\" width=\"45\" height=\"26\" rx=\"3\" fill=\"#fde68a\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"190\" y=\"145\" width=\"45\" height=\"26\" rx=\"3\" fill=\"#fde68a\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"235\" y=\"145\" width=\"45\" height=\"26\" rx=\"3\" fill=\"#fde68a\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><line x1=\"100\" y1=\"196\" x2=\"100\" y2=\"204\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"100\" y1=\"204\" x2=\"280\" y2=\"204\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"280\" y1=\"204\" x2=\"280\" y2=\"196\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"190.0\" y=\"220\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">9 parts = 324</text><text x=\"190\" y=\"226\" font-family=\"Arial, sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">1 part = 36</text><line x1=\"100\" y1=\"139\" x2=\"100\" y2=\"147\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"100\" y1=\"147\" x2=\"280\" y2=\"147\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"280\" y1=\"147\" x2=\"280\" y2=\"139\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"190.0\" y=\"163\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">?</text></g>",
        "alt": "Stacked ticket bars show Ray, Cindy and Gina in a two-to-three-to-four ratio, with nine parts equal to 324 tickets."
      },
      "zh-Hans": {
        "viewBox": "0 0 500 250",
        "svg": "<g><text x=\"12\" y=\"20\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"start\">慈善票的比率</text><text x=\"12\" y=\"38\" font-family=\"Arial, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"#475569\" text-anchor=\"start\">$648 ÷ $2 = 324 张票</text><text x=\"15\" y=\"85\" font-family=\"Arial, sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"start\">Ray</text><rect x=\"100\" y=\"65\" width=\"45\" height=\"26\" rx=\"3\" fill=\"#bfdbfe\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"145\" y=\"65\" width=\"45\" height=\"26\" rx=\"3\" fill=\"#bfdbfe\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><text x=\"15\" y=\"125\" font-family=\"Arial, sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"start\">Cindy</text><rect x=\"100\" y=\"105\" width=\"45\" height=\"26\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"145\" y=\"105\" width=\"45\" height=\"26\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"190\" y=\"105\" width=\"45\" height=\"26\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><text x=\"15\" y=\"165\" font-family=\"Arial, sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"start\">Gina</text><rect x=\"100\" y=\"145\" width=\"45\" height=\"26\" rx=\"3\" fill=\"#fde68a\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"145\" y=\"145\" width=\"45\" height=\"26\" rx=\"3\" fill=\"#fde68a\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"190\" y=\"145\" width=\"45\" height=\"26\" rx=\"3\" fill=\"#fde68a\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"235\" y=\"145\" width=\"45\" height=\"26\" rx=\"3\" fill=\"#fde68a\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><line x1=\"100\" y1=\"196\" x2=\"100\" y2=\"204\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"100\" y1=\"204\" x2=\"280\" y2=\"204\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"280\" y1=\"204\" x2=\"280\" y2=\"196\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"190.0\" y=\"220\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">9份 = 324</text><text x=\"190\" y=\"226\" font-family=\"Arial, sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">1份 = 36</text><line x1=\"100\" y1=\"139\" x2=\"100\" y2=\"147\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"100\" y1=\"147\" x2=\"280\" y2=\"147\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"280\" y1=\"147\" x2=\"280\" y2=\"139\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"190.0\" y=\"163\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">？</text></g>",
        "alt": "叠放的票数条显示 Ray、Cindy 和 Gina 的比为2比3比4，9份共324张票。"
      }
    }
  },
  {
    "id": 27,
    "topic": "Fractions",
    "question": "There were 3/4 as many sweets in box A as in box B. 1/2 of the sweets in box A and 3/8 of the sweets in box B were removed. There were then 152 sweets left in both boxes altogether. How many sweets were there in each box at 1st?",
    "answer": "Box A: 114 sweets; Box B: 152 sweets",
    "model": "fraction-of-remainder",
    "hint": "Change 3/4 to 6/8 and model Box A and Box B in eighths. Then keep 1/2 of A and 5/8 of B to represent the 152 remaining sweets.",
    "questionZh": "盒子 A 中糖果的数量是盒子 B 中的 3/4。盒子 A 中的 1/2 糖果和盒子 B 中的 3/8 糖果被拿走。之后，2 个盒子中总共剩下 152 颗糖果。起初 2 盒中各有多少颗糖果？",
    "hintZh": "将 3/4 改写为 6/8，并以 1/8 为单位表示盒子 A 和 B。然后保留 A 的 1/2 和 B 的 5/8，以表示剩下的 152 颗糖果。",
    "solution": {
      "en": {
        "strategy": "Show both boxes in eighths, find the units left, find 1 unit, then find each box at 1st.",
        "steps": [
          {
            "title": "Use the same units",
            "text": "Change 3/4 to 6/8. So box A has 6 units and box B has 8 units."
          },
          {
            "title": "Find box A's units left",
            "text": "1/2 of box A was removed. 1/2 of 6 units is 3 units, so 3 units are left."
          },
          {
            "title": "Find box B's units left",
            "text": "3/8 of box B was removed. 8 − 3 = 5 units are left."
          },
          {
            "title": "Find 1 unit",
            "text": "3 + 5 = 8 units are left. 8 units → 152, so 1 unit → 152 ÷ 8 = 19."
          },
          {
            "title": "Find each box at 1st",
            "text": "Box A had 6 units. 6 × 19 = 114. Box B had 8 units. 8 × 19 = 152."
          },
          {
            "title": "Check",
            "text": "114 is 3/4 of 152. Box A keeps 57 and box B keeps 152 − 57 = 95. 57 + 95 = 152, which is correct."
          }
        ],
        "answerCheck": "Box A: 114 sweets; Box B: 152 sweets."
      },
      "zh-Hans": {
        "strategy": "把2个盒子都化成8份制，求出剩下的份数，求出1份，再求每盒起初的糖果。",
        "steps": [
          {
            "title": "化成同样的份",
            "text": "把3/4化成6/8。所以盒子A有6份，盒子B有8份。"
          },
          {
            "title": "求盒子A剩下的份数",
            "text": "盒子A被拿走1/2。6份的1/2是3份，所以剩下3份。"
          },
          {
            "title": "求盒子B剩下的份数",
            "text": "盒子B被拿走3/8。剩下8 − 3 = 5份。"
          },
          {
            "title": "求1份",
            "text": "一共剩下3 + 5 = 8份。8份 → 152，所以1份 → 152 ÷ 8 = 19。"
          },
          {
            "title": "求每盒起初的糖果",
            "text": "盒子A有6份。6 × 19 = 114。盒子B有8份。8 × 19 = 152。"
          },
          {
            "title": "检查",
            "text": "114是152的3/4。盒子A剩57颗，盒子B剩152 − 57 = 95颗。57 + 95 = 152，正确。"
          }
        ],
        "answerCheck": "盒A有114颗糖；盒B有152颗糖。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 50,
      "sourceMethod": "Printed before/after bars rewrite 3/4 as 6/8, so initial A and B are six and eight units; the remaining segments are three and five units. Canonical discrepancy: none.",
      "en": {
        "viewBox": "0 0 500 250",
        "svg": "<g><text x=\"12\" y=\"20\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"start\">Before and after: sweets</text><text x=\"115\" y=\"46\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#475569\" text-anchor=\"middle\">Before: 3/4 = 6/8</text><text x=\"385\" y=\"46\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#475569\" text-anchor=\"middle\">After: sweets left</text><text x=\"12\" y=\"82\" font-family=\"Arial, sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"start\">Box A</text><rect x=\"72\" y=\"63\" width=\"31\" height=\"25\" rx=\"3\" fill=\"#bfdbfe\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"103\" y=\"63\" width=\"31\" height=\"25\" rx=\"3\" fill=\"#bfdbfe\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"134\" y=\"63\" width=\"31\" height=\"25\" rx=\"3\" fill=\"#bfdbfe\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"165\" y=\"63\" width=\"31\" height=\"25\" rx=\"3\" fill=\"#bfdbfe\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"196\" y=\"63\" width=\"31\" height=\"25\" rx=\"3\" fill=\"#bfdbfe\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"227\" y=\"63\" width=\"31\" height=\"25\" rx=\"3\" fill=\"#bfdbfe\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"320\" y=\"63\" width=\"31\" height=\"25\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"351\" y=\"63\" width=\"31\" height=\"25\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"382\" y=\"63\" width=\"31\" height=\"25\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><text x=\"367\" y=\"103\" font-family=\"Arial, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#b91c1c\" text-anchor=\"middle\">removed 1/2</text><text x=\"12\" y=\"127\" font-family=\"Arial, sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"start\">Box B</text><rect x=\"72\" y=\"108\" width=\"31\" height=\"25\" rx=\"3\" fill=\"#fde68a\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"103\" y=\"108\" width=\"31\" height=\"25\" rx=\"3\" fill=\"#fde68a\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"134\" y=\"108\" width=\"31\" height=\"25\" rx=\"3\" fill=\"#fde68a\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"165\" y=\"108\" width=\"31\" height=\"25\" rx=\"3\" fill=\"#fde68a\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"196\" y=\"108\" width=\"31\" height=\"25\" rx=\"3\" fill=\"#fde68a\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"227\" y=\"108\" width=\"31\" height=\"25\" rx=\"3\" fill=\"#fde68a\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"258\" y=\"108\" width=\"31\" height=\"25\" rx=\"3\" fill=\"#fde68a\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"289\" y=\"108\" width=\"31\" height=\"25\" rx=\"3\" fill=\"#fde68a\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"320\" y=\"108\" width=\"31\" height=\"25\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"351\" y=\"108\" width=\"31\" height=\"25\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"382\" y=\"108\" width=\"31\" height=\"25\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"413\" y=\"108\" width=\"31\" height=\"25\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"444\" y=\"108\" width=\"31\" height=\"25\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><text x=\"414\" y=\"148\" font-family=\"Arial, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#b91c1c\" text-anchor=\"middle\">removed 3/8</text><line x1=\"320\" y1=\"153\" x2=\"320\" y2=\"161\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"320\" y1=\"161\" x2=\"475\" y2=\"161\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"475\" y1=\"161\" x2=\"475\" y2=\"153\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"397.5\" y=\"177\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">8 remaining parts = 152</text><text x=\"397\" y=\"190\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">1 part = 19</text><text x=\"162\" y=\"190\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">original = ?</text></g>",
        "alt": "Before-and-after bars show Box A as six parts and Box B as eight parts, then the three and five parts remaining."
      },
      "zh-Hans": {
        "viewBox": "0 0 500 250",
        "svg": "<g><text x=\"12\" y=\"20\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"start\">糖果：原来和之后</text><text x=\"115\" y=\"46\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#475569\" text-anchor=\"middle\">原来：3/4 = 6/8</text><text x=\"385\" y=\"46\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#475569\" text-anchor=\"middle\">之后：剩下的糖果</text><text x=\"12\" y=\"82\" font-family=\"Arial, sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"start\">盒 A</text><rect x=\"72\" y=\"63\" width=\"31\" height=\"25\" rx=\"3\" fill=\"#bfdbfe\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"103\" y=\"63\" width=\"31\" height=\"25\" rx=\"3\" fill=\"#bfdbfe\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"134\" y=\"63\" width=\"31\" height=\"25\" rx=\"3\" fill=\"#bfdbfe\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"165\" y=\"63\" width=\"31\" height=\"25\" rx=\"3\" fill=\"#bfdbfe\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"196\" y=\"63\" width=\"31\" height=\"25\" rx=\"3\" fill=\"#bfdbfe\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"227\" y=\"63\" width=\"31\" height=\"25\" rx=\"3\" fill=\"#bfdbfe\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"320\" y=\"63\" width=\"31\" height=\"25\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"351\" y=\"63\" width=\"31\" height=\"25\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"382\" y=\"63\" width=\"31\" height=\"25\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><text x=\"367\" y=\"103\" font-family=\"Arial, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#b91c1c\" text-anchor=\"middle\">拿走 1/2</text><text x=\"12\" y=\"127\" font-family=\"Arial, sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"start\">盒 B</text><rect x=\"72\" y=\"108\" width=\"31\" height=\"25\" rx=\"3\" fill=\"#fde68a\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"103\" y=\"108\" width=\"31\" height=\"25\" rx=\"3\" fill=\"#fde68a\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"134\" y=\"108\" width=\"31\" height=\"25\" rx=\"3\" fill=\"#fde68a\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"165\" y=\"108\" width=\"31\" height=\"25\" rx=\"3\" fill=\"#fde68a\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"196\" y=\"108\" width=\"31\" height=\"25\" rx=\"3\" fill=\"#fde68a\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"227\" y=\"108\" width=\"31\" height=\"25\" rx=\"3\" fill=\"#fde68a\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"258\" y=\"108\" width=\"31\" height=\"25\" rx=\"3\" fill=\"#fde68a\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"289\" y=\"108\" width=\"31\" height=\"25\" rx=\"3\" fill=\"#fde68a\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"320\" y=\"108\" width=\"31\" height=\"25\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"351\" y=\"108\" width=\"31\" height=\"25\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"382\" y=\"108\" width=\"31\" height=\"25\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"413\" y=\"108\" width=\"31\" height=\"25\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"444\" y=\"108\" width=\"31\" height=\"25\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><text x=\"414\" y=\"148\" font-family=\"Arial, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#b91c1c\" text-anchor=\"middle\">拿走 3/8</text><line x1=\"320\" y1=\"153\" x2=\"320\" y2=\"161\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"320\" y1=\"161\" x2=\"475\" y2=\"161\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"475\" y1=\"161\" x2=\"475\" y2=\"153\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"397.5\" y=\"177\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">剩下8份 = 152</text><text x=\"397\" y=\"190\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">1份 = 19</text><text x=\"162\" y=\"190\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">原有 = ？</text></g>",
        "alt": "原来和之后的单位条显示盒A为6份、盒B为8份，之后分别剩3份和5份。"
      }
    }
  },
  {
    "id": 28,
    "topic": "Fractions",
    "question": "After their shopping trip, Mike spent 3/5 of his money, Evon spent 1/2 of hers and Sue spent $50. They then had the same amount of money left. If the total amount of money left was $54, what was the total amount of money Mike and Sue had at 1st?",
    "answer": "$113",
    "model": "money-units",
    "hint": "The 3 equal amounts left total $54. Express Mike's original money as 5 units and Sue's as her equal leftover plus the $50 she spent.",
    "questionZh": "购物后，迈克花掉自己钱的 3/5，伊冯花掉她的钱的 1/2，而苏花了 $50。之后，他们剩下的钱同样多。如果剩余钱的总额是 $54，迈克和苏起初共有多少钱？",
    "hintZh": "剩下的 3 份相等金额总计为 $54。将迈克起初的钱表示为 5 个单位；苏起初的钱等于她那份相等的余额加上她花掉的 $50。",
    "solution": {
      "en": {
        "strategy": "Give each person 2 equal units left, find 1 unit, then find what Mike and Sue had.",
        "steps": [
          {
            "title": "Draw a model",
            "text": "They each have the same amount left, so give each 2 units. Mike spent 3/5, so 2 units are 2/5. Mike had 5 units."
          },
          {
            "title": "Draw Sue and Evon",
            "text": "Sue had 2 units and $50 more. Evon spent 1/2, so she had 4 units."
          },
          {
            "title": "Find 1 unit",
            "text": "The money left is 3 × 2 = 6 units. 6 units → $54, so 1 unit → $54 ÷ 6 = $9."
          },
          {
            "title": "Find Mike and Sue's money",
            "text": "Mike had 5 units and Sue had 2 units plus $50. 7 × $9 = $63. $63 + $50 = $113."
          },
          {
            "title": "Check",
            "text": "Mike had $45 and spent 3/5, which is $27. $45 − $27 = $18 left. Sue had $68, so $68 − $50 = $18 left."
          }
        ],
        "answerCheck": "Mike and Sue had $113 altogether at 1st."
      },
      "zh-Hans": {
        "strategy": "让每人剩下2份，求出1份，再求迈克和苏起初的钱。",
        "steps": [
          {
            "title": "画模型",
            "text": "他们剩下的钱一样多，所以每人剩2份。迈克花了3/5，所以2份是2/5。迈克原有5份。"
          },
          {
            "title": "画苏和伊冯",
            "text": "苏原有2份再多$50。伊冯花了1/2，所以她原有4份。"
          },
          {
            "title": "求1份",
            "text": "剩下的钱共3 × 2 = 6份。6份 → $54，所以1份 → $54 ÷ 6 = $9。"
          },
          {
            "title": "求迈克和苏的钱",
            "text": "迈克有5份，苏有2份再加$50。7 × $9 = $63。$63 + $50 = $113。"
          },
          {
            "title": "检查",
            "text": "迈克原有$45，花了3/5，就是$27。$45 − $27 = $18。苏原有$68，$68 − $50 = $18。"
          }
        ],
        "answerCheck": "迈克和苏开始时合共有$113。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 50,
      "sourceMethod": "Printed before/after money bars make the three equal post-shopping balances two units each; Mike's original bar is five units and Sue's adds a labelled $50 spent segment. Canonical discrepancy: none.",
      "en": {
        "viewBox": "0 0 500 250",
        "svg": "<g><text x=\"12\" y=\"20\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"start\">Shopping: equal amounts left</text><text x=\"135\" y=\"46\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#475569\" text-anchor=\"middle\">before shopping</text><text x=\"400\" y=\"46\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#475569\" text-anchor=\"middle\">after shopping</text><text x=\"12\" y=\"80\" font-family=\"Arial, sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"start\">Mike</text><rect x=\"72\" y=\"62\" width=\"31\" height=\"24\" rx=\"3\" fill=\"#fecaca\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"103\" y=\"62\" width=\"31\" height=\"24\" rx=\"3\" fill=\"#fecaca\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"134\" y=\"62\" width=\"31\" height=\"24\" rx=\"3\" fill=\"#fecaca\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"165\" y=\"62\" width=\"31\" height=\"24\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"196\" y=\"62\" width=\"31\" height=\"24\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><text x=\"150\" y=\"102\" font-family=\"Arial, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#b91c1c\" text-anchor=\"middle\">spent 3 parts</text><rect x=\"390\" y=\"62\" width=\"31\" height=\"24\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"421\" y=\"62\" width=\"31\" height=\"24\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><text x=\"12\" y=\"118\" font-family=\"Arial, sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"start\">Evon</text><rect x=\"72\" y=\"100\" width=\"31\" height=\"24\" rx=\"3\" fill=\"#fecaca\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"103\" y=\"100\" width=\"31\" height=\"24\" rx=\"3\" fill=\"#fecaca\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"134\" y=\"100\" width=\"31\" height=\"24\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"165\" y=\"100\" width=\"31\" height=\"24\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><text x=\"134\" y=\"140\" font-family=\"Arial, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#b91c1c\" text-anchor=\"middle\">spent 2 parts</text><rect x=\"390\" y=\"100\" width=\"31\" height=\"24\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"421\" y=\"100\" width=\"31\" height=\"24\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><text x=\"12\" y=\"156\" font-family=\"Arial, sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"start\">Sue</text><rect x=\"72\" y=\"138\" width=\"62\" height=\"24\" rx=\"3\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"1.5\" /><text x=\"103\" y=\"155\" font-family=\"Arial, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#92400e\" text-anchor=\"middle\">spent $50</text><rect x=\"390\" y=\"138\" width=\"31\" height=\"24\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"421\" y=\"138\" width=\"31\" height=\"24\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><line x1=\"390\" y1=\"177\" x2=\"390\" y2=\"185\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"390\" y1=\"185\" x2=\"452\" y2=\"185\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"452\" y1=\"185\" x2=\"452\" y2=\"177\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"421.0\" y=\"201\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">$54 = 6 parts</text><text x=\"421\" y=\"207\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">1 part = $9</text><text x=\"262\" y=\"205\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#5b21b6\" text-anchor=\"middle\">each left: 2 parts</text><text x=\"262\" y=\"224\" font-family=\"Arial, sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"#5b21b6\" text-anchor=\"middle\">Mike + Sue = ?</text></g>",
        "alt": "Shopping bars show Mike, Evon and Sue ending with equal two-part balances totaling 54, with Sue’s $50 spending segment."
      },
      "zh-Hans": {
        "viewBox": "0 0 500 250",
        "svg": "<g><text x=\"12\" y=\"20\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"start\">购物：剩余金额相等</text><text x=\"135\" y=\"46\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#475569\" text-anchor=\"middle\">购物前</text><text x=\"400\" y=\"46\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#475569\" text-anchor=\"middle\">购物后</text><text x=\"12\" y=\"80\" font-family=\"Arial, sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"start\">Mike</text><rect x=\"72\" y=\"62\" width=\"31\" height=\"24\" rx=\"3\" fill=\"#fecaca\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"103\" y=\"62\" width=\"31\" height=\"24\" rx=\"3\" fill=\"#fecaca\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"134\" y=\"62\" width=\"31\" height=\"24\" rx=\"3\" fill=\"#fecaca\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"165\" y=\"62\" width=\"31\" height=\"24\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"196\" y=\"62\" width=\"31\" height=\"24\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><text x=\"150\" y=\"102\" font-family=\"Arial, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#b91c1c\" text-anchor=\"middle\">花了3份</text><rect x=\"390\" y=\"62\" width=\"31\" height=\"24\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"421\" y=\"62\" width=\"31\" height=\"24\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><text x=\"12\" y=\"118\" font-family=\"Arial, sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"start\">Evon</text><rect x=\"72\" y=\"100\" width=\"31\" height=\"24\" rx=\"3\" fill=\"#fecaca\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"103\" y=\"100\" width=\"31\" height=\"24\" rx=\"3\" fill=\"#fecaca\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"134\" y=\"100\" width=\"31\" height=\"24\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"165\" y=\"100\" width=\"31\" height=\"24\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><text x=\"134\" y=\"140\" font-family=\"Arial, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#b91c1c\" text-anchor=\"middle\">花了2份</text><rect x=\"390\" y=\"100\" width=\"31\" height=\"24\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"421\" y=\"100\" width=\"31\" height=\"24\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><text x=\"12\" y=\"156\" font-family=\"Arial, sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"start\">Sue</text><rect x=\"72\" y=\"138\" width=\"62\" height=\"24\" rx=\"3\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"1.5\" /><text x=\"103\" y=\"155\" font-family=\"Arial, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#92400e\" text-anchor=\"middle\">花了 $50</text><rect x=\"390\" y=\"138\" width=\"31\" height=\"24\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"421\" y=\"138\" width=\"31\" height=\"24\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><line x1=\"390\" y1=\"177\" x2=\"390\" y2=\"185\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"390\" y1=\"185\" x2=\"452\" y2=\"185\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"452\" y1=\"185\" x2=\"452\" y2=\"177\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"421.0\" y=\"201\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">$54 = 6份</text><text x=\"421\" y=\"207\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">1份 = $9</text><text x=\"262\" y=\"205\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#5b21b6\" text-anchor=\"middle\">每人剩下：2份</text><text x=\"262\" y=\"224\" font-family=\"Arial, sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"#5b21b6\" text-anchor=\"middle\">Mike + Sue = ？</text></g>",
        "alt": "购物条显示 Mike、Evon 和 Sue 最后各剩相等的2份，总共54；Sue 另有一段$50的支出。"
      }
    }
  },
  {
    "id": 29,
    "topic": "Fractions",
    "question": "A baker sold 2 times as many buns on Sunday than on Saturday. On Monday, he sold 1/4 of the buns he sold on Sunday. If he sold a total of 1260 buns during the 3 days, how many buns did he sell on Sunday?",
    "answer": "720 buns",
    "model": "unit-bar",
    "hint": "Draw Saturday as 2 units, Sunday as 4 units and Monday as 1 unit, so every day is a whole number of units. All 7 units together are 1260.",
    "questionZh": "某面包师星期日卖出的面包数量是星期六的 2 倍。星期一，他卖出的面包数量是星期日的 1/4。如果他在这 3 天共卖出 1260 个面包，星期日卖出了多少个？",
    "hintZh": "把星期六表示为2份，星期日为4份，星期一为1份，这样每天都是完整的份数。7份合起来是1260。",
    "solution": {
      "en": {
        "strategy": "Show the buns for each day in units, find 1 unit, then find Sunday's buns.",
        "steps": [
          {
            "title": "Draw a model",
            "text": "Give Monday 1 unit. Monday is 1/4 of Sunday, so Sunday is 4 units."
          },
          {
            "title": "Find Saturday's units",
            "text": "Sunday is 2 times Saturday. So Saturday is 4 ÷ 2 = 2 units."
          },
          {
            "title": "Find 1 unit",
            "text": "2 + 4 + 1 = 7 units. 7 units → 1260, so 1 unit → 1260 ÷ 7 = 180."
          },
          {
            "title": "Find Sunday's buns",
            "text": "Sunday is 4 units. 4 × 180 = 720."
          },
          {
            "title": "Check",
            "text": "Saturday 360, Sunday 720, Monday 180. 360 + 720 + 180 = 1260. 720 = 2 × 360, which is correct."
          }
        ],
        "answerCheck": "He sold 720 buns on Sunday."
      },
      "zh-Hans": {
        "strategy": "用份数表示每天卖出的面包，求出1份，再求星期日的面包。",
        "steps": [
          {
            "title": "画模型",
            "text": "星期一画1份。星期一是星期日的1/4，所以星期日是4份。"
          },
          {
            "title": "求星期六的份数",
            "text": "星期日是星期六的2倍。所以星期六是4 ÷ 2 = 2份。"
          },
          {
            "title": "求1份",
            "text": "2 + 4 + 1 = 7份。7份 → 1260，所以1份 → 1260 ÷ 7 = 180。"
          },
          {
            "title": "求星期日的面包",
            "text": "星期日是4份。4 × 180 = 720。"
          },
          {
            "title": "检查",
            "text": "星期六360个，星期日720个，星期一180个。360 + 720 + 180 = 1260。720 = 2 × 360，正确。"
          }
        ],
        "answerCheck": "星期日卖出720个面包。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 50,
      "sourceMethod": "Printed day bars avoid halves by choosing Saturday:Sunday:Monday = 2:4:1. Canonical discrepancy: none.",
      "en": {
        "viewBox": "0 0 500 250",
        "svg": "<g><text x=\"12\" y=\"20\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"start\">Buns sold over three days</text><text x=\"15\" y=\"82\" font-family=\"Arial, sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"start\">Saturday</text><rect x=\"110\" y=\"63\" width=\"42\" height=\"25\" rx=\"3\" fill=\"#bfdbfe\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"152\" y=\"63\" width=\"42\" height=\"25\" rx=\"3\" fill=\"#bfdbfe\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><text x=\"15\" y=\"122\" font-family=\"Arial, sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"start\">Sunday</text><rect x=\"110\" y=\"103\" width=\"42\" height=\"25\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"152\" y=\"103\" width=\"42\" height=\"25\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"194\" y=\"103\" width=\"42\" height=\"25\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"236\" y=\"103\" width=\"42\" height=\"25\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><text x=\"15\" y=\"162\" font-family=\"Arial, sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"start\">Monday</text><rect x=\"110\" y=\"143\" width=\"42\" height=\"25\" rx=\"3\" fill=\"#fde68a\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><line x1=\"110\" y1=\"195\" x2=\"110\" y2=\"203\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"110\" y1=\"203\" x2=\"278\" y2=\"203\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"278\" y1=\"203\" x2=\"278\" y2=\"195\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"194.0\" y=\"219\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">7 parts = 1260</text><text x=\"194\" y=\"226\" font-family=\"Arial, sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">1 part = 180</text><line x1=\"110\" y1=\"137\" x2=\"110\" y2=\"145\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"110\" y1=\"145\" x2=\"278\" y2=\"145\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"278\" y1=\"145\" x2=\"278\" y2=\"137\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"194.0\" y=\"161\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">?</text></g>",
        "alt": "Three day bars show Saturday, Sunday and Monday as two, four and one equal parts, totaling seven parts."
      },
      "zh-Hans": {
        "viewBox": "0 0 500 250",
        "svg": "<g><text x=\"12\" y=\"20\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"start\">三天卖出的面包</text><text x=\"15\" y=\"82\" font-family=\"Arial, sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"start\">星期六</text><rect x=\"110\" y=\"63\" width=\"42\" height=\"25\" rx=\"3\" fill=\"#bfdbfe\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"152\" y=\"63\" width=\"42\" height=\"25\" rx=\"3\" fill=\"#bfdbfe\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><text x=\"15\" y=\"122\" font-family=\"Arial, sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"start\">星期日</text><rect x=\"110\" y=\"103\" width=\"42\" height=\"25\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"152\" y=\"103\" width=\"42\" height=\"25\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"194\" y=\"103\" width=\"42\" height=\"25\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"236\" y=\"103\" width=\"42\" height=\"25\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><text x=\"15\" y=\"162\" font-family=\"Arial, sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"start\">星期一</text><rect x=\"110\" y=\"143\" width=\"42\" height=\"25\" rx=\"3\" fill=\"#fde68a\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><line x1=\"110\" y1=\"195\" x2=\"110\" y2=\"203\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"110\" y1=\"203\" x2=\"278\" y2=\"203\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"278\" y1=\"203\" x2=\"278\" y2=\"195\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"194.0\" y=\"219\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">7份 = 1260</text><text x=\"194\" y=\"226\" font-family=\"Arial, sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">1份 = 180</text><line x1=\"110\" y1=\"137\" x2=\"110\" y2=\"145\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"110\" y1=\"145\" x2=\"278\" y2=\"145\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"278\" y1=\"145\" x2=\"278\" y2=\"137\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"194.0\" y=\"161\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">？</text></g>",
        "alt": "三天销量条显示星期六、星期日和星期一分别为2份、4份和1份，共7份。"
      }
    }
  },
  {
    "id": 30,
    "topic": "Fractions",
    "question": "Joan and Alan had some money. 2/3 of Joan's money was 1/2 of what Alan had. If Alan spent all his money on a book that cost $45 and a wallet that cost $98, how much did Joan and Alan have altogether?",
    "answer": "$250.25",
    "model": "money-units",
    "hint": "Find Alan's money from the book and wallet. If 2/3 of Joan equals 1/2 of Alan, make both amounts use the same 6-part bar.",
    "questionZh": "琼和艾伦有些钱。琼钱的 2/3 等于艾伦所有钱的 1/2。如果艾伦将所有钱都用来买 1 本售价 $45 的书和 1 个售价 $98 的钱包，琼和艾伦总共有多少钱？",
    "hintZh": "根据书和钱包的价格求出艾伦的钱。若琼的 2/3 等于艾伦的 1/2，就让这 2 个数量都用相同的 6 等分单位条表示。",
    "solution": {
      "en": {
        "strategy": "Show both amounts in units, find 1 unit from Alan's money, then find the total.",
        "steps": [
          {
            "title": "Draw a model",
            "text": "2/3 of Joan's money equals 1/2 of Alan's. Call this amount 2 units."
          },
          {
            "title": "Find each person's units",
            "text": "2 units are 2/3 of Joan's, so Joan has 3 units. 2 units are 1/2 of Alan's, so Alan has 4 units."
          },
          {
            "title": "Find Alan's money",
            "text": "Alan spent all his money on the book and the wallet. $45 + $98 = $143."
          },
          {
            "title": "Find 1 unit",
            "text": "4 units → $143, so 1 unit → $143 ÷ 4 = $35.75."
          },
          {
            "title": "Find the total",
            "text": "3 + 4 = 7 units. 7 × $35.75 = $250.25."
          },
          {
            "title": "Check",
            "text": "Joan has 3 × $35.75 = $107.25. 2/3 of $107.25 is $71.50. 1/2 of $143 is also $71.50."
          }
        ],
        "answerCheck": "Joan and Alan had $250.25 altogether."
      },
      "zh-Hans": {
        "strategy": "用份数表示2人的钱，用艾伦的钱求出1份，再求总数。",
        "steps": [
          {
            "title": "画模型",
            "text": "琼钱的2/3等于艾伦钱的1/2。把这部分钱看作2份。"
          },
          {
            "title": "求每人的份数",
            "text": "2份是琼的钱的2/3，所以琼有3份。2份是艾伦的钱的1/2，所以艾伦有4份。"
          },
          {
            "title": "求艾伦的钱",
            "text": "艾伦把所有钱都用来买书和钱包。$45 + $98 = $143。"
          },
          {
            "title": "求1份",
            "text": "4份 → $143，所以1份 → $143 ÷ 4 = $35.75。"
          },
          {
            "title": "求总数",
            "text": "3 + 4 = 7份。7 × $35.75 = $250.25。"
          },
          {
            "title": "检查",
            "text": "琼有3 × $35.75 = $107.25。$107.25的2/3是$71.50。$143的1/2也是$71.50。"
          }
        ],
        "answerCheck": "琼和艾伦合共有$250.25。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 51,
      "sourceMethod": "Printed aligned money bars set Joan to three units and Alan to four, making Joan's shaded two units equal Alan's shaded two units; Alan's full four units come from his two purchases. Canonical discrepancy: none.",
      "en": {
        "viewBox": "0 0 500 250",
        "svg": "<g><text x=\"12\" y=\"20\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"start\">Equal shaded amounts</text><text x=\"15\" y=\"78\" font-family=\"Arial, sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"start\">Joan: 2/3</text><rect x=\"135\" y=\"58\" width=\"58\" height=\"30\" rx=\"3\" fill=\"#c4b5fd\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"193\" y=\"58\" width=\"58\" height=\"30\" rx=\"3\" fill=\"#c4b5fd\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"251\" y=\"58\" width=\"58\" height=\"30\" rx=\"3\" fill=\"#f1f5f9\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><text x=\"15\" y=\"132\" font-family=\"Arial, sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"start\">Alan: 1/2</text><rect x=\"135\" y=\"112\" width=\"58\" height=\"30\" rx=\"3\" fill=\"#c4b5fd\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"193\" y=\"112\" width=\"58\" height=\"30\" rx=\"3\" fill=\"#c4b5fd\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"251\" y=\"112\" width=\"58\" height=\"30\" rx=\"3\" fill=\"#f1f5f9\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"309\" y=\"112\" width=\"58\" height=\"30\" rx=\"3\" fill=\"#f1f5f9\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><line x1=\"135\" y1=\"99\" x2=\"251\" y2=\"99\" stroke=\"#7c3aed\" stroke-width=\"2\"/><line x1=\"135\" y1=\"153\" x2=\"251\" y2=\"153\" stroke=\"#7c3aed\" stroke-width=\"2\"/><text x=\"268\" y=\"129\" font-family=\"Arial, sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"#5b21b6\" text-anchor=\"start\">equal</text><line x1=\"135\" y1=\"107\" x2=\"135\" y2=\"115\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"135\" y1=\"115\" x2=\"367\" y2=\"115\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"367\" y1=\"115\" x2=\"367\" y2=\"107\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"251.0\" y=\"131\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">book $45 + wallet $98 = $143</text><text x=\"251\" y=\"193\" font-family=\"Arial, sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">1 part = $35.75</text><line x1=\"135\" y1=\"207\" x2=\"135\" y2=\"215\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"135\" y1=\"215\" x2=\"367\" y2=\"215\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"367\" y1=\"215\" x2=\"367\" y2=\"207\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"251.0\" y=\"231\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">7 parts = ?</text></g>",
        "alt": "Three-part Joan and four-part Alan bars highlight equal two-part portions and Alan’s purchases."
      },
      "zh-Hans": {
        "viewBox": "0 0 500 250",
        "svg": "<g><text x=\"12\" y=\"20\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"start\">着色部分相等</text><text x=\"15\" y=\"78\" font-family=\"Arial, sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"start\">Joan：2/3</text><rect x=\"135\" y=\"58\" width=\"58\" height=\"30\" rx=\"3\" fill=\"#c4b5fd\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"193\" y=\"58\" width=\"58\" height=\"30\" rx=\"3\" fill=\"#c4b5fd\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"251\" y=\"58\" width=\"58\" height=\"30\" rx=\"3\" fill=\"#f1f5f9\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><text x=\"15\" y=\"132\" font-family=\"Arial, sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"start\">Alan：1/2</text><rect x=\"135\" y=\"112\" width=\"58\" height=\"30\" rx=\"3\" fill=\"#c4b5fd\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"193\" y=\"112\" width=\"58\" height=\"30\" rx=\"3\" fill=\"#c4b5fd\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"251\" y=\"112\" width=\"58\" height=\"30\" rx=\"3\" fill=\"#f1f5f9\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"309\" y=\"112\" width=\"58\" height=\"30\" rx=\"3\" fill=\"#f1f5f9\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><line x1=\"135\" y1=\"99\" x2=\"251\" y2=\"99\" stroke=\"#7c3aed\" stroke-width=\"2\"/><line x1=\"135\" y1=\"153\" x2=\"251\" y2=\"153\" stroke=\"#7c3aed\" stroke-width=\"2\"/><text x=\"268\" y=\"129\" font-family=\"Arial, sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"#5b21b6\" text-anchor=\"start\">相等</text><line x1=\"135\" y1=\"107\" x2=\"135\" y2=\"115\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"135\" y1=\"115\" x2=\"367\" y2=\"115\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"367\" y1=\"115\" x2=\"367\" y2=\"107\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"251.0\" y=\"131\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">书 $45 + 钱包 $98 = $143</text><text x=\"251\" y=\"193\" font-family=\"Arial, sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">1份 = $35.75</text><line x1=\"135\" y1=\"207\" x2=\"135\" y2=\"215\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"135\" y1=\"215\" x2=\"367\" y2=\"215\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"367\" y1=\"215\" x2=\"367\" y2=\"207\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"251.0\" y=\"231\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">7份 = ？</text></g>",
        "alt": "Joan 的3份条和 Alan 的4份条突出相等的2份，并显示 Alan 的购买金额。"
      }
    }
  },
  {
    "id": 31,
    "topic": "Fractions",
    "question": "Boxes A and B contained 150 marbles altogether. When 1/3 of the marbles in box A were transferred to box B and 12 marbles were taken out from box B, there were 2 times as many marbles in box B than in box A. How many marbles were there in box B in the beginning?",
    "answer": "81 marbles",
    "model": "bar-change",
    "hint": "After the 12 marbles are removed, 138 remain and the final boxes are in a 1:2 ratio. Reverse the transfer of 1/3 of Box A to recover Box B's starting amount.",
    "questionZh": "盒子 A 和 B 中共有 150 颗弹珠。当盒子 A 中的 1/3 弹珠转移到盒子 B，且从盒子 B 中取出 12 颗弹珠后，盒子 B 中的弹珠数量是盒子 A 的 2 倍。起初盒子 B 中有多少颗弹珠？",
    "hintZh": "取出 12 颗弹珠后，还剩 138 颗，最后 2 个盒子的数量比为 1:2。逆向还原盒子 A 中的 1/3 转移过程，以求出盒子 B 起初的数量。",
    "solution": {
      "en": {
        "strategy": "Show both boxes after the changes in units, find 1 unit, then work back to box B at the start.",
        "steps": [
          {
            "title": "Draw a model",
            "text": "Draw box A as 3 units. 1 unit moves to box B, so box A keeps 2 units."
          },
          {
            "title": "Find box B's units after",
            "text": "Box B then has 2 times box A, which is 4 units. This is after 12 marbles are taken out."
          },
          {
            "title": "Find box B at the start",
            "text": "Box B got 1 unit from box A. So box B began with 4 − 1 = 3 units and 12 more."
          },
          {
            "title": "Find 1 unit",
            "text": "Together: 3 + 3 = 6 units and 12. 150 − 12 = 138. 6 units → 138, so 1 unit → 138 ÷ 6 = 23."
          },
          {
            "title": "Find box B in the beginning",
            "text": "Box B had 3 units and 12. 3 × 23 = 69. 69 + 12 = 81."
          },
          {
            "title": "Check",
            "text": "Box A = 150 − 81 = 69. It gives 23, so it keeps 46. Box B: 81 + 23 − 12 = 92. 92 = 2 × 46."
          }
        ],
        "answerCheck": "Box B had 81 marbles in the beginning."
      },
      "zh-Hans": {
        "strategy": "用份数表示变化后的2个盒子，求出1份，再倒推盒子B起初的弹珠。",
        "steps": [
          {
            "title": "画模型",
            "text": "盒子A画成3份。1份转到盒子B，所以盒子A剩2份。"
          },
          {
            "title": "求盒子B之后的份数",
            "text": "之后盒子B是盒子A的2倍，就是4份。这是取出12颗以后的数。"
          },
          {
            "title": "求盒子B起初的份数",
            "text": "盒子B从盒子A得到1份。所以盒子B起初是4 − 1 = 3份再加12颗。"
          },
          {
            "title": "求1份",
            "text": "一共是3 + 3 = 6份再加12颗。150 − 12 = 138。6份 → 138，所以1份 → 138 ÷ 6 = 23。"
          },
          {
            "title": "求盒子B起初的弹珠",
            "text": "盒子B有3份再加12颗。3 × 23 = 69。69 + 12 = 81。"
          },
          {
            "title": "检查",
            "text": "盒子A = 150 − 81 = 69。给出23颗，剩46颗。盒子B：81 + 23 − 12 = 92。92 = 2 × 46。"
          }
        ],
        "answerCheck": "盒B开始时有81颗弹珠。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 51,
      "sourceMethod": "Printed transfer/removal bars model final A:B as 2:4 units after a separate 12-marble removal; the beginning B bar is represented by three units plus the removed 12. Canonical discrepancy: none.",
      "en": {
        "viewBox": "0 0 500 250",
        "svg": "<g><text x=\"12\" y=\"20\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"start\">Marbles: transfer then removal</text><text x=\"135\" y=\"46\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#475569\" text-anchor=\"middle\">before</text><text x=\"390\" y=\"46\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#475569\" text-anchor=\"middle\">after</text><text x=\"12\" y=\"82\" font-family=\"Arial, sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"start\">Box A</text><rect x=\"72\" y=\"63\" width=\"38\" height=\"25\" rx=\"3\" fill=\"#bfdbfe\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"110\" y=\"63\" width=\"38\" height=\"25\" rx=\"3\" fill=\"#bfdbfe\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"148\" y=\"63\" width=\"38\" height=\"25\" rx=\"3\" fill=\"#bfdbfe\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><line x1=\"186\" y1=\"76\" x2=\"315\" y2=\"76\" stroke=\"#7c3aed\" stroke-width=\"2\"/><polygon points=\"315,76 308,72 308,80\" fill=\"#7c3aed\"/><text x=\"250.5\" y=\"69.0\" font-family=\"Arial, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"#7c3aed\" text-anchor=\"middle\">transfer 1 part</text><rect x=\"335\" y=\"63\" width=\"38\" height=\"25\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"373\" y=\"63\" width=\"38\" height=\"25\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><text x=\"12\" y=\"127\" font-family=\"Arial, sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"start\">Box B</text><rect x=\"72\" y=\"108\" width=\"38\" height=\"25\" rx=\"3\" fill=\"#fde68a\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"110\" y=\"108\" width=\"38\" height=\"25\" rx=\"3\" fill=\"#fde68a\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"148\" y=\"108\" width=\"38\" height=\"25\" rx=\"3\" fill=\"#fde68a\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"186\" y=\"108\" width=\"48\" height=\"25\" rx=\"3\" fill=\"#fee2e2\" stroke=\"#b91c1c\" stroke-width=\"1.5\" stroke-dasharray=\"4 3\"/><text x=\"210\" y=\"126\" font-family=\"Arial, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#b91c1c\" text-anchor=\"middle\">remove 12</text><rect x=\"335\" y=\"108\" width=\"38\" height=\"25\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"373\" y=\"108\" width=\"38\" height=\"25\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"411\" y=\"108\" width=\"38\" height=\"25\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"449\" y=\"108\" width=\"38\" height=\"25\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><text x=\"410\" y=\"154\" font-family=\"Arial, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"#5b21b6\" text-anchor=\"middle\">final B is twice A</text><line x1=\"335\" y1=\"153\" x2=\"335\" y2=\"161\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"335\" y1=\"161\" x2=\"487\" y2=\"161\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"487\" y1=\"161\" x2=\"487\" y2=\"153\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"411.0\" y=\"177\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">150 − 12 = 138</text><text x=\"410\" y=\"192\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">1 part = 23</text><text x=\"150\" y=\"192\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">B at beginning = ?</text></g>",
        "alt": "Before-and-after marble bars show one part moving from A to B and a separate 12-marble removal before the final two-to-four ratio."
      },
      "zh-Hans": {
        "viewBox": "0 0 500 250",
        "svg": "<g><text x=\"12\" y=\"20\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"start\">弹珠：先转移再取出</text><text x=\"135\" y=\"46\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#475569\" text-anchor=\"middle\">原来</text><text x=\"390\" y=\"46\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#475569\" text-anchor=\"middle\">之后</text><text x=\"12\" y=\"82\" font-family=\"Arial, sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"start\">盒 A</text><rect x=\"72\" y=\"63\" width=\"38\" height=\"25\" rx=\"3\" fill=\"#bfdbfe\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"110\" y=\"63\" width=\"38\" height=\"25\" rx=\"3\" fill=\"#bfdbfe\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"148\" y=\"63\" width=\"38\" height=\"25\" rx=\"3\" fill=\"#bfdbfe\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><line x1=\"186\" y1=\"76\" x2=\"315\" y2=\"76\" stroke=\"#7c3aed\" stroke-width=\"2\"/><polygon points=\"315,76 308,72 308,80\" fill=\"#7c3aed\"/><text x=\"250.5\" y=\"69.0\" font-family=\"Arial, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"#7c3aed\" text-anchor=\"middle\">转移1份</text><rect x=\"335\" y=\"63\" width=\"38\" height=\"25\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"373\" y=\"63\" width=\"38\" height=\"25\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><text x=\"12\" y=\"127\" font-family=\"Arial, sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"start\">盒 B</text><rect x=\"72\" y=\"108\" width=\"38\" height=\"25\" rx=\"3\" fill=\"#fde68a\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"110\" y=\"108\" width=\"38\" height=\"25\" rx=\"3\" fill=\"#fde68a\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"148\" y=\"108\" width=\"38\" height=\"25\" rx=\"3\" fill=\"#fde68a\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"186\" y=\"108\" width=\"48\" height=\"25\" rx=\"3\" fill=\"#fee2e2\" stroke=\"#b91c1c\" stroke-width=\"1.5\" stroke-dasharray=\"4 3\"/><text x=\"210\" y=\"126\" font-family=\"Arial, sans-serif\" font-size=\"10\" font-weight=\"600\" fill=\"#b91c1c\" text-anchor=\"middle\">取出12</text><rect x=\"335\" y=\"108\" width=\"38\" height=\"25\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"373\" y=\"108\" width=\"38\" height=\"25\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"411\" y=\"108\" width=\"38\" height=\"25\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"449\" y=\"108\" width=\"38\" height=\"25\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><text x=\"410\" y=\"154\" font-family=\"Arial, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"#5b21b6\" text-anchor=\"middle\">最后B是A的2倍</text><line x1=\"335\" y1=\"153\" x2=\"335\" y2=\"161\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"335\" y1=\"161\" x2=\"487\" y2=\"161\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"487\" y1=\"161\" x2=\"487\" y2=\"153\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"411.0\" y=\"177\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">150 − 12 = 138</text><text x=\"410\" y=\"192\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">1份 = 23</text><text x=\"150\" y=\"192\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">B原有数量 = ？</text></g>",
        "alt": "弹珠原来和之后的条显示1份从A转到B，并在最后2比4关系前取出单独的12颗。"
      }
    }
  },
  {
    "id": 32,
    "topic": "Fractions",
    "question": "During a sale, Betty bought a watch at 3/5 of its normal price. She then had $220 left. If she had bought the watch at its normal price, she would be $10 short. What was the normal price of the watch?",
    "answer": "$575",
    "model": "money-units",
    "hint": "The difference between paying 3/5 of the price and the full price is $220 + $10. That difference is 2/5 of the normal price.",
    "questionZh": "促销期间，贝蒂以手表正常价格的 3/5 买下了 1 块手表。她随后还剩 $220。如果她以正常价格购买这块手表，她会差 $10。手表的正常价格是多少？",
    "hintZh": "支付价格的 3/5 与支付全价之间的差额为 $220 + $10。这个差额是正常价格的 2/5。",
    "solution": {
      "en": {
        "strategy": "Compare the sale price with the normal price to find 1 unit, then find the normal price.",
        "steps": [
          {
            "title": "Draw a model",
            "text": "Draw the normal price as 5 units. The sale price is 3/5, so it is 3 units."
          },
          {
            "title": "See Betty's money",
            "text": "Betty's money is 3 units and $220 more. It is also $10 short of 5 units."
          },
          {
            "title": "Find 2 units",
            "text": "The gap between 3 units and 5 units is 2 units. It is filled by $220 and the $10 short. $220 + $10 = $230."
          },
          {
            "title": "Find 1 unit",
            "text": "2 units → $230, so 1 unit → $230 ÷ 2 = $115."
          },
          {
            "title": "Find the normal price",
            "text": "The normal price is 5 units. 5 × $115 = $575."
          },
          {
            "title": "Check",
            "text": "Sale price 3 × $115 = $345. Betty had $345 + $220 = $565. $575 − $565 = $10 short, which is correct."
          }
        ],
        "answerCheck": "The normal price was $575."
      },
      "zh-Hans": {
        "strategy": "比较促销价和正常价格，求出1份，再求正常价格。",
        "steps": [
          {
            "title": "画模型",
            "text": "把正常价格画成5份。促销价是3/5，就是3份。"
          },
          {
            "title": "看贝蒂的钱",
            "text": "贝蒂的钱是3份再多$220。她的钱也比5份少$10。"
          },
          {
            "title": "求2份",
            "text": "3份和5份之间差2份。这2份由$220和差的$10组成。$220 + $10 = $230。"
          },
          {
            "title": "求1份",
            "text": "2份 → $230，所以1份 → $230 ÷ 2 = $115。"
          },
          {
            "title": "求正常价格",
            "text": "正常价格是5份。5 × $115 = $575。"
          },
          {
            "title": "检查",
            "text": "促销价3 × $115 = $345。贝蒂有$345 + $220 = $565。$575 − $565 = $10，正好差$10，正确。"
          }
        ],
        "answerCheck": "手表的原价是$575。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 51,
      "sourceMethod": "Printed five-unit price bar marks the sale as three units and the difference to normal price as two units, with the $220 left and $10 short combined as that difference. Canonical discrepancy: none.",
      "en": {
        "viewBox": "0 0 500 250",
        "svg": "<g><text x=\"12\" y=\"20\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"start\">Normal price and sale price</text><text x=\"12\" y=\"65\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#475569\" text-anchor=\"start\">normal price: 5 equal parts</text><rect x=\"155\" y=\"47\" width=\"52\" height=\"32\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"207\" y=\"47\" width=\"52\" height=\"32\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"259\" y=\"47\" width=\"52\" height=\"32\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"311\" y=\"47\" width=\"52\" height=\"32\" rx=\"3\" fill=\"#fde68a\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"363\" y=\"47\" width=\"52\" height=\"32\" rx=\"3\" fill=\"#fde68a\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><line x1=\"155\" y1=\"40\" x2=\"155\" y2=\"32\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"155\" y1=\"32\" x2=\"311\" y2=\"32\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"311\" y1=\"32\" x2=\"311\" y2=\"40\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"233.0\" y=\"27\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">sale price: 3/5</text><line x1=\"311\" y1=\"40\" x2=\"311\" y2=\"32\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"311\" y1=\"32\" x2=\"415\" y2=\"32\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"415\" y1=\"32\" x2=\"415\" y2=\"40\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"363.0\" y=\"27\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">difference: 2/5</text><line x1=\"311\" y1=\"92\" x2=\"311\" y2=\"100\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"311\" y1=\"100\" x2=\"415\" y2=\"100\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"415\" y1=\"100\" x2=\"415\" y2=\"92\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"363.0\" y=\"116\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">$220 + $10 = $230</text><text x=\"285\" y=\"140\" font-family=\"Arial, sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">1 part = $115</text><line x1=\"155\" y1=\"154\" x2=\"155\" y2=\"162\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"155\" y1=\"162\" x2=\"415\" y2=\"162\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"415\" y1=\"162\" x2=\"415\" y2=\"154\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"285.0\" y=\"178\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">normal price = ?</text></g>",
        "alt": "Five-part normal-price bar highlights the three-part sale price and two-part price difference of $220 plus $10."
      },
      "zh-Hans": {
        "viewBox": "0 0 500 250",
        "svg": "<g><text x=\"12\" y=\"20\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"start\">原价和促销价</text><text x=\"12\" y=\"65\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#475569\" text-anchor=\"start\">原价：5个相等单位</text><rect x=\"155\" y=\"47\" width=\"52\" height=\"32\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"207\" y=\"47\" width=\"52\" height=\"32\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"259\" y=\"47\" width=\"52\" height=\"32\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"311\" y=\"47\" width=\"52\" height=\"32\" rx=\"3\" fill=\"#fde68a\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"363\" y=\"47\" width=\"52\" height=\"32\" rx=\"3\" fill=\"#fde68a\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><line x1=\"155\" y1=\"40\" x2=\"155\" y2=\"32\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"155\" y1=\"32\" x2=\"311\" y2=\"32\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"311\" y1=\"32\" x2=\"311\" y2=\"40\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"233.0\" y=\"27\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">促销价：3/5</text><line x1=\"311\" y1=\"40\" x2=\"311\" y2=\"32\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"311\" y1=\"32\" x2=\"415\" y2=\"32\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"415\" y1=\"32\" x2=\"415\" y2=\"40\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"363.0\" y=\"27\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">差额：2/5</text><line x1=\"311\" y1=\"92\" x2=\"311\" y2=\"100\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"311\" y1=\"100\" x2=\"415\" y2=\"100\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"415\" y1=\"100\" x2=\"415\" y2=\"92\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"363.0\" y=\"116\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">$220 + $10 = $230</text><text x=\"285\" y=\"140\" font-family=\"Arial, sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">1份 = $115</text><line x1=\"155\" y1=\"154\" x2=\"155\" y2=\"162\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"155\" y1=\"162\" x2=\"415\" y2=\"162\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"415\" y1=\"162\" x2=\"415\" y2=\"154\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"285.0\" y=\"178\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">原价 = ？</text></g>",
        "alt": "5份原价条突出3份促销价和2份价格差，价格差为$220加$10。"
      }
    }
  },
  {
    "id": 33,
    "topic": "Fractions",
    "question": "Mr Smith sold 1/4 of his eggs on Monday and 1/4 of the remainder on Tuesday. The rest were sold on Wednesday. If he sold 144 eggs on Wednesday, how many eggs did he have in the beginning?",
    "answer": "256 eggs",
    "model": "fraction-of-remainder",
    "hint": "After Monday, 3/4 remains. Wednesday is 3/4 of that remainder, so it is 9/16 of the original number of eggs.",
    "questionZh": "史密斯先生星期一卖出鸡蛋的 1/4，星期二卖出剩余鸡蛋的 1/4。其余的在星期三卖出。如果他星期三卖出 144 个鸡蛋，他起初有多少个鸡蛋？",
    "hintZh": "星期一后剩下 3/4。星期三的数量是这部分剩余数量的 3/4，因此是原有鸡蛋数量的 9/16。",
    "solution": {
      "en": {
        "strategy": "Split the eggs into 16 units, find Wednesday's units, find 1 unit, then find all the eggs.",
        "steps": [
          {
            "title": "Use the same units",
            "text": "Change 1/4 to 4/16. Draw all the eggs as 16 units. Monday is 4 units."
          },
          {
            "title": "Find Tuesday's units",
            "text": "16 − 4 = 12 units remain. Tuesday is 1/4 of 12 units, which is 3 units."
          },
          {
            "title": "Find Wednesday's units",
            "text": "The rest are sold on Wednesday. 12 − 3 = 9 units."
          },
          {
            "title": "Find 1 unit",
            "text": "9 units → 144, so 1 unit → 144 ÷ 9 = 16."
          },
          {
            "title": "Find all the eggs",
            "text": "He had 16 units. 16 × 16 = 256."
          },
          {
            "title": "Check",
            "text": "Monday 1/4 of 256 = 64, so 192 remain. Tuesday 1/4 of 192 = 48. 192 − 48 = 144, which is correct."
          }
        ],
        "answerCheck": "Mr Smith had 256 eggs in the beginning."
      },
      "zh-Hans": {
        "strategy": "把鸡蛋分成16份，求出星期三的份数，求出1份，再求全部鸡蛋。",
        "steps": [
          {
            "title": "化成同样的份",
            "text": "把1/4化成4/16。把全部鸡蛋画成16份。星期一是4份。"
          },
          {
            "title": "求星期二的份数",
            "text": "剩下16 − 4 = 12份。星期二是12份的1/4，就是3份。"
          },
          {
            "title": "求星期三的份数",
            "text": "其余在星期三卖出。12 − 3 = 9份。"
          },
          {
            "title": "求1份",
            "text": "9份 → 144，所以1份 → 144 ÷ 9 = 16。"
          },
          {
            "title": "求全部鸡蛋",
            "text": "他有16份。16 × 16 = 256。"
          },
          {
            "title": "检查",
            "text": "星期一卖256的1/4 = 64个，剩192个。星期二卖192的1/4 = 48个。192 − 48 = 144，正确。"
          }
        ],
        "answerCheck": "史密斯先生开始时有256个鸡蛋。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 51,
      "sourceMethod": "Printed 16-part egg strip converts the first Monday quarter to 4/16 and Tuesday's quarter of the 12-unit remainder to 3 units, leaving nine Wednesday units. Canonical discrepancy: none.",
      "en": {
        "viewBox": "0 0 500 250",
        "svg": "<g><text x=\"12\" y=\"20\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"start\">Eggs sold in sequence</text><text x=\"100\" y=\"45\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">1/4 = 4/16</text><text x=\"340\" y=\"45\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">1/4 of 12 = 3</text><rect x=\"20\" y=\"70\" width=\"27\" height=\"30\" rx=\"3\" fill=\"#bfdbfe\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><text x=\"33.5\" y=\"90.0\" font-family=\"Arial, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"middle\">M</text><rect x=\"47\" y=\"70\" width=\"27\" height=\"30\" rx=\"3\" fill=\"#bfdbfe\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><text x=\"60.5\" y=\"90.0\" font-family=\"Arial, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"middle\">M</text><rect x=\"74\" y=\"70\" width=\"27\" height=\"30\" rx=\"3\" fill=\"#bfdbfe\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><text x=\"87.5\" y=\"90.0\" font-family=\"Arial, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"middle\">M</text><rect x=\"101\" y=\"70\" width=\"27\" height=\"30\" rx=\"3\" fill=\"#bfdbfe\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><text x=\"114.5\" y=\"90.0\" font-family=\"Arial, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"middle\">M</text><rect x=\"128\" y=\"70\" width=\"27\" height=\"30\" rx=\"3\" fill=\"#fde68a\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><text x=\"141.5\" y=\"90.0\" font-family=\"Arial, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"middle\">T</text><rect x=\"155\" y=\"70\" width=\"27\" height=\"30\" rx=\"3\" fill=\"#fde68a\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><text x=\"168.5\" y=\"90.0\" font-family=\"Arial, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"middle\">T</text><rect x=\"182\" y=\"70\" width=\"27\" height=\"30\" rx=\"3\" fill=\"#fde68a\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><text x=\"195.5\" y=\"90.0\" font-family=\"Arial, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"middle\">T</text><rect x=\"209\" y=\"70\" width=\"27\" height=\"30\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><text x=\"222.5\" y=\"90.0\" font-family=\"Arial, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"middle\">W</text><rect x=\"236\" y=\"70\" width=\"27\" height=\"30\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><text x=\"249.5\" y=\"90.0\" font-family=\"Arial, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"middle\">W</text><rect x=\"263\" y=\"70\" width=\"27\" height=\"30\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><text x=\"276.5\" y=\"90.0\" font-family=\"Arial, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"middle\">W</text><rect x=\"290\" y=\"70\" width=\"27\" height=\"30\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><text x=\"303.5\" y=\"90.0\" font-family=\"Arial, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"middle\">W</text><rect x=\"317\" y=\"70\" width=\"27\" height=\"30\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><text x=\"330.5\" y=\"90.0\" font-family=\"Arial, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"middle\">W</text><rect x=\"344\" y=\"70\" width=\"27\" height=\"30\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><text x=\"357.5\" y=\"90.0\" font-family=\"Arial, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"middle\">W</text><rect x=\"371\" y=\"70\" width=\"27\" height=\"30\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><text x=\"384.5\" y=\"90.0\" font-family=\"Arial, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"middle\">W</text><rect x=\"398\" y=\"70\" width=\"27\" height=\"30\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><text x=\"411.5\" y=\"90.0\" font-family=\"Arial, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"middle\">W</text><rect x=\"425\" y=\"70\" width=\"27\" height=\"30\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><text x=\"438.5\" y=\"90.0\" font-family=\"Arial, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"middle\">W</text><line x1=\"20\" y1=\"63\" x2=\"20\" y2=\"55\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"20\" y1=\"55\" x2=\"128\" y2=\"55\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"128\" y1=\"55\" x2=\"128\" y2=\"63\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"74.0\" y=\"50\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">Monday</text><line x1=\"128\" y1=\"63\" x2=\"128\" y2=\"55\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"128\" y1=\"55\" x2=\"209\" y2=\"55\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"209\" y1=\"55\" x2=\"209\" y2=\"63\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"168.5\" y=\"50\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">Tuesday</text><line x1=\"209\" y1=\"63\" x2=\"209\" y2=\"55\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"209\" y1=\"55\" x2=\"452\" y2=\"55\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"452\" y1=\"55\" x2=\"452\" y2=\"63\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"330.5\" y=\"50\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">Wednesday</text><line x1=\"209\" y1=\"115\" x2=\"209\" y2=\"123\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"209\" y1=\"123\" x2=\"452\" y2=\"123\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"452\" y1=\"123\" x2=\"452\" y2=\"115\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"330.5\" y=\"139\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">9 parts = 144</text><text x=\"330\" y=\"150\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">1 part = 16</text><line x1=\"20\" y1=\"164\" x2=\"20\" y2=\"172\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"20\" y1=\"172\" x2=\"452\" y2=\"172\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"452\" y1=\"172\" x2=\"452\" y2=\"164\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"236.0\" y=\"188\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">original = ?</text></g>",
        "alt": "Sixteen-part egg strip separates Monday’s four parts, Tuesday’s three parts, and Wednesday’s nine parts worth 144."
      },
      "zh-Hans": {
        "viewBox": "0 0 500 250",
        "svg": "<g><text x=\"12\" y=\"20\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"start\">按顺序卖出的鸡蛋</text><text x=\"100\" y=\"45\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">1/4 = 4/16</text><text x=\"340\" y=\"45\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">12份的1/4 = 3份</text><rect x=\"20\" y=\"70\" width=\"27\" height=\"30\" rx=\"3\" fill=\"#bfdbfe\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><text x=\"33.5\" y=\"90.0\" font-family=\"Arial, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"middle\">M</text><rect x=\"47\" y=\"70\" width=\"27\" height=\"30\" rx=\"3\" fill=\"#bfdbfe\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><text x=\"60.5\" y=\"90.0\" font-family=\"Arial, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"middle\">M</text><rect x=\"74\" y=\"70\" width=\"27\" height=\"30\" rx=\"3\" fill=\"#bfdbfe\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><text x=\"87.5\" y=\"90.0\" font-family=\"Arial, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"middle\">M</text><rect x=\"101\" y=\"70\" width=\"27\" height=\"30\" rx=\"3\" fill=\"#bfdbfe\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><text x=\"114.5\" y=\"90.0\" font-family=\"Arial, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"middle\">M</text><rect x=\"128\" y=\"70\" width=\"27\" height=\"30\" rx=\"3\" fill=\"#fde68a\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><text x=\"141.5\" y=\"90.0\" font-family=\"Arial, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"middle\">T</text><rect x=\"155\" y=\"70\" width=\"27\" height=\"30\" rx=\"3\" fill=\"#fde68a\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><text x=\"168.5\" y=\"90.0\" font-family=\"Arial, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"middle\">T</text><rect x=\"182\" y=\"70\" width=\"27\" height=\"30\" rx=\"3\" fill=\"#fde68a\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><text x=\"195.5\" y=\"90.0\" font-family=\"Arial, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"middle\">T</text><rect x=\"209\" y=\"70\" width=\"27\" height=\"30\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><text x=\"222.5\" y=\"90.0\" font-family=\"Arial, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"middle\">W</text><rect x=\"236\" y=\"70\" width=\"27\" height=\"30\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><text x=\"249.5\" y=\"90.0\" font-family=\"Arial, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"middle\">W</text><rect x=\"263\" y=\"70\" width=\"27\" height=\"30\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><text x=\"276.5\" y=\"90.0\" font-family=\"Arial, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"middle\">W</text><rect x=\"290\" y=\"70\" width=\"27\" height=\"30\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><text x=\"303.5\" y=\"90.0\" font-family=\"Arial, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"middle\">W</text><rect x=\"317\" y=\"70\" width=\"27\" height=\"30\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><text x=\"330.5\" y=\"90.0\" font-family=\"Arial, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"middle\">W</text><rect x=\"344\" y=\"70\" width=\"27\" height=\"30\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><text x=\"357.5\" y=\"90.0\" font-family=\"Arial, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"middle\">W</text><rect x=\"371\" y=\"70\" width=\"27\" height=\"30\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><text x=\"384.5\" y=\"90.0\" font-family=\"Arial, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"middle\">W</text><rect x=\"398\" y=\"70\" width=\"27\" height=\"30\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><text x=\"411.5\" y=\"90.0\" font-family=\"Arial, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"middle\">W</text><rect x=\"425\" y=\"70\" width=\"27\" height=\"30\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><text x=\"438.5\" y=\"90.0\" font-family=\"Arial, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"middle\">W</text><line x1=\"20\" y1=\"63\" x2=\"20\" y2=\"55\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"20\" y1=\"55\" x2=\"128\" y2=\"55\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"128\" y1=\"55\" x2=\"128\" y2=\"63\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"74.0\" y=\"50\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">星期一</text><line x1=\"128\" y1=\"63\" x2=\"128\" y2=\"55\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"128\" y1=\"55\" x2=\"209\" y2=\"55\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"209\" y1=\"55\" x2=\"209\" y2=\"63\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"168.5\" y=\"50\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">星期二</text><line x1=\"209\" y1=\"63\" x2=\"209\" y2=\"55\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"209\" y1=\"55\" x2=\"452\" y2=\"55\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"452\" y1=\"55\" x2=\"452\" y2=\"63\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"330.5\" y=\"50\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">星期三</text><line x1=\"209\" y1=\"115\" x2=\"209\" y2=\"123\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"209\" y1=\"123\" x2=\"452\" y2=\"123\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"452\" y1=\"123\" x2=\"452\" y2=\"115\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"330.5\" y=\"139\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">9份 = 144</text><text x=\"330\" y=\"150\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">1份 = 16</text><line x1=\"20\" y1=\"164\" x2=\"20\" y2=\"172\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"20\" y1=\"172\" x2=\"452\" y2=\"172\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"452\" y1=\"172\" x2=\"452\" y2=\"164\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"236.0\" y=\"188\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">原有 = ？</text></g>",
        "alt": "16份鸡蛋条分出星期一4份、星期二3份和星期三价值144的9份。"
      }
    }
  },
  {
    "id": 34,
    "topic": "Fractions",
    "question": "Sam could buy 4 magazines and 3 books with all his money. He decided to buy 2 magazines and a book. He then had $84 left. If a magazine cost 1/3 the price of a book, how much did Sam have at 1st?",
    "answer": "$136.50",
    "model": "money-units",
    "hint": "Represent 1 magazine as 1 unit and 1 book as 3 units. The unspent items are 2 magazines and 2 books, worth 8 units and equal to $84.",
    "questionZh": "萨姆用所有的钱可以买 4 本杂志和 3 本书。他决定买 2 本杂志和 1 本书，之后还剩 $84。如果 1 本杂志的价格是 1 本书价格的 1/3，萨姆起初有多少钱？",
    "hintZh": "将 1 本杂志表示为 1 个单位，将 1 本书表示为 3 个单位。未购买的物品是 2 本杂志和 2 本书，价值为 8 个单位，等于 $84。",
    "solution": {
      "en": {
        "strategy": "Change every item into magazine units, find 1 unit from the $84 left, then find all the money.",
        "steps": [
          {
            "title": "Draw a model",
            "text": "1 magazine is 1 unit. A magazine costs 1/3 of a book, so 1 book is 3 units."
          },
          {
            "title": "Find all his money",
            "text": "He could buy 4 magazines and 3 books. 4 + 3 × 3 = 13 units."
          },
          {
            "title": "Find what he spent",
            "text": "He bought 2 magazines and 1 book. 2 + 3 = 5 units. 13 − 5 = 8 units are left."
          },
          {
            "title": "Find 1 unit",
            "text": "8 units → $84, so 1 unit → $84 ÷ 8 = $10.50. A magazine costs $10.50."
          },
          {
            "title": "Find his money at 1st",
            "text": "He had 13 units. 13 × $10.50 = $136.50."
          },
          {
            "title": "Check",
            "text": "A book costs 3 × $10.50 = $31.50. He spent 2 × $10.50 + $31.50 = $52.50. $136.50 − $52.50 = $84."
          }
        ],
        "answerCheck": "Sam had $136.50 at 1st."
      },
      "zh-Hans": {
        "strategy": "把每样东西都换成杂志的份数，用剩下的$84求出1份，再求全部的钱。",
        "steps": [
          {
            "title": "画模型",
            "text": "1本杂志是1份。杂志的价格是书的1/3，所以1本书是3份。"
          },
          {
            "title": "求他全部的钱",
            "text": "他可以买4本杂志和3本书。4 + 3 × 3 = 13份。"
          },
          {
            "title": "求他花的钱",
            "text": "他买了2本杂志和1本书。2 + 3 = 5份。剩下13 − 5 = 8份。"
          },
          {
            "title": "求1份",
            "text": "8份 → $84，所以1份 → $84 ÷ 8 = $10.50。1本杂志是$10.50。"
          },
          {
            "title": "求他起初的钱",
            "text": "他有13份。13 × $10.50 = $136.50。"
          },
          {
            "title": "检查",
            "text": "1本书是3 × $10.50 = $31.50。他花了2 × $10.50 + $31.50 = $52.50。$136.50 − $52.50 = $84。"
          }
        ],
        "answerCheck": "萨姆开始时有$136.50。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 52,
      "sourceMethod": "Printed purchase-capacity bar treats a magazine as one unit and a book as three, then uses the eight unbought units as the $84 remainder. Canonical discrepancy: none.",
      "en": {
        "viewBox": "0 0 500 250",
        "svg": "<g><text x=\"12\" y=\"20\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"start\">Purchase-capacity bar</text><text x=\"12\" y=\"50\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#475569\" text-anchor=\"start\">magazine = 1 part; book = 3 parts</text><rect x=\"18\" y=\"70\" width=\"34\" height=\"29\" rx=\"3\" fill=\"#c4b5fd\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><text x=\"35.0\" y=\"89.5\" font-family=\"Arial, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"middle\">m</text><rect x=\"52\" y=\"70\" width=\"34\" height=\"29\" rx=\"3\" fill=\"#c4b5fd\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><text x=\"69.0\" y=\"89.5\" font-family=\"Arial, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"middle\">m</text><rect x=\"86\" y=\"70\" width=\"34\" height=\"29\" rx=\"3\" fill=\"#ddd6fe\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><text x=\"103.0\" y=\"89.5\" font-family=\"Arial, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"middle\">m</text><rect x=\"120\" y=\"70\" width=\"34\" height=\"29\" rx=\"3\" fill=\"#ddd6fe\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><text x=\"137.0\" y=\"89.5\" font-family=\"Arial, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"middle\">m</text><rect x=\"154\" y=\"70\" width=\"34\" height=\"29\" rx=\"3\" fill=\"#ddd6fe\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><text x=\"171.0\" y=\"89.5\" font-family=\"Arial, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"middle\">b</text><rect x=\"188\" y=\"70\" width=\"34\" height=\"29\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"222\" y=\"70\" width=\"34\" height=\"29\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"256\" y=\"70\" width=\"34\" height=\"29\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><text x=\"273.0\" y=\"89.5\" font-family=\"Arial, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"middle\">b</text><rect x=\"290\" y=\"70\" width=\"34\" height=\"29\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"324\" y=\"70\" width=\"34\" height=\"29\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"358\" y=\"70\" width=\"34\" height=\"29\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><text x=\"375.0\" y=\"89.5\" font-family=\"Arial, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"middle\">b</text><rect x=\"392\" y=\"70\" width=\"34\" height=\"29\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"426\" y=\"70\" width=\"34\" height=\"29\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><line x1=\"18\" y1=\"63\" x2=\"18\" y2=\"55\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"18\" y1=\"55\" x2=\"188\" y2=\"55\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"188\" y1=\"55\" x2=\"188\" y2=\"63\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"103.0\" y=\"50\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">bought: 2 magazines + 1 book = 5 parts</text><line x1=\"188\" y1=\"63\" x2=\"188\" y2=\"55\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"188\" y1=\"55\" x2=\"460\" y2=\"55\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"460\" y1=\"55\" x2=\"460\" y2=\"63\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"324.0\" y=\"50\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">not bought: 8 parts = $84</text><text x=\"324\" y=\"132\" font-family=\"Arial, sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">1 part = $10.50</text><line x1=\"18\" y1=\"156\" x2=\"18\" y2=\"164\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"18\" y1=\"164\" x2=\"460\" y2=\"164\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"460\" y1=\"164\" x2=\"460\" y2=\"156\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"239.0\" y=\"180\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">all money = ?</text><text x=\"102\" y=\"180\" font-family=\"Arial, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"#475569\" text-anchor=\"middle\">all money: 13 parts</text></g>",
        "alt": "Thirteen-part purchase-capacity bar represents magazines as one part and books as three parts, with eight unbought parts worth $84."
      },
      "zh-Hans": {
        "viewBox": "0 0 500 250",
        "svg": "<g><text x=\"12\" y=\"20\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"start\">购买力单位条</text><text x=\"12\" y=\"50\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#475569\" text-anchor=\"start\">杂志 = 1份; 书 = 3份</text><rect x=\"18\" y=\"70\" width=\"34\" height=\"29\" rx=\"3\" fill=\"#c4b5fd\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><text x=\"35.0\" y=\"89.5\" font-family=\"Arial, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"middle\">m</text><rect x=\"52\" y=\"70\" width=\"34\" height=\"29\" rx=\"3\" fill=\"#c4b5fd\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><text x=\"69.0\" y=\"89.5\" font-family=\"Arial, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"middle\">m</text><rect x=\"86\" y=\"70\" width=\"34\" height=\"29\" rx=\"3\" fill=\"#ddd6fe\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><text x=\"103.0\" y=\"89.5\" font-family=\"Arial, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"middle\">m</text><rect x=\"120\" y=\"70\" width=\"34\" height=\"29\" rx=\"3\" fill=\"#ddd6fe\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><text x=\"137.0\" y=\"89.5\" font-family=\"Arial, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"middle\">m</text><rect x=\"154\" y=\"70\" width=\"34\" height=\"29\" rx=\"3\" fill=\"#ddd6fe\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><text x=\"171.0\" y=\"89.5\" font-family=\"Arial, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"middle\">b</text><rect x=\"188\" y=\"70\" width=\"34\" height=\"29\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"222\" y=\"70\" width=\"34\" height=\"29\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"256\" y=\"70\" width=\"34\" height=\"29\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><text x=\"273.0\" y=\"89.5\" font-family=\"Arial, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"middle\">b</text><rect x=\"290\" y=\"70\" width=\"34\" height=\"29\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"324\" y=\"70\" width=\"34\" height=\"29\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"358\" y=\"70\" width=\"34\" height=\"29\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><text x=\"375.0\" y=\"89.5\" font-family=\"Arial, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"#172554\" text-anchor=\"middle\">b</text><rect x=\"392\" y=\"70\" width=\"34\" height=\"29\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><rect x=\"426\" y=\"70\" width=\"34\" height=\"29\" rx=\"3\" fill=\"#bbf7d0\" stroke=\"#0f766e\" stroke-width=\"1.5\" /><line x1=\"18\" y1=\"63\" x2=\"18\" y2=\"55\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"18\" y1=\"55\" x2=\"188\" y2=\"55\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"188\" y1=\"55\" x2=\"188\" y2=\"63\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"103.0\" y=\"50\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">已买：2本杂志 + 1本书 = 5份</text><line x1=\"188\" y1=\"63\" x2=\"188\" y2=\"55\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"188\" y1=\"55\" x2=\"460\" y2=\"55\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"460\" y1=\"55\" x2=\"460\" y2=\"63\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"324.0\" y=\"50\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">未买：8份 = $84</text><text x=\"324\" y=\"132\" font-family=\"Arial, sans-serif\" font-size=\"13\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">1份 = $10.50</text><line x1=\"18\" y1=\"156\" x2=\"18\" y2=\"164\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"18\" y1=\"164\" x2=\"460\" y2=\"164\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"460\" y1=\"164\" x2=\"460\" y2=\"156\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"239.0\" y=\"180\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\" text-anchor=\"middle\">所有钱 = ？</text><text x=\"102\" y=\"180\" font-family=\"Arial, sans-serif\" font-size=\"11\" font-weight=\"600\" fill=\"#475569\" text-anchor=\"middle\">所有钱：13份</text></g>",
        "alt": "13份购买力条把杂志表示为1份、书表示为3份，其中未购买的8份价值$84。"
      }
    }
  },
  {
    "id": 35,
    "topic": "Fractions",
    "question": "A farmer sold some eggs in the morning. He then packed the remaining eggs into 15 cartons with 25 eggs in each carton. If the number of eggs he sold was 3/5 of the number of eggs he packed, how many eggs did the farmer have at 1st?",
    "answer": "600 eggs",
    "model": "fraction-of-remainder",
    "hint": "The packed eggs are 15 × 25. Let the packed eggs be 5 units, so the eggs he sold are 3 units. Find 1 unit, then add both parts.",
    "questionZh": "一位农夫上午卖出了一些鸡蛋。他把剩下的鸡蛋装进15个纸箱，每箱25个。若他卖出的鸡蛋数量是他装箱数量的3/5，农夫开始时有多少个鸡蛋？",
    "hintZh": "装箱的鸡蛋是15 × 25个。把装箱的鸡蛋看作5份，那么卖出的鸡蛋是3份。先求1份，再把两部分相加。",
    "solution": {
      "en": {
        "strategy": "Find the eggs packed, use units to find the eggs sold, then find the eggs at 1st.",
        "steps": [
          {
            "title": "Find the eggs packed",
            "text": "There were 15 cartons with 25 eggs in each, so multiply. 15 × 25 = 375 eggs."
          },
          {
            "title": "Draw a model",
            "text": "Draw 2 bars. The eggs packed are 5 units. The eggs sold are 3/5 of that, so they are 3 units."
          },
          {
            "title": "Find 1 unit",
            "text": "5 units → 375 eggs. So 1 unit → 375 ÷ 5 = 75 eggs."
          },
          {
            "title": "Find the eggs at 1st",
            "text": "At 1st he had the eggs sold and the eggs packed. That is 3 + 5 = 8 units. 8 × 75 = 600 eggs."
          },
          {
            "title": "Check",
            "text": "Eggs sold = 3 × 75 = 225. 225 + 375 = 600. 375 ÷ 5 × 3 = 225, so 225 is 3/5 of 375."
          }
        ],
        "answerCheck": "Answer: 600 eggs."
      },
      "zh-Hans": {
        "strategy": "先求装箱的鸡蛋，再用份数求卖出的鸡蛋，最后求开始时的鸡蛋。",
        "steps": [
          {
            "title": "求装箱的鸡蛋",
            "text": "有15个纸箱，每箱25个，所以用乘法。15 × 25 = 375个。"
          },
          {
            "title": "画线段图",
            "text": "画2条线段。装箱的鸡蛋是5份。卖出的是它的3/5，所以是3份。"
          },
          {
            "title": "求1份",
            "text": "5份 → 375个。所以1份 → 375 ÷ 5 = 75个。"
          },
          {
            "title": "求开始时的鸡蛋",
            "text": "开始时的鸡蛋 = 卖出的 + 装箱的，共3 + 5 = 8份。8 × 75 = 600个。"
          },
          {
            "title": "检查",
            "text": "卖出 = 3 × 75 = 225个。225 + 375 = 600。375 ÷ 5 × 3 = 225，所以225是375的3/5。"
          }
        ],
        "answerCheck": "答案：600个鸡蛋。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 52,
      "sourceMethod": "Printed solution first calculates the packed eggs, then uses aligned 5-unit and 3-unit bars for packed and sold eggs. No discrepancy noted.",
      "en": {
        "viewBox": "0 0 620 230",
        "svg": "<text x=\"25\" y=\"25\" font-size=\"15\" text-anchor=\"start\" fill=\"#172033\">eggs packed</text><rect x=\"165\" y=\"10\" width=\"44\" height=\"30\" rx=\"2\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"209\" y=\"10\" width=\"44\" height=\"30\" rx=\"2\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"253\" y=\"10\" width=\"44\" height=\"30\" rx=\"2\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"297\" y=\"10\" width=\"44\" height=\"30\" rx=\"2\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"341\" y=\"10\" width=\"44\" height=\"30\" rx=\"2\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"165\" y1=\"48\" x2=\"385\" y2=\"48\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"165\" y1=\"48\" x2=\"165\" y2=\"41\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"385\" y1=\"48\" x2=\"385\" y2=\"41\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"275.0\" y=\"64\" font-size=\"12\" text-anchor=\"middle\" fill=\"#172033\">5 equal units</text><text x=\"275\" y=\"28\" font-size=\"12\" text-anchor=\"middle\" fill=\"#172033\">15 cartons × 25 = 375</text><text x=\"25\" y=\"96\" font-size=\"15\" text-anchor=\"start\" fill=\"#172033\">eggs sold</text><rect x=\"165\" y=\"80\" width=\"44\" height=\"30\" rx=\"2\" fill=\"#fde68a\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"209\" y=\"80\" width=\"44\" height=\"30\" rx=\"2\" fill=\"#fde68a\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"253\" y=\"80\" width=\"44\" height=\"30\" rx=\"2\" fill=\"#fde68a\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"165\" y1=\"118\" x2=\"297\" y2=\"118\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"165\" y1=\"118\" x2=\"165\" y2=\"111\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"297\" y1=\"118\" x2=\"297\" y2=\"111\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"231.0\" y=\"134\" font-size=\"12\" text-anchor=\"middle\" fill=\"#172033\">3 equal units</text><text x=\"231\" y=\"130\" font-size=\"13\" text-anchor=\"middle\" fill=\"#172033\">1 unit = 75</text><rect x=\"165\" y=\"160\" width=\"44\" height=\"28\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"209\" y=\"160\" width=\"44\" height=\"28\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"253\" y=\"160\" width=\"44\" height=\"28\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"297\" y=\"160\" width=\"44\" height=\"28\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"341\" y=\"160\" width=\"44\" height=\"28\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"385\" y=\"160\" width=\"44\" height=\"28\" rx=\"2\" fill=\"#fde68a\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"429\" y=\"160\" width=\"44\" height=\"28\" rx=\"2\" fill=\"#fde68a\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"473\" y=\"160\" width=\"44\" height=\"28\" rx=\"2\" fill=\"#fde68a\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"165\" y1=\"207\" x2=\"517\" y2=\"207\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"165\" y1=\"207\" x2=\"165\" y2=\"200\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"517\" y1=\"207\" x2=\"517\" y2=\"200\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"341.0\" y=\"223\" font-size=\"12\" text-anchor=\"middle\" fill=\"#172033\">eggs at first: ___</text>",
        "alt": "Five packed units and three sold units; each unit is 75, with the starting total left blank."
      },
      "zh-Hans": {
        "viewBox": "0 0 620 230",
        "svg": "<text x=\"25\" y=\"25\" font-size=\"15\" text-anchor=\"start\" fill=\"#172033\">装箱鸡蛋</text><rect x=\"165\" y=\"10\" width=\"44\" height=\"30\" rx=\"2\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"209\" y=\"10\" width=\"44\" height=\"30\" rx=\"2\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"253\" y=\"10\" width=\"44\" height=\"30\" rx=\"2\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"297\" y=\"10\" width=\"44\" height=\"30\" rx=\"2\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"341\" y=\"10\" width=\"44\" height=\"30\" rx=\"2\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"165\" y1=\"48\" x2=\"385\" y2=\"48\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"165\" y1=\"48\" x2=\"165\" y2=\"41\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"385\" y1=\"48\" x2=\"385\" y2=\"41\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"275.0\" y=\"64\" font-size=\"12\" text-anchor=\"middle\" fill=\"#172033\">5等份</text><text x=\"275\" y=\"28\" font-size=\"12\" text-anchor=\"middle\" fill=\"#172033\">15箱×25=375</text><text x=\"25\" y=\"96\" font-size=\"15\" text-anchor=\"start\" fill=\"#172033\">卖出鸡蛋</text><rect x=\"165\" y=\"80\" width=\"44\" height=\"30\" rx=\"2\" fill=\"#fde68a\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"209\" y=\"80\" width=\"44\" height=\"30\" rx=\"2\" fill=\"#fde68a\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"253\" y=\"80\" width=\"44\" height=\"30\" rx=\"2\" fill=\"#fde68a\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"165\" y1=\"118\" x2=\"297\" y2=\"118\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"165\" y1=\"118\" x2=\"165\" y2=\"111\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"297\" y1=\"118\" x2=\"297\" y2=\"111\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"231.0\" y=\"134\" font-size=\"12\" text-anchor=\"middle\" fill=\"#172033\">3等份</text><text x=\"231\" y=\"130\" font-size=\"13\" text-anchor=\"middle\" fill=\"#172033\">1份=75</text><rect x=\"165\" y=\"160\" width=\"44\" height=\"28\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"209\" y=\"160\" width=\"44\" height=\"28\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"253\" y=\"160\" width=\"44\" height=\"28\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"297\" y=\"160\" width=\"44\" height=\"28\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"341\" y=\"160\" width=\"44\" height=\"28\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"385\" y=\"160\" width=\"44\" height=\"28\" rx=\"2\" fill=\"#fde68a\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"429\" y=\"160\" width=\"44\" height=\"28\" rx=\"2\" fill=\"#fde68a\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"473\" y=\"160\" width=\"44\" height=\"28\" rx=\"2\" fill=\"#fde68a\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"165\" y1=\"207\" x2=\"517\" y2=\"207\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"165\" y1=\"207\" x2=\"165\" y2=\"200\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"517\" y1=\"207\" x2=\"517\" y2=\"200\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"341.0\" y=\"223\" font-size=\"12\" text-anchor=\"middle\" fill=\"#172033\">开始时鸡蛋数：___</text>",
        "alt": "装箱5份、卖出3份；每份75，开始时总数留空。"
      }
    }
  },
  {
    "id": 36,
    "topic": "Fractions",
    "question": "There were some candles in a box. 1/3 of the candles were green. There were 2 times as many blue candles as red candles and 1/4 as many yellow candles as red candles. If there were 24 red candles, how many candles were there in the box altogether?",
    "answer": "117 candles",
    "model": "unit-bar",
    "hint": "Find the yellow and blue candles from the 24 red candles. Those 3 colours together are the 2/3 that is not green, so they make 2 units of the whole box.",
    "questionZh": "一个盒子里有一些蜡烛。其中1/3是绿色的。蓝色蜡烛的数量是红色的2倍，黄色蜡烛的数量是红色的1/4。若红色蜡烛有24支，盒子里一共有多少支蜡烛？",
    "hintZh": "由24支红色蜡烛求出黄色和蓝色的数量。这3种颜色合起来就是不含绿色的2/3，也就是整盒的2份。",
    "solution": {
      "en": {
        "strategy": "Use the red candles to find the yellow, red and blue candles, then use the green 1/3 to find the total.",
        "steps": [
          {
            "title": "Draw a model",
            "text": "Yellow is 1/4 of red, so yellow is 1 unit and red is 4 units. Blue is 2 times red, so blue is 8 units."
          },
          {
            "title": "Find 1 unit",
            "text": "There are 24 red candles. 4 units → 24, so 1 unit → 24 ÷ 4 = 6."
          },
          {
            "title": "Find yellow, red and blue",
            "text": "Together they are 1 + 4 + 8 = 13 units. 13 units → 13 × 6 = 78 candles."
          },
          {
            "title": "Find all the candles",
            "text": "Green is 1/3 of the box, so the other colours are 2/3. Draw 3 equal parts. 2 parts → 78. 1 part → 78 ÷ 2 = 39. 3 parts → 3 × 39 = 117."
          },
          {
            "title": "Check",
            "text": "Green is 39, which is 1/3 of 117. Yellow 6 + red 24 + blue 48 + green 39 = 117."
          }
        ],
        "answerCheck": "Answer: 117 candles."
      },
      "zh-Hans": {
        "strategy": "先用红色蜡烛求出黄、红、蓝蜡烛，再用绿色占1/3求总数。",
        "steps": [
          {
            "title": "画线段图",
            "text": "黄色是红色的1/4，所以黄色是1份，红色是4份。蓝色是红色的2倍，所以蓝色是8份。"
          },
          {
            "title": "求1份",
            "text": "红色蜡烛有24支。4份 → 24，所以1份 → 24 ÷ 4 = 6。"
          },
          {
            "title": "求黄、红、蓝蜡烛",
            "text": "它们共1 + 4 + 8 = 13份。13份 → 13 × 6 = 78支。"
          },
          {
            "title": "求全部蜡烛",
            "text": "绿色占1/3，所以其他颜色占2/3。画3个相等的部分。2部分 → 78。1部分 → 78 ÷ 2 = 39。3部分 → 3 × 39 = 117。"
          },
          {
            "title": "检查",
            "text": "绿色是39支，是117的1/3。黄6 + 红24 + 蓝48 + 绿39 = 117。"
          }
        ],
        "answerCheck": "答案：117支蜡烛。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 52,
      "sourceMethod": "Printed solution uses a three-colour unit model, then a second 3-part whole to add the green third. No discrepancy noted.",
      "en": {
        "viewBox": "0 0 620 230",
        "svg": "<text x=\"18\" y=\"29\" font-size=\"14\" text-anchor=\"start\" fill=\"#172033\">yellow</text><rect x=\"105\" y=\"10\" width=\"30\" height=\"25\" rx=\"2\" fill=\"#fde68a\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"150\" y=\"29\" font-size=\"12\" text-anchor=\"start\" fill=\"#172033\">1 unit</text><text x=\"18\" y=\"75\" font-size=\"14\" text-anchor=\"start\" fill=\"#172033\">red</text><rect x=\"105\" y=\"56\" width=\"30\" height=\"25\" rx=\"2\" fill=\"#fecaca\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"135\" y=\"56\" width=\"30\" height=\"25\" rx=\"2\" fill=\"#fecaca\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"165\" y=\"56\" width=\"30\" height=\"25\" rx=\"2\" fill=\"#fecaca\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"195\" y=\"56\" width=\"30\" height=\"25\" rx=\"2\" fill=\"#fecaca\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"105\" y1=\"93\" x2=\"225\" y2=\"93\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"105\" y1=\"93\" x2=\"105\" y2=\"86\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"225\" y1=\"93\" x2=\"225\" y2=\"86\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"165.0\" y=\"109\" font-size=\"12\" text-anchor=\"middle\" fill=\"#172033\">24</text><text x=\"245\" y=\"75\" font-size=\"12\" text-anchor=\"start\" fill=\"#172033\">4 units</text><text x=\"18\" y=\"121\" font-size=\"14\" text-anchor=\"start\" fill=\"#172033\">blue</text><rect x=\"105\" y=\"102\" width=\"30\" height=\"25\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"135\" y=\"102\" width=\"30\" height=\"25\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"165\" y=\"102\" width=\"30\" height=\"25\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"195\" y=\"102\" width=\"30\" height=\"25\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"225\" y=\"102\" width=\"30\" height=\"25\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"255\" y=\"102\" width=\"30\" height=\"25\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"285\" y=\"102\" width=\"30\" height=\"25\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"315\" y=\"102\" width=\"30\" height=\"25\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"355\" y=\"121\" font-size=\"12\" text-anchor=\"start\" fill=\"#172033\">8 units</text><rect x=\"105\" y=\"165\" width=\"130\" height=\"32\" rx=\"2\" fill=\"#d1fae5\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"235\" y=\"165\" width=\"130\" height=\"32\" rx=\"2\" fill=\"#d1fae5\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"365\" y=\"165\" width=\"130\" height=\"32\" rx=\"2\" fill=\"#bbf7d0\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"235\" y=\"186\" font-size=\"12\" text-anchor=\"middle\" fill=\"#172033\">red + blue + yellow = 78</text><text x=\"430\" y=\"186\" font-size=\"13\" text-anchor=\"middle\" fill=\"#172033\">green</text><line x1=\"105\" y1=\"218\" x2=\"495\" y2=\"218\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"105\" y1=\"218\" x2=\"105\" y2=\"211\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"495\" y1=\"218\" x2=\"495\" y2=\"211\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"300.0\" y=\"234\" font-size=\"12\" text-anchor=\"middle\" fill=\"#172033\">total candles: ___</text>",
        "alt": "Yellow, red, and blue unit bars lead to a three-part whole with green as the remaining part."
      },
      "zh-Hans": {
        "viewBox": "0 0 620 230",
        "svg": "<text x=\"18\" y=\"29\" font-size=\"14\" text-anchor=\"start\" fill=\"#172033\">黄色</text><rect x=\"105\" y=\"10\" width=\"30\" height=\"25\" rx=\"2\" fill=\"#fde68a\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"150\" y=\"29\" font-size=\"12\" text-anchor=\"start\" fill=\"#172033\">1份</text><text x=\"18\" y=\"75\" font-size=\"14\" text-anchor=\"start\" fill=\"#172033\">红色</text><rect x=\"105\" y=\"56\" width=\"30\" height=\"25\" rx=\"2\" fill=\"#fecaca\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"135\" y=\"56\" width=\"30\" height=\"25\" rx=\"2\" fill=\"#fecaca\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"165\" y=\"56\" width=\"30\" height=\"25\" rx=\"2\" fill=\"#fecaca\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"195\" y=\"56\" width=\"30\" height=\"25\" rx=\"2\" fill=\"#fecaca\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"105\" y1=\"93\" x2=\"225\" y2=\"93\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"105\" y1=\"93\" x2=\"105\" y2=\"86\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"225\" y1=\"93\" x2=\"225\" y2=\"86\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"165.0\" y=\"109\" font-size=\"12\" text-anchor=\"middle\" fill=\"#172033\">24</text><text x=\"245\" y=\"75\" font-size=\"12\" text-anchor=\"start\" fill=\"#172033\">4份</text><text x=\"18\" y=\"121\" font-size=\"14\" text-anchor=\"start\" fill=\"#172033\">蓝色</text><rect x=\"105\" y=\"102\" width=\"30\" height=\"25\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"135\" y=\"102\" width=\"30\" height=\"25\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"165\" y=\"102\" width=\"30\" height=\"25\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"195\" y=\"102\" width=\"30\" height=\"25\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"225\" y=\"102\" width=\"30\" height=\"25\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"255\" y=\"102\" width=\"30\" height=\"25\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"285\" y=\"102\" width=\"30\" height=\"25\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"315\" y=\"102\" width=\"30\" height=\"25\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"355\" y=\"121\" font-size=\"12\" text-anchor=\"start\" fill=\"#172033\">8份</text><rect x=\"105\" y=\"165\" width=\"130\" height=\"32\" rx=\"2\" fill=\"#d1fae5\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"235\" y=\"165\" width=\"130\" height=\"32\" rx=\"2\" fill=\"#d1fae5\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"365\" y=\"165\" width=\"130\" height=\"32\" rx=\"2\" fill=\"#bbf7d0\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"235\" y=\"186\" font-size=\"12\" text-anchor=\"middle\" fill=\"#172033\">红+蓝+黄=78</text><text x=\"430\" y=\"186\" font-size=\"13\" text-anchor=\"middle\" fill=\"#172033\">绿色</text><line x1=\"105\" y1=\"218\" x2=\"495\" y2=\"218\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"105\" y1=\"218\" x2=\"105\" y2=\"211\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"495\" y1=\"218\" x2=\"495\" y2=\"211\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"300.0\" y=\"234\" font-size=\"12\" text-anchor=\"middle\" fill=\"#172033\">蜡烛总数：___</text>",
        "alt": "黄、红、蓝的单位条形图连到三等份整体，绿色为剩余部分。"
      }
    }
  },
  {
    "id": 37,
    "topic": "Fractions",
    "question": "There were 2 times as many oranges as apples in a box and 3 times as many pears as apples. When 1/4 of the oranges were eaten, there were 21 oranges left in the box. How many pieces of fruit were there in the box at 1st?",
    "answer": "84 pieces of fruit",
    "model": "unit-bar",
    "hint": "Use the 21 remaining oranges to find the original number of oranges, then express apples and pears in terms of apples.",
    "questionZh": "一个盒子里的橙子数量是苹果的2倍，梨的数量是苹果的3倍。吃掉橙子的1/4后，盒子里还剩21个橙子。开始时盒子里共有多少个水果？",
    "hintZh": "由剩下的21个橙子求原来的橙子数，再用苹果表示苹果和梨的数量。",
    "solution": {
      "en": {
        "strategy": "Find the oranges at 1st, then use units to find the apples and all the fruit.",
        "steps": [
          {
            "title": "Find 1/4 of the oranges",
            "text": "1/4 of the oranges were eaten, so 3/4 were left. 3/4 is 21 oranges. So 1/4 is 21 ÷ 3 = 7."
          },
          {
            "title": "Find the oranges at 1st",
            "text": "All the oranges are 4/4. 4 × 7 = 28 oranges."
          },
          {
            "title": "Draw a model",
            "text": "Apples are 1 unit. Oranges are 2 times apples, so 2 units. Pears are 3 times apples, so 3 units."
          },
          {
            "title": "Find 1 unit",
            "text": "2 units → 28 oranges. 1 unit → 28 ÷ 2 = 14."
          },
          {
            "title": "Find all the fruit",
            "text": "There are 1 + 2 + 3 = 6 units. 6 × 14 = 84 pieces of fruit."
          },
          {
            "title": "Check",
            "text": "Apples 14, oranges 28, pears 42. 14 + 28 + 42 = 84. 28 − 7 = 21 oranges left, which is correct."
          }
        ],
        "answerCheck": "Answer: 84 pieces of fruit."
      },
      "zh-Hans": {
        "strategy": "先求开始时的橙子，再用份数求苹果和全部水果。",
        "steps": [
          {
            "title": "求橙子的1/4",
            "text": "橙子吃掉了1/4，所以剩下3/4。3/4是21个。所以1/4是21 ÷ 3 = 7个。"
          },
          {
            "title": "求开始时的橙子",
            "text": "全部橙子是4/4。4 × 7 = 28个。"
          },
          {
            "title": "画线段图",
            "text": "苹果是1份。橙子是苹果的2倍，所以是2份。梨是苹果的3倍，所以是3份。"
          },
          {
            "title": "求1份",
            "text": "2份 → 28个橙子。1份 → 28 ÷ 2 = 14个。"
          },
          {
            "title": "求全部水果",
            "text": "共1 + 2 + 3 = 6份。6 × 14 = 84个水果。"
          },
          {
            "title": "检查",
            "text": "苹果14个，橙子28个，梨42个。14 + 28 + 42 = 84。28 − 7 = 21个橙子剩下，正确。"
          }
        ],
        "answerCheck": "答案：84个水果。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": null,
      "sourceMethod": "Original printed solution page is unavailable in the supplied PDF; this original bilingual model is based on the local canonical solution and is not reconstructed from a printed method.",
      "en": {
        "viewBox": "0 0 620 230",
        "svg": "<text x=\"20\" y=\"28\" font-size=\"15\" text-anchor=\"start\" fill=\"#172033\">original oranges</text><rect x=\"170\" y=\"10\" width=\"52\" height=\"30\" rx=\"2\" fill=\"#fecaca\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"222\" y=\"10\" width=\"52\" height=\"30\" rx=\"2\" fill=\"#bbf7d0\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"274\" y=\"10\" width=\"52\" height=\"30\" rx=\"2\" fill=\"#bbf7d0\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"326\" y=\"10\" width=\"52\" height=\"30\" rx=\"2\" fill=\"#bbf7d0\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"196\" y=\"58\" font-size=\"12\" text-anchor=\"middle\" fill=\"#172033\">eaten 1/4</text><text x=\"326\" y=\"58\" font-size=\"12\" text-anchor=\"middle\" fill=\"#172033\">left 3/4 = 21</text><text x=\"20\" y=\"112\" font-size=\"14\" text-anchor=\"start\" fill=\"#172033\">apples: 1 unit</text><rect x=\"170\" y=\"92\" width=\"52\" height=\"30\" rx=\"2\" fill=\"#fde68a\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"20\" y=\"158\" font-size=\"14\" text-anchor=\"start\" fill=\"#172033\">oranges: 2 apple-units</text><rect x=\"170\" y=\"138\" width=\"52\" height=\"30\" rx=\"2\" fill=\"#fdba74\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"222\" y=\"138\" width=\"52\" height=\"30\" rx=\"2\" fill=\"#fdba74\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"20\" y=\"204\" font-size=\"14\" text-anchor=\"start\" fill=\"#172033\">pears: 3 apple-units</text><rect x=\"170\" y=\"184\" width=\"52\" height=\"30\" rx=\"2\" fill=\"#c4b5fd\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"222\" y=\"184\" width=\"52\" height=\"30\" rx=\"2\" fill=\"#c4b5fd\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"274\" y=\"184\" width=\"52\" height=\"30\" rx=\"2\" fill=\"#c4b5fd\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"500\" y=\"202\" font-size=\"14\" text-anchor=\"middle\" fill=\"#172033\">fruit at first: ___</text>",
        "alt": "An original bilingual ratio model shows oranges after one quarter is eaten, then apple and pear ratios."
      },
      "zh-Hans": {
        "viewBox": "0 0 620 230",
        "svg": "<text x=\"20\" y=\"28\" font-size=\"15\" text-anchor=\"start\" fill=\"#172033\">原来橙子</text><rect x=\"170\" y=\"10\" width=\"52\" height=\"30\" rx=\"2\" fill=\"#fecaca\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"222\" y=\"10\" width=\"52\" height=\"30\" rx=\"2\" fill=\"#bbf7d0\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"274\" y=\"10\" width=\"52\" height=\"30\" rx=\"2\" fill=\"#bbf7d0\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"326\" y=\"10\" width=\"52\" height=\"30\" rx=\"2\" fill=\"#bbf7d0\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"196\" y=\"58\" font-size=\"12\" text-anchor=\"middle\" fill=\"#172033\">吃掉1/4</text><text x=\"326\" y=\"58\" font-size=\"12\" text-anchor=\"middle\" fill=\"#172033\">剩下3/4=21</text><text x=\"20\" y=\"112\" font-size=\"14\" text-anchor=\"start\" fill=\"#172033\">苹果：1份</text><rect x=\"170\" y=\"92\" width=\"52\" height=\"30\" rx=\"2\" fill=\"#fde68a\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"20\" y=\"158\" font-size=\"14\" text-anchor=\"start\" fill=\"#172033\">橙子：2个苹果份</text><rect x=\"170\" y=\"138\" width=\"52\" height=\"30\" rx=\"2\" fill=\"#fdba74\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"222\" y=\"138\" width=\"52\" height=\"30\" rx=\"2\" fill=\"#fdba74\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"20\" y=\"204\" font-size=\"14\" text-anchor=\"start\" fill=\"#172033\">梨：3个苹果份</text><rect x=\"170\" y=\"184\" width=\"52\" height=\"30\" rx=\"2\" fill=\"#c4b5fd\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"222\" y=\"184\" width=\"52\" height=\"30\" rx=\"2\" fill=\"#c4b5fd\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"274\" y=\"184\" width=\"52\" height=\"30\" rx=\"2\" fill=\"#c4b5fd\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"500\" y=\"202\" font-size=\"14\" text-anchor=\"middle\" fill=\"#172033\">开始时水果数：___</text>",
        "alt": "原创双语比例图显示吃掉四分之一后的橙子，以及苹果和梨的倍数关系。"
      },
      "sourceUnavailable": true
    }
  },
  {
    "id": 38,
    "topic": "Fractions",
    "question": "Elaine had some sweets. When she ate 2/7 of them and gave 36 sweets to her brother, she had 2/7 of the sweets left. How many sweets did she have at 1st?",
    "answer": "84 sweets",
    "model": "bar-change",
    "hint": "Compare the fraction after eating with the fraction finally left. The difference is the 36 sweets given away.",
    "questionZh": "伊莱恩有一些糖。她吃掉其中的2/7，又给弟弟36颗糖后，剩下的糖是原来糖数的2/7。伊莱恩开始时有多少颗糖？",
    "hintZh": "比较吃掉后的分数和最后剩下的分数，两者的差就是送出的36颗糖。",
    "solution": {
      "en": {
        "strategy": "Find the part she gave away, then use units to find all the sweets.",
        "steps": [
          {
            "title": "Draw a model",
            "text": "Draw 1 bar of 7 units for all the sweets. She ate 2 units. 2 units were left."
          },
          {
            "title": "Find the part given away",
            "text": "The rest went to her brother. 7 − 2 − 2 = 3 units. These 3 units are 36 sweets."
          },
          {
            "title": "Find 1 unit",
            "text": "3 units → 36. 1 unit → 36 ÷ 3 = 12."
          },
          {
            "title": "Find the sweets at 1st",
            "text": "All the sweets are 7 units. 7 units → 7 × 12 = 84 sweets."
          },
          {
            "title": "Check",
            "text": "She ate 2 × 12 = 24. 84 − 24 − 36 = 24 left. 24 is 2/7 of 84, which is correct."
          }
        ],
        "answerCheck": "Answer: 84 sweets."
      },
      "zh-Hans": {
        "strategy": "先求给弟弟的部分，再用份数求全部的糖。",
        "steps": [
          {
            "title": "画线段图",
            "text": "画1条线段表示全部的糖，分成7份。她吃了2份，剩下2份。"
          },
          {
            "title": "求给弟弟的部分",
            "text": "其余的给了弟弟。7 − 2 − 2 = 3份。这3份是36颗。"
          },
          {
            "title": "求1份",
            "text": "3份 → 36。1份 → 36 ÷ 3 = 12颗。"
          },
          {
            "title": "求开始时的糖",
            "text": "全部的糖是7份。7份 → 7 × 12 = 84颗。"
          },
          {
            "title": "检查",
            "text": "她吃了2 × 12 = 24颗。84 − 24 − 36 = 24颗剩下。24是84的2/7，正确。"
          }
        ],
        "answerCheck": "答案：84颗糖。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": null,
      "sourceMethod": "Original printed solution page is unavailable in the supplied PDF; this original bilingual model is based on the local canonical solution and is not reconstructed from a printed method.",
      "en": {
        "viewBox": "0 0 620 230",
        "svg": "<text x=\"25\" y=\"28\" font-size=\"15\" text-anchor=\"start\" fill=\"#172033\">original sweets: 7 equal parts</text><rect x=\"90\" y=\"45\" width=\"62\" height=\"32\" rx=\"2\" fill=\"#fecaca\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"152\" y=\"45\" width=\"62\" height=\"32\" rx=\"2\" fill=\"#fecaca\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"214\" y=\"45\" width=\"62\" height=\"32\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"276\" y=\"45\" width=\"62\" height=\"32\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"338\" y=\"45\" width=\"62\" height=\"32\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"400\" y=\"45\" width=\"62\" height=\"32\" rx=\"2\" fill=\"#bbf7d0\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"462\" y=\"45\" width=\"62\" height=\"32\" rx=\"2\" fill=\"#bbf7d0\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"90\" y1=\"100\" x2=\"214\" y2=\"100\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"90\" y1=\"100\" x2=\"90\" y2=\"93\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"214\" y1=\"100\" x2=\"214\" y2=\"93\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"152.0\" y=\"116\" font-size=\"12\" text-anchor=\"middle\" fill=\"#172033\">eaten 2/7</text><line x1=\"214\" y1=\"100\" x2=\"400\" y2=\"100\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"214\" y1=\"100\" x2=\"214\" y2=\"93\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"400\" y1=\"100\" x2=\"400\" y2=\"93\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"307.0\" y=\"116\" font-size=\"12\" text-anchor=\"middle\" fill=\"#172033\">given to brother: 3/7 = 36</text><line x1=\"400\" y1=\"100\" x2=\"524\" y2=\"100\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"400\" y1=\"100\" x2=\"400\" y2=\"93\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"524\" y1=\"100\" x2=\"524\" y2=\"93\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"462.0\" y=\"116\" font-size=\"12\" text-anchor=\"middle\" fill=\"#172033\">finally left: 2/7</text><text x=\"307\" y=\"148\" font-size=\"14\" text-anchor=\"middle\" fill=\"#172033\">1 part = 36 ÷ 3</text><line x1=\"307\" y1=\"158\" x2=\"307\" y2=\"190\" stroke=\"#64748b\" stroke-width=\"1.5\"/><text x=\"307\" y=\"214\" font-size=\"15\" text-anchor=\"middle\" fill=\"#172033\">at first: ___</text>",
        "alt": "A seven-part sweets bar distinguishes eaten, given, and final remaining parts."
      },
      "zh-Hans": {
        "viewBox": "0 0 620 230",
        "svg": "<text x=\"25\" y=\"28\" font-size=\"15\" text-anchor=\"start\" fill=\"#172033\">原来糖果：7等份</text><rect x=\"90\" y=\"45\" width=\"62\" height=\"32\" rx=\"2\" fill=\"#fecaca\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"152\" y=\"45\" width=\"62\" height=\"32\" rx=\"2\" fill=\"#fecaca\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"214\" y=\"45\" width=\"62\" height=\"32\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"276\" y=\"45\" width=\"62\" height=\"32\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"338\" y=\"45\" width=\"62\" height=\"32\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"400\" y=\"45\" width=\"62\" height=\"32\" rx=\"2\" fill=\"#bbf7d0\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"462\" y=\"45\" width=\"62\" height=\"32\" rx=\"2\" fill=\"#bbf7d0\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"90\" y1=\"100\" x2=\"214\" y2=\"100\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"90\" y1=\"100\" x2=\"90\" y2=\"93\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"214\" y1=\"100\" x2=\"214\" y2=\"93\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"152.0\" y=\"116\" font-size=\"12\" text-anchor=\"middle\" fill=\"#172033\">吃掉2/7</text><line x1=\"214\" y1=\"100\" x2=\"400\" y2=\"100\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"214\" y1=\"100\" x2=\"214\" y2=\"93\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"400\" y1=\"100\" x2=\"400\" y2=\"93\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"307.0\" y=\"116\" font-size=\"12\" text-anchor=\"middle\" fill=\"#172033\">给弟弟：3/7=36</text><line x1=\"400\" y1=\"100\" x2=\"524\" y2=\"100\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"400\" y1=\"100\" x2=\"400\" y2=\"93\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"524\" y1=\"100\" x2=\"524\" y2=\"93\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"462.0\" y=\"116\" font-size=\"12\" text-anchor=\"middle\" fill=\"#172033\">最后剩2/7</text><text x=\"307\" y=\"148\" font-size=\"14\" text-anchor=\"middle\" fill=\"#172033\">1份=36÷3</text><line x1=\"307\" y1=\"158\" x2=\"307\" y2=\"190\" stroke=\"#64748b\" stroke-width=\"1.5\"/><text x=\"307\" y=\"214\" font-size=\"15\" text-anchor=\"middle\" fill=\"#172033\">开始时：___</text>",
        "alt": "七等份糖果条区分吃掉、送出和最后剩下的部分。"
      },
      "sourceUnavailable": true
    }
  },
  {
    "id": 39,
    "topic": "Fractions",
    "question": "Jug A contained 3 5/12 L of water. Jug A contained 1 2/3 L less water than jug B. Jug C contained 5/6 L less water than jug B. The water in the 3 jugs was poured into a container. How much water was there in the container in the end?",
    "answer": "12 3/4 L",
    "model": "unit-bar",
    "hint": "1st find jug B by adding its difference to jug A; then find jug C by subtracting from jug B.",
    "questionZh": "A壶装有3 5/12 L水。A壶的水比B壶少1 2/3 L。C壶的水比B壶少5/6 L。把3壶中的水倒入一个容器后，容器里共有多少水？",
    "hintZh": "先把A壶与B壶的差加到A壶，求出B壶；再从B壶减去相差的量，求出C壶。",
    "solution": {
      "en": {
        "strategy": "Find jug B, then jug C, then add the 3 jugs.",
        "steps": [
          {
            "title": "Find jug B",
            "text": "A has 1 2/3 L less than B, so B has more. Add. 2/3 = 8/12. 3 5/12 + 1 8/12 = 4 13/12. 13/12 is more than 1, so carry 1. B = 5 1/12 L."
          },
          {
            "title": "Find jug C",
            "text": "C has 5/6 L less than B, so subtract. 5/6 = 10/12. Rename 1 whole as 12/12, so 5 1/12 = 4 13/12. 4 13/12 − 10/12 = 4 3/12 L."
          },
          {
            "title": "Simplify jug C",
            "text": "3/12 = 1/4. So jug C has 4 1/4 L."
          },
          {
            "title": "Find the total",
            "text": "All 3 jugs go into the container, so add. 3 5/12 + 5 1/12 + 4 3/12 = 12 9/12 = 12 3/4 L."
          },
          {
            "title": "Check",
            "text": "Work backwards. 5 1/12 − 3 5/12 = 1 8/12 = 1 2/3 L, correct. 5 1/12 − 4 3/12 = 10/12 = 5/6 L, correct."
          }
        ],
        "answerCheck": "Answer: 12 3/4 L."
      },
      "zh-Hans": {
        "strategy": "先求B壶，再求C壶，最后把3壶相加。",
        "steps": [
          {
            "title": "求B壶",
            "text": "A壶比B壶少1 2/3 L，所以B壶多，用加法。2/3 = 8/12。3 5/12 + 1 8/12 = 4 13/12。13/12比1大，所以进1。B = 5 1/12 L。"
          },
          {
            "title": "求C壶",
            "text": "C壶比B壶少5/6 L，所以用减法。5/6 = 10/12。把1个整体换成12/12，所以5 1/12 = 4 13/12。4 13/12 − 10/12 = 4 3/12 L。"
          },
          {
            "title": "化简C壶",
            "text": "3/12 = 1/4。所以C壶有4 1/4 L。"
          },
          {
            "title": "求总量",
            "text": "3壶的水都倒入容器，所以相加。3 5/12 + 5 1/12 + 4 3/12 = 12 9/12 = 12 3/4 L。"
          },
          {
            "title": "检查",
            "text": "倒过来算。5 1/12 − 3 5/12 = 1 8/12 = 1 2/3 L，正确。5 1/12 − 4 3/12 = 10/12 = 5/6 L，正确。"
          }
        ],
        "answerCheck": "答案：12 3/4 L。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": null,
      "sourceMethod": "Original printed solution page is unavailable in the supplied PDF; this original bilingual model is based on the local canonical solution and is not reconstructed from a printed method.",
      "en": {
        "viewBox": "0 0 620 230",
        "svg": "<text x=\"25\" y=\"35\" font-size=\"15\" text-anchor=\"start\" fill=\"#172033\">jug A</text><rect x=\"115\" y=\"15\" width=\"205\" height=\"26\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"218\" y=\"34\" font-size=\"13\" text-anchor=\"middle\" fill=\"#172033\">3 5/12 L</text><text x=\"25\" y=\"90\" font-size=\"15\" text-anchor=\"start\" fill=\"#172033\">jug B</text><rect x=\"115\" y=\"70\" width=\"305\" height=\"26\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"320\" y=\"70\" width=\"100\" height=\"26\" rx=\"2\" fill=\"#fde68a\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"370\" y=\"62\" font-size=\"12\" text-anchor=\"middle\" fill=\"#172033\">+ 1 2/3 L</text><text x=\"268\" y=\"89\" font-size=\"13\" text-anchor=\"middle\" fill=\"#172033\">5 1/12 L</text><text x=\"25\" y=\"145\" font-size=\"15\" text-anchor=\"start\" fill=\"#172033\">jug C</text><rect x=\"115\" y=\"125\" width=\"255\" height=\"26\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"370\" y=\"125\" width=\"50\" height=\"26\" rx=\"2\" fill=\"#f1f5f9\" stroke=\"#64748b\" stroke-width=\"1.5\"/><text x=\"395\" y=\"117\" font-size=\"12\" text-anchor=\"middle\" fill=\"#172033\">− 5/6 L</text><text x=\"242\" y=\"144\" font-size=\"13\" text-anchor=\"middle\" fill=\"#172033\">4 1/4 L</text><line x1=\"115\" y1=\"180\" x2=\"420\" y2=\"180\" stroke=\"#64748b\" stroke-width=\"1.5\"/><text x=\"267\" y=\"210\" font-size=\"14\" text-anchor=\"middle\" fill=\"#172033\">pour A + B + C → container total: ___</text>",
        "alt": "Three water bars show jug B from jug A and jug C from jug B, with the combined total left blank."
      },
      "zh-Hans": {
        "viewBox": "0 0 620 230",
        "svg": "<text x=\"25\" y=\"35\" font-size=\"15\" text-anchor=\"start\" fill=\"#172033\">A壶</text><rect x=\"115\" y=\"15\" width=\"205\" height=\"26\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"218\" y=\"34\" font-size=\"13\" text-anchor=\"middle\" fill=\"#172033\">3 5/12 L</text><text x=\"25\" y=\"90\" font-size=\"15\" text-anchor=\"start\" fill=\"#172033\">B壶</text><rect x=\"115\" y=\"70\" width=\"305\" height=\"26\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"320\" y=\"70\" width=\"100\" height=\"26\" rx=\"2\" fill=\"#fde68a\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"370\" y=\"62\" font-size=\"12\" text-anchor=\"middle\" fill=\"#172033\">+1 2/3 L</text><text x=\"268\" y=\"89\" font-size=\"13\" text-anchor=\"middle\" fill=\"#172033\">5 1/12 L</text><text x=\"25\" y=\"145\" font-size=\"15\" text-anchor=\"start\" fill=\"#172033\">C壶</text><rect x=\"115\" y=\"125\" width=\"255\" height=\"26\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"370\" y=\"125\" width=\"50\" height=\"26\" rx=\"2\" fill=\"#f1f5f9\" stroke=\"#64748b\" stroke-width=\"1.5\"/><text x=\"395\" y=\"117\" font-size=\"12\" text-anchor=\"middle\" fill=\"#172033\">−5/6 L</text><text x=\"242\" y=\"144\" font-size=\"13\" text-anchor=\"middle\" fill=\"#172033\">4 1/4 L</text><line x1=\"115\" y1=\"180\" x2=\"420\" y2=\"180\" stroke=\"#64748b\" stroke-width=\"1.5\"/><text x=\"267\" y=\"210\" font-size=\"14\" text-anchor=\"middle\" fill=\"#172033\">倒入A+B+C → 容器总水量：___</text>",
        "alt": "三条水量图由A壶求B壶、由B壶求C壶，合计留空。"
      },
      "sourceUnavailable": true
    }
  },
  {
    "id": 40,
    "topic": "Fractions",
    "question": "Mrs Crawford baked some pies. She gave 1/3 of them to her neighbour. She then gave 5/12 of the remainder to a children's home. The rest of the pies were packed into 25 boxes with 14 pies in each box. How many pies did Mrs Crawford bake altogether?",
    "answer": "900 pies",
    "model": "fraction-of-remainder",
    "hint": "The packed pies are 25 × 14. Work backwards: after giving 1/3 away, 2/3 remains, and then 7/12 of that remainder is packed.",
    "questionZh": "克劳福德太太烤了一些派。她把其中的1/3给了邻居，然后把剩余派的5/12给了一所儿童之家。其余的派装入25个盒子，每盒14个。克劳福德太太一共烤了多少个派？",
    "hintZh": "装盒的派有25 × 14个。倒推：送出1/3后剩下2/3，再送出5/12后，剩余部分的7/12被装盒。",
    "solution": {
      "en": {
        "strategy": "Find the pies in boxes, use units to find 1/3 of the pies, then find all the pies.",
        "steps": [
          {
            "title": "Find the pies in boxes",
            "text": "25 boxes with 14 pies each, so multiply. 25 × 14 = 350 pies."
          },
          {
            "title": "Draw a model",
            "text": "1/3 = 6/18. So draw 18 units. The neighbour gets 6 units. The remainder is 18 − 6 = 12 units."
          },
          {
            "title": "Split the remainder",
            "text": "The children's home gets 5/12 of the 12 units, so 5 units. The boxes hold 12 − 5 = 7 units."
          },
          {
            "title": "Find 1/3 of the pies",
            "text": "7 units → 350. 1 unit → 350 ÷ 7 = 50. The neighbour's 1/3 is 6 units → 6 × 50 = 300."
          },
          {
            "title": "Find all the pies",
            "text": "1/3 of the pies is 300. So all the pies are 3 × 300 = 900."
          },
          {
            "title": "Check",
            "text": "Neighbour 300, children's home 5 × 50 = 250, boxes 350. 300 + 250 + 350 = 900, which is correct."
          }
        ],
        "answerCheck": "Answer: 900 pies."
      },
      "zh-Hans": {
        "strategy": "先求装盒的派，再用份数求派的1/3，最后求全部的派。",
        "steps": [
          {
            "title": "求装盒的派",
            "text": "25个盒子，每盒14个，所以用乘法。25 × 14 = 350个。"
          },
          {
            "title": "画线段图",
            "text": "1/3 = 6/18。所以画18份。邻居得到6份。剩余18 − 6 = 12份。"
          },
          {
            "title": "分剩余的派",
            "text": "儿童之家得到12份的5/12，就是5份。盒子里装12 − 5 = 7份。"
          },
          {
            "title": "求派的1/3",
            "text": "7份 → 350。1份 → 350 ÷ 7 = 50。邻居的1/3是6份 → 6 × 50 = 300个。"
          },
          {
            "title": "求全部的派",
            "text": "派的1/3是300个。所以全部是3 × 300 = 900个。"
          },
          {
            "title": "检查",
            "text": "邻居300个，儿童之家5 × 50 = 250个，盒子350个。300 + 250 + 350 = 900，正确。"
          }
        ],
        "answerCheck": "答案：900个派。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 53,
      "sourceMethod": "Printed solution converts the two successive fractions into an 18-unit bar, identifies the 7 packed units, then recovers one third before tripling it. No discrepancy noted.",
      "en": {
        "viewBox": "0 0 620 230",
        "svg": "<text x=\"20\" y=\"28\" font-size=\"15\" text-anchor=\"start\" fill=\"#172033\">whole baked pies: 18 equal units</text><rect x=\"36\" y=\"48\" width=\"29\" height=\"28\" rx=\"2\" fill=\"#fde68a\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"65\" y=\"48\" width=\"29\" height=\"28\" rx=\"2\" fill=\"#fde68a\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"94\" y=\"48\" width=\"29\" height=\"28\" rx=\"2\" fill=\"#fde68a\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"123\" y=\"48\" width=\"29\" height=\"28\" rx=\"2\" fill=\"#fde68a\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"152\" y=\"48\" width=\"29\" height=\"28\" rx=\"2\" fill=\"#fde68a\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"181\" y=\"48\" width=\"29\" height=\"28\" rx=\"2\" fill=\"#fde68a\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"210\" y=\"48\" width=\"29\" height=\"28\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"239\" y=\"48\" width=\"29\" height=\"28\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"268\" y=\"48\" width=\"29\" height=\"28\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"297\" y=\"48\" width=\"29\" height=\"28\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"326\" y=\"48\" width=\"29\" height=\"28\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"355\" y=\"48\" width=\"29\" height=\"28\" rx=\"2\" fill=\"#bbf7d0\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"384\" y=\"48\" width=\"29\" height=\"28\" rx=\"2\" fill=\"#bbf7d0\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"413\" y=\"48\" width=\"29\" height=\"28\" rx=\"2\" fill=\"#bbf7d0\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"442\" y=\"48\" width=\"29\" height=\"28\" rx=\"2\" fill=\"#bbf7d0\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"471\" y=\"48\" width=\"29\" height=\"28\" rx=\"2\" fill=\"#bbf7d0\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"500\" y=\"48\" width=\"29\" height=\"28\" rx=\"2\" fill=\"#bbf7d0\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"529\" y=\"48\" width=\"29\" height=\"28\" rx=\"2\" fill=\"#bbf7d0\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"36\" y1=\"100\" x2=\"210\" y2=\"100\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"36\" y1=\"100\" x2=\"36\" y2=\"93\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"210\" y1=\"100\" x2=\"210\" y2=\"93\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"123.0\" y=\"116\" font-size=\"12\" text-anchor=\"middle\" fill=\"#172033\">neighbour = 1/3</text><line x1=\"210\" y1=\"100\" x2=\"355\" y2=\"100\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"210\" y1=\"100\" x2=\"210\" y2=\"93\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"355\" y1=\"100\" x2=\"355\" y2=\"93\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"282.5\" y=\"116\" font-size=\"12\" text-anchor=\"middle\" fill=\"#172033\">children’s home</text><line x1=\"355\" y1=\"100\" x2=\"558\" y2=\"100\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"355\" y1=\"100\" x2=\"355\" y2=\"93\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"558\" y1=\"100\" x2=\"558\" y2=\"93\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"456.5\" y=\"116\" font-size=\"12\" text-anchor=\"middle\" fill=\"#172033\">7 packed units</text><text x=\"456\" y=\"40\" font-size=\"12\" text-anchor=\"middle\" fill=\"#172033\">packed: 25 × 14 = 350</text><text x=\"300\" y=\"160\" font-size=\"15\" text-anchor=\"middle\" fill=\"#172033\">total pies: ___</text>",
        "alt": "An eighteen-unit pie bar partitions neighbour, children’s home, and packed pies."
      },
      "zh-Hans": {
        "viewBox": "0 0 620 230",
        "svg": "<text x=\"20\" y=\"28\" font-size=\"15\" text-anchor=\"start\" fill=\"#172033\">烤派总数：18等份</text><rect x=\"36\" y=\"48\" width=\"29\" height=\"28\" rx=\"2\" fill=\"#fde68a\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"65\" y=\"48\" width=\"29\" height=\"28\" rx=\"2\" fill=\"#fde68a\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"94\" y=\"48\" width=\"29\" height=\"28\" rx=\"2\" fill=\"#fde68a\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"123\" y=\"48\" width=\"29\" height=\"28\" rx=\"2\" fill=\"#fde68a\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"152\" y=\"48\" width=\"29\" height=\"28\" rx=\"2\" fill=\"#fde68a\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"181\" y=\"48\" width=\"29\" height=\"28\" rx=\"2\" fill=\"#fde68a\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"210\" y=\"48\" width=\"29\" height=\"28\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"239\" y=\"48\" width=\"29\" height=\"28\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"268\" y=\"48\" width=\"29\" height=\"28\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"297\" y=\"48\" width=\"29\" height=\"28\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"326\" y=\"48\" width=\"29\" height=\"28\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"355\" y=\"48\" width=\"29\" height=\"28\" rx=\"2\" fill=\"#bbf7d0\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"384\" y=\"48\" width=\"29\" height=\"28\" rx=\"2\" fill=\"#bbf7d0\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"413\" y=\"48\" width=\"29\" height=\"28\" rx=\"2\" fill=\"#bbf7d0\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"442\" y=\"48\" width=\"29\" height=\"28\" rx=\"2\" fill=\"#bbf7d0\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"471\" y=\"48\" width=\"29\" height=\"28\" rx=\"2\" fill=\"#bbf7d0\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"500\" y=\"48\" width=\"29\" height=\"28\" rx=\"2\" fill=\"#bbf7d0\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"529\" y=\"48\" width=\"29\" height=\"28\" rx=\"2\" fill=\"#bbf7d0\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"36\" y1=\"100\" x2=\"210\" y2=\"100\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"36\" y1=\"100\" x2=\"36\" y2=\"93\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"210\" y1=\"100\" x2=\"210\" y2=\"93\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"123.0\" y=\"116\" font-size=\"12\" text-anchor=\"middle\" fill=\"#172033\">邻居=1/3</text><line x1=\"210\" y1=\"100\" x2=\"355\" y2=\"100\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"210\" y1=\"100\" x2=\"210\" y2=\"93\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"355\" y1=\"100\" x2=\"355\" y2=\"93\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"282.5\" y=\"116\" font-size=\"12\" text-anchor=\"middle\" fill=\"#172033\">儿童之家</text><line x1=\"355\" y1=\"100\" x2=\"558\" y2=\"100\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"355\" y1=\"100\" x2=\"355\" y2=\"93\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"558\" y1=\"100\" x2=\"558\" y2=\"93\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"456.5\" y=\"116\" font-size=\"12\" text-anchor=\"middle\" fill=\"#172033\">装盒7份</text><text x=\"456\" y=\"40\" font-size=\"12\" text-anchor=\"middle\" fill=\"#172033\">装盒：25×14=350</text><text x=\"300\" y=\"160\" font-size=\"15\" text-anchor=\"middle\" fill=\"#172033\">派总数：___</text>",
        "alt": "18等份派条分出邻居、儿童之家和装盒部分。"
      }
    }
  },
  {
    "id": 41,
    "topic": "Fractions",
    "question": "Sandy spent 3/5 of her money in a toy shop on a teddy bear for $38 and a toy train for $46. The remaining money was then spent on 5 similar books. How much did each book cost?",
    "answer": "$11.20",
    "model": "money-units",
    "hint": "The teddy bear and train together represent 3/5 of Sandy's money. Find the remaining 2/5, then share it equally among 5 books.",
    "questionZh": "桑迪在玩具店花掉自己钱的3/5，买了一只$38的泰迪熊和一列$46的玩具火车。剩余的钱买了5本相同的书。每本书多少钱？",
    "hintZh": "泰迪熊和玩具火车的总价代表桑迪钱的3/5。先求剩余的2/5，再平均分给5本书。",
    "solution": {
      "en": {
        "strategy": "Find what Sandy spent in the toy shop, use units to find the money left, then share it among the books.",
        "steps": [
          {
            "title": "Find the toy shop spending",
            "text": "She bought a teddy bear and a toy train, so add. $38 + $46 = $84."
          },
          {
            "title": "Draw a model",
            "text": "Draw 1 bar of 5 units for her money. $84 is 3/5, so it is 3 units. The books are the other 2 units."
          },
          {
            "title": "Find the money left",
            "text": "3 units → $84. 1 unit → $84 ÷ 3 = $28. 2 units → 2 × $28 = $56."
          },
          {
            "title": "Find each book",
            "text": "$56 bought 5 similar books, so divide. $56 ÷ 5 = $11.20."
          },
          {
            "title": "Check",
            "text": "Her money is 5 × $28 = $140. 3/5 of $140 is $84. 5 × $11.20 = $56, and $84 + $56 = $140."
          }
        ],
        "answerCheck": "Answer: $11.20."
      },
      "zh-Hans": {
        "strategy": "先求桑迪在玩具店花的钱，再用份数求剩余的钱，最后分给每本书。",
        "steps": [
          {
            "title": "求在玩具店花的钱",
            "text": "她买了泰迪熊和玩具火车，所以相加。$38 + $46 = $84。"
          },
          {
            "title": "画线段图",
            "text": "画1条线段表示她的钱，分成5份。$84是3/5，所以是3份。书是另外的2份。"
          },
          {
            "title": "求剩余的钱",
            "text": "3份 → $84。1份 → $84 ÷ 3 = $28。2份 → 2 × $28 = $56。"
          },
          {
            "title": "求每本书",
            "text": "$56买了5本相同的书，所以用除法。$56 ÷ 5 = $11.20。"
          },
          {
            "title": "检查",
            "text": "她的钱是5 × $28 = $140。$140的3/5是$84。5 × $11.20 = $56，$84 + $56 = $140。"
          }
        ],
        "answerCheck": "答案：每本$11.20。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 53,
      "sourceMethod": "Printed solution models the money as 5 equal units: the first 3 are the toy-shop spending, while the last 2 are split into five book shares. No discrepancy noted.",
      "en": {
        "viewBox": "0 0 620 230",
        "svg": "<text x=\"20\" y=\"27\" font-size=\"15\" text-anchor=\"start\" fill=\"#172033\">Sandy’s money: 5 equal units</text><rect x=\"45\" y=\"48\" width=\"90\" height=\"34\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"135\" y=\"48\" width=\"90\" height=\"34\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"225\" y=\"48\" width=\"90\" height=\"34\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"315\" y=\"48\" width=\"90\" height=\"34\" rx=\"2\" fill=\"#d1fae5\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"405\" y=\"48\" width=\"90\" height=\"34\" rx=\"2\" fill=\"#d1fae5\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"45\" y1=\"102\" x2=\"315\" y2=\"102\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"45\" y1=\"102\" x2=\"45\" y2=\"95\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"315\" y1=\"102\" x2=\"315\" y2=\"95\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"180.0\" y=\"118\" font-size=\"12\" text-anchor=\"middle\" fill=\"#172033\">toy shop: $38 + $46 = $84</text><text x=\"180\" y=\"42\" font-size=\"12\" text-anchor=\"middle\" fill=\"#172033\">3 units</text><line x1=\"315\" y1=\"102\" x2=\"495\" y2=\"102\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"315\" y1=\"102\" x2=\"315\" y2=\"95\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"495\" y1=\"102\" x2=\"495\" y2=\"95\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"405.0\" y=\"118\" font-size=\"12\" text-anchor=\"middle\" fill=\"#172033\">books: $56</text><rect x=\"315\" y=\"135\" width=\"36\" height=\"28\" rx=\"2\" fill=\"#d1fae5\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"333.0\" y=\"154\" font-size=\"11\" text-anchor=\"middle\" fill=\"#172033\">b</text><rect x=\"351\" y=\"135\" width=\"36\" height=\"28\" rx=\"2\" fill=\"#d1fae5\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"369.0\" y=\"154\" font-size=\"11\" text-anchor=\"middle\" fill=\"#172033\">b</text><rect x=\"387\" y=\"135\" width=\"36\" height=\"28\" rx=\"2\" fill=\"#d1fae5\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"405.0\" y=\"154\" font-size=\"11\" text-anchor=\"middle\" fill=\"#172033\">b</text><rect x=\"423\" y=\"135\" width=\"36\" height=\"28\" rx=\"2\" fill=\"#d1fae5\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"441.0\" y=\"154\" font-size=\"11\" text-anchor=\"middle\" fill=\"#172033\">b</text><rect x=\"459\" y=\"135\" width=\"36\" height=\"28\" rx=\"2\" fill=\"#d1fae5\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"477.0\" y=\"154\" font-size=\"11\" text-anchor=\"middle\" fill=\"#172033\">b</text><text x=\"405\" y=\"125\" font-size=\"12\" text-anchor=\"middle\" fill=\"#172033\">5 equal book shares</text><text x=\"170\" y=\"160\" font-size=\"13\" text-anchor=\"middle\" fill=\"#172033\">1 unit = $28</text><text x=\"405\" y=\"205\" font-size=\"15\" text-anchor=\"middle\" fill=\"#172033\">one book: ___</text>",
        "alt": "A five-unit money bar separates toy spending and the equal book shares."
      },
      "zh-Hans": {
        "viewBox": "0 0 620 230",
        "svg": "<text x=\"20\" y=\"27\" font-size=\"15\" text-anchor=\"start\" fill=\"#172033\">桑迪的钱：5等份</text><rect x=\"45\" y=\"48\" width=\"90\" height=\"34\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"135\" y=\"48\" width=\"90\" height=\"34\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"225\" y=\"48\" width=\"90\" height=\"34\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"315\" y=\"48\" width=\"90\" height=\"34\" rx=\"2\" fill=\"#d1fae5\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"405\" y=\"48\" width=\"90\" height=\"34\" rx=\"2\" fill=\"#d1fae5\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"45\" y1=\"102\" x2=\"315\" y2=\"102\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"45\" y1=\"102\" x2=\"45\" y2=\"95\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"315\" y1=\"102\" x2=\"315\" y2=\"95\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"180.0\" y=\"118\" font-size=\"12\" text-anchor=\"middle\" fill=\"#172033\">玩具店：$38+$46=$84</text><text x=\"180\" y=\"42\" font-size=\"12\" text-anchor=\"middle\" fill=\"#172033\">3份</text><line x1=\"315\" y1=\"102\" x2=\"495\" y2=\"102\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"315\" y1=\"102\" x2=\"315\" y2=\"95\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"495\" y1=\"102\" x2=\"495\" y2=\"95\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"405.0\" y=\"118\" font-size=\"12\" text-anchor=\"middle\" fill=\"#172033\">买书：$56</text><rect x=\"315\" y=\"135\" width=\"36\" height=\"28\" rx=\"2\" fill=\"#d1fae5\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"333.0\" y=\"154\" font-size=\"11\" text-anchor=\"middle\" fill=\"#172033\">b</text><rect x=\"351\" y=\"135\" width=\"36\" height=\"28\" rx=\"2\" fill=\"#d1fae5\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"369.0\" y=\"154\" font-size=\"11\" text-anchor=\"middle\" fill=\"#172033\">b</text><rect x=\"387\" y=\"135\" width=\"36\" height=\"28\" rx=\"2\" fill=\"#d1fae5\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"405.0\" y=\"154\" font-size=\"11\" text-anchor=\"middle\" fill=\"#172033\">b</text><rect x=\"423\" y=\"135\" width=\"36\" height=\"28\" rx=\"2\" fill=\"#d1fae5\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"441.0\" y=\"154\" font-size=\"11\" text-anchor=\"middle\" fill=\"#172033\">b</text><rect x=\"459\" y=\"135\" width=\"36\" height=\"28\" rx=\"2\" fill=\"#d1fae5\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"477.0\" y=\"154\" font-size=\"11\" text-anchor=\"middle\" fill=\"#172033\">b</text><text x=\"405\" y=\"125\" font-size=\"12\" text-anchor=\"middle\" fill=\"#172033\">5个相等书份</text><text x=\"170\" y=\"160\" font-size=\"13\" text-anchor=\"middle\" fill=\"#172033\">1份=$28</text><text x=\"405\" y=\"205\" font-size=\"15\" text-anchor=\"middle\" fill=\"#172033\">每本书：___</text>",
        "alt": "5等份钱数条分出玩具花费和相等的图书份额。"
      }
    }
  },
  {
    "id": 42,
    "topic": "Fractions",
    "question": "Jeff sold 120 oranges on Friday. He sold 100 fewer oranges on Friday than on Saturday. The number of oranges he sold on Sunday was 3 times the number he sold on Friday. If he had 2/7 of the oranges left, how many oranges did he have at 1st?",
    "answer": "980 oranges",
    "model": "fraction-of-remainder",
    "hint": "Find sales for Friday, Saturday, and Sunday 1st. These sales make up 5/7 of the original number.",
    "questionZh": "杰夫星期五卖出120个橙子。他星期五比星期六少卖100个橙子。星期日卖出的橙子数量是星期五的3倍。若他还剩原来橙子的2/7，他开始时有多少个橙子？",
    "hintZh": "先求星期五、星期六和星期日各卖出的数量。这些卖出的橙子占原来总数的5/7。",
    "solution": {
      "en": {
        "strategy": "Find the oranges sold on the 3 days, then use units to find the oranges at 1st.",
        "steps": [
          {
            "title": "Find each day",
            "text": "Friday was 100 fewer than Saturday. So Saturday = 120 + 100 = 220. Sunday = 3 × 120 = 360."
          },
          {
            "title": "Find the total sold",
            "text": "The model has 5 bars of 120 and 1 bar of 100. 5 × 120 = 600. 600 + 100 = 700 oranges."
          },
          {
            "title": "Draw another model",
            "text": "2/7 were left, so draw 7 units. 7 − 2 = 5 units were sold. 5 units → 700."
          },
          {
            "title": "Find the oranges at 1st",
            "text": "1 unit → 700 ÷ 5 = 140. 7 units → 7 × 140 = 980 oranges."
          },
          {
            "title": "Check",
            "text": "Left = 2 × 140 = 280. 700 + 280 = 980. 280 is 2/7 of 980, which is correct."
          }
        ],
        "answerCheck": "Answer: 980 oranges."
      },
      "zh-Hans": {
        "strategy": "先求3天卖出的橙子，再用份数求开始时的橙子。",
        "steps": [
          {
            "title": "求每天卖出的数量",
            "text": "星期五比星期六少100个。所以星期六 = 120 + 100 = 220个。星期日 = 3 × 120 = 360个。"
          },
          {
            "title": "求卖出的总数",
            "text": "图中有5段120和1段100。5 × 120 = 600。600 + 100 = 700个。"
          },
          {
            "title": "再画1个线段图",
            "text": "剩下2/7，所以画7份。卖出7 − 2 = 5份。5份 → 700。"
          },
          {
            "title": "求开始时的橙子",
            "text": "1份 → 700 ÷ 5 = 140。7份 → 7 × 140 = 980个。"
          },
          {
            "title": "检查",
            "text": "剩下 = 2 × 140 = 280个。700 + 280 = 980。280是980的2/7，正确。"
          }
        ],
        "answerCheck": "答案：980个橙子。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 53,
      "sourceMethod": "Printed solution first uses day-by-day bars to total sales, then places that total on the 5 sold units of a 7-unit whole. No discrepancy noted.",
      "en": {
        "viewBox": "0 0 620 230",
        "svg": "<text x=\"15\" y=\"32\" font-size=\"14\" text-anchor=\"start\" fill=\"#172033\">Fri</text><rect x=\"70\" y=\"12\" width=\"48\" height=\"25\" rx=\"2\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"94.0\" y=\"31\" font-size=\"11\" text-anchor=\"middle\" fill=\"#172033\">120</text><text x=\"15\" y=\"72\" font-size=\"14\" text-anchor=\"start\" fill=\"#172033\">Sat</text><rect x=\"70\" y=\"52\" width=\"48\" height=\"25\" rx=\"2\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"94.0\" y=\"71\" font-size=\"11\" text-anchor=\"middle\" fill=\"#172033\">120</text><rect x=\"118\" y=\"52\" width=\"40\" height=\"25\" rx=\"2\" fill=\"#fde68a\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"138\" y=\"70\" font-size=\"11\" text-anchor=\"middle\" fill=\"#172033\">+100</text><text x=\"15\" y=\"112\" font-size=\"14\" text-anchor=\"start\" fill=\"#172033\">Sun</text><rect x=\"70\" y=\"92\" width=\"48\" height=\"25\" rx=\"2\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"94.0\" y=\"111\" font-size=\"11\" text-anchor=\"middle\" fill=\"#172033\">120</text><rect x=\"118\" y=\"92\" width=\"48\" height=\"25\" rx=\"2\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"142.0\" y=\"111\" font-size=\"11\" text-anchor=\"middle\" fill=\"#172033\">120</text><rect x=\"166\" y=\"92\" width=\"48\" height=\"25\" rx=\"2\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"190.0\" y=\"111\" font-size=\"11\" text-anchor=\"middle\" fill=\"#172033\">120</text><text x=\"360\" y=\"106\" font-size=\"13\" text-anchor=\"middle\" fill=\"#172033\">3-day sales = 700</text><rect x=\"100\" y=\"150\" width=\"55\" height=\"30\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"155\" y=\"150\" width=\"55\" height=\"30\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"210\" y=\"150\" width=\"55\" height=\"30\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"265\" y=\"150\" width=\"55\" height=\"30\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"320\" y=\"150\" width=\"55\" height=\"30\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"375\" y=\"150\" width=\"55\" height=\"30\" rx=\"2\" fill=\"#f1f5f9\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"430\" y=\"150\" width=\"55\" height=\"30\" rx=\"2\" fill=\"#f1f5f9\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"100\" y1=\"198\" x2=\"375\" y2=\"198\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"100\" y1=\"198\" x2=\"100\" y2=\"191\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"375\" y1=\"198\" x2=\"375\" y2=\"191\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"237.5\" y=\"214\" font-size=\"12\" text-anchor=\"middle\" fill=\"#172033\">sold: 5/7</text><line x1=\"375\" y1=\"198\" x2=\"485\" y2=\"198\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"375\" y1=\"198\" x2=\"375\" y2=\"191\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"485\" y1=\"198\" x2=\"485\" y2=\"191\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"430.0\" y=\"214\" font-size=\"12\" text-anchor=\"middle\" fill=\"#172033\">unsold: 2/7</text><text x=\"295\" y=\"226\" font-size=\"14\" text-anchor=\"middle\" fill=\"#172033\">oranges at first: ___</text>",
        "alt": "Daily sales bars feed into a seven-part sold-versus-unsold bar."
      },
      "zh-Hans": {
        "viewBox": "0 0 620 230",
        "svg": "<text x=\"15\" y=\"32\" font-size=\"14\" text-anchor=\"start\" fill=\"#172033\">周五</text><rect x=\"70\" y=\"12\" width=\"48\" height=\"25\" rx=\"2\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"94.0\" y=\"31\" font-size=\"11\" text-anchor=\"middle\" fill=\"#172033\">120</text><text x=\"15\" y=\"72\" font-size=\"14\" text-anchor=\"start\" fill=\"#172033\">周六</text><rect x=\"70\" y=\"52\" width=\"48\" height=\"25\" rx=\"2\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"94.0\" y=\"71\" font-size=\"11\" text-anchor=\"middle\" fill=\"#172033\">120</text><rect x=\"118\" y=\"52\" width=\"40\" height=\"25\" rx=\"2\" fill=\"#fde68a\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"138\" y=\"70\" font-size=\"11\" text-anchor=\"middle\" fill=\"#172033\">+100</text><text x=\"15\" y=\"112\" font-size=\"14\" text-anchor=\"start\" fill=\"#172033\">周日</text><rect x=\"70\" y=\"92\" width=\"48\" height=\"25\" rx=\"2\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"94.0\" y=\"111\" font-size=\"11\" text-anchor=\"middle\" fill=\"#172033\">120</text><rect x=\"118\" y=\"92\" width=\"48\" height=\"25\" rx=\"2\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"142.0\" y=\"111\" font-size=\"11\" text-anchor=\"middle\" fill=\"#172033\">120</text><rect x=\"166\" y=\"92\" width=\"48\" height=\"25\" rx=\"2\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"190.0\" y=\"111\" font-size=\"11\" text-anchor=\"middle\" fill=\"#172033\">120</text><text x=\"360\" y=\"106\" font-size=\"13\" text-anchor=\"middle\" fill=\"#172033\">三天售出=700</text><rect x=\"100\" y=\"150\" width=\"55\" height=\"30\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"155\" y=\"150\" width=\"55\" height=\"30\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"210\" y=\"150\" width=\"55\" height=\"30\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"265\" y=\"150\" width=\"55\" height=\"30\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"320\" y=\"150\" width=\"55\" height=\"30\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"375\" y=\"150\" width=\"55\" height=\"30\" rx=\"2\" fill=\"#f1f5f9\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"430\" y=\"150\" width=\"55\" height=\"30\" rx=\"2\" fill=\"#f1f5f9\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"100\" y1=\"198\" x2=\"375\" y2=\"198\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"100\" y1=\"198\" x2=\"100\" y2=\"191\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"375\" y1=\"198\" x2=\"375\" y2=\"191\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"237.5\" y=\"214\" font-size=\"12\" text-anchor=\"middle\" fill=\"#172033\">已售：5/7</text><line x1=\"375\" y1=\"198\" x2=\"485\" y2=\"198\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"375\" y1=\"198\" x2=\"375\" y2=\"191\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"485\" y1=\"198\" x2=\"485\" y2=\"191\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"430.0\" y=\"214\" font-size=\"12\" text-anchor=\"middle\" fill=\"#172033\">未售：2/7</text><text x=\"295\" y=\"226\" font-size=\"14\" text-anchor=\"middle\" fill=\"#172033\">开始时橙子：___</text>",
        "alt": "每天销售条形图连到七等份已售与未售图。"
      }
    }
  },
  {
    "id": 43,
    "topic": "Fractions",
    "question": "There were 120 more eggs in box A than in box B. There were 2/3 as many eggs in box C as in box B. When 1/2 of the eggs in box B were sold, there were 222 eggs left in box B. How many eggs were there altogether?",
    "answer": "1304 eggs",
    "model": "unit-bar",
    "hint": "Double the 222 eggs to find box B before any were sold. Use that to calculate boxes A and C.",
    "questionZh": "A盒比B盒多120个鸡蛋。C盒的鸡蛋数量是B盒的2/3。当B盒鸡蛋卖出1/2后，B盒剩222个鸡蛋。3个盒子原来一共有多少个鸡蛋？",
    "hintZh": "把222个鸡蛋乘以2，求出卖出前B盒的数量。再利用它计算A盒和C盒。",
    "solution": {
      "en": {
        "strategy": "Draw box B as 6 units, find 1 unit, then add up the 3 boxes.",
        "steps": [
          {
            "title": "Draw a model",
            "text": "Box B is 6 units. Box C is 2/3 of B, so C is 4 units. Box A is 6 units and 120 more."
          },
          {
            "title": "Find 1 unit",
            "text": "1/2 of box B was sold, so 3 units were left. 3 units → 222. 1 unit → 222 ÷ 3 = 74."
          },
          {
            "title": "Find all the units",
            "text": "6 + 6 + 4 = 16 units. 16 × 74 = 1184 eggs."
          },
          {
            "title": "Add the extra",
            "text": "Box A also has 120 more. 1184 + 120 = 1304 eggs."
          },
          {
            "title": "Check",
            "text": "B = 6 × 74 = 444, and 1/2 of 444 is 222. A = 444 + 120 = 564. C = 4 × 74 = 296. 564 + 444 + 296 = 1304."
          }
        ],
        "answerCheck": "Answer: 1304 eggs."
      },
      "zh-Hans": {
        "strategy": "把B盒画成6份，求1份，再把3个盒子加起来。",
        "steps": [
          {
            "title": "画线段图",
            "text": "B盒是6份。C盒是B盒的2/3，所以是4份。A盒是6份再多120个。"
          },
          {
            "title": "求1份",
            "text": "B盒卖出1/2，所以剩3份。3份 → 222。1份 → 222 ÷ 3 = 74个。"
          },
          {
            "title": "求全部的份数",
            "text": "6 + 6 + 4 = 16份。16 × 74 = 1184个。"
          },
          {
            "title": "加上多出的部分",
            "text": "A盒还多120个。1184 + 120 = 1304个。"
          },
          {
            "title": "检查",
            "text": "B = 6 × 74 = 444，444的1/2是222。A = 444 + 120 = 564。C = 4 × 74 = 296。564 + 444 + 296 = 1304。"
          }
        ],
        "answerCheck": "答案：1304个鸡蛋。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 54,
      "sourceMethod": "Printed solution uses three aligned box bars, treating the half of box B left as 3 units; it totals 16 units and then adds A’s fixed 120-egg extension. No discrepancy noted.",
      "en": {
        "viewBox": "0 0 620 230",
        "svg": "<text x=\"20\" y=\"32\" font-size=\"14\" text-anchor=\"start\" fill=\"#172033\">box B</text><rect x=\"125\" y=\"12\" width=\"40\" height=\"26\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"165\" y=\"12\" width=\"40\" height=\"26\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"205\" y=\"12\" width=\"40\" height=\"26\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"245\" y=\"12\" width=\"40\" height=\"26\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"285\" y=\"12\" width=\"40\" height=\"26\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"325\" y=\"12\" width=\"40\" height=\"26\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"245\" y1=\"55\" x2=\"365\" y2=\"55\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"245\" y1=\"55\" x2=\"245\" y2=\"48\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"365\" y1=\"55\" x2=\"365\" y2=\"48\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"305.0\" y=\"71\" font-size=\"12\" text-anchor=\"middle\" fill=\"#172033\">half left = 3 units = 222</text><text x=\"20\" y=\"83\" font-size=\"14\" text-anchor=\"start\" fill=\"#172033\">box A</text><rect x=\"125\" y=\"63\" width=\"40\" height=\"26\" rx=\"2\" fill=\"#fde68a\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"165\" y=\"63\" width=\"40\" height=\"26\" rx=\"2\" fill=\"#fde68a\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"205\" y=\"63\" width=\"40\" height=\"26\" rx=\"2\" fill=\"#fde68a\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"245\" y=\"63\" width=\"40\" height=\"26\" rx=\"2\" fill=\"#fde68a\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"285\" y=\"63\" width=\"40\" height=\"26\" rx=\"2\" fill=\"#fde68a\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"325\" y=\"63\" width=\"40\" height=\"26\" rx=\"2\" fill=\"#fde68a\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"365\" y=\"63\" width=\"65\" height=\"26\" rx=\"2\" fill=\"#fecaca\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"398\" y=\"82\" font-size=\"11\" text-anchor=\"middle\" fill=\"#172033\">+120 eggs</text><text x=\"20\" y=\"134\" font-size=\"14\" text-anchor=\"start\" fill=\"#172033\">box C</text><rect x=\"125\" y=\"114\" width=\"40\" height=\"26\" rx=\"2\" fill=\"#c4b5fd\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"165\" y=\"114\" width=\"40\" height=\"26\" rx=\"2\" fill=\"#c4b5fd\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"205\" y=\"114\" width=\"40\" height=\"26\" rx=\"2\" fill=\"#c4b5fd\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"245\" y=\"114\" width=\"40\" height=\"26\" rx=\"2\" fill=\"#c4b5fd\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"125\" y1=\"175\" x2=\"365\" y2=\"175\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"125\" y1=\"175\" x2=\"125\" y2=\"168\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"365\" y1=\"175\" x2=\"365\" y2=\"168\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"245.0\" y=\"191\" font-size=\"12\" text-anchor=\"middle\" fill=\"#172033\">16 equal units</text><text x=\"310\" y=\"196\" font-size=\"14\" text-anchor=\"middle\" fill=\"#172033\">+ 120</text><line x1=\"220\" y1=\"208\" x2=\"400\" y2=\"208\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"310\" y=\"230\" font-size=\"15\" text-anchor=\"middle\" fill=\"#172033\">all eggs: ___</text>",
        "alt": "Aligned box bars use B’s half remainder as three units and keep the total blank."
      },
      "zh-Hans": {
        "viewBox": "0 0 620 230",
        "svg": "<text x=\"20\" y=\"32\" font-size=\"14\" text-anchor=\"start\" fill=\"#172033\">B盒</text><rect x=\"125\" y=\"12\" width=\"40\" height=\"26\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"165\" y=\"12\" width=\"40\" height=\"26\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"205\" y=\"12\" width=\"40\" height=\"26\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"245\" y=\"12\" width=\"40\" height=\"26\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"285\" y=\"12\" width=\"40\" height=\"26\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"325\" y=\"12\" width=\"40\" height=\"26\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"245\" y1=\"55\" x2=\"365\" y2=\"55\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"245\" y1=\"55\" x2=\"245\" y2=\"48\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"365\" y1=\"55\" x2=\"365\" y2=\"48\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"305.0\" y=\"71\" font-size=\"12\" text-anchor=\"middle\" fill=\"#172033\">剩下一半=3份=222</text><text x=\"20\" y=\"83\" font-size=\"14\" text-anchor=\"start\" fill=\"#172033\">A盒</text><rect x=\"125\" y=\"63\" width=\"40\" height=\"26\" rx=\"2\" fill=\"#fde68a\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"165\" y=\"63\" width=\"40\" height=\"26\" rx=\"2\" fill=\"#fde68a\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"205\" y=\"63\" width=\"40\" height=\"26\" rx=\"2\" fill=\"#fde68a\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"245\" y=\"63\" width=\"40\" height=\"26\" rx=\"2\" fill=\"#fde68a\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"285\" y=\"63\" width=\"40\" height=\"26\" rx=\"2\" fill=\"#fde68a\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"325\" y=\"63\" width=\"40\" height=\"26\" rx=\"2\" fill=\"#fde68a\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"365\" y=\"63\" width=\"65\" height=\"26\" rx=\"2\" fill=\"#fecaca\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"398\" y=\"82\" font-size=\"11\" text-anchor=\"middle\" fill=\"#172033\">+120个</text><text x=\"20\" y=\"134\" font-size=\"14\" text-anchor=\"start\" fill=\"#172033\">C盒</text><rect x=\"125\" y=\"114\" width=\"40\" height=\"26\" rx=\"2\" fill=\"#c4b5fd\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"165\" y=\"114\" width=\"40\" height=\"26\" rx=\"2\" fill=\"#c4b5fd\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"205\" y=\"114\" width=\"40\" height=\"26\" rx=\"2\" fill=\"#c4b5fd\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"245\" y=\"114\" width=\"40\" height=\"26\" rx=\"2\" fill=\"#c4b5fd\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"125\" y1=\"175\" x2=\"365\" y2=\"175\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"125\" y1=\"175\" x2=\"125\" y2=\"168\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"365\" y1=\"175\" x2=\"365\" y2=\"168\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"245.0\" y=\"191\" font-size=\"12\" text-anchor=\"middle\" fill=\"#172033\">16个相等单位</text><text x=\"310\" y=\"196\" font-size=\"14\" text-anchor=\"middle\" fill=\"#172033\">+120</text><line x1=\"220\" y1=\"208\" x2=\"400\" y2=\"208\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"310\" y=\"230\" font-size=\"15\" text-anchor=\"middle\" fill=\"#172033\">鸡蛋总数：___</text>",
        "alt": "对齐的盒子条形图把B盒剩下一半作为3份，总数留空。"
      }
    }
  },
  {
    "id": 44,
    "topic": "Fractions",
    "question": "Alfred had 72 mugs. He sold some of them for $144. He then had 7/8 of the mugs left. How much would he get if he had sold all the mugs?",
    "answer": "$1152",
    "model": "fraction-of-remainder",
    "hint": "Find how many mugs were sold from the 1/8 part. That gives the selling price of 1 mug.",
    "questionZh": "阿尔弗雷德有72个杯子。他卖出一些，得到$144，之后还剩原来杯子的7/8。如果他把所有杯子都卖出，可以得到多少钱？",
    "hintZh": "由1/8求出卖出的杯子数，从而得到1个杯子的售价。",
    "solution": {
      "en": {
        "strategy": "Find the mugs sold, then the price of 1 mug, then the price of all 72 mugs.",
        "steps": [
          {
            "title": "Draw a model",
            "text": "7/8 of the mugs were left, so draw 8 units for 72 mugs. He sold 1 unit for $144."
          },
          {
            "title": "Find the mugs sold",
            "text": "8 units → 72. 1 unit → 72 ÷ 8 = 9 mugs."
          },
          {
            "title": "Find the price of 1 mug",
            "text": "9 mugs were sold for $144, so divide. $144 ÷ 9 = $16."
          },
          {
            "title": "Find the money for all the mugs",
            "text": "72 mugs at $16 each, so multiply. 72 × $16 = $1152."
          },
          {
            "title": "Check",
            "text": "72 − 9 = 63 mugs left, and 63 is 7/8 of 72. Also 8 × $144 = $1152, the same."
          }
        ],
        "answerCheck": "Answer: $1152."
      },
      "zh-Hans": {
        "strategy": "先求卖出的杯子，再求1个杯子的价钱，最后求72个杯子的钱。",
        "steps": [
          {
            "title": "画线段图",
            "text": "还剩7/8，所以把72个杯子画成8份。他卖出1份，得到$144。"
          },
          {
            "title": "求卖出的杯子",
            "text": "8份 → 72。1份 → 72 ÷ 8 = 9个。"
          },
          {
            "title": "求1个杯子的价钱",
            "text": "9个杯子卖了$144，所以用除法。$144 ÷ 9 = $16。"
          },
          {
            "title": "求所有杯子的钱",
            "text": "72个杯子，每个$16，所以用乘法。72 × $16 = $1152。"
          },
          {
            "title": "检查",
            "text": "72 − 9 = 63个剩下，63是72的7/8。而且8 × $144 = $1152，相同。"
          }
        ],
        "answerCheck": "答案：$1152。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 54,
      "sourceMethod": "Printed solution divides all 72 mugs into 8 equal units, marks the one sold unit with $144, and uses that unit to price every mug. No discrepancy noted.",
      "en": {
        "viewBox": "0 0 620 230",
        "svg": "<text x=\"25\" y=\"28\" font-size=\"15\" text-anchor=\"start\" fill=\"#172033\">72 mugs = 8 equal units</text><rect x=\"45\" y=\"48\" width=\"58\" height=\"32\" rx=\"2\" fill=\"#fecaca\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"103\" y=\"48\" width=\"58\" height=\"32\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"161\" y=\"48\" width=\"58\" height=\"32\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"219\" y=\"48\" width=\"58\" height=\"32\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"277\" y=\"48\" width=\"58\" height=\"32\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"335\" y=\"48\" width=\"58\" height=\"32\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"393\" y=\"48\" width=\"58\" height=\"32\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"451\" y=\"48\" width=\"58\" height=\"32\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"45\" y1=\"100\" x2=\"103\" y2=\"100\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"45\" y1=\"100\" x2=\"45\" y2=\"93\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"103\" y1=\"100\" x2=\"103\" y2=\"93\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"74.0\" y=\"116\" font-size=\"12\" text-anchor=\"middle\" fill=\"#172033\">sold: 1 unit = 9 mugs</text><text x=\"74\" y=\"41\" font-size=\"13\" text-anchor=\"middle\" fill=\"#172033\">$144</text><text x=\"277\" y=\"132\" font-size=\"14\" text-anchor=\"middle\" fill=\"#172033\">price per mug = $144 ÷ 9 = $16</text><line x1=\"277\" y1=\"141\" x2=\"277\" y2=\"170\" stroke=\"#64748b\" stroke-width=\"1.5\"/><text x=\"277\" y=\"201\" font-size=\"15\" text-anchor=\"middle\" fill=\"#172033\">all 72 mugs: ___</text>",
        "alt": "An eight-part mug bar derives the price per mug from the sold one-eighth."
      },
      "zh-Hans": {
        "viewBox": "0 0 620 230",
        "svg": "<text x=\"25\" y=\"28\" font-size=\"15\" text-anchor=\"start\" fill=\"#172033\">72个杯子=8等份</text><rect x=\"45\" y=\"48\" width=\"58\" height=\"32\" rx=\"2\" fill=\"#fecaca\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"103\" y=\"48\" width=\"58\" height=\"32\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"161\" y=\"48\" width=\"58\" height=\"32\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"219\" y=\"48\" width=\"58\" height=\"32\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"277\" y=\"48\" width=\"58\" height=\"32\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"335\" y=\"48\" width=\"58\" height=\"32\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"393\" y=\"48\" width=\"58\" height=\"32\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"451\" y=\"48\" width=\"58\" height=\"32\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"45\" y1=\"100\" x2=\"103\" y2=\"100\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"45\" y1=\"100\" x2=\"45\" y2=\"93\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"103\" y1=\"100\" x2=\"103\" y2=\"93\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"74.0\" y=\"116\" font-size=\"12\" text-anchor=\"middle\" fill=\"#172033\">卖出：1份=9个杯子</text><text x=\"74\" y=\"41\" font-size=\"13\" text-anchor=\"middle\" fill=\"#172033\">$144</text><text x=\"277\" y=\"132\" font-size=\"14\" text-anchor=\"middle\" fill=\"#172033\">每个杯子=$144÷9=$16</text><line x1=\"277\" y1=\"141\" x2=\"277\" y2=\"170\" stroke=\"#64748b\" stroke-width=\"1.5\"/><text x=\"277\" y=\"201\" font-size=\"15\" text-anchor=\"middle\" fill=\"#172033\">全部72个杯子：___</text>",
        "alt": "八等份杯子条由卖出的八分之一推得单价。"
      }
    }
  },
  {
    "id": 45,
    "topic": "Fractions",
    "question": "There were some chicken wings and fishballs in a pack. After 2/7 of the chicken wings were taken out from the pack, there were 3/10 as many chicken wings as fishballs in the pack. If there were 50 fishballs, how many chicken wings were there in the pack at 1st?",
    "answer": "21 chicken wings",
    "model": "fraction-of-remainder",
    "hint": "Use 3/10 of 50 to find the wings left after removal. That is 5/7 of the original number of wings.",
    "questionZh": "一包里有一些鸡翅和鱼丸。取出鸡翅的2/7后，包里的鸡翅数量是鱼丸数量的3/10。若有50个鱼丸，开始时包里有多少个鸡翅？",
    "hintZh": "用50的3/10求取出后剩下的鸡翅数。这是原来鸡翅数的5/7。",
    "solution": {
      "en": {
        "strategy": "Use big units to find the wings left, then small units to find the wings at 1st.",
        "steps": [
          {
            "title": "Draw a model",
            "text": "After, the wings are 3/10 of the fishballs. So fishballs are 10 big units and wings are 3 big units."
          },
          {
            "title": "Find the wings left",
            "text": "10 big units → 50. 1 big unit → 50 ÷ 10 = 5. 3 big units → 3 × 5 = 15 wings."
          },
          {
            "title": "Use small units",
            "text": "The wings at 1st are 7 small units. 2/7 were taken out, so 5 small units were left. 5 small units → 15."
          },
          {
            "title": "Find the wings at 1st",
            "text": "1 small unit → 15 ÷ 5 = 3. 7 small units → 7 × 3 = 21 chicken wings."
          },
          {
            "title": "Check",
            "text": "2/7 of 21 is 6. 21 − 6 = 15 left. 15 is 3/10 of 50, which is correct."
          }
        ],
        "answerCheck": "Answer: 21 chicken wings."
      },
      "zh-Hans": {
        "strategy": "先用大份求剩下的鸡翅，再用小份求开始时的鸡翅。",
        "steps": [
          {
            "title": "画线段图",
            "text": "取出后，鸡翅是鱼丸的3/10。所以鱼丸是10大份，鸡翅是3大份。"
          },
          {
            "title": "求剩下的鸡翅",
            "text": "10大份 → 50。1大份 → 50 ÷ 10 = 5。3大份 → 3 × 5 = 15个。"
          },
          {
            "title": "用小份",
            "text": "开始时的鸡翅是7小份。取出2/7，所以剩5小份。5小份 → 15。"
          },
          {
            "title": "求开始时的鸡翅",
            "text": "1小份 → 15 ÷ 5 = 3。7小份 → 7 × 3 = 21个。"
          },
          {
            "title": "检查",
            "text": "21的2/7是6。21 − 6 = 15个剩下。15是50的3/10，正确。"
          }
        ],
        "answerCheck": "答案：21个鸡翅。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 54,
      "sourceMethod": "Printed solution links a 10-big-unit fishball bar to the 3-big-unit remaining-wings bar, then re-expresses those 3 big units as 5 small original-wings units. No discrepancy noted.",
      "en": {
        "viewBox": "0 0 620 230",
        "svg": "<text x=\"15\" y=\"32\" font-size=\"14\" text-anchor=\"start\" fill=\"#172033\">fishballs</text><rect x=\"115\" y=\"12\" width=\"35\" height=\"26\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"150\" y=\"12\" width=\"35\" height=\"26\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"185\" y=\"12\" width=\"35\" height=\"26\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"220\" y=\"12\" width=\"35\" height=\"26\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"255\" y=\"12\" width=\"35\" height=\"26\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"290\" y=\"12\" width=\"35\" height=\"26\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"325\" y=\"12\" width=\"35\" height=\"26\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"360\" y=\"12\" width=\"35\" height=\"26\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"395\" y=\"12\" width=\"35\" height=\"26\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"430\" y=\"12\" width=\"35\" height=\"26\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"115\" y1=\"54\" x2=\"465\" y2=\"54\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"115\" y1=\"54\" x2=\"115\" y2=\"47\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"465\" y1=\"54\" x2=\"465\" y2=\"47\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"290.0\" y=\"70\" font-size=\"12\" text-anchor=\"middle\" fill=\"#172033\">10 large units = 50</text><text x=\"15\" y=\"91\" font-size=\"14\" text-anchor=\"start\" fill=\"#172033\">remaining wings: 3/10 of fishballs</text><rect x=\"115\" y=\"70\" width=\"50\" height=\"26\" rx=\"2\" fill=\"#bbf7d0\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"165\" y=\"70\" width=\"50\" height=\"26\" rx=\"2\" fill=\"#bbf7d0\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"215\" y=\"70\" width=\"50\" height=\"26\" rx=\"2\" fill=\"#bbf7d0\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"115\" y1=\"112\" x2=\"265\" y2=\"112\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"115\" y1=\"112\" x2=\"115\" y2=\"105\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"265\" y1=\"112\" x2=\"265\" y2=\"105\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"190.0\" y=\"128\" font-size=\"12\" text-anchor=\"middle\" fill=\"#172033\">15 wings</text><line x1=\"115\" y1=\"110\" x2=\"115\" y2=\"130\" stroke=\"#64748b\" stroke-width=\"1.5\"/><line x1=\"265\" y1=\"110\" x2=\"265\" y2=\"130\" stroke=\"#64748b\" stroke-width=\"1.5\"/><text x=\"15\" y=\"155\" font-size=\"14\" text-anchor=\"start\" fill=\"#172033\">original wings: 7 small units</text><rect x=\"115\" y=\"135\" width=\"30\" height=\"28\" rx=\"2\" fill=\"#fecaca\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"145\" y=\"135\" width=\"30\" height=\"28\" rx=\"2\" fill=\"#fecaca\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"175\" y=\"135\" width=\"30\" height=\"28\" rx=\"2\" fill=\"#bbf7d0\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"205\" y=\"135\" width=\"30\" height=\"28\" rx=\"2\" fill=\"#bbf7d0\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"235\" y=\"135\" width=\"30\" height=\"28\" rx=\"2\" fill=\"#bbf7d0\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"265\" y=\"135\" width=\"30\" height=\"28\" rx=\"2\" fill=\"#bbf7d0\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"295\" y=\"135\" width=\"30\" height=\"28\" rx=\"2\" fill=\"#bbf7d0\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"115\" y1=\"180\" x2=\"175\" y2=\"180\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"115\" y1=\"180\" x2=\"115\" y2=\"173\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"175\" y1=\"180\" x2=\"175\" y2=\"173\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"145.0\" y=\"196\" font-size=\"12\" text-anchor=\"middle\" fill=\"#172033\">taken: 2/7</text><text x=\"410\" y=\"155\" font-size=\"15\" text-anchor=\"middle\" fill=\"#172033\">original wings: ___</text>",
        "alt": "Fishball units align with remaining wings and a seven-part original-wings bar."
      },
      "zh-Hans": {
        "viewBox": "0 0 620 230",
        "svg": "<text x=\"15\" y=\"32\" font-size=\"14\" text-anchor=\"start\" fill=\"#172033\">鱼丸</text><rect x=\"115\" y=\"12\" width=\"35\" height=\"26\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"150\" y=\"12\" width=\"35\" height=\"26\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"185\" y=\"12\" width=\"35\" height=\"26\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"220\" y=\"12\" width=\"35\" height=\"26\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"255\" y=\"12\" width=\"35\" height=\"26\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"290\" y=\"12\" width=\"35\" height=\"26\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"325\" y=\"12\" width=\"35\" height=\"26\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"360\" y=\"12\" width=\"35\" height=\"26\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"395\" y=\"12\" width=\"35\" height=\"26\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"430\" y=\"12\" width=\"35\" height=\"26\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"115\" y1=\"54\" x2=\"465\" y2=\"54\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"115\" y1=\"54\" x2=\"115\" y2=\"47\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"465\" y1=\"54\" x2=\"465\" y2=\"47\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"290.0\" y=\"70\" font-size=\"12\" text-anchor=\"middle\" fill=\"#172033\">10大份=50</text><text x=\"15\" y=\"91\" font-size=\"14\" text-anchor=\"start\" fill=\"#172033\">剩余鸡翅：鱼丸的3/10</text><rect x=\"115\" y=\"70\" width=\"50\" height=\"26\" rx=\"2\" fill=\"#bbf7d0\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"165\" y=\"70\" width=\"50\" height=\"26\" rx=\"2\" fill=\"#bbf7d0\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"215\" y=\"70\" width=\"50\" height=\"26\" rx=\"2\" fill=\"#bbf7d0\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"115\" y1=\"112\" x2=\"265\" y2=\"112\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"115\" y1=\"112\" x2=\"115\" y2=\"105\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"265\" y1=\"112\" x2=\"265\" y2=\"105\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"190.0\" y=\"128\" font-size=\"12\" text-anchor=\"middle\" fill=\"#172033\">15个鸡翅</text><line x1=\"115\" y1=\"110\" x2=\"115\" y2=\"130\" stroke=\"#64748b\" stroke-width=\"1.5\"/><line x1=\"265\" y1=\"110\" x2=\"265\" y2=\"130\" stroke=\"#64748b\" stroke-width=\"1.5\"/><text x=\"15\" y=\"155\" font-size=\"14\" text-anchor=\"start\" fill=\"#172033\">原来鸡翅：7小份</text><rect x=\"115\" y=\"135\" width=\"30\" height=\"28\" rx=\"2\" fill=\"#fecaca\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"145\" y=\"135\" width=\"30\" height=\"28\" rx=\"2\" fill=\"#fecaca\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"175\" y=\"135\" width=\"30\" height=\"28\" rx=\"2\" fill=\"#bbf7d0\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"205\" y=\"135\" width=\"30\" height=\"28\" rx=\"2\" fill=\"#bbf7d0\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"235\" y=\"135\" width=\"30\" height=\"28\" rx=\"2\" fill=\"#bbf7d0\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"265\" y=\"135\" width=\"30\" height=\"28\" rx=\"2\" fill=\"#bbf7d0\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"295\" y=\"135\" width=\"30\" height=\"28\" rx=\"2\" fill=\"#bbf7d0\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"115\" y1=\"180\" x2=\"175\" y2=\"180\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"115\" y1=\"180\" x2=\"115\" y2=\"173\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"175\" y1=\"180\" x2=\"175\" y2=\"173\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"145.0\" y=\"196\" font-size=\"12\" text-anchor=\"middle\" fill=\"#172033\">取出：2/7</text><text x=\"410\" y=\"155\" font-size=\"15\" text-anchor=\"middle\" fill=\"#172033\">原来鸡翅：___</text>",
        "alt": "鱼丸单位与剩余鸡翅、原来鸡翅的七等份条对齐。"
      }
    }
  },
  {
    "id": 46,
    "topic": "Fractions",
    "question": "There were 1/2 as many yellow T-shirts as blue T-shirts in a box and 15 more green T-shirts than blue T-shirts. There were 27 yellow T-shirts. How many T-shirts were left in the box when 4/5 of the T-shirts were taken out?",
    "answer": "30 T-shirts",
    "model": "fraction-of-remainder",
    "hint": "Find blue and green T-shirts from the 27 yellow T-shirts. Then take the remaining 1/5 of the total.",
    "questionZh": "一个盒子里黄色T恤的数量是蓝色T恤的1/2，绿色T恤比蓝色T恤多15件。若有27件黄色T恤，取走所有T恤的4/5后，盒子里还剩多少件T恤？",
    "hintZh": "由27件黄色T恤求蓝色和绿色T恤的数量，再求总数的剩余1/5。",
    "solution": {
      "en": {
        "strategy": "Find the total number of T-shirts, then find the 1/5 left.",
        "steps": [
          {
            "title": "Draw a model",
            "text": "Yellow is 1 unit of 27. Blue is 2 times yellow, so 2 units. Green is 15 more than blue, so 2 units and 15."
          },
          {
            "title": "Find the total",
            "text": "1 + 2 + 2 = 5 units. 5 × 27 = 135. Add the extra 15. 135 + 15 = 150 T-shirts."
          },
          {
            "title": "Draw another model",
            "text": "4/5 were taken out, so 1/5 was left. Split 150 into 5 equal parts. 1 part is left."
          },
          {
            "title": "Find the T-shirts left",
            "text": "1 of the 5 equal parts is left, so divide by 5. 150 ÷ 5 = 30 T-shirts."
          },
          {
            "title": "Check",
            "text": "Yellow 27, blue 54, green 69. 27 + 54 + 69 = 150. 4/5 of 150 is 120. 150 − 120 = 30."
          }
        ],
        "answerCheck": "Answer: 30 T-shirts."
      },
      "zh-Hans": {
        "strategy": "先求T恤的总数，再求剩下的1/5。",
        "steps": [
          {
            "title": "画线段图",
            "text": "黄色是1份，即27件。蓝色是黄色的2倍，所以是2份。绿色比蓝色多15件，所以是2份再加15。"
          },
          {
            "title": "求总数",
            "text": "1 + 2 + 2 = 5份。5 × 27 = 135。加上多出的15。135 + 15 = 150件。"
          },
          {
            "title": "再画1个线段图",
            "text": "取走4/5，所以剩下1/5。把150分成5个相等的部分，剩下1部分。"
          },
          {
            "title": "求剩下的T恤",
            "text": "剩下5个相等部分中的1部分，所以除以5。150 ÷ 5 = 30件。"
          },
          {
            "title": "检查",
            "text": "黄27件，蓝54件，绿69件。27 + 54 + 69 = 150。150的4/5是120。150 − 120 = 30。"
          }
        ],
        "answerCheck": "答案：30件T恤。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 55,
      "sourceMethod": "Printed solution builds colour bars from the yellow 27, totals the original shirts, then redraws that total as one left unit plus four taken units. No discrepancy noted.",
      "en": {
        "viewBox": "0 0 620 230",
        "svg": "<text x=\"15\" y=\"30\" font-size=\"14\" text-anchor=\"start\" fill=\"#172033\">yellow = 27</text><rect x=\"160\" y=\"10\" width=\"45\" height=\"24\" rx=\"2\" fill=\"#fde68a\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"15\" y=\"70\" font-size=\"14\" text-anchor=\"start\" fill=\"#172033\">blue = 2 × 27</text><rect x=\"160\" y=\"50\" width=\"45\" height=\"24\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"205\" y=\"50\" width=\"45\" height=\"24\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"15\" y=\"110\" font-size=\"14\" text-anchor=\"start\" fill=\"#172033\">green = 2 × 27 + 15</text><rect x=\"160\" y=\"90\" width=\"45\" height=\"24\" rx=\"2\" fill=\"#bbf7d0\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"205\" y=\"90\" width=\"45\" height=\"24\" rx=\"2\" fill=\"#bbf7d0\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"250\" y=\"90\" width=\"38\" height=\"24\" rx=\"2\" fill=\"#fecaca\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"269\" y=\"108\" font-size=\"11\" text-anchor=\"middle\" fill=\"#172033\">15</text><text x=\"340\" y=\"42\" font-size=\"14\" text-anchor=\"middle\" fill=\"#172033\">original total = 150</text><rect x=\"250\" y=\"140\" width=\"58\" height=\"30\" rx=\"2\" fill=\"#bbf7d0\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"308\" y=\"140\" width=\"58\" height=\"30\" rx=\"2\" fill=\"#fecaca\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"366\" y=\"140\" width=\"58\" height=\"30\" rx=\"2\" fill=\"#fecaca\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"424\" y=\"140\" width=\"58\" height=\"30\" rx=\"2\" fill=\"#fecaca\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"482\" y=\"140\" width=\"58\" height=\"30\" rx=\"2\" fill=\"#fecaca\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"250\" y1=\"192\" x2=\"308\" y2=\"192\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"250\" y1=\"192\" x2=\"250\" y2=\"185\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"308\" y1=\"192\" x2=\"308\" y2=\"185\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"279.0\" y=\"208\" font-size=\"12\" text-anchor=\"middle\" fill=\"#172033\">left: 1/5</text><line x1=\"308\" y1=\"192\" x2=\"540\" y2=\"192\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"308\" y1=\"192\" x2=\"308\" y2=\"185\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"540\" y1=\"192\" x2=\"540\" y2=\"185\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"424.0\" y=\"208\" font-size=\"12\" text-anchor=\"middle\" fill=\"#172033\">taken: 4/5</text><text x=\"395\" y=\"222\" font-size=\"15\" text-anchor=\"middle\" fill=\"#172033\">T-shirts left: ___</text>",
        "alt": "Colour bars establish the original shirt total, then show one fifth left."
      },
      "zh-Hans": {
        "viewBox": "0 0 620 230",
        "svg": "<text x=\"15\" y=\"30\" font-size=\"14\" text-anchor=\"start\" fill=\"#172033\">黄色=27</text><rect x=\"160\" y=\"10\" width=\"45\" height=\"24\" rx=\"2\" fill=\"#fde68a\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"15\" y=\"70\" font-size=\"14\" text-anchor=\"start\" fill=\"#172033\">蓝色=2×27</text><rect x=\"160\" y=\"50\" width=\"45\" height=\"24\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"205\" y=\"50\" width=\"45\" height=\"24\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"15\" y=\"110\" font-size=\"14\" text-anchor=\"start\" fill=\"#172033\">绿色=2×27+15</text><rect x=\"160\" y=\"90\" width=\"45\" height=\"24\" rx=\"2\" fill=\"#bbf7d0\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"205\" y=\"90\" width=\"45\" height=\"24\" rx=\"2\" fill=\"#bbf7d0\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"250\" y=\"90\" width=\"38\" height=\"24\" rx=\"2\" fill=\"#fecaca\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"269\" y=\"108\" font-size=\"11\" text-anchor=\"middle\" fill=\"#172033\">15</text><text x=\"340\" y=\"42\" font-size=\"14\" text-anchor=\"middle\" fill=\"#172033\">原来总数=150</text><rect x=\"250\" y=\"140\" width=\"58\" height=\"30\" rx=\"2\" fill=\"#bbf7d0\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"308\" y=\"140\" width=\"58\" height=\"30\" rx=\"2\" fill=\"#fecaca\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"366\" y=\"140\" width=\"58\" height=\"30\" rx=\"2\" fill=\"#fecaca\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"424\" y=\"140\" width=\"58\" height=\"30\" rx=\"2\" fill=\"#fecaca\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"482\" y=\"140\" width=\"58\" height=\"30\" rx=\"2\" fill=\"#fecaca\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"250\" y1=\"192\" x2=\"308\" y2=\"192\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"250\" y1=\"192\" x2=\"250\" y2=\"185\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"308\" y1=\"192\" x2=\"308\" y2=\"185\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"279.0\" y=\"208\" font-size=\"12\" text-anchor=\"middle\" fill=\"#172033\">剩下：1/5</text><line x1=\"308\" y1=\"192\" x2=\"540\" y2=\"192\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"308\" y1=\"192\" x2=\"308\" y2=\"185\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"540\" y1=\"192\" x2=\"540\" y2=\"185\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"424.0\" y=\"208\" font-size=\"12\" text-anchor=\"middle\" fill=\"#172033\">取走：4/5</text><text x=\"395\" y=\"222\" font-size=\"15\" text-anchor=\"middle\" fill=\"#172033\">剩下的T恤：___</text>",
        "alt": "颜色条形图建立T恤原来总数，再显示剩下五分之一。"
      }
    }
  },
  {
    "id": 47,
    "topic": "Fractions",
    "question": "There were some pears in boxes A and B. When 1/3 of the pears were taken out from box A and 5/9 of the pears were taken out from box B, there was an equal number of pears in both boxes. If 84 pears were taken out, how many pears were there in both boxes at 1st?",
    "answer": "180 pears",
    "model": "bar-change",
    "hint": "Draw bars for the original quantities so that their remaining parts are equal. The removed parts total 84.",
    "questionZh": "A盒和B盒中有一些梨。从A盒取出梨的1/3，从B盒取出梨的5/9后，两盒的梨数相等。若共取出84个梨，开始时两盒共有多少个梨？",
    "hintZh": "画出原有数量的条形图，使两盒剩余部分相等。取出的部分合计84个。",
    "solution": {
      "en": {
        "strategy": "Make the pears left in both boxes equal units, find 1 unit, then find both boxes.",
        "steps": [
          {
            "title": "Find what is left",
            "text": "1/3 was taken from A, so 2/3 of A is left. 5/9 was taken from B, so 4/9 of B is left."
          },
          {
            "title": "Draw a model",
            "text": "The parts left are equal, so make each 4 units. In A, 2/3 is 4 units, so 1/3 is 2 units. In B, 4/9 is 4 units, so 5/9 is 5 units."
          },
          {
            "title": "Find 1 unit",
            "text": "The pears taken out are 2 + 5 = 7 units. 7 units → 84. 1 unit → 84 ÷ 7 = 12."
          },
          {
            "title": "Find the pears at 1st",
            "text": "A is 4 + 2 = 6 units. B is 4 + 5 = 9 units. 6 + 9 = 15 units. 15 × 12 = 180 pears."
          },
          {
            "title": "Check",
            "text": "A = 72 and B = 108. 1/3 of 72 is 24. 5/9 of 108 is 60. 24 + 60 = 84. Both have 48 left."
          }
        ],
        "answerCheck": "Answer: 180 pears."
      },
      "zh-Hans": {
        "strategy": "把2盒剩下的梨画成相同的份数，求1份，再求2盒的梨。",
        "steps": [
          {
            "title": "求剩下的部分",
            "text": "A盒取出1/3，所以剩2/3。B盒取出5/9，所以剩4/9。"
          },
          {
            "title": "画线段图",
            "text": "剩下的相等，所以都画成4份。A盒的2/3是4份，所以1/3是2份。B盒的4/9是4份，所以5/9是5份。"
          },
          {
            "title": "求1份",
            "text": "取出的梨是2 + 5 = 7份。7份 → 84。1份 → 84 ÷ 7 = 12个。"
          },
          {
            "title": "求开始时的梨",
            "text": "A盒是4 + 2 = 6份。B盒是4 + 5 = 9份。6 + 9 = 15份。15 × 12 = 180个。"
          },
          {
            "title": "检查",
            "text": "A = 72，B = 108。72的1/3是24。108的5/9是60。24 + 60 = 84。2盒都剩48个。"
          }
        ],
        "answerCheck": "答案：180个梨。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 55,
      "sourceMethod": "Printed solution draws each box so both equal remainders are four units, making the removed parts 2 units from A and 5 from B. No discrepancy noted.",
      "en": {
        "viewBox": "0 0 620 230",
        "svg": "<text x=\"20\" y=\"34\" font-size=\"14\" text-anchor=\"start\" fill=\"#172033\">box A</text><rect x=\"140\" y=\"14\" width=\"45\" height=\"28\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"185\" y=\"14\" width=\"45\" height=\"28\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"230\" y=\"14\" width=\"45\" height=\"28\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"275\" y=\"14\" width=\"45\" height=\"28\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"320\" y=\"14\" width=\"45\" height=\"28\" rx=\"2\" fill=\"#fef3c7\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"365\" y=\"14\" width=\"45\" height=\"28\" rx=\"2\" fill=\"#fef3c7\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"140\" y1=\"61\" x2=\"320\" y2=\"61\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"140\" y1=\"61\" x2=\"140\" y2=\"54\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"320\" y1=\"61\" x2=\"320\" y2=\"54\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"230.0\" y=\"77\" font-size=\"12\" text-anchor=\"middle\" fill=\"#172033\">equal remainder</text><line x1=\"320\" y1=\"61\" x2=\"410\" y2=\"61\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"320\" y1=\"61\" x2=\"320\" y2=\"54\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"410\" y1=\"61\" x2=\"410\" y2=\"54\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"365.0\" y=\"77\" font-size=\"12\" text-anchor=\"middle\" fill=\"#172033\">taken: 2 units</text><text x=\"20\" y=\"99\" font-size=\"14\" text-anchor=\"start\" fill=\"#172033\">box B</text><rect x=\"140\" y=\"79\" width=\"45\" height=\"28\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"185\" y=\"79\" width=\"45\" height=\"28\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"230\" y=\"79\" width=\"45\" height=\"28\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"275\" y=\"79\" width=\"45\" height=\"28\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"320\" y=\"79\" width=\"45\" height=\"28\" rx=\"2\" fill=\"#fef3c7\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"365\" y=\"79\" width=\"45\" height=\"28\" rx=\"2\" fill=\"#fef3c7\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"410\" y=\"79\" width=\"45\" height=\"28\" rx=\"2\" fill=\"#fef3c7\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"455\" y=\"79\" width=\"45\" height=\"28\" rx=\"2\" fill=\"#fef3c7\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"500\" y=\"79\" width=\"45\" height=\"28\" rx=\"2\" fill=\"#fef3c7\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"140\" y1=\"126\" x2=\"320\" y2=\"126\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"140\" y1=\"126\" x2=\"140\" y2=\"119\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"320\" y1=\"126\" x2=\"320\" y2=\"119\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"230.0\" y=\"142\" font-size=\"12\" text-anchor=\"middle\" fill=\"#172033\">equal remainder</text><line x1=\"320\" y1=\"126\" x2=\"545\" y2=\"126\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"320\" y1=\"126\" x2=\"320\" y2=\"119\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"545\" y1=\"126\" x2=\"545\" y2=\"119\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"432.5\" y=\"142\" font-size=\"12\" text-anchor=\"middle\" fill=\"#172033\">taken: 5 units</text><line x1=\"320\" y1=\"160\" x2=\"545\" y2=\"160\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"320\" y1=\"160\" x2=\"320\" y2=\"153\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"545\" y1=\"160\" x2=\"545\" y2=\"153\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"432.5\" y=\"176\" font-size=\"12\" text-anchor=\"middle\" fill=\"#172033\">7 taken units = 84</text><text x=\"335\" y=\"210\" font-size=\"15\" text-anchor=\"middle\" fill=\"#172033\">both boxes: 15 units → ___</text>",
        "alt": "Two bars have equal remainders and removed sections totaling seven units."
      },
      "zh-Hans": {
        "viewBox": "0 0 620 230",
        "svg": "<text x=\"20\" y=\"34\" font-size=\"14\" text-anchor=\"start\" fill=\"#172033\">A盒</text><rect x=\"140\" y=\"14\" width=\"45\" height=\"28\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"185\" y=\"14\" width=\"45\" height=\"28\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"230\" y=\"14\" width=\"45\" height=\"28\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"275\" y=\"14\" width=\"45\" height=\"28\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"320\" y=\"14\" width=\"45\" height=\"28\" rx=\"2\" fill=\"#fef3c7\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"365\" y=\"14\" width=\"45\" height=\"28\" rx=\"2\" fill=\"#fef3c7\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"140\" y1=\"61\" x2=\"320\" y2=\"61\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"140\" y1=\"61\" x2=\"140\" y2=\"54\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"320\" y1=\"61\" x2=\"320\" y2=\"54\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"230.0\" y=\"77\" font-size=\"12\" text-anchor=\"middle\" fill=\"#172033\">相等的剩余部分</text><line x1=\"320\" y1=\"61\" x2=\"410\" y2=\"61\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"320\" y1=\"61\" x2=\"320\" y2=\"54\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"410\" y1=\"61\" x2=\"410\" y2=\"54\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"365.0\" y=\"77\" font-size=\"12\" text-anchor=\"middle\" fill=\"#172033\">取出：2份</text><text x=\"20\" y=\"99\" font-size=\"14\" text-anchor=\"start\" fill=\"#172033\">B盒</text><rect x=\"140\" y=\"79\" width=\"45\" height=\"28\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"185\" y=\"79\" width=\"45\" height=\"28\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"230\" y=\"79\" width=\"45\" height=\"28\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"275\" y=\"79\" width=\"45\" height=\"28\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"320\" y=\"79\" width=\"45\" height=\"28\" rx=\"2\" fill=\"#fef3c7\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"365\" y=\"79\" width=\"45\" height=\"28\" rx=\"2\" fill=\"#fef3c7\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"410\" y=\"79\" width=\"45\" height=\"28\" rx=\"2\" fill=\"#fef3c7\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"455\" y=\"79\" width=\"45\" height=\"28\" rx=\"2\" fill=\"#fef3c7\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"500\" y=\"79\" width=\"45\" height=\"28\" rx=\"2\" fill=\"#fef3c7\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"140\" y1=\"126\" x2=\"320\" y2=\"126\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"140\" y1=\"126\" x2=\"140\" y2=\"119\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"320\" y1=\"126\" x2=\"320\" y2=\"119\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"230.0\" y=\"142\" font-size=\"12\" text-anchor=\"middle\" fill=\"#172033\">相等的剩余部分</text><line x1=\"320\" y1=\"126\" x2=\"545\" y2=\"126\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"320\" y1=\"126\" x2=\"320\" y2=\"119\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"545\" y1=\"126\" x2=\"545\" y2=\"119\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"432.5\" y=\"142\" font-size=\"12\" text-anchor=\"middle\" fill=\"#172033\">取出：5份</text><line x1=\"320\" y1=\"160\" x2=\"545\" y2=\"160\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"320\" y1=\"160\" x2=\"320\" y2=\"153\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"545\" y1=\"160\" x2=\"545\" y2=\"153\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"432.5\" y=\"176\" font-size=\"12\" text-anchor=\"middle\" fill=\"#172033\">取出7份=84</text><text x=\"335\" y=\"210\" font-size=\"15\" text-anchor=\"middle\" fill=\"#172033\">两盒：15份 → ___</text>",
        "alt": "两条形图有相等的剩余部分，取出部分共7份。"
      }
    }
  },
  {
    "id": 48,
    "topic": "Fractions",
    "question": "Agnes had a total of 135 balloons. There were 3 times as many red balloons as green balloons, 2 times as many blue balloons as green balloons and some purple balloons. When 12 green balloons burst, there were 1/3 as many green as purple balloons left. Find the total number of purple and green balloons Agnes had at 1st.",
    "answer": "40 purple and green balloons",
    "model": "bar-change",
    "hint": "Let green balloons be 1 unit. After 12 burst, use the 1:3 relation between remaining green and purple.",
    "questionZh": "阿格妮丝共有135个气球。红气球数量是绿气球的3倍，蓝气球数量是绿气球的2倍，还有一些紫气球。12个绿气球爆掉后，剩下的绿气球数量是紫气球数量的1/3。求阿格妮丝开始时紫气球和绿气球的总数。",
    "hintZh": "把绿气球设为1份。12个爆掉后，利用剩下绿气球与紫气球的1:3关系。",
    "solution": {
      "en": {
        "strategy": "Draw each colour as units and 12s, take away the 12s, find 1 unit, then add purple and green.",
        "steps": [
          {
            "title": "Draw green and purple",
            "text": "After 12 burst, green left is 1 unit and purple is 3 units. So green at 1st is 1 unit and 12."
          },
          {
            "title": "Draw red and blue",
            "text": "Red is 3 times green: 3 units and 3 groups of 12. Blue is 2 times green: 2 units and 2 groups of 12."
          },
          {
            "title": "Take away the 12s",
            "text": "There are 1 + 3 + 2 = 6 groups of 12. 12 × 6 = 72. 135 − 72 = 63."
          },
          {
            "title": "Find 1 unit",
            "text": "The units are 1 + 3 + 2 + 3 = 9 units. 9 units → 63. 1 unit → 63 ÷ 9 = 7."
          },
          {
            "title": "Find purple and green",
            "text": "Purple is 3 units and green is 1 unit and 12. 4 units → 4 × 7 = 28. 28 + 12 = 40."
          },
          {
            "title": "Check",
            "text": "Green 19, red 57, blue 38, purple 21. 19 + 57 + 38 + 21 = 135. 19 − 12 = 7, and 7 is 1/3 of 21."
          }
        ],
        "answerCheck": "Answer: 40 purple and green balloons."
      },
      "zh-Hans": {
        "strategy": "把每种颜色画成几份加几个12，去掉12，求1份，再把紫色和绿色加起来。",
        "steps": [
          {
            "title": "画绿色和紫色",
            "text": "爆掉12个后，剩下的绿色是1份，紫色是3份。所以开始时绿色是1份加12。"
          },
          {
            "title": "画红色和蓝色",
            "text": "红色是绿色的3倍：3份加3个12。蓝色是绿色的2倍：2份加2个12。"
          },
          {
            "title": "去掉12",
            "text": "共有1 + 3 + 2 = 6个12。12 × 6 = 72。135 − 72 = 63。"
          },
          {
            "title": "求1份",
            "text": "份数共1 + 3 + 2 + 3 = 9份。9份 → 63。1份 → 63 ÷ 9 = 7。"
          },
          {
            "title": "求紫色和绿色",
            "text": "紫色是3份，绿色是1份加12。4份 → 4 × 7 = 28。28 + 12 = 40。"
          },
          {
            "title": "检查",
            "text": "绿19，红57，蓝38，紫21。19 + 57 + 38 + 21 = 135。19 − 12 = 7，7是21的1/3。"
          }
        ],
        "answerCheck": "答案：紫色和绿色气球共40个。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 55,
      "sourceMethod": "Printed solution treats the 12 burst green balloons as an offset repeated through the red, blue, and green relationships, subtracts six such offsets from 135, then solves nine equal remaining-green units. No discrepancy noted.",
      "en": {
        "viewBox": "0 0 620 230",
        "svg": "<text x=\"18\" y=\"25\" font-size=\"14\" text-anchor=\"start\" fill=\"#172033\">green after 12 burst = 1 unit</text><rect x=\"235\" y=\"7\" width=\"34\" height=\"20\" rx=\"2\" fill=\"#bbf7d0\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"18\" y=\"61\" font-size=\"13\" text-anchor=\"start\" fill=\"#172033\">red = 3 × (unit + 12)</text><rect x=\"235\" y=\"42\" width=\"34\" height=\"20\" rx=\"2\" fill=\"#bbf7d0\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"252.0\" y=\"61\" font-size=\"11\" text-anchor=\"middle\" fill=\"#172033\">u</text><rect x=\"269\" y=\"42\" width=\"34\" height=\"20\" rx=\"2\" fill=\"#fecaca\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"286.0\" y=\"61\" font-size=\"11\" text-anchor=\"middle\" fill=\"#172033\">12</text><rect x=\"303\" y=\"42\" width=\"34\" height=\"20\" rx=\"2\" fill=\"#bbf7d0\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"320.0\" y=\"61\" font-size=\"11\" text-anchor=\"middle\" fill=\"#172033\">u</text><rect x=\"337\" y=\"42\" width=\"34\" height=\"20\" rx=\"2\" fill=\"#fecaca\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"354.0\" y=\"61\" font-size=\"11\" text-anchor=\"middle\" fill=\"#172033\">12</text><rect x=\"371\" y=\"42\" width=\"34\" height=\"20\" rx=\"2\" fill=\"#bbf7d0\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"388.0\" y=\"61\" font-size=\"11\" text-anchor=\"middle\" fill=\"#172033\">u</text><rect x=\"405\" y=\"42\" width=\"34\" height=\"20\" rx=\"2\" fill=\"#fecaca\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"422.0\" y=\"61\" font-size=\"11\" text-anchor=\"middle\" fill=\"#172033\">12</text><text x=\"18\" y=\"97\" font-size=\"13\" text-anchor=\"start\" fill=\"#172033\">blue = 2 × (unit + 12)</text><rect x=\"235\" y=\"78\" width=\"34\" height=\"20\" rx=\"2\" fill=\"#bbf7d0\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"252.0\" y=\"97\" font-size=\"11\" text-anchor=\"middle\" fill=\"#172033\">u</text><rect x=\"269\" y=\"78\" width=\"34\" height=\"20\" rx=\"2\" fill=\"#fecaca\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"286.0\" y=\"97\" font-size=\"11\" text-anchor=\"middle\" fill=\"#172033\">12</text><rect x=\"303\" y=\"78\" width=\"34\" height=\"20\" rx=\"2\" fill=\"#bbf7d0\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"320.0\" y=\"97\" font-size=\"11\" text-anchor=\"middle\" fill=\"#172033\">u</text><rect x=\"337\" y=\"78\" width=\"34\" height=\"20\" rx=\"2\" fill=\"#fecaca\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"354.0\" y=\"97\" font-size=\"11\" text-anchor=\"middle\" fill=\"#172033\">12</text><text x=\"18\" y=\"133\" font-size=\"13\" text-anchor=\"start\" fill=\"#172033\">original green = unit + 12</text><rect x=\"235\" y=\"114\" width=\"34\" height=\"20\" rx=\"2\" fill=\"#bbf7d0\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"252.0\" y=\"133\" font-size=\"11\" text-anchor=\"middle\" fill=\"#172033\">u</text><rect x=\"269\" y=\"114\" width=\"34\" height=\"20\" rx=\"2\" fill=\"#fecaca\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"286.0\" y=\"133\" font-size=\"11\" text-anchor=\"middle\" fill=\"#172033\">12</text><text x=\"18\" y=\"169\" font-size=\"13\" text-anchor=\"start\" fill=\"#172033\">purple = 3 units</text><rect x=\"235\" y=\"150\" width=\"34\" height=\"20\" rx=\"2\" fill=\"#c4b5fd\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"269\" y=\"150\" width=\"34\" height=\"20\" rx=\"2\" fill=\"#c4b5fd\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"303\" y=\"150\" width=\"34\" height=\"20\" rx=\"2\" fill=\"#c4b5fd\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"460\" y=\"166\" font-size=\"13\" text-anchor=\"middle\" fill=\"#172033\">9 units + 6 × 12 = 135</text><text x=\"305\" y=\"213\" font-size=\"14\" text-anchor=\"middle\" fill=\"#172033\">purple 3 units + original green (unit + 12): ___</text>",
        "alt": "Repeated unit-plus-12 balloon bars express the total relationship without the requested result."
      },
      "zh-Hans": {
        "viewBox": "0 0 620 230",
        "svg": "<text x=\"18\" y=\"25\" font-size=\"14\" text-anchor=\"start\" fill=\"#172033\">爆掉12个后绿色=1份</text><rect x=\"235\" y=\"7\" width=\"34\" height=\"20\" rx=\"2\" fill=\"#bbf7d0\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"18\" y=\"61\" font-size=\"13\" text-anchor=\"start\" fill=\"#172033\">红色=3×(1份+12)</text><rect x=\"235\" y=\"42\" width=\"34\" height=\"20\" rx=\"2\" fill=\"#bbf7d0\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"252.0\" y=\"61\" font-size=\"11\" text-anchor=\"middle\" fill=\"#172033\">u</text><rect x=\"269\" y=\"42\" width=\"34\" height=\"20\" rx=\"2\" fill=\"#fecaca\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"286.0\" y=\"61\" font-size=\"11\" text-anchor=\"middle\" fill=\"#172033\">12</text><rect x=\"303\" y=\"42\" width=\"34\" height=\"20\" rx=\"2\" fill=\"#bbf7d0\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"320.0\" y=\"61\" font-size=\"11\" text-anchor=\"middle\" fill=\"#172033\">u</text><rect x=\"337\" y=\"42\" width=\"34\" height=\"20\" rx=\"2\" fill=\"#fecaca\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"354.0\" y=\"61\" font-size=\"11\" text-anchor=\"middle\" fill=\"#172033\">12</text><rect x=\"371\" y=\"42\" width=\"34\" height=\"20\" rx=\"2\" fill=\"#bbf7d0\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"388.0\" y=\"61\" font-size=\"11\" text-anchor=\"middle\" fill=\"#172033\">u</text><rect x=\"405\" y=\"42\" width=\"34\" height=\"20\" rx=\"2\" fill=\"#fecaca\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"422.0\" y=\"61\" font-size=\"11\" text-anchor=\"middle\" fill=\"#172033\">12</text><text x=\"18\" y=\"97\" font-size=\"13\" text-anchor=\"start\" fill=\"#172033\">蓝色=2×(1份+12)</text><rect x=\"235\" y=\"78\" width=\"34\" height=\"20\" rx=\"2\" fill=\"#bbf7d0\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"252.0\" y=\"97\" font-size=\"11\" text-anchor=\"middle\" fill=\"#172033\">u</text><rect x=\"269\" y=\"78\" width=\"34\" height=\"20\" rx=\"2\" fill=\"#fecaca\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"286.0\" y=\"97\" font-size=\"11\" text-anchor=\"middle\" fill=\"#172033\">12</text><rect x=\"303\" y=\"78\" width=\"34\" height=\"20\" rx=\"2\" fill=\"#bbf7d0\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"320.0\" y=\"97\" font-size=\"11\" text-anchor=\"middle\" fill=\"#172033\">u</text><rect x=\"337\" y=\"78\" width=\"34\" height=\"20\" rx=\"2\" fill=\"#fecaca\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"354.0\" y=\"97\" font-size=\"11\" text-anchor=\"middle\" fill=\"#172033\">12</text><text x=\"18\" y=\"133\" font-size=\"13\" text-anchor=\"start\" fill=\"#172033\">原来绿色=1份+12</text><rect x=\"235\" y=\"114\" width=\"34\" height=\"20\" rx=\"2\" fill=\"#bbf7d0\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"252.0\" y=\"133\" font-size=\"11\" text-anchor=\"middle\" fill=\"#172033\">u</text><rect x=\"269\" y=\"114\" width=\"34\" height=\"20\" rx=\"2\" fill=\"#fecaca\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"286.0\" y=\"133\" font-size=\"11\" text-anchor=\"middle\" fill=\"#172033\">12</text><text x=\"18\" y=\"169\" font-size=\"13\" text-anchor=\"start\" fill=\"#172033\">紫色=3份</text><rect x=\"235\" y=\"150\" width=\"34\" height=\"20\" rx=\"2\" fill=\"#c4b5fd\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"269\" y=\"150\" width=\"34\" height=\"20\" rx=\"2\" fill=\"#c4b5fd\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"303\" y=\"150\" width=\"34\" height=\"20\" rx=\"2\" fill=\"#c4b5fd\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"460\" y=\"166\" font-size=\"13\" text-anchor=\"middle\" fill=\"#172033\">9份+6×12=135</text><text x=\"305\" y=\"213\" font-size=\"14\" text-anchor=\"middle\" fill=\"#172033\">紫色3份+原来绿色(1份+12)：___</text>",
        "alt": "重复的“1份加12”气球条表示总量关系，不写所求结果。"
      }
    }
  },
  {
    "id": 49,
    "topic": "Money",
    "question": "Michael paid $14 for 3 similar mangoes and a durian. The durian cost $2 more than each mango. What was the total cost of 5 mangoes and 4 durians?",
    "answer": "$35",
    "model": "money-units",
    "hint": "Replace the durian with the cost of a mango plus $2, then find the price of 1 mango.",
    "questionZh": "迈克尔买3个相同的芒果和1个榴莲共付$14。榴莲比每个芒果贵$2。5个芒果和4个榴莲共多少钱？",
    "hintZh": "把榴莲的价格替换为1个芒果的价格加$2，再求1个芒果的价格。",
    "solution": {
      "en": {
        "strategy": "Take away the extra $2 to find 1 mango, then find 1 durian, then the total.",
        "steps": [
          {
            "title": "Draw a model",
            "text": "Draw 3 mango bars. The durian bar is 1 mango bar and $2 more. All 4 bars make $14."
          },
          {
            "title": "Find 1 mango",
            "text": "Take away the extra $2. $14 − $2 = $12. This is 4 equal mango parts. $12 ÷ 4 = $3."
          },
          {
            "title": "Find 1 durian",
            "text": "The durian is $2 more than a mango, so add. $3 + $2 = $5."
          },
          {
            "title": "Find the total",
            "text": "5 mangoes → 5 × $3 = $15. 4 durians → 4 × $5 = $20. $15 + $20 = $35."
          },
          {
            "title": "Check",
            "text": "3 × $3 + $5 = $14, which is correct. $5 − $3 = $2, so the durian costs $2 more."
          }
        ],
        "answerCheck": "Answer: $35."
      },
      "zh-Hans": {
        "strategy": "先去掉多出的$2求1个芒果，再求1个榴莲，最后求总价。",
        "steps": [
          {
            "title": "画线段图",
            "text": "画3条芒果线段。榴莲线段是1条芒果线段再多$2。4条线段共$14。"
          },
          {
            "title": "求1个芒果",
            "text": "去掉多出的$2。$14 − $2 = $12。这是4个相等的芒果部分。$12 ÷ 4 = $3。"
          },
          {
            "title": "求1个榴莲",
            "text": "榴莲比芒果贵$2，所以相加。$3 + $2 = $5。"
          },
          {
            "title": "求总价",
            "text": "5个芒果 → 5 × $3 = $15。4个榴莲 → 4 × $5 = $20。$15 + $20 = $35。"
          },
          {
            "title": "检查",
            "text": "3 × $3 + $5 = $14，正确。$5 − $3 = $2，所以榴莲贵$2。"
          }
        ],
        "answerCheck": "答案：$35。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 56,
      "sourceMethod": "Printed solution models three mango units plus a durian made of one mango unit and a $2 extension; it removes the extension before dividing the remaining four units. No discrepancy noted.",
      "en": {
        "viewBox": "0 0 620 230",
        "svg": "<text x=\"18\" y=\"31\" font-size=\"14\" text-anchor=\"start\" fill=\"#172033\">3 mangoes</text><rect x=\"165\" y=\"12\" width=\"65\" height=\"28\" rx=\"2\" fill=\"#fde68a\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"230\" y=\"12\" width=\"65\" height=\"28\" rx=\"2\" fill=\"#fde68a\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"295\" y=\"12\" width=\"65\" height=\"28\" rx=\"2\" fill=\"#fde68a\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"18\" y=\"78\" font-size=\"14\" text-anchor=\"start\" fill=\"#172033\">durian = mango + $2</text><rect x=\"165\" y=\"59\" width=\"65\" height=\"28\" rx=\"2\" fill=\"#fde68a\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"230\" y=\"59\" width=\"35\" height=\"28\" rx=\"2\" fill=\"#fecaca\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"248\" y=\"78\" font-size=\"11\" text-anchor=\"middle\" fill=\"#172033\">$2</text><line x1=\"165\" y1=\"105\" x2=\"265\" y2=\"105\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"165\" y1=\"105\" x2=\"165\" y2=\"98\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"265\" y1=\"105\" x2=\"265\" y2=\"98\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"215.0\" y=\"121\" font-size=\"12\" text-anchor=\"middle\" fill=\"#172033\">known purchase = $14</text><text x=\"305\" y=\"88\" font-size=\"13\" text-anchor=\"middle\" fill=\"#172033\">remove $2 → 4 mango units</text><rect x=\"175\" y=\"125\" width=\"65\" height=\"28\" rx=\"2\" fill=\"#fde68a\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"240\" y=\"125\" width=\"65\" height=\"28\" rx=\"2\" fill=\"#fde68a\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"305\" y=\"125\" width=\"65\" height=\"28\" rx=\"2\" fill=\"#fde68a\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"370\" y=\"125\" width=\"65\" height=\"28\" rx=\"2\" fill=\"#fde68a\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"305\" y=\"200\" font-size=\"15\" text-anchor=\"middle\" fill=\"#172033\">5 mangoes + 4 durians: ___</text>",
        "alt": "Mango bars and a durian surcharge isolate four equal mango-price units."
      },
      "zh-Hans": {
        "viewBox": "0 0 620 230",
        "svg": "<text x=\"18\" y=\"31\" font-size=\"14\" text-anchor=\"start\" fill=\"#172033\">3个芒果</text><rect x=\"165\" y=\"12\" width=\"65\" height=\"28\" rx=\"2\" fill=\"#fde68a\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"230\" y=\"12\" width=\"65\" height=\"28\" rx=\"2\" fill=\"#fde68a\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"295\" y=\"12\" width=\"65\" height=\"28\" rx=\"2\" fill=\"#fde68a\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"18\" y=\"78\" font-size=\"14\" text-anchor=\"start\" fill=\"#172033\">榴莲=芒果+$2</text><rect x=\"165\" y=\"59\" width=\"65\" height=\"28\" rx=\"2\" fill=\"#fde68a\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"230\" y=\"59\" width=\"35\" height=\"28\" rx=\"2\" fill=\"#fecaca\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"248\" y=\"78\" font-size=\"11\" text-anchor=\"middle\" fill=\"#172033\">$2</text><line x1=\"165\" y1=\"105\" x2=\"265\" y2=\"105\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"165\" y1=\"105\" x2=\"165\" y2=\"98\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"265\" y1=\"105\" x2=\"265\" y2=\"98\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"215.0\" y=\"121\" font-size=\"12\" text-anchor=\"middle\" fill=\"#172033\">已知购买=$14</text><text x=\"305\" y=\"88\" font-size=\"13\" text-anchor=\"middle\" fill=\"#172033\">减去$2 → 4个芒果单位</text><rect x=\"175\" y=\"125\" width=\"65\" height=\"28\" rx=\"2\" fill=\"#fde68a\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"240\" y=\"125\" width=\"65\" height=\"28\" rx=\"2\" fill=\"#fde68a\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"305\" y=\"125\" width=\"65\" height=\"28\" rx=\"2\" fill=\"#fde68a\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"370\" y=\"125\" width=\"65\" height=\"28\" rx=\"2\" fill=\"#fde68a\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"305\" y=\"200\" font-size=\"15\" text-anchor=\"middle\" fill=\"#172033\">5个芒果+4个榴莲：___</text>",
        "alt": "芒果条和榴莲加价分离出4个相等的芒果价格单位。"
      }
    }
  },
  {
    "id": 50,
    "topic": "Money",
    "question": "A blouse costs 1/2 as much as a shirt. If the total cost of 3 similar blouses and a shirt is $200, what is the cost of 7 blouses and 4 shirts?",
    "answer": "$600",
    "model": "money-units",
    "hint": "Use 1 blouse as 1 unit and 1 shirt as 2 units. Convert both purchases into units.",
    "questionZh": "一件女式上衣的价格是一件衬衫的1/2。若3件相同的女式上衣和1件衬衫共$200，7件女式上衣和4件衬衫共多少钱？",
    "hintZh": "把1件女式上衣设为1份，1件衬衫设为2份。把两次购买都换算成份数。",
    "solution": {
      "en": {
        "strategy": "Let 1 blouse be 1 unit, find 1 unit, then count the units in 7 blouses and 4 shirts.",
        "steps": [
          {
            "title": "Draw a model",
            "text": "A blouse costs 1/2 as much as a shirt. So 1 blouse is 1 unit and 1 shirt is 2 units."
          },
          {
            "title": "Find 1 blouse",
            "text": "3 blouses and 1 shirt are 3 + 2 = 5 units. 5 units → $200. 1 unit → $200 ÷ 5 = $40."
          },
          {
            "title": "Count the new units",
            "text": "7 blouses are 7 units. 4 shirts are 4 × 2 = 8 units. 7 + 8 = 15 units."
          },
          {
            "title": "Find the cost",
            "text": "Each unit is $40, so multiply. 15 units → 15 × $40 = $600. 15 units is 3 × 5 units, so 3 × $200 = $600 too."
          },
          {
            "title": "Check",
            "text": "A shirt is 2 × $40 = $80. 7 × $40 + 4 × $80 = $280 + $320 = $600."
          }
        ],
        "answerCheck": "Answer: $600."
      },
      "zh-Hans": {
        "strategy": "把1件女式上衣看作1份，求1份，再数7件女式上衣和4件衬衫的份数。",
        "steps": [
          {
            "title": "画线段图",
            "text": "女式上衣的价格是衬衫的1/2。所以1件女式上衣是1份，1件衬衫是2份。"
          },
          {
            "title": "求1件女式上衣",
            "text": "3件女式上衣和1件衬衫是3 + 2 = 5份。5份 → $200。1份 → $200 ÷ 5 = $40。"
          },
          {
            "title": "数新的份数",
            "text": "7件女式上衣是7份。4件衬衫是4 × 2 = 8份。7 + 8 = 15份。"
          },
          {
            "title": "求总价",
            "text": "每份$40，所以用乘法。15份 → 15 × $40 = $600。15份是5份的3倍，所以3 × $200 = $600，也一样。"
          },
          {
            "title": "检查",
            "text": "1件衬衫是2 × $40 = $80。7 × $40 + 4 × $80 = $280 + $320 = $600。"
          }
        ],
        "answerCheck": "答案：$600。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 56,
      "sourceMethod": "Printed solution uses blouse = 1 unit and shirt = 2 units in both a five-unit known purchase and a fifteen-unit target purchase. No discrepancy noted.",
      "en": {
        "viewBox": "0 0 620 230",
        "svg": "<text x=\"20\" y=\"26\" font-size=\"14\" text-anchor=\"start\" fill=\"#172033\">known: 3 blouses + 1 shirt</text><rect x=\"25\" y=\"45\" width=\"42\" height=\"26\" rx=\"2\" fill=\"#fde68a\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"67\" y=\"45\" width=\"42\" height=\"26\" rx=\"2\" fill=\"#fde68a\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"109\" y=\"45\" width=\"42\" height=\"26\" rx=\"2\" fill=\"#fde68a\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"151\" y=\"45\" width=\"42\" height=\"26\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"193\" y=\"45\" width=\"42\" height=\"26\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"25\" y1=\"91\" x2=\"235\" y2=\"91\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"25\" y1=\"91\" x2=\"25\" y2=\"84\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"235\" y1=\"91\" x2=\"235\" y2=\"84\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"130.0\" y=\"107\" font-size=\"12\" text-anchor=\"middle\" fill=\"#172033\">$200 = 5 units</text><text x=\"88\" y=\"39\" font-size=\"11\" text-anchor=\"middle\" fill=\"#172033\">blouse = 1 unit</text><text x=\"193\" y=\"39\" font-size=\"11\" text-anchor=\"middle\" fill=\"#172033\">shirt = 2 units</text><text x=\"20\" y=\"132\" font-size=\"14\" text-anchor=\"start\" fill=\"#172033\">target: 7 blouses + 4 shirts = 15 units</text><rect x=\"25\" y=\"151\" width=\"35\" height=\"25\" rx=\"2\" fill=\"#fde68a\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"60\" y=\"151\" width=\"35\" height=\"25\" rx=\"2\" fill=\"#fde68a\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"95\" y=\"151\" width=\"35\" height=\"25\" rx=\"2\" fill=\"#fde68a\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"130\" y=\"151\" width=\"35\" height=\"25\" rx=\"2\" fill=\"#fde68a\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"165\" y=\"151\" width=\"35\" height=\"25\" rx=\"2\" fill=\"#fde68a\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"200\" y=\"151\" width=\"35\" height=\"25\" rx=\"2\" fill=\"#fde68a\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"235\" y=\"151\" width=\"35\" height=\"25\" rx=\"2\" fill=\"#fde68a\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"270\" y=\"151\" width=\"35\" height=\"25\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"305\" y=\"151\" width=\"35\" height=\"25\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"340\" y=\"151\" width=\"35\" height=\"25\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"375\" y=\"151\" width=\"35\" height=\"25\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"410\" y=\"151\" width=\"35\" height=\"25\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"445\" y=\"151\" width=\"35\" height=\"25\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"480\" y=\"151\" width=\"35\" height=\"25\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"515\" y=\"151\" width=\"35\" height=\"25\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"285\" y=\"199\" font-size=\"13\" text-anchor=\"middle\" fill=\"#172033\">1 unit = $40</text><text x=\"285\" y=\"224\" font-size=\"15\" text-anchor=\"middle\" fill=\"#172033\">target cost: ___</text>",
        "alt": "Known and target purchases are converted into blouse and shirt price units."
      },
      "zh-Hans": {
        "viewBox": "0 0 620 230",
        "svg": "<text x=\"20\" y=\"26\" font-size=\"14\" text-anchor=\"start\" fill=\"#172033\">已知：3件上衣+1件衬衫</text><rect x=\"25\" y=\"45\" width=\"42\" height=\"26\" rx=\"2\" fill=\"#fde68a\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"67\" y=\"45\" width=\"42\" height=\"26\" rx=\"2\" fill=\"#fde68a\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"109\" y=\"45\" width=\"42\" height=\"26\" rx=\"2\" fill=\"#fde68a\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"151\" y=\"45\" width=\"42\" height=\"26\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"193\" y=\"45\" width=\"42\" height=\"26\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"25\" y1=\"91\" x2=\"235\" y2=\"91\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"25\" y1=\"91\" x2=\"25\" y2=\"84\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"235\" y1=\"91\" x2=\"235\" y2=\"84\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"130.0\" y=\"107\" font-size=\"12\" text-anchor=\"middle\" fill=\"#172033\">$200=5份</text><text x=\"88\" y=\"39\" font-size=\"11\" text-anchor=\"middle\" fill=\"#172033\">上衣=1份</text><text x=\"193\" y=\"39\" font-size=\"11\" text-anchor=\"middle\" fill=\"#172033\">衬衫=2份</text><text x=\"20\" y=\"132\" font-size=\"14\" text-anchor=\"start\" fill=\"#172033\">所求：7件上衣+4件衬衫=15份</text><rect x=\"25\" y=\"151\" width=\"35\" height=\"25\" rx=\"2\" fill=\"#fde68a\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"60\" y=\"151\" width=\"35\" height=\"25\" rx=\"2\" fill=\"#fde68a\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"95\" y=\"151\" width=\"35\" height=\"25\" rx=\"2\" fill=\"#fde68a\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"130\" y=\"151\" width=\"35\" height=\"25\" rx=\"2\" fill=\"#fde68a\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"165\" y=\"151\" width=\"35\" height=\"25\" rx=\"2\" fill=\"#fde68a\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"200\" y=\"151\" width=\"35\" height=\"25\" rx=\"2\" fill=\"#fde68a\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"235\" y=\"151\" width=\"35\" height=\"25\" rx=\"2\" fill=\"#fde68a\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"270\" y=\"151\" width=\"35\" height=\"25\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"305\" y=\"151\" width=\"35\" height=\"25\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"340\" y=\"151\" width=\"35\" height=\"25\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"375\" y=\"151\" width=\"35\" height=\"25\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"410\" y=\"151\" width=\"35\" height=\"25\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"445\" y=\"151\" width=\"35\" height=\"25\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"480\" y=\"151\" width=\"35\" height=\"25\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"515\" y=\"151\" width=\"35\" height=\"25\" rx=\"2\" fill=\"#bfdbfe\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"285\" y=\"199\" font-size=\"13\" text-anchor=\"middle\" fill=\"#172033\">1份=$40</text><text x=\"285\" y=\"224\" font-size=\"15\" text-anchor=\"middle\" fill=\"#172033\">所求总价：___</text>",
        "alt": "已知购买和所求购买都换算成上衣与衬衫价格份数。"
      }
    }
  },
  {
    "id": 51,
    "topic": "Money",
    "question": "Colin paid $12 for 4 buns and 4 cakes. 3 buns cost as much as 2 cakes. What was the total cost of 6 buns and 9 cakes?",
    "answer": "$23.40",
    "model": "money-units",
    "hint": "Represent a bun and cake with equal units using 3 buns = 2 cakes, then use the $12 total.",
    "questionZh": "科林买4个面包和4块蛋糕共付$12。3个面包的价钱等于2块蛋糕的价钱。6个面包和9块蛋糕共多少钱？",
    "hintZh": "利用3个面包 = 2块蛋糕，把面包和蛋糕用相同的份数表示，再利用总价$12。",
    "solution": {
      "en": {
        "strategy": "Change the cakes into bun units, find 1 bun and 1 cake, then find the total.",
        "steps": [
          {
            "title": "Draw a model",
            "text": "3 buns cost as much as 2 cakes. Let 1 bun be 1 unit. Then 2 cakes are 3 units."
          },
          {
            "title": "Count the units",
            "text": "4 buns are 4 units. 4 cakes are 2 groups of 2 cakes, so 2 × 3 = 6 units. 4 + 6 = 10 units."
          },
          {
            "title": "Find 1 bun",
            "text": "10 units → $12. 1 unit → $12 ÷ 10 = $1.20. So 1 bun costs $1.20."
          },
          {
            "title": "Find 1 cake",
            "text": "3 buns cost 3 × $1.20 = $3.60. This is the cost of 2 cakes. $3.60 ÷ 2 = $1.80."
          },
          {
            "title": "Find the total",
            "text": "6 buns → 6 × $1.20 = $7.20. 9 cakes → 9 × $1.80 = $16.20. $7.20 + $16.20 = $23.40."
          },
          {
            "title": "Check",
            "text": "4 × $1.20 + 4 × $1.80 = $4.80 + $7.20 = $12, which is correct."
          }
        ],
        "answerCheck": "Answer: $23.40."
      },
      "zh-Hans": {
        "strategy": "把蛋糕换成面包的份数，求1个面包和1块蛋糕，再求总价。",
        "steps": [
          {
            "title": "画线段图",
            "text": "3个面包的价钱等于2块蛋糕。把1个面包看作1份，那么2块蛋糕是3份。"
          },
          {
            "title": "数份数",
            "text": "4个面包是4份。4块蛋糕是2组2块蛋糕，所以是2 × 3 = 6份。4 + 6 = 10份。"
          },
          {
            "title": "求1个面包",
            "text": "10份 → $12。1份 → $12 ÷ 10 = $1.20。所以1个面包$1.20。"
          },
          {
            "title": "求1块蛋糕",
            "text": "3个面包是3 × $1.20 = $3.60。这是2块蛋糕的价钱。$3.60 ÷ 2 = $1.80。"
          },
          {
            "title": "求总价",
            "text": "6个面包 → 6 × $1.20 = $7.20。9块蛋糕 → 9 × $1.80 = $16.20。$7.20 + $16.20 = $23.40。"
          },
          {
            "title": "检查",
            "text": "4 × $1.20 + 4 × $1.80 = $4.80 + $7.20 = $12，正确。"
          }
        ],
        "answerCheck": "答案：$23.40。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 57,
      "sourceMethod": "Printed solution uses a 10-unit model for four buns and four cakes, where three buns equal two cakes; it prices a bun first and derives a cake price from the same equivalence. No discrepancy noted.",
      "en": {
        "viewBox": "0 0 620 230",
        "svg": "<text x=\"18\" y=\"30\" font-size=\"14\" text-anchor=\"start\" fill=\"#172033\">4 buns: 1 unit each</text><rect x=\"195\" y=\"11\" width=\"42\" height=\"26\" rx=\"2\" fill=\"#fde68a\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"237\" y=\"11\" width=\"42\" height=\"26\" rx=\"2\" fill=\"#fde68a\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"279\" y=\"11\" width=\"42\" height=\"26\" rx=\"2\" fill=\"#fde68a\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"321\" y=\"11\" width=\"42\" height=\"26\" rx=\"2\" fill=\"#fde68a\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"18\" y=\"82\" font-size=\"13\" text-anchor=\"start\" fill=\"#172033\">4 cakes: two pairs; each pair = 3 bun units</text><rect x=\"195\" y=\"63\" width=\"28\" height=\"26\" rx=\"2\" fill=\"#c4b5fd\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"223\" y=\"63\" width=\"28\" height=\"26\" rx=\"2\" fill=\"#c4b5fd\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"251\" y=\"63\" width=\"28\" height=\"26\" rx=\"2\" fill=\"#c4b5fd\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"279\" y=\"63\" width=\"28\" height=\"26\" rx=\"2\" fill=\"#c4b5fd\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"307\" y=\"63\" width=\"28\" height=\"26\" rx=\"2\" fill=\"#c4b5fd\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"335\" y=\"63\" width=\"28\" height=\"26\" rx=\"2\" fill=\"#c4b5fd\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"195\" y1=\"108\" x2=\"279\" y2=\"108\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"195\" y1=\"108\" x2=\"195\" y2=\"101\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"279\" y1=\"108\" x2=\"279\" y2=\"101\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"237.0\" y=\"124\" font-size=\"12\" text-anchor=\"middle\" fill=\"#172033\">2 cakes = 3 units</text><line x1=\"279\" y1=\"108\" x2=\"363\" y2=\"108\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"279\" y1=\"108\" x2=\"279\" y2=\"101\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"363\" y1=\"108\" x2=\"363\" y2=\"101\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"321.0\" y=\"124\" font-size=\"12\" text-anchor=\"middle\" fill=\"#172033\">2 cakes = 3 units</text><text x=\"300\" y=\"42\" font-size=\"14\" text-anchor=\"middle\" fill=\"#172033\">known purchase: 10 units = $12</text><text x=\"300\" y=\"147\" font-size=\"13\" text-anchor=\"middle\" fill=\"#172033\">bun = 1 unit; cake = 1½ units</text><line x1=\"120\" y1=\"160\" x2=\"480\" y2=\"160\" stroke=\"#64748b\" stroke-width=\"1.5\"/><text x=\"300\" y=\"204\" font-size=\"15\" text-anchor=\"middle\" fill=\"#172033\">target: 6 buns + 9 cakes: ___</text>",
        "alt": "Bun and cake cost bars show two cakes equal three bun units."
      },
      "zh-Hans": {
        "viewBox": "0 0 620 230",
        "svg": "<text x=\"18\" y=\"30\" font-size=\"14\" text-anchor=\"start\" fill=\"#172033\">4个面包：每个1份</text><rect x=\"195\" y=\"11\" width=\"42\" height=\"26\" rx=\"2\" fill=\"#fde68a\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"237\" y=\"11\" width=\"42\" height=\"26\" rx=\"2\" fill=\"#fde68a\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"279\" y=\"11\" width=\"42\" height=\"26\" rx=\"2\" fill=\"#fde68a\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"321\" y=\"11\" width=\"42\" height=\"26\" rx=\"2\" fill=\"#fde68a\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"18\" y=\"82\" font-size=\"13\" text-anchor=\"start\" fill=\"#172033\">4块蛋糕：两组，每组=3个面包份</text><rect x=\"195\" y=\"63\" width=\"28\" height=\"26\" rx=\"2\" fill=\"#c4b5fd\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"223\" y=\"63\" width=\"28\" height=\"26\" rx=\"2\" fill=\"#c4b5fd\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"251\" y=\"63\" width=\"28\" height=\"26\" rx=\"2\" fill=\"#c4b5fd\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"279\" y=\"63\" width=\"28\" height=\"26\" rx=\"2\" fill=\"#c4b5fd\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"307\" y=\"63\" width=\"28\" height=\"26\" rx=\"2\" fill=\"#c4b5fd\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"335\" y=\"63\" width=\"28\" height=\"26\" rx=\"2\" fill=\"#c4b5fd\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"195\" y1=\"108\" x2=\"279\" y2=\"108\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"195\" y1=\"108\" x2=\"195\" y2=\"101\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"279\" y1=\"108\" x2=\"279\" y2=\"101\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"237.0\" y=\"124\" font-size=\"12\" text-anchor=\"middle\" fill=\"#172033\">2块蛋糕=3份</text><line x1=\"279\" y1=\"108\" x2=\"363\" y2=\"108\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"279\" y1=\"108\" x2=\"279\" y2=\"101\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"363\" y1=\"108\" x2=\"363\" y2=\"101\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"321.0\" y=\"124\" font-size=\"12\" text-anchor=\"middle\" fill=\"#172033\">2块蛋糕=3份</text><text x=\"300\" y=\"42\" font-size=\"14\" text-anchor=\"middle\" fill=\"#172033\">已知购买：10份=$12</text><text x=\"300\" y=\"147\" font-size=\"13\" text-anchor=\"middle\" fill=\"#172033\">面包=1份；蛋糕=1½份</text><line x1=\"120\" y1=\"160\" x2=\"480\" y2=\"160\" stroke=\"#64748b\" stroke-width=\"1.5\"/><text x=\"300\" y=\"204\" font-size=\"15\" text-anchor=\"middle\" fill=\"#172033\">所求：6个面包+9块蛋糕：___</text>",
        "alt": "面包和蛋糕价格条显示两块蛋糕等于3个面包份。"
      }
    }
  },
  {
    "id": 52,
    "topic": "Money",
    "question": "The total cost of a radio, a clock and a blender is $215. The radio costs $35 more than the blender. The blender costs $45 more than the clock. What is the cost of the radio?",
    "answer": "$110",
    "model": "money-units",
    "hint": "Treat the clock as a base amount. Write the blender and radio as that amount plus their stated differences.",
    "questionZh": "一台收音机、一座时钟和一台搅拌机的总价是$215。收音机比搅拌机贵$35，搅拌机比时钟贵$45。收音机多少钱？",
    "hintZh": "把时钟的价格看作基准金额，把搅拌机和收音机写成这个金额加上题中给出的差额。",
    "solution": {
      "en": {
        "strategy": "Take away the extra amounts to find 3 equal units, find the clock, then build up the radio.",
        "steps": [
          {
            "title": "Draw a model",
            "text": "The clock is 1 unit. The blender is 1 unit and $45. The radio is 1 unit, $45 and $35."
          },
          {
            "title": "Find 3 units",
            "text": "The extras are $45 + $35 + $45 = $125. Take them away. $215 − $125 = $90. This is 3 units."
          },
          {
            "title": "Find the clock",
            "text": "3 units → $90. 1 unit → $90 ÷ 3 = $30. So the clock costs $30."
          },
          {
            "title": "Find the radio",
            "text": "The radio is 1 unit, $45 and $35, so add. $30 + $45 + $35 = $110."
          },
          {
            "title": "Check",
            "text": "Blender = $30 + $45 = $75. $30 + $75 + $110 = $215. $110 − $75 = $35, which is correct."
          }
        ],
        "answerCheck": "Clock $30, blender $75, and radio $110 give $30 + $75 + $110 = $215. The radio costs $110."
      },
      "zh-Hans": {
        "strategy": "先去掉多出的钱得到3个相等的份，求时钟，再求收音机。",
        "steps": [
          {
            "title": "画线段图",
            "text": "时钟是1份。搅拌机是1份加$45。收音机是1份加$45再加$35。"
          },
          {
            "title": "求3份",
            "text": "多出的钱是$45 + $35 + $45 = $125。去掉它们。$215 − $125 = $90。这是3份。"
          },
          {
            "title": "求时钟",
            "text": "3份 → $90。1份 → $90 ÷ 3 = $30。所以时钟$30。"
          },
          {
            "title": "求收音机",
            "text": "收音机是1份加$45再加$35，所以相加。$30 + $45 + $35 = $110。"
          },
          {
            "title": "检查",
            "text": "搅拌机 = $30 + $45 = $75。$30 + $75 + $110 = $215。$110 − $75 = $35，正确。"
          }
        ],
        "answerCheck": "时钟$30、搅拌机$75、收音机$110，且$30 + $75 + $110 = $215。因此收音机价格是$110。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 57,
      "sourceMethod": "No canonical/source discrepancy noted. Equal-unit price bars: clock is the base unit; blender adds $45; radio adds a further $35. Remove the added differences from the three-item total, then divide the equal bases and rebuild the radio.",
      "en": {
        "viewBox": "0 0 720 300",
        "svg": "<g font-family=\"Arial, sans-serif\" fill=\"#1f2937\"><text x=\"20\" y=\"26\" font-size=\"18\" font-weight=\"bold\">Equal-base price bars</text><text x=\"20\" y=\"62\" font-size=\"13\">clock</text><rect x=\"150\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#dbeafe\" stroke=\"#475569\"/><text x=\"220\" y=\"62\" font-size=\"12\">base</text><text x=\"20\" y=\"98\" font-size=\"13\">blender</text><rect x=\"150\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#475569\"/><rect x=\"208\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#d1fae5\" stroke=\"#475569\"/><text x=\"278\" y=\"98\" font-size=\"12\">base | $45</text><text x=\"20\" y=\"134\" font-size=\"13\">radio</text><rect x=\"150\" y=\"116\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"208\" y=\"116\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fecaca\" stroke=\"#475569\"/><rect x=\"266\" y=\"116\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#dbeafe\" stroke=\"#475569\"/><text x=\"336\" y=\"134\" font-size=\"12\">base | $45 | $35</text><text x=\"20\" y=\"162\" font-size=\"15\">All 3 = $215</text><text x=\"20\" y=\"184\" font-size=\"15\"> $215 − ($45 + $45 + $35) = 3 equal bases</text><text x=\"20\" y=\"206\" font-size=\"15\">radio = base + $45 + $35 = ___</text></g>",
        "alt": "Equal-base price bars. radio = base + $45 + $35 = ___"
      },
      "zh-Hans": {
        "viewBox": "0 0 720 300",
        "svg": "<g font-family=\"Arial, sans-serif\" fill=\"#1f2937\"><text x=\"20\" y=\"26\" font-size=\"18\" font-weight=\"bold\">相等基准价格条</text><text x=\"20\" y=\"62\" font-size=\"13\">时钟</text><rect x=\"150\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#dbeafe\" stroke=\"#475569\"/><text x=\"220\" y=\"62\" font-size=\"12\">基准</text><text x=\"20\" y=\"98\" font-size=\"13\">搅拌机</text><rect x=\"150\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#475569\"/><rect x=\"208\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#d1fae5\" stroke=\"#475569\"/><text x=\"278\" y=\"98\" font-size=\"12\">基准 | $45</text><text x=\"20\" y=\"134\" font-size=\"13\">收音机</text><rect x=\"150\" y=\"116\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"208\" y=\"116\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fecaca\" stroke=\"#475569\"/><rect x=\"266\" y=\"116\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#dbeafe\" stroke=\"#475569\"/><text x=\"336\" y=\"134\" font-size=\"12\">基准 | $45 | $35</text><text x=\"20\" y=\"162\" font-size=\"15\">三件共 = $215</text><text x=\"20\" y=\"184\" font-size=\"15\">$215 − ($45 + $45 + $35) = 3个相等基准</text><text x=\"20\" y=\"206\" font-size=\"15\">收音机 = 基准 + $45 + $35 = ___</text></g>",
        "alt": "相等基准价格条。收音机 = 基准 + $45 + $35 = ___"
      }
    }
  },
  {
    "id": 53,
    "topic": "Money",
    "question": "Betty had 2 times as much money as Johnson. After Betty spent $350, she had $25 less than Johnson. Find the total amount of money they had at 1st.",
    "answer": "$975",
    "model": "bar-change",
    "hint": "After Betty spends $350, compare her amount with Johnson's unchanged amount to find Johnson's money.",
    "questionZh": "贝蒂的钱是约翰逊的2倍。贝蒂花掉$350后，她的钱比约翰逊少$25。求他们开始时的钱总数。",
    "hintZh": "贝蒂花掉$350后，将她的钱与约翰逊未变的钱比较，求出约翰逊的钱。",
    "solution": {
      "en": {
        "strategy": "Use the model to find 1 unit, which is Johnson's money, then find 3 units.",
        "steps": [
          {
            "title": "Draw a model",
            "text": "Johnson is 1 unit. Betty is 2 units. After spending, Betty has $25 less than 1 unit."
          },
          {
            "title": "Look at what Betty spent",
            "text": "Betty had 2 units. She kept $25 less than 1 unit. So the $350 she spent is 1 unit and $25."
          },
          {
            "title": "Find 1 unit",
            "text": "Take away the $25. 1 unit = $350 − $25 = $325. This is Johnson's money."
          },
          {
            "title": "Find the total",
            "text": "Together they had 2 + 1 = 3 units. 3 × $325 = $975."
          },
          {
            "title": "Check",
            "text": "Betty had 2 × $325 = $650. $650 − $350 = $300. $325 − $300 = $25, which is correct."
          }
        ],
        "answerCheck": "After Betty spends $350, she has $650 − $350 = $300, which is $25 less than Johnson's $325. Their original total was $975."
      },
      "zh-Hans": {
        "strategy": "用线段图求1份，也就是约翰逊的钱，再求3份。",
        "steps": [
          {
            "title": "画线段图",
            "text": "约翰逊是1份。贝蒂是2份。花钱后，贝蒂比1份少$25。"
          },
          {
            "title": "看贝蒂花的钱",
            "text": "贝蒂原来有2份。她留下的比1份少$25。所以她花掉的$350是1份加$25。"
          },
          {
            "title": "求1份",
            "text": "去掉$25。1份 = $350 − $25 = $325。这是约翰逊的钱。"
          },
          {
            "title": "求总数",
            "text": "他们共有2 + 1 = 3份。3 × $325 = $975。"
          },
          {
            "title": "检查",
            "text": "贝蒂有2 × $325 = $650。$650 − $350 = $300。$325 − $300 = $25，正确。"
          }
        ],
        "answerCheck": "贝蒂花钱后有$650 − $350 = $300，正好比约翰逊的$325少$25。开始时2人共有$975。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 58,
      "sourceMethod": "No canonical/source discrepancy noted. A before-and-after comparison bar shows Betty initially at two Johnson units; her $350 spending leaves her $25 below Johnson, so the gap between one unit and the post-spending comparison fixes Johnson's unit.",
      "en": {
        "viewBox": "0 0 720 300",
        "svg": "<g font-family=\"Arial, sans-serif\" fill=\"#1f2937\"><text x=\"20\" y=\"26\" font-size=\"18\" font-weight=\"bold\">Betty before and after</text><text x=\"20\" y=\"62\" font-size=\"13\">Betty, first</text><rect x=\"150\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#dbeafe\" stroke=\"#475569\"/><rect x=\"208\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#475569\"/><text x=\"278\" y=\"62\" font-size=\"12\">1 unit | 1 unit</text><text x=\"20\" y=\"98\" font-size=\"13\">Betty, after</text><rect x=\"150\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#475569\"/><rect x=\"208\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#d1fae5\" stroke=\"#475569\"/><text x=\"278\" y=\"98\" font-size=\"12\">1 unit | spent $350</text><text x=\"20\" y=\"134\" font-size=\"13\">Johnson</text><rect x=\"150\" y=\"116\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#d1fae5\" stroke=\"#475569\"/><text x=\"220\" y=\"134\" font-size=\"12\">1 unit; gap $25</text><text x=\"20\" y=\"162\" font-size=\"15\">$350 − $25 = 1 unit = $325</text><text x=\"20\" y=\"184\" font-size=\"15\">initial total = 3 units = ___</text></g>",
        "alt": "Betty before and after. initial total = 3 units = ___"
      },
      "zh-Hans": {
        "viewBox": "0 0 720 300",
        "svg": "<g font-family=\"Arial, sans-serif\" fill=\"#1f2937\"><text x=\"20\" y=\"26\" font-size=\"18\" font-weight=\"bold\">贝蒂花钱前后</text><text x=\"20\" y=\"62\" font-size=\"13\">贝蒂，开始</text><rect x=\"150\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#dbeafe\" stroke=\"#475569\"/><rect x=\"208\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#475569\"/><text x=\"278\" y=\"62\" font-size=\"12\">1单位 | 1单位</text><text x=\"20\" y=\"98\" font-size=\"13\">贝蒂，花钱后</text><rect x=\"150\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#475569\"/><rect x=\"208\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#d1fae5\" stroke=\"#475569\"/><text x=\"278\" y=\"98\" font-size=\"12\">1单位 | 花去 $350</text><text x=\"20\" y=\"134\" font-size=\"13\">约翰逊</text><rect x=\"150\" y=\"116\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#d1fae5\" stroke=\"#475569\"/><text x=\"220\" y=\"134\" font-size=\"12\">1单位；相差 $25</text><text x=\"20\" y=\"162\" font-size=\"15\">$350 − $25 = 1单位 = $325</text><text x=\"20\" y=\"184\" font-size=\"15\">开始总数 = 3单位 = ___</text></g>",
        "alt": "贝蒂花钱前后。开始总数 = 3单位 = ___"
      }
    }
  },
  {
    "id": 54,
    "topic": "Money",
    "question": "Connie and Alice had an equal amount of money at 1st. Connie gave Alice $126 and Alice had 4 times as much money as Connie in the end. How much money did Connie have at 1st?",
    "answer": "$210",
    "model": "bar-change",
    "hint": "The $126 transfer creates a difference between the final amounts. Model the final 4:1 ratio.",
    "questionZh": "康妮和爱丽丝开始时的钱一样多。康妮给爱丽丝$126后，最后爱丽丝的钱是康妮的4倍。康妮开始时有多少钱？",
    "hintZh": "转移$126使最后金额产生差距。把最后的金额按4:1比例表示。",
    "solution": {
      "en": {
        "strategy": "Draw both girls with 5 units, use the 3 units Connie gave to find 1 unit, then find 5 units.",
        "steps": [
          {
            "title": "Draw a model",
            "text": "They start with equal money, so draw 2 bars of 5 units each. Connie gives Alice 3 units."
          },
          {
            "title": "See why this works",
            "text": "Connie has 5 − 3 = 2 units left. Alice has 5 + 3 = 8 units. 8 = 4 × 2, so Alice has 4 times Connie."
          },
          {
            "title": "Find 1 unit",
            "text": "Connie gave $126, which is 3 units. 3 units → $126. 1 unit → $126 ÷ 3 = $42."
          },
          {
            "title": "Find Connie's money at 1st",
            "text": "Connie had 5 units at 1st. 5 × $42 = $210."
          },
          {
            "title": "Check",
            "text": "Connie: $210 − $126 = $84. Alice: $210 + $126 = $336. 4 × $84 = $336, which is correct."
          }
        ],
        "answerCheck": "Connie ends with $210 − $126 = $84 and Alice ends with $210 + $126 = $336. Since $336 = 4 × $84, Connie had $210 at 1st."
      },
      "zh-Hans": {
        "strategy": "把2人开始时都画成5份，用康妮给出的3份求1份，再求5份。",
        "steps": [
          {
            "title": "画线段图",
            "text": "开始时2人的钱一样多，所以画2条线段，各5份。康妮给爱丽丝3份。"
          },
          {
            "title": "看看为什么这样画",
            "text": "康妮剩5 − 3 = 2份。爱丽丝有5 + 3 = 8份。8 = 4 × 2，所以爱丽丝的钱是康妮的4倍。"
          },
          {
            "title": "求1份",
            "text": "康妮给出$126，就是3份。3份 → $126。1份 → $126 ÷ 3 = $42。"
          },
          {
            "title": "求康妮开始时的钱",
            "text": "康妮开始时有5份。5 × $42 = $210。"
          },
          {
            "title": "检查",
            "text": "康妮：$210 − $126 = $84。爱丽丝：$210 + $126 = $336。4 × $84 = $336，正确。"
          }
        ],
        "answerCheck": "康妮最后有$210 − $126 = $84，爱丽丝最后有$210 + $126 = $336，而$336 = 4 × $84。因此康妮开始时有$210。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 58,
      "sourceMethod": "No canonical/source discrepancy noted. The printed transfer model starts with equal five-unit bars; $126 is three units moved from Connie to Alice, leaving their final amounts as two and eight units, respectively—the stated 4:1 ratio.",
      "en": {
        "viewBox": "0 0 720 300",
        "svg": "<g font-family=\"Arial, sans-serif\" fill=\"#1f2937\"><text x=\"20\" y=\"26\" font-size=\"18\" font-weight=\"bold\">Transfer changes equal bars</text><text x=\"20\" y=\"62\" font-size=\"13\">Connie, start</text><rect x=\"150\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#dbeafe\" stroke=\"#475569\"/><rect x=\"208\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#475569\"/><rect x=\"266\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"324\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fecaca\" stroke=\"#475569\"/><rect x=\"382\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#dbeafe\" stroke=\"#475569\"/><text x=\"452\" y=\"62\" font-size=\"12\">1 | 1 | moved | moved | moved</text><text x=\"20\" y=\"98\" font-size=\"13\">Alice, start</text><rect x=\"150\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#475569\"/><rect x=\"208\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"266\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fecaca\" stroke=\"#475569\"/><rect x=\"324\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#dbeafe\" stroke=\"#475569\"/><rect x=\"382\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#475569\"/><text x=\"452\" y=\"98\" font-size=\"12\">1 | 1 | 1 | 1 | 1</text><text x=\"20\" y=\"134\" font-size=\"13\">Connie, final</text><rect x=\"150\" y=\"116\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"208\" y=\"116\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fecaca\" stroke=\"#475569\"/><text x=\"278\" y=\"134\" font-size=\"12\">1 | 1</text><text x=\"20\" y=\"170\" font-size=\"13\">Alice, final</text><rect x=\"150.0\" y=\"152\" width=\"55.0\" height=\"27\" rx=\"3\" fill=\"#fecaca\" stroke=\"#475569\"/><rect x=\"205.0\" y=\"152\" width=\"55.0\" height=\"27\" rx=\"3\" fill=\"#dbeafe\" stroke=\"#475569\"/><rect x=\"260.0\" y=\"152\" width=\"55.0\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#475569\"/><rect x=\"315.0\" y=\"152\" width=\"55.0\" height=\"27\" rx=\"3\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"370.0\" y=\"152\" width=\"55.0\" height=\"27\" rx=\"3\" fill=\"#fecaca\" stroke=\"#475569\"/><rect x=\"425.0\" y=\"152\" width=\"55.0\" height=\"27\" rx=\"3\" fill=\"#dbeafe\" stroke=\"#475569\"/><rect x=\"480.0\" y=\"152\" width=\"55.0\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#475569\"/><rect x=\"535.0\" y=\"152\" width=\"55.0\" height=\"27\" rx=\"3\" fill=\"#d1fae5\" stroke=\"#475569\"/><text x=\"602.0\" y=\"170\" font-size=\"12\">5 original + 3 moved</text><text x=\"20\" y=\"198\" font-size=\"15\">3 moved units = $126</text><text x=\"20\" y=\"220\" font-size=\"15\">1 unit = $126 ÷ 3 = $42</text><text x=\"20\" y=\"242\" font-size=\"15\">Connie at start = 5 units = ___</text><text x=\"20\" y=\"294\" font-size=\"15\">final ratio: 2 units : 8 units = 1 : 4</text></g>",
        "alt": "Transfer changes equal bars. Connie at start = 5 units = ___"
      },
      "zh-Hans": {
        "viewBox": "0 0 720 300",
        "svg": "<g font-family=\"Arial, sans-serif\" fill=\"#1f2937\"><text x=\"20\" y=\"26\" font-size=\"18\" font-weight=\"bold\">移走后改变相等条</text><text x=\"20\" y=\"62\" font-size=\"13\">康妮，开始</text><rect x=\"150\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#dbeafe\" stroke=\"#475569\"/><rect x=\"208\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#475569\"/><rect x=\"266\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"324\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fecaca\" stroke=\"#475569\"/><rect x=\"382\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#dbeafe\" stroke=\"#475569\"/><text x=\"452\" y=\"62\" font-size=\"12\">1 | 1 | 移走 | 移走 | 移走</text><text x=\"20\" y=\"98\" font-size=\"13\">爱丽丝，开始</text><rect x=\"150\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#475569\"/><rect x=\"208\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"266\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fecaca\" stroke=\"#475569\"/><rect x=\"324\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#dbeafe\" stroke=\"#475569\"/><rect x=\"382\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#475569\"/><text x=\"452\" y=\"98\" font-size=\"12\">1 | 1 | 1 | 1 | 1</text><text x=\"20\" y=\"134\" font-size=\"13\">康妮，最后</text><rect x=\"150\" y=\"116\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"208\" y=\"116\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fecaca\" stroke=\"#475569\"/><text x=\"278\" y=\"134\" font-size=\"12\">1 | 1</text><text x=\"20\" y=\"170\" font-size=\"13\">爱丽丝，最后</text><rect x=\"150.0\" y=\"152\" width=\"55.0\" height=\"27\" rx=\"3\" fill=\"#fecaca\" stroke=\"#475569\"/><rect x=\"205.0\" y=\"152\" width=\"55.0\" height=\"27\" rx=\"3\" fill=\"#dbeafe\" stroke=\"#475569\"/><rect x=\"260.0\" y=\"152\" width=\"55.0\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#475569\"/><rect x=\"315.0\" y=\"152\" width=\"55.0\" height=\"27\" rx=\"3\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"370.0\" y=\"152\" width=\"55.0\" height=\"27\" rx=\"3\" fill=\"#fecaca\" stroke=\"#475569\"/><rect x=\"425.0\" y=\"152\" width=\"55.0\" height=\"27\" rx=\"3\" fill=\"#dbeafe\" stroke=\"#475569\"/><rect x=\"480.0\" y=\"152\" width=\"55.0\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#475569\"/><rect x=\"535.0\" y=\"152\" width=\"55.0\" height=\"27\" rx=\"3\" fill=\"#d1fae5\" stroke=\"#475569\"/><text x=\"602.0\" y=\"170\" font-size=\"12\">5个原有 + 3个移来</text><text x=\"20\" y=\"198\" font-size=\"15\">移走的3单位 = $126</text><text x=\"20\" y=\"220\" font-size=\"15\">1单位 = $126 ÷ 3 = $42</text><text x=\"20\" y=\"242\" font-size=\"15\">康妮开始 = 5单位 = ___</text><text x=\"20\" y=\"294\" font-size=\"15\">最后比例：2单位 : 8单位 = 1 : 4</text></g>",
        "alt": "移走后改变相等条。康妮开始 = 5单位 = ___"
      }
    }
  },
  {
    "id": 55,
    "topic": "Money",
    "question": "Terence and Winnie had a total of 27 coins. When Terence gave Winnie 1/4 of his coins, she had 2 times as many coins as him. Winnie then found out that she had 2 times as many 20-cent coins as 10-cent coins. How much money did she have in the end?",
    "answer": "$3",
    "model": "bar-change",
    "hint": "1st find Winnie's final number of coins using the transfer and total of 27. Then split them in the 2:1 ratio of 20-cent to 10-cent coins.",
    "questionZh": "特伦斯和温妮共有27枚硬币。特伦斯把自己硬币的1/4给温妮后，她的硬币数量是他的2倍。温妮随后发现，她的20分硬币数量是10分硬币的2倍。她最后有多少钱？",
    "hintZh": "先利用转移和总数27求温妮最后的硬币数，再按20分硬币与10分硬币2:1的比例分配。",
    "solution": {
      "en": {
        "strategy": "Use units to find Winnie's coins, split them into 10-cent and 20-cent coins, then find her money.",
        "steps": [
          {
            "title": "Draw a model",
            "text": "Terence has 4 units and gives 1/4, which is 1 unit. He keeps 3 units. Winnie then has 2 × 3 = 6 units."
          },
          {
            "title": "Find Winnie's coins",
            "text": "The total stays 27 coins. 3 + 6 = 9 units. 1 unit → 27 ÷ 9 = 3. 6 units → 6 × 3 = 18 coins."
          },
          {
            "title": "Draw another model",
            "text": "She has 2 times as many 20-cent coins as 10-cent coins. So 10-cent is 1 part and 20-cent is 2 parts. 3 parts → 18 coins."
          },
          {
            "title": "Find each kind of coin",
            "text": "10-cent coins: 18 ÷ 3 = 6. 20-cent coins: 2 × 6 = 12."
          },
          {
            "title": "Find her money",
            "text": "6 × 10¢ = 60¢. 12 × 20¢ = 240¢. 60¢ + 240¢ = 300¢. 100¢ = $1, so 300¢ = $3."
          },
          {
            "title": "Check",
            "text": "Terence had 4 × 3 = 12 coins and gave 3. He has 9. Winnie has 18 = 2 × 9. 6 + 12 = 18 coins."
          }
        ],
        "answerCheck": "$2.40 + $0.60 = $3, so Winnie had $3 in the end."
      },
      "zh-Hans": {
        "strategy": "先用份数求温妮的硬币，再分成10分和20分硬币，最后求她的钱。",
        "steps": [
          {
            "title": "画线段图",
            "text": "特伦斯有4份，给出1/4，也就是1份。他还有3份。温妮就有2 × 3 = 6份。"
          },
          {
            "title": "求温妮的硬币",
            "text": "总数仍是27枚。3 + 6 = 9份。1份 → 27 ÷ 9 = 3。6份 → 6 × 3 = 18枚。"
          },
          {
            "title": "再画1个线段图",
            "text": "20分硬币是10分硬币的2倍。所以10分是1部分，20分是2部分。3部分 → 18枚。"
          },
          {
            "title": "求每种硬币",
            "text": "10分硬币：18 ÷ 3 = 6枚。20分硬币：2 × 6 = 12枚。"
          },
          {
            "title": "求她的钱",
            "text": "6 × 10¢ = 60¢。12 × 20¢ = 240¢。60¢ + 240¢ = 300¢。100¢ = $1，所以300¢ = $3。"
          },
          {
            "title": "检查",
            "text": "特伦斯有4 × 3 = 12枚，给出3枚，还有9枚。温妮有18 = 2 × 9枚。6 + 12 = 18枚。"
          }
        ],
        "answerCheck": "$2.40 + $0.60 = $3，所以温妮最后有$3。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 58,
      "sourceMethod": "No canonical/source discrepancy noted. The printed method uses the conserved 27-coin total and final Winnie:Terence ratio 2:1 to find Winnie's final count, then a second 2:1 denomination bar for 20-cent versus 10-cent coins.",
      "en": {
        "viewBox": "0 0 720 300",
        "svg": "<g font-family=\"Arial, sans-serif\" fill=\"#1f2937\"><text x=\"20\" y=\"26\" font-size=\"18\" font-weight=\"bold\">Two ratio steps</text><text x=\"20\" y=\"62\" font-size=\"13\">Terence</text><rect x=\"150\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#dbeafe\" stroke=\"#475569\"/><text x=\"220\" y=\"62\" font-size=\"12\">1 part</text><text x=\"20\" y=\"98\" font-size=\"13\">Winnie</text><rect x=\"150\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#475569\"/><rect x=\"208\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#d1fae5\" stroke=\"#475569\"/><text x=\"278\" y=\"98\" font-size=\"12\">1 part | 1 part</text><text x=\"20\" y=\"134\" font-size=\"13\">Winnie: 10¢ : 20¢</text><rect x=\"150\" y=\"116\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"208\" y=\"116\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fecaca\" stroke=\"#475569\"/><rect x=\"266\" y=\"116\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#dbeafe\" stroke=\"#475569\"/><text x=\"336\" y=\"134\" font-size=\"12\">6 coins | 12 coins</text><text x=\"20\" y=\"162\" font-size=\"15\">27 coins → Winnie = 18 coins</text><text x=\"20\" y=\"184\" font-size=\"15\">6 × 10¢ + 12 × 20¢ = ___</text></g>",
        "alt": "Two ratio steps. 6 × 10¢ + 12 × 20¢ = ___"
      },
      "zh-Hans": {
        "viewBox": "0 0 720 300",
        "svg": "<g font-family=\"Arial, sans-serif\" fill=\"#1f2937\"><text x=\"20\" y=\"26\" font-size=\"18\" font-weight=\"bold\">两个比例步骤</text><text x=\"20\" y=\"62\" font-size=\"13\">特伦斯</text><rect x=\"150\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#dbeafe\" stroke=\"#475569\"/><text x=\"220\" y=\"62\" font-size=\"12\">1份</text><text x=\"20\" y=\"98\" font-size=\"13\">温妮</text><rect x=\"150\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#475569\"/><rect x=\"208\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#d1fae5\" stroke=\"#475569\"/><text x=\"278\" y=\"98\" font-size=\"12\">1份 | 1份</text><text x=\"20\" y=\"134\" font-size=\"13\">温妮：10¢ : 20¢</text><rect x=\"150\" y=\"116\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"208\" y=\"116\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fecaca\" stroke=\"#475569\"/><rect x=\"266\" y=\"116\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#dbeafe\" stroke=\"#475569\"/><text x=\"336\" y=\"134\" font-size=\"12\">6枚 | 12枚</text><text x=\"20\" y=\"162\" font-size=\"15\">27枚硬币 → 温妮 = 18枚</text><text x=\"20\" y=\"184\" font-size=\"15\">6 × 10¢ + 12 × 20¢ = ___</text></g>",
        "alt": "两个比例步骤。6 × 10¢ + 12 × 20¢ = ___"
      }
    }
  },
  {
    "id": 56,
    "topic": "Money",
    "question": "Hazel had enough money to buy 25 chocolate cookies. Each chocolate cookie cost as much as 2 butter cookies. Hazel borrowed another $6 from her mother to buy 20 chocolate cookies and 20 butter cookies. How much money did Hazel have at 1st?",
    "answer": "$30",
    "model": "money-units",
    "hint": "Convert 20 butter cookies into an equivalent number of chocolate cookies and compare the 2 purchases.",
    "questionZh": "黑兹尔的钱刚好可以买25块巧克力饼干。每块巧克力饼干的价钱等于2块黄油饼干的价钱。她向母亲借了$6后，买20块巧克力饼干和20块黄油饼干。黑兹尔开始时有多少钱？",
    "hintZh": "每1块巧克力饼干相当于2块黄油饼干。把20块黄油饼干换算成等价数量的巧克力饼干，比较2次购买。",
    "solution": {
      "en": {
        "strategy": "Change all the cookies into chocolate cookies, find the cost of 1, then find Hazel's money.",
        "steps": [
          {
            "title": "Compare the cookies",
            "text": "1 chocolate cookie costs as much as 2 butter cookies. So 20 butter cookies cost as much as 10 chocolate cookies."
          },
          {
            "title": "Change to chocolate cookies",
            "text": "20 chocolate and 20 butter cookies cost as much as 20 + 10 = 30 chocolate cookies."
          },
          {
            "title": "Find what $6 buys",
            "text": "Her money buys 25 chocolate cookies. With $6 more, it buys 30. So 30 − 25 = 5 chocolate cookies → $6."
          },
          {
            "title": "Find 1 chocolate cookie",
            "text": "$6 = 600¢. 1 chocolate cookie → 600¢ ÷ 5 = 120¢."
          },
          {
            "title": "Find her money",
            "text": "She had enough for 25 chocolate cookies. 25 × 120¢ = 3000¢ = $30."
          },
          {
            "title": "Check",
            "text": "A butter cookie is 120¢ ÷ 2 = 60¢. 20 × 120¢ + 20 × 60¢ = 3600¢ = $36. $30 + $6 = $36."
          }
        ],
        "answerCheck": "25 chocolate cookies cost $30. Adding the $6 borrowed gives $36, which pays for 30 chocolate-cookie price units at $1.20 each. Hazel had $30 at 1st."
      },
      "zh-Hans": {
        "strategy": "把所有饼干换成巧克力饼干，求1块的价钱，再求黑兹尔的钱。",
        "steps": [
          {
            "title": "比较饼干",
            "text": "1块巧克力饼干的价钱等于2块黄油饼干。所以20块黄油饼干等于10块巧克力饼干。"
          },
          {
            "title": "换成巧克力饼干",
            "text": "20块巧克力饼干和20块黄油饼干，等于20 + 10 = 30块巧克力饼干。"
          },
          {
            "title": "求$6能买多少",
            "text": "她的钱能买25块巧克力饼干。多$6后能买30块。所以30 − 25 = 5块巧克力饼干 → $6。"
          },
          {
            "title": "求1块巧克力饼干",
            "text": "$6 = 600¢。1块巧克力饼干 → 600¢ ÷ 5 = 120¢。"
          },
          {
            "title": "求她的钱",
            "text": "她的钱刚好买25块巧克力饼干。25 × 120¢ = 3000¢ = $30。"
          },
          {
            "title": "检查",
            "text": "1块黄油饼干是120¢ ÷ 2 = 60¢。20 × 120¢ + 20 × 60¢ = 3600¢ = $36。$30 + $6 = $36。"
          }
        ],
        "answerCheck": "25块巧克力饼干值$30。加上借来的$6共有$36，正好能买30个每个$1.20的巧克力饼干价钱单位。因此开始时有$30。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 59,
      "sourceMethod": "No canonical/source discrepancy noted. A price-equivalence bar shows two butter cookies equal one chocolate cookie. Convert 20 butter cookies to 10 chocolate-cookie units, compare the later 30-unit purchase with the original 25-unit capacity, and use the five-unit $6 difference.",
      "en": {
        "viewBox": "0 0 720 300",
        "svg": "<g font-family=\"Arial, sans-serif\" fill=\"#1f2937\"><text x=\"20\" y=\"26\" font-size=\"18\" font-weight=\"bold\">Cookie-price equivalence</text><text x=\"20\" y=\"62\" font-size=\"13\">1 chocolate cookie</text><rect x=\"150\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#dbeafe\" stroke=\"#475569\"/><text x=\"220\" y=\"62\" font-size=\"12\">one price unit</text><text x=\"20\" y=\"98\" font-size=\"13\">2 butter cookies</text><rect x=\"150\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#475569\"/><rect x=\"208\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#d1fae5\" stroke=\"#475569\"/><text x=\"278\" y=\"98\" font-size=\"12\">same | price</text><text x=\"20\" y=\"134\" font-size=\"13\">money</text><rect x=\"150\" y=\"116\" width=\"15\" height=\"27\" rx=\"2\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"165\" y=\"116\" width=\"15\" height=\"27\" rx=\"2\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"180\" y=\"116\" width=\"15\" height=\"27\" rx=\"2\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"195\" y=\"116\" width=\"15\" height=\"27\" rx=\"2\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"210\" y=\"116\" width=\"15\" height=\"27\" rx=\"2\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"225\" y=\"116\" width=\"15\" height=\"27\" rx=\"2\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"240\" y=\"116\" width=\"15\" height=\"27\" rx=\"2\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"255\" y=\"116\" width=\"15\" height=\"27\" rx=\"2\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"270\" y=\"116\" width=\"15\" height=\"27\" rx=\"2\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"285\" y=\"116\" width=\"15\" height=\"27\" rx=\"2\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"300\" y=\"116\" width=\"15\" height=\"27\" rx=\"2\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"315\" y=\"116\" width=\"15\" height=\"27\" rx=\"2\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"330\" y=\"116\" width=\"15\" height=\"27\" rx=\"2\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"345\" y=\"116\" width=\"15\" height=\"27\" rx=\"2\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"360\" y=\"116\" width=\"15\" height=\"27\" rx=\"2\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"375\" y=\"116\" width=\"15\" height=\"27\" rx=\"2\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"390\" y=\"116\" width=\"15\" height=\"27\" rx=\"2\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"405\" y=\"116\" width=\"15\" height=\"27\" rx=\"2\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"420\" y=\"116\" width=\"15\" height=\"27\" rx=\"2\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"435\" y=\"116\" width=\"15\" height=\"27\" rx=\"2\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"450\" y=\"116\" width=\"15\" height=\"27\" rx=\"2\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"465\" y=\"116\" width=\"15\" height=\"27\" rx=\"2\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"480\" y=\"116\" width=\"15\" height=\"27\" rx=\"2\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"495\" y=\"116\" width=\"15\" height=\"27\" rx=\"2\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"510\" y=\"116\" width=\"15\" height=\"27\" rx=\"2\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"525\" y=\"116\" width=\"15\" height=\"27\" rx=\"2\" fill=\"#fecaca\" stroke=\"#475569\"/><rect x=\"540\" y=\"116\" width=\"15\" height=\"27\" rx=\"2\" fill=\"#fecaca\" stroke=\"#475569\"/><rect x=\"555\" y=\"116\" width=\"15\" height=\"27\" rx=\"2\" fill=\"#fecaca\" stroke=\"#475569\"/><rect x=\"570\" y=\"116\" width=\"15\" height=\"27\" rx=\"2\" fill=\"#fecaca\" stroke=\"#475569\"/><rect x=\"585\" y=\"116\" width=\"15\" height=\"27\" rx=\"2\" fill=\"#fecaca\" stroke=\"#475569\"/><text x=\"610\" y=\"134\" font-size=\"12\">25 original units + 5 extra</text><text x=\"20\" y=\"162\" font-size=\"15\">20 butter cookies = 10 chocolate-price units</text><text x=\"20\" y=\"184\" font-size=\"15\">extra 5 units = $6</text><text x=\"20\" y=\"206\" font-size=\"15\">1 unit = $6 ÷ 5 = $1.20; original = 25 units = ___</text></g>",
        "alt": "Cookie-price equivalence. 1 unit = $6 ÷ 5 = $1.20; original = 25 units = ___"
      },
      "zh-Hans": {
        "viewBox": "0 0 720 300",
        "svg": "<g font-family=\"Arial, sans-serif\" fill=\"#1f2937\"><text x=\"20\" y=\"26\" font-size=\"18\" font-weight=\"bold\">饼干价格相等</text><text x=\"20\" y=\"62\" font-size=\"13\">1块巧克力饼干</text><rect x=\"150\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#dbeafe\" stroke=\"#475569\"/><text x=\"220\" y=\"62\" font-size=\"12\">一个价格单位</text><text x=\"20\" y=\"98\" font-size=\"13\">2块黄油饼干</text><rect x=\"150\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#475569\"/><rect x=\"208\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#d1fae5\" stroke=\"#475569\"/><text x=\"278\" y=\"98\" font-size=\"12\">相同 | 价格</text><text x=\"20\" y=\"134\" font-size=\"13\">钱</text><rect x=\"150\" y=\"116\" width=\"15\" height=\"27\" rx=\"2\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"165\" y=\"116\" width=\"15\" height=\"27\" rx=\"2\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"180\" y=\"116\" width=\"15\" height=\"27\" rx=\"2\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"195\" y=\"116\" width=\"15\" height=\"27\" rx=\"2\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"210\" y=\"116\" width=\"15\" height=\"27\" rx=\"2\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"225\" y=\"116\" width=\"15\" height=\"27\" rx=\"2\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"240\" y=\"116\" width=\"15\" height=\"27\" rx=\"2\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"255\" y=\"116\" width=\"15\" height=\"27\" rx=\"2\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"270\" y=\"116\" width=\"15\" height=\"27\" rx=\"2\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"285\" y=\"116\" width=\"15\" height=\"27\" rx=\"2\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"300\" y=\"116\" width=\"15\" height=\"27\" rx=\"2\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"315\" y=\"116\" width=\"15\" height=\"27\" rx=\"2\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"330\" y=\"116\" width=\"15\" height=\"27\" rx=\"2\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"345\" y=\"116\" width=\"15\" height=\"27\" rx=\"2\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"360\" y=\"116\" width=\"15\" height=\"27\" rx=\"2\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"375\" y=\"116\" width=\"15\" height=\"27\" rx=\"2\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"390\" y=\"116\" width=\"15\" height=\"27\" rx=\"2\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"405\" y=\"116\" width=\"15\" height=\"27\" rx=\"2\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"420\" y=\"116\" width=\"15\" height=\"27\" rx=\"2\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"435\" y=\"116\" width=\"15\" height=\"27\" rx=\"2\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"450\" y=\"116\" width=\"15\" height=\"27\" rx=\"2\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"465\" y=\"116\" width=\"15\" height=\"27\" rx=\"2\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"480\" y=\"116\" width=\"15\" height=\"27\" rx=\"2\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"495\" y=\"116\" width=\"15\" height=\"27\" rx=\"2\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"510\" y=\"116\" width=\"15\" height=\"27\" rx=\"2\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"525\" y=\"116\" width=\"15\" height=\"27\" rx=\"2\" fill=\"#fecaca\" stroke=\"#475569\"/><rect x=\"540\" y=\"116\" width=\"15\" height=\"27\" rx=\"2\" fill=\"#fecaca\" stroke=\"#475569\"/><rect x=\"555\" y=\"116\" width=\"15\" height=\"27\" rx=\"2\" fill=\"#fecaca\" stroke=\"#475569\"/><rect x=\"570\" y=\"116\" width=\"15\" height=\"27\" rx=\"2\" fill=\"#fecaca\" stroke=\"#475569\"/><rect x=\"585\" y=\"116\" width=\"15\" height=\"27\" rx=\"2\" fill=\"#fecaca\" stroke=\"#475569\"/><text x=\"610\" y=\"134\" font-size=\"12\">原有25单位 + 多出5单位</text><text x=\"20\" y=\"162\" font-size=\"15\">20块黄油饼干 = 10个巧克力价格单位</text><text x=\"20\" y=\"184\" font-size=\"15\">多出5单位 = $6</text><text x=\"20\" y=\"206\" font-size=\"15\">1单位 = $6 ÷ 5 = $1.20；原有 = 25单位 = ___</text></g>",
        "alt": "饼干价格相等。1单位 = $6 ÷ 5 = $1.20；原有 = 25单位 = ___"
      }
    }
  },
  {
    "id": 57,
    "topic": "Money",
    "question": "A book costs 3 times as much as a pen. 5 similar pens cost as much as a photo frame. If 3 similar photo frames cost $74.25, what is the total cost of a book, a pen and a photo frame?",
    "answer": "$44.55",
    "model": "money-units",
    "hint": "Express a pen, book, and photo frame in 1 common unit before using the cost of 3 photo frames.",
    "questionZh": "一本书的价格是一支笔的3倍。5支相同的笔的价格等于一个相框。若3个相同的相框共$74.25，一本书、一支笔和一个相框的总价是多少？",
    "hintZh": "先把一支笔、一本书和一个相框都用1个共同单位表示，再利用3个相框的价钱。",
    "solution": {
      "en": {
        "strategy": "Let 1 pen be 1 unit, find 1 unit from the photo frames, then find 9 units.",
        "steps": [
          {
            "title": "Draw a model",
            "text": "Let 1 pen be 1 unit. A book is 3 times a pen, so 3 units. A photo frame costs as much as 5 pens, so 5 units."
          },
          {
            "title": "Find the units in 3 frames",
            "text": "3 frames are 3 × 5 = 15 units. 15 units → $74.25."
          },
          {
            "title": "Find 1 unit",
            "text": "1 unit → $74.25 ÷ 15 = $4.95. So a pen costs $4.95."
          },
          {
            "title": "Find the total",
            "text": "A book, a pen and a frame are 3 + 1 + 5 = 9 units. 9 × $4.95 = $44.55."
          },
          {
            "title": "Check",
            "text": "Book $14.85, pen $4.95, frame $24.75. 3 × $24.75 = $74.25, correct. $14.85 + $4.95 + $24.75 = $44.55."
          }
        ],
        "answerCheck": "$14.85 + $4.95 + $24.75 = $44.55, so the total cost is $44.55."
      },
      "zh-Hans": {
        "strategy": "把1支笔看作1份，用相框求1份，再求9份。",
        "steps": [
          {
            "title": "画线段图",
            "text": "把1支笔看作1份。书是笔的3倍，所以是3份。1个相框等于5支笔，所以是5份。"
          },
          {
            "title": "求3个相框的份数",
            "text": "3个相框是3 × 5 = 15份。15份 → $74.25。"
          },
          {
            "title": "求1份",
            "text": "1份 → $74.25 ÷ 15 = $4.95。所以1支笔$4.95。"
          },
          {
            "title": "求总价",
            "text": "书、笔和相框共3 + 1 + 5 = 9份。9 × $4.95 = $44.55。"
          },
          {
            "title": "检查",
            "text": "书$14.85，笔$4.95，相框$24.75。3 × $24.75 = $74.25，正确。$14.85 + $4.95 + $24.75 = $44.55。"
          }
        ],
        "answerCheck": "$14.85 + $4.95 + $24.75 = $44.55，所以总价是$44.55。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 59,
      "sourceMethod": "No canonical/source discrepancy noted. The printed unit model sets pen = 1 unit, book = 3 units, and photo frame = 5 units, so the requested three items are 9 units; three frames supply the value of 15 units.",
      "en": {
        "viewBox": "0 0 720 300",
        "svg": "<g font-family=\"Arial, sans-serif\" fill=\"#1f2937\"><text x=\"20\" y=\"26\" font-size=\"18\" font-weight=\"bold\">Item prices in units</text><text x=\"20\" y=\"62\" font-size=\"13\">pen</text><rect x=\"150\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#dbeafe\" stroke=\"#475569\"/><text x=\"220\" y=\"62\" font-size=\"12\">1</text><text x=\"20\" y=\"98\" font-size=\"13\">book</text><rect x=\"150\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#475569\"/><rect x=\"208\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"266\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fecaca\" stroke=\"#475569\"/><text x=\"336\" y=\"98\" font-size=\"12\">1 | 1 | 1</text><text x=\"20\" y=\"134\" font-size=\"13\">photo frame</text><rect x=\"150\" y=\"116\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"208\" y=\"116\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fecaca\" stroke=\"#475569\"/><rect x=\"266\" y=\"116\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#dbeafe\" stroke=\"#475569\"/><rect x=\"324\" y=\"116\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#475569\"/><rect x=\"382\" y=\"116\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#d1fae5\" stroke=\"#475569\"/><text x=\"452\" y=\"134\" font-size=\"12\">1 | 1 | 1 | 1 | 1</text><text x=\"20\" y=\"162\" font-size=\"15\">3 photo frames = 15 units = $74.25</text><text x=\"20\" y=\"184\" font-size=\"15\">1 unit = $4.95</text><text x=\"20\" y=\"206\" font-size=\"15\">pen + book + frame = 1 + 3 + 5 = 9 units = ___</text></g>",
        "alt": "Item prices in units. pen + book + frame = 1 + 3 + 5 = 9 units = ___"
      },
      "zh-Hans": {
        "viewBox": "0 0 720 300",
        "svg": "<g font-family=\"Arial, sans-serif\" fill=\"#1f2937\"><text x=\"20\" y=\"26\" font-size=\"18\" font-weight=\"bold\">物品价格单位</text><text x=\"20\" y=\"62\" font-size=\"13\">钢笔</text><rect x=\"150\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#dbeafe\" stroke=\"#475569\"/><text x=\"220\" y=\"62\" font-size=\"12\">1</text><text x=\"20\" y=\"98\" font-size=\"13\">书</text><rect x=\"150\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#475569\"/><rect x=\"208\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"266\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fecaca\" stroke=\"#475569\"/><text x=\"336\" y=\"98\" font-size=\"12\">1 | 1 | 1</text><text x=\"20\" y=\"134\" font-size=\"13\">相框</text><rect x=\"150\" y=\"116\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"208\" y=\"116\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fecaca\" stroke=\"#475569\"/><rect x=\"266\" y=\"116\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#dbeafe\" stroke=\"#475569\"/><rect x=\"324\" y=\"116\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#475569\"/><rect x=\"382\" y=\"116\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#d1fae5\" stroke=\"#475569\"/><text x=\"452\" y=\"134\" font-size=\"12\">1 | 1 | 1 | 1 | 1</text><text x=\"20\" y=\"162\" font-size=\"15\">3个相框 = 15单位 = $74.25</text><text x=\"20\" y=\"184\" font-size=\"15\">1单位 = $4.95</text><text x=\"20\" y=\"206\" font-size=\"15\">钢笔 + 书 + 相框 = 1 + 3 + 5 = 9单位 = ___</text></g>",
        "alt": "物品价格单位。钢笔 + 书 + 相框 = 1 + 3 + 5 = 9单位 = ___"
      }
    }
  },
  {
    "id": 58,
    "topic": "Money",
    "question": "For every T-shirt that Joel sells, he will receive $12. He will receive another $5 for every set of 10 T-shirts he sells. If he sells 100 T-shirts, he will receive an additional $50 bonus. How many T-shirts does Joel have to sell to receive $1372 in total?",
    "answer": "106 T-shirts",
    "model": "money-units",
    "hint": "1st calculate Joel's earnings for 100 T-shirts, including the 10 set bonuses and the $50 bonus.",
    "questionZh": "乔尔每卖出1件T恤可得$12。每卖出10件T恤，他还可额外得到$5。若卖出100件T恤，他可额外得到$50奖金。乔尔要卖出多少件T恤才能共得到$1372？",
    "hintZh": "先计算乔尔卖出100件T恤的收入，包括10次每组奖金和$50奖金。",
    "solution": {
      "en": {
        "strategy": "Find the money for 100 T-shirts, then find how many more T-shirts make up the rest.",
        "steps": [
          {
            "title": "Find the money for 10 T-shirts",
            "text": "Each T-shirt gives $12. Each set of 10 gives $5 more. 10 × $12 + $5 = $120 + $5 = $125."
          },
          {
            "title": "Find the money for 100 T-shirts",
            "text": "100 × $12 = $1200. 100 T-shirts are 10 sets, so 10 × $5 = $50. Add the $50 bonus. $1200 + $50 + $50 = $1300."
          },
          {
            "title": "Find the money still needed",
            "text": "$1372 is more than $1300, so he sells more than 100. $1372 − $1300 = $72."
          },
          {
            "title": "Find the extra T-shirts",
            "text": "Each extra T-shirt gives $12. $72 ÷ $12 = 6. So he sells 100 + 6 = 106 T-shirts."
          },
          {
            "title": "Check",
            "text": "106 × $12 = $1272. 106 T-shirts have 10 full sets, so $50 more. Add the $50 bonus. $1272 + $50 + $50 = $1372."
          }
        ],
        "answerCheck": "For 106 T-shirts, Joel earns 106 × $12 + 10 × $5 + $50 = $1272 + $50 + $50 = $1372. He must sell 106 T-shirts."
      },
      "zh-Hans": {
        "strategy": "先求卖100件T恤的钱，再求还要多卖几件。",
        "steps": [
          {
            "title": "求卖10件的钱",
            "text": "每件T恤得$12。每卖10件再多得$5。10 × $12 + $5 = $120 + $5 = $125。"
          },
          {
            "title": "求卖100件的钱",
            "text": "100 × $12 = $1200。100件是10组，所以10 × $5 = $50。加上$50奖金。$1200 + $50 + $50 = $1300。"
          },
          {
            "title": "求还差的钱",
            "text": "$1372比$1300多，所以他要卖超过100件。$1372 − $1300 = $72。"
          },
          {
            "title": "求多卖的件数",
            "text": "多卖的每件得$12。$72 ÷ $12 = 6。所以他要卖100 + 6 = 106件。"
          },
          {
            "title": "检查",
            "text": "106 × $12 = $1272。106件有10个完整的10件组，多得$50。再加$50奖金。$1272 + $50 + $50 = $1372。"
          }
        ],
        "answerCheck": "卖出106件时，收入为106 × $12 + 10 × $5 + $50 = $1272 + $50 + $50 = $1372。因此要卖106件T恤。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 59,
      "sourceMethod": "No canonical/source discrepancy noted. A three-row earnings table calculates the pay for 1, 10, and 100 T-shirts, including both bonuses at 100; compare that subtotal to the target and convert the remaining $72 at $12 per shirt.",
      "en": {
        "viewBox": "0 0 720 300",
        "svg": "<g font-family=\"Arial, sans-serif\" fill=\"#1f2937\"><text x=\"20\" y=\"26\" font-size=\"18\" font-weight=\"bold\">T-shirt earnings table</text><text x=\"20\" y=\"62\" font-size=\"13\">1 shirt</text><rect x=\"150\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#dbeafe\" stroke=\"#475569\"/><text x=\"220\" y=\"62\" font-size=\"12\">1 × $12 = $12</text><text x=\"20\" y=\"98\" font-size=\"13\">10 shirts</text><rect x=\"150\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#475569\"/><rect x=\"208\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#d1fae5\" stroke=\"#475569\"/><text x=\"278\" y=\"98\" font-size=\"12\">10 × $12 + $5 = $125</text><text x=\"20\" y=\"134\" font-size=\"13\">100 shirts</text><rect x=\"150\" y=\"116\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"208\" y=\"116\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fecaca\" stroke=\"#475569\"/><rect x=\"266\" y=\"116\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#dbeafe\" stroke=\"#475569\"/><text x=\"336\" y=\"134\" font-size=\"12\">100 × $12 + 10 × $5 + $50 = $1300</text><text x=\"20\" y=\"162\" font-size=\"15\">$1372 − $1300 = $72</text><text x=\"20\" y=\"184\" font-size=\"15\">$72 ÷ $12 = 6 additional shirts</text><text x=\"20\" y=\"206\" font-size=\"15\">total shirts = 100 + 6 = ___</text></g>",
        "alt": "T-shirt earnings table. total shirts = 100 + 6 = ___"
      },
      "zh-Hans": {
        "viewBox": "0 0 720 300",
        "svg": "<g font-family=\"Arial, sans-serif\" fill=\"#1f2937\"><text x=\"20\" y=\"26\" font-size=\"18\" font-weight=\"bold\">T恤收入表</text><text x=\"20\" y=\"62\" font-size=\"13\">1件</text><rect x=\"150\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#dbeafe\" stroke=\"#475569\"/><text x=\"220\" y=\"62\" font-size=\"12\">1 × $12 = $12</text><text x=\"20\" y=\"98\" font-size=\"13\">10件</text><rect x=\"150\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#475569\"/><rect x=\"208\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#d1fae5\" stroke=\"#475569\"/><text x=\"278\" y=\"98\" font-size=\"12\">10 × $12 + $5 = $125</text><text x=\"20\" y=\"134\" font-size=\"13\">100件</text><rect x=\"150\" y=\"116\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"208\" y=\"116\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fecaca\" stroke=\"#475569\"/><rect x=\"266\" y=\"116\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#dbeafe\" stroke=\"#475569\"/><text x=\"336\" y=\"134\" font-size=\"12\">100 × $12 + 10 × $5 + $50 = $1300</text><text x=\"20\" y=\"162\" font-size=\"15\">$1372 − $1300 = $72</text><text x=\"20\" y=\"184\" font-size=\"15\">$72 ÷ $12 = 还需6件</text><text x=\"20\" y=\"206\" font-size=\"15\">T恤总数 = 100 + 6 = ___</text></g>",
        "alt": "T恤收入表。T恤总数 = 100 + 6 = ___"
      }
    }
  },
  {
    "id": 59,
    "topic": "Money",
    "question": "4 boxes of coloured pencils cost as much as 3 boxes of paint. Natalie had just enough money to buy 7 boxes of paint and 2 boxes of coloured pencils. If a box of paint cost $5.40, how much would Natalie have left if she only bought 5 boxes of paint?",
    "answer": "$18.90",
    "model": "money-units",
    "hint": "Use 3 paint boxes = 4 coloured-pencil boxes to price 2 coloured-pencil boxes, then find Natalie's original money.",
    "questionZh": "4盒彩色铅笔的价钱等于3盒颜料。娜塔莉的钱刚好可以买7盒颜料和2盒彩色铅笔。若每盒颜料$5.40，她只买5盒颜料会剩下多少钱？",
    "hintZh": "利用3盒颜料 = 4盒彩色铅笔，求2盒彩色铅笔的价钱，再求娜塔莉原有的钱。",
    "solution": {
      "en": {
        "strategy": "Find the cost of 2 boxes of pencils, find Natalie's money, then take away 5 boxes of paint.",
        "steps": [
          {
            "title": "Draw a model",
            "text": "4 boxes of coloured pencils cost as much as 3 boxes of paint. So the 2 bars are the same length."
          },
          {
            "title": "Find 2 boxes of pencils",
            "text": "3 × $5.40 = $16.20. This is the cost of 4 boxes of pencils. 2 boxes cost $16.20 ÷ 2 = $8.10."
          },
          {
            "title": "Find Natalie's money",
            "text": "7 boxes of paint cost 7 × $5.40 = $37.80. Add 2 boxes of pencils. $37.80 + $8.10 = $45.90."
          },
          {
            "title": "Find the money left",
            "text": "5 boxes of paint cost 5 × $5.40 = $27.00. Take it away from her money. $45.90 − $27.00 = $18.90."
          },
          {
            "title": "Check",
            "text": "She skips 2 boxes of paint and 2 boxes of pencils. 2 × $5.40 + $8.10 = $10.80 + $8.10 = $18.90."
          }
        ],
        "answerCheck": "$45.90 − $27.00 = $18.90, so Natalie would have $18.90 left."
      },
      "zh-Hans": {
        "strategy": "先求2盒彩色铅笔的价钱，再求娜塔莉的钱，最后减去5盒颜料。",
        "steps": [
          {
            "title": "画线段图",
            "text": "4盒彩色铅笔的价钱等于3盒颜料。所以2条线段一样长。"
          },
          {
            "title": "求2盒彩色铅笔",
            "text": "3 × $5.40 = $16.20。这是4盒彩色铅笔的价钱。2盒是$16.20 ÷ 2 = $8.10。"
          },
          {
            "title": "求娜塔莉的钱",
            "text": "7盒颜料是7 × $5.40 = $37.80。加上2盒彩色铅笔。$37.80 + $8.10 = $45.90。"
          },
          {
            "title": "求剩下的钱",
            "text": "5盒颜料是5 × $5.40 = $27.00。从她的钱里减去。$45.90 − $27.00 = $18.90。"
          },
          {
            "title": "检查",
            "text": "她少买2盒颜料和2盒彩色铅笔。2 × $5.40 + $8.10 = $10.80 + $8.10 = $18.90。"
          }
        ],
        "answerCheck": "$45.90 − $27.00 = $18.90，所以娜塔莉会剩下$18.90。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 60,
      "sourceMethod": "No canonical/source discrepancy noted. A four-to-three equal-unit price bar equates four coloured-pencil boxes with three $5.40 paint boxes. Halve that shared value for two pencil boxes, build Natalie's initial money, then subtract five paint boxes.",
      "en": {
        "viewBox": "0 0 720 300",
        "svg": "<g font-family=\"Arial, sans-serif\" fill=\"#1f2937\"><text x=\"20\" y=\"26\" font-size=\"18\" font-weight=\"bold\">Equal purchase values</text><text x=\"20\" y=\"62\" font-size=\"13\">3 paint boxes</text><rect x=\"150\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#dbeafe\" stroke=\"#475569\"/><rect x=\"208\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#475569\"/><rect x=\"266\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#d1fae5\" stroke=\"#475569\"/><text x=\"336\" y=\"62\" font-size=\"12\">$5.40 | $5.40 | $5.40</text><text x=\"20\" y=\"98\" font-size=\"13\">4 pencil boxes</text><rect x=\"150\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#475569\"/><rect x=\"208\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"266\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fecaca\" stroke=\"#475569\"/><rect x=\"324\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#dbeafe\" stroke=\"#475569\"/><text x=\"394\" y=\"98\" font-size=\"12\">box | box | box | box</text><text x=\"20\" y=\"126\" font-size=\"15\">same value = $16.20 → 2 pencil boxes = $8.10</text><text x=\"20\" y=\"148\" font-size=\"15\">7 × $5.40 + $8.10 = $45.90</text><text x=\"20\" y=\"170\" font-size=\"15\">$45.90 − 5 × $5.40 = ___</text></g>",
        "alt": "Equal purchase values. $45.90 − 5 × $5.40 = ___"
      },
      "zh-Hans": {
        "viewBox": "0 0 720 300",
        "svg": "<g font-family=\"Arial, sans-serif\" fill=\"#1f2937\"><text x=\"20\" y=\"26\" font-size=\"18\" font-weight=\"bold\">相等购买价值</text><text x=\"20\" y=\"62\" font-size=\"13\">3盒颜料</text><rect x=\"150\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#dbeafe\" stroke=\"#475569\"/><rect x=\"208\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#475569\"/><rect x=\"266\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#d1fae5\" stroke=\"#475569\"/><text x=\"336\" y=\"62\" font-size=\"12\">$5.40 | $5.40 | $5.40</text><text x=\"20\" y=\"98\" font-size=\"13\">4盒彩色铅笔</text><rect x=\"150\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#475569\"/><rect x=\"208\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"266\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fecaca\" stroke=\"#475569\"/><rect x=\"324\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#dbeafe\" stroke=\"#475569\"/><text x=\"394\" y=\"98\" font-size=\"12\">盒 | 盒 | 盒 | 盒</text><text x=\"20\" y=\"126\" font-size=\"15\">相同价值 = $16.20 → 2盒彩色铅笔 = $8.10</text><text x=\"20\" y=\"148\" font-size=\"15\">7 × $5.40 + $8.10 = $45.90</text><text x=\"20\" y=\"170\" font-size=\"15\">$45.90 − 5 × $5.40 = ___</text></g>",
        "alt": "相等购买价值。$45.90 − 5 × $5.40 = ___"
      }
    }
  },
  {
    "id": 60,
    "topic": "Money",
    "question": "Jeffrey had 4 times as many 20-cent coins as 10-cent coins and 1/3 as many 50-cent coins as 10-cent coins. If he had 2 of the 50-cent coins, how much money would he have left if he spent $2.75 on a pair of socks?",
    "answer": "$3.65",
    "model": "money-units",
    "hint": "The 50-cent coins are 1/3 of the 10-cent coins, so use the 2 of them to find how many 10-cent coins there are. Then find the number and the total value of all the coins.",
    "questionZh": "杰弗里20分硬币的数量是10分硬币的4倍，50分硬币的数量是10分硬币的1/3。若他有2枚50分硬币，买一双袜子花$2.75后还剩多少钱？",
    "hintZh": "50分硬币的数量是10分硬币的1/3，所以用这2枚求出10分硬币有多少枚。再求所有硬币的数量和总价值。",
    "solution": {
      "en": {
        "strategy": "Use units to find the number of each coin, add up the money, then take away the socks.",
        "steps": [
          {
            "title": "Draw a model",
            "text": "50-cent coins are 1/3 of 10-cent coins. So 50-cent is 1 unit and 10-cent is 3 units. 20-cent is 4 times 10-cent, so 12 units."
          },
          {
            "title": "Find the number of coins",
            "text": "1 unit → 2 coins. 10-cent coins: 3 × 2 = 6. 20-cent coins: 12 × 2 = 24."
          },
          {
            "title": "Find the money in each kind",
            "text": "50-cent: 2 × 50¢ = 100¢. 10-cent: 6 × 10¢ = 60¢. 20-cent: 24 × 20¢ = 480¢."
          },
          {
            "title": "Find all his money",
            "text": "Add the 3 kinds. 100¢ + 480¢ + 60¢ = 640¢."
          },
          {
            "title": "Find the money left",
            "text": "$1 = 100¢, so $2.75 = 275¢. He spent it, so subtract. 640¢ − 275¢ = 365¢ = $3.65."
          },
          {
            "title": "Check",
            "text": "24 = 4 × 6 and 2 is 1/3 of 6, so the coins are right. $6.40 − $2.75 = $3.65."
          }
        ],
        "answerCheck": "$6.40 − $2.75 = $3.65, so Jeffrey would have $3.65 left."
      },
      "zh-Hans": {
        "strategy": "先用份数求每种硬币的数量，再把钱加起来，最后减去袜子的钱。",
        "steps": [
          {
            "title": "画线段图",
            "text": "50分硬币是10分硬币的1/3。所以50分是1份，10分是3份。20分是10分的4倍，所以是12份。"
          },
          {
            "title": "求硬币数量",
            "text": "1份 → 2枚。10分硬币：3 × 2 = 6枚。20分硬币：12 × 2 = 24枚。"
          },
          {
            "title": "求每种硬币的钱",
            "text": "50分：2 × 50¢ = 100¢。10分：6 × 10¢ = 60¢。20分：24 × 20¢ = 480¢。"
          },
          {
            "title": "求他所有的钱",
            "text": "把3种加起来。100¢ + 480¢ + 60¢ = 640¢。"
          },
          {
            "title": "求剩下的钱",
            "text": "$1 = 100¢，所以$2.75 = 275¢。他花掉了，所以相减。640¢ − 275¢ = 365¢ = $3.65。"
          },
          {
            "title": "检查",
            "text": "24 = 4 × 6，2是6的1/3，所以硬币数对。$6.40 − $2.75 = $3.65。"
          }
        ],
        "answerCheck": "$6.40 − $2.75 = $3.65，所以杰弗里还剩$3.65。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 60,
      "sourceMethod": "No canonical/source discrepancy noted. A multiplicity bar uses the two 50-cent coins as one third of the 10-cent count and shows the 20-cent count as four times the 10-cent count. It then totals denomination values before subtracting the socks cost.",
      "en": {
        "viewBox": "0 0 720 300",
        "svg": "<g font-family=\"Arial, sans-serif\" fill=\"#1f2937\"><text x=\"20\" y=\"26\" font-size=\"18\" font-weight=\"bold\">Coin-count multiples</text><text x=\"20\" y=\"62\" font-size=\"13\">50¢ coins</text><rect x=\"150\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#dbeafe\" stroke=\"#475569\"/><text x=\"220\" y=\"62\" font-size=\"12\">2 coins</text><text x=\"20\" y=\"98\" font-size=\"13\">10¢ coins</text><rect x=\"150\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#475569\"/><rect x=\"208\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"266\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fecaca\" stroke=\"#475569\"/><text x=\"336\" y=\"98\" font-size=\"12\">2 | 2 | 2</text><text x=\"20\" y=\"134\" font-size=\"13\">20¢ coins</text><rect x=\"150.0\" y=\"116\" width=\"36.666666666666664\" height=\"27\" rx=\"3\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"186.66666666666666\" y=\"116\" width=\"36.666666666666664\" height=\"27\" rx=\"3\" fill=\"#fecaca\" stroke=\"#475569\"/><rect x=\"223.33333333333331\" y=\"116\" width=\"36.666666666666664\" height=\"27\" rx=\"3\" fill=\"#dbeafe\" stroke=\"#475569\"/><rect x=\"260.0\" y=\"116\" width=\"36.666666666666664\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#475569\"/><rect x=\"296.66666666666663\" y=\"116\" width=\"36.666666666666664\" height=\"27\" rx=\"3\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"333.3333333333333\" y=\"116\" width=\"36.666666666666664\" height=\"27\" rx=\"3\" fill=\"#fecaca\" stroke=\"#475569\"/><rect x=\"370.0\" y=\"116\" width=\"36.666666666666664\" height=\"27\" rx=\"3\" fill=\"#dbeafe\" stroke=\"#475569\"/><rect x=\"406.66666666666663\" y=\"116\" width=\"36.666666666666664\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#475569\"/><rect x=\"443.3333333333333\" y=\"116\" width=\"36.666666666666664\" height=\"27\" rx=\"3\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"480.0\" y=\"116\" width=\"36.666666666666664\" height=\"27\" rx=\"3\" fill=\"#fecaca\" stroke=\"#475569\"/><rect x=\"516.6666666666666\" y=\"116\" width=\"36.666666666666664\" height=\"27\" rx=\"3\" fill=\"#dbeafe\" stroke=\"#475569\"/><rect x=\"553.3333333333333\" y=\"116\" width=\"36.666666666666664\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#475569\"/><text x=\"602.0\" y=\"134\" font-size=\"12\">6 × 4 groups</text><text x=\"20\" y=\"162\" font-size=\"15\">counts: 2, 6, 24</text><text x=\"20\" y=\"184\" font-size=\"15\">2×50¢ + 6×10¢ + 24×20¢ = 640¢</text><text x=\"20\" y=\"206\" font-size=\"15\">640¢ − 275¢ = ___</text></g>",
        "alt": "Coin-count multiples. 640¢ − 275¢ = ___"
      },
      "zh-Hans": {
        "viewBox": "0 0 720 300",
        "svg": "<g font-family=\"Arial, sans-serif\" fill=\"#1f2937\"><text x=\"20\" y=\"26\" font-size=\"18\" font-weight=\"bold\">硬币数量倍数</text><text x=\"20\" y=\"62\" font-size=\"13\">50¢硬币</text><rect x=\"150\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#dbeafe\" stroke=\"#475569\"/><text x=\"220\" y=\"62\" font-size=\"12\">2枚</text><text x=\"20\" y=\"98\" font-size=\"13\">10¢硬币</text><rect x=\"150\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#475569\"/><rect x=\"208\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"266\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fecaca\" stroke=\"#475569\"/><text x=\"336\" y=\"98\" font-size=\"12\">2 | 2 | 2</text><text x=\"20\" y=\"134\" font-size=\"13\">20¢硬币</text><rect x=\"150.0\" y=\"116\" width=\"36.666666666666664\" height=\"27\" rx=\"3\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"186.66666666666666\" y=\"116\" width=\"36.666666666666664\" height=\"27\" rx=\"3\" fill=\"#fecaca\" stroke=\"#475569\"/><rect x=\"223.33333333333331\" y=\"116\" width=\"36.666666666666664\" height=\"27\" rx=\"3\" fill=\"#dbeafe\" stroke=\"#475569\"/><rect x=\"260.0\" y=\"116\" width=\"36.666666666666664\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#475569\"/><rect x=\"296.66666666666663\" y=\"116\" width=\"36.666666666666664\" height=\"27\" rx=\"3\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"333.3333333333333\" y=\"116\" width=\"36.666666666666664\" height=\"27\" rx=\"3\" fill=\"#fecaca\" stroke=\"#475569\"/><rect x=\"370.0\" y=\"116\" width=\"36.666666666666664\" height=\"27\" rx=\"3\" fill=\"#dbeafe\" stroke=\"#475569\"/><rect x=\"406.66666666666663\" y=\"116\" width=\"36.666666666666664\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#475569\"/><rect x=\"443.3333333333333\" y=\"116\" width=\"36.666666666666664\" height=\"27\" rx=\"3\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"480.0\" y=\"116\" width=\"36.666666666666664\" height=\"27\" rx=\"3\" fill=\"#fecaca\" stroke=\"#475569\"/><rect x=\"516.6666666666666\" y=\"116\" width=\"36.666666666666664\" height=\"27\" rx=\"3\" fill=\"#dbeafe\" stroke=\"#475569\"/><rect x=\"553.3333333333333\" y=\"116\" width=\"36.666666666666664\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#475569\"/><text x=\"602.0\" y=\"134\" font-size=\"12\">6的4组</text><text x=\"20\" y=\"162\" font-size=\"15\">数量：2、6、24</text><text x=\"20\" y=\"184\" font-size=\"15\">2×50¢ + 6×10¢ + 24×20¢ = 640¢</text><text x=\"20\" y=\"206\" font-size=\"15\">640¢ − 275¢ = ___</text></g>",
        "alt": "硬币数量倍数。640¢ − 275¢ = ___"
      }
    }
  },
  {
    "id": 61,
    "topic": "Money",
    "question": "Michael had some flowers. He sold 2/3 of them at 90¢ each and the rest at 50¢ each. Fanny sold the same number of flowers at 80¢ each, collecting a total of $7.20. How much did Michael collect?",
    "answer": "$6.90",
    "model": "fraction-of-remainder",
    "hint": "Use Fanny's $7.20 at 80¢ each to find the number of flowers. Then split Michael's flowers into 2/3 and 1/3.",
    "questionZh": "迈克尔有一些花。他以每朵90¢卖出其中的2/3，以每朵50¢卖出其余的花。范妮以每朵80¢卖出同样数量的花，共收$7.20。迈克尔共收多少钱？",
    "hintZh": "由范妮每朵80¢、共$7.20求花的数量。再把迈克尔的花按2/3和1/3分开。",
    "solution": {
      "en": {
        "strategy": "Use Fanny's sales to find the number of flowers, then find Michael's 2 parts of sales.",
        "steps": [
          {
            "title": "Find Fanny's flowers",
            "text": "Fanny got $7.20 at 80¢ each, so divide. $7.20 = 720¢. 720¢ ÷ 80¢ = 9 flowers."
          },
          {
            "title": "Find the flowers at 90¢",
            "text": "Michael sold the same number, 9 flowers. 2/3 × 9 = 6 flowers at 90¢ each."
          },
          {
            "title": "Find the money at 90¢",
            "text": "Each of the 6 flowers sold for 90¢, so multiply. 6 × 90¢ = 540¢."
          },
          {
            "title": "Find the money at 50¢",
            "text": "The rest is 9 − 6 = 3 flowers at 50¢ each. 3 × 50¢ = 150¢."
          },
          {
            "title": "Find Michael's total",
            "text": "Add the 2 parts. 540¢ + 150¢ = 690¢ = $6.90."
          },
          {
            "title": "Check",
            "text": "6 + 3 = 9 flowers, the same as Fanny. 9 × 80¢ = 720¢ = $7.20, which is correct."
          }
        ],
        "answerCheck": "$5.40 + $1.50 = $6.90, so Michael collected $6.90."
      },
      "zh-Hans": {
        "strategy": "先用范妮卖的钱求花的数量，再求迈克尔2部分的钱。",
        "steps": [
          {
            "title": "求范妮的花",
            "text": "范妮每朵80¢，共收$7.20，所以用除法。$7.20 = 720¢。720¢ ÷ 80¢ = 9朵。"
          },
          {
            "title": "求90¢的花",
            "text": "迈克尔卖的数量相同，也是9朵。2/3 × 9 = 6朵，每朵90¢。"
          },
          {
            "title": "求90¢的钱",
            "text": "6朵花每朵卖90¢，所以用乘法。6 × 90¢ = 540¢。"
          },
          {
            "title": "求50¢的钱",
            "text": "其余的是9 − 6 = 3朵，每朵50¢。3 × 50¢ = 150¢。"
          },
          {
            "title": "求迈克尔的总数",
            "text": "把2部分相加。540¢ + 150¢ = 690¢ = $6.90。"
          },
          {
            "title": "检查",
            "text": "6 + 3 = 9朵，和范妮一样。9 × 80¢ = 720¢ = $7.20，正确。"
          }
        ],
        "answerCheck": "$5.40 + $1.50 = $6.90，所以迈克尔共收$6.90。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 61,
      "sourceMethod": "No canonical/source discrepancy noted. The printed arithmetic first converts Fanny's collection at 80¢ each into a shared flower count, then splits Michael's flowers into 2/3 at 90¢ and the remainder at 50¢ before adding the two collections.",
      "en": {
        "viewBox": "0 0 720 300",
        "svg": "<g font-family=\"Arial, sans-serif\" fill=\"#1f2937\"><text x=\"20\" y=\"26\" font-size=\"18\" font-weight=\"bold\">Split Michael’s flowers</text><text x=\"20\" y=\"62\" font-size=\"13\">Michael: 2/3</text><rect x=\"150\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#dbeafe\" stroke=\"#475569\"/><rect x=\"208\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#475569\"/><rect x=\"266\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"324\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fecaca\" stroke=\"#475569\"/><rect x=\"382\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#dbeafe\" stroke=\"#475569\"/><rect x=\"440\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#475569\"/><text x=\"510\" y=\"62\" font-size=\"12\">6 flowers at 90¢</text><text x=\"20\" y=\"98\" font-size=\"13\">Michael: 1/3</text><rect x=\"150\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#475569\"/><rect x=\"208\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"266\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fecaca\" stroke=\"#475569\"/><text x=\"336\" y=\"98\" font-size=\"12\">3 flowers at 50¢</text><text x=\"20\" y=\"126\" font-size=\"15\">Fanny: 720¢ ÷ 80¢ = 9 flowers</text><text x=\"20\" y=\"148\" font-size=\"15\">6 × 90¢ = 540¢; 3 × 50¢ = 150¢</text><text x=\"20\" y=\"170\" font-size=\"15\">540¢ + 150¢ = ___</text></g>",
        "alt": "Split Michael’s flowers. 540¢ + 150¢ = ___"
      },
      "zh-Hans": {
        "viewBox": "0 0 720 300",
        "svg": "<g font-family=\"Arial, sans-serif\" fill=\"#1f2937\"><text x=\"20\" y=\"26\" font-size=\"18\" font-weight=\"bold\">分开迈克尔的花</text><text x=\"20\" y=\"62\" font-size=\"13\">迈克尔：2/3</text><rect x=\"150\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#dbeafe\" stroke=\"#475569\"/><rect x=\"208\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#475569\"/><rect x=\"266\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"324\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fecaca\" stroke=\"#475569\"/><rect x=\"382\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#dbeafe\" stroke=\"#475569\"/><rect x=\"440\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#475569\"/><text x=\"510\" y=\"62\" font-size=\"12\">6朵，每朵90¢</text><text x=\"20\" y=\"98\" font-size=\"13\">迈克尔：1/3</text><rect x=\"150\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#475569\"/><rect x=\"208\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"266\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fecaca\" stroke=\"#475569\"/><text x=\"336\" y=\"98\" font-size=\"12\">3朵，每朵50¢</text><text x=\"20\" y=\"126\" font-size=\"15\">范妮：720¢ ÷ 80¢ = 9朵</text><text x=\"20\" y=\"148\" font-size=\"15\">6 × 90¢ = 540¢；3 × 50¢ = 150¢</text><text x=\"20\" y=\"170\" font-size=\"15\">540¢ + 150¢ = ___</text></g>",
        "alt": "分开迈克尔的花。540¢ + 150¢ = ___"
      }
    }
  },
  {
    "id": 62,
    "topic": "Money",
    "question": "When Nelly bought 5 pencils, she spent the same amount as Benjamin who bought 3 pens. If Benjamin spent 2/7 of his money buying the pens and he had $45 left, what was the total cost of a pencil and a pen?",
    "answer": "$9.60",
    "model": "money-units",
    "hint": "The $45 left is 5/7 of Benjamin's money. Find the cost of his 3 pens, which is also the cost of 5 pencils.",
    "questionZh": "内莉买5支铅笔所花的钱，与本杰明买3支钢笔所花的钱相同。若本杰明买钢笔花了自己钱的2/7，且还剩$45，一支铅笔和一支钢笔的总价是多少？",
    "hintZh": "剩下的$45是本杰明的钱的5/7。求他买3支钢笔的价钱，这也等于5支铅笔的价钱。",
    "solution": {
      "en": {
        "strategy": "Use units to find what Benjamin spent, then find 1 pencil and 1 pen.",
        "steps": [
          {
            "title": "Draw a model",
            "text": "Benjamin's money is 7 units. The pens cost 2/7, so 2 units. 5 units were left."
          },
          {
            "title": "Find 1 unit",
            "text": "5 units → $45. 1 unit → $45 ÷ 5 = $9."
          },
          {
            "title": "Find the cost of the pens",
            "text": "2 units → 2 × $9 = $18. So 3 pens cost $18. 5 pencils cost the same, $18."
          },
          {
            "title": "Find 1 pencil and 1 pen",
            "text": "Pencil: $18 ÷ 5 = $3.60. Pen: $18 ÷ 3 = $6. $3.60 + $6 = $9.60."
          },
          {
            "title": "Check",
            "text": "5 × $3.60 = $18 and 3 × $6 = $18, the same. Benjamin had 7 × $9 = $63. $63 − $18 = $45 left."
          }
        ],
        "answerCheck": "$3.60 + $6 = $9.60, so a pencil and a pen cost $9.60 altogether."
      },
      "zh-Hans": {
        "strategy": "先用份数求本杰明花的钱，再求1支铅笔和1支钢笔。",
        "steps": [
          {
            "title": "画线段图",
            "text": "本杰明的钱是7份。钢笔花了2/7，就是2份。剩下5份。"
          },
          {
            "title": "求1份",
            "text": "5份 → $45。1份 → $45 ÷ 5 = $9。"
          },
          {
            "title": "求钢笔的钱",
            "text": "2份 → 2 × $9 = $18。所以3支钢笔$18。5支铅笔也是$18。"
          },
          {
            "title": "求1支铅笔和1支钢笔",
            "text": "铅笔：$18 ÷ 5 = $3.60。钢笔：$18 ÷ 3 = $6。$3.60 + $6 = $9.60。"
          },
          {
            "title": "检查",
            "text": "5 × $3.60 = $18，3 × $6 = $18，相同。本杰明有7 × $9 = $63。$63 − $18 = $45剩下。"
          }
        ],
        "answerCheck": "$3.60 + $6 = $9.60，所以1支铅笔和1支钢笔共$9.60。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 61,
      "sourceMethod": "No canonical/source discrepancy noted. A five-unit bar labelled '3 pens or 5 pencils' represents the common purchase value. Benjamin's $45 remainder is five sevenths of his money; find the two-sevenths expenditure, then divide the shared price by 3 and 5.",
      "en": {
        "viewBox": "0 0 720 300",
        "svg": "<g font-family=\"Arial, sans-serif\" fill=\"#1f2937\"><text x=\"20\" y=\"26\" font-size=\"18\" font-weight=\"bold\">Shared pen and pencil price</text><text x=\"20\" y=\"62\" font-size=\"13\">Benjamin’s money</text><rect x=\"150\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#dbeafe\" stroke=\"#475569\"/><rect x=\"208\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#475569\"/><rect x=\"266\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"324\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fecaca\" stroke=\"#475569\"/><rect x=\"382\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#dbeafe\" stroke=\"#475569\"/><rect x=\"440\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#475569\"/><rect x=\"498\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#d1fae5\" stroke=\"#475569\"/><text x=\"568\" y=\"62\" font-size=\"12\">5 parts left = $45; 2 parts spent = $18</text><text x=\"20\" y=\"98\" font-size=\"13\">3 pens</text><rect x=\"150\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#475569\"/><rect x=\"208\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"266\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fecaca\" stroke=\"#475569\"/><text x=\"336\" y=\"98\" font-size=\"12\">shared $18</text><text x=\"20\" y=\"134\" font-size=\"13\">5 pencils</text><rect x=\"150\" y=\"116\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"208\" y=\"116\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fecaca\" stroke=\"#475569\"/><rect x=\"266\" y=\"116\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#dbeafe\" stroke=\"#475569\"/><rect x=\"324\" y=\"116\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#475569\"/><rect x=\"382\" y=\"116\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#d1fae5\" stroke=\"#475569\"/><text x=\"452\" y=\"134\" font-size=\"12\">shared $18</text><text x=\"20\" y=\"162\" font-size=\"15\">$18 ÷ 3 = $6</text><text x=\"20\" y=\"184\" font-size=\"15\">$18 ÷ 5 = $3.60</text><text x=\"20\" y=\"206\" font-size=\"15\">$6 + $3.60 = ___</text></g>",
        "alt": "Shared pen and pencil price. $6 + $3.60 = ___"
      },
      "zh-Hans": {
        "viewBox": "0 0 720 300",
        "svg": "<g font-family=\"Arial, sans-serif\" fill=\"#1f2937\"><text x=\"20\" y=\"26\" font-size=\"18\" font-weight=\"bold\">钢笔与铅笔的相同价格</text><text x=\"20\" y=\"62\" font-size=\"13\">本杰明的钱</text><rect x=\"150\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#dbeafe\" stroke=\"#475569\"/><rect x=\"208\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#475569\"/><rect x=\"266\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"324\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fecaca\" stroke=\"#475569\"/><rect x=\"382\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#dbeafe\" stroke=\"#475569\"/><rect x=\"440\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#475569\"/><rect x=\"498\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#d1fae5\" stroke=\"#475569\"/><text x=\"568\" y=\"62\" font-size=\"12\">剩下5份 = $45；花掉2份 = $18</text><text x=\"20\" y=\"98\" font-size=\"13\">3支钢笔</text><rect x=\"150\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#475569\"/><rect x=\"208\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"266\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fecaca\" stroke=\"#475569\"/><text x=\"336\" y=\"98\" font-size=\"12\">共同为$18</text><text x=\"20\" y=\"134\" font-size=\"13\">5支铅笔</text><rect x=\"150\" y=\"116\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"208\" y=\"116\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fecaca\" stroke=\"#475569\"/><rect x=\"266\" y=\"116\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#dbeafe\" stroke=\"#475569\"/><rect x=\"324\" y=\"116\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#475569\"/><rect x=\"382\" y=\"116\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#d1fae5\" stroke=\"#475569\"/><text x=\"452\" y=\"134\" font-size=\"12\">共同为$18</text><text x=\"20\" y=\"162\" font-size=\"15\">$18 ÷ 3 = $6</text><text x=\"20\" y=\"184\" font-size=\"15\">$18 ÷ 5 = $3.60</text><text x=\"20\" y=\"206\" font-size=\"15\">$6 + $3.60 = ___</text></g>",
        "alt": "钢笔与铅笔的相同价格。$6 + $3.60 = ___"
      }
    }
  },
  {
    "id": 63,
    "topic": "Money",
    "question": "Ron earns $12 an hour on weekdays and 2 times as much on weekends. Ron works 8 hours a day on weekdays and 5 hours a day on Saturdays and Sundays. How much will he earn in 2 weeks if he works every day?",
    "answer": "$1440",
    "model": "money-units",
    "hint": "Count weekday and weekend hours separately over 2 weeks, because the hourly rates differ.",
    "questionZh": "罗恩平日每小时赚$12，周末每小时赚2倍。罗恩平日每天工作8小时，星期六和星期日每天工作5小时。若连续每天工作，2周能赚多少钱？",
    "hintZh": "平日和周末的时薪不同，因此分别计算2周内的平日与周末工作时数。",
    "solution": {
      "en": {
        "strategy": "Find the weekday hours and weekend hours, find the pay for each, then add.",
        "steps": [
          {
            "title": "Find the weekday hours",
            "text": "2 weeks have 10 weekdays. He works 8 hours a day. 10 × 8 = 80 hours."
          },
          {
            "title": "Find the weekend hours",
            "text": "A weekend is Saturday and Sunday. So 2 weekends have 4 days. 4 × 5 = 20 hours."
          },
          {
            "title": "Find the weekday pay",
            "text": "He earns $12 an hour on weekdays. 80 × $12 = $960."
          },
          {
            "title": "Find the weekend pay",
            "text": "On weekends he earns 2 times as much. 2 × $12 = $24 an hour. 20 × $24 = $480."
          },
          {
            "title": "Find the total",
            "text": "Add the 2 kinds of pay. $960 + $480 = $1440."
          },
          {
            "title": "Check",
            "text": "1 week: 5 × 8 × $12 = $480 and 2 × 5 × $24 = $240. $480 + $240 = $720. 2 × $720 = $1440."
          }
        ],
        "answerCheck": "$960 + $480 = $1440, so Ron will earn $1440 in 2 weeks."
      },
      "zh-Hans": {
        "strategy": "先求平日和周末的工作小时，再分别求工钱，最后相加。",
        "steps": [
          {
            "title": "求平日的小时",
            "text": "2周有10个平日。他每天工作8小时。10 × 8 = 80小时。"
          },
          {
            "title": "求周末的小时",
            "text": "周末是星期六和星期日。所以2个周末有4天。4 × 5 = 20小时。"
          },
          {
            "title": "求平日的工钱",
            "text": "平日每小时赚$12。80 × $12 = $960。"
          },
          {
            "title": "求周末的工钱",
            "text": "周末每小时赚2倍。2 × $12 = $24。20 × $24 = $480。"
          },
          {
            "title": "求总数",
            "text": "把2种工钱相加。$960 + $480 = $1440。"
          },
          {
            "title": "检查",
            "text": "1周：5 × 8 × $12 = $480，2 × 5 × $24 = $240。$480 + $240 = $720。2 × $720 = $1440。"
          }
        ],
        "answerCheck": "$960 + $480 = $1440，所以罗恩2周共赚$1440。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 62,
      "sourceMethod": "No canonical/source discrepancy noted. The printed solution separates work by weekdays and weekend days over two weeks, applies different hours and hourly rates, then adds the two earnings components.",
      "en": {
        "viewBox": "0 0 720 300",
        "svg": "<g font-family=\"Arial, sans-serif\" fill=\"#1f2937\"><text x=\"20\" y=\"26\" font-size=\"18\" font-weight=\"bold\">Two-week work lanes</text><text x=\"20\" y=\"62\" font-size=\"13\">Weekdays</text><rect x=\"150\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#dbeafe\" stroke=\"#475569\"/><rect x=\"208\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#475569\"/><rect x=\"266\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"324\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fecaca\" stroke=\"#475569\"/><rect x=\"382\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#dbeafe\" stroke=\"#475569\"/><text x=\"452\" y=\"62\" font-size=\"12\">10 days × 8 h = 80 h → 80 × $12 = $960</text><text x=\"20\" y=\"98\" font-size=\"13\">Weekend</text><rect x=\"150\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#475569\"/><rect x=\"208\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#d1fae5\" stroke=\"#475569\"/><text x=\"278\" y=\"98\" font-size=\"12\">4 days × 5 h = 20 h; 2 × $12 = $24 → $480</text><text x=\"20\" y=\"126\" font-size=\"15\">weekend = Saturday + Sunday</text><text x=\"20\" y=\"148\" font-size=\"15\">$960 + $480 = ___</text></g>",
        "alt": "Two-week work lanes. $960 + $480 = ___"
      },
      "zh-Hans": {
        "viewBox": "0 0 720 300",
        "svg": "<g font-family=\"Arial, sans-serif\" fill=\"#1f2937\"><text x=\"20\" y=\"26\" font-size=\"18\" font-weight=\"bold\">两周工作流程</text><text x=\"20\" y=\"62\" font-size=\"13\">平日</text><rect x=\"150\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#dbeafe\" stroke=\"#475569\"/><rect x=\"208\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#475569\"/><rect x=\"266\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"324\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fecaca\" stroke=\"#475569\"/><rect x=\"382\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#dbeafe\" stroke=\"#475569\"/><text x=\"452\" y=\"62\" font-size=\"12\">10天 × 8小时 = 80小时 → 80 × $12 = $960</text><text x=\"20\" y=\"98\" font-size=\"13\">周末</text><rect x=\"150\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#475569\"/><rect x=\"208\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#d1fae5\" stroke=\"#475569\"/><text x=\"278\" y=\"98\" font-size=\"12\">4天 × 5小时 = 20小时；2 × $12 = $24 → $480</text><text x=\"20\" y=\"126\" font-size=\"15\">周末 = 周六 + 周日</text><text x=\"20\" y=\"148\" font-size=\"15\">$960 + $480 = ___</text></g>",
        "alt": "两周工作流程。$960 + $480 = ___"
      }
    }
  },
  {
    "id": 64,
    "topic": "Money",
    "question": "The cost of a magazine and 2 books is $34. The cost of 3 magazines and 4 books is $76. If Tasha buys 13 magazines and 9 books, how much money does she spend?",
    "answer": "$221",
    "model": "money-units",
    "hint": "Double the 1st purchase, then compare it with the 2nd purchase to isolate the cost of 1 magazine.",
    "questionZh": "1本杂志和2本书共$34。3本杂志和4本书共$76。若塔莎买13本杂志和9本书，她要花多少钱？",
    "hintZh": "把第1次购买乘以2，再与第2次购买比较，求出1本杂志的价钱。",
    "solution": {
      "en": {
        "strategy": "Compare the 2 groups to find 1 magazine, then find 1 book, then the total.",
        "steps": [
          {
            "title": "Draw a model",
            "text": "Split 3 magazines and 4 books into 2 groups of 1 magazine and 2 books. 1 magazine is extra."
          },
          {
            "title": "Find 1 magazine",
            "text": "2 groups cost $34 × 2 = $68. The extra magazine is the rest. $76 − $68 = $8."
          },
          {
            "title": "Find 1 book",
            "text": "1 magazine and 2 books cost $34. $34 − $8 = $26 for 2 books. $26 ÷ 2 = $13."
          },
          {
            "title": "Find what Tasha spends",
            "text": "13 magazines → 13 × $8 = $104. 9 books → 9 × $13 = $117. $104 + $117 = $221."
          },
          {
            "title": "Check",
            "text": "$8 + 2 × $13 = $34, correct. 3 × $8 + 4 × $13 = $24 + $52 = $76, correct."
          }
        ],
        "answerCheck": "$104 + $117 = $221, so Tasha spends $221."
      },
      "zh-Hans": {
        "strategy": "比较2组求1本杂志，再求1本书，最后求总价。",
        "steps": [
          {
            "title": "画线段图",
            "text": "3本杂志和4本书，就是2组“1本杂志和2本书”，再多1本杂志。"
          },
          {
            "title": "求1本杂志",
            "text": "2组是$34 × 2 = $68。多出的杂志就是剩下的钱。$76 − $68 = $8。"
          },
          {
            "title": "求1本书",
            "text": "1本杂志和2本书共$34。$34 − $8 = $26是2本书。$26 ÷ 2 = $13。"
          },
          {
            "title": "求塔莎花的钱",
            "text": "13本杂志 → 13 × $8 = $104。9本书 → 9 × $13 = $117。$104 + $117 = $221。"
          },
          {
            "title": "检查",
            "text": "$8 + 2 × $13 = $34，正确。3 × $8 + 4 × $13 = $24 + $52 = $76，正确。"
          }
        ],
        "answerCheck": "$104 + $117 = $221，所以塔莎花$221。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 62,
      "sourceMethod": "No canonical/source discrepancy noted. A bar model encodes two purchases with m for magazine and b for book. Double the first combination to match four books in the second, isolate one magazine, then find a book and price the requested quantities.",
      "en": {
        "viewBox": "0 0 720 300",
        "svg": "<g font-family=\"Arial, sans-serif\" fill=\"#1f2937\"><text x=\"20\" y=\"26\" font-size=\"18\" font-weight=\"bold\">Match four books</text><text x=\"20\" y=\"62\" font-size=\"13\">3 magazines + 4 books</text><rect x=\"150\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#dbeafe\" stroke=\"#475569\"/><rect x=\"208\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#475569\"/><rect x=\"266\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"324\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fecaca\" stroke=\"#475569\"/><rect x=\"382\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#dbeafe\" stroke=\"#475569\"/><rect x=\"440\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#475569\"/><rect x=\"498\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#d1fae5\" stroke=\"#475569\"/><text x=\"568\" y=\"62\" font-size=\"12\">m | m | m | b | b | b | b</text><text x=\"20\" y=\"98\" font-size=\"13\">2 × (1 magazine + 2 books)</text><rect x=\"150\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#475569\"/><rect x=\"208\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"266\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fecaca\" stroke=\"#475569\"/><rect x=\"324\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#dbeafe\" stroke=\"#475569\"/><rect x=\"382\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#475569\"/><rect x=\"440\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#d1fae5\" stroke=\"#475569\"/><text x=\"510\" y=\"98\" font-size=\"12\">m | m | b | b | b | b</text><text x=\"20\" y=\"126\" font-size=\"15\">$76 − $68 = 1 magazine = $8</text><text x=\"20\" y=\"148\" font-size=\"15\">1 magazine + 2 books = $34 → 1 book = $13</text><text x=\"20\" y=\"170\" font-size=\"15\">13 magazines = $104; 9 books = $117</text><text x=\"20\" y=\"194\" font-size=\"15\">13 magazines + 9 books = ___</text></g>",
        "alt": "Match four books. 13 magazines = $104; 9 books = $117"
      },
      "zh-Hans": {
        "viewBox": "0 0 720 300",
        "svg": "<g font-family=\"Arial, sans-serif\" fill=\"#1f2937\"><text x=\"20\" y=\"26\" font-size=\"18\" font-weight=\"bold\">配齐4本书</text><text x=\"20\" y=\"62\" font-size=\"13\">3本杂志 + 4本书</text><rect x=\"150\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#dbeafe\" stroke=\"#475569\"/><rect x=\"208\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#475569\"/><rect x=\"266\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"324\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fecaca\" stroke=\"#475569\"/><rect x=\"382\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#dbeafe\" stroke=\"#475569\"/><rect x=\"440\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#475569\"/><rect x=\"498\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#d1fae5\" stroke=\"#475569\"/><text x=\"568\" y=\"62\" font-size=\"12\">杂 | 杂 | 杂 | 书 | 书 | 书 | 书</text><text x=\"20\" y=\"98\" font-size=\"13\">2 × (1本杂志 + 2本书)</text><rect x=\"150\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#475569\"/><rect x=\"208\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"266\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fecaca\" stroke=\"#475569\"/><rect x=\"324\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#dbeafe\" stroke=\"#475569\"/><rect x=\"382\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#475569\"/><rect x=\"440\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#d1fae5\" stroke=\"#475569\"/><text x=\"510\" y=\"98\" font-size=\"12\">杂 | 杂 | 书 | 书 | 书 | 书</text><text x=\"20\" y=\"126\" font-size=\"15\">$76 − $68 = 1本杂志 = $8</text><text x=\"20\" y=\"148\" font-size=\"15\">1本杂志 + 2本书 = $34 → 1本书 = $13</text><text x=\"20\" y=\"170\" font-size=\"15\">13本杂志 = $104；9本书 = $117</text><text x=\"20\" y=\"194\" font-size=\"15\">13本杂志 + 9本书 = ___</text></g>",
        "alt": "配齐4本书。13本杂志 = $104；9本书 = $117"
      }
    }
  },
  {
    "id": 65,
    "topic": "Money",
    "question": "An apple and 2 oranges cost $2.30. 2 apples and an orange cost $2.50. What is the cost of 4 apples and 6 oranges?",
    "answer": "$7.80",
    "model": "money-units",
    "hint": "Double the 1st equation and compare it with the 2nd equation to find the cost of an orange.",
    "questionZh": "1个苹果和2个橙子共$2.30。2个苹果和1个橙子共$2.50。4个苹果和6个橙子共多少钱？",
    "hintZh": "把第1个等式乘以2，再与第2个等式比较，求出1个橙子的价钱。",
    "solution": {
      "en": {
        "strategy": "Make the apples the same in both groups, find 1 orange, then 1 apple, then the total.",
        "steps": [
          {
            "title": "Rearrange the model",
            "text": "Take 2 sets of 1 apple and 2 oranges. That is 2 apples and 4 oranges for $2.30 × 2 = $4.60."
          },
          {
            "title": "Find 1 orange",
            "text": "Both groups now have 2 apples. The difference is 3 oranges. $4.60 − $2.50 = $2.10. $2.10 ÷ 3 = $0.70."
          },
          {
            "title": "Find 1 apple",
            "text": "2 apples and 1 orange cost $2.50. $2.50 − $0.70 = $1.80 for 2 apples. $1.80 ÷ 2 = $0.90."
          },
          {
            "title": "Find the total",
            "text": "4 apples → 4 × $0.90 = $3.60. 6 oranges → 6 × $0.70 = $4.20. $3.60 + $4.20 = $7.80."
          },
          {
            "title": "Check",
            "text": "$0.90 + 2 × $0.70 = $2.30, correct. 2 × $0.90 + $0.70 = $2.50, correct."
          }
        ],
        "answerCheck": "$3.60 + $4.20 = $7.80, so 4 apples and 6 oranges cost $7.80."
      },
      "zh-Hans": {
        "strategy": "让2组的苹果一样多，先求1个橙子，再求1个苹果，最后求总价。",
        "steps": [
          {
            "title": "重新排线段图",
            "text": "取2组“1个苹果和2个橙子”。就是2个苹果和4个橙子，共$2.30 × 2 = $4.60。"
          },
          {
            "title": "求1个橙子",
            "text": "现在2组都有2个苹果。相差3个橙子。$4.60 − $2.50 = $2.10。$2.10 ÷ 3 = $0.70。"
          },
          {
            "title": "求1个苹果",
            "text": "2个苹果和1个橙子共$2.50。$2.50 − $0.70 = $1.80是2个苹果。$1.80 ÷ 2 = $0.90。"
          },
          {
            "title": "求总价",
            "text": "4个苹果 → 4 × $0.90 = $3.60。6个橙子 → 6 × $0.70 = $4.20。$3.60 + $4.20 = $7.80。"
          },
          {
            "title": "检查",
            "text": "$0.90 + 2 × $0.70 = $2.30，正确。2 × $0.90 + $0.70 = $2.50，正确。"
          }
        ],
        "answerCheck": "$3.60 + $4.20 = $7.80，所以4个苹果和6个橙子共$7.80。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 63,
      "sourceMethod": "No canonical/source discrepancy noted. The source stacks apple/orange item bars for the two price statements, doubles the first bar, rearranges to expose three oranges, then derives one orange and one apple before pricing the requested fruit.",
      "en": {
        "viewBox": "0 0 720 300",
        "svg": "<g font-family=\"Arial, sans-serif\" fill=\"#1f2937\"><text x=\"20\" y=\"26\" font-size=\"18\" font-weight=\"bold\">Align apples, compare oranges</text><text x=\"20\" y=\"62\" font-size=\"13\">2 apples + 4 oranges</text><rect x=\"150\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#dbeafe\" stroke=\"#475569\"/><rect x=\"208\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#475569\"/><rect x=\"266\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"324\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fecaca\" stroke=\"#475569\"/><rect x=\"382\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#dbeafe\" stroke=\"#475569\"/><rect x=\"440\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#475569\"/><text x=\"510\" y=\"62\" font-size=\"12\">a | a | o | o | o | o</text><text x=\"20\" y=\"98\" font-size=\"13\">2 apples + 1 orange</text><rect x=\"150\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#475569\"/><rect x=\"208\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"266\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fecaca\" stroke=\"#475569\"/><text x=\"336\" y=\"98\" font-size=\"12\">a | a | o</text><text x=\"20\" y=\"126\" font-size=\"15\">$4.60 − $2.50 = 3 oranges = $2.10</text><text x=\"20\" y=\"148\" font-size=\"15\">1 orange = $0.70; 1 apple = $0.90</text><text x=\"20\" y=\"170\" font-size=\"15\">4 apples = $3.60; 6 oranges = $4.20</text><text x=\"20\" y=\"194\" font-size=\"15\">4 apples + 6 oranges = ___</text></g>",
        "alt": "Align apples, compare oranges. 4 apples = $3.60; 6 oranges = $4.20"
      },
      "zh-Hans": {
        "viewBox": "0 0 720 300",
        "svg": "<g font-family=\"Arial, sans-serif\" fill=\"#1f2937\"><text x=\"20\" y=\"26\" font-size=\"18\" font-weight=\"bold\">对齐苹果，比较橙子</text><text x=\"20\" y=\"62\" font-size=\"13\">2个苹果 + 4个橙子</text><rect x=\"150\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#dbeafe\" stroke=\"#475569\"/><rect x=\"208\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#475569\"/><rect x=\"266\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"324\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fecaca\" stroke=\"#475569\"/><rect x=\"382\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#dbeafe\" stroke=\"#475569\"/><rect x=\"440\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#475569\"/><text x=\"510\" y=\"62\" font-size=\"12\">苹 | 苹 | 橙 | 橙 | 橙 | 橙</text><text x=\"20\" y=\"98\" font-size=\"13\">2个苹果 + 1个橙子</text><rect x=\"150\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#475569\"/><rect x=\"208\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"266\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fecaca\" stroke=\"#475569\"/><text x=\"336\" y=\"98\" font-size=\"12\">苹 | 苹 | 橙</text><text x=\"20\" y=\"126\" font-size=\"15\">$4.60 − $2.50 = 3个橙子 = $2.10</text><text x=\"20\" y=\"148\" font-size=\"15\">1个橙子 = $0.70；1个苹果 = $0.90</text><text x=\"20\" y=\"170\" font-size=\"15\">4个苹果 = $3.60；6个橙子 = $4.20</text><text x=\"20\" y=\"194\" font-size=\"15\">4个苹果 + 6个橙子 = ___</text></g>",
        "alt": "对齐苹果，比较橙子。4个苹果 = $3.60；6个橙子 = $4.20"
      }
    }
  },
  {
    "id": 66,
    "topic": "Money",
    "question": "Mrs Bellamont sold 2 times as many butter cookies as chocolate chip cookies and 2 times as many chocolate chip cookies as coconut cookies. Each box of 4 cookies was sold for $4.50. 80 chocolate chip cookies were sold. How much would Mrs Bellamont collect from the sale of all the cookies?",
    "answer": "$315",
    "model": "unit-bar",
    "hint": "Use chocolate chip cookies as 2 units. Find the total cookies, then the number of boxes of 4.",
    "questionZh": "贝拉蒙特太太卖出的黄油饼干数量是巧克力碎片饼干的2倍，巧克力碎片饼干数量是椰子饼干的2倍。每盒4块饼干售价$4.50。已卖出80块巧克力碎片饼干。贝拉蒙特太太卖出所有饼干可收多少钱？",
    "hintZh": "把巧克力碎片饼干表示为2份。求饼干总数，再求4块一盒的盒数。",
    "solution": {
      "en": {
        "strategy": "Use units to find all the cookies, then the number of boxes, then the money.",
        "steps": [
          {
            "title": "Draw a model",
            "text": "Coconut is 1 unit. Chocolate chip is 2 times coconut, so 2 units. Butter is 2 times chocolate chip, so 4 units."
          },
          {
            "title": "Find 1 unit",
            "text": "80 chocolate chip cookies were sold. 2 units → 80. 1 unit → 80 ÷ 2 = 40."
          },
          {
            "title": "Find all the cookies",
            "text": "1 + 2 + 4 = 7 units. 7 units → 7 × 40 = 280 cookies."
          },
          {
            "title": "Find the boxes",
            "text": "Each box has 4 cookies, so divide. 280 ÷ 4 = 70 boxes."
          },
          {
            "title": "Find the money",
            "text": "Each box is $4.50. 70 × $4.50 = 7 × 10 × $4.50 = 7 × $45 = $315."
          },
          {
            "title": "Check",
            "text": "Coconut 40, chocolate chip 80, butter 160. 40 + 80 + 160 = 280. $315 ÷ $4.50 = 70 boxes, and 70 × 4 = 280."
          }
        ],
        "answerCheck": "70 × $4.50 = $315, so Mrs Bellamont collects $315 from all the cookies."
      },
      "zh-Hans": {
        "strategy": "先用份数求全部饼干，再求盒数，最后求钱。",
        "steps": [
          {
            "title": "画线段图",
            "text": "椰子饼干是1份。巧克力碎片饼干是椰子饼干的2倍，所以是2份。黄油饼干是巧克力碎片饼干的2倍，所以是4份。"
          },
          {
            "title": "求1份",
            "text": "巧克力碎片饼干卖出80块。2份 → 80。1份 → 80 ÷ 2 = 40块。"
          },
          {
            "title": "求全部饼干",
            "text": "1 + 2 + 4 = 7份。7份 → 7 × 40 = 280块。"
          },
          {
            "title": "求盒数",
            "text": "每盒4块，所以用除法。280 ÷ 4 = 70盒。"
          },
          {
            "title": "求钱",
            "text": "每盒$4.50。70 × $4.50 = 7 × 10 × $4.50 = 7 × $45 = $315。"
          },
          {
            "title": "检查",
            "text": "椰子40块，巧克力碎片80块，黄油160块。40 + 80 + 160 = 280。$315 ÷ $4.50 = 70盒，70 × 4 = 280。"
          }
        ],
        "answerCheck": "70 × $4.50 = $315，所以贝拉蒙特太太卖出所有饼干可收$315。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 63,
      "sourceMethod": "No canonical/source discrepancy noted. A three-row ratio model sets chocolate chip cookies as two equal units, butter as twice that amount, and coconut as half. With 80 chocolate chip cookies, calculate the seven-unit total, box count, and collection expression.",
      "en": {
        "viewBox": "0 0 720 300",
        "svg": "<g font-family=\"Arial, sans-serif\" fill=\"#1f2937\"><text x=\"20\" y=\"26\" font-size=\"18\" font-weight=\"bold\">Cookie ratio bars</text><text x=\"20\" y=\"62\" font-size=\"13\">butter</text><rect x=\"150\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#dbeafe\" stroke=\"#475569\"/><rect x=\"208\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#475569\"/><rect x=\"266\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"324\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fecaca\" stroke=\"#475569\"/><text x=\"394\" y=\"62\" font-size=\"12\">1 | 1 | 1 | 1</text><text x=\"20\" y=\"98\" font-size=\"13\">chocolate chip</text><rect x=\"150\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#475569\"/><rect x=\"208\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#d1fae5\" stroke=\"#475569\"/><text x=\"278\" y=\"98\" font-size=\"12\">1 | 1 = 80 cookies</text><text x=\"20\" y=\"134\" font-size=\"13\">coconut</text><rect x=\"150\" y=\"116\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#d1fae5\" stroke=\"#475569\"/><text x=\"220\" y=\"134\" font-size=\"12\">1</text><text x=\"20\" y=\"162\" font-size=\"15\">1 unit = 80 ÷ 2 = 40</text><text x=\"20\" y=\"184\" font-size=\"15\">7 units = 280 cookies → 280 ÷ 4 = 70 boxes</text><text x=\"20\" y=\"206\" font-size=\"15\">70 × $4.50 = ___</text></g>",
        "alt": "Cookie ratio bars. 70 × $4.50 = ___"
      },
      "zh-Hans": {
        "viewBox": "0 0 720 300",
        "svg": "<g font-family=\"Arial, sans-serif\" fill=\"#1f2937\"><text x=\"20\" y=\"26\" font-size=\"18\" font-weight=\"bold\">饼干比例条</text><text x=\"20\" y=\"62\" font-size=\"13\">黄油</text><rect x=\"150\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#dbeafe\" stroke=\"#475569\"/><rect x=\"208\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#475569\"/><rect x=\"266\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"324\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fecaca\" stroke=\"#475569\"/><text x=\"394\" y=\"62\" font-size=\"12\">1 | 1 | 1 | 1</text><text x=\"20\" y=\"98\" font-size=\"13\">巧克力碎片</text><rect x=\"150\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#475569\"/><rect x=\"208\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#d1fae5\" stroke=\"#475569\"/><text x=\"278\" y=\"98\" font-size=\"12\">1 | 1 = 80块</text><text x=\"20\" y=\"134\" font-size=\"13\">椰子</text><rect x=\"150\" y=\"116\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#d1fae5\" stroke=\"#475569\"/><text x=\"220\" y=\"134\" font-size=\"12\">1</text><text x=\"20\" y=\"162\" font-size=\"15\">1单位 = 80 ÷ 2 = 40</text><text x=\"20\" y=\"184\" font-size=\"15\">7单位 = 280块 → 280 ÷ 4 = 70盒</text><text x=\"20\" y=\"206\" font-size=\"15\">70 × $4.50 = ___</text></g>",
        "alt": "饼干比例条。70 × $4.50 = ___"
      }
    }
  },
  {
    "id": 67,
    "topic": "Mass",
    "question": "The total mass of Gilbert and Sean was 124 kg. If Sean lost 1/4 of his mass, he would be 45 kg. How much heavier was Gilbert compared to Sean?",
    "answer": "4 kg",
    "model": "mass-bar",
    "hint": "After losing 1/4, Sean has 3/4 of his original mass. Use 45 kg to recover his original mass.",
    "questionZh": "吉尔伯特和肖恩的总质量是124 kg。若肖恩减去自己质量的1/4，他的质量将是45 kg。吉尔伯特比肖恩重多少？",
    "hintZh": "肖恩减去1/4后，剩下原来质量的3/4。利用45 kg求出他原来的质量。",
    "solution": {
      "en": {
        "strategy": "Find Sean's mass, then Gilbert's mass, then the difference.",
        "steps": [
          {
            "title": "Draw a model",
            "text": "Sean's mass is 4 units. Losing 1/4 takes away 1 unit. The 3 units left are 45 kg."
          },
          {
            "title": "Find 1 unit",
            "text": "3 units → 45 kg. 1 unit → 45 kg ÷ 3 = 15 kg."
          },
          {
            "title": "Find Sean's mass",
            "text": "Sean is 4 units. 4 × 15 kg = 60 kg."
          },
          {
            "title": "Find Gilbert's mass",
            "text": "Together they are 124 kg, so subtract Sean. 124 kg − 60 kg = 64 kg."
          },
          {
            "title": "Find the difference",
            "text": "Gilbert is heavier, so subtract Sean's mass from his. 64 kg − 60 kg = 4 kg."
          },
          {
            "title": "Check",
            "text": "60 kg + 64 kg = 124 kg. 1/4 of 60 kg is 15 kg, and 60 kg − 15 kg = 45 kg."
          }
        ],
        "answerCheck": "64 kg − 60 kg = 4 kg, so Gilbert was 4 kg heavier than Sean."
      },
      "zh-Hans": {
        "strategy": "先求肖恩的质量，再求吉尔伯特的质量，最后求差。",
        "steps": [
          {
            "title": "画线段图",
            "text": "肖恩的质量是4份。减去1/4就是去掉1份。剩下的3份是45 kg。"
          },
          {
            "title": "求1份",
            "text": "3份 → 45 kg。1份 → 45 kg ÷ 3 = 15 kg。"
          },
          {
            "title": "求肖恩的质量",
            "text": "肖恩是4份。4 × 15 kg = 60 kg。"
          },
          {
            "title": "求吉尔伯特的质量",
            "text": "2人共124 kg，所以减去肖恩。124 kg − 60 kg = 64 kg。"
          },
          {
            "title": "求差",
            "text": "吉尔伯特比较重，所以用他的质量减去肖恩的。64 kg − 60 kg = 4 kg。"
          },
          {
            "title": "检查",
            "text": "60 kg + 64 kg = 124 kg。60 kg的1/4是15 kg，60 kg − 15 kg = 45 kg。"
          }
        ],
        "answerCheck": "64 kg − 60 kg = 4 kg，所以吉尔伯特比肖恩重4 kg。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 64,
      "sourceMethod": "No canonical/source discrepancy noted. A two-person mass model displays Sean's original mass as four equal units, with three units remaining at 45 kg after losing one quarter. The total 124 kg then supplies Gilbert's mass for a final comparison.",
      "en": {
        "viewBox": "0 0 720 300",
        "svg": "<g font-family=\"Arial, sans-serif\" fill=\"#1f2937\"><text x=\"20\" y=\"26\" font-size=\"18\" font-weight=\"bold\">Sean’s mass and pair total</text><text x=\"20\" y=\"62\" font-size=\"13\">Sean, original</text><rect x=\"150\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#dbeafe\" stroke=\"#475569\"/><rect x=\"208\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#475569\"/><rect x=\"266\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"324\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fecaca\" stroke=\"#475569\"/><text x=\"394\" y=\"62\" font-size=\"12\">3 retained units = 45 kg | lost 1/4</text><text x=\"20\" y=\"98\" font-size=\"13\">Gilbert</text><rect x=\"150\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#475569\"/><rect x=\"208\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"266\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fecaca\" stroke=\"#475569\"/><rect x=\"324\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#dbeafe\" stroke=\"#475569\"/><text x=\"394\" y=\"98\" font-size=\"12\">124 kg − 60 kg = 64 kg</text><text x=\"20\" y=\"126\" font-size=\"15\">1 unit = 45 ÷ 3 = 15 kg; Sean = 60 kg</text><text x=\"20\" y=\"148\" font-size=\"15\">64 kg − 60 kg = ___</text></g>",
        "alt": "Sean’s mass and pair total. 64 kg − 60 kg = ___"
      },
      "zh-Hans": {
        "viewBox": "0 0 720 300",
        "svg": "<g font-family=\"Arial, sans-serif\" fill=\"#1f2937\"><text x=\"20\" y=\"26\" font-size=\"18\" font-weight=\"bold\">肖恩的质量与两人总质量</text><text x=\"20\" y=\"62\" font-size=\"13\">肖恩，原来</text><rect x=\"150\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#dbeafe\" stroke=\"#475569\"/><rect x=\"208\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#475569\"/><rect x=\"266\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"324\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fecaca\" stroke=\"#475569\"/><text x=\"394\" y=\"62\" font-size=\"12\">留下3单位 = 45 kg | 失去1/4</text><text x=\"20\" y=\"98\" font-size=\"13\">吉尔伯特</text><rect x=\"150\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#475569\"/><rect x=\"208\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"266\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fecaca\" stroke=\"#475569\"/><rect x=\"324\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#dbeafe\" stroke=\"#475569\"/><text x=\"394\" y=\"98\" font-size=\"12\">124 kg − 60 kg = 64 kg</text><text x=\"20\" y=\"126\" font-size=\"15\">1单位 = 45 ÷ 3 = 15 kg；肖恩 = 60 kg</text><text x=\"20\" y=\"148\" font-size=\"15\">64 kg − 60 kg = ___</text></g>",
        "alt": "肖恩的质量与两人总质量。64 kg − 60 kg = ___"
      }
    }
  },
  {
    "id": 68,
    "topic": "Mass",
    "question": "4 parcels, A, B, C and D have a total mass of 100.75 kg. Parcel A weighs 12.45 kg more than parcel B. Parcel B weighs 8.4 kg less than parcel C. Parcel C weighs 24.2 kg. How much heavier is parcel D than parcel C?",
    "answer": "8.3 kg",
    "model": "mass-bar",
    "hint": "Find B from C, then A from B. Subtract A, B, and C from the total to find D.",
    "questionZh": "A、B、C和D共4个包裹的总质量是100.75 kg。A包裹比B包裹重12.45 kg。B包裹比C包裹轻8.4 kg。C包裹重24.2 kg。D包裹比C包裹重多少？",
    "hintZh": "由C求B，再由B求A。从总质量中减去A、B和C的质量，求出D。",
    "solution": {
      "en": {
        "strategy": "Find parcels B and A, take A, B and C from the total to get D, then compare D and C.",
        "steps": [
          {
            "title": "Find parcel B",
            "text": "B weighs 8.4 kg less than C, so subtract. 24.2 kg − 8.4 kg = 15.8 kg."
          },
          {
            "title": "Find parcel A",
            "text": "A weighs 12.45 kg more than B, so add. 15.8 kg + 12.45 kg = 28.25 kg."
          },
          {
            "title": "Find A, B and C",
            "text": "Add the 3 parcels. 28.25 kg + 15.8 kg + 24.2 kg = 68.25 kg."
          },
          {
            "title": "Find parcel D",
            "text": "The total is 100.75 kg, so take away A, B and C. 100.75 kg − 68.25 kg = 32.5 kg."
          },
          {
            "title": "Compare D and C",
            "text": "D is heavier, so subtract C from D. 32.5 kg − 24.2 kg = 8.3 kg."
          },
          {
            "title": "Check",
            "text": "28.25 + 15.8 + 24.2 + 32.5 = 100.75 kg, correct. 24.2 kg + 8.3 kg = 32.5 kg."
          }
        ],
        "answerCheck": "32.5 kg − 24.2 kg = 8.3 kg, so parcel D is 8.3 kg heavier than parcel C."
      },
      "zh-Hans": {
        "strategy": "先求B和A包裹，用总质量减去A、B、C得D，再比较D和C。",
        "steps": [
          {
            "title": "求B包裹",
            "text": "B比C轻8.4 kg，所以用减法。24.2 kg − 8.4 kg = 15.8 kg。"
          },
          {
            "title": "求A包裹",
            "text": "A比B重12.45 kg，所以用加法。15.8 kg + 12.45 kg = 28.25 kg。"
          },
          {
            "title": "求A、B和C",
            "text": "把3个包裹相加。28.25 kg + 15.8 kg + 24.2 kg = 68.25 kg。"
          },
          {
            "title": "求D包裹",
            "text": "总质量是100.75 kg，所以减去A、B和C。100.75 kg − 68.25 kg = 32.5 kg。"
          },
          {
            "title": "比较D和C",
            "text": "D比较重，所以用D减去C。32.5 kg − 24.2 kg = 8.3 kg。"
          },
          {
            "title": "检查",
            "text": "28.25 + 15.8 + 24.2 + 32.5 = 100.75 kg，正确。24.2 kg + 8.3 kg = 32.5 kg。"
          }
        ],
        "answerCheck": "32.5 kg − 24.2 kg = 8.3 kg，所以D包裹比C包裹重8.3 kg。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 64,
      "sourceMethod": "No canonical/source discrepancy noted. The printed four-parcel comparison starts from C = 24.2 kg, obtains B by removing 8.4 kg and A by adding 12.45 kg, then subtracts A+B+C from the 100.75 kg total to obtain D before comparing D with C.",
      "en": {
        "viewBox": "0 0 720 300",
        "svg": "<g font-family=\"Arial, sans-serif\" fill=\"#1f2937\"><text x=\"20\" y=\"26\" font-size=\"18\" font-weight=\"bold\">Parcel masses from C</text><text x=\"20\" y=\"62\" font-size=\"13\">C</text><rect x=\"150\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#dbeafe\" stroke=\"#475569\"/><rect x=\"208\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#475569\"/><rect x=\"266\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"324\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fecaca\" stroke=\"#475569\"/><text x=\"394\" y=\"62\" font-size=\"12\">C = 24.2 kg</text><text x=\"20\" y=\"98\" font-size=\"13\">B</text><rect x=\"150\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#475569\"/><rect x=\"208\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"266\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fecaca\" stroke=\"#475569\"/><text x=\"336\" y=\"98\" font-size=\"12\">24.2 − 8.4 = 15.8 kg</text><text x=\"20\" y=\"134\" font-size=\"13\">A</text><rect x=\"150\" y=\"116\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"208\" y=\"116\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fecaca\" stroke=\"#475569\"/><rect x=\"266\" y=\"116\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#dbeafe\" stroke=\"#475569\"/><rect x=\"324\" y=\"116\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#475569\"/><rect x=\"382\" y=\"116\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#d1fae5\" stroke=\"#475569\"/><text x=\"452\" y=\"134\" font-size=\"12\">15.8 + 12.45 = 28.25 kg</text><text x=\"20\" y=\"170\" font-size=\"13\">D</text><rect x=\"150\" y=\"152\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fecaca\" stroke=\"#475569\"/><rect x=\"208\" y=\"152\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#dbeafe\" stroke=\"#475569\"/><rect x=\"266\" y=\"152\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#475569\"/><rect x=\"324\" y=\"152\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"382\" y=\"152\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fecaca\" stroke=\"#475569\"/><rect x=\"440\" y=\"152\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#dbeafe\" stroke=\"#475569\"/><text x=\"510\" y=\"170\" font-size=\"12\">100.75 − 68.25 = 32.5 kg</text><text x=\"20\" y=\"198\" font-size=\"15\">A + B + C = 68.25 kg</text><text x=\"20\" y=\"220\" font-size=\"15\">32.5 kg − 24.2 kg = ___</text></g>",
        "alt": "Parcel masses from C. 32.5 kg − 24.2 kg = ___"
      },
      "zh-Hans": {
        "viewBox": "0 0 720 300",
        "svg": "<g font-family=\"Arial, sans-serif\" fill=\"#1f2937\"><text x=\"20\" y=\"26\" font-size=\"18\" font-weight=\"bold\">由C求包裹质量</text><text x=\"20\" y=\"62\" font-size=\"13\">C</text><rect x=\"150\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#dbeafe\" stroke=\"#475569\"/><rect x=\"208\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#475569\"/><rect x=\"266\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"324\" y=\"44\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fecaca\" stroke=\"#475569\"/><text x=\"394\" y=\"62\" font-size=\"12\">C = 24.2 kg</text><text x=\"20\" y=\"98\" font-size=\"13\">B</text><rect x=\"150\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#475569\"/><rect x=\"208\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"266\" y=\"80\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fecaca\" stroke=\"#475569\"/><text x=\"336\" y=\"98\" font-size=\"12\">24.2 − 8.4 = 15.8 kg</text><text x=\"20\" y=\"134\" font-size=\"13\">A</text><rect x=\"150\" y=\"116\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"208\" y=\"116\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fecaca\" stroke=\"#475569\"/><rect x=\"266\" y=\"116\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#dbeafe\" stroke=\"#475569\"/><rect x=\"324\" y=\"116\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#475569\"/><rect x=\"382\" y=\"116\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#d1fae5\" stroke=\"#475569\"/><text x=\"452\" y=\"134\" font-size=\"12\">15.8 + 12.45 = 28.25 kg</text><text x=\"20\" y=\"170\" font-size=\"13\">D</text><rect x=\"150\" y=\"152\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fecaca\" stroke=\"#475569\"/><rect x=\"208\" y=\"152\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#dbeafe\" stroke=\"#475569\"/><rect x=\"266\" y=\"152\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fde68a\" stroke=\"#475569\"/><rect x=\"324\" y=\"152\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#d1fae5\" stroke=\"#475569\"/><rect x=\"382\" y=\"152\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#fecaca\" stroke=\"#475569\"/><rect x=\"440\" y=\"152\" width=\"58\" height=\"27\" rx=\"3\" fill=\"#dbeafe\" stroke=\"#475569\"/><text x=\"510\" y=\"170\" font-size=\"12\">100.75 − 68.25 = 32.5 kg</text><text x=\"20\" y=\"198\" font-size=\"15\">A + B + C = 68.25 kg</text><text x=\"20\" y=\"220\" font-size=\"15\">32.5 kg − 24.2 kg = ___</text></g>",
        "alt": "由C求包裹质量。32.5 kg − 24.2 kg = ___"
      }
    }
  },
  {
    "id": 69,
    "topic": "Mass",
    "question": "Box A was 3.45 kg heavier than box B. When 1.2 kg of items in box A was removed, box A became 4 times as heavy as box B. What was the mass of box A in the beginning?",
    "answer": "4.2 kg",
    "model": "mass-bar",
    "hint": "After removal, use the 4:1 mass ratio. The original difference is 3.45 kg, so the new difference is 3.45 − 1.2 kg.",
    "questionZh": "A盒比B盒重3.45 kg。从A盒取出1.2 kg物品后，A盒的质量变为B盒的4倍。A盒开始时的质量是多少？",
    "hintZh": "取出后，利用4:1的质量比。原来的差是3.45 kg，因此新的差是3.45 − 1.2 kg。",
    "solution": {
      "en": {
        "strategy": "Use the model to find 3 units, then 1 unit, then box A at the beginning.",
        "steps": [
          {
            "title": "Draw a model",
            "text": "After 1.2 kg is removed, A is 4 times B. So B is 1 unit. A is 4 units and 1.2 kg."
          },
          {
            "title": "Find 3 units",
            "text": "A is 3 units and 1.2 kg more than B. This difference is 3.45 kg. 3.45 kg − 1.2 kg = 2.25 kg."
          },
          {
            "title": "Find 1 unit",
            "text": "3 units → 2.25 kg. 1 unit → 2.25 kg ÷ 3 = 0.75 kg."
          },
          {
            "title": "Find box A",
            "text": "4 units → 4 × 0.75 kg = 3 kg. Add back the 1.2 kg. 3 kg + 1.2 kg = 4.2 kg."
          },
          {
            "title": "Check",
            "text": "B = 0.75 kg. 4.2 kg − 0.75 kg = 3.45 kg, correct. 4.2 kg − 1.2 kg = 3 kg = 4 × 0.75 kg."
          }
        ],
        "answerCheck": "Therefore, the answer is 4.2 kg."
      },
      "zh-Hans": {
        "strategy": "用线段图先求3份，再求1份，最后求A盒开始时的质量。",
        "steps": [
          {
            "title": "画线段图",
            "text": "取出1.2 kg后，A盒是B盒的4倍。所以B盒是1份。A盒是4份加1.2 kg。"
          },
          {
            "title": "求3份",
            "text": "A盒比B盒多3份加1.2 kg。这个差是3.45 kg。3.45 kg − 1.2 kg = 2.25 kg。"
          },
          {
            "title": "求1份",
            "text": "3份 → 2.25 kg。1份 → 2.25 kg ÷ 3 = 0.75 kg。"
          },
          {
            "title": "求A盒",
            "text": "4份 → 4 × 0.75 kg = 3 kg。加回1.2 kg。3 kg + 1.2 kg = 4.2 kg。"
          },
          {
            "title": "检查",
            "text": "B = 0.75 kg。4.2 kg − 0.75 kg = 3.45 kg，正确。4.2 kg − 1.2 kg = 3 kg = 4 × 0.75 kg。"
          }
        ],
        "answerCheck": "所以答案是4.2 kg。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 65,
      "sourceMethod": "Two-bar mass model after removal: the post-removal 4:1 bars make the changed gap three equal units, then restore the removed segment.",
      "en": {
        "viewBox": "0 0 560 300",
        "svg": "<g font-family=\"Arial\" font-size=\"15\" fill=\"#17324d\" stroke=\"#244a68\" stroke-width=\"2\"><text x=\"20\" y=\"78\" stroke=\"none\">Box A (after removal)</text><rect x=\"125\" y=\"55\" width=\"65\" height=\"36\" fill=\"#b9d8f0\" stroke=\"#244a68\"/><rect x=\"190\" y=\"55\" width=\"65\" height=\"36\" fill=\"#b9d8f0\" stroke=\"#244a68\"/><rect x=\"255\" y=\"55\" width=\"65\" height=\"36\" fill=\"#b9d8f0\" stroke=\"#244a68\"/><rect x=\"320\" y=\"55\" width=\"65\" height=\"36\" fill=\"#b9d8f0\" stroke=\"#244a68\"/><rect x=\"390\" y=\"55\" width=\"65\" height=\"36\" fill=\"#fde5a7\" stroke-dasharray=\"5 4\"/><text x=\"392\" y=\"47\" font-size=\"12\" stroke=\"none\">removed 1.2 kg</text><text x=\"20\" y=\"145\" stroke=\"none\">Box B</text><rect x=\"125\" y=\"122\" width=\"65\" height=\"36\" fill=\"#b9d8f0\"/><path d=\"M195 112 v-10 h190 v10\" fill=\"none\"/><text x=\"230\" y=\"119\" font-size=\"13\" stroke=\"none\">difference: 3 units = 2.25 kg</text><text x=\"125\" y=\"194\" stroke=\"none\">1 unit = 2.25 ÷ 3 = 0.75 kg</text><path d=\"M423 99 v44\" fill=\"none\"/><polyline points=\"417,132 423,144 429,132\" fill=\"none\"/><text x=\"390\" y=\"175\" font-size=\"13\" stroke=\"none\">add back 1.2 kg</text><path d=\"M125 235 h310\" fill=\"none\"/><text x=\"165\" y=\"258\" stroke=\"none\">4 × 0.75 + 1.2 = ____ kg</text></g>",
        "alt": "Post-removal four-to-one mass bars show a three-unit 2.25 kg gap, a 0.75 kg unit, and a detached 1.2 kg segment to restore."
      },
      "zh-Hans": {
        "viewBox": "0 0 560 300",
        "svg": "<g font-family=\"Arial\" font-size=\"15\" fill=\"#17324d\" stroke=\"#244a68\" stroke-width=\"2\"><text x=\"20\" y=\"78\" stroke=\"none\">A盒（取出后）</text><rect x=\"125\" y=\"55\" width=\"65\" height=\"36\" fill=\"#b9d8f0\" stroke=\"#244a68\"/><rect x=\"190\" y=\"55\" width=\"65\" height=\"36\" fill=\"#b9d8f0\" stroke=\"#244a68\"/><rect x=\"255\" y=\"55\" width=\"65\" height=\"36\" fill=\"#b9d8f0\" stroke=\"#244a68\"/><rect x=\"320\" y=\"55\" width=\"65\" height=\"36\" fill=\"#b9d8f0\" stroke=\"#244a68\"/><rect x=\"390\" y=\"55\" width=\"65\" height=\"36\" fill=\"#fde5a7\" stroke-dasharray=\"5 4\"/><text x=\"392\" y=\"47\" font-size=\"12\" stroke=\"none\">取出 1.2 kg</text><text x=\"20\" y=\"145\" stroke=\"none\">B盒</text><rect x=\"125\" y=\"122\" width=\"65\" height=\"36\" fill=\"#b9d8f0\"/><path d=\"M195 112 v-10 h190 v10\" fill=\"none\"/><text x=\"230\" y=\"119\" font-size=\"13\" stroke=\"none\">相差 3份 = 2.25 kg</text><text x=\"125\" y=\"194\" stroke=\"none\">1份 = 2.25 ÷ 3 = 0.75 kg</text><path d=\"M423 99 v44\" fill=\"none\"/><polyline points=\"417,132 423,144 429,132\" fill=\"none\"/><text x=\"390\" y=\"175\" font-size=\"13\" stroke=\"none\">加回 1.2 kg</text><path d=\"M125 235 h310\" fill=\"none\"/><text x=\"165\" y=\"258\" stroke=\"none\">4 × 0.75 + 1.2 = ____ kg</text></g>",
        "alt": "取出后四比一的质量条显示三份等于2.25千克、每份0.75千克，以及要加回的1.2千克。"
      }
    }
  },
  {
    "id": 70,
    "topic": "Mass",
    "question": "The mass of a box is 45 kg when it is full. When 1/2 of the items in the box are taken out, the mass of the remaining items and the box is 33 kg. What is the mass of 6 empty boxes?",
    "answer": "126 kg",
    "model": "mass-bar",
    "hint": "The difference between 45 kg and 33 kg is the mass of 1/2 the items. Use it to find the empty box's mass.",
    "questionZh": "一个盒子装满时质量为45 kg。取出盒中物品的1/2后，剩余物品和盒子的质量为33 kg。6个空盒子的质量是多少？",
    "hintZh": "45 kg与33 kg的差是物品的1/2的质量。利用它求出1个空盒子的质量。",
    "solution": {
      "en": {
        "strategy": "Find the mass of 1/2 of the items, then the empty box, then 6 empty boxes.",
        "steps": [
          {
            "title": "Draw a model",
            "text": "The full box is the box and 2 equal parts of items, 45 kg. After 1/2 is taken out, the box and 1 part is 33 kg."
          },
          {
            "title": "Find 1/2 of the items",
            "text": "The difference is the items taken out. 45 kg − 33 kg = 12 kg."
          },
          {
            "title": "Find the empty box",
            "text": "The box and 12 kg of items is 33 kg. 33 kg − 12 kg = 21 kg."
          },
          {
            "title": "Find 6 empty boxes",
            "text": "Each empty box is 21 kg, so multiply. 6 × 21 kg = 126 kg."
          },
          {
            "title": "Check",
            "text": "21 kg + 12 kg + 12 kg = 45 kg, correct. 21 kg + 12 kg = 33 kg, correct."
          }
        ],
        "answerCheck": "Therefore, the answer is 126 kg."
      },
      "zh-Hans": {
        "strategy": "先求物品的1/2，再求空盒子，最后求6个空盒子。",
        "steps": [
          {
            "title": "画线段图",
            "text": "装满时是盒子加2个相等部分的物品，共45 kg。取出1/2后，盒子加1部分是33 kg。"
          },
          {
            "title": "求物品的1/2",
            "text": "相差的就是取出的物品。45 kg − 33 kg = 12 kg。"
          },
          {
            "title": "求空盒子",
            "text": "盒子加12 kg物品是33 kg。33 kg − 12 kg = 21 kg。"
          },
          {
            "title": "求6个空盒子",
            "text": "每个空盒子21 kg，所以用乘法。6 × 21 kg = 126 kg。"
          },
          {
            "title": "检查",
            "text": "21 kg + 12 kg + 12 kg = 45 kg，正确。21 kg + 12 kg = 33 kg，正确。"
          }
        ],
        "answerCheck": "所以答案是126 kg。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 65,
      "sourceMethod": "Overlay full and half-filled mass bars to isolate one half of the contents, then subtract it from the half-filled total to identify an empty box.",
      "en": {
        "viewBox": "0 0 560 300",
        "svg": "<g font-family=\"Arial\" font-size=\"14\" fill=\"#17324d\" stroke=\"#29485f\" stroke-width=\"2\"><text x=\"22\" y=\"68\" stroke=\"none\">Full: 45 kg</text><rect x=\"130\" y=\"45\" width=\"100\" height=\"38\" fill=\"#d9edc8\" stroke=\"#29485f\"/><rect x=\"230\" y=\"45\" width=\"100\" height=\"38\" fill=\"#9dc4e0\" stroke=\"#29485f\"/><rect x=\"330\" y=\"45\" width=\"100\" height=\"38\" fill=\"#9dc4e0\" stroke=\"#29485f\"/><text x=\"148\" y=\"69\" font-size=\"12\" stroke=\"none\">box</text><text x=\"240\" y=\"69\" font-size=\"12\" stroke=\"none\">half the items</text><text x=\"22\" y=\"146\" stroke=\"none\">Half-full: 33 kg</text><rect x=\"130\" y=\"122\" width=\"100\" height=\"38\" fill=\"#d9edc8\" stroke=\"#29485f\"/><rect x=\"230\" y=\"122\" width=\"100\" height=\"38\" fill=\"#9dc4e0\" stroke=\"#29485f\"/><text x=\"150\" y=\"146\" font-size=\"12\" stroke=\"none\">box</text><text x=\"240\" y=\"146\" font-size=\"12\" stroke=\"none\">half the items</text><path d=\"M334 102 v58\" fill=\"none\"/><text x=\"350\" y=\"132\" stroke=\"none\">45 − 33 = 12 kg</text><text x=\"130\" y=\"204\" stroke=\"none\">empty box: 33 − 12 = 21 kg</text><rect x=\"125\" y=\"238\" width=\"38\" height=\"25\" fill=\"#fff\" stroke=\"#29485f\"/><rect x=\"180\" y=\"238\" width=\"38\" height=\"25\" fill=\"#fff\" stroke=\"#29485f\"/><rect x=\"235\" y=\"238\" width=\"38\" height=\"25\" fill=\"#fff\" stroke=\"#29485f\"/><rect x=\"290\" y=\"238\" width=\"38\" height=\"25\" fill=\"#fff\" stroke=\"#29485f\"/><rect x=\"345\" y=\"238\" width=\"38\" height=\"25\" fill=\"#fff\" stroke=\"#29485f\"/><rect x=\"400\" y=\"238\" width=\"38\" height=\"25\" fill=\"#fff\" stroke=\"#29485f\"/><text x=\"125\" y=\"285\" stroke=\"none\">6 identical empty boxes: 6 × 21 = ____ kg</text></g>",
        "alt": "Full and half-filled box bars isolate a 12 kg half of the items and show six empty boxes."
      },
      "zh-Hans": {
        "viewBox": "0 0 560 300",
        "svg": "<g font-family=\"Arial\" font-size=\"14\" fill=\"#17324d\" stroke=\"#29485f\" stroke-width=\"2\"><text x=\"22\" y=\"68\" stroke=\"none\">装满：45 kg</text><rect x=\"130\" y=\"45\" width=\"100\" height=\"38\" fill=\"#d9edc8\" stroke=\"#29485f\"/><rect x=\"230\" y=\"45\" width=\"100\" height=\"38\" fill=\"#9dc4e0\" stroke=\"#29485f\"/><rect x=\"330\" y=\"45\" width=\"100\" height=\"38\" fill=\"#9dc4e0\" stroke=\"#29485f\"/><text x=\"148\" y=\"69\" font-size=\"12\" stroke=\"none\">盒子</text><text x=\"240\" y=\"69\" font-size=\"12\" stroke=\"none\">物品的一半</text><text x=\"22\" y=\"146\" stroke=\"none\">半满：33 kg</text><rect x=\"130\" y=\"122\" width=\"100\" height=\"38\" fill=\"#d9edc8\" stroke=\"#29485f\"/><rect x=\"230\" y=\"122\" width=\"100\" height=\"38\" fill=\"#9dc4e0\" stroke=\"#29485f\"/><text x=\"150\" y=\"146\" font-size=\"12\" stroke=\"none\">盒子</text><text x=\"240\" y=\"146\" font-size=\"12\" stroke=\"none\">物品的一半</text><path d=\"M334 102 v58\" fill=\"none\"/><text x=\"350\" y=\"132\" stroke=\"none\">45 − 33 = 12 kg</text><text x=\"130\" y=\"204\" stroke=\"none\">空盒质量：33 − 12 = 21 kg</text><rect x=\"125\" y=\"238\" width=\"38\" height=\"25\" fill=\"#fff\" stroke=\"#29485f\"/><rect x=\"180\" y=\"238\" width=\"38\" height=\"25\" fill=\"#fff\" stroke=\"#29485f\"/><rect x=\"235\" y=\"238\" width=\"38\" height=\"25\" fill=\"#fff\" stroke=\"#29485f\"/><rect x=\"290\" y=\"238\" width=\"38\" height=\"25\" fill=\"#fff\" stroke=\"#29485f\"/><rect x=\"345\" y=\"238\" width=\"38\" height=\"25\" fill=\"#fff\" stroke=\"#29485f\"/><rect x=\"400\" y=\"238\" width=\"38\" height=\"25\" fill=\"#fff\" stroke=\"#29485f\"/><text x=\"125\" y=\"285\" stroke=\"none\">6个相同空盒: 6 × 21 = ____ kg</text></g>",
        "alt": "满盒和半满盒的条形图分离出12千克的一半物品，并显示六个空盒。"
      }
    }
  },
  {
    "id": 71,
    "topic": "Area & Perimeter",
    "question": "9 small squares are used to form a large square. If each side of a small square is 7 cm, what is the area of the large square?",
    "answer": "441 cm²",
    "model": "geometry",
    "hint": "The 9 small squares make a 3-by-3 array. Find the side length of the large square before finding its area.",
    "questionZh": "用9个小正方形拼成一个大正方形。若每个小正方形的边长是7 cm，大正方形的面积是多少？",
    "hintZh": "9个小正方形组成一个3×3方阵。先求大正方形的边长，再求面积。",
    "solution": {
      "en": {
        "strategy": "Find the side of the large square, then find its area.",
        "steps": [
          {
            "title": "Draw the large square",
            "text": "9 small squares make 3 rows of 3 squares. So each side of the large square is 3 small sides."
          },
          {
            "title": "Find the side of the large square",
            "text": "Each small side is 7 cm. 3 small sides make 3 × 7 = 21 cm."
          },
          {
            "title": "Find the area",
            "text": "Area = length × breadth. The large square is 21 cm by 21 cm. 21 × 21 = 441 cm²."
          },
          {
            "title": "Check",
            "text": "1 small square has an area of 7 × 7 = 49 cm². 9 small squares give 9 × 49 = 441 cm², which is correct."
          }
        ],
        "answerCheck": "Therefore, the answer is 441 cm²."
      },
      "zh-Hans": {
        "strategy": "先求大正方形的边长，再求它的面积。",
        "steps": [
          {
            "title": "画出大正方形",
            "text": "9个小正方形排成3行，每行3个。所以大正方形的每条边是3条小边。"
          },
          {
            "title": "求大正方形的边长",
            "text": "每条小边长7 cm。3条小边是3 × 7 = 21 cm。"
          },
          {
            "title": "求面积",
            "text": "面积 = 长 × 宽。大正方形是21 cm × 21 cm。21 × 21 = 441 cm²。"
          },
          {
            "title": "检查",
            "text": "1个小正方形的面积是7 × 7 = 49 cm²。9个小正方形是9 × 49 = 441 cm²，正确。"
          }
        ],
        "answerCheck": "所以答案是441 cm²。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 65,
      "sourceMethod": "A labelled 3-by-3 square grid establishes the large side before applying length × breadth.",
      "en": {
        "viewBox": "0 0 560 300",
        "svg": "<g font-family=\"Arial\" font-size=\"15\" fill=\"#17324d\" stroke=\"#24506c\" stroke-width=\"2\"><rect x=\"160\" y=\"35\" width=\"48\" height=\"48\" fill=\"#d9edf7\" stroke=\"#24506c\"/><rect x=\"208\" y=\"35\" width=\"48\" height=\"48\" fill=\"#d9edf7\" stroke=\"#24506c\"/><rect x=\"256\" y=\"35\" width=\"48\" height=\"48\" fill=\"#d9edf7\" stroke=\"#24506c\"/><rect x=\"160\" y=\"83\" width=\"48\" height=\"48\" fill=\"#d9edf7\" stroke=\"#24506c\"/><rect x=\"208\" y=\"83\" width=\"48\" height=\"48\" fill=\"#d9edf7\" stroke=\"#24506c\"/><rect x=\"256\" y=\"83\" width=\"48\" height=\"48\" fill=\"#d9edf7\" stroke=\"#24506c\"/><rect x=\"160\" y=\"131\" width=\"48\" height=\"48\" fill=\"#d9edf7\" stroke=\"#24506c\"/><rect x=\"208\" y=\"131\" width=\"48\" height=\"48\" fill=\"#d9edf7\" stroke=\"#24506c\"/><rect x=\"256\" y=\"131\" width=\"48\" height=\"48\" fill=\"#d9edf7\" stroke=\"#24506c\"/><text x=\"175\" y=\"26\" stroke=\"none\">7 cm</text><text x=\"223\" y=\"26\" stroke=\"none\">7 cm</text><text x=\"271\" y=\"26\" stroke=\"none\">7 cm</text><text x=\"105\" y=\"62\" stroke=\"none\">7 cm</text><text x=\"105\" y=\"110\" stroke=\"none\">7 cm</text><text x=\"105\" y=\"158\" stroke=\"none\">7 cm</text><path d=\"M160 194 v12 h144 v-12\" fill=\"none\"/><text x=\"145\" y=\"230\" stroke=\"none\">large side = 3 × 7 cm</text><text x=\"105\" y=\"265\" stroke=\"none\">area = (3 × 7) × (3 × 7) = ____ cm²</text></g>",
        "alt": "A three-by-three grid of 7 cm squares brackets the large side as three times 7 cm."
      },
      "zh-Hans": {
        "viewBox": "0 0 560 300",
        "svg": "<g font-family=\"Arial\" font-size=\"15\" fill=\"#17324d\" stroke=\"#24506c\" stroke-width=\"2\"><rect x=\"160\" y=\"35\" width=\"48\" height=\"48\" fill=\"#d9edf7\" stroke=\"#24506c\"/><rect x=\"208\" y=\"35\" width=\"48\" height=\"48\" fill=\"#d9edf7\" stroke=\"#24506c\"/><rect x=\"256\" y=\"35\" width=\"48\" height=\"48\" fill=\"#d9edf7\" stroke=\"#24506c\"/><rect x=\"160\" y=\"83\" width=\"48\" height=\"48\" fill=\"#d9edf7\" stroke=\"#24506c\"/><rect x=\"208\" y=\"83\" width=\"48\" height=\"48\" fill=\"#d9edf7\" stroke=\"#24506c\"/><rect x=\"256\" y=\"83\" width=\"48\" height=\"48\" fill=\"#d9edf7\" stroke=\"#24506c\"/><rect x=\"160\" y=\"131\" width=\"48\" height=\"48\" fill=\"#d9edf7\" stroke=\"#24506c\"/><rect x=\"208\" y=\"131\" width=\"48\" height=\"48\" fill=\"#d9edf7\" stroke=\"#24506c\"/><rect x=\"256\" y=\"131\" width=\"48\" height=\"48\" fill=\"#d9edf7\" stroke=\"#24506c\"/><text x=\"175\" y=\"26\" stroke=\"none\">7 cm</text><text x=\"223\" y=\"26\" stroke=\"none\">7 cm</text><text x=\"271\" y=\"26\" stroke=\"none\">7 cm</text><text x=\"105\" y=\"62\" stroke=\"none\">7 cm</text><text x=\"105\" y=\"110\" stroke=\"none\">7 cm</text><text x=\"105\" y=\"158\" stroke=\"none\">7 cm</text><path d=\"M160 194 v12 h144 v-12\" fill=\"none\"/><text x=\"145\" y=\"230\" stroke=\"none\">大正方形边长 = 3 × 7 cm</text><text x=\"105\" y=\"265\" stroke=\"none\">面积 = (3 × 7) × (3 × 7) = ____ cm²</text></g>",
        "alt": "由边长7厘米小正方形组成的三乘三方格，把大正方形边长标为三乘7厘米。"
      }
    }
  },
  {
    "id": 72,
    "topic": "Area & Perimeter",
    "question": "The diagram shows a square ABCD with an area of 81 cm². A is the top left corner, B the top right, C the bottom right and D the bottom left. A step-shaped line runs from G on side AD horizontally to H, then vertically up to E, then horizontally to F on side BC, so E is level with F and the unshaded portion is ABFEHG. AG is 7 cm, BF is the same length as GD, and GH is the same length as EF. Find the perimeter of the unshaded portion.",
    "answer": "32 cm",
    "model": "geometry",
    "hint": "The square's side is 9 cm, so BF = GD = 9 − 7 = 2 cm and EH = 7 − 2 = 5 cm. GH and EF together span the full 9 cm. Remember that the 2 step edges are part of the perimeter.",
    "questionZh": "图中正方形ABCD的面积是81 cm²。A是左上角，B是右上角，C是右下角，D是左下角。阶梯形的线从AD边上的G点水平向右到H点，再竖直向上到E点，然后水平向右到BC边上的F点，因此E与F等高，未阴影部分是ABFEHG。AG是7 cm，BF与GD等长，GH与EF也等长。求未阴影部分的周长。",
    "hintZh": "正方形的边长是9 cm，所以BF = GD = 9 − 7 = 2 cm，EH = 7 − 2 = 5 cm。GH与EF合起来正好是整条边9 cm。注意2段阶梯边也属于周长。",
    "solution": {
      "en": {
        "strategy": "Find the square's side, then each missing side, then add the unshaded part's sides.",
        "steps": [
          {
            "title": "Find the side of the square",
            "text": "The area is 81 cm². 9 × 9 = 81, so each side is 9 cm. So AB = 9 cm."
          },
          {
            "title": "Find BF and GD",
            "text": "AD is 9 cm and AG is 7 cm. So GD = 9 − 7 = 2 cm. BF is the same length as GD, so BF = 2 cm."
          },
          {
            "title": "Find EH",
            "text": "EH goes up from the level of G to the level of F. G is 7 cm below A, and F is 2 cm below B. So EH = 7 − 2 = 5 cm."
          },
          {
            "title": "Find GH + EF",
            "text": "GH and EF are the 2 flat parts of the step. Together they reach right across the square. So GH + EF = 9 cm."
          },
          {
            "title": "Add the sides",
            "text": "Perimeter = AB + BF + (GH + EF) + EH + GA. 9 + 2 + 9 + 5 + 7 = 32 cm."
          },
          {
            "title": "Check",
            "text": "The left side GA is 7 cm. The right parts BF and EH make 2 + 5 = 7 cm too. The top AB and GH + EF are both 9 cm. 2 × 7 + 2 × 9 = 32 cm, which is correct."
          }
        ],
        "answerCheck": "Therefore, the answer is 32 cm."
      },
      "zh-Hans": {
        "strategy": "先求正方形的边长，再求每条缺少的边，最后把未阴影部分的边加起来。",
        "steps": [
          {
            "title": "求正方形的边长",
            "text": "面积是81 cm²。9 × 9 = 81，所以每条边长9 cm。所以AB = 9 cm。"
          },
          {
            "title": "求BF和GD",
            "text": "AD长9 cm，AG长7 cm。所以GD = 9 − 7 = 2 cm。BF与GD等长，所以BF = 2 cm。"
          },
          {
            "title": "求EH",
            "text": "EH从G的高度向上到F的高度。G在A下面7 cm，F在B下面2 cm。所以EH = 7 − 2 = 5 cm。"
          },
          {
            "title": "求GH + EF",
            "text": "GH和EF是台阶上2段平的部分。它们合起来正好横跨整个正方形。所以GH + EF = 9 cm。"
          },
          {
            "title": "把边加起来",
            "text": "周长 = AB + BF + (GH + EF) + EH + GA。9 + 2 + 9 + 5 + 7 = 32 cm。"
          },
          {
            "title": "检查",
            "text": "左边GA长7 cm。右边BF和EH合起来是2 + 5 = 7 cm。上边AB和GH + EF都是9 cm。2 × 7 + 2 × 9 = 32 cm，正确。"
          }
        ],
        "answerCheck": "所以答案是32 cm。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 66,
      "sourceMethod": "A labelled step-shaped boundary in an 81 cm² square derives the missing step lengths and adds the unshaded boundary segments.",
      "en": {
        "viewBox": "0 0 560 300",
        "svg": "<g font-family=\"Arial\" font-size=\"14\" fill=\"#17324d\" stroke=\"#244a68\" stroke-width=\"2\"><polygon points=\"100,35 280,35 280,215 100,215\" fill=\"#f7fbfe\"/><polygon points=\"100,215 280,215 280,175 220,175 220,115 160,115 160,35 100,35\" fill=\"#dceef7\" stroke=\"none\"/><path d=\"M100 35 H280 V175 H220 V115 H160 V215 H100 Z\" fill=\"none\"/><text x=\"88\" y=\"28\" stroke=\"none\">A</text><text x=\"283\" y=\"28\" stroke=\"none\">B</text><text x=\"283\" y=\"228\" stroke=\"none\">C</text><text x=\"88\" y=\"228\" stroke=\"none\">D</text><text x=\"84\" y=\"160\" stroke=\"none\">G</text><text x=\"145\" y=\"108\" stroke=\"none\">H</text><text x=\"210\" y=\"108\" stroke=\"none\">E</text><text x=\"285\" y=\"168\" stroke=\"none\">F</text><text x=\"46\" y=\"132\" stroke=\"none\">AG = 7 cm</text><text x=\"290\" y=\"195\" stroke=\"none\">BF = 2 cm</text><text x=\"95\" y=\"254\" stroke=\"none\">GD = 2 cm</text><text x=\"165\" y=\"136\" stroke=\"none\">EH = 5 cm</text><path d=\"M160 103 v-10 h120 v10\" fill=\"none\"/><text x=\"175\" y=\"88\" stroke=\"none\">GH + EF = 9 cm</text><text x=\"330\" y=\"70\" stroke=\"none\">side: 9 × 9 = 81 cm²</text><text x=\"330\" y=\"110\" stroke=\"none\">perimeter = 9 + 2 + 9 + 5 + 7 = ____ cm</text></g>",
        "alt": "A square with a shaded lower-right step labels the derived side and boundary segments for an unevaluated perimeter."
      },
      "zh-Hans": {
        "viewBox": "0 0 560 300",
        "svg": "<g font-family=\"Arial\" font-size=\"14\" fill=\"#17324d\" stroke=\"#244a68\" stroke-width=\"2\"><polygon points=\"100,35 280,35 280,215 100,215\" fill=\"#f7fbfe\"/><polygon points=\"100,215 280,215 280,175 220,175 220,115 160,115 160,35 100,35\" fill=\"#dceef7\" stroke=\"none\"/><path d=\"M100 35 H280 V175 H220 V115 H160 V215 H100 Z\" fill=\"none\"/><text x=\"88\" y=\"28\" stroke=\"none\">A</text><text x=\"283\" y=\"28\" stroke=\"none\">B</text><text x=\"283\" y=\"228\" stroke=\"none\">C</text><text x=\"88\" y=\"228\" stroke=\"none\">D</text><text x=\"84\" y=\"160\" stroke=\"none\">G</text><text x=\"145\" y=\"108\" stroke=\"none\">H</text><text x=\"210\" y=\"108\" stroke=\"none\">E</text><text x=\"285\" y=\"168\" stroke=\"none\">F</text><text x=\"46\" y=\"132\" stroke=\"none\">AG = 7 cm</text><text x=\"290\" y=\"195\" stroke=\"none\">BF = 2 cm</text><text x=\"95\" y=\"254\" stroke=\"none\">GD = 2 cm</text><text x=\"165\" y=\"136\" stroke=\"none\">EH = 5 cm</text><path d=\"M160 103 v-10 h120 v10\" fill=\"none\"/><text x=\"175\" y=\"88\" stroke=\"none\">GH + EF = 9 cm</text><text x=\"330\" y=\"70\" stroke=\"none\">边长：9 × 9 = 81 cm²</text><text x=\"330\" y=\"110\" stroke=\"none\">周长 = 9 + 2 + 9 + 5 + 7 = ____ cm</text></g>",
        "alt": "右下角带阴影阶梯的正方形标出了推导出的边长和边界线段，用于未求值的周长。"
      }
    }
  },
  {
    "id": 73,
    "topic": "Area & Perimeter",
    "question": "The perimeter of a rectangle is 288 cm. The length is 3 times the breadth. Find the area of the rectangle.",
    "answer": "3888 cm²",
    "model": "geometry",
    "hint": "A perimeter has 2 lengths and 2 breadths. Treat 1 breadth as 1 unit and the length as 3 units.",
    "questionZh": "一个长方形的周长是288 cm。长是宽的3倍。求这个长方形的面积。",
    "hintZh": "周长包含2条长和2条宽。把1条宽设为1份，长设为3份。",
    "solution": {
      "en": {
        "strategy": "Draw the perimeter in units, find the breadth and the length, then find the area.",
        "steps": [
          {
            "title": "Draw a model",
            "text": "Draw 2 lengths and 2 breadths. The length is 3 times the breadth. So each length is 3 units and each breadth is 1 unit."
          },
          {
            "title": "Count the units",
            "text": "The perimeter has 3 + 3 + 1 + 1 = 8 units. 8 units → 288 cm."
          },
          {
            "title": "Find the breadth",
            "text": "1 unit → 288 ÷ 8 = 36 cm. The breadth is 1 unit, so it is 36 cm."
          },
          {
            "title": "Find the length",
            "text": "The length is 3 units. 3 × 36 = 108 cm."
          },
          {
            "title": "Find the area",
            "text": "Area = length × breadth. 108 × 36 = 3888 cm²."
          },
          {
            "title": "Check",
            "text": "Perimeter = 108 + 108 + 36 + 36 = 288 cm, which is correct. 108 = 3 × 36, so the length is 3 times the breadth."
          }
        ],
        "answerCheck": "Therefore, the answer is 3888 cm²."
      },
      "zh-Hans": {
        "strategy": "把周长画成份数，求出宽和长，再求面积。",
        "steps": [
          {
            "title": "画线段图",
            "text": "画2条长和2条宽。长是宽的3倍。所以每条长是3份，每条宽是1份。"
          },
          {
            "title": "数份数",
            "text": "周长一共是3 + 3 + 1 + 1 = 8份。8份 → 288 cm。"
          },
          {
            "title": "求宽",
            "text": "1份 → 288 ÷ 8 = 36 cm。宽是1份，所以宽是36 cm。"
          },
          {
            "title": "求长",
            "text": "长是3份。3 × 36 = 108 cm。"
          },
          {
            "title": "求面积",
            "text": "面积 = 长 × 宽。108 × 36 = 3888 cm²。"
          },
          {
            "title": "检查",
            "text": "周长 = 108 + 108 + 36 + 36 = 288 cm，正确。108 = 3 × 36，所以长是宽的3倍。"
          }
        ],
        "answerCheck": "所以答案是3888 cm²。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 66,
      "sourceMethod": "Eight equal perimeter units represent two lengths and two breadths, establishing the rectangle dimensions before area.",
      "en": {
        "viewBox": "0 0 560 300",
        "svg": "<g font-family=\"Arial\" font-size=\"14\" fill=\"#17324d\" stroke=\"#244a68\" stroke-width=\"2\"><text x=\"150\" y=\"25\" stroke=\"none\">8 equal perimeter units</text><text x=\"35\" y=\"64\" stroke=\"none\">L</text><rect x=\"150\" y=\"45\" width=\"48\" height=\"26\" fill=\"#b9d8f0\" stroke=\"#244a68\"/><rect x=\"198\" y=\"45\" width=\"48\" height=\"26\" fill=\"#b9d8f0\" stroke=\"#244a68\"/><rect x=\"246\" y=\"45\" width=\"48\" height=\"26\" fill=\"#b9d8f0\" stroke=\"#244a68\"/><rect x=\"150\" y=\"95\" width=\"48\" height=\"26\" fill=\"#d9edc8\" stroke=\"#244a68\"/><text x=\"35\" y=\"114\" stroke=\"none\">B</text><text x=\"35\" y=\"174\" stroke=\"none\">L</text><rect x=\"150\" y=\"155\" width=\"48\" height=\"26\" fill=\"#b9d8f0\" stroke=\"#244a68\"/><rect x=\"198\" y=\"155\" width=\"48\" height=\"26\" fill=\"#b9d8f0\" stroke=\"#244a68\"/><rect x=\"246\" y=\"155\" width=\"48\" height=\"26\" fill=\"#b9d8f0\" stroke=\"#244a68\"/><rect x=\"150\" y=\"205\" width=\"48\" height=\"26\" fill=\"#d9edc8\" stroke=\"#244a68\"/><text x=\"35\" y=\"224\" stroke=\"none\">B</text><path d=\"M145 242 v10 h150 v-10\" fill=\"none\"/><text x=\"150\" y=\"273\" stroke=\"none\">8 units = 288 cm   →   1 unit = 36 cm</text><text x=\"320\" y=\"110\" stroke=\"none\">breadth = 1 unit</text><text x=\"320\" y=\"140\" stroke=\"none\">area = (3 × 36) × 36 = ____ cm²</text></g>",
        "alt": "Four perimeter bars show two three-unit lengths and two one-unit breadths."
      },
      "zh-Hans": {
        "viewBox": "0 0 560 300",
        "svg": "<g font-family=\"Arial\" font-size=\"14\" fill=\"#17324d\" stroke=\"#244a68\" stroke-width=\"2\"><text x=\"150\" y=\"25\" stroke=\"none\">周长的8等份</text><text x=\"35\" y=\"64\" stroke=\"none\">L</text><rect x=\"150\" y=\"45\" width=\"48\" height=\"26\" fill=\"#b9d8f0\" stroke=\"#244a68\"/><rect x=\"198\" y=\"45\" width=\"48\" height=\"26\" fill=\"#b9d8f0\" stroke=\"#244a68\"/><rect x=\"246\" y=\"45\" width=\"48\" height=\"26\" fill=\"#b9d8f0\" stroke=\"#244a68\"/><rect x=\"150\" y=\"95\" width=\"48\" height=\"26\" fill=\"#d9edc8\" stroke=\"#244a68\"/><text x=\"35\" y=\"114\" stroke=\"none\">B</text><text x=\"35\" y=\"174\" stroke=\"none\">L</text><rect x=\"150\" y=\"155\" width=\"48\" height=\"26\" fill=\"#b9d8f0\" stroke=\"#244a68\"/><rect x=\"198\" y=\"155\" width=\"48\" height=\"26\" fill=\"#b9d8f0\" stroke=\"#244a68\"/><rect x=\"246\" y=\"155\" width=\"48\" height=\"26\" fill=\"#b9d8f0\" stroke=\"#244a68\"/><rect x=\"150\" y=\"205\" width=\"48\" height=\"26\" fill=\"#d9edc8\" stroke=\"#244a68\"/><text x=\"35\" y=\"224\" stroke=\"none\">B</text><path d=\"M145 242 v10 h150 v-10\" fill=\"none\"/><text x=\"150\" y=\"273\" stroke=\"none\">8份 = 288 cm   →   1份 = 36 cm</text><text x=\"320\" y=\"110\" stroke=\"none\">宽 = 1份</text><text x=\"320\" y=\"140\" stroke=\"none\">面积 = (3 × 36) × 36 = ____ cm²</text></g>",
        "alt": "四条周长条显示两条三份的长和两条一份的宽。"
      }
    }
  },
  {
    "id": 74,
    "topic": "Area & Perimeter",
    "question": "A wire was cut and 2/3 of it was bent to form a square. The remaining length of the wire was bent to form a rectangle. The area of the square was 36 cm². What was the length of the wire at 1st?",
    "answer": "36 cm",
    "model": "geometry",
    "hint": "Find the square's side from its area, then its perimeter. That perimeter is 2/3 of the original wire.",
    "questionZh": "一根铁丝被剪开，其中的2/3弯成一个正方形，剩下的铁丝弯成一个长方形。正方形的面积是36 cm²。这根铁丝开始时长多少？",
    "hintZh": "由面积求正方形边长，再求周长。这个周长是原来铁丝的2/3。",
    "solution": {
      "en": {
        "strategy": "Find the square's side, then the wire for the square, then the whole wire.",
        "steps": [
          {
            "title": "Find the side of the square",
            "text": "The area is 36 cm². 6 × 6 = 36, so each side is 6 cm."
          },
          {
            "title": "Find the wire for the square",
            "text": "The wire goes all round the square. So it equals the perimeter. 4 × 6 = 24 cm."
          },
          {
            "title": "Draw a model",
            "text": "Draw the whole wire as 3 units. The square used 2/3 of the wire. So 2 units → 24 cm."
          },
          {
            "title": "Find the whole wire",
            "text": "1 unit → 24 ÷ 2 = 12 cm. The whole wire is 3 units. 3 × 12 = 36 cm."
          },
          {
            "title": "Check",
            "text": "2/3 of 36 cm is 24 cm. A 24 cm square has sides of 24 ÷ 4 = 6 cm. 6 × 6 = 36 cm², which is correct."
          }
        ],
        "answerCheck": "Therefore, the answer is 36 cm."
      },
      "zh-Hans": {
        "strategy": "先求正方形的边长，再求做正方形用的铁丝，最后求整根铁丝。",
        "steps": [
          {
            "title": "求正方形的边长",
            "text": "面积是36 cm²。6 × 6 = 36，所以每条边长6 cm。"
          },
          {
            "title": "求做正方形的铁丝",
            "text": "铁丝围正方形一圈，所以等于周长。4 × 6 = 24 cm。"
          },
          {
            "title": "画线段图",
            "text": "把整根铁丝画成3份。正方形用了铁丝的2/3。所以2份 → 24 cm。"
          },
          {
            "title": "求整根铁丝",
            "text": "1份 → 24 ÷ 2 = 12 cm。整根铁丝是3份。3 × 12 = 36 cm。"
          },
          {
            "title": "检查",
            "text": "36 cm的2/3是24 cm。24 cm围成的正方形边长是24 ÷ 4 = 6 cm。6 × 6 = 36 cm²，正确。"
          }
        ],
        "answerCheck": "所以答案是36 cm。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 67,
      "sourceMethod": "The square perimeter represents two-thirds of a three-unit wire bar.",
      "en": {
        "viewBox": "0 0 560 300",
        "svg": "<g font-family=\"Arial\" font-size=\"14\" fill=\"#17324d\" stroke=\"#244a68\" stroke-width=\"2\"><rect x=\"70\" y=\"35\" width=\"85\" height=\"85\" fill=\"#d9edf7\"/><text x=\"72\" y=\"78\" stroke=\"none\">square: area 36 cm²</text><text x=\"82\" y=\"100\" stroke=\"none\">side = 6 cm</text><text x=\"68\" y=\"142\" stroke=\"none\">2/3 of wire</text><rect x=\"230\" y=\"55\" width=\"120\" height=\"60\" fill=\"#f7f2d7\"/><text x=\"242\" y=\"88\" stroke=\"none\">rectangle: 1/3 of wire</text><text x=\"220\" y=\"142\" stroke=\"none\">perimeter = 4 × 6 = 24 cm</text><rect x=\"80\" y=\"195\" width=\"100\" height=\"30\" fill=\"#b9d8f0\" stroke=\"#244a68\"/><rect x=\"180\" y=\"195\" width=\"100\" height=\"30\" fill=\"#b9d8f0\" stroke=\"#244a68\"/><rect x=\"280\" y=\"195\" width=\"100\" height=\"30\" fill=\"#f7f2d7\" stroke=\"#244a68\"/><path d=\"M80 185 v-10 h200 v10\" fill=\"none\"/><text x=\"132\" y=\"170\" stroke=\"none\">24 cm</text><text x=\"80\" y=\"255\" stroke=\"none\">1 part = 24 ÷ 2 = 12 cm</text><text x=\"80\" y=\"282\" stroke=\"none\">original wire = 3 × 12 = ____ cm</text></g>",
        "alt": "A 36 square centimetre square and a three-part wire bar connect 24 cm to two wire parts."
      },
      "zh-Hans": {
        "viewBox": "0 0 560 300",
        "svg": "<g font-family=\"Arial\" font-size=\"14\" fill=\"#17324d\" stroke=\"#244a68\" stroke-width=\"2\"><rect x=\"70\" y=\"35\" width=\"85\" height=\"85\" fill=\"#d9edf7\"/><text x=\"72\" y=\"78\" stroke=\"none\">正方形：面积 36 cm²</text><text x=\"82\" y=\"100\" stroke=\"none\">边 = 6 cm</text><text x=\"68\" y=\"142\" stroke=\"none\">铁丝的 2/3</text><rect x=\"230\" y=\"55\" width=\"120\" height=\"60\" fill=\"#f7f2d7\"/><text x=\"242\" y=\"88\" stroke=\"none\">长方形：铁丝的 1/3</text><text x=\"220\" y=\"142\" stroke=\"none\">周长 = 4 × 6 = 24 cm</text><rect x=\"80\" y=\"195\" width=\"100\" height=\"30\" fill=\"#b9d8f0\" stroke=\"#244a68\"/><rect x=\"180\" y=\"195\" width=\"100\" height=\"30\" fill=\"#b9d8f0\" stroke=\"#244a68\"/><rect x=\"280\" y=\"195\" width=\"100\" height=\"30\" fill=\"#f7f2d7\" stroke=\"#244a68\"/><path d=\"M80 185 v-10 h200 v10\" fill=\"none\"/><text x=\"132\" y=\"170\" stroke=\"none\">24 cm</text><text x=\"80\" y=\"255\" stroke=\"none\">1份 = 24 ÷ 2 = 12 cm</text><text x=\"80\" y=\"282\" stroke=\"none\">原铁丝 = 3 × 12 = ____ cm</text></g>",
        "alt": "面积36平方厘米的正方形与三份铁丝条相连，24厘米对应前两份。"
      }
    }
  },
  {
    "id": 75,
    "topic": "Area & Perimeter",
    "question": "Jenny draws a picture on a piece of paper with a border of 4 cm around the picture. The length of the paper is 24 cm. If the breadth of the picture is 8 cm, find the area of the border.",
    "answer": "256 cm²",
    "model": "geometry",
    "hint": "The border adds 4 cm at each end, so the paper is 8 + 4 + 4 cm wide, while the picture is 24 − 4 − 4 cm long. Then subtract the picture's area from the paper's area.",
    "questionZh": "珍妮在一张纸上画画，画的四周有宽4 cm的边框。纸的长是24 cm。若画的宽是8 cm，求边框的面积。",
    "hintZh": "边框在两端各增加4 cm，所以纸宽是8 + 4 + 4 cm，而画长是24 − 4 − 4 cm。再用纸的面积减去画的面积。",
    "solution": {
      "en": {
        "strategy": "Find the paper's area and the picture's area, then subtract.",
        "steps": [
          {
            "title": "Find the breadth of the paper",
            "text": "The picture is 8 cm wide. The border adds 4 cm on each side. 8 + 4 + 4 = 16 cm."
          },
          {
            "title": "Find the area of the paper",
            "text": "Area = length × breadth. The paper is 24 cm by 16 cm. 24 × 16 = 384 cm²."
          },
          {
            "title": "Find the length of the picture",
            "text": "The paper is 24 cm long. Take away 4 cm of border at each end. 24 − 4 − 4 = 16 cm."
          },
          {
            "title": "Find the area of the picture",
            "text": "The picture is 16 cm by 8 cm. 16 × 8 = 128 cm²."
          },
          {
            "title": "Find the area of the border",
            "text": "The border is the paper without the picture. 384 − 128 = 256 cm²."
          },
          {
            "title": "Check",
            "text": "Put the picture back: 256 + 128 = 384 cm². This is 24 × 16, the paper's area, which is correct."
          }
        ],
        "answerCheck": "Therefore, the answer is 256 cm²."
      },
      "zh-Hans": {
        "strategy": "先求纸的面积和画的面积，再相减。",
        "steps": [
          {
            "title": "求纸的宽",
            "text": "画宽8 cm。边框在两侧各加4 cm。8 + 4 + 4 = 16 cm。"
          },
          {
            "title": "求纸的面积",
            "text": "面积 = 长 × 宽。纸是24 cm × 16 cm。24 × 16 = 384 cm²。"
          },
          {
            "title": "求画的长",
            "text": "纸长24 cm。两端各减去4 cm的边框。24 − 4 − 4 = 16 cm。"
          },
          {
            "title": "求画的面积",
            "text": "画是16 cm × 8 cm。16 × 8 = 128 cm²。"
          },
          {
            "title": "求边框的面积",
            "text": "边框就是纸去掉画的部分。384 − 128 = 256 cm²。"
          },
          {
            "title": "检查",
            "text": "把画加回去：256 + 128 = 384 cm²。这就是24 × 16，纸的面积，正确。"
          }
        ],
        "answerCheck": "所以答案是256 cm²。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 67,
      "sourceMethod": "Nested rectangles find outer and picture dimensions before subtracting areas.",
      "en": {
        "viewBox": "0 0 560 300",
        "svg": "<g font-family=\"Arial\" font-size=\"14\" fill=\"#17324d\" stroke=\"#244a68\" stroke-width=\"2\"><rect x=\"80\" y=\"30\" width=\"360\" height=\"190\" fill=\"#f7e8bd\"/><rect x=\"140\" y=\"80\" width=\"240\" height=\"90\" fill=\"#f8fbfd\"/><text x=\"195\" y=\"130\" stroke=\"none\">picture: 16 cm × 8 cm</text><text x=\"180\" y=\"20\" stroke=\"none\">paper: 24 cm × 16 cm</text><path d=\"M80 235 h360\" fill=\"none\"/><text x=\"220\" y=\"255\" stroke=\"none\">24 cm</text><path d=\"M455 30 v190\" fill=\"none\"/><text x=\"465\" y=\"130\" stroke=\"none\">16 cm</text><line x1=\"80\" y1=\"125\" x2=\"140\" y2=\"125\"/><text x=\"94\" y=\"115\" stroke=\"none\">4 cm</text><line x1=\"380\" y1=\"125\" x2=\"440\" y2=\"125\"/><text x=\"390\" y=\"115\" stroke=\"none\">4 cm</text><line x1=\"260\" y1=\"30\" x2=\"260\" y2=\"80\"/><text x=\"267\" y=\"60\" stroke=\"none\">4 cm</text><line x1=\"260\" y1=\"170\" x2=\"260\" y2=\"220\"/><text x=\"267\" y=\"200\" stroke=\"none\">4 cm</text><text x=\"80\" y=\"287\" stroke=\"none\">border area = 24 × 16 − 16 × 8 = ____ cm²</text></g>",
        "alt": "A 24 by 16 paper rectangle surrounds a 16 by 8 picture with four-centimetre borders."
      },
      "zh-Hans": {
        "viewBox": "0 0 560 300",
        "svg": "<g font-family=\"Arial\" font-size=\"14\" fill=\"#17324d\" stroke=\"#244a68\" stroke-width=\"2\"><rect x=\"80\" y=\"30\" width=\"360\" height=\"190\" fill=\"#f7e8bd\"/><rect x=\"140\" y=\"80\" width=\"240\" height=\"90\" fill=\"#f8fbfd\"/><text x=\"195\" y=\"130\" stroke=\"none\">图片：16 cm × 8 cm</text><text x=\"180\" y=\"20\" stroke=\"none\">外纸：24 cm × 16 cm</text><path d=\"M80 235 h360\" fill=\"none\"/><text x=\"220\" y=\"255\" stroke=\"none\">24 cm</text><path d=\"M455 30 v190\" fill=\"none\"/><text x=\"465\" y=\"130\" stroke=\"none\">16 cm</text><line x1=\"80\" y1=\"125\" x2=\"140\" y2=\"125\"/><text x=\"94\" y=\"115\" stroke=\"none\">4 cm</text><line x1=\"380\" y1=\"125\" x2=\"440\" y2=\"125\"/><text x=\"390\" y=\"115\" stroke=\"none\">4 cm</text><line x1=\"260\" y1=\"30\" x2=\"260\" y2=\"80\"/><text x=\"267\" y=\"60\" stroke=\"none\">4 cm</text><line x1=\"260\" y1=\"170\" x2=\"260\" y2=\"220\"/><text x=\"267\" y=\"200\" stroke=\"none\">4 cm</text><text x=\"80\" y=\"287\" stroke=\"none\">边框面积 = 24 × 16 − 16 × 8 = ____ cm²</text></g>",
        "alt": "24乘16的纸张长方形围着16乘8的图片，边框四周都是4厘米。"
      }
    }
  },
  {
    "id": 76,
    "topic": "Area & Perimeter",
    "question": "The perimeter of a square is 1/2 the area of a rectangle. A wire is bent to form 3 such squares and 2 such rectangles. 20 cm of wire is left. If the length of the rectangle is 15 cm and its breadth is 12 cm, find the length of the wire.",
    "answer": "398 cm",
    "model": "geometry",
    "hint": "The rectangle's area is 180 cm², so 1 square's perimeter is 1/2 of it, that is 90 cm. Add 3 square perimeters, 2 rectangle perimeters and the 20 cm left over.",
    "questionZh": "一个正方形的周长是一个长方形面积的1/2。一根铁丝弯成3个这样的正方形和2个这样的长方形，剩下20 cm铁丝。若长方形长15 cm、宽12 cm，求铁丝的长度。",
    "hintZh": "长方形的面积是180 cm²，所以1个正方形的周长是它的1/2，即90 cm。把3个正方形的周长、2个长方形的周长和剩下的20 cm相加。",
    "solution": {
      "en": {
        "strategy": "Find the rectangle's perimeter and area, then the square's perimeter, then add all the wire.",
        "steps": [
          {
            "title": "Find the rectangle's perimeter",
            "text": "A rectangle has 2 lengths and 2 breadths. 15 + 12 = 27 cm. 2 × 27 = 54 cm."
          },
          {
            "title": "Find the rectangle's area",
            "text": "Area = length × breadth. 15 × 12 = 180 cm²."
          },
          {
            "title": "Find the square's perimeter",
            "text": "The square's perimeter is 1/2 of the rectangle's area. 180 ÷ 2 = 90 cm."
          },
          {
            "title": "Find the wire for the shapes",
            "text": "3 squares use 3 × 90 = 270 cm. 2 rectangles use 2 × 54 = 108 cm."
          },
          {
            "title": "Find the whole wire",
            "text": "Add the wire for the shapes and the 20 cm left. 270 + 108 + 20 = 398 cm."
          },
          {
            "title": "Check",
            "text": "Work backwards: 398 − 20 = 378 cm for the shapes. 378 − 108 = 270 cm for the squares. 270 ÷ 3 = 90 cm each, which is correct."
          }
        ],
        "answerCheck": "Therefore, the answer is 398 cm."
      },
      "zh-Hans": {
        "strategy": "先求长方形的周长和面积，再求正方形的周长，最后把所有铁丝加起来。",
        "steps": [
          {
            "title": "求长方形的周长",
            "text": "长方形有2条长和2条宽。15 + 12 = 27 cm。2 × 27 = 54 cm。"
          },
          {
            "title": "求长方形的面积",
            "text": "面积 = 长 × 宽。15 × 12 = 180 cm²。"
          },
          {
            "title": "求正方形的周长",
            "text": "正方形的周长是长方形面积的1/2。180 ÷ 2 = 90 cm。"
          },
          {
            "title": "求做图形的铁丝",
            "text": "3个正方形用3 × 90 = 270 cm。2个长方形用2 × 54 = 108 cm。"
          },
          {
            "title": "求整根铁丝",
            "text": "把做图形的铁丝和剩下的20 cm加起来。270 + 108 + 20 = 398 cm。"
          },
          {
            "title": "检查",
            "text": "倒推：398 − 20 = 378 cm用来做图形。378 − 108 = 270 cm用来做正方形。270 ÷ 3 = 90 cm，正确。"
          }
        ],
        "answerCheck": "所以答案是398 cm。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 67,
      "sourceMethod": "Rectangle perimeter and area lead to one square perimeter, then wire pieces are grouped without evaluating the final sum.",
      "en": {
        "viewBox": "0 0 560 300",
        "svg": "<g font-family=\"Arial\" font-size=\"14\" fill=\"#17324d\" stroke=\"#244a68\" stroke-width=\"2\"><rect x=\"50\" y=\"35\" width=\"120\" height=\"80\" fill=\"#d9edf7\"/><text x=\"54\" y=\"75\" stroke=\"none\">rectangle 15 cm × 12 cm</text><text x=\"54\" y=\"100\" stroke=\"none\">perimeter = 54 cm</text><text x=\"210\" y=\"55\" stroke=\"none\">area = 15 × 12 = 180 cm²</text><path d=\"M280 65 h45\" fill=\"none\"/><polyline points=\"318,59 326,65 318,71\" fill=\"none\"/><text x=\"330\" y=\"69\" stroke=\"none\">half the area → square perimeter 90 cm</text><rect x=\"60\" y=\"155\" width=\"38\" height=\"38\" fill=\"#f7f2d7\"/><rect x=\"108\" y=\"155\" width=\"38\" height=\"38\" fill=\"#f7f2d7\"/><rect x=\"156\" y=\"155\" width=\"38\" height=\"38\" fill=\"#f7f2d7\"/><text x=\"55\" y=\"218\" stroke=\"none\">3 squares: 3 × 90 = 270 cm</text><rect x=\"310\" y=\"155\" width=\"65\" height=\"38\" fill=\"#d9edf7\"/><rect x=\"385\" y=\"155\" width=\"65\" height=\"38\" fill=\"#d9edf7\"/><text x=\"300\" y=\"218\" stroke=\"none\">2 rectangles: 2 × 54 = 108 cm</text><line x1=\"470\" y1=\"175\" x2=\"530\" y2=\"175\"/><text x=\"475\" y=\"160\" stroke=\"none\">20 cm</text><text x=\"70\" y=\"270\" stroke=\"none\">wire length = 270 + 108 + 20 = ____ cm</text></g>",
        "alt": "A rectangle flow derives one square perimeter and groups wire for three squares, two rectangles, and a leftover segment."
      },
      "zh-Hans": {
        "viewBox": "0 0 560 300",
        "svg": "<g font-family=\"Arial\" font-size=\"14\" fill=\"#17324d\" stroke=\"#244a68\" stroke-width=\"2\"><rect x=\"50\" y=\"35\" width=\"120\" height=\"80\" fill=\"#d9edf7\"/><text x=\"54\" y=\"75\" stroke=\"none\">长方形 15 cm × 12 cm</text><text x=\"54\" y=\"100\" stroke=\"none\">周长 = 54 cm</text><text x=\"210\" y=\"55\" stroke=\"none\">面积 = 15 × 12 = 180 cm²</text><path d=\"M280 65 h45\" fill=\"none\"/><polyline points=\"318,59 326,65 318,71\" fill=\"none\"/><text x=\"330\" y=\"69\" stroke=\"none\">面积的一半 → 正方形周长 90 cm</text><rect x=\"60\" y=\"155\" width=\"38\" height=\"38\" fill=\"#f7f2d7\"/><rect x=\"108\" y=\"155\" width=\"38\" height=\"38\" fill=\"#f7f2d7\"/><rect x=\"156\" y=\"155\" width=\"38\" height=\"38\" fill=\"#f7f2d7\"/><text x=\"55\" y=\"218\" stroke=\"none\">3个正方形：3 × 90 = 270 cm</text><rect x=\"310\" y=\"155\" width=\"65\" height=\"38\" fill=\"#d9edf7\"/><rect x=\"385\" y=\"155\" width=\"65\" height=\"38\" fill=\"#d9edf7\"/><text x=\"300\" y=\"218\" stroke=\"none\">2个长方形：2 × 54 = 108 cm</text><line x1=\"470\" y1=\"175\" x2=\"530\" y2=\"175\"/><text x=\"475\" y=\"160\" stroke=\"none\">20 cm</text><text x=\"70\" y=\"270\" stroke=\"none\">铁丝总长 = 270 + 108 + 20 = ____ cm</text></g>",
        "alt": "长方形流程图推导一个正方形的周长，并归组3个正方形、2个长方形和余下铁丝。"
      }
    }
  },
  {
    "id": 77,
    "topic": "Area & Perimeter",
    "question": "The diagram shows rectangle EFGH inside rectangle ABCD. The perimeter of EFGH is 180 cm and EF is 24 cm. The gap between AB and EF is 10 cm, and the gap between HG and DC is 13 cm. Y lies on AD and Z lies on BC, and YH is 2 times GZ. If YH is 12 cm, what is the area of rectangle ABCD?",
    "answer": "3738 cm²",
    "model": "geometry",
    "hint": "Use the perimeter of EFGH with EF = 24 cm to find EH. GZ is 1/2 of YH. Each side of ABCD is then the sum of 3 pieces: 10 + EH + 13 down, and YH + EF + GZ across.",
    "questionZh": "图中长方形EFGH在长方形ABCD的内部。EFGH的周长是180 cm，EF是24 cm。AB与EF之间的距离是10 cm，HG与DC之间的距离是13 cm。Y在AD上，Z在BC上，YH是GZ的2倍。若YH是12 cm，长方形ABCD的面积是多少？",
    "hintZh": "利用EFGH的周长和EF = 24 cm求EH。GZ是YH的1/2。于是ABCD的每条边都是3段之和：竖直方向是10 + EH + 13，水平方向是YH + EF + GZ。",
    "solution": {
      "en": {
        "strategy": "Find EH, then the length and breadth of ABCD, then its area.",
        "steps": [
          {
            "title": "Find EH",
            "text": "EF = HG = 24 cm. The other 2 sides are 180 − 24 − 24 = 132 cm. So EH = FG = 132 ÷ 2 = 66 cm."
          },
          {
            "title": "Find the length of ABCD",
            "text": "Go from AB down to DC. Add the 10 cm gap, EH and the 13 cm gap. 10 + 66 + 13 = 89 cm."
          },
          {
            "title": "Find GZ",
            "text": "YH is 2 times GZ. So GZ = 12 ÷ 2 = 6 cm."
          },
          {
            "title": "Find the breadth of ABCD",
            "text": "Across from Y to Z there is YH, then HG, then GZ. 12 + 24 + 6 = 42 cm."
          },
          {
            "title": "Find the area",
            "text": "Area = length × breadth. 89 × 42 = 3738 cm²."
          },
          {
            "title": "Check",
            "text": "Perimeter of EFGH = 24 + 66 + 24 + 66 = 180 cm, which is correct. Also 12 = 2 × 6, so YH is 2 times GZ."
          }
        ],
        "answerCheck": "Therefore, the answer is 3738 cm²."
      },
      "zh-Hans": {
        "strategy": "先用EFGH的周长求EH，再求ABCD的长和宽，最后求面积。",
        "steps": [
          {
            "title": "求EH",
            "text": "EF = HG = 24 cm。另外2条边是180 − 24 − 24 = 132 cm。所以EH = FG = 132 ÷ 2 = 66 cm。"
          },
          {
            "title": "求ABCD的长",
            "text": "从AB向下到DC，依次是10 cm的距离、EH、13 cm的距离。10 + 66 + 13 = 89 cm。"
          },
          {
            "title": "求GZ",
            "text": "YH是GZ的2倍。所以GZ = 12 ÷ 2 = 6 cm。"
          },
          {
            "title": "求ABCD的宽",
            "text": "从Y横着到Z，依次是YH、HG、GZ。12 + 24 + 6 = 42 cm。"
          },
          {
            "title": "求面积",
            "text": "面积 = 长 × 宽。89 × 42 = 3738 cm²。"
          },
          {
            "title": "检查",
            "text": "EFGH的周长 = 24 + 66 + 24 + 66 = 180 cm，正确。12 = 2 × 6，所以YH是GZ的2倍。"
          }
        ],
        "answerCheck": "所以答案是3738 cm²。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 67,
      "sourceMethod": "Inner-rectangle perimeter and surrounding gaps determine both outer dimensions before multiplication.",
      "en": {
        "viewBox": "0 0 560 300",
        "svg": "<g font-family=\"Arial\" font-size=\"14\" fill=\"#17324d\" stroke=\"#244a68\" stroke-width=\"2\"><rect x=\"70\" y=\"35\" width=\"356\" height=\"168\" fill=\"#f8fbfd\"/><rect x=\"110\" y=\"83\" width=\"264\" height=\"96\" fill=\"#d9edf7\"/><text x=\"238\" y=\"130\" stroke=\"none\">EFGH</text><text x=\"78\" y=\"28\" stroke=\"none\">ABCD</text><path d=\"M70 72 h40 M110 72 h264 M374 72 h52\" fill=\"none\"/><text x=\"76\" y=\"65\" stroke=\"none\">10</text><text x=\"220\" y=\"65\" stroke=\"none\">66</text><text x=\"390\" y=\"65\" stroke=\"none\">13</text><path d=\"M440 35 v48 M440 83 v96 M440 179 v24\" fill=\"none\"/><text x=\"446\" y=\"64\" stroke=\"none\">12</text><text x=\"446\" y=\"133\" stroke=\"none\">24</text><text x=\"446\" y=\"195\" stroke=\"none\">6</text><text x=\"110\" y=\"226\" stroke=\"none\">inner perimeter: 24 + 66 + 24 + 66 = 180 cm</text><text x=\"110\" y=\"265\" stroke=\"none\">outer area = 89 × 42 = ____ cm²</text></g>",
        "alt": "An inner rectangle in an outer rectangle labels three horizontal and three vertical gap segments."
      },
      "zh-Hans": {
        "viewBox": "0 0 560 300",
        "svg": "<g font-family=\"Arial\" font-size=\"14\" fill=\"#17324d\" stroke=\"#244a68\" stroke-width=\"2\"><rect x=\"70\" y=\"35\" width=\"356\" height=\"168\" fill=\"#f8fbfd\"/><rect x=\"110\" y=\"83\" width=\"264\" height=\"96\" fill=\"#d9edf7\"/><text x=\"238\" y=\"130\" stroke=\"none\">EFGH</text><text x=\"78\" y=\"28\" stroke=\"none\">ABCD</text><path d=\"M70 72 h40 M110 72 h264 M374 72 h52\" fill=\"none\"/><text x=\"76\" y=\"65\" stroke=\"none\">10</text><text x=\"220\" y=\"65\" stroke=\"none\">66</text><text x=\"390\" y=\"65\" stroke=\"none\">13</text><path d=\"M440 35 v48 M440 83 v96 M440 179 v24\" fill=\"none\"/><text x=\"446\" y=\"64\" stroke=\"none\">12</text><text x=\"446\" y=\"133\" stroke=\"none\">24</text><text x=\"446\" y=\"195\" stroke=\"none\">6</text><text x=\"110\" y=\"226\" stroke=\"none\">内周长：24 + 66 + 24 + 66 = 180 cm</text><text x=\"110\" y=\"265\" stroke=\"none\">外面积 = 89 × 42 = ____ cm²</text></g>",
        "alt": "外长方形内的长方形标出了三段水平间隔和三段竖直间隔。"
      }
    }
  },
  {
    "id": 78,
    "topic": "Area & Perimeter",
    "question": "Mr Cox wants to put a fence around his garden. His garden is in the shape of 2 similar rectangles and 3 similar squares. If it costs $23 to fence 2 m of his garden, how much will Mr Cox have to pay to fence the entire garden? The figure shows the garden. Along the top is a strip 34 m long: 2 squares on the left, then 1 rectangle. A 3rd square sits below the left-hand square. The 2nd rectangle stands upright below the right-hand end of the top strip. Each square has sides of 6 m, and each rectangle is 6 m wide.",
    "answer": "$1564",
    "model": "geometry",
    "hint": "Each square has a side of 6 m, so each rectangle is 34 − 6 − 6 = 22 m long. Find every side of the outline and add them. Find the cost of 1 m before multiplying.",
    "questionZh": "考克斯先生想在花园周围围篱笆。他的花园由2个相同的长方形和3个相同的正方形组成。若给花园围2 m篱笆的费用是$23，考克斯先生给整个花园围篱笆要付多少钱？图中显示了这个花园：上边是长34 m的长条，左边是2个正方形，接着是1个长方形。第3个正方形在左边那个正方形的下面。第2个长方形竖着放在上边长条右端的下面。每个正方形的边长是6 m，每个长方形宽6 m。",
    "hintZh": "每个正方形的边长是6 m，所以每个长方形长34 − 6 − 6 = 22 m。求出外轮廓每条边的长度，再全部相加。先算出1 m的费用，再相乘。",
    "solution": {
      "en": {
        "strategy": "Find each rectangle's length, add all the sides of the garden, then find the cost.",
        "steps": [
          {
            "title": "Find each rectangle's length",
            "text": "The top strip is 34 m. It holds 2 squares of 6 m and 1 rectangle. So each rectangle is 34 − 6 − 6 = 22 m long."
          },
          {
            "title": "Find the right-hand sides",
            "text": "The right edge runs down the strip and the upright rectangle: 22 + 6 = 28 m. The upright rectangle's bottom is 6 m. Its left edge is 22 m."
          },
          {
            "title": "Find the lower sides",
            "text": "The upright rectangle covers 6 m under the top rectangle. So 22 − 6 = 16 m shows. The right-hand top square shows 6 m. The 3rd square shows 2 edges of 6 m. The left edge is 2 squares tall: 6 + 6 = 12 m."
          },
          {
            "title": "Find the perimeter",
            "text": "Add all the sides. 34 + 28 + 6 + 22 + 16 + 6 + 6 + 6 + 12 = 136 m."
          },
          {
            "title": "Find the cost",
            "text": "2 m cost $23, so 1 m costs $23 ÷ 2 = $11.50. 136 × $11.50 = $1564."
          },
          {
            "title": "Check",
            "text": "The bottom edges 6 + 16 + 6 + 6 = 34 m match the 34 m top. 136 m is 136 ÷ 2 = 68 lots of 2 m. 68 × $23 = $1564, which is correct."
          }
        ],
        "answerCheck": "Therefore, the answer is $1564."
      },
      "zh-Hans": {
        "strategy": "先求每个长方形的长，再把花园所有的边加起来，最后求费用。",
        "steps": [
          {
            "title": "求每个长方形的长",
            "text": "上边的长条长34 m。它由2个边长6 m的正方形和1个长方形组成。所以每个长方形长34 − 6 − 6 = 22 m。"
          },
          {
            "title": "求右边的边",
            "text": "右边从长条一直到竖着的长方形底部：22 + 6 = 28 m。竖着的长方形底边是6 m。它的左边是22 m。"
          },
          {
            "title": "求下面的边",
            "text": "竖着的长方形挡住了上面长方形下边的6 m。所以露出22 − 6 = 16 m。上排右边的正方形露出6 m。第3个正方形露出2条6 m的边。左边是2个正方形高：6 + 6 = 12 m。"
          },
          {
            "title": "求周长",
            "text": "把所有的边加起来。34 + 28 + 6 + 22 + 16 + 6 + 6 + 6 + 12 = 136 m。"
          },
          {
            "title": "求费用",
            "text": "2 m要$23，所以1 m要$23 ÷ 2 = $11.50。136 × $11.50 = $1564。"
          },
          {
            "title": "检查",
            "text": "下面的边6 + 16 + 6 + 6 = 34 m，与上边34 m相同。136 m是136 ÷ 2 = 68个2 m。68 × $23 = $1564，正确。"
          }
        ],
        "answerCheck": "所以答案是$1564。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 68,
      "sourceMethod": "The labelled corner-garden outline is summed and paired with the per-metre fence rate.",
      "en": {
        "viewBox": "0 0 560 300",
        "svg": "<g font-family=\"Arial\" font-size=\"13\" fill=\"#17324d\" stroke=\"#244a68\" stroke-width=\"2\"><path d=\"M60 35 H400 V250 H340 V95 H120 V250 H60 Z\" fill=\"#e2f0d7\"/><text x=\"220\" y=\"27\" stroke=\"none\">AB 34 m</text><text x=\"407\" y=\"145\" stroke=\"none\">BC 28 m</text><text x=\"365\" y=\"88\" stroke=\"none\">CD 6 m</text><text x=\"215\" y=\"88\" stroke=\"none\">DE 22 m</text><text x=\"126\" y=\"110\" stroke=\"none\">EF 16 m</text><text x=\"102\" y=\"175\" stroke=\"none\">FG 6 m</text><text x=\"77\" y=\"245\" stroke=\"none\">GH 6 m</text><text x=\"170\" y=\"245\" stroke=\"none\">HI 6 m</text><text x=\"30\" y=\"145\" stroke=\"none\">IA 12 m</text><text x=\"60\" y=\"274\" stroke=\"none\">34 − 6 − 6 = 22 m</text><text x=\"300\" y=\"274\" stroke=\"none\">perimeter = 136 m</text><text x=\"60\" y=\"295\" stroke=\"none\">2 m → $23     1 m → $11.50</text><text x=\"300\" y=\"295\" stroke=\"none\">cost = 136 × $11.50 = $____</text></g>",
        "alt": "A labelled corner garden outline shows every perimeter edge, the 136 metre perimeter, and fencing unit rate."
      },
      "zh-Hans": {
        "viewBox": "0 0 560 300",
        "svg": "<g font-family=\"Arial\" font-size=\"13\" fill=\"#17324d\" stroke=\"#244a68\" stroke-width=\"2\"><path d=\"M60 35 H400 V250 H340 V95 H120 V250 H60 Z\" fill=\"#e2f0d7\"/><text x=\"220\" y=\"27\" stroke=\"none\">AB 34 m</text><text x=\"407\" y=\"145\" stroke=\"none\">BC 28 m</text><text x=\"365\" y=\"88\" stroke=\"none\">CD 6 m</text><text x=\"215\" y=\"88\" stroke=\"none\">DE 22 m</text><text x=\"126\" y=\"110\" stroke=\"none\">EF 16 m</text><text x=\"102\" y=\"175\" stroke=\"none\">FG 6 m</text><text x=\"77\" y=\"245\" stroke=\"none\">GH 6 m</text><text x=\"170\" y=\"245\" stroke=\"none\">HI 6 m</text><text x=\"30\" y=\"145\" stroke=\"none\">IA 12 m</text><text x=\"60\" y=\"274\" stroke=\"none\">34 − 6 − 6 = 22 m</text><text x=\"300\" y=\"274\" stroke=\"none\">周界 = 136 m</text><text x=\"60\" y=\"295\" stroke=\"none\">2 m → $23     1 m → $11.50</text><text x=\"300\" y=\"295\" stroke=\"none\">费用 = 136 × $11.50 = $____</text></g>",
        "alt": "带标注的拐角花园轮廓显示每条周界边、136米周长和围栏单价。"
      }
    }
  },
  {
    "id": 79,
    "topic": "2-part Word Problems",
    "question": "Mr Richard is 5 times as old as his son now. In 8 years’ time, their total ages will be 58 years. (a) What is his son’s present age? (b) How old will Mr Richard be in 8 years’ time?",
    "answer": "(a) 7 years old; (b) 43 years old",
    "model": "unit-bar",
    "hint": "Remove the 8 future years for each person from 58. Split the present total into 5 equal units for Mr Richard and 1 unit for his son.",
    "questionZh": "理查德先生现在的年龄是儿子的5倍。8年后，他们的年龄总和将是58岁。 (a) 儿子现在几岁？ (b) 8年后理查德先生几岁？",
    "hintZh": "从58中减去2人各自未来的8年。把现在年龄总和按理查德先生5等份、儿子1等份分配。",
    "solution": {
      "en": {
        "strategy": "Find their total age now, then the son's age, then Mr Richard's future age.",
        "steps": [
          {
            "title": "Draw a model",
            "text": "Draw Mr Richard as 5 units and his son as 1 unit. Add 8 years to each bar. Together they make 58."
          },
          {
            "title": "Find their total age now",
            "text": "In 8 years, each of them is 8 years older. So take away 8 for each person. 58 − 8 − 8 = 42."
          },
          {
            "title": "Find the son's age now",
            "text": "Now they have 5 + 1 = 6 units. 6 units → 42. 1 unit → 42 ÷ 6 = 7. The son is 7 years old."
          },
          {
            "title": "Find Mr Richard's age in 8 years",
            "text": "Mr Richard is 5 units now. 5 × 7 = 35. In 8 years he will be 35 + 8 = 43."
          },
          {
            "title": "Check",
            "text": "35 = 5 × 7, so he is 5 times as old as his son. In 8 years the son will be 7 + 8 = 15. 43 + 15 = 58, which is correct."
          }
        ],
        "answerCheck": "Therefore, the answer is (a) 7 years old; (b) 43 years old."
      },
      "zh-Hans": {
        "strategy": "先求他们现在的年龄总和，再求儿子的年龄，最后求理查德先生8年后的年龄。",
        "steps": [
          {
            "title": "画线段图",
            "text": "把理查德先生画成5份，儿子画成1份。每条线段再加上8年。合起来是58。"
          },
          {
            "title": "求现在的年龄总和",
            "text": "8年后，每人都大8岁。所以每人减去8。58 − 8 − 8 = 42。"
          },
          {
            "title": "求儿子现在的年龄",
            "text": "现在他们一共是5 + 1 = 6份。6份 → 42。1份 → 42 ÷ 6 = 7。儿子7岁。"
          },
          {
            "title": "求理查德先生8年后的年龄",
            "text": "理查德先生现在是5份。5 × 7 = 35。8年后他是35 + 8 = 43岁。"
          },
          {
            "title": "检查",
            "text": "35 = 5 × 7，所以他的年龄是儿子的5倍。8年后儿子是7 + 8 = 15岁。43 + 15 = 58，正确。"
          }
        ],
        "answerCheck": "所以答案是(a) 7岁；(b) 43岁。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 69,
      "sourceMethod": "Age bars append equal 8-year extensions, convert the future total to a present total, then split 5:1.",
      "en": {
        "viewBox": "0 0 560 300",
        "svg": "<g font-family=\"Arial\" font-size=\"14\" fill=\"#17324d\" stroke=\"#244a68\" stroke-width=\"2\"><text x=\"15\" y=\"66\" stroke=\"none\">Mr Richard (now)</text><rect x=\"150\" y=\"45\" width=\"45\" height=\"32\" fill=\"#b9d8f0\" stroke=\"#244a68\" transform=\"translate(0,0)\"/><rect x=\"150\" y=\"45\" width=\"45\" height=\"32\" fill=\"#b9d8f0\" stroke=\"#244a68\" transform=\"translate(45,0)\"/><rect x=\"150\" y=\"45\" width=\"45\" height=\"32\" fill=\"#b9d8f0\" stroke=\"#244a68\" transform=\"translate(90,0)\"/><rect x=\"150\" y=\"45\" width=\"45\" height=\"32\" fill=\"#b9d8f0\" stroke=\"#244a68\" transform=\"translate(135,0)\"/><rect x=\"150\" y=\"45\" width=\"45\" height=\"32\" fill=\"#b9d8f0\" stroke=\"#244a68\" transform=\"translate(180,0)\"/><rect x=\"375\" y=\"45\" width=\"50\" height=\"32\" fill=\"#fff\" stroke-dasharray=\"5 4\"/><text x=\"385\" y=\"66\" stroke=\"none\">+8</text><text x=\"15\" y=\"130\" stroke=\"none\">son (now)</text><rect x=\"150\" y=\"109\" width=\"45\" height=\"32\" fill=\"#b9d8f0\"/><rect x=\"195\" y=\"109\" width=\"50\" height=\"32\" fill=\"#fff\" stroke-dasharray=\"5 4\"/><text x=\"205\" y=\"130\" stroke=\"none\">+8</text><path d=\"M150 157 v10 h275 v-10\" fill=\"none\"/><text x=\"180\" y=\"190\" stroke=\"none\">future total = 58</text><text x=\"150\" y=\"224\" stroke=\"none\">present total: 58 − 8 − 8 = 42</text><text x=\"150\" y=\"260\" stroke=\"none\">6 units = 42; 1 unit = 42 ÷ 6 = ____</text><text x=\"150\" y=\"288\" stroke=\"none\">Mr Richard: 5 units + 8; son: 1 unit</text></g>",
        "alt": "Five-to-one present-age bars with dashed eight-year extensions turn the future total into six present units."
      },
      "zh-Hans": {
        "viewBox": "0 0 560 300",
        "svg": "<g font-family=\"Arial\" font-size=\"14\" fill=\"#17324d\" stroke=\"#244a68\" stroke-width=\"2\"><text x=\"15\" y=\"66\" stroke=\"none\">理查德先生（现在）</text><rect x=\"150\" y=\"45\" width=\"45\" height=\"32\" fill=\"#b9d8f0\" stroke=\"#244a68\" transform=\"translate(0,0)\"/><rect x=\"150\" y=\"45\" width=\"45\" height=\"32\" fill=\"#b9d8f0\" stroke=\"#244a68\" transform=\"translate(45,0)\"/><rect x=\"150\" y=\"45\" width=\"45\" height=\"32\" fill=\"#b9d8f0\" stroke=\"#244a68\" transform=\"translate(90,0)\"/><rect x=\"150\" y=\"45\" width=\"45\" height=\"32\" fill=\"#b9d8f0\" stroke=\"#244a68\" transform=\"translate(135,0)\"/><rect x=\"150\" y=\"45\" width=\"45\" height=\"32\" fill=\"#b9d8f0\" stroke=\"#244a68\" transform=\"translate(180,0)\"/><rect x=\"375\" y=\"45\" width=\"50\" height=\"32\" fill=\"#fff\" stroke-dasharray=\"5 4\"/><text x=\"385\" y=\"66\" stroke=\"none\">+8</text><text x=\"15\" y=\"130\" stroke=\"none\">儿子（现在）</text><rect x=\"150\" y=\"109\" width=\"45\" height=\"32\" fill=\"#b9d8f0\"/><rect x=\"195\" y=\"109\" width=\"50\" height=\"32\" fill=\"#fff\" stroke-dasharray=\"5 4\"/><text x=\"205\" y=\"130\" stroke=\"none\">+8</text><path d=\"M150 157 v10 h275 v-10\" fill=\"none\"/><text x=\"180\" y=\"190\" stroke=\"none\">两人8年后总和 = 58</text><text x=\"150\" y=\"224\" stroke=\"none\">现在总和：58 − 8 − 8 = 42</text><text x=\"150\" y=\"260\" stroke=\"none\">6份 = 42； 1份 = 42 ÷ 6 = ____</text><text x=\"150\" y=\"288\" stroke=\"none\">先生：5份 + 8；儿子：1份</text></g>",
        "alt": "五比一的现在年龄条带虚线八年延长段，把未来总和转换成现在的六份。"
      }
    }
  },
  {
    "id": 80,
    "topic": "2-part Word Problems",
    "question": "Jane and Mark had $240 altogether. When Jane gave Mark 1/2 of her money, Mark had 4 times as much money as Jane. (a) How much did Jane have at 1st? (b) How much did Mark have at 1st?",
    "answer": "(a) $96; (b) $144",
    "model": "money-units",
    "hint": "After Jane gives away 1/2 her money, represent Jane's remaining money as 1 unit and Mark's final money as 4 units.",
    "questionZh": "简和马克共有$240。简给马克自己钱的1/2后，马克的钱是简的4倍。 (a) 简开始时有多少钱？ (b) 马克开始时有多少钱？",
    "hintZh": "简给出自己钱的1/2后，把简剩下的钱表示为1份，马克最后的钱表示为4份。",
    "solution": {
      "en": {
        "strategy": "Find 1 unit after Jane gives money, then work back to the start.",
        "steps": [
          {
            "title": "Draw a model",
            "text": "After giving, Jane has 1 unit. Mark has 4 times as much, so he has 4 units. The total is still $240."
          },
          {
            "title": "Find 1 unit",
            "text": "1 + 4 = 5 units. 5 units → $240. 1 unit → $240 ÷ 5 = $48."
          },
          {
            "title": "Find Jane's money at the start",
            "text": "Jane gave away 1/2 and kept 1/2. Her 1/2 left is 1 unit, so she had 2 units. 2 × $48 = $96."
          },
          {
            "title": "Find Mark's money at the start",
            "text": "The total did not change. Jane had 2 units, so Mark had 5 − 2 = 3 units. 3 × $48 = $144."
          },
          {
            "title": "Check",
            "text": "$96 + $144 = $240. Jane gives $48 and keeps $48. Mark then has $144 + $48 = $192. $192 = 4 × $48, which is correct."
          }
        ],
        "answerCheck": "Therefore, the answer is (a) $96; (b) $144."
      },
      "zh-Hans": {
        "strategy": "用简给钱以后的线段图求出1份，再倒推开始时的钱。",
        "steps": [
          {
            "title": "画线段图",
            "text": "给钱以后，简有1份。马克的钱是简的4倍，所以有4份。总数还是$240。"
          },
          {
            "title": "求1份",
            "text": "1 + 4 = 5份。5份 → $240。1份 → $240 ÷ 5 = $48。"
          },
          {
            "title": "求简开始时的钱",
            "text": "简给出1/2，留下1/2。留下的1/2是1份，所以她原来有2份。2 × $48 = $96。"
          },
          {
            "title": "求马克开始时的钱",
            "text": "总数没有变。简原来是2份，所以马克原来是5 − 2 = 3份。3 × $48 = $144。"
          },
          {
            "title": "检查",
            "text": "$96 + $144 = $240。简给出$48，留下$48。马克变成$144 + $48 = $192。$192 = 4 × $48，正确。"
          }
        ],
        "answerCheck": "所以答案是(a) $96；(b) $144。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 69,
      "sourceMethod": "Money-transfer bars preserve the $240 total and show the final 1:4 split before recovering original shares.",
      "en": {
        "viewBox": "0 0 560 300",
        "svg": "<g font-family=\"Arial\" font-size=\"14\" fill=\"#17324d\" stroke=\"#244a68\" stroke-width=\"2\"><text x=\"25\" y=\"62\" stroke=\"none\">Jane (original 2 units)</text><rect x=\"160\" y=\"40\" width=\"65\" height=\"32\" fill=\"#d9edf7\"/><rect x=\"225\" y=\"40\" width=\"65\" height=\"32\" fill=\"#fde5a7\"/><text x=\"25\" y=\"145\" stroke=\"none\">Mark (original 3 units)</text><rect x=\"160\" y=\"123\" width=\"65\" height=\"32\" fill=\"#d9edf7\"/><rect x=\"225\" y=\"123\" width=\"65\" height=\"32\" fill=\"#d9edf7\"/><rect x=\"290\" y=\"123\" width=\"65\" height=\"32\" fill=\"#d9edf7\"/><path d=\"M257 78 v35\" fill=\"none\"/><polyline points=\"251,103 257,114 263,103\" fill=\"none\"/><text x=\"274\" y=\"105\" stroke=\"none\">transfer 1 unit</text><text x=\"100\" y=\"205\" stroke=\"none\">after transfer: Jane 1 + Mark 4 = 5 units = $240</text><text x=\"150\" y=\"245\" stroke=\"none\">1 unit = $240 ÷ 5 = $48</text><text x=\"150\" y=\"278\" stroke=\"none\">original: Jane 2 × 48 = $____; Mark 3 × 48 = $____</text></g>",
        "alt": "Jane transfers one of two equal money units to Mark, forming final one-unit and four-unit bars."
      },
      "zh-Hans": {
        "viewBox": "0 0 560 300",
        "svg": "<g font-family=\"Arial\" font-size=\"14\" fill=\"#17324d\" stroke=\"#244a68\" stroke-width=\"2\"><text x=\"25\" y=\"62\" stroke=\"none\">简（原来2份）</text><rect x=\"160\" y=\"40\" width=\"65\" height=\"32\" fill=\"#d9edf7\"/><rect x=\"225\" y=\"40\" width=\"65\" height=\"32\" fill=\"#fde5a7\"/><text x=\"25\" y=\"145\" stroke=\"none\">马克（原来3份）</text><rect x=\"160\" y=\"123\" width=\"65\" height=\"32\" fill=\"#d9edf7\"/><rect x=\"225\" y=\"123\" width=\"65\" height=\"32\" fill=\"#d9edf7\"/><rect x=\"290\" y=\"123\" width=\"65\" height=\"32\" fill=\"#d9edf7\"/><path d=\"M257 78 v35\" fill=\"none\"/><polyline points=\"251,103 257,114 263,103\" fill=\"none\"/><text x=\"274\" y=\"105\" stroke=\"none\">转1份</text><text x=\"100\" y=\"205\" stroke=\"none\">转后：简1份 + 马克4份 = 5份 = $240</text><text x=\"150\" y=\"245\" stroke=\"none\">1份 = $240 ÷ 5 = $48</text><text x=\"150\" y=\"278\" stroke=\"none\">原来：简 2 × 48 = $____；马克 3 × 48 = $____</text></g>",
        "alt": "简把两份钱中的一份转给马克，形成转后一份和四份的金额条。"
      }
    }
  },
  {
    "id": 81,
    "topic": "2-part Word Problems",
    "question": "Mrs Fleming spent 1/3 of her money on a handbag and 3/4 of the remainder on jewellery. She then saved the rest. If she spent $450 on a bracelet and $90 on a pair of earrings, (a) how much money did she save? (b) how much money did she have at 1st?",
    "answer": "(a) $180; (b) $1080",
    "model": "fraction-of-remainder",
    "hint": "Add the jewellery costs. This is 3/4 of the money remaining after the handbag, so the saved amount is the other 1/4.",
    "questionZh": "弗莱明太太把自己钱的1/3花在手提包上，又把剩余钱的3/4花在珠宝上，其余存起来。若她买一只手镯花$450，买一对耳环花$90，(a) 她存了多少钱？ (b) 她开始时有多少钱？",
    "hintZh": "把珠宝费用相加。这是买手提包后剩余钱的3/4，所以存款是另外的1/4。",
    "solution": {
      "en": {
        "strategy": "Draw 6 units, find 1 unit from the jewellery, then find her money.",
        "steps": [
          {
            "title": "Draw a model",
            "text": "The handbag is 1/3 = 2/6, so draw 6 units. The handbag is 2 units, so 4 units are left."
          },
          {
            "title": "Split the rest",
            "text": "Jewellery is 3/4 of the 4 units, so it is 3 units. Her savings are the last 1 unit."
          },
          {
            "title": "Find 1 unit",
            "text": "The jewellery cost $450 + $90 = $540. 3 units → $540. 1 unit → $540 ÷ 3 = $180."
          },
          {
            "title": "Find her savings",
            "text": "Her savings are 1 unit, so she saved $180."
          },
          {
            "title": "Find her money at the start",
            "text": "She had 6 units in all. 6 × $180 = $1080."
          },
          {
            "title": "Check",
            "text": "1/3 of $1080 is $360 for the handbag. $1080 − $360 = $720 is left. 3/4 of $720 is $540, the jewellery. $720 − $540 = $180 saved."
          }
        ],
        "answerCheck": "Therefore, the answer is (a) $180; (b) $1080."
      },
      "zh-Hans": {
        "strategy": "把她的钱画成6份，用珠宝的钱求出1份，再求存款和原有的钱。",
        "steps": [
          {
            "title": "画线段图",
            "text": "手提包是1/3 = 2/6，所以画6份。手提包是2份，剩下4份。"
          },
          {
            "title": "分剩下的钱",
            "text": "珠宝是4份的3/4，所以是3份。存款是最后的1份。"
          },
          {
            "title": "求1份",
            "text": "珠宝花了$450 + $90 = $540。3份 → $540。1份 → $540 ÷ 3 = $180。"
          },
          {
            "title": "求存款",
            "text": "存款是1份，所以她存了$180。"
          },
          {
            "title": "求开始时的钱",
            "text": "她一共有6份。6 × $180 = $1080。"
          },
          {
            "title": "检查",
            "text": "$1080的1/3是$360，买手提包。$1080 − $360 = $720剩下。$720的3/4是$540，就是珠宝。$720 − $540 = $180存起来。"
          }
        ],
        "answerCheck": "所以答案是(a) $180；(b) $1080。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 69,
      "sourceMethod": "A six-unit spending bar maps handbag, jewellery, and savings; jewellery values the common unit.",
      "en": {
        "viewBox": "0 0 560 300",
        "svg": "<g font-family=\"Arial\" font-size=\"14\" fill=\"#17324d\" stroke=\"#244a68\" stroke-width=\"2\"><rect x=\"80\" y=\"70\" width=\"60\" height=\"38\" fill=\"#d9edf7\" stroke=\"#244a68\"/><rect x=\"140\" y=\"70\" width=\"60\" height=\"38\" fill=\"#d9edf7\" stroke=\"#244a68\"/><rect x=\"200\" y=\"70\" width=\"60\" height=\"38\" fill=\"#f7e8bd\" stroke=\"#244a68\"/><rect x=\"260\" y=\"70\" width=\"60\" height=\"38\" fill=\"#f7e8bd\" stroke=\"#244a68\"/><rect x=\"320\" y=\"70\" width=\"60\" height=\"38\" fill=\"#f7e8bd\" stroke=\"#244a68\"/><rect x=\"380\" y=\"70\" width=\"60\" height=\"38\" fill=\"#d9edc8\" stroke=\"#244a68\"/><text x=\"105\" y=\"93\" stroke=\"none\">handbag</text><text x=\"250\" y=\"93\" stroke=\"none\">jewellery</text><text x=\"385\" y=\"93\" stroke=\"none\">savings</text><path d=\"M200 60 v-10 h180 v10\" fill=\"none\"/><text x=\"225\" y=\"42\" stroke=\"none\">$450 + $90</text><text x=\"80\" y=\"155\" stroke=\"none\">3 units = $450 + $90 = $540</text><text x=\"80\" y=\"192\" stroke=\"none\">1 unit = $540 ÷ 3 = $____</text><text x=\"80\" y=\"229\" stroke=\"none\">savings: 1 unit = $____</text><text x=\"80\" y=\"270\" stroke=\"none\">original money: 6 units × $____ = $____</text></g>",
        "alt": "A six-cell spending bar labels two handbag units, three jewellery units, and one savings unit."
      },
      "zh-Hans": {
        "viewBox": "0 0 560 300",
        "svg": "<g font-family=\"Arial\" font-size=\"14\" fill=\"#17324d\" stroke=\"#244a68\" stroke-width=\"2\"><rect x=\"80\" y=\"70\" width=\"60\" height=\"38\" fill=\"#d9edf7\" stroke=\"#244a68\"/><rect x=\"140\" y=\"70\" width=\"60\" height=\"38\" fill=\"#d9edf7\" stroke=\"#244a68\"/><rect x=\"200\" y=\"70\" width=\"60\" height=\"38\" fill=\"#f7e8bd\" stroke=\"#244a68\"/><rect x=\"260\" y=\"70\" width=\"60\" height=\"38\" fill=\"#f7e8bd\" stroke=\"#244a68\"/><rect x=\"320\" y=\"70\" width=\"60\" height=\"38\" fill=\"#f7e8bd\" stroke=\"#244a68\"/><rect x=\"380\" y=\"70\" width=\"60\" height=\"38\" fill=\"#d9edc8\" stroke=\"#244a68\"/><text x=\"105\" y=\"93\" stroke=\"none\">手提包</text><text x=\"250\" y=\"93\" stroke=\"none\">珠宝</text><text x=\"385\" y=\"93\" stroke=\"none\">储蓄</text><path d=\"M200 60 v-10 h180 v10\" fill=\"none\"/><text x=\"225\" y=\"42\" stroke=\"none\">$450 + $90</text><text x=\"80\" y=\"155\" stroke=\"none\">3份 = $450 + $90 = $540</text><text x=\"80\" y=\"192\" stroke=\"none\">1份 = $540 ÷ 3 = $____</text><text x=\"80\" y=\"229\" stroke=\"none\">储蓄 / 储蓄：1份 = $____</text><text x=\"80\" y=\"270\" stroke=\"none\">原来钱数：6份 × $____ = $____</text></g>",
        "alt": "六格花费条标出两份手提包、三份珠宝和一份储蓄。"
      }
    }
  },
  {
    "id": 82,
    "topic": "2-part Word Problems",
    "question": "Sean had some money. He used 2/3 of it to buy a watch and spent 3/4 of the remainder on a wallet. If the watch cost $65 more than the wallet, (a) how much money had Sean left? (b) how much money did Sean have at 1st?",
    "answer": "(a) $13; (b) $156",
    "model": "fraction-of-remainder",
    "hint": "Let the total be 12 equal units. The watch and wallet differ by 5 units, which is $65.",
    "questionZh": "肖恩有一些钱。他用其中的2/3买手表，又把剩余钱的3/4花在钱包上。若手表比钱包贵$65，(a) 肖恩还剩多少钱？ (b) 肖恩开始时有多少钱？",
    "hintZh": "把总数设为12等份。手表和钱包相差5份，即$65。",
    "solution": {
      "en": {
        "strategy": "Draw 12 units, use the $65 difference to find 1 unit, then find the money.",
        "steps": [
          {
            "title": "Draw a model",
            "text": "The watch is 2/3 = 8/12, so draw 12 units. The watch is 8 units, so 4 units are left."
          },
          {
            "title": "Find the wallet",
            "text": "The wallet is 3/4 of the 4 units, so it is 3 units. Sean has 1 unit left."
          },
          {
            "title": "Find 1 unit",
            "text": "The watch is 8 − 3 = 5 units more than the wallet. 5 units → $65. 1 unit → $65 ÷ 5 = $13."
          },
          {
            "title": "Find the money left",
            "text": "Sean has 1 unit left, so he has $13."
          },
          {
            "title": "Find his money at the start",
            "text": "He had 12 units. 12 × $13 = $156."
          },
          {
            "title": "Check",
            "text": "Watch = 8 × $13 = $104. Wallet = 3 × $13 = $39. $104 − $39 = $65, which is correct."
          }
        ],
        "answerCheck": "Therefore, the answer is (a) $13; (b) $156."
      },
      "zh-Hans": {
        "strategy": "把钱画成12份，用相差的$65求出1份，再求钱数。",
        "steps": [
          {
            "title": "画线段图",
            "text": "手表是2/3 = 8/12，所以画12份。手表是8份，剩下4份。"
          },
          {
            "title": "求钱包",
            "text": "钱包是4份的3/4，所以是3份。肖恩还剩1份。"
          },
          {
            "title": "求1份",
            "text": "手表比钱包多8 − 3 = 5份。5份 → $65。1份 → $65 ÷ 5 = $13。"
          },
          {
            "title": "求剩下的钱",
            "text": "肖恩剩下1份，所以他还剩$13。"
          },
          {
            "title": "求开始时的钱",
            "text": "他原来有12份。12 × $13 = $156。"
          },
          {
            "title": "检查",
            "text": "手表 = 8 × $13 = $104。钱包 = 3 × $13 = $39。$104 − $39 = $65，正确。"
          }
        ],
        "answerCheck": "所以答案是(a) $13；(b) $156。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 69,
      "sourceMethod": "A 12-unit expenditure bar makes watch, wallet, and remainder integral, with their five-unit difference known.",
      "en": {
        "viewBox": "0 0 560 300",
        "svg": "<g font-family=\"Arial\" font-size=\"14\" fill=\"#17324d\" stroke=\"#244a68\" stroke-width=\"2\"><rect x=\"40\" y=\"70\" width=\"38\" height=\"36\" fill=\"#b9d8f0\" stroke=\"#244a68\"/><rect x=\"78\" y=\"70\" width=\"38\" height=\"36\" fill=\"#b9d8f0\" stroke=\"#244a68\"/><rect x=\"116\" y=\"70\" width=\"38\" height=\"36\" fill=\"#b9d8f0\" stroke=\"#244a68\"/><rect x=\"154\" y=\"70\" width=\"38\" height=\"36\" fill=\"#b9d8f0\" stroke=\"#244a68\"/><rect x=\"192\" y=\"70\" width=\"38\" height=\"36\" fill=\"#b9d8f0\" stroke=\"#244a68\"/><rect x=\"230\" y=\"70\" width=\"38\" height=\"36\" fill=\"#b9d8f0\" stroke=\"#244a68\"/><rect x=\"268\" y=\"70\" width=\"38\" height=\"36\" fill=\"#b9d8f0\" stroke=\"#244a68\"/><rect x=\"306\" y=\"70\" width=\"38\" height=\"36\" fill=\"#b9d8f0\" stroke=\"#244a68\"/><rect x=\"344\" y=\"70\" width=\"38\" height=\"36\" fill=\"#f7e8bd\" stroke=\"#244a68\"/><rect x=\"382\" y=\"70\" width=\"38\" height=\"36\" fill=\"#f7e8bd\" stroke=\"#244a68\"/><rect x=\"420\" y=\"70\" width=\"38\" height=\"36\" fill=\"#f7e8bd\" stroke=\"#244a68\"/><rect x=\"458\" y=\"70\" width=\"38\" height=\"36\" fill=\"#d9edc8\" stroke=\"#244a68\"/><path d=\"M40 60 v-10 h304 v10\" fill=\"none\"/><text x=\"125\" y=\"42\" stroke=\"none\">watch: 8 units</text><path d=\"M344 60 v-10 h114 v10\" fill=\"none\"/><text x=\"348\" y=\"42\" stroke=\"none\">wallet: 3 units</text><text x=\"430\" y=\"126\" stroke=\"none\">left: 1 unit</text><path d=\"M154 130 v12 h190 v-12\" fill=\"none\"/><text x=\"198\" y=\"164\" stroke=\"none\">8 units − 3 units = 5 units = $65</text><text x=\"80\" y=\"212\" stroke=\"none\">1 unit = $65 ÷ 5 = $____</text><text x=\"80\" y=\"255\" stroke=\"none\">at first: 12 units × $____ = $____</text></g>",
        "alt": "A twelve-cell money bar marks eight watch units, three wallet units, and one remaining unit."
      },
      "zh-Hans": {
        "viewBox": "0 0 560 300",
        "svg": "<g font-family=\"Arial\" font-size=\"14\" fill=\"#17324d\" stroke=\"#244a68\" stroke-width=\"2\"><rect x=\"40\" y=\"70\" width=\"38\" height=\"36\" fill=\"#b9d8f0\" stroke=\"#244a68\"/><rect x=\"78\" y=\"70\" width=\"38\" height=\"36\" fill=\"#b9d8f0\" stroke=\"#244a68\"/><rect x=\"116\" y=\"70\" width=\"38\" height=\"36\" fill=\"#b9d8f0\" stroke=\"#244a68\"/><rect x=\"154\" y=\"70\" width=\"38\" height=\"36\" fill=\"#b9d8f0\" stroke=\"#244a68\"/><rect x=\"192\" y=\"70\" width=\"38\" height=\"36\" fill=\"#b9d8f0\" stroke=\"#244a68\"/><rect x=\"230\" y=\"70\" width=\"38\" height=\"36\" fill=\"#b9d8f0\" stroke=\"#244a68\"/><rect x=\"268\" y=\"70\" width=\"38\" height=\"36\" fill=\"#b9d8f0\" stroke=\"#244a68\"/><rect x=\"306\" y=\"70\" width=\"38\" height=\"36\" fill=\"#b9d8f0\" stroke=\"#244a68\"/><rect x=\"344\" y=\"70\" width=\"38\" height=\"36\" fill=\"#f7e8bd\" stroke=\"#244a68\"/><rect x=\"382\" y=\"70\" width=\"38\" height=\"36\" fill=\"#f7e8bd\" stroke=\"#244a68\"/><rect x=\"420\" y=\"70\" width=\"38\" height=\"36\" fill=\"#f7e8bd\" stroke=\"#244a68\"/><rect x=\"458\" y=\"70\" width=\"38\" height=\"36\" fill=\"#d9edc8\" stroke=\"#244a68\"/><path d=\"M40 60 v-10 h304 v10\" fill=\"none\"/><text x=\"125\" y=\"42\" stroke=\"none\">手表：8份</text><path d=\"M344 60 v-10 h114 v10\" fill=\"none\"/><text x=\"348\" y=\"42\" stroke=\"none\">钱包：3份</text><text x=\"430\" y=\"126\" stroke=\"none\">剩余：1份</text><path d=\"M154 130 v12 h190 v-12\" fill=\"none\"/><text x=\"198\" y=\"164\" stroke=\"none\">8份 − 3份 = 5份 = $65</text><text x=\"80\" y=\"212\" stroke=\"none\">1份 = $65 ÷ 5 = $____</text><text x=\"80\" y=\"255\" stroke=\"none\">开始时：12份 × $____ = $____</text></g>",
        "alt": "十二格金额条标出八份手表、三份钱包和一份剩余。"
      }
    }
  },
  {
    "id": 83,
    "topic": "2-part Word Problems",
    "question": "1/3 of the books on a shelf are English books. 1/2 of the remainder are Chinese books and the rest are Malay books. 1/4 of the Chinese books are torn. If 54 Chinese books are not torn, (a) how many Malay books are there? (b) how many books are there altogether?",
    "answer": "(a) 72 Malay books; (b) 216 books",
    "model": "fraction-of-remainder",
    "hint": "The 54 untorn Chinese books are 3/4 of all Chinese books. Then work backwards through the shelf fractions.",
    "questionZh": "书架上1/3的书是英文书。剩余书的1/2是中文书，其余是马来文书。中文书中1/4破损。若未破损的中文书有54本，(a) 有多少本马来文书？ (b) 书架上共有多少本书？",
    "hintZh": "未破损的54本中文书占所有中文书的3/4。再根据书架上各部分的分数倒推。",
    "solution": {
      "en": {
        "strategy": "Draw 12 units, use the 54 untorn Chinese books to find 1 unit, then count.",
        "steps": [
          {
            "title": "Draw a model",
            "text": "English books are 1/3 = 4/12, so draw 12 units. English is 4 units, and 8 units are left."
          },
          {
            "title": "Split the rest",
            "text": "Chinese books are 1/2 of the 8 units, so 4 units. Malay books are the other 4 units."
          },
          {
            "title": "Find 1 unit",
            "text": "1/4 of the Chinese books are torn, so 1 unit is torn. The other 3 units are not torn. 3 units → 54. 1 unit → 54 ÷ 3 = 18."
          },
          {
            "title": "Find the Malay books",
            "text": "Malay books are 4 units, the same as the Chinese books. 54 + 18 = 72 Malay books."
          },
          {
            "title": "Find all the books",
            "text": "English, Chinese and Malay are 4 units each. So the total is 3 × 72 = 216 books."
          },
          {
            "title": "Check",
            "text": "1/3 of 216 is 72 English books. 216 − 72 = 144 are left, and 1/2 of 144 is 72 Chinese books. 1/4 of 72 is 18 torn, so 72 − 18 = 54 are not torn."
          }
        ],
        "answerCheck": "Therefore, the answer is (a) 72 Malay books; (b) 216 books."
      },
      "zh-Hans": {
        "strategy": "把书画成12份，用54本未破损的中文书求出1份，再数书。",
        "steps": [
          {
            "title": "画线段图",
            "text": "英文书是1/3 = 4/12，所以画12份。英文书是4份，剩下8份。"
          },
          {
            "title": "分剩下的书",
            "text": "中文书是8份的1/2，所以是4份。马来文书是另外的4份。"
          },
          {
            "title": "求1份",
            "text": "中文书的1/4破损，所以1份破损，3份没破损。3份 → 54。1份 → 54 ÷ 3 = 18。"
          },
          {
            "title": "求马来文书",
            "text": "马来文书是4份，和中文书一样多。54 + 18 = 72本马来文书。"
          },
          {
            "title": "求书的总数",
            "text": "英文书、中文书、马来文书各是4份。所以一共是3 × 72 = 216本。"
          },
          {
            "title": "检查",
            "text": "216的1/3是72本英文书。216 − 72 = 144本剩下，144的1/2是72本中文书。72的1/4是18本破损，所以72 − 18 = 54本没破损。"
          }
        ],
        "answerCheck": "所以答案是(a) 72本马来文书；(b) 216本书。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 70,
      "sourceMethod": "A 12-part shelf bar divides language groups equally and splits Chinese books into torn and untorn parts.",
      "en": {
        "viewBox": "0 0 560 300",
        "svg": "<g font-family=\"Arial\" font-size=\"13\" fill=\"#17324d\" stroke=\"#244a68\" stroke-width=\"2\"><rect x=\"40\" y=\"70\" width=\"38\" height=\"38\" fill=\"#d9edf7\" stroke=\"#244a68\"/><rect x=\"78\" y=\"70\" width=\"38\" height=\"38\" fill=\"#d9edf7\" stroke=\"#244a68\"/><rect x=\"116\" y=\"70\" width=\"38\" height=\"38\" fill=\"#d9edf7\" stroke=\"#244a68\"/><rect x=\"154\" y=\"70\" width=\"38\" height=\"38\" fill=\"#d9edf7\" stroke=\"#244a68\"/><rect x=\"192\" y=\"70\" width=\"38\" height=\"38\" fill=\"#f7e8bd\" stroke=\"#244a68\"/><rect x=\"230\" y=\"70\" width=\"38\" height=\"38\" fill=\"#f7e8bd\" stroke=\"#244a68\"/><rect x=\"268\" y=\"70\" width=\"38\" height=\"38\" fill=\"#f7e8bd\" stroke=\"#244a68\"/><rect x=\"306\" y=\"70\" width=\"38\" height=\"38\" fill=\"#f7e8bd\" stroke=\"#244a68\"/><rect x=\"344\" y=\"70\" width=\"38\" height=\"38\" fill=\"#d9edc8\" stroke=\"#244a68\"/><rect x=\"382\" y=\"70\" width=\"38\" height=\"38\" fill=\"#d9edc8\" stroke=\"#244a68\"/><rect x=\"420\" y=\"70\" width=\"38\" height=\"38\" fill=\"#d9edc8\" stroke=\"#244a68\"/><rect x=\"458\" y=\"70\" width=\"38\" height=\"38\" fill=\"#d9edc8\" stroke=\"#244a68\"/><text x=\"85\" y=\"95\" stroke=\"none\">English</text><text x=\"235\" y=\"95\" stroke=\"none\">Chinese</text><text x=\"385\" y=\"95\" stroke=\"none\">Malay</text><text x=\"198\" y=\"132\" stroke=\"none\">torn</text><path d=\"M230 125 v12 h114 v-12\" fill=\"none\"/><text x=\"255\" y=\"156\" stroke=\"none\">untorn：54</text><text x=\"70\" y=\"205\" stroke=\"none\">3 units = 54 → 1 unit = 18</text><text x=\"70\" y=\"245\" stroke=\"none\">Malay: 4 units × 18 = ____ books</text><text x=\"70\" y=\"280\" stroke=\"none\">whole shelf: 12 units × 18 = ____ books</text></g>",
        "alt": "A twelve-cell shelf bar has equal English, Chinese, and Malay groups; Chinese has one torn and three untorn units."
      },
      "zh-Hans": {
        "viewBox": "0 0 560 300",
        "svg": "<g font-family=\"Arial\" font-size=\"13\" fill=\"#17324d\" stroke=\"#244a68\" stroke-width=\"2\"><rect x=\"40\" y=\"70\" width=\"38\" height=\"38\" fill=\"#d9edf7\" stroke=\"#244a68\"/><rect x=\"78\" y=\"70\" width=\"38\" height=\"38\" fill=\"#d9edf7\" stroke=\"#244a68\"/><rect x=\"116\" y=\"70\" width=\"38\" height=\"38\" fill=\"#d9edf7\" stroke=\"#244a68\"/><rect x=\"154\" y=\"70\" width=\"38\" height=\"38\" fill=\"#d9edf7\" stroke=\"#244a68\"/><rect x=\"192\" y=\"70\" width=\"38\" height=\"38\" fill=\"#f7e8bd\" stroke=\"#244a68\"/><rect x=\"230\" y=\"70\" width=\"38\" height=\"38\" fill=\"#f7e8bd\" stroke=\"#244a68\"/><rect x=\"268\" y=\"70\" width=\"38\" height=\"38\" fill=\"#f7e8bd\" stroke=\"#244a68\"/><rect x=\"306\" y=\"70\" width=\"38\" height=\"38\" fill=\"#f7e8bd\" stroke=\"#244a68\"/><rect x=\"344\" y=\"70\" width=\"38\" height=\"38\" fill=\"#d9edc8\" stroke=\"#244a68\"/><rect x=\"382\" y=\"70\" width=\"38\" height=\"38\" fill=\"#d9edc8\" stroke=\"#244a68\"/><rect x=\"420\" y=\"70\" width=\"38\" height=\"38\" fill=\"#d9edc8\" stroke=\"#244a68\"/><rect x=\"458\" y=\"70\" width=\"38\" height=\"38\" fill=\"#d9edc8\" stroke=\"#244a68\"/><text x=\"85\" y=\"95\" stroke=\"none\">英文</text><text x=\"235\" y=\"95\" stroke=\"none\">中文</text><text x=\"385\" y=\"95\" stroke=\"none\">马来文</text><text x=\"198\" y=\"132\" stroke=\"none\">破损</text><path d=\"M230 125 v12 h114 v-12\" fill=\"none\"/><text x=\"255\" y=\"156\" stroke=\"none\">未破损：54</text><text x=\"70\" y=\"205\" stroke=\"none\">3份 = 54 → 1份 = 18</text><text x=\"70\" y=\"245\" stroke=\"none\">马来文：4份 × 18 = ____本</text><text x=\"70\" y=\"280\" stroke=\"none\">全书架：12份 × 18 = ____本</text></g>",
        "alt": "十二格书架条有相等的英文、中文和马来文三组；中文有一份破损和三份未破损。"
      }
    }
  },
  {
    "id": 84,
    "topic": "2-part Word Problems",
    "question": "There were 250 students in a room. 2/5 of the girls and 1/10 of the boys wore spectacles. If the same number of boys and girls did not wear spectacles, (a) how many boys wore spectacles? (b) how many girls wore spectacles?",
    "answer": "(a) 10 boys; (b) 60 girls",
    "model": "unit-bar",
    "hint": "Express the fractions not wearing spectacles: 3/5 of the girls and 9/10 of the boys. Make these equal using common-sized units.",
    "questionZh": "一个房间里有250名学生。女生中2/5和男生中1/10戴眼镜。若不戴眼镜的男生和女生人数相同，(a) 有多少名男生戴眼镜？ (b) 有多少名女生戴眼镜？",
    "hintZh": "把不戴眼镜的分数表示出来：女生的3/5和男生的9/10。用大小相同的单位使两者相等。",
    "solution": {
      "en": {
        "strategy": "Draw units so the students without spectacles match, then find 1 unit.",
        "steps": [
          {
            "title": "Find the parts without spectacles",
            "text": "2/5 of the girls wore spectacles, so 3/5 did not. 1/10 of the boys wore them, so 9/10 did not."
          },
          {
            "title": "Draw the girls",
            "text": "2/5 = 6/15, so draw the girls as 15 units. 6 units wore spectacles and 9 units did not."
          },
          {
            "title": "Draw the boys",
            "text": "Boys without spectacles equal girls without them, so they are also 9 units. That is 9/10 of the boys. So the boys are 10 units, and 1 unit wore spectacles."
          },
          {
            "title": "Find 1 unit",
            "text": "All the students are 15 + 10 = 25 units. 25 units → 250. 1 unit → 250 ÷ 25 = 10."
          },
          {
            "title": "Find the answers",
            "text": "Boys with spectacles are 1 unit, so 10 boys. Girls with spectacles are 6 units. 6 × 10 = 60 girls."
          },
          {
            "title": "Check",
            "text": "Girls = 15 × 10 = 150 and boys = 10 × 10 = 100. 150 + 100 = 250. Without spectacles: 150 − 60 = 90 and 100 − 10 = 90, which match."
          }
        ],
        "answerCheck": "Therefore, the answer is (a) 10 boys; (b) 60 girls."
      },
      "zh-Hans": {
        "strategy": "把女生和男生画成份数，使不戴眼镜的部分相等，再求出1份。",
        "steps": [
          {
            "title": "求不戴眼镜的部分",
            "text": "女生中2/5戴眼镜，所以3/5不戴。男生中1/10戴眼镜，所以9/10不戴。"
          },
          {
            "title": "画女生",
            "text": "2/5 = 6/15，所以把女生画成15份。6份戴眼镜，9份不戴。"
          },
          {
            "title": "画男生",
            "text": "不戴眼镜的男生和女生一样多，所以也是9份。这是男生的9/10。所以男生是10份，其中1份戴眼镜。"
          },
          {
            "title": "求1份",
            "text": "全部学生是15 + 10 = 25份。25份 → 250。1份 → 250 ÷ 25 = 10。"
          },
          {
            "title": "求答案",
            "text": "戴眼镜的男生是1份，所以是10名。戴眼镜的女生是6份。6 × 10 = 60名。"
          },
          {
            "title": "检查",
            "text": "女生 = 15 × 10 = 150，男生 = 10 × 10 = 100。150 + 100 = 250。不戴眼镜的：150 − 60 = 90，100 − 10 = 90，相等。"
          }
        ],
        "answerCheck": "所以答案是(a) 10名男生；(b) 60名女生。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 70,
      "sourceMethod": "Aligned girls and boys bars make their equal no-spectacles portions visible before using the 25-unit total.",
      "en": {
        "viewBox": "0 0 560 300",
        "svg": "<g font-family=\"Arial\" font-size=\"13\" fill=\"#17324d\" stroke=\"#244a68\" stroke-width=\"2\"><text x=\"95\" y=\"28\" stroke=\"none\">white = no spectacles; shaded = wore spectacles</text><text x=\"15\" y=\"75\" stroke=\"none\">girls: 9 no + 6 wearing</text><rect x=\"95\" y=\"55\" width=\"26\" height=\"28\" fill=\"#fff\" stroke=\"#244a68\"/><rect x=\"121\" y=\"55\" width=\"26\" height=\"28\" fill=\"#fff\" stroke=\"#244a68\"/><rect x=\"147\" y=\"55\" width=\"26\" height=\"28\" fill=\"#fff\" stroke=\"#244a68\"/><rect x=\"173\" y=\"55\" width=\"26\" height=\"28\" fill=\"#fff\" stroke=\"#244a68\"/><rect x=\"199\" y=\"55\" width=\"26\" height=\"28\" fill=\"#fff\" stroke=\"#244a68\"/><rect x=\"225\" y=\"55\" width=\"26\" height=\"28\" fill=\"#fff\" stroke=\"#244a68\"/><rect x=\"251\" y=\"55\" width=\"26\" height=\"28\" fill=\"#fff\" stroke=\"#244a68\"/><rect x=\"277\" y=\"55\" width=\"26\" height=\"28\" fill=\"#fff\" stroke=\"#244a68\"/><rect x=\"303\" y=\"55\" width=\"26\" height=\"28\" fill=\"#fff\" stroke=\"#244a68\"/><rect x=\"329\" y=\"55\" width=\"26\" height=\"28\" fill=\"#b9d8f0\" stroke=\"#244a68\"/><rect x=\"355\" y=\"55\" width=\"26\" height=\"28\" fill=\"#b9d8f0\" stroke=\"#244a68\"/><rect x=\"381\" y=\"55\" width=\"26\" height=\"28\" fill=\"#b9d8f0\" stroke=\"#244a68\"/><rect x=\"407\" y=\"55\" width=\"26\" height=\"28\" fill=\"#b9d8f0\" stroke=\"#244a68\"/><rect x=\"433\" y=\"55\" width=\"26\" height=\"28\" fill=\"#b9d8f0\" stroke=\"#244a68\"/><rect x=\"459\" y=\"55\" width=\"26\" height=\"28\" fill=\"#b9d8f0\" stroke=\"#244a68\"/><text x=\"15\" y=\"145\" stroke=\"none\">boys: 9 no + 1 wearing</text><rect x=\"95\" y=\"125\" width=\"26\" height=\"28\" fill=\"#fff\" stroke=\"#244a68\"/><rect x=\"121\" y=\"125\" width=\"26\" height=\"28\" fill=\"#fff\" stroke=\"#244a68\"/><rect x=\"147\" y=\"125\" width=\"26\" height=\"28\" fill=\"#fff\" stroke=\"#244a68\"/><rect x=\"173\" y=\"125\" width=\"26\" height=\"28\" fill=\"#fff\" stroke=\"#244a68\"/><rect x=\"199\" y=\"125\" width=\"26\" height=\"28\" fill=\"#fff\" stroke=\"#244a68\"/><rect x=\"225\" y=\"125\" width=\"26\" height=\"28\" fill=\"#fff\" stroke=\"#244a68\"/><rect x=\"251\" y=\"125\" width=\"26\" height=\"28\" fill=\"#fff\" stroke=\"#244a68\"/><rect x=\"277\" y=\"125\" width=\"26\" height=\"28\" fill=\"#fff\" stroke=\"#244a68\"/><rect x=\"303\" y=\"125\" width=\"26\" height=\"28\" fill=\"#fff\" stroke=\"#244a68\"/><rect x=\"329\" y=\"125\" width=\"26\" height=\"28\" fill=\"#b9d8f0\" stroke=\"#244a68\"/><path d=\"M95 175 v10 h390 v-10\" fill=\"none\"/><text x=\"155\" y=\"210\" stroke=\"none\">25 units = 250; 1 unit = 250 ÷ 25 = ____</text><text x=\"95\" y=\"250\" stroke=\"none\">boys wearing: 1 unit × $____; girls wearing: 6 units × $____</text></g>",
        "alt": "Aligned student bars show equal nine-unit no-spectacles portions, with six shaded girls units and one shaded boys unit."
      },
      "zh-Hans": {
        "viewBox": "0 0 560 300",
        "svg": "<g font-family=\"Arial\" font-size=\"13\" fill=\"#17324d\" stroke=\"#244a68\" stroke-width=\"2\"><text x=\"95\" y=\"28\" stroke=\"none\">白色=未戴眼镜；阴影=戴眼镜</text><text x=\"15\" y=\"75\" stroke=\"none\">女生：9份未戴 + 6份戴</text><rect x=\"95\" y=\"55\" width=\"26\" height=\"28\" fill=\"#fff\" stroke=\"#244a68\"/><rect x=\"121\" y=\"55\" width=\"26\" height=\"28\" fill=\"#fff\" stroke=\"#244a68\"/><rect x=\"147\" y=\"55\" width=\"26\" height=\"28\" fill=\"#fff\" stroke=\"#244a68\"/><rect x=\"173\" y=\"55\" width=\"26\" height=\"28\" fill=\"#fff\" stroke=\"#244a68\"/><rect x=\"199\" y=\"55\" width=\"26\" height=\"28\" fill=\"#fff\" stroke=\"#244a68\"/><rect x=\"225\" y=\"55\" width=\"26\" height=\"28\" fill=\"#fff\" stroke=\"#244a68\"/><rect x=\"251\" y=\"55\" width=\"26\" height=\"28\" fill=\"#fff\" stroke=\"#244a68\"/><rect x=\"277\" y=\"55\" width=\"26\" height=\"28\" fill=\"#fff\" stroke=\"#244a68\"/><rect x=\"303\" y=\"55\" width=\"26\" height=\"28\" fill=\"#fff\" stroke=\"#244a68\"/><rect x=\"329\" y=\"55\" width=\"26\" height=\"28\" fill=\"#b9d8f0\" stroke=\"#244a68\"/><rect x=\"355\" y=\"55\" width=\"26\" height=\"28\" fill=\"#b9d8f0\" stroke=\"#244a68\"/><rect x=\"381\" y=\"55\" width=\"26\" height=\"28\" fill=\"#b9d8f0\" stroke=\"#244a68\"/><rect x=\"407\" y=\"55\" width=\"26\" height=\"28\" fill=\"#b9d8f0\" stroke=\"#244a68\"/><rect x=\"433\" y=\"55\" width=\"26\" height=\"28\" fill=\"#b9d8f0\" stroke=\"#244a68\"/><rect x=\"459\" y=\"55\" width=\"26\" height=\"28\" fill=\"#b9d8f0\" stroke=\"#244a68\"/><text x=\"15\" y=\"145\" stroke=\"none\">男生：9份未戴 + 1份戴</text><rect x=\"95\" y=\"125\" width=\"26\" height=\"28\" fill=\"#fff\" stroke=\"#244a68\"/><rect x=\"121\" y=\"125\" width=\"26\" height=\"28\" fill=\"#fff\" stroke=\"#244a68\"/><rect x=\"147\" y=\"125\" width=\"26\" height=\"28\" fill=\"#fff\" stroke=\"#244a68\"/><rect x=\"173\" y=\"125\" width=\"26\" height=\"28\" fill=\"#fff\" stroke=\"#244a68\"/><rect x=\"199\" y=\"125\" width=\"26\" height=\"28\" fill=\"#fff\" stroke=\"#244a68\"/><rect x=\"225\" y=\"125\" width=\"26\" height=\"28\" fill=\"#fff\" stroke=\"#244a68\"/><rect x=\"251\" y=\"125\" width=\"26\" height=\"28\" fill=\"#fff\" stroke=\"#244a68\"/><rect x=\"277\" y=\"125\" width=\"26\" height=\"28\" fill=\"#fff\" stroke=\"#244a68\"/><rect x=\"303\" y=\"125\" width=\"26\" height=\"28\" fill=\"#fff\" stroke=\"#244a68\"/><rect x=\"329\" y=\"125\" width=\"26\" height=\"28\" fill=\"#b9d8f0\" stroke=\"#244a68\"/><path d=\"M95 175 v10 h390 v-10\" fill=\"none\"/><text x=\"155\" y=\"210\" stroke=\"none\">25份 = 250；1份 = 250 ÷ 25 = ____</text><text x=\"95\" y=\"250\" stroke=\"none\">男生戴：1份 × $____；女生戴：6份 × $____</text></g>",
        "alt": "对齐的学生条显示相等的九份未戴眼镜部分，女生有六份阴影，男生有一份阴影。"
      }
    }
  },
  {
    "id": 85,
    "topic": "2-part Word Problems",
    "question": "At a football match, there were 3 times as many men as women and 2 times as many men as boys. 1/3 of the children were girls. If there were 120 girls, (a) how many boys were there? (b) how many adults were there?",
    "answer": "(a) 240 boys; (b) 640 adults",
    "model": "unit-bar",
    "hint": "Since girls are 1/3 of the children, 1st find the boys. Then use the stated ratio between men and boys.",
    "questionZh": "一场足球比赛中，男性人数是女性的3倍，男性人数是男孩的2倍。儿童中1/3是女孩。若有120名女孩，(a) 有多少名男孩？ (b) 有多少名成人？",
    "hintZh": "女孩占儿童的1/3，所以先求男孩人数。再利用男性和男孩之间给定的比例。",
    "solution": {
      "en": {
        "strategy": "Find the boys from the girls, then use units to find the men and women.",
        "steps": [
          {
            "title": "Find the boys",
            "text": "Girls are 1/3 of the children, so boys are 2/3. So there are 2 times as many boys as girls. 2 × 120 = 240."
          },
          {
            "title": "Draw a model",
            "text": "Men are 3 times the women and 2 times the boys. Draw the men as 6 units. Women are 6 ÷ 3 = 2 units and boys are 6 ÷ 2 = 3 units."
          },
          {
            "title": "Find 1 unit",
            "text": "Boys are 3 units. 3 units → 240. 1 unit → 240 ÷ 3 = 80."
          },
          {
            "title": "Find the adults",
            "text": "Adults are the men and the women: 6 + 2 = 8 units. 8 × 80 = 640."
          },
          {
            "title": "Check",
            "text": "Men = 6 × 80 = 480 and women = 2 × 80 = 160. 480 = 3 × 160 and 480 = 2 × 240. 480 + 160 = 640, which is correct."
          }
        ],
        "answerCheck": "Therefore, the answer is (a) 240 boys; (b) 640 adults."
      },
      "zh-Hans": {
        "strategy": "先用女孩求出男孩，再用份数求男性和女性。",
        "steps": [
          {
            "title": "求男孩",
            "text": "女孩是儿童的1/3，所以男孩是2/3。所以男孩是女孩的2倍。2 × 120 = 240。"
          },
          {
            "title": "画线段图",
            "text": "男性是女性的3倍，也是男孩的2倍。把男性画成6份。女性是6 ÷ 3 = 2份，男孩是6 ÷ 2 = 3份。"
          },
          {
            "title": "求1份",
            "text": "男孩是3份。3份 → 240。1份 → 240 ÷ 3 = 80。"
          },
          {
            "title": "求成人",
            "text": "成人是男性和女性：6 + 2 = 8份。8 × 80 = 640。"
          },
          {
            "title": "检查",
            "text": "男性 = 6 × 80 = 480，女性 = 2 × 80 = 160。480 = 3 × 160，480 = 2 × 240。480 + 160 = 640，正确。"
          }
        ],
        "answerCheck": "所以答案是(a) 240名男孩；(b) 640名成人。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 71,
      "sourceMethod": "Linked child and adult ratio bars connect girls, boys, men, and women through the printed ratios.",
      "en": {
        "viewBox": "0 0 560 300",
        "svg": "<g font-family=\"Arial\" font-size=\"13\" fill=\"#17324d\" stroke=\"#244a68\" stroke-width=\"2\"><text x=\"28\" y=\"63\" stroke=\"none\">children</text><rect x=\"130\" y=\"42\" width=\"70\" height=\"32\" fill=\"#b9d8f0\" stroke=\"#244a68\"/><rect x=\"200\" y=\"42\" width=\"70\" height=\"32\" fill=\"#b9d8f0\" stroke=\"#244a68\"/><rect x=\"270\" y=\"42\" width=\"70\" height=\"32\" fill=\"#f7e8bd\" stroke=\"#244a68\"/><text x=\"145\" y=\"63\" stroke=\"none\">boys</text><text x=\"285\" y=\"63\" stroke=\"none\">girls 120</text><text x=\"28\" y=\"140\" stroke=\"none\">men</text><rect x=\"130\" y=\"120\" width=\"42\" height=\"30\" fill=\"#b9d8f0\" stroke=\"#244a68\"/><rect x=\"172\" y=\"120\" width=\"42\" height=\"30\" fill=\"#b9d8f0\" stroke=\"#244a68\"/><rect x=\"214\" y=\"120\" width=\"42\" height=\"30\" fill=\"#b9d8f0\" stroke=\"#244a68\"/><rect x=\"256\" y=\"120\" width=\"42\" height=\"30\" fill=\"#b9d8f0\" stroke=\"#244a68\"/><rect x=\"298\" y=\"120\" width=\"42\" height=\"30\" fill=\"#b9d8f0\" stroke=\"#244a68\"/><rect x=\"340\" y=\"120\" width=\"42\" height=\"30\" fill=\"#b9d8f0\" stroke=\"#244a68\"/><text x=\"28\" y=\"198\" stroke=\"none\">women</text><rect x=\"130\" y=\"178\" width=\"42\" height=\"30\" fill=\"#d9edc8\" stroke=\"#244a68\"/><rect x=\"172\" y=\"178\" width=\"42\" height=\"30\" fill=\"#d9edc8\" stroke=\"#244a68\"/><text x=\"400\" y=\"136\" stroke=\"none\">men = 2 × boys</text><text x=\"400\" y=\"165\" stroke=\"none\">men = 3 × women</text><text x=\"55\" y=\"242\" stroke=\"none\">3 child parts: boy + boy + girl (120)</text><text x=\"55\" y=\"268\" stroke=\"none\">two boy parts → 3 units; 1 unit = ____ ÷ 3</text><text x=\"55\" y=\"294\" stroke=\"none\">adults: men 6 units + women 2 units = 8 units</text></g>",
        "alt": "Linked bars show children as boys, boys, girls 120, and adults as six men units plus two women units."
      },
      "zh-Hans": {
        "viewBox": "0 0 560 300",
        "svg": "<g font-family=\"Arial\" font-size=\"13\" fill=\"#17324d\" stroke=\"#244a68\" stroke-width=\"2\"><text x=\"28\" y=\"63\" stroke=\"none\">儿童</text><rect x=\"130\" y=\"42\" width=\"70\" height=\"32\" fill=\"#b9d8f0\" stroke=\"#244a68\"/><rect x=\"200\" y=\"42\" width=\"70\" height=\"32\" fill=\"#b9d8f0\" stroke=\"#244a68\"/><rect x=\"270\" y=\"42\" width=\"70\" height=\"32\" fill=\"#f7e8bd\" stroke=\"#244a68\"/><text x=\"145\" y=\"63\" stroke=\"none\">男孩</text><text x=\"285\" y=\"63\" stroke=\"none\">女孩 120</text><text x=\"28\" y=\"140\" stroke=\"none\">男性</text><rect x=\"130\" y=\"120\" width=\"42\" height=\"30\" fill=\"#b9d8f0\" stroke=\"#244a68\"/><rect x=\"172\" y=\"120\" width=\"42\" height=\"30\" fill=\"#b9d8f0\" stroke=\"#244a68\"/><rect x=\"214\" y=\"120\" width=\"42\" height=\"30\" fill=\"#b9d8f0\" stroke=\"#244a68\"/><rect x=\"256\" y=\"120\" width=\"42\" height=\"30\" fill=\"#b9d8f0\" stroke=\"#244a68\"/><rect x=\"298\" y=\"120\" width=\"42\" height=\"30\" fill=\"#b9d8f0\" stroke=\"#244a68\"/><rect x=\"340\" y=\"120\" width=\"42\" height=\"30\" fill=\"#b9d8f0\" stroke=\"#244a68\"/><text x=\"28\" y=\"198\" stroke=\"none\">女性</text><rect x=\"130\" y=\"178\" width=\"42\" height=\"30\" fill=\"#d9edc8\" stroke=\"#244a68\"/><rect x=\"172\" y=\"178\" width=\"42\" height=\"30\" fill=\"#d9edc8\" stroke=\"#244a68\"/><text x=\"400\" y=\"136\" stroke=\"none\">男性 = 2 × 男孩</text><text x=\"400\" y=\"165\" stroke=\"none\">男性 = 3 × 女性</text><text x=\"55\" y=\"242\" stroke=\"none\">3份儿童：男孩 + 男孩 + 女孩(120)</text><text x=\"55\" y=\"268\" stroke=\"none\">男孩两份 → 3份单位；每份 = ____ ÷ 3</text><text x=\"55\" y=\"294\" stroke=\"none\">成人：男性 6份 + 女性 2份 = 8份</text></g>",
        "alt": "关联条形图显示儿童为男孩、男孩、女孩120，成人为六份男性加两份女性。"
      }
    }
  },
  {
    "id": 86,
    "topic": "2-part Word Problems",
    "question": "2/3 of the people at a fair wore hats. 1/6 of those who wore hats were men and the rest were women. There were 124 more women than men who wore hats at the fair. (a) How many people did not wear hats? (b) How many people were there at the fair?",
    "answer": "(a) 93 people; (b) 279 people",
    "model": "unit-bar",
    "hint": "Split the hat wearers into 6 equal units — 1 unit of men and 5 units of women. Their difference is 4 units, which equals 124 people.",
    "questionZh": "集市上2/3的人戴帽子。戴帽子的人中1/6是男性，其余是女性。集市中戴帽子的女性比男性多124人。 (a) 有多少人没戴帽子？ (b) 集市上一共有多少人？",
    "hintZh": "把戴帽子的人分成6等份 —— 男性1份，女性5份。它们的差是4份，等于124人。",
    "solution": {
      "en": {
        "strategy": "Draw 9 units, use the 124 more women to find 1 unit, then count.",
        "steps": [
          {
            "title": "Draw a model",
            "text": "2/3 = 6/9, so draw 9 units. 6 units wore hats and 3 units did not."
          },
          {
            "title": "Split the hat wearers",
            "text": "1/6 of the hat wearers were men, so 1 unit is men. The other 5 units are women."
          },
          {
            "title": "Find 1 unit",
            "text": "Women are 5 − 1 = 4 units more than men. 4 units → 124. 1 unit → 124 ÷ 4 = 31."
          },
          {
            "title": "Find the people without hats",
            "text": "They are 3 units. 3 × 31 = 93 people."
          },
          {
            "title": "Find all the people",
            "text": "The fair had 9 units. 9 × 31 = 279 people."
          },
          {
            "title": "Check",
            "text": "Hat wearers = 6 × 31 = 186, which is 2/3 of 279. Men = 31 and women = 5 × 31 = 155. 155 − 31 = 124, which is correct."
          }
        ],
        "answerCheck": "(a) 93 people; (b) 279 people"
      },
      "zh-Hans": {
        "strategy": "把人画成9份，用女性多出的124人求出1份，再数人数。",
        "steps": [
          {
            "title": "画线段图",
            "text": "2/3 = 6/9，所以画9份。6份戴帽子，3份没戴。"
          },
          {
            "title": "分戴帽子的人",
            "text": "戴帽子的人中1/6是男性，所以男性是1份。另外5份是女性。"
          },
          {
            "title": "求1份",
            "text": "女性比男性多5 − 1 = 4份。4份 → 124。1份 → 124 ÷ 4 = 31。"
          },
          {
            "title": "求没戴帽子的人",
            "text": "他们是3份。3 × 31 = 93人。"
          },
          {
            "title": "求集市上的总人数",
            "text": "集市上一共9份。9 × 31 = 279人。"
          },
          {
            "title": "检查",
            "text": "戴帽子的人 = 6 × 31 = 186，是279的2/3。男性 = 31，女性 = 5 × 31 = 155。155 − 31 = 124，正确。"
          }
        ],
        "answerCheck": "所以(a)有93人没戴帽子；(b)集市上共有279人。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 71,
      "sourceMethod": "Printed method: a single nine-part bar combines hat wearers and non-wearers; the gender gap fixes one part, then the bar answers both parts. Discrepancy: none observed against canonical data.",
      "en": {
        "viewBox": "0 0 720 300",
        "svg": "<g><rect x=\"90\" y=\"90\" width=\"55\" height=\"42\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"117.5\" y=\"115\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">M</text><rect x=\"145\" y=\"90\" width=\"55\" height=\"42\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"172.5\" y=\"115\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">W</text><rect x=\"200\" y=\"90\" width=\"55\" height=\"42\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"227.5\" y=\"115\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">W</text><rect x=\"255\" y=\"90\" width=\"55\" height=\"42\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"282.5\" y=\"115\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">W</text><rect x=\"310\" y=\"90\" width=\"55\" height=\"42\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"337.5\" y=\"115\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">W</text><rect x=\"365\" y=\"90\" width=\"55\" height=\"42\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"392.5\" y=\"115\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">W</text><rect x=\"420\" y=\"90\" width=\"55\" height=\"42\" fill=\"#f3f5f7\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"447.5\" y=\"115\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">no hat</text><rect x=\"475\" y=\"90\" width=\"55\" height=\"42\" fill=\"#f3f5f7\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"502.5\" y=\"115\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">no hat</text><rect x=\"530\" y=\"90\" width=\"55\" height=\"42\" fill=\"#f3f5f7\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"557.5\" y=\"115\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">no hat</text><text x=\"90\" y=\"55\" font-family=\"Arial, sans-serif\" font-size=\"18\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">All people: 9 equal units</text><text x=\"255\" y=\"80\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"400\" text-anchor=\"start\" fill=\"#0b5cab\">2/3 = 6/9</text><polyline points=\"145,145 145,163 365,163 365,145\" fill=\"none\" stroke=\"#c2410c\" stroke-width=\"2\"/><text x=\"255\" y=\"183\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#c2410c\">women − men = 4 units = 124</text><text x=\"90\" y=\"245\" font-family=\"Arial, sans-serif\" font-size=\"17\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">1 unit = 124 ÷ 4 = 31 people</text></g>",
        "alt": "Nine-part bar: six hat-wearing units split into one men unit and five women units; their four-unit difference is 124."
      },
      "zh-Hans": {
        "viewBox": "0 0 720 300",
        "svg": "<g><rect x=\"90\" y=\"90\" width=\"55\" height=\"42\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"117.5\" y=\"115\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">男</text><rect x=\"145\" y=\"90\" width=\"55\" height=\"42\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"172.5\" y=\"115\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">女</text><rect x=\"200\" y=\"90\" width=\"55\" height=\"42\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"227.5\" y=\"115\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">女</text><rect x=\"255\" y=\"90\" width=\"55\" height=\"42\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"282.5\" y=\"115\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">女</text><rect x=\"310\" y=\"90\" width=\"55\" height=\"42\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"337.5\" y=\"115\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">女</text><rect x=\"365\" y=\"90\" width=\"55\" height=\"42\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"392.5\" y=\"115\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">女</text><rect x=\"420\" y=\"90\" width=\"55\" height=\"42\" fill=\"#f3f5f7\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"447.5\" y=\"115\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">未戴</text><rect x=\"475\" y=\"90\" width=\"55\" height=\"42\" fill=\"#f3f5f7\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"502.5\" y=\"115\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">未戴</text><rect x=\"530\" y=\"90\" width=\"55\" height=\"42\" fill=\"#f3f5f7\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"557.5\" y=\"115\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">未戴</text><text x=\"90\" y=\"55\" font-family=\"Arial, sans-serif\" font-size=\"18\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">总人数：9等份</text><text x=\"255\" y=\"80\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"400\" text-anchor=\"start\" fill=\"#0b5cab\">2/3 = 6/9</text><polyline points=\"145,145 145,163 365,163 365,145\" fill=\"none\" stroke=\"#c2410c\" stroke-width=\"2\"/><text x=\"255\" y=\"183\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#c2410c\">女比男多4份 = 124</text><text x=\"90\" y=\"245\" font-family=\"Arial, sans-serif\" font-size=\"17\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">1份 = 124 ÷ 4 = 31人</text></g>",
        "alt": "九等份条：戴帽子的六份分为一份男性和五份女性，四份差额为124。"
      }
    }
  },
  {
    "id": 87,
    "topic": "2-part Word Problems",
    "question": "2 numbers are written on a piece of paper. 1/5 of the 1st number is 12 more than 1/2 of the 2nd number. The sum of the 2 numbers is 221. (a) What is the 1st number? (b) What is the 2nd number?",
    "answer": "(a) 175; (b) 46",
    "model": "unit-bar",
    "hint": "Use a common unit for 1/5 of the 1st number and 1/2 of the 2nd number. The extra 12 is a number, not a unit, so keep it apart when you split the total of 221.",
    "questionZh": "纸上写着2个数。第1个数的1/5比第2个数的1/2多12。这2个数的和是221。 (a) 第1个数是多少？ (b) 第2个数是多少？",
    "hintZh": "把第1个数的1/5和第2个数的1/2用同一单位表示。多出的12是一个数，不是单位，所以分总数221时要把它单独处理。",
    "solution": {
      "en": {
        "strategy": "Draw 1/5 of the 1st number as 1 unit and 12, then use the sum.",
        "steps": [
          {
            "title": "Draw the 2nd number",
            "text": "Let 1/2 of the 2nd number be 1 unit. So the 2nd number is 2 units."
          },
          {
            "title": "Draw the 1st number",
            "text": "1/5 of the 1st number is 12 more than 1 unit. The 1st number has 5 such parts. So it is 5 units and 5 × 12 = 60 more."
          },
          {
            "title": "Find 1 unit",
            "text": "Take the extra 60 out of the sum. 221 − 60 = 161. That leaves 5 + 2 = 7 units. 1 unit → 161 ÷ 7 = 23."
          },
          {
            "title": "Find the 1st number",
            "text": "1/5 of it is 23 + 12 = 35. So the 1st number is 5 × 35 = 175."
          },
          {
            "title": "Find the 2nd number",
            "text": "The 2nd number is 2 units. 2 × 23 = 46."
          },
          {
            "title": "Check",
            "text": "175 + 46 = 221. 1/5 of 175 is 35, and 1/2 of 46 is 23. 35 − 23 = 12, which is correct."
          }
        ],
        "answerCheck": "(a) 175; (b) 46"
      },
      "zh-Hans": {
        "strategy": "把第1个数的1/5画成1份加12，再用和求出1份。",
        "steps": [
          {
            "title": "画第2个数",
            "text": "设第2个数的1/2是1份。所以第2个数是2份。"
          },
          {
            "title": "画第1个数",
            "text": "第1个数的1/5比1份多12。第1个数有5个这样的部分。所以它是5份再多5 × 12 = 60。"
          },
          {
            "title": "求1份",
            "text": "从和里去掉多出的60。221 − 60 = 161。剩下5 + 2 = 7份。1份 → 161 ÷ 7 = 23。"
          },
          {
            "title": "求第1个数",
            "text": "它的1/5是23 + 12 = 35。所以第1个数是5 × 35 = 175。"
          },
          {
            "title": "求第2个数",
            "text": "第2个数是2份。2 × 23 = 46。"
          },
          {
            "title": "检查",
            "text": "175 + 46 = 221。175的1/5是35，46的1/2是23。35 − 23 = 12，正确。"
          }
        ],
        "answerCheck": "所以(a)第1个数是175；(b)第2个数是46。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 72,
      "sourceMethod": "Printed method: an adjusted-unit bar removes five repeated 12 offsets from the combined total before finding a common unit. Discrepancy: none observed against canonical data.",
      "en": {
        "viewBox": "0 0 720 300",
        "svg": "<g><text x=\"70\" y=\"45\" font-family=\"Arial, sans-serif\" font-size=\"18\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">1st number</text><rect x=\"160\" y=\"25\" width=\"62\" height=\"38\" fill=\"#d7f0e2\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"191.0\" y=\"50\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">+12</text><rect x=\"222\" y=\"25\" width=\"62\" height=\"38\" fill=\"#d7f0e2\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"253.0\" y=\"50\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">+12</text><rect x=\"284\" y=\"25\" width=\"62\" height=\"38\" fill=\"#d7f0e2\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"315.0\" y=\"50\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">+12</text><rect x=\"346\" y=\"25\" width=\"62\" height=\"38\" fill=\"#d7f0e2\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"377.0\" y=\"50\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">+12</text><rect x=\"408\" y=\"25\" width=\"62\" height=\"38\" fill=\"#d7f0e2\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"439.0\" y=\"50\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">+12</text><rect x=\"160\" y=\"63\" width=\"62\" height=\"45\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"191.0\" y=\"88\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">u</text><rect x=\"222\" y=\"63\" width=\"62\" height=\"45\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"253.0\" y=\"88\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">u</text><rect x=\"284\" y=\"63\" width=\"62\" height=\"45\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"315.0\" y=\"88\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">u</text><rect x=\"346\" y=\"63\" width=\"62\" height=\"45\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"377.0\" y=\"88\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">u</text><rect x=\"408\" y=\"63\" width=\"62\" height=\"45\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"439.0\" y=\"88\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">u</text><text x=\"70\" y=\"155\" font-family=\"Arial, sans-serif\" font-size=\"18\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">2nd number</text><rect x=\"160\" y=\"135\" width=\"62\" height=\"45\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"191.0\" y=\"160\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">u</text><rect x=\"222\" y=\"135\" width=\"62\" height=\"45\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"253.0\" y=\"160\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">u</text><polyline points=\"160,190 160,210 470,210 470,190\" fill=\"none\" stroke=\"#0b5cab\" stroke-width=\"2\"/><text x=\"315\" y=\"233\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#0b5cab\">7 base units</text><text x=\"160\" y=\"270\" font-family=\"Arial, sans-serif\" font-size=\"17\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">221 − 5 × 12 = 7 units; 1 unit = 23</text></g>",
        "alt": "Two comparison bars: five first-number base units each carry an extra 12; two base units make the second number."
      },
      "zh-Hans": {
        "viewBox": "0 0 720 300",
        "svg": "<g><text x=\"70\" y=\"45\" font-family=\"Arial, sans-serif\" font-size=\"18\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">第1个数</text><rect x=\"160\" y=\"25\" width=\"62\" height=\"38\" fill=\"#d7f0e2\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"191.0\" y=\"50\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">+12</text><rect x=\"222\" y=\"25\" width=\"62\" height=\"38\" fill=\"#d7f0e2\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"253.0\" y=\"50\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">+12</text><rect x=\"284\" y=\"25\" width=\"62\" height=\"38\" fill=\"#d7f0e2\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"315.0\" y=\"50\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">+12</text><rect x=\"346\" y=\"25\" width=\"62\" height=\"38\" fill=\"#d7f0e2\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"377.0\" y=\"50\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">+12</text><rect x=\"408\" y=\"25\" width=\"62\" height=\"38\" fill=\"#d7f0e2\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"439.0\" y=\"50\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">+12</text><rect x=\"160\" y=\"63\" width=\"62\" height=\"45\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"191.0\" y=\"88\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">份</text><rect x=\"222\" y=\"63\" width=\"62\" height=\"45\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"253.0\" y=\"88\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">份</text><rect x=\"284\" y=\"63\" width=\"62\" height=\"45\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"315.0\" y=\"88\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">份</text><rect x=\"346\" y=\"63\" width=\"62\" height=\"45\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"377.0\" y=\"88\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">份</text><rect x=\"408\" y=\"63\" width=\"62\" height=\"45\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"439.0\" y=\"88\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">份</text><text x=\"70\" y=\"155\" font-family=\"Arial, sans-serif\" font-size=\"18\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">第2个数</text><rect x=\"160\" y=\"135\" width=\"62\" height=\"45\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"191.0\" y=\"160\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">份</text><rect x=\"222\" y=\"135\" width=\"62\" height=\"45\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"253.0\" y=\"160\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">份</text><polyline points=\"160,190 160,210 470,210 470,190\" fill=\"none\" stroke=\"#0b5cab\" stroke-width=\"2\"/><text x=\"315\" y=\"233\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#0b5cab\">7个基础等份</text><text x=\"160\" y=\"270\" font-family=\"Arial, sans-serif\" font-size=\"17\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">221 − 5 × 12 = 7份；1份 = 23</text></g>",
        "alt": "两个比较条：第一个数有五个基础等份，每份多12；第二个数有两个基础等份。"
      }
    }
  },
  {
    "id": 88,
    "topic": "2-part Word Problems",
    "question": "Gracia had some pens. 2/5 of the pens were blue and 1/6 of the remainder were black. The rest were red and green. There were 12 more red pens than blue pens. If there were 24 green pens, (a) how many red and blue pens did Gracia have? (b) how many pens did Gracia have altogether?",
    "answer": "(a) 300 red and blue pens; (b) 360 pens",
    "model": "fraction-of-remainder",
    "hint": "Represent all pens with 30 equal units so both 2/5 and 1/6 can be shown exactly. Use the 12 difference to find 1 unit.",
    "questionZh": "格拉西亚有一些笔。其中2/5是蓝色的，剩余笔的1/6是黑色的，其余是红色和绿色的。红笔比蓝笔多12支。若有24支绿笔，(a) 格拉西亚有多少支红笔和蓝笔？ (b) 格拉西亚一共有多少支笔？",
    "hintZh": "把所有笔表示为30等份，便能准确表示2/5和1/6。利用相差的12支笔求1份。",
    "solution": {
      "en": {
        "strategy": "Draw 10 units, use the red and green pens to find 1 unit, then count.",
        "steps": [
          {
            "title": "Draw a model",
            "text": "Blue is 2/5 = 4/10, so draw 10 units. Blue is 4 units, and 6 units are left."
          },
          {
            "title": "Split the rest",
            "text": "Black is 1/6 of the 6 units, so it is 1 unit. Red and green are the other 5 units."
          },
          {
            "title": "Find 1 unit",
            "text": "Red is 12 more than blue, so red is 4 units and 12 more. Red and green fill 5 units. So the last unit holds the 12 extra red pens and the 24 green pens. 1 unit → 24 + 12 = 36."
          },
          {
            "title": "Find the red and blue pens",
            "text": "Red and blue are 4 + 4 = 8 units and 12 more. 8 × 36 = 288. 288 + 12 = 300."
          },
          {
            "title": "Find all the pens",
            "text": "All the pens are 10 units. 10 × 36 = 360."
          },
          {
            "title": "Check",
            "text": "Blue = 4 × 36 = 144. Red = 144 + 12 = 156. Black = 36. 144 + 156 + 36 + 24 = 360, which is correct."
          }
        ],
        "answerCheck": "(a) 300 red and blue pens; (b) 360 pens"
      },
      "zh-Hans": {
        "strategy": "把笔画成10份，用红笔和绿笔求出1份，再数笔。",
        "steps": [
          {
            "title": "画线段图",
            "text": "蓝笔是2/5 = 4/10，所以画10份。蓝笔是4份，剩下6份。"
          },
          {
            "title": "分剩下的笔",
            "text": "黑笔是6份的1/6，所以是1份。红笔和绿笔是另外的5份。"
          },
          {
            "title": "求1份",
            "text": "红笔比蓝笔多12支，所以红笔是4份再多12支。红笔和绿笔占5份。所以最后1份是多出的12支红笔和24支绿笔。1份 → 24 + 12 = 36。"
          },
          {
            "title": "求红笔和蓝笔",
            "text": "红笔和蓝笔是4 + 4 = 8份再多12支。8 × 36 = 288。288 + 12 = 300。"
          },
          {
            "title": "求笔的总数",
            "text": "全部的笔是10份。10 × 36 = 360。"
          },
          {
            "title": "检查",
            "text": "蓝笔 = 4 × 36 = 144。红笔 = 144 + 12 = 156。黑笔 = 36。144 + 156 + 36 + 24 = 360，正确。"
          }
        ],
        "answerCheck": "所以(a)红笔和蓝笔共有300支；(b)一共有360支笔。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 72,
      "sourceMethod": "Printed method: a ten-unit colour bar converts two-fifths to four tenths and uses the red-blue excess plus the known green count to value a unit. Discrepancy: none observed against canonical data.",
      "en": {
        "viewBox": "0 0 720 300",
        "svg": "<g><rect x=\"90\" y=\"85\" width=\"52\" height=\"46\" fill=\"#555555\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"116.0\" y=\"110\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">black</text><rect x=\"142\" y=\"85\" width=\"52\" height=\"46\" fill=\"#f9d6d5\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"168.0\" y=\"110\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">red + green</text><rect x=\"194\" y=\"85\" width=\"52\" height=\"46\" fill=\"#f9d6d5\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"220.0\" y=\"110\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">red + green</text><rect x=\"246\" y=\"85\" width=\"52\" height=\"46\" fill=\"#f9d6d5\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"272.0\" y=\"110\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">red + green</text><rect x=\"298\" y=\"85\" width=\"52\" height=\"46\" fill=\"#f9d6d5\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"324.0\" y=\"110\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">red + green</text><rect x=\"350\" y=\"85\" width=\"52\" height=\"46\" fill=\"#f9d6d5\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"376.0\" y=\"110\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">red + green</text><rect x=\"402\" y=\"85\" width=\"52\" height=\"46\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"428.0\" y=\"110\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">blue</text><rect x=\"454\" y=\"85\" width=\"52\" height=\"46\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"480.0\" y=\"110\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">blue</text><rect x=\"506\" y=\"85\" width=\"52\" height=\"46\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"532.0\" y=\"110\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">blue</text><rect x=\"558\" y=\"85\" width=\"52\" height=\"46\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"584.0\" y=\"110\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">blue</text><text x=\"90\" y=\"50\" font-family=\"Arial, sans-serif\" font-size=\"18\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">All pens: 10 equal units</text><polyline points=\"142,145 142,164 402,164 402,145\" fill=\"none\" stroke=\"#c2410c\" stroke-width=\"2\"/><text x=\"272\" y=\"187\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#c2410c\">red + green = 5 units</text><text x=\"90\" y=\"240\" font-family=\"Arial, sans-serif\" font-size=\"17\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">5 units = 4 units + 12 + 24</text><text x=\"90\" y=\"270\" font-family=\"Arial, sans-serif\" font-size=\"17\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">1 unit = 36</text></g>",
        "alt": "Ten-unit pens bar with black, red-and-green, and blue parts; the five-unit red-and-green block is related to four units, 12, and 24."
      },
      "zh-Hans": {
        "viewBox": "0 0 720 300",
        "svg": "<g><rect x=\"90\" y=\"85\" width=\"52\" height=\"46\" fill=\"#555555\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"116.0\" y=\"110\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">黑</text><rect x=\"142\" y=\"85\" width=\"52\" height=\"46\" fill=\"#f9d6d5\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"168.0\" y=\"110\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">红+绿</text><rect x=\"194\" y=\"85\" width=\"52\" height=\"46\" fill=\"#f9d6d5\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"220.0\" y=\"110\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">红+绿</text><rect x=\"246\" y=\"85\" width=\"52\" height=\"46\" fill=\"#f9d6d5\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"272.0\" y=\"110\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">红+绿</text><rect x=\"298\" y=\"85\" width=\"52\" height=\"46\" fill=\"#f9d6d5\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"324.0\" y=\"110\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">红+绿</text><rect x=\"350\" y=\"85\" width=\"52\" height=\"46\" fill=\"#f9d6d5\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"376.0\" y=\"110\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">红+绿</text><rect x=\"402\" y=\"85\" width=\"52\" height=\"46\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"428.0\" y=\"110\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">蓝</text><rect x=\"454\" y=\"85\" width=\"52\" height=\"46\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"480.0\" y=\"110\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">蓝</text><rect x=\"506\" y=\"85\" width=\"52\" height=\"46\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"532.0\" y=\"110\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">蓝</text><rect x=\"558\" y=\"85\" width=\"52\" height=\"46\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"584.0\" y=\"110\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">蓝</text><text x=\"90\" y=\"50\" font-family=\"Arial, sans-serif\" font-size=\"18\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">全部笔：10等份</text><polyline points=\"142,145 142,164 402,164 402,145\" fill=\"none\" stroke=\"#c2410c\" stroke-width=\"2\"/><text x=\"272\" y=\"187\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#c2410c\">红+绿 = 5份</text><text x=\"90\" y=\"240\" font-family=\"Arial, sans-serif\" font-size=\"17\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">5份 = 4份 + 12 + 24</text><text x=\"90\" y=\"270\" font-family=\"Arial, sans-serif\" font-size=\"17\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">1份 = 36</text></g>",
        "alt": "十等份笔条，标出黑、红绿与蓝；五份红绿块与四份、12和24建立关系。"
      }
    }
  },
  {
    "id": 89,
    "topic": "2-part Word Problems",
    "question": "The total number of oranges in cartons A and B was 324. When 3/7 of the oranges in carton A were sold, there were 2 times as many oranges in carton A than in carton B. (a) How many oranges were there in carton A at 1st? (b) How many oranges were there in carton B at 1st?",
    "answer": "(a) 252 oranges; (b) 72 oranges",
    "model": "bar-change",
    "hint": "After the sale, carton A has 4/7 of its original oranges and is 2 times carton B. Turn the final ratio into original units.",
    "questionZh": "A箱和B箱的橙子总数是324个。卖出A箱橙子的3/7后，A箱橙子数量是B箱的2倍。 (a) A箱开始时有多少个橙子？ (b) B箱开始时有多少个橙子？",
    "hintZh": "卖出后，A箱剩原来橙子的4/7，且数量是B箱的2倍。把最后的比例转换为原来的份数。",
    "solution": {
      "en": {
        "strategy": "Draw carton A as 7 units, find carton B in units, then find 1 unit.",
        "steps": [
          {
            "title": "Draw carton A",
            "text": "3/7 of carton A was sold, so draw carton A as 7 units. 3 units were sold and 4 units were left."
          },
          {
            "title": "Draw carton B",
            "text": "The 4 units left are 2 times carton B. So carton B is 4 ÷ 2 = 2 units."
          },
          {
            "title": "Find 1 unit",
            "text": "At the start, the 2 cartons had 7 + 2 = 9 units. 9 units → 324. 1 unit → 324 ÷ 9 = 36."
          },
          {
            "title": "Find each carton",
            "text": "Carton A had 7 units. 7 × 36 = 252 oranges. Carton B had 2 units. 2 × 36 = 72 oranges."
          },
          {
            "title": "Check",
            "text": "252 + 72 = 324. Carton A sold 3 × 36 = 108, so 252 − 108 = 144 were left. 144 = 2 × 72, which is correct."
          }
        ],
        "answerCheck": "(a) 252 oranges; (b) 72 oranges"
      },
      "zh-Hans": {
        "strategy": "把A箱画成7份，用份数表示B箱，再求出1份。",
        "steps": [
          {
            "title": "画A箱",
            "text": "A箱卖出3/7，所以把A箱画成7份。卖出3份，剩下4份。"
          },
          {
            "title": "画B箱",
            "text": "剩下的4份是B箱的2倍。所以B箱是4 ÷ 2 = 2份。"
          },
          {
            "title": "求1份",
            "text": "开始时2箱一共是7 + 2 = 9份。9份 → 324。1份 → 324 ÷ 9 = 36。"
          },
          {
            "title": "求每箱",
            "text": "A箱是7份。7 × 36 = 252个橙子。B箱是2份。2 × 36 = 72个橙子。"
          },
          {
            "title": "检查",
            "text": "252 + 72 = 324。A箱卖出3 × 36 = 108个，剩下252 − 108 = 144个。144 = 2 × 72，正确。"
          }
        ],
        "answerCheck": "所以(a)A箱开始时有252个橙子；(b)B箱开始时有72个橙子。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 73,
      "sourceMethod": "Printed method: an original-quantity bar marks the sold portion of carton A, so the remaining four A units visibly equal two B units. Discrepancy: none observed against canonical data.",
      "en": {
        "viewBox": "0 0 720 300",
        "svg": "<g><text x=\"55\" y=\"80\" font-family=\"Arial, sans-serif\" font-size=\"18\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">Carton A, original</text><rect x=\"185\" y=\"55\" width=\"55\" height=\"44\" fill=\"#d7f0e2\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"212.5\" y=\"80\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">A</text><rect x=\"240\" y=\"55\" width=\"55\" height=\"44\" fill=\"#d7f0e2\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"267.5\" y=\"80\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">A</text><rect x=\"295\" y=\"55\" width=\"55\" height=\"44\" fill=\"#d7f0e2\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"322.5\" y=\"80\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">A</text><rect x=\"350\" y=\"55\" width=\"55\" height=\"44\" fill=\"#d7f0e2\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"377.5\" y=\"80\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">A</text><rect x=\"405\" y=\"55\" width=\"55\" height=\"44\" fill=\"#f5d1cf\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"432.5\" y=\"80\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">sold</text><rect x=\"460\" y=\"55\" width=\"55\" height=\"44\" fill=\"#f5d1cf\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"487.5\" y=\"80\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">sold</text><rect x=\"515\" y=\"55\" width=\"55\" height=\"44\" fill=\"#f5d1cf\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"542.5\" y=\"80\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">sold</text><text x=\"55\" y=\"170\" font-family=\"Arial, sans-serif\" font-size=\"18\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">Carton B</text><rect x=\"185\" y=\"145\" width=\"110\" height=\"44\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"240.0\" y=\"170\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">B</text><rect x=\"295\" y=\"145\" width=\"110\" height=\"44\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"350.0\" y=\"170\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">B</text><polyline points=\"185,105 185,122 405,122 405,105\" fill=\"none\" stroke=\"#0b5cab\" stroke-width=\"2\"/><text x=\"295\" y=\"140\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"400\" text-anchor=\"middle\" fill=\"#0b5cab\">4 A units</text><polyline points=\"185,190 185,207 405,207 405,190\" fill=\"none\" stroke=\"#0b5cab\" stroke-width=\"2\"/><text x=\"295\" y=\"228\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"400\" text-anchor=\"middle\" fill=\"#0b5cab\">2 B units</text><text x=\"460\" y=\"167\" font-family=\"Arial, sans-serif\" font-size=\"17\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">after sale: 2 : 1</text><text x=\"185\" y=\"270\" font-family=\"Arial, sans-serif\" font-size=\"17\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">A + B = 9 units = 324; 1 unit = 36 oranges</text></g>",
        "alt": "Carton A has seven original units, three marked sold; its four remaining units compare with Carton B’s two units."
      },
      "zh-Hans": {
        "viewBox": "0 0 720 300",
        "svg": "<g><text x=\"55\" y=\"80\" font-family=\"Arial, sans-serif\" font-size=\"18\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">A箱，原有</text><rect x=\"185\" y=\"55\" width=\"55\" height=\"44\" fill=\"#d7f0e2\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"212.5\" y=\"80\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">A</text><rect x=\"240\" y=\"55\" width=\"55\" height=\"44\" fill=\"#d7f0e2\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"267.5\" y=\"80\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">A</text><rect x=\"295\" y=\"55\" width=\"55\" height=\"44\" fill=\"#d7f0e2\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"322.5\" y=\"80\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">A</text><rect x=\"350\" y=\"55\" width=\"55\" height=\"44\" fill=\"#d7f0e2\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"377.5\" y=\"80\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">A</text><rect x=\"405\" y=\"55\" width=\"55\" height=\"44\" fill=\"#f5d1cf\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"432.5\" y=\"80\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">卖出</text><rect x=\"460\" y=\"55\" width=\"55\" height=\"44\" fill=\"#f5d1cf\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"487.5\" y=\"80\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">卖出</text><rect x=\"515\" y=\"55\" width=\"55\" height=\"44\" fill=\"#f5d1cf\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"542.5\" y=\"80\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">卖出</text><text x=\"55\" y=\"170\" font-family=\"Arial, sans-serif\" font-size=\"18\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">B箱</text><rect x=\"185\" y=\"145\" width=\"110\" height=\"44\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"240.0\" y=\"170\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">B</text><rect x=\"295\" y=\"145\" width=\"110\" height=\"44\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"350.0\" y=\"170\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">B</text><polyline points=\"185,105 185,122 405,122 405,105\" fill=\"none\" stroke=\"#0b5cab\" stroke-width=\"2\"/><text x=\"295\" y=\"140\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"400\" text-anchor=\"middle\" fill=\"#0b5cab\">A剩4份</text><polyline points=\"185,190 185,207 405,207 405,190\" fill=\"none\" stroke=\"#0b5cab\" stroke-width=\"2\"/><text x=\"295\" y=\"228\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"400\" text-anchor=\"middle\" fill=\"#0b5cab\">B有2份</text><text x=\"460\" y=\"167\" font-family=\"Arial, sans-serif\" font-size=\"17\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">卖出后：2 : 1</text><text x=\"185\" y=\"270\" font-family=\"Arial, sans-serif\" font-size=\"17\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">A + B = 9份 = 324；1份 = 36个橙子</text></g>",
        "alt": "A箱原有七份，其中三份标为卖出；剩余四份与B箱两份比较。"
      }
    }
  },
  {
    "id": 90,
    "topic": "2-part Word Problems",
    "question": "On Monday, Mr Hall sold 246 lemons and Mr Clement sold 1/2 as many lemons as Mr Hall. On Tuesday, Mr Hall sold 83 lemons and Mr Clement sold some lemons. The total number of lemons sold by Mr Clement over the 2 days was 4/7 the number that Mr Hall sold. (a) How many lemons did Mr Clement sell on Tuesday? (b) How many lemons did both men sell altogether on both days?",
    "answer": "(a) 65 lemons; (b) 517 lemons",
    "model": "unit-bar",
    "hint": "Find Mr Hall's 2-day total 1st. Use 4/7 of that total for Mr Clement's 2-day sales, then remove his Monday sales.",
    "questionZh": "星期一，霍尔先生卖出246个柠檬，克莱门特先生卖出的柠檬数是霍尔先生的1/2。星期二，霍尔先生卖出83个柠檬，克莱门特先生卖出一些柠檬。2天内克莱门特先生卖出的柠檬总数是霍尔先生卖出总数的4/7。 (a) 克莱门特先生星期二卖出多少个柠檬？ (b) 2人2天共卖出多少个柠檬？",
    "hintZh": "先求霍尔先生2天的总数。用该总数的4/7求克莱门特先生2天的销量，再减去他星期一卖出的数量。",
    "solution": {
      "en": {
        "strategy": "Find Mr Hall's total, then Mr Clement's total in units, then his Tuesday sales.",
        "steps": [
          {
            "title": "Find Mr Hall's total",
            "text": "He sold 246 on Monday and 83 on Tuesday. 246 + 83 = 329."
          },
          {
            "title": "Draw a model",
            "text": "Mr Clement sold 4/7 of Mr Hall's total. Draw Mr Hall as 7 units and Mr Clement as 4 units."
          },
          {
            "title": "Find Mr Clement's total",
            "text": "7 units → 329. 1 unit → 329 ÷ 7 = 47. 4 units → 4 × 47 = 188."
          },
          {
            "title": "Find his Tuesday sales",
            "text": "On Monday Mr Clement sold 1/2 of 246. 246 ÷ 2 = 123. On Tuesday he sold 188 − 123 = 65."
          },
          {
            "title": "Find the total for both men",
            "text": "Add their 2-day totals. 329 + 188 = 517."
          },
          {
            "title": "Check",
            "text": "Mr Clement sold 123 + 65 = 188. 188 ÷ 4 = 47 and 329 ÷ 7 = 47. So 188 is 4/7 of 329, which is correct."
          }
        ],
        "answerCheck": "(a) 65 lemons; (b) 517 lemons"
      },
      "zh-Hans": {
        "strategy": "先求霍尔先生的总数，再用份数求克莱门特先生的总数，最后求他星期二卖的数量。",
        "steps": [
          {
            "title": "求霍尔先生的总数",
            "text": "他星期一卖246个，星期二卖83个。246 + 83 = 329。"
          },
          {
            "title": "画线段图",
            "text": "克莱门特先生卖的是霍尔先生总数的4/7。把霍尔先生画成7份，克莱门特先生画成4份。"
          },
          {
            "title": "求克莱门特先生的总数",
            "text": "7份 → 329。1份 → 329 ÷ 7 = 47。4份 → 4 × 47 = 188。"
          },
          {
            "title": "求他星期二卖的数量",
            "text": "星期一克莱门特先生卖了246的1/2。246 ÷ 2 = 123。星期二他卖了188 − 123 = 65。"
          },
          {
            "title": "求2人的总数",
            "text": "把2人2天的总数加起来。329 + 188 = 517。"
          },
          {
            "title": "检查",
            "text": "克莱门特先生卖了123 + 65 = 188。188 ÷ 4 = 47，329 ÷ 7 = 47。所以188是329的4/7，正确。"
          }
        ],
        "answerCheck": "所以(a)克莱门特先生星期二卖出65个柠檬；(b)2人2天共卖出517个柠檬。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 73,
      "sourceMethod": "Printed method: first total Mr Hall's two days, display that total as seven units against Mr Clement's four units, then remove Clement's Monday half-sale. Discrepancy: none observed against canonical data.",
      "en": {
        "viewBox": "0 0 720 300",
        "svg": "<g><text x=\"65\" y=\"80\" font-family=\"Arial, sans-serif\" font-size=\"18\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">Mr Hall</text><rect x=\"170\" y=\"55\" width=\"56\" height=\"43\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"198.0\" y=\"80\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">u</text><rect x=\"226\" y=\"55\" width=\"56\" height=\"43\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"254.0\" y=\"80\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">u</text><rect x=\"282\" y=\"55\" width=\"56\" height=\"43\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"310.0\" y=\"80\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">u</text><rect x=\"338\" y=\"55\" width=\"56\" height=\"43\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"366.0\" y=\"80\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">u</text><rect x=\"394\" y=\"55\" width=\"56\" height=\"43\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"422.0\" y=\"80\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">u</text><rect x=\"450\" y=\"55\" width=\"56\" height=\"43\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"478.0\" y=\"80\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">u</text><rect x=\"506\" y=\"55\" width=\"56\" height=\"43\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"534.0\" y=\"80\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">u</text><text x=\"65\" y=\"160\" font-family=\"Arial, sans-serif\" font-size=\"18\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">Mr Clement</text><rect x=\"170\" y=\"135\" width=\"56\" height=\"43\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"198.0\" y=\"160\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">u</text><rect x=\"226\" y=\"135\" width=\"56\" height=\"43\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"254.0\" y=\"160\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">u</text><rect x=\"282\" y=\"135\" width=\"56\" height=\"43\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"310.0\" y=\"160\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">u</text><rect x=\"338\" y=\"135\" width=\"56\" height=\"43\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"366.0\" y=\"160\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">u</text><polyline points=\"170,45 170,28 562,28 562,45\" fill=\"none\" stroke=\"#0b5cab\" stroke-width=\"2\"/><text x=\"366\" y=\"20\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#0b5cab\">246 + 83 = 329</text><text x=\"170\" y=\"230\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">1 unit = 47</text><rect x=\"470\" y=\"205\" width=\"145\" height=\"45\" fill=\"#f5d1cf\" stroke=\"#c2410c\" stroke-width=\"2\"/><text x=\"542\" y=\"233\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">Monday: ½ of 246</text><line x1=\"470\" y1=\"250\" x2=\"614\" y2=\"250\" stroke=\"#c2410c\" stroke-width=\"2\"/><text x=\"470\" y=\"278\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"400\" text-anchor=\"start\" fill=\"#c2410c\">remove from Clement’s 4 units</text></g>",
        "alt": "Seven-to-four two-day sales bar comparing Hall and Clement, with Clement’s Monday half-of-246 amount removed separately."
      },
      "zh-Hans": {
        "viewBox": "0 0 720 300",
        "svg": "<g><text x=\"65\" y=\"80\" font-family=\"Arial, sans-serif\" font-size=\"18\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">霍尔先生</text><rect x=\"170\" y=\"55\" width=\"56\" height=\"43\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"198.0\" y=\"80\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">份</text><rect x=\"226\" y=\"55\" width=\"56\" height=\"43\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"254.0\" y=\"80\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">份</text><rect x=\"282\" y=\"55\" width=\"56\" height=\"43\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"310.0\" y=\"80\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">份</text><rect x=\"338\" y=\"55\" width=\"56\" height=\"43\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"366.0\" y=\"80\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">份</text><rect x=\"394\" y=\"55\" width=\"56\" height=\"43\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"422.0\" y=\"80\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">份</text><rect x=\"450\" y=\"55\" width=\"56\" height=\"43\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"478.0\" y=\"80\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">份</text><rect x=\"506\" y=\"55\" width=\"56\" height=\"43\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"534.0\" y=\"80\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">份</text><text x=\"65\" y=\"160\" font-family=\"Arial, sans-serif\" font-size=\"18\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">克莱门特先生</text><rect x=\"170\" y=\"135\" width=\"56\" height=\"43\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"198.0\" y=\"160\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">份</text><rect x=\"226\" y=\"135\" width=\"56\" height=\"43\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"254.0\" y=\"160\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">份</text><rect x=\"282\" y=\"135\" width=\"56\" height=\"43\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"310.0\" y=\"160\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">份</text><rect x=\"338\" y=\"135\" width=\"56\" height=\"43\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"366.0\" y=\"160\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">份</text><polyline points=\"170,45 170,28 562,28 562,45\" fill=\"none\" stroke=\"#0b5cab\" stroke-width=\"2\"/><text x=\"366\" y=\"20\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#0b5cab\">246 + 83 = 329</text><text x=\"170\" y=\"230\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">1份 = 47</text><rect x=\"470\" y=\"205\" width=\"145\" height=\"45\" fill=\"#f5d1cf\" stroke=\"#c2410c\" stroke-width=\"2\"/><text x=\"542\" y=\"233\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">星期一：246的一半</text><line x1=\"470\" y1=\"250\" x2=\"614\" y2=\"250\" stroke=\"#c2410c\" stroke-width=\"2\"/><text x=\"470\" y=\"278\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"400\" text-anchor=\"start\" fill=\"#c2410c\">从克莱门特的4份中减去</text></g>",
        "alt": "霍尔与克莱门特两天销量的七比四条形图，另从克莱门特部分扣除星期一246的一半。"
      }
    }
  },
  {
    "id": 91,
    "topic": "2-part Word Problems",
    "question": "Cleo and Diana were given the same amount of money each day. Cleo spent 4/7 of her money and Diana spent 2/3 of her money every day. They then saved the rest of their money. After a week, Cleo saved $56 more than Diana. (a) How much money did Cleo spend a day? (b) How much money did Diana spend a day?",
    "answer": "(a) $48; (b) $56",
    "model": "fraction-of-remainder",
    "hint": "Convert the weekly saving difference to a 1-day difference. Compare the saving fractions, 3/7 and 1/3, using a common denominator.",
    "questionZh": "克莱奥和戴安娜每天得到同样多的钱。克莱奥每天花掉自己钱的4/7，戴安娜每天花掉自己钱的2/3，然后存下其余的钱。一周后，克莱奥比戴安娜多存$56。 (a) 克莱奥每天花多少钱？ (b) 戴安娜每天花多少钱？",
    "hintZh": "把每周储蓄差额换算为1天的差额。用公分母比较3/7和1/3这2个储蓄分数。",
    "solution": {
      "en": {
        "strategy": "Find the fractions saved and the daily difference, then use 21 units.",
        "steps": [
          {
            "title": "Find the fractions saved",
            "text": "Cleo spent 4/7, so she saved 1 − 4/7 = 3/7. Diana spent 2/3, so she saved 1 − 2/3 = 1/3."
          },
          {
            "title": "Find the difference in 1 day",
            "text": "A week has 7 days. $56 ÷ 7 = $8. So Cleo saved $8 more each day."
          },
          {
            "title": "Use the same units",
            "text": "3/7 = 9/21 and 1/3 = 7/21. So draw each day's money as 21 units. Cleo saves 9 units and Diana saves 7 units."
          },
          {
            "title": "Find 1 unit",
            "text": "Cleo saves 9 − 7 = 2 units more. 2 units → $8. 1 unit → $8 ÷ 2 = $4."
          },
          {
            "title": "Find the spending",
            "text": "Cleo spent 21 − 9 = 12 units. 12 × $4 = $48. Diana spent 21 − 7 = 14 units. 14 × $4 = $56."
          },
          {
            "title": "Check",
            "text": "Each gets 21 × $4 = $84 a day. Cleo saves $84 − $48 = $36. Diana saves $84 − $56 = $28. ($36 − $28) × 7 = $56, which is correct."
          }
        ],
        "answerCheck": "(a) $48; (b) $56"
      },
      "zh-Hans": {
        "strategy": "先求每人存下的分数，再把1周的差换成1天的差，最后用21份来算。",
        "steps": [
          {
            "title": "求存下的分数",
            "text": "克莱奥花掉4/7，所以存下1 − 4/7 = 3/7。戴安娜花掉2/3，所以存下1 − 2/3 = 1/3。"
          },
          {
            "title": "求1天的差",
            "text": "1周有7天。$56 ÷ 7 = $8。所以克莱奥每天多存$8。"
          },
          {
            "title": "用相同的份数",
            "text": "3/7 = 9/21，1/3 = 7/21。所以把每天的钱画成21份。克莱奥存9份，戴安娜存7份。"
          },
          {
            "title": "求1份",
            "text": "克莱奥多存9 − 7 = 2份。2份 → $8。1份 → $8 ÷ 2 = $4。"
          },
          {
            "title": "求花的钱",
            "text": "克莱奥花了21 − 9 = 12份。12 × $4 = $48。戴安娜花了21 − 7 = 14份。14 × $4 = $56。"
          },
          {
            "title": "检查",
            "text": "每人每天得到21 × $4 = $84。克莱奥存$84 − $48 = $36。戴安娜存$84 − $56 = $28。($36 − $28) × 7 = $56，正确。"
          }
        ],
        "answerCheck": "所以(a)克莱奥每天花$48；(b)戴安娜每天花$56。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 74,
      "sourceMethod": "Printed method: convert both daily saving fractions to twenty-firsts and compare matched daily-allowance bars; the weekly gap is first reduced to a daily gap. Discrepancy: none observed against canonical data.",
      "en": {
        "viewBox": "0 0 720 300",
        "svg": "<g><text x=\"50\" y=\"75\" font-family=\"Arial, sans-serif\" font-size=\"18\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">Cleo</text><rect x=\"150\" y=\"50\" width=\"20\" height=\"36\" fill=\"#f3f5f7\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"170\" y=\"50\" width=\"20\" height=\"36\" fill=\"#f3f5f7\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"190\" y=\"50\" width=\"20\" height=\"36\" fill=\"#f3f5f7\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"210\" y=\"50\" width=\"20\" height=\"36\" fill=\"#f3f5f7\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"230\" y=\"50\" width=\"20\" height=\"36\" fill=\"#f3f5f7\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"250\" y=\"50\" width=\"20\" height=\"36\" fill=\"#f3f5f7\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"270\" y=\"50\" width=\"20\" height=\"36\" fill=\"#f3f5f7\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"290\" y=\"50\" width=\"20\" height=\"36\" fill=\"#f3f5f7\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"310\" y=\"50\" width=\"20\" height=\"36\" fill=\"#f3f5f7\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"330\" y=\"50\" width=\"20\" height=\"36\" fill=\"#f3f5f7\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"350\" y=\"50\" width=\"20\" height=\"36\" fill=\"#f3f5f7\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"370\" y=\"50\" width=\"20\" height=\"36\" fill=\"#f3f5f7\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"390\" y=\"50\" width=\"20\" height=\"36\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"410\" y=\"50\" width=\"20\" height=\"36\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"430\" y=\"50\" width=\"20\" height=\"36\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"450\" y=\"50\" width=\"20\" height=\"36\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"470\" y=\"50\" width=\"20\" height=\"36\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"490\" y=\"50\" width=\"20\" height=\"36\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"510\" y=\"50\" width=\"20\" height=\"36\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"530\" y=\"50\" width=\"20\" height=\"36\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"550\" y=\"50\" width=\"20\" height=\"36\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"50\" y=\"145\" font-family=\"Arial, sans-serif\" font-size=\"18\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">Diana</text><rect x=\"150\" y=\"120\" width=\"20\" height=\"36\" fill=\"#f3f5f7\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"170\" y=\"120\" width=\"20\" height=\"36\" fill=\"#f3f5f7\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"190\" y=\"120\" width=\"20\" height=\"36\" fill=\"#f3f5f7\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"210\" y=\"120\" width=\"20\" height=\"36\" fill=\"#f3f5f7\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"230\" y=\"120\" width=\"20\" height=\"36\" fill=\"#f3f5f7\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"250\" y=\"120\" width=\"20\" height=\"36\" fill=\"#f3f5f7\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"270\" y=\"120\" width=\"20\" height=\"36\" fill=\"#f3f5f7\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"290\" y=\"120\" width=\"20\" height=\"36\" fill=\"#f3f5f7\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"310\" y=\"120\" width=\"20\" height=\"36\" fill=\"#f3f5f7\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"330\" y=\"120\" width=\"20\" height=\"36\" fill=\"#f3f5f7\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"350\" y=\"120\" width=\"20\" height=\"36\" fill=\"#f3f5f7\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"370\" y=\"120\" width=\"20\" height=\"36\" fill=\"#f3f5f7\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"390\" y=\"120\" width=\"20\" height=\"36\" fill=\"#f3f5f7\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"410\" y=\"120\" width=\"20\" height=\"36\" fill=\"#f3f5f7\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"430\" y=\"120\" width=\"20\" height=\"36\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"450\" y=\"120\" width=\"20\" height=\"36\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"470\" y=\"120\" width=\"20\" height=\"36\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"490\" y=\"120\" width=\"20\" height=\"36\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"510\" y=\"120\" width=\"20\" height=\"36\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"530\" y=\"120\" width=\"20\" height=\"36\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"550\" y=\"120\" width=\"20\" height=\"36\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"150\" y=\"30\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">3/7 = 9/21</text><text x=\"150\" y=\"177\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">1/3 = 7/21</text><polyline points=\"430,88 430,105 470,105 470,88\" fill=\"none\" stroke=\"#c2410c\" stroke-width=\"2\"/><text x=\"450\" y=\"127\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#c2410c\">2 units = $8/day</text><text x=\"150\" y=\"245\" font-family=\"Arial, sans-serif\" font-size=\"17\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">dark = spent; blue = saved; 1 unit = $4/day</text></g>",
        "alt": "Daily 21-part allowance bars compare nine saved Cleo units with seven saved Diana units; their two-unit difference is eight dollars per day."
      },
      "zh-Hans": {
        "viewBox": "0 0 720 300",
        "svg": "<g><text x=\"50\" y=\"75\" font-family=\"Arial, sans-serif\" font-size=\"18\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">克莱奥</text><rect x=\"150\" y=\"50\" width=\"20\" height=\"36\" fill=\"#f3f5f7\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"170\" y=\"50\" width=\"20\" height=\"36\" fill=\"#f3f5f7\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"190\" y=\"50\" width=\"20\" height=\"36\" fill=\"#f3f5f7\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"210\" y=\"50\" width=\"20\" height=\"36\" fill=\"#f3f5f7\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"230\" y=\"50\" width=\"20\" height=\"36\" fill=\"#f3f5f7\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"250\" y=\"50\" width=\"20\" height=\"36\" fill=\"#f3f5f7\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"270\" y=\"50\" width=\"20\" height=\"36\" fill=\"#f3f5f7\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"290\" y=\"50\" width=\"20\" height=\"36\" fill=\"#f3f5f7\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"310\" y=\"50\" width=\"20\" height=\"36\" fill=\"#f3f5f7\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"330\" y=\"50\" width=\"20\" height=\"36\" fill=\"#f3f5f7\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"350\" y=\"50\" width=\"20\" height=\"36\" fill=\"#f3f5f7\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"370\" y=\"50\" width=\"20\" height=\"36\" fill=\"#f3f5f7\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"390\" y=\"50\" width=\"20\" height=\"36\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"410\" y=\"50\" width=\"20\" height=\"36\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"430\" y=\"50\" width=\"20\" height=\"36\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"450\" y=\"50\" width=\"20\" height=\"36\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"470\" y=\"50\" width=\"20\" height=\"36\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"490\" y=\"50\" width=\"20\" height=\"36\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"510\" y=\"50\" width=\"20\" height=\"36\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"530\" y=\"50\" width=\"20\" height=\"36\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"550\" y=\"50\" width=\"20\" height=\"36\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"50\" y=\"145\" font-family=\"Arial, sans-serif\" font-size=\"18\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">戴安娜</text><rect x=\"150\" y=\"120\" width=\"20\" height=\"36\" fill=\"#f3f5f7\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"170\" y=\"120\" width=\"20\" height=\"36\" fill=\"#f3f5f7\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"190\" y=\"120\" width=\"20\" height=\"36\" fill=\"#f3f5f7\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"210\" y=\"120\" width=\"20\" height=\"36\" fill=\"#f3f5f7\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"230\" y=\"120\" width=\"20\" height=\"36\" fill=\"#f3f5f7\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"250\" y=\"120\" width=\"20\" height=\"36\" fill=\"#f3f5f7\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"270\" y=\"120\" width=\"20\" height=\"36\" fill=\"#f3f5f7\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"290\" y=\"120\" width=\"20\" height=\"36\" fill=\"#f3f5f7\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"310\" y=\"120\" width=\"20\" height=\"36\" fill=\"#f3f5f7\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"330\" y=\"120\" width=\"20\" height=\"36\" fill=\"#f3f5f7\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"350\" y=\"120\" width=\"20\" height=\"36\" fill=\"#f3f5f7\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"370\" y=\"120\" width=\"20\" height=\"36\" fill=\"#f3f5f7\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"390\" y=\"120\" width=\"20\" height=\"36\" fill=\"#f3f5f7\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"410\" y=\"120\" width=\"20\" height=\"36\" fill=\"#f3f5f7\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"430\" y=\"120\" width=\"20\" height=\"36\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"450\" y=\"120\" width=\"20\" height=\"36\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"470\" y=\"120\" width=\"20\" height=\"36\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"490\" y=\"120\" width=\"20\" height=\"36\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"510\" y=\"120\" width=\"20\" height=\"36\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"530\" y=\"120\" width=\"20\" height=\"36\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"550\" y=\"120\" width=\"20\" height=\"36\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"150\" y=\"30\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">3/7 = 9/21</text><text x=\"150\" y=\"177\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">1/3 = 7/21</text><polyline points=\"430,88 430,105 470,105 470,88\" fill=\"none\" stroke=\"#c2410c\" stroke-width=\"2\"/><text x=\"450\" y=\"127\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#c2410c\">2份 = 每天$8</text><text x=\"150\" y=\"245\" font-family=\"Arial, sans-serif\" font-size=\"17\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">深色=花费；蓝色=储蓄；1份=每天$4</text></g>",
        "alt": "每日21等份金额条比较克莱奥9份储蓄和戴安娜7份储蓄；相差2份即每天8美元。"
      }
    }
  },
  {
    "id": 92,
    "topic": "2-part Word Problems",
    "question": "A box of apples costs 2/7 the price of a box of oranges. There are 1/3 as many apples as oranges in 1 box. If there are 90 oranges in 1 box and an orange costs 70¢, (a) how much does a box of apples cost? (b) how many apples are there in 1 box?",
    "answer": "(a) $18; (b) 30 apples",
    "model": "unit-bar",
    "hint": "1st find the price of a box of oranges from 90 oranges. Then take 2/7 of that price; 1/3 of 90 gives the apple count.",
    "questionZh": "一箱苹果的价钱是一箱橙子价钱的2/7。1箱苹果中苹果的数量是1箱橙子中橙子数量的1/3。若1箱橙子有90个橙子，每个橙子70¢，(a) 一箱苹果多少钱？ (b) 1箱苹果有多少个苹果？",
    "hintZh": "先由90个橙子求一箱橙子的价格，再取该价格的2/7；90的1/3就是苹果数量。",
    "solution": {
      "en": {
        "strategy": "Find the orange box's price, take 2/7 of it, then take 1/3 of 90.",
        "steps": [
          {
            "title": "Find the cost of 90 oranges",
            "text": "Each orange costs 70¢. 90 × 70¢ = 6300¢. $1 = 100¢, so this is $63."
          },
          {
            "title": "Draw a model",
            "text": "A box of apples costs 2/7 of a box of oranges. Draw the oranges as 7 units and the apples as 2 units."
          },
          {
            "title": "Find the cost of a box of apples",
            "text": "7 units → $63. 1 unit → $63 ÷ 7 = $9. 2 units → 2 × $9 = $18."
          },
          {
            "title": "Find the number of apples",
            "text": "There are 1/3 as many apples as oranges. So split the 90 oranges into 3 equal parts. 90 ÷ 3 = 30 apples."
          },
          {
            "title": "Check",
            "text": "$18 ÷ 2 = $9 and $63 ÷ 7 = $9, so $18 is 2/7 of $63. 30 × 3 = 90, so 30 is 1/3 of 90."
          }
        ],
        "answerCheck": "(a) $18; (b) 30 apples"
      },
      "zh-Hans": {
        "strategy": "先求1箱橙子的价钱，再求它的2/7，最后求90个橙子的1/3。",
        "steps": [
          {
            "title": "求90个橙子的价钱",
            "text": "每个橙子70¢。90 × 70¢ = 6300¢。$1 = 100¢，所以是$63。"
          },
          {
            "title": "画线段图",
            "text": "1箱苹果的价钱是1箱橙子的2/7。把橙子画成7份，苹果画成2份。"
          },
          {
            "title": "求1箱苹果的价钱",
            "text": "7份 → $63。1份 → $63 ÷ 7 = $9。2份 → 2 × $9 = $18。"
          },
          {
            "title": "求苹果的个数",
            "text": "苹果的个数是橙子的1/3。所以把90个橙子平均分成3份。90 ÷ 3 = 30个苹果。"
          },
          {
            "title": "检查",
            "text": "$18 ÷ 2 = $9，$63 ÷ 7 = $9，所以$18是$63的2/7。30 × 3 = 90，所以30是90的1/3。"
          }
        ],
        "answerCheck": "所以(a)1箱苹果价钱是$18；(b)1箱有30个苹果。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 74,
      "sourceMethod": "Printed method: two independent ratio models handle box price and fruit count after pricing the orange box. Discrepancy: none observed against canonical data.",
      "en": {
        "viewBox": "0 0 720 300",
        "svg": "<g><text x=\"80\" y=\"35\" font-family=\"Arial, sans-serif\" font-size=\"18\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">Price model</text><text x=\"420\" y=\"35\" font-family=\"Arial, sans-serif\" font-size=\"18\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">Count model</text><text x=\"80\" y=\"76\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">apples</text><rect x=\"160\" y=\"52\" width=\"44\" height=\"37\" fill=\"#d7f0e2\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"182.0\" y=\"77\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">u</text><rect x=\"204\" y=\"52\" width=\"44\" height=\"37\" fill=\"#d7f0e2\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"226.0\" y=\"77\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">u</text><text x=\"80\" y=\"126\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">oranges</text><rect x=\"160\" y=\"102\" width=\"44\" height=\"37\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"182.0\" y=\"127\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">u</text><rect x=\"204\" y=\"102\" width=\"44\" height=\"37\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"226.0\" y=\"127\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">u</text><rect x=\"248\" y=\"102\" width=\"44\" height=\"37\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"270.0\" y=\"127\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">u</text><rect x=\"292\" y=\"102\" width=\"44\" height=\"37\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"314.0\" y=\"127\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">u</text><rect x=\"336\" y=\"102\" width=\"44\" height=\"37\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"358.0\" y=\"127\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">u</text><rect x=\"380\" y=\"102\" width=\"44\" height=\"37\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"402.0\" y=\"127\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">u</text><rect x=\"424\" y=\"102\" width=\"44\" height=\"37\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"446.0\" y=\"127\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">u</text><text x=\"315\" y=\"126\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-weight=\"700\" text-anchor=\"start\" fill=\"#c2410c\">$63</text><text x=\"420\" y=\"76\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">apples</text><rect x=\"500\" y=\"52\" width=\"70\" height=\"37\" fill=\"#d7f0e2\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"535.0\" y=\"77\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">1</text><text x=\"420\" y=\"126\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">oranges</text><rect x=\"500\" y=\"102\" width=\"70\" height=\"37\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"535.0\" y=\"127\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">1</text><rect x=\"570\" y=\"102\" width=\"70\" height=\"37\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"605.0\" y=\"127\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">1</text><rect x=\"640\" y=\"102\" width=\"70\" height=\"37\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"675.0\" y=\"127\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">1</text><text x=\"615\" y=\"126\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-weight=\"700\" text-anchor=\"start\" fill=\"#c2410c\">90</text><text x=\"80\" y=\"205\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">90 × 70¢ = 6300¢ = $63</text><text x=\"80\" y=\"250\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">$1 = 100¢</text></g>",
        "alt": "Paired models: a two-to-seven apple/orange box price bar labeled $63 for oranges, and a one-to-three count bar labeled 90 for oranges."
      },
      "zh-Hans": {
        "viewBox": "0 0 720 300",
        "svg": "<g><text x=\"80\" y=\"35\" font-family=\"Arial, sans-serif\" font-size=\"18\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">价钱模型</text><text x=\"420\" y=\"35\" font-family=\"Arial, sans-serif\" font-size=\"18\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">数量模型</text><text x=\"80\" y=\"76\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">苹果</text><rect x=\"160\" y=\"52\" width=\"44\" height=\"37\" fill=\"#d7f0e2\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"182.0\" y=\"77\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">份</text><rect x=\"204\" y=\"52\" width=\"44\" height=\"37\" fill=\"#d7f0e2\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"226.0\" y=\"77\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">份</text><text x=\"80\" y=\"126\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">橙子</text><rect x=\"160\" y=\"102\" width=\"44\" height=\"37\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"182.0\" y=\"127\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">份</text><rect x=\"204\" y=\"102\" width=\"44\" height=\"37\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"226.0\" y=\"127\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">份</text><rect x=\"248\" y=\"102\" width=\"44\" height=\"37\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"270.0\" y=\"127\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">份</text><rect x=\"292\" y=\"102\" width=\"44\" height=\"37\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"314.0\" y=\"127\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">份</text><rect x=\"336\" y=\"102\" width=\"44\" height=\"37\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"358.0\" y=\"127\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">份</text><rect x=\"380\" y=\"102\" width=\"44\" height=\"37\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"402.0\" y=\"127\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">份</text><rect x=\"424\" y=\"102\" width=\"44\" height=\"37\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"446.0\" y=\"127\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">份</text><text x=\"315\" y=\"126\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-weight=\"700\" text-anchor=\"start\" fill=\"#c2410c\">$63</text><text x=\"420\" y=\"76\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">苹果</text><rect x=\"500\" y=\"52\" width=\"70\" height=\"37\" fill=\"#d7f0e2\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"535.0\" y=\"77\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">1</text><text x=\"420\" y=\"126\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">橙子</text><rect x=\"500\" y=\"102\" width=\"70\" height=\"37\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"535.0\" y=\"127\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">1</text><rect x=\"570\" y=\"102\" width=\"70\" height=\"37\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"605.0\" y=\"127\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">1</text><rect x=\"640\" y=\"102\" width=\"70\" height=\"37\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"675.0\" y=\"127\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">1</text><text x=\"615\" y=\"126\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-weight=\"700\" text-anchor=\"start\" fill=\"#c2410c\">90</text><text x=\"80\" y=\"205\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">90 × 70¢ = 6300¢ = $63</text><text x=\"80\" y=\"250\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">$1 = 100¢</text></g>",
        "alt": "两个模型：苹果箱与橙子箱价钱为二比七，橙子箱标$63；数量为一比三，橙子箱标90。"
      }
    }
  },
  {
    "id": 93,
    "topic": "2-part Word Problems",
    "question": "Katherine and Leslie had a total of 140 sweets. When Leslie gave Katherine 1/4 of his sweets and Katherine ate 5 of her sweets, Katherine had 2 times as many sweets as Leslie. (a) How many sweets did Leslie have at 1st? (b) How many sweets did Katherine have at 1st?",
    "answer": "(a) 60 sweets; (b) 80 sweets",
    "model": "bar-change",
    "hint": "After the transfer and Katherine's 5 eaten sweets, compare their final amounts as 2 units and 1 unit. Account for the 5 separately.",
    "questionZh": "凯瑟琳和莱斯利共有140颗糖。莱斯利把自己糖的1/4给凯瑟琳，凯瑟琳又吃掉5颗糖后，凯瑟琳的糖是莱斯利的2倍。 (a) 莱斯利开始时有多少颗糖？ (b) 凯瑟琳开始时有多少颗糖？",
    "hintZh": "转移以及凯瑟琳吃掉5颗糖后，把2人最后的数量比较为2份和1份。5颗糖要另行考虑。",
    "solution": {
      "en": {
        "strategy": "Draw Leslie's sweets as 4 units, then use the 140 sweets to find 1 unit.",
        "steps": [
          {
            "title": "Draw Leslie's sweets",
            "text": "Leslie gave away 1/4 of his sweets. So draw his sweets as 4 units. He gave 1 unit and kept 3 units."
          },
          {
            "title": "Draw Katherine's sweets at the end",
            "text": "At the end, Katherine had 2 times as many as Leslie. 2 × 3 = 6 units."
          },
          {
            "title": "Work back for Katherine",
            "text": "Before eating, Katherine had 6 units and 5 sweets. Take away the 1 unit from Leslie. So she started with 5 units and 5 sweets."
          },
          {
            "title": "Find 1 unit",
            "text": "At the start they had 4 units + 5 units + 5 sweets = 140. 140 − 5 = 135, so 9 units → 135. 1 unit → 135 ÷ 9 = 15."
          },
          {
            "title": "Find their sweets at the start",
            "text": "Leslie had 4 units. 4 × 15 = 60 sweets. Katherine had 140 − 60 = 80 sweets."
          },
          {
            "title": "Check",
            "text": "Leslie gives 15, so he has 60 − 15 = 45. Katherine has 80 + 15 − 5 = 90. 90 = 2 × 45, which is correct."
          }
        ],
        "answerCheck": "(a) 60 sweets; (b) 80 sweets"
      },
      "zh-Hans": {
        "strategy": "把莱斯利的糖画成4份，表示出转移的糖，再用140颗糖求出1份。",
        "steps": [
          {
            "title": "画莱斯利的糖",
            "text": "莱斯利给出自己糖的1/4。所以把他的糖画成4份。他给出1份，留下3份。"
          },
          {
            "title": "画凯瑟琳最后的糖",
            "text": "最后凯瑟琳的糖是莱斯利的2倍。2 × 3 = 6份。"
          },
          {
            "title": "倒推凯瑟琳的糖",
            "text": "吃糖之前，凯瑟琳有6份再加5颗。减去莱斯利给的1份。所以她开始时有5份再加5颗。"
          },
          {
            "title": "求1份",
            "text": "开始时他们一共有4份 + 5份 + 5颗 = 140。140 − 5 = 135，所以9份 → 135。1份 → 135 ÷ 9 = 15。"
          },
          {
            "title": "求开始时的糖",
            "text": "莱斯利有4份。4 × 15 = 60颗。凯瑟琳有140 − 60 = 80颗。"
          },
          {
            "title": "检查",
            "text": "莱斯利给出15颗，剩60 − 15 = 45颗。凯瑟琳有80 + 15 − 5 = 90颗。90 = 2 × 45，正确。"
          }
        ],
        "answerCheck": "所以(a)莱斯利开始时有60颗糖；(b)凯瑟琳开始时有80颗糖。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 75,
      "sourceMethod": "Printed method: a transfer-and-consumption bar first removes the five eaten sweets, then uses the final 2:1 relation to value nine units and reverses Leslie's one-quarter transfer. Discrepancy: none observed against canonical data.",
      "en": {
        "viewBox": "0 0 720 300",
        "svg": "<g><text x=\"60\" y=\"75\" font-family=\"Arial, sans-serif\" font-size=\"18\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">Leslie, original</text><rect x=\"180\" y=\"50\" width=\"58\" height=\"42\" fill=\"#d7f0e2\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"209.0\" y=\"75\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">u</text><rect x=\"238\" y=\"50\" width=\"58\" height=\"42\" fill=\"#d7f0e2\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"267.0\" y=\"75\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">u</text><rect x=\"296\" y=\"50\" width=\"58\" height=\"42\" fill=\"#d7f0e2\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"325.0\" y=\"75\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">u</text><rect x=\"354\" y=\"50\" width=\"58\" height=\"42\" fill=\"#d7f0e2\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"383.0\" y=\"75\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">¼</text><line x1=\"354\" y1=\"50\" x2=\"354\" y2=\"92\" stroke=\"#c2410c\" stroke-width=\"2\" stroke-dasharray=\"5 4\"/><polyline points=\"383,71 455,71 455,120\" fill=\"none\" stroke=\"#c2410c\" stroke-width=\"2\"/><text x=\"470\" y=\"120\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"400\" text-anchor=\"start\" fill=\"#c2410c\">transfer ¼</text><text x=\"60\" y=\"165\" font-family=\"Arial, sans-serif\" font-size=\"18\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">After transfer</text><rect x=\"180\" y=\"140\" width=\"58\" height=\"42\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"209.0\" y=\"165\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">u</text><rect x=\"238\" y=\"140\" width=\"58\" height=\"42\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"267.0\" y=\"165\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">u</text><rect x=\"296\" y=\"140\" width=\"58\" height=\"42\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"325.0\" y=\"165\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">u</text><rect x=\"354\" y=\"140\" width=\"29\" height=\"42\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"368.5\" y=\"165\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">u</text><rect x=\"383\" y=\"140\" width=\"29\" height=\"42\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"397.5\" y=\"165\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">u</text><rect x=\"412\" y=\"140\" width=\"29\" height=\"42\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"426.5\" y=\"165\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">u</text><rect x=\"441\" y=\"140\" width=\"29\" height=\"42\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"455.5\" y=\"165\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">u</text><rect x=\"470\" y=\"140\" width=\"29\" height=\"42\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"484.5\" y=\"165\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">u</text><rect x=\"499\" y=\"140\" width=\"29\" height=\"42\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"513.5\" y=\"165\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">u</text><text x=\"60\" y=\"242\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">Leslie: 3 units</text><text x=\"354\" y=\"242\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">Katherine: 6 units</text><rect x=\"520\" y=\"205\" width=\"110\" height=\"38\" fill=\"#f5d1cf\" stroke=\"#c2410c\" stroke-width=\"2\"/><text x=\"575\" y=\"230\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">5 eaten</text><text x=\"60\" y=\"282\" font-family=\"Arial, sans-serif\" font-size=\"17\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">140 − 5 = 9 units; 1 unit = 15</text></g>",
        "alt": "Transfer model: one quarter of Leslie’s four original units moves to Katherine, then the final bars show three units to six with five sweets eaten separately."
      },
      "zh-Hans": {
        "viewBox": "0 0 720 300",
        "svg": "<g><text x=\"60\" y=\"75\" font-family=\"Arial, sans-serif\" font-size=\"18\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">莱斯利，原有</text><rect x=\"180\" y=\"50\" width=\"58\" height=\"42\" fill=\"#d7f0e2\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"209.0\" y=\"75\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">份</text><rect x=\"238\" y=\"50\" width=\"58\" height=\"42\" fill=\"#d7f0e2\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"267.0\" y=\"75\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">份</text><rect x=\"296\" y=\"50\" width=\"58\" height=\"42\" fill=\"#d7f0e2\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"325.0\" y=\"75\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">份</text><rect x=\"354\" y=\"50\" width=\"58\" height=\"42\" fill=\"#d7f0e2\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"383.0\" y=\"75\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">¼</text><line x1=\"354\" y1=\"50\" x2=\"354\" y2=\"92\" stroke=\"#c2410c\" stroke-width=\"2\" stroke-dasharray=\"5 4\"/><polyline points=\"383,71 455,71 455,120\" fill=\"none\" stroke=\"#c2410c\" stroke-width=\"2\"/><text x=\"470\" y=\"120\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"400\" text-anchor=\"start\" fill=\"#c2410c\">转出¼</text><text x=\"60\" y=\"165\" font-family=\"Arial, sans-serif\" font-size=\"18\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">转移后</text><rect x=\"180\" y=\"140\" width=\"58\" height=\"42\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"209.0\" y=\"165\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">份</text><rect x=\"238\" y=\"140\" width=\"58\" height=\"42\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"267.0\" y=\"165\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">份</text><rect x=\"296\" y=\"140\" width=\"58\" height=\"42\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"325.0\" y=\"165\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">份</text><rect x=\"354\" y=\"140\" width=\"29\" height=\"42\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"368.5\" y=\"165\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">份</text><rect x=\"383\" y=\"140\" width=\"29\" height=\"42\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"397.5\" y=\"165\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">份</text><rect x=\"412\" y=\"140\" width=\"29\" height=\"42\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"426.5\" y=\"165\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">份</text><rect x=\"441\" y=\"140\" width=\"29\" height=\"42\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"455.5\" y=\"165\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">份</text><rect x=\"470\" y=\"140\" width=\"29\" height=\"42\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"484.5\" y=\"165\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">份</text><rect x=\"499\" y=\"140\" width=\"29\" height=\"42\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"513.5\" y=\"165\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">份</text><text x=\"60\" y=\"242\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">莱斯利：3份</text><text x=\"354\" y=\"242\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">凯瑟琳：6份</text><rect x=\"520\" y=\"205\" width=\"110\" height=\"38\" fill=\"#f5d1cf\" stroke=\"#c2410c\" stroke-width=\"2\"/><text x=\"575\" y=\"230\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">吃掉5颗</text><text x=\"60\" y=\"282\" font-family=\"Arial, sans-serif\" font-size=\"17\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">140 − 5 = 9份；1份 = 15</text></g>",
        "alt": "转移模型：莱斯利原有四份中的四分之一转给凯瑟琳，最后显示三份对六份，另标吃掉5颗糖。"
      }
    }
  },
  {
    "id": 94,
    "topic": "2-part Word Problems",
    "question": "There were some pears and apples in a box. If 4 pears were taken out from the box, there would be an equal number of pears and apples in the box. If 7 pears were taken out from the box, there would be 4/5 as many pears as apples in the box. (a) How many apples were there in the box at 1st? (b) How many pears were there in the box at 1st?",
    "answer": "(a) 15 apples; (b) 19 pears",
    "model": "bar-change",
    "hint": "The 1st condition says the original number of pears is 4 more than apples. Substitute that relationship into the 2nd condition.",
    "questionZh": "一个盒子里有一些梨和苹果。若从盒子中取出4个梨，盒中梨和苹果数量相等。若取出7个梨，盒中梨的数量是苹果的4/5。 (a) 开始时有多少个苹果？ (b) 开始时有多少个梨？",
    "hintZh": "第1个条件表明原来梨的数量比苹果多4。把这个关系代入第2个条件。",
    "solution": {
      "en": {
        "strategy": "Compare the 2 ways of taking out pears to find 1 unit, then count.",
        "steps": [
          {
            "title": "Use the 1st condition",
            "text": "Taking out 4 pears makes the pears equal to the apples. So there are 4 more pears than apples."
          },
          {
            "title": "Draw a model",
            "text": "Taking out 7 pears leaves 4/5 as many pears as apples. Draw the apples as 5 units and those pears as 4 units."
          },
          {
            "title": "Find 1 unit",
            "text": "After taking out 4 pears, the pears are 5 units. After taking out 7, they are 4 units. So 7 − 4 = 3 pears make 1 unit. 1 unit → 3."
          },
          {
            "title": "Find the apples",
            "text": "The apples are 5 units. 5 × 3 = 15 apples."
          },
          {
            "title": "Find the pears",
            "text": "After taking out 7, the pears are 4 units. 4 × 3 = 12. Put the 7 back: 12 + 7 = 19 pears."
          },
          {
            "title": "Check",
            "text": "19 − 4 = 15, the same as the apples. 19 − 7 = 12, and 4/5 of 15 is 12, which is correct."
          }
        ],
        "answerCheck": "(a) 15 apples; (b) 19 pears"
      },
      "zh-Hans": {
        "strategy": "比较2种取出梨的情况求出1份，再数水果。",
        "steps": [
          {
            "title": "用第1个条件",
            "text": "取出4个梨后，梨和苹果一样多。所以梨比苹果多4个。"
          },
          {
            "title": "画线段图",
            "text": "取出7个梨后，梨是苹果的4/5。把苹果画成5份，这时的梨画成4份。"
          },
          {
            "title": "求1份",
            "text": "取出4个梨后，梨是5份。取出7个后，梨是4份。所以7 − 4 = 3个梨是1份。1份 → 3。"
          },
          {
            "title": "求苹果",
            "text": "苹果是5份。5 × 3 = 15个苹果。"
          },
          {
            "title": "求梨",
            "text": "取出7个后，梨是4份。4 × 3 = 12。把7个放回去：12 + 7 = 19个梨。"
          },
          {
            "title": "检查",
            "text": "19 − 4 = 15，和苹果一样多。19 − 7 = 12，15的4/5是12，正确。"
          }
        ],
        "answerCheck": "所以(a)开始时有15个苹果；(b)开始时有19个梨。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 75,
      "sourceMethod": "Printed method: two pear-versus-apple comparisons turn the removal amounts into a one-unit gap. Discrepancy: none observed against canonical data.",
      "en": {
        "viewBox": "0 0 720 300",
        "svg": "<g><text x=\"60\" y=\"40\" font-family=\"Arial, sans-serif\" font-size=\"18\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">State 1</text><text x=\"60\" y=\"80\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">pears</text><rect x=\"145\" y=\"55\" width=\"48\" height=\"36\" fill=\"#d7f0e2\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"169.0\" y=\"80\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">u</text><rect x=\"193\" y=\"55\" width=\"48\" height=\"36\" fill=\"#d7f0e2\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"217.0\" y=\"80\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">u</text><rect x=\"241\" y=\"55\" width=\"48\" height=\"36\" fill=\"#d7f0e2\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"265.0\" y=\"80\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">u</text><rect x=\"289\" y=\"55\" width=\"48\" height=\"36\" fill=\"#d7f0e2\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"313.0\" y=\"80\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">u</text><rect x=\"337\" y=\"55\" width=\"48\" height=\"36\" fill=\"#d7f0e2\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"361.0\" y=\"80\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">u</text><rect x=\"385\" y=\"55\" width=\"55\" height=\"36\" fill=\"#f5d1cf\" stroke=\"#c2410c\" stroke-width=\"2\"/><text x=\"412\" y=\"79\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#c2410c\">+4</text><text x=\"60\" y=\"126\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">apples</text><rect x=\"145\" y=\"101\" width=\"48\" height=\"36\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"169.0\" y=\"126\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">u</text><rect x=\"193\" y=\"101\" width=\"48\" height=\"36\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"217.0\" y=\"126\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">u</text><rect x=\"241\" y=\"101\" width=\"48\" height=\"36\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"265.0\" y=\"126\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">u</text><rect x=\"289\" y=\"101\" width=\"48\" height=\"36\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"313.0\" y=\"126\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">u</text><rect x=\"337\" y=\"101\" width=\"48\" height=\"36\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"361.0\" y=\"126\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">u</text><text x=\"60\" y=\"185\" font-family=\"Arial, sans-serif\" font-size=\"18\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">State 2</text><text x=\"60\" y=\"225\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">pears</text><rect x=\"145\" y=\"200\" width=\"48\" height=\"36\" fill=\"#d7f0e2\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"169.0\" y=\"225\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">u</text><rect x=\"193\" y=\"200\" width=\"48\" height=\"36\" fill=\"#d7f0e2\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"217.0\" y=\"225\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">u</text><rect x=\"241\" y=\"200\" width=\"48\" height=\"36\" fill=\"#d7f0e2\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"265.0\" y=\"225\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">u</text><rect x=\"289\" y=\"200\" width=\"48\" height=\"36\" fill=\"#d7f0e2\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"313.0\" y=\"225\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">u</text><rect x=\"337\" y=\"200\" width=\"55\" height=\"36\" fill=\"#f5d1cf\" stroke=\"#c2410c\" stroke-width=\"2\"/><text x=\"364\" y=\"224\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#c2410c\">−7</text><text x=\"60\" y=\"271\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">apples</text><rect x=\"145\" y=\"246\" width=\"48\" height=\"36\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"169.0\" y=\"271\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">u</text><rect x=\"193\" y=\"246\" width=\"48\" height=\"36\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"217.0\" y=\"271\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">u</text><rect x=\"241\" y=\"246\" width=\"48\" height=\"36\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"265.0\" y=\"271\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">u</text><rect x=\"289\" y=\"246\" width=\"48\" height=\"36\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"313.0\" y=\"271\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">u</text><rect x=\"337\" y=\"246\" width=\"48\" height=\"36\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"361.0\" y=\"271\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">u</text><text x=\"460\" y=\"215\" font-family=\"Arial, sans-serif\" font-size=\"18\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">7 − 4 = 1 unit = 3</text></g>",
        "alt": "Two comparison states: initially pears have a plus-four overhang; after removing seven pears, four pear units compare with five apple units."
      },
      "zh-Hans": {
        "viewBox": "0 0 720 300",
        "svg": "<g><text x=\"60\" y=\"40\" font-family=\"Arial, sans-serif\" font-size=\"18\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">情形1</text><text x=\"60\" y=\"80\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">梨</text><rect x=\"145\" y=\"55\" width=\"48\" height=\"36\" fill=\"#d7f0e2\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"169.0\" y=\"80\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">份</text><rect x=\"193\" y=\"55\" width=\"48\" height=\"36\" fill=\"#d7f0e2\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"217.0\" y=\"80\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">份</text><rect x=\"241\" y=\"55\" width=\"48\" height=\"36\" fill=\"#d7f0e2\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"265.0\" y=\"80\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">份</text><rect x=\"289\" y=\"55\" width=\"48\" height=\"36\" fill=\"#d7f0e2\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"313.0\" y=\"80\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">份</text><rect x=\"337\" y=\"55\" width=\"48\" height=\"36\" fill=\"#d7f0e2\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"361.0\" y=\"80\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">份</text><rect x=\"385\" y=\"55\" width=\"55\" height=\"36\" fill=\"#f5d1cf\" stroke=\"#c2410c\" stroke-width=\"2\"/><text x=\"412\" y=\"79\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#c2410c\">+4</text><text x=\"60\" y=\"126\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">苹果</text><rect x=\"145\" y=\"101\" width=\"48\" height=\"36\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"169.0\" y=\"126\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">份</text><rect x=\"193\" y=\"101\" width=\"48\" height=\"36\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"217.0\" y=\"126\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">份</text><rect x=\"241\" y=\"101\" width=\"48\" height=\"36\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"265.0\" y=\"126\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">份</text><rect x=\"289\" y=\"101\" width=\"48\" height=\"36\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"313.0\" y=\"126\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">份</text><rect x=\"337\" y=\"101\" width=\"48\" height=\"36\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"361.0\" y=\"126\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">份</text><text x=\"60\" y=\"185\" font-family=\"Arial, sans-serif\" font-size=\"18\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">情形2</text><text x=\"60\" y=\"225\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">梨</text><rect x=\"145\" y=\"200\" width=\"48\" height=\"36\" fill=\"#d7f0e2\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"169.0\" y=\"225\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">份</text><rect x=\"193\" y=\"200\" width=\"48\" height=\"36\" fill=\"#d7f0e2\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"217.0\" y=\"225\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">份</text><rect x=\"241\" y=\"200\" width=\"48\" height=\"36\" fill=\"#d7f0e2\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"265.0\" y=\"225\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">份</text><rect x=\"289\" y=\"200\" width=\"48\" height=\"36\" fill=\"#d7f0e2\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"313.0\" y=\"225\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">份</text><rect x=\"337\" y=\"200\" width=\"55\" height=\"36\" fill=\"#f5d1cf\" stroke=\"#c2410c\" stroke-width=\"2\"/><text x=\"364\" y=\"224\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#c2410c\">−7</text><text x=\"60\" y=\"271\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">苹果</text><rect x=\"145\" y=\"246\" width=\"48\" height=\"36\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"169.0\" y=\"271\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">份</text><rect x=\"193\" y=\"246\" width=\"48\" height=\"36\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"217.0\" y=\"271\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">份</text><rect x=\"241\" y=\"246\" width=\"48\" height=\"36\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"265.0\" y=\"271\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">份</text><rect x=\"289\" y=\"246\" width=\"48\" height=\"36\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"313.0\" y=\"271\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">份</text><rect x=\"337\" y=\"246\" width=\"48\" height=\"36\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"361.0\" y=\"271\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">份</text><text x=\"460\" y=\"215\" font-family=\"Arial, sans-serif\" font-size=\"18\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">7 − 4 = 1份 = 3</text></g>",
        "alt": "两个比较情形：原来梨多出4；取出7个梨后，4份梨与5份苹果比较。"
      }
    }
  },
  {
    "id": 95,
    "topic": "2-part Word Problems",
    "question": "There were some spectators at a tennis match. 1/3 of them belonged to the tennis club. 1/6 of those who did not belong to the club were adults and the rest were children. If there were 120 more children than adults who did not belong to the club, (a) how many people belonged to the tennis club? (b) how many spectators were there at the tennis match?",
    "answer": "(a) 90 people; (b) 270 spectators",
    "model": "unit-bar",
    "hint": "Among non-members, adults are 1 unit and children are 5 units. Use their 4-unit difference, then relate non-members to the 1/3 club members.",
    "questionZh": "一场网球比赛有一些观众。其中1/3属于网球俱乐部。不属于俱乐部的人中，1/6是成人，其余是儿童。若不属于俱乐部的儿童比成人多120人，(a) 有多少人属于网球俱乐部？ (b) 网球比赛有多少名观众？",
    "hintZh": "在非会员中，成人是1份，儿童是5份。利用相差的4份，再把非会员与占1/3的俱乐部会员联系起来。",
    "solution": {
      "en": {
        "strategy": "Draw 9 units, use the 120 more children to find 1 unit, then count.",
        "steps": [
          {
            "title": "Draw a model",
            "text": "1/3 = 3/9, so draw 9 units. The club is 3 units, so 6 units are not in the club."
          },
          {
            "title": "Split the non-members",
            "text": "1/6 of the 6 units are adults, so adults are 1 unit. Children are the other 5 units."
          },
          {
            "title": "Find 1 unit",
            "text": "Children are 5 − 1 = 4 units more than adults. 4 units → 120. 1 unit → 120 ÷ 4 = 30."
          },
          {
            "title": "Find the club members",
            "text": "The club is 3 units. 3 × 30 = 90 people."
          },
          {
            "title": "Find all the spectators",
            "text": "There are 9 units. 9 × 30 = 270 spectators."
          },
          {
            "title": "Check",
            "text": "1/3 of 270 is 90. Adults = 30 and children = 5 × 30 = 150. 150 − 30 = 120, which is correct."
          }
        ],
        "answerCheck": "(a) 90 people; (b) 270 spectators"
      },
      "zh-Hans": {
        "strategy": "把观众画成9份，用儿童多出的120人求出1份，再数人数。",
        "steps": [
          {
            "title": "画线段图",
            "text": "1/3 = 3/9，所以画9份。俱乐部是3份，所以6份不属于俱乐部。"
          },
          {
            "title": "分不属于俱乐部的人",
            "text": "6份的1/6是成人，所以成人是1份。儿童是另外的5份。"
          },
          {
            "title": "求1份",
            "text": "儿童比成人多5 − 1 = 4份。4份 → 120。1份 → 120 ÷ 4 = 30。"
          },
          {
            "title": "求俱乐部的人",
            "text": "俱乐部是3份。3 × 30 = 90人。"
          },
          {
            "title": "求观众总数",
            "text": "一共有9份。9 × 30 = 270名观众。"
          },
          {
            "title": "检查",
            "text": "270的1/3是90。成人 = 30，儿童 = 5 × 30 = 150。150 − 30 = 120，正确。"
          }
        ],
        "answerCheck": "所以(a)有90人属于网球俱乐部；(b)共有270名观众。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 76,
      "sourceMethod": "Printed method: a nine-unit spectator bar makes club members three units and non-members six, with the non-members internally split into one adult and five child units. Discrepancy: none observed against canonical data.",
      "en": {
        "viewBox": "0 0 720 300",
        "svg": "<g><rect x=\"80\" y=\"90\" width=\"55\" height=\"43\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"107.5\" y=\"115\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">club</text><rect x=\"135\" y=\"90\" width=\"55\" height=\"43\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"162.5\" y=\"115\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">club</text><rect x=\"190\" y=\"90\" width=\"55\" height=\"43\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"217.5\" y=\"115\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">club</text><rect x=\"245\" y=\"90\" width=\"55\" height=\"43\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"272.5\" y=\"115\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">adult</text><rect x=\"300\" y=\"90\" width=\"55\" height=\"43\" fill=\"#d7f0e2\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"327.5\" y=\"115\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">child</text><rect x=\"355\" y=\"90\" width=\"55\" height=\"43\" fill=\"#d7f0e2\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"382.5\" y=\"115\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">child</text><rect x=\"410\" y=\"90\" width=\"55\" height=\"43\" fill=\"#d7f0e2\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"437.5\" y=\"115\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">child</text><rect x=\"465\" y=\"90\" width=\"55\" height=\"43\" fill=\"#d7f0e2\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"492.5\" y=\"115\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">child</text><rect x=\"520\" y=\"90\" width=\"55\" height=\"43\" fill=\"#d7f0e2\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"547.5\" y=\"115\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">child</text><text x=\"80\" y=\"55\" font-family=\"Arial, sans-serif\" font-size=\"18\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">Spectators: 9 equal units</text><text x=\"80\" y=\"78\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"400\" text-anchor=\"start\" fill=\"#0b5cab\">1/3 = 3/9</text><polyline points=\"300,145 300,164 575,164 575,145\" fill=\"none\" stroke=\"#c2410c\" stroke-width=\"2\"/><text x=\"437\" y=\"187\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#c2410c\">children − adult = 4 units = 120</text><text x=\"80\" y=\"245\" font-family=\"Arial, sans-serif\" font-size=\"17\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">1 unit = 120 ÷ 4 = 30 people</text></g>",
        "alt": "Nine-unit spectator bar with three club units and six non-member units split into one adult and five child units."
      },
      "zh-Hans": {
        "viewBox": "0 0 720 300",
        "svg": "<g><rect x=\"80\" y=\"90\" width=\"55\" height=\"43\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"107.5\" y=\"115\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">俱乐部</text><rect x=\"135\" y=\"90\" width=\"55\" height=\"43\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"162.5\" y=\"115\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">俱乐部</text><rect x=\"190\" y=\"90\" width=\"55\" height=\"43\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"217.5\" y=\"115\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">俱乐部</text><rect x=\"245\" y=\"90\" width=\"55\" height=\"43\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"272.5\" y=\"115\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">成人</text><rect x=\"300\" y=\"90\" width=\"55\" height=\"43\" fill=\"#d7f0e2\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"327.5\" y=\"115\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">儿童</text><rect x=\"355\" y=\"90\" width=\"55\" height=\"43\" fill=\"#d7f0e2\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"382.5\" y=\"115\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">儿童</text><rect x=\"410\" y=\"90\" width=\"55\" height=\"43\" fill=\"#d7f0e2\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"437.5\" y=\"115\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">儿童</text><rect x=\"465\" y=\"90\" width=\"55\" height=\"43\" fill=\"#d7f0e2\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"492.5\" y=\"115\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">儿童</text><rect x=\"520\" y=\"90\" width=\"55\" height=\"43\" fill=\"#d7f0e2\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"547.5\" y=\"115\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">儿童</text><text x=\"80\" y=\"55\" font-family=\"Arial, sans-serif\" font-size=\"18\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">观众：9等份</text><text x=\"80\" y=\"78\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"400\" text-anchor=\"start\" fill=\"#0b5cab\">1/3 = 3/9</text><polyline points=\"300,145 300,164 575,164 575,145\" fill=\"none\" stroke=\"#c2410c\" stroke-width=\"2\"/><text x=\"437\" y=\"187\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#c2410c\">儿童比成人多4份 = 120</text><text x=\"80\" y=\"245\" font-family=\"Arial, sans-serif\" font-size=\"17\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">1份 = 120 ÷ 4 = 30人</text></g>",
        "alt": "九等份观众条，三份俱乐部会员，六份非会员再分为一份成人和五份儿童。"
      }
    }
  },
  {
    "id": 96,
    "topic": "2-part Word Problems",
    "question": "5 apples cost as much as 2 papayas. Mrs Lynch could buy 18 papayas. If she had bought 12 papayas, she would have $30 left. (a) How much did each papaya cost? (b) How much would 3 apples and 3 papayas cost?",
    "answer": "(a) $5; (b) $21",
    "model": "money-units",
    "hint": "The $30 left equals the price of 6 papayas. Then use 5 apples = 2 papayas to find the apple price.",
    "questionZh": "5个苹果的价钱等于2个木瓜的价钱。林奇太太的钱可以买18个木瓜。若她买12个木瓜，会剩$30。 (a) 每个木瓜多少钱？ (b) 3个苹果和3个木瓜共多少钱？",
    "hintZh": "剩下的$30等于6个木瓜的价钱。再利用5个苹果 = 2个木瓜，求苹果的价钱。",
    "solution": {
      "en": {
        "strategy": "Find the papaya price from the $30 left, then the apple price, then the cost.",
        "steps": [
          {
            "title": "Find the papayas not bought",
            "text": "Her money buys 18 papayas. She bought only 12. So the $30 left is the price of 18 − 12 = 6 papayas."
          },
          {
            "title": "Find the papaya price",
            "text": "6 papayas cost $30. So 1 papaya costs $30 ÷ 6 = $5."
          },
          {
            "title": "Find the apple price",
            "text": "5 apples cost as much as 2 papayas. 2 × $5 = $10. So 1 apple costs $10 ÷ 5 = $2."
          },
          {
            "title": "Find the cost of 3 of each",
            "text": "3 apples cost 3 × $2 = $6. 3 papayas cost 3 × $5 = $15. $6 + $15 = $21."
          },
          {
            "title": "Check",
            "text": "Her money is 18 × $5 = $90. 12 papayas cost $60, and $90 − $60 = $30. 5 apples cost $10, the same as 2 papayas."
          }
        ],
        "answerCheck": "(a) $5; (b) $21"
      },
      "zh-Hans": {
        "strategy": "先用剩下的$30求木瓜的价钱，再求苹果的价钱，最后求总价。",
        "steps": [
          {
            "title": "求没买的木瓜",
            "text": "她的钱能买18个木瓜，只买了12个。所以剩下的$30是18 − 12 = 6个木瓜的价钱。"
          },
          {
            "title": "求木瓜的价钱",
            "text": "6个木瓜$30。所以1个木瓜$30 ÷ 6 = $5。"
          },
          {
            "title": "求苹果的价钱",
            "text": "5个苹果的价钱等于2个木瓜。2 × $5 = $10。所以1个苹果$10 ÷ 5 = $2。"
          },
          {
            "title": "求3个苹果和3个木瓜的价钱",
            "text": "3个苹果3 × $2 = $6。3个木瓜3 × $5 = $15。$6 + $15 = $21。"
          },
          {
            "title": "检查",
            "text": "她的钱是18 × $5 = $90。12个木瓜$60，$90 − $60 = $30。5个苹果$10，等于2个木瓜的价钱。"
          }
        ],
        "answerCheck": "所以(a)每个木瓜是$5；(b)3个苹果和3个木瓜共$21。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 76,
      "sourceMethod": "Printed method: interpret the $30 remainder as the price of six omitted papayas, then apply a five-apples-equals-two-papayas exchange relation. Discrepancy: none observed against canonical data.",
      "en": {
        "viewBox": "0 0 720 300",
        "svg": "<g><text x=\"80\" y=\"50\" font-family=\"Arial, sans-serif\" font-size=\"18\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">Purchase capacity</text><rect x=\"80\" y=\"75\" width=\"24\" height=\"38\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"92.0\" y=\"100\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">P</text><rect x=\"104\" y=\"75\" width=\"24\" height=\"38\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"116.0\" y=\"100\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">P</text><rect x=\"128\" y=\"75\" width=\"24\" height=\"38\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"140.0\" y=\"100\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">P</text><rect x=\"152\" y=\"75\" width=\"24\" height=\"38\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"164.0\" y=\"100\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">P</text><rect x=\"176\" y=\"75\" width=\"24\" height=\"38\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"188.0\" y=\"100\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">P</text><rect x=\"200\" y=\"75\" width=\"24\" height=\"38\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"212.0\" y=\"100\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">P</text><rect x=\"224\" y=\"75\" width=\"24\" height=\"38\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"236.0\" y=\"100\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">P</text><rect x=\"248\" y=\"75\" width=\"24\" height=\"38\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"260.0\" y=\"100\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">P</text><rect x=\"272\" y=\"75\" width=\"24\" height=\"38\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"284.0\" y=\"100\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">P</text><rect x=\"296\" y=\"75\" width=\"24\" height=\"38\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"308.0\" y=\"100\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">P</text><rect x=\"320\" y=\"75\" width=\"24\" height=\"38\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"332.0\" y=\"100\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">P</text><rect x=\"344\" y=\"75\" width=\"24\" height=\"38\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"356.0\" y=\"100\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">P</text><rect x=\"368\" y=\"75\" width=\"24\" height=\"38\" fill=\"#f5d1cf\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"380.0\" y=\"100\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">P</text><rect x=\"392\" y=\"75\" width=\"24\" height=\"38\" fill=\"#f5d1cf\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"404.0\" y=\"100\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">P</text><rect x=\"416\" y=\"75\" width=\"24\" height=\"38\" fill=\"#f5d1cf\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"428.0\" y=\"100\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">P</text><rect x=\"440\" y=\"75\" width=\"24\" height=\"38\" fill=\"#f5d1cf\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"452.0\" y=\"100\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">P</text><rect x=\"464\" y=\"75\" width=\"24\" height=\"38\" fill=\"#f5d1cf\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"476.0\" y=\"100\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">P</text><rect x=\"488\" y=\"75\" width=\"24\" height=\"38\" fill=\"#f5d1cf\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"500.0\" y=\"100\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">P</text><text x=\"224\" y=\"142\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">12 papayas bought</text><polyline points=\"368,115 368,135 512,135 512,115\" fill=\"none\" stroke=\"#c2410c\" stroke-width=\"2\"/><text x=\"440\" y=\"158\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#c2410c\">6 papayas ↔ $30</text><text x=\"80\" y=\"205\" font-family=\"Arial, sans-serif\" font-size=\"18\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">Exchange relation</text><rect x=\"80\" y=\"225\" width=\"48\" height=\"38\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"104.0\" y=\"250\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">P</text><rect x=\"128\" y=\"225\" width=\"48\" height=\"38\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"152.0\" y=\"250\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">P</text><text x=\"198\" y=\"252\" font-family=\"Arial, sans-serif\" font-size=\"20\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">=</text><rect x=\"250\" y=\"225\" width=\"48\" height=\"38\" fill=\"#d7f0e2\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"274.0\" y=\"250\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">A</text><rect x=\"298\" y=\"225\" width=\"48\" height=\"38\" fill=\"#d7f0e2\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"322.0\" y=\"250\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">A</text><rect x=\"346\" y=\"225\" width=\"48\" height=\"38\" fill=\"#d7f0e2\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"370.0\" y=\"250\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">A</text><rect x=\"394\" y=\"225\" width=\"48\" height=\"38\" fill=\"#d7f0e2\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"418.0\" y=\"250\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">A</text><rect x=\"442\" y=\"225\" width=\"48\" height=\"38\" fill=\"#d7f0e2\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"466.0\" y=\"250\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">A</text><text x=\"530\" y=\"252\" font-family=\"Arial, sans-serif\" font-size=\"17\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">3 apples + 3 papayas</text></g>",
        "alt": "A strip distinguishes twelve purchased papayas from six papayas worth $30; below, two papaya tiles equal five apple tiles and the requested combination remains unevaluated."
      },
      "zh-Hans": {
        "viewBox": "0 0 720 300",
        "svg": "<g><text x=\"80\" y=\"50\" font-family=\"Arial, sans-serif\" font-size=\"18\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">可购买数量</text><rect x=\"80\" y=\"75\" width=\"24\" height=\"38\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"92.0\" y=\"100\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">木</text><rect x=\"104\" y=\"75\" width=\"24\" height=\"38\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"116.0\" y=\"100\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">木</text><rect x=\"128\" y=\"75\" width=\"24\" height=\"38\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"140.0\" y=\"100\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">木</text><rect x=\"152\" y=\"75\" width=\"24\" height=\"38\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"164.0\" y=\"100\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">木</text><rect x=\"176\" y=\"75\" width=\"24\" height=\"38\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"188.0\" y=\"100\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">木</text><rect x=\"200\" y=\"75\" width=\"24\" height=\"38\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"212.0\" y=\"100\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">木</text><rect x=\"224\" y=\"75\" width=\"24\" height=\"38\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"236.0\" y=\"100\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">木</text><rect x=\"248\" y=\"75\" width=\"24\" height=\"38\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"260.0\" y=\"100\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">木</text><rect x=\"272\" y=\"75\" width=\"24\" height=\"38\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"284.0\" y=\"100\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">木</text><rect x=\"296\" y=\"75\" width=\"24\" height=\"38\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"308.0\" y=\"100\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">木</text><rect x=\"320\" y=\"75\" width=\"24\" height=\"38\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"332.0\" y=\"100\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">木</text><rect x=\"344\" y=\"75\" width=\"24\" height=\"38\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"356.0\" y=\"100\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">木</text><rect x=\"368\" y=\"75\" width=\"24\" height=\"38\" fill=\"#f5d1cf\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"380.0\" y=\"100\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">木</text><rect x=\"392\" y=\"75\" width=\"24\" height=\"38\" fill=\"#f5d1cf\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"404.0\" y=\"100\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">木</text><rect x=\"416\" y=\"75\" width=\"24\" height=\"38\" fill=\"#f5d1cf\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"428.0\" y=\"100\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">木</text><rect x=\"440\" y=\"75\" width=\"24\" height=\"38\" fill=\"#f5d1cf\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"452.0\" y=\"100\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">木</text><rect x=\"464\" y=\"75\" width=\"24\" height=\"38\" fill=\"#f5d1cf\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"476.0\" y=\"100\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">木</text><rect x=\"488\" y=\"75\" width=\"24\" height=\"38\" fill=\"#f5d1cf\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"500.0\" y=\"100\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">木</text><text x=\"224\" y=\"142\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">买12个木瓜</text><polyline points=\"368,115 368,135 512,135 512,115\" fill=\"none\" stroke=\"#c2410c\" stroke-width=\"2\"/><text x=\"440\" y=\"158\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#c2410c\">6个木瓜 ↔ $30</text><text x=\"80\" y=\"205\" font-family=\"Arial, sans-serif\" font-size=\"18\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">兑换关系</text><rect x=\"80\" y=\"225\" width=\"48\" height=\"38\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"104.0\" y=\"250\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">木</text><rect x=\"128\" y=\"225\" width=\"48\" height=\"38\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"152.0\" y=\"250\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">木</text><text x=\"198\" y=\"252\" font-family=\"Arial, sans-serif\" font-size=\"20\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">=</text><rect x=\"250\" y=\"225\" width=\"48\" height=\"38\" fill=\"#d7f0e2\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"274.0\" y=\"250\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">苹</text><rect x=\"298\" y=\"225\" width=\"48\" height=\"38\" fill=\"#d7f0e2\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"322.0\" y=\"250\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">苹</text><rect x=\"346\" y=\"225\" width=\"48\" height=\"38\" fill=\"#d7f0e2\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"370.0\" y=\"250\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">苹</text><rect x=\"394\" y=\"225\" width=\"48\" height=\"38\" fill=\"#d7f0e2\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"418.0\" y=\"250\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">苹</text><rect x=\"442\" y=\"225\" width=\"48\" height=\"38\" fill=\"#d7f0e2\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"466.0\" y=\"250\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">苹</text><text x=\"530\" y=\"252\" font-family=\"Arial, sans-serif\" font-size=\"17\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">3个苹果 + 3个木瓜</text></g>",
        "alt": "数量条区分买到的12个木瓜和价值$30的6个木瓜；下方两个木瓜方块等于五个苹果方块，最后组合未求值。"
      }
    }
  },
  {
    "id": 97,
    "topic": "2-part Word Problems",
    "question": "Joey had some 20-cent and 10-cent coins. When she used 1/3 of them, she had $9.60 left. She used 1/2 as many 20-cent coins as 10-cent coins. (a) How many 20-cent coins did she use? (b) How many 10-cent coins did she use?",
    "answer": "(a) 12 twenty-cent coins; (b) 24 ten-cent coins",
    "model": "money-units",
    "hint": "If 1/3 was used, the $9.60 remaining is 2/3 of the total value. Find the amount used, then test the 1:2 coin-count ratio.",
    "questionZh": "乔伊有一些20分和10分硬币。她用掉其中的1/3后，还剩$9.60。她用掉的20分硬币数量是10分硬币数量的1/2。 (a) 她用了多少枚20分硬币？ (b) 她用了多少枚10分硬币？",
    "hintZh": "若用掉1/3，剩下的$9.60就是总价值的2/3。先求用掉的金额，再检验硬币枚数的1:2比例。",
    "solution": {
      "en": {
        "strategy": "Find the money Joey used, then guess and check the coins.",
        "steps": [
          {
            "title": "Draw a model",
            "text": "She used 1/3, so the $9.60 left is 2/3. Draw the money as 3 units. 2 units → $9.60."
          },
          {
            "title": "Find the money used",
            "text": "1 unit → $9.60 ÷ 2 = $4.80. She used 1 unit, so she used $4.80."
          },
          {
            "title": "Know the coin rule",
            "text": "She used 1/2 as many 20-cent coins as 10-cent coins. So there are 2 times as many 10-cent coins."
          },
          {
            "title": "Guess and check",
            "text": "Try 4 and 8 coins: 80¢ + 80¢ = $1.60, too little. Try 10 and 20: 200¢ + 200¢ = $4, too little. Try 12 and 24: 240¢ + 240¢ = $4.80."
          },
          {
            "title": "Check",
            "text": "12 × 20¢ = 240¢ and 24 × 10¢ = 240¢. Together they make 480¢ = $4.80. 24 is 2 times 12, which is correct."
          }
        ],
        "answerCheck": "(a) 12 20-cent coins; (b) 24 10-cent coins"
      },
      "zh-Hans": {
        "strategy": "先求乔伊用掉的钱，再用猜测检验法求硬币数。",
        "steps": [
          {
            "title": "画线段图",
            "text": "她用掉1/3，所以剩下的$9.60是2/3。把钱画成3份。2份 → $9.60。"
          },
          {
            "title": "求用掉的钱",
            "text": "1份 → $9.60 ÷ 2 = $4.80。她用掉1份，所以用掉$4.80。"
          },
          {
            "title": "找硬币的关系",
            "text": "她用的20分硬币数量是10分硬币的1/2。所以10分硬币是20分硬币的2倍。"
          },
          {
            "title": "猜测检验",
            "text": "试4枚和8枚：80¢ + 80¢ = $1.60，太少。试10枚和20枚：200¢ + 200¢ = $4，太少。试12枚和24枚：240¢ + 240¢ = $4.80。"
          },
          {
            "title": "检查",
            "text": "12 × 20¢ = 240¢，24 × 10¢ = 240¢。合起来480¢ = $4.80。24是12的2倍，正确。"
          }
        ],
        "answerCheck": "所以(a)用了12枚20分硬币；(b)用了24枚10分硬币。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 77,
      "sourceMethod": "Printed method: a thirds value bar obtains the amount used, then a guess-and-check table tests the one-to-two coin-count pattern. Discrepancy: none observed against canonical data.",
      "en": {
        "viewBox": "0 0 720 300",
        "svg": "<g><rect x=\"120\" y=\"65\" width=\"100\" height=\"44\" fill=\"#f5d1cf\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"170.0\" y=\"90\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">used</text><rect x=\"220\" y=\"65\" width=\"100\" height=\"44\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"270.0\" y=\"90\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">left</text><rect x=\"320\" y=\"65\" width=\"100\" height=\"44\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"370.0\" y=\"90\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">left</text><polyline points=\"220,115 220,134 420,134 420,115\" fill=\"none\" stroke=\"#0b5cab\" stroke-width=\"2\"/><text x=\"320\" y=\"156\" font-family=\"Arial, sans-serif\" font-size=\"17\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#0b5cab\">$9.60 = 2 thirds</text><text x=\"120\" y=\"205\" font-family=\"Arial, sans-serif\" font-size=\"17\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">used value: $9.60 ÷ 2 = $4.80</text><rect x=\"460\" y=\"55\" width=\"60\" height=\"44\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"490\" y=\"83\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">20¢</text><rect x=\"530\" y=\"55\" width=\"60\" height=\"44\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"560\" y=\"83\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">10¢</text><rect x=\"600\" y=\"55\" width=\"60\" height=\"44\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"630\" y=\"83\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">10¢</text><text x=\"560\" y=\"135\" font-family=\"Arial, sans-serif\" font-size=\"17\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">1 bundle = 40¢</text><text x=\"460\" y=\"190\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">guess &amp; check</text><rect x=\"460\" y=\"203\" width=\"200\" height=\"28\" fill=\"#f3f5f7\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"470\" y=\"223\" font-family=\"Arial, sans-serif\" font-size=\"14\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">20¢ : 10¢   4 : 8</text><rect x=\"460\" y=\"231\" width=\"200\" height=\"28\" fill=\"#f3f5f7\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"470\" y=\"251\" font-family=\"Arial, sans-serif\" font-size=\"14\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">20¢ : 10¢   10 : 20</text><rect x=\"460\" y=\"259\" width=\"200\" height=\"28\" fill=\"#ffffff\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"470\" y=\"280\" font-family=\"Arial, sans-serif\" font-size=\"14\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">20¢ : 10¢   ____ : ____</text></g>",
        "alt": "Three-part value bar shows the two remaining thirds worth $9.60, beside a 20¢-10¢-10¢ coin bundle and unfinished guess-check rows."
      },
      "zh-Hans": {
        "viewBox": "0 0 720 300",
        "svg": "<g><rect x=\"120\" y=\"65\" width=\"100\" height=\"44\" fill=\"#f5d1cf\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"170.0\" y=\"90\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">用掉</text><rect x=\"220\" y=\"65\" width=\"100\" height=\"44\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"270.0\" y=\"90\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">剩</text><rect x=\"320\" y=\"65\" width=\"100\" height=\"44\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"370.0\" y=\"90\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">剩</text><polyline points=\"220,115 220,134 420,134 420,115\" fill=\"none\" stroke=\"#0b5cab\" stroke-width=\"2\"/><text x=\"320\" y=\"156\" font-family=\"Arial, sans-serif\" font-size=\"17\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#0b5cab\">$9.60 = 2份</text><text x=\"120\" y=\"205\" font-family=\"Arial, sans-serif\" font-size=\"17\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">用掉金额：$9.60 ÷ 2 = $4.80</text><rect x=\"460\" y=\"55\" width=\"60\" height=\"44\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"490\" y=\"83\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">20¢</text><rect x=\"530\" y=\"55\" width=\"60\" height=\"44\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"560\" y=\"83\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">10¢</text><rect x=\"600\" y=\"55\" width=\"60\" height=\"44\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"630\" y=\"83\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">10¢</text><text x=\"560\" y=\"135\" font-family=\"Arial, sans-serif\" font-size=\"17\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">1组 = 40¢</text><text x=\"460\" y=\"190\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">试算</text><rect x=\"460\" y=\"203\" width=\"200\" height=\"28\" fill=\"#f3f5f7\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"470\" y=\"223\" font-family=\"Arial, sans-serif\" font-size=\"14\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">20¢ : 10¢   4 : 8</text><rect x=\"460\" y=\"231\" width=\"200\" height=\"28\" fill=\"#f3f5f7\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"470\" y=\"251\" font-family=\"Arial, sans-serif\" font-size=\"14\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">20¢ : 10¢   10 : 20</text><rect x=\"460\" y=\"259\" width=\"200\" height=\"28\" fill=\"#ffffff\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"470\" y=\"280\" font-family=\"Arial, sans-serif\" font-size=\"14\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">20¢ : 10¢   ____ : ____</text></g>",
        "alt": "三等份金额条显示剩下的两份值$9.60，旁边为20¢、10¢、10¢硬币组合和未完成的试算行。"
      }
    }
  },
  {
    "id": 98,
    "topic": "2-part Word Problems",
    "question": "James spent 1/5 of his money on a pair of shoes and 1/10 on a book. He saved 2/7 of the remaining money and the rest of the money was given to and shared equally among his 8 brothers. If each brother received $5, (a) how much money did James have at 1st? (b) how much money did James spend?",
    "answer": "(a) $80; (b) $24",
    "model": "fraction-of-remainder",
    "hint": "The brothers received $40 altogether. It is 5 equal parts of the money remaining after the 1st 2 purchases; use that to work back.",
    "questionZh": "詹姆斯把自己钱的1/5花在一双鞋上，1/10花在一本书上。他把剩余钱的2/7存起来，其余的钱给了8个兄弟并由他们平均分。若每个兄弟得到$5，(a) 詹姆斯开始时有多少钱？ (b) 詹姆斯花了多少钱？",
    "hintZh": "兄弟们一共得到$40。这是前2次购买后剩余钱的5等份；利用这一点倒推。",
    "solution": {
      "en": {
        "strategy": "Draw 10 units, use the brothers' $40 to find 1 unit, then find the amounts.",
        "steps": [
          {
            "title": "Find the brothers' money",
            "text": "8 brothers got $5 each. 8 × $5 = $40."
          },
          {
            "title": "Draw a model",
            "text": "1/5 = 2/10, so draw 10 units. The shoes are 2 units and the book is 1 unit. 7 units are left."
          },
          {
            "title": "Split the rest",
            "text": "He saved 2/7 of the 7 units, so 2 units. The brothers got the other 5 units."
          },
          {
            "title": "Find his money at the start",
            "text": "5 units → $40. 1 unit → $40 ÷ 5 = $8. He had 10 units, so 10 × $8 = $80."
          },
          {
            "title": "Find the money spent",
            "text": "He spent money on the shoes and the book: 2 + 1 = 3 units. 3 × $8 = $24."
          },
          {
            "title": "Check",
            "text": "Shoes $16 and book $8 make $24. $80 − $24 = $56 is left. 2/7 of $56 is $16 saved. $56 − $16 = $40, and $40 ÷ 8 = $5."
          }
        ],
        "answerCheck": "(a) $80; (b) $24"
      },
      "zh-Hans": {
        "strategy": "把他的钱画成10份，用兄弟们的$40求出1份，再求钱数。",
        "steps": [
          {
            "title": "求兄弟们得到的钱",
            "text": "8个兄弟每人得到$5。8 × $5 = $40。"
          },
          {
            "title": "画线段图",
            "text": "1/5 = 2/10，所以画10份。鞋是2份，书是1份。剩下7份。"
          },
          {
            "title": "分剩下的钱",
            "text": "他存下7份的2/7，就是2份。兄弟们得到另外的5份。"
          },
          {
            "title": "求开始时的钱",
            "text": "5份 → $40。1份 → $40 ÷ 5 = $8。他原来有10份，所以10 × $8 = $80。"
          },
          {
            "title": "求花掉的钱",
            "text": "他把钱花在鞋和书上：2 + 1 = 3份。3 × $8 = $24。"
          },
          {
            "title": "检查",
            "text": "鞋$16加书$8是$24。$80 − $24 = $56剩下。$56的2/7是$16，存起来。$56 − $16 = $40，$40 ÷ 8 = $5。"
          }
        ],
        "answerCheck": "所以(a)詹姆斯开始时有$80；(b)他花了$24。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 77,
      "sourceMethod": "Printed method: a ten-unit money bar combines the first two expenses and partitions the seven-unit remainder into savings and the brothers' share. Discrepancy: none observed against canonical data.",
      "en": {
        "viewBox": "0 0 720 300",
        "svg": "<g><rect x=\"80\" y=\"85\" width=\"53\" height=\"44\" fill=\"#f5d1cf\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"133\" y=\"85\" width=\"53\" height=\"44\" fill=\"#f5d1cf\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"186\" y=\"85\" width=\"53\" height=\"44\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"239\" y=\"85\" width=\"53\" height=\"44\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"292\" y=\"85\" width=\"53\" height=\"44\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"345\" y=\"85\" width=\"53\" height=\"44\" fill=\"#d7f0e2\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"398\" y=\"85\" width=\"53\" height=\"44\" fill=\"#d7f0e2\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"451\" y=\"85\" width=\"53\" height=\"44\" fill=\"#d7f0e2\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"504\" y=\"85\" width=\"53\" height=\"44\" fill=\"#d7f0e2\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"557\" y=\"85\" width=\"53\" height=\"44\" fill=\"#d7f0e2\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"80\" y=\"50\" font-family=\"Arial, sans-serif\" font-size=\"18\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">All money: 10 equal units</text><text x=\"80\" y=\"78\" font-family=\"Arial, sans-serif\" font-size=\"14\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">shoes: 2</text><text x=\"188\" y=\"78\" font-family=\"Arial, sans-serif\" font-size=\"14\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">book: 1</text><text x=\"250\" y=\"78\" font-family=\"Arial, sans-serif\" font-size=\"14\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">saved: 2</text><text x=\"388\" y=\"78\" font-family=\"Arial, sans-serif\" font-size=\"14\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">8 brothers: 5</text><polyline points=\"345,145 345,165 610,165 610,145\" fill=\"none\" stroke=\"#0b5cab\" stroke-width=\"2\"/><text x=\"477\" y=\"187\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#0b5cab\">8 × $5 = $40</text><text x=\"80\" y=\"245\" font-family=\"Arial, sans-serif\" font-size=\"17\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">5 units = $40; 1 unit = $8</text></g>",
        "alt": "Ten-unit allocation bar: two shoe units, one book unit, two saved units, and five units shared by eight brothers for $40."
      },
      "zh-Hans": {
        "viewBox": "0 0 720 300",
        "svg": "<g><rect x=\"80\" y=\"85\" width=\"53\" height=\"44\" fill=\"#f5d1cf\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"133\" y=\"85\" width=\"53\" height=\"44\" fill=\"#f5d1cf\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"186\" y=\"85\" width=\"53\" height=\"44\" fill=\"#f5e6b8\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"239\" y=\"85\" width=\"53\" height=\"44\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"292\" y=\"85\" width=\"53\" height=\"44\" fill=\"#cfe8ff\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"345\" y=\"85\" width=\"53\" height=\"44\" fill=\"#d7f0e2\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"398\" y=\"85\" width=\"53\" height=\"44\" fill=\"#d7f0e2\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"451\" y=\"85\" width=\"53\" height=\"44\" fill=\"#d7f0e2\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"504\" y=\"85\" width=\"53\" height=\"44\" fill=\"#d7f0e2\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"557\" y=\"85\" width=\"53\" height=\"44\" fill=\"#d7f0e2\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"80\" y=\"50\" font-family=\"Arial, sans-serif\" font-size=\"18\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">全部钱：10等份</text><text x=\"80\" y=\"78\" font-family=\"Arial, sans-serif\" font-size=\"14\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">鞋：2份</text><text x=\"188\" y=\"78\" font-family=\"Arial, sans-serif\" font-size=\"14\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">书：1份</text><text x=\"250\" y=\"78\" font-family=\"Arial, sans-serif\" font-size=\"14\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">储蓄：2份</text><text x=\"388\" y=\"78\" font-family=\"Arial, sans-serif\" font-size=\"14\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">8个兄弟：5份</text><polyline points=\"345,145 345,165 610,165 610,145\" fill=\"none\" stroke=\"#0b5cab\" stroke-width=\"2\"/><text x=\"477\" y=\"187\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#0b5cab\">8 × $5 = $40</text><text x=\"80\" y=\"245\" font-family=\"Arial, sans-serif\" font-size=\"17\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">5份 = $40；1份 = $8</text></g>",
        "alt": "十等份分配条：两份鞋、一份书、两份储蓄及给八个兄弟的五份共$40。"
      }
    }
  },
  {
    "id": 99,
    "topic": "2-part Word Problems",
    "question": "Vivian and her brother had some money. After spending 2/5 of his money, her brother had $78 left. Vivian spent 1/3 of her money and had the same amount of money left as her brother. (a) How much money did Vivian have at 1st? (b) How much money did Vivian’s brother have at 1st?",
    "answer": "(a) $117; (b) $130",
    "model": "fraction-of-remainder",
    "hint": "Vivian's $78 is 2/3 of her starting money, while her brother's $78 is 3/5 of his starting money.",
    "questionZh": "薇薇安和哥哥有一些钱。哥哥花掉自己钱的2/5后，还剩$78。薇薇安花掉自己钱的1/3后，剩下的钱与哥哥相同。 (a) 薇薇安开始时有多少钱？ (b) 薇薇安的哥哥开始时有多少钱？",
    "hintZh": "薇薇安的$78是她开始时钱的2/3，而哥哥的$78是他开始时钱的3/5。",
    "solution": {
      "en": {
        "strategy": "Use the $78 left to find each person's money at the start.",
        "steps": [
          {
            "title": "Draw Vivian's model",
            "text": "Vivian spent 1/3, so draw her money as 3 units. She has 2 units left, which is $78."
          },
          {
            "title": "Find Vivian's money",
            "text": "1 unit → $78 ÷ 2 = $39. 3 units → 3 × $39 = $117."
          },
          {
            "title": "Draw her brother's model",
            "text": "Her brother spent 2/5, so draw his money as 5 units. He has 3 units left, which is also $78."
          },
          {
            "title": "Find her brother's money",
            "text": "1 unit → $78 ÷ 3 = $26. 5 units → 5 × $26 = $130."
          },
          {
            "title": "Check",
            "text": "1/3 of $117 is $39, and $117 − $39 = $78. 2/5 of $130 is $52, and $130 − $52 = $78. They have the same left."
          }
        ],
        "answerCheck": "(a) $117; (b) $130"
      },
      "zh-Hans": {
        "strategy": "用剩下的$78分别求出每人的1份，再求他们开始时的钱。",
        "steps": [
          {
            "title": "画薇薇安的线段图",
            "text": "薇薇安花掉1/3，所以把她的钱画成3份。她剩下2份，是$78。"
          },
          {
            "title": "求薇薇安的钱",
            "text": "1份 → $78 ÷ 2 = $39。3份 → 3 × $39 = $117。"
          },
          {
            "title": "画哥哥的线段图",
            "text": "哥哥花掉2/5，所以把他的钱画成5份。他剩下3份，也是$78。"
          },
          {
            "title": "求哥哥的钱",
            "text": "1份 → $78 ÷ 3 = $26。5份 → 5 × $26 = $130。"
          },
          {
            "title": "检查",
            "text": "$117的1/3是$39，$117 − $39 = $78。$130的2/5是$52，$130 − $52 = $78。2人剩下的钱相同。"
          }
        ],
        "answerCheck": "所以(a)薇薇安开始时有$117；(b)她哥哥开始时有$130。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 78,
      "sourceMethod": "Printed method: two unequal-unit fraction bars share the same $78 remainder; each person's original bar is reconstructed from their own remaining fraction. Discrepancy: none observed against canonical data.",
      "en": {
        "viewBox": "0 0 720 300",
        "svg": "<g><text x=\"65\" y=\"75\" font-family=\"Arial, sans-serif\" font-size=\"18\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">Brother</text><rect x=\"160\" y=\"50\" width=\"66\" height=\"42\" fill=\"#f5d1cf\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"193.0\" y=\"75\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">spent</text><rect x=\"226\" y=\"50\" width=\"66\" height=\"42\" fill=\"#f5d1cf\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"259.0\" y=\"75\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">spent</text><rect x=\"292\" y=\"50\" width=\"66\" height=\"42\" fill=\"#ffffff\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"325.0\" y=\"75\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">left</text><rect x=\"358\" y=\"50\" width=\"66\" height=\"42\" fill=\"#ffffff\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"391.0\" y=\"75\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">left</text><rect x=\"424\" y=\"50\" width=\"66\" height=\"42\" fill=\"#ffffff\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"457.0\" y=\"75\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">left</text><text x=\"65\" y=\"160\" font-family=\"Arial, sans-serif\" font-size=\"18\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">Vivian</text><rect x=\"160\" y=\"135\" width=\"99\" height=\"42\" fill=\"#f5d1cf\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"209.5\" y=\"160\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">spent</text><rect x=\"259\" y=\"135\" width=\"99\" height=\"42\" fill=\"#ffffff\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"308.5\" y=\"160\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">left</text><rect x=\"358\" y=\"135\" width=\"99\" height=\"42\" fill=\"#ffffff\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"407.5\" y=\"160\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">left</text><polyline points=\"292,92 292,110 490,110 490,92\" fill=\"none\" stroke=\"#0b5cab\" stroke-width=\"2\"/><text x=\"391\" y=\"130\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#0b5cab\">$78 left</text><polyline points=\"259,177 259,195 457,195 457,177\" fill=\"none\" stroke=\"#0b5cab\" stroke-width=\"2\"/><text x=\"358\" y=\"216\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#0b5cab\">$78 left</text><text x=\"160\" y=\"258\" font-family=\"Arial, sans-serif\" font-size=\"17\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">Brother: 3 parts = $78   |   Vivian: 2 parts = $78</text></g>",
        "alt": "Matched $78 remainders: the brother has three of five parts left, while Vivian has two of three parts left."
      },
      "zh-Hans": {
        "viewBox": "0 0 720 300",
        "svg": "<g><text x=\"65\" y=\"75\" font-family=\"Arial, sans-serif\" font-size=\"18\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">哥哥</text><rect x=\"160\" y=\"50\" width=\"66\" height=\"42\" fill=\"#f5d1cf\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"193.0\" y=\"75\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">花</text><rect x=\"226\" y=\"50\" width=\"66\" height=\"42\" fill=\"#f5d1cf\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"259.0\" y=\"75\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">花</text><rect x=\"292\" y=\"50\" width=\"66\" height=\"42\" fill=\"#ffffff\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"325.0\" y=\"75\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">余</text><rect x=\"358\" y=\"50\" width=\"66\" height=\"42\" fill=\"#ffffff\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"391.0\" y=\"75\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">余</text><rect x=\"424\" y=\"50\" width=\"66\" height=\"42\" fill=\"#ffffff\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"457.0\" y=\"75\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">余</text><text x=\"65\" y=\"160\" font-family=\"Arial, sans-serif\" font-size=\"18\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">薇薇安</text><rect x=\"160\" y=\"135\" width=\"99\" height=\"42\" fill=\"#f5d1cf\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"209.5\" y=\"160\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">花</text><rect x=\"259\" y=\"135\" width=\"99\" height=\"42\" fill=\"#ffffff\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"308.5\" y=\"160\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">余</text><rect x=\"358\" y=\"135\" width=\"99\" height=\"42\" fill=\"#ffffff\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"407.5\" y=\"160\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">余</text><polyline points=\"292,92 292,110 490,110 490,92\" fill=\"none\" stroke=\"#0b5cab\" stroke-width=\"2\"/><text x=\"391\" y=\"130\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#0b5cab\">剩$78</text><polyline points=\"259,177 259,195 457,195 457,177\" fill=\"none\" stroke=\"#0b5cab\" stroke-width=\"2\"/><text x=\"358\" y=\"216\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#0b5cab\">剩$78</text><text x=\"160\" y=\"258\" font-family=\"Arial, sans-serif\" font-size=\"17\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">哥哥：3份 = $78   |   薇薇安：2份 = $78</text></g>",
        "alt": "匹配的$78余数：哥哥五份中剩三份，薇薇安三份中剩两份。"
      }
    }
  },
  {
    "id": 100,
    "topic": "2-part Word Problems",
    "question": "A piece of wire is cut into 2 equal pieces. 1 piece is bent to form 2 similar squares with sides 12 cm. The other piece is bent into 3 similar rectangles, each with a breadth of 6 cm. (a) Find the length of the piece of wire at 1st. (b) Find the area of each rectangle.",
    "answer": "(a) 192 cm; (b) 60 cm²",
    "model": "geometry",
    "hint": "2 squares with sides of 12 cm use 96 cm of wire. That is 1/2 of the original wire, and it is also the wire used for the 3 rectangles.",
    "questionZh": "一根铁丝被剪成2段相等的长度。其中1段弯成2个边长12 cm的相同正方形；另一段弯成3个相同长方形，每个长方形的宽是6 cm。 (a) 求这根铁丝开始时的长度。 (b) 求每个长方形的面积。",
    "hintZh": "2个边长12 cm的正方形用去96 cm铁丝。这是原来铁丝的1/2，也等于3个长方形所用的铁丝。",
    "solution": {
      "en": {
        "strategy": "Find the wire for the squares, then the whole wire, then the rectangles.",
        "steps": [
          {
            "title": "Find the wire for 1 square",
            "text": "A square has 4 sides of 12 cm. 4 × 12 = 48 cm."
          },
          {
            "title": "Find the whole wire",
            "text": "2 squares use 2 × 48 = 96 cm. This is 1 of 2 equal pieces. So the wire was 2 × 96 = 192 cm."
          },
          {
            "title": "Find each rectangle's perimeter",
            "text": "The other piece is also 96 cm. It makes 3 rectangles. 96 ÷ 3 = 32 cm each."
          },
          {
            "title": "Find each rectangle's length",
            "text": "Take away the 2 breadths: 32 − 6 − 6 = 20 cm. That is 2 lengths, so 1 length is 20 ÷ 2 = 10 cm."
          },
          {
            "title": "Find the area",
            "text": "Area = length × breadth. 10 × 6 = 60 cm²."
          },
          {
            "title": "Check",
            "text": "1 rectangle's perimeter is 10 + 6 + 10 + 6 = 32 cm. 3 × 32 = 96 cm, and 96 + 96 = 192 cm, which is correct."
          }
        ],
        "answerCheck": "(a) 192 cm; (b) 60 cm²"
      },
      "zh-Hans": {
        "strategy": "先求2个正方形用的铁丝，再求整根铁丝，最后用另一段求长方形。",
        "steps": [
          {
            "title": "求1个正方形用的铁丝",
            "text": "正方形有4条12 cm的边。4 × 12 = 48 cm。"
          },
          {
            "title": "求整根铁丝",
            "text": "2个正方形用2 × 48 = 96 cm。这是2段相等铁丝中的1段。所以整根铁丝是2 × 96 = 192 cm。"
          },
          {
            "title": "求每个长方形的周长",
            "text": "另一段也是96 cm。它弯成3个长方形。96 ÷ 3 = 32 cm。"
          },
          {
            "title": "求每个长方形的长",
            "text": "减去2条宽：32 − 6 − 6 = 20 cm。这是2条长，所以1条长是20 ÷ 2 = 10 cm。"
          },
          {
            "title": "求面积",
            "text": "面积 = 长 × 宽。10 × 6 = 60 cm²。"
          },
          {
            "title": "检查",
            "text": "1个长方形的周长是10 + 6 + 10 + 6 = 32 cm。3 × 32 = 96 cm，96 + 96 = 192 cm，正确。"
          }
        ],
        "answerCheck": "所以(a)原铁丝长192 cm；(b)每个长方形的面积是60 cm²。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 78,
      "sourceMethod": "Printed method: diagrams of two squares and three rectangles convert the equal half-wire pieces into perimeters; the rectangle length follows by removing its two breadths from its perimeter. Discrepancy: none observed against canonical data.",
      "en": {
        "viewBox": "0 0 720 300",
        "svg": "<g><rect x=\"70\" y=\"65\" width=\"85\" height=\"85\" fill=\"#ffffff\" stroke=\"#0b5cab\" stroke-width=\"3\"/><rect x=\"185\" y=\"65\" width=\"85\" height=\"85\" fill=\"#ffffff\" stroke=\"#0b5cab\" stroke-width=\"3\"/><text x=\"112\" y=\"55\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">12 cm</text><text x=\"227\" y=\"55\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">12 cm</text><text x=\"70\" y=\"185\" font-family=\"Arial, sans-serif\" font-size=\"17\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">each square perimeter = 4 × 12 = 48 cm</text><polyline points=\"130,200 130,218 335,218 335,200\" fill=\"none\" stroke=\"#0b5cab\" stroke-width=\"2\"/><text x=\"232\" y=\"242\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#0b5cab\">one half-wire = 96 cm</text><rect x=\"415\" y=\"60\" width=\"130\" height=\"60\" fill=\"#f3f5f7\" stroke=\"#243447\" stroke-width=\"3\"/><rect x=\"415\" y=\"140\" width=\"130\" height=\"60\" fill=\"#f3f5f7\" stroke=\"#243447\" stroke-width=\"3\"/><rect x=\"415\" y=\"220\" width=\"130\" height=\"60\" fill=\"#f3f5f7\" stroke=\"#243447\" stroke-width=\"3\"/><text x=\"555\" y=\"98\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">breadth 6 cm</text><text x=\"555\" y=\"178\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">breadth 6 cm</text><text x=\"555\" y=\"258\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">breadth 6 cm</text><text x=\"415\" y=\"35\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">3 identical rectangles</text><text x=\"410\" y=\"298\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">each perimeter: 32 − 6 − 6, then ÷ 2</text></g>",
        "alt": "Two 12 cm squares form one half-wire of 96 cm; the matching half makes three identical rectangles of breadth 6 cm, each with perimeter decomposition shown."
      },
      "zh-Hans": {
        "viewBox": "0 0 720 300",
        "svg": "<g><rect x=\"70\" y=\"65\" width=\"85\" height=\"85\" fill=\"#ffffff\" stroke=\"#0b5cab\" stroke-width=\"3\"/><rect x=\"185\" y=\"65\" width=\"85\" height=\"85\" fill=\"#ffffff\" stroke=\"#0b5cab\" stroke-width=\"3\"/><text x=\"112\" y=\"55\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">12 cm</text><text x=\"227\" y=\"55\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">12 cm</text><text x=\"70\" y=\"185\" font-family=\"Arial, sans-serif\" font-size=\"17\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">每个正方形周长 = 4 × 12 = 48 cm</text><polyline points=\"130,200 130,218 335,218 335,200\" fill=\"none\" stroke=\"#0b5cab\" stroke-width=\"2\"/><text x=\"232\" y=\"242\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#0b5cab\">一半铁丝 = 96 cm</text><rect x=\"415\" y=\"60\" width=\"130\" height=\"60\" fill=\"#f3f5f7\" stroke=\"#243447\" stroke-width=\"3\"/><rect x=\"415\" y=\"140\" width=\"130\" height=\"60\" fill=\"#f3f5f7\" stroke=\"#243447\" stroke-width=\"3\"/><rect x=\"415\" y=\"220\" width=\"130\" height=\"60\" fill=\"#f3f5f7\" stroke=\"#243447\" stroke-width=\"3\"/><text x=\"555\" y=\"98\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">宽 6 cm</text><text x=\"555\" y=\"178\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">宽 6 cm</text><text x=\"555\" y=\"258\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">宽 6 cm</text><text x=\"415\" y=\"35\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">3个相同长方形</text><text x=\"410\" y=\"298\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">每个周长：32 − 6 − 6，再 ÷ 2</text></g>",
        "alt": "两个边长12 cm的正方形用去一半铁丝96 cm；相同的另一半围成三个宽6 cm的相同长方形，并标出周长分解。"
      }
    }
  },
  {
    "id": 101,
    "topic": "2-part Word Problems",
    "question": "The figure shows 3 identical rectangles arranged in a step pattern, so each rectangle overlaps the next rectangle in a corner square. The shaded areas where the rectangles overlap are squares of 25 cm² each. Each rectangle is 13 cm by 9 cm. (a) Find the perimeter of the whole figure. (b) Find the total area of the unshaded parts.",
    "answer": "(a) 92 cm; (b) 251 cm²",
    "model": "geometry",
    "hint": "Each overlap square is 5 cm by 5 cm. For (a), the 3 rectangles have 132 cm of edge in total and each overlap hides 20 cm of it. For (b), the middle rectangle loses 2 overlap squares, each end rectangle only 1.",
    "questionZh": "图中3个完全相同的长方形排成阶梯状，每个长方形与下一个长方形在一个角上的正方形处重叠。长方形重叠的阴影区域各是面积25 cm²的正方形。每个长方形是13 cm × 9 cm。 (a) 求整个图形的周长。 (b) 求未阴影部分的总面积。",
    "hintZh": "每个重叠正方形是5 cm × 5 cm。第(a)问：3个长方形的边长共132 cm，每处重叠会遮住其中20 cm。第(b)问：中间的长方形减去2个重叠正方形，两端的长方形各只减1个。",
    "solution": {
      "en": {
        "strategy": "Find the overlap square's side, fill in the lengths, then add edges and areas.",
        "steps": [
          {
            "title": "Find the side of each square",
            "text": "Each overlap square is 25 cm². 5 × 5 = 25, so each side is 5 cm."
          },
          {
            "title": "Find the missing lengths",
            "text": "Each rectangle is 13 cm by 9 cm. Beside an overlap square, 13 − 5 = 8 cm and 9 − 5 = 4 cm show."
          },
          {
            "title": "Find the perimeter",
            "text": "Go round the whole figure and add each edge. 13 + 9 + 8 + 4 + 8 + 4 + 13 + 9 + 8 + 4 + 8 + 4 = 92 cm."
          },
          {
            "title": "Find each rectangle's area",
            "text": "Area = length × breadth. 13 × 9 = 117 cm²."
          },
          {
            "title": "Find the unshaded area",
            "text": "Each end rectangle loses 1 square: 117 − 25 = 92 cm². The middle rectangle loses 2 squares: 117 − 25 − 25 = 67 cm². 92 + 67 + 92 = 251 cm²."
          },
          {
            "title": "Check",
            "text": "3 rectangles are 3 × 117 = 351 cm². Each of the 2 squares sits in 2 rectangles. So take away 4 × 25 = 100 cm². 351 − 100 = 251 cm², which is correct."
          }
        ],
        "answerCheck": "(a) 92 cm; (b) 251 cm²"
      },
      "zh-Hans": {
        "strategy": "先求每个重叠正方形的边长，补上缺少的长度，再把边和面积加起来。",
        "steps": [
          {
            "title": "求每个正方形的边长",
            "text": "每个重叠正方形的面积是25 cm²。5 × 5 = 25，所以边长是5 cm。"
          },
          {
            "title": "求缺少的长度",
            "text": "每个长方形是13 cm × 9 cm。在重叠正方形旁边，露出13 − 5 = 8 cm和9 − 5 = 4 cm。"
          },
          {
            "title": "求周长",
            "text": "沿整个图形走一圈，把每条边加起来。13 + 9 + 8 + 4 + 8 + 4 + 13 + 9 + 8 + 4 + 8 + 4 = 92 cm。"
          },
          {
            "title": "求每个长方形的面积",
            "text": "面积 = 长 × 宽。13 × 9 = 117 cm²。"
          },
          {
            "title": "求未阴影部分的面积",
            "text": "两端的长方形各少1个正方形：117 − 25 = 92 cm²。中间的长方形少2个正方形：117 − 25 − 25 = 67 cm²。92 + 67 + 92 = 251 cm²。"
          },
          {
            "title": "检查",
            "text": "3个长方形是3 × 117 = 351 cm²。2个正方形各在2个长方形里。所以减去4 × 25 = 100 cm²。351 − 100 = 251 cm²，正确。"
          }
        ],
        "answerCheck": "所以(a)整个图形的周长是92 cm；(b)未阴影部分总面积是251 cm²。"
      }
    },
    "answerVisual": {
      "sourcePdfPage": 79,
      "sourceMethod": "Printed method: reconstruct the stepped union of three rectangles, label every exposed perimeter segment, then subtract overlap squares separately from each named rectangle's area. Discrepancy: none observed against canonical data.",
      "en": {
        "viewBox": "0 0 720 300",
        "svg": "<g><rect x=\"55\" y=\"150\" width=\"156\" height=\"108\" fill=\"#e6f2ff\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"151\" y=\"102\" width=\"156\" height=\"108\" fill=\"#edf9e8\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"247\" y=\"54\" width=\"156\" height=\"108\" fill=\"#fff4dd\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"151\" y=\"150\" width=\"60\" height=\"60\" fill=\"#9ca3af\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"247\" y=\"102\" width=\"60\" height=\"60\" fill=\"#9ca3af\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"110\" y=\"130\" font-family=\"Arial, sans-serif\" font-size=\"22\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">C</text><text x=\"224\" y=\"88\" font-family=\"Arial, sans-serif\" font-size=\"22\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">B</text><text x=\"368\" y=\"44\" font-family=\"Arial, sans-serif\" font-size=\"22\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">A</text><text x=\"181\" y=\"183\" font-family=\"Arial, sans-serif\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">25 cm²</text><text x=\"277\" y=\"135\" font-family=\"Arial, sans-serif\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">25 cm²</text><text x=\"181\" y=\"222\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">5 cm</text><text x=\"277\" y=\"174\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">5 cm</text><text x=\"54\" y=\"286\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">C: 117 − 25</text><text x=\"260\" y=\"286\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">B: 117 − 25 − 25</text><text x=\"500\" y=\"286\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">A: 117 − 25</text><text x=\"325\" y=\"46\" font-family=\"Arial, sans-serif\" font-size=\"14\" font-weight=\"400\" text-anchor=\"start\" fill=\"#c2410c\">13</text><text x=\"410\" y=\"112\" font-family=\"Arial, sans-serif\" font-size=\"14\" font-weight=\"400\" text-anchor=\"start\" fill=\"#c2410c\">9</text><text x=\"355\" y=\"158\" font-family=\"Arial, sans-serif\" font-size=\"14\" font-weight=\"400\" text-anchor=\"start\" fill=\"#c2410c\">8</text><text x=\"312\" y=\"186\" font-family=\"Arial, sans-serif\" font-size=\"14\" font-weight=\"400\" text-anchor=\"start\" fill=\"#c2410c\">4</text><text x=\"258\" y=\"206\" font-family=\"Arial, sans-serif\" font-size=\"14\" font-weight=\"400\" text-anchor=\"start\" fill=\"#c2410c\">8</text><text x=\"215\" y=\"230\" font-family=\"Arial, sans-serif\" font-size=\"14\" font-weight=\"400\" text-anchor=\"start\" fill=\"#c2410c\">4</text><text x=\"125\" y=\"270\" font-family=\"Arial, sans-serif\" font-size=\"14\" font-weight=\"400\" text-anchor=\"start\" fill=\"#c2410c\">13</text><text x=\"42\" y=\"205\" font-family=\"Arial, sans-serif\" font-size=\"14\" font-weight=\"400\" text-anchor=\"start\" fill=\"#c2410c\">9</text><text x=\"92\" y=\"145\" font-family=\"Arial, sans-serif\" font-size=\"14\" font-weight=\"400\" text-anchor=\"start\" fill=\"#c2410c\">8</text><text x=\"143\" y=\"126\" font-family=\"Arial, sans-serif\" font-size=\"14\" font-weight=\"400\" text-anchor=\"start\" fill=\"#c2410c\">4</text><text x=\"190\" y=\"96\" font-family=\"Arial, sans-serif\" font-size=\"14\" font-weight=\"400\" text-anchor=\"start\" fill=\"#c2410c\">8</text><text x=\"239\" y=\"78\" font-family=\"Arial, sans-serif\" font-size=\"14\" font-weight=\"400\" text-anchor=\"start\" fill=\"#c2410c\">4</text></g>",
        "alt": "Stepped union of three 13 by 9 rectangles with two shaded 5 cm overlap squares, named unshaded regions, exposed side runs, and unevaluated area expressions."
      },
      "zh-Hans": {
        "viewBox": "0 0 720 300",
        "svg": "<g><rect x=\"55\" y=\"150\" width=\"156\" height=\"108\" fill=\"#e6f2ff\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"151\" y=\"102\" width=\"156\" height=\"108\" fill=\"#edf9e8\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"247\" y=\"54\" width=\"156\" height=\"108\" fill=\"#fff4dd\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"151\" y=\"150\" width=\"60\" height=\"60\" fill=\"#9ca3af\" stroke=\"#243447\" stroke-width=\"2\"/><rect x=\"247\" y=\"102\" width=\"60\" height=\"60\" fill=\"#9ca3af\" stroke=\"#243447\" stroke-width=\"2\"/><text x=\"110\" y=\"130\" font-family=\"Arial, sans-serif\" font-size=\"22\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">C</text><text x=\"224\" y=\"88\" font-family=\"Arial, sans-serif\" font-size=\"22\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">B</text><text x=\"368\" y=\"44\" font-family=\"Arial, sans-serif\" font-size=\"22\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">A</text><text x=\"181\" y=\"183\" font-family=\"Arial, sans-serif\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">25 cm²</text><text x=\"277\" y=\"135\" font-family=\"Arial, sans-serif\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">25 cm²</text><text x=\"181\" y=\"222\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">5 cm</text><text x=\"277\" y=\"174\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#243447\">5 cm</text><text x=\"54\" y=\"286\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">C：117 − 25</text><text x=\"260\" y=\"286\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">B：117 − 25 − 25</text><text x=\"500\" y=\"286\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-weight=\"700\" text-anchor=\"start\" fill=\"#243447\">A：117 − 25</text><text x=\"325\" y=\"46\" font-family=\"Arial, sans-serif\" font-size=\"14\" font-weight=\"400\" text-anchor=\"start\" fill=\"#c2410c\">13</text><text x=\"410\" y=\"112\" font-family=\"Arial, sans-serif\" font-size=\"14\" font-weight=\"400\" text-anchor=\"start\" fill=\"#c2410c\">9</text><text x=\"355\" y=\"158\" font-family=\"Arial, sans-serif\" font-size=\"14\" font-weight=\"400\" text-anchor=\"start\" fill=\"#c2410c\">8</text><text x=\"312\" y=\"186\" font-family=\"Arial, sans-serif\" font-size=\"14\" font-weight=\"400\" text-anchor=\"start\" fill=\"#c2410c\">4</text><text x=\"258\" y=\"206\" font-family=\"Arial, sans-serif\" font-size=\"14\" font-weight=\"400\" text-anchor=\"start\" fill=\"#c2410c\">8</text><text x=\"215\" y=\"230\" font-family=\"Arial, sans-serif\" font-size=\"14\" font-weight=\"400\" text-anchor=\"start\" fill=\"#c2410c\">4</text><text x=\"125\" y=\"270\" font-family=\"Arial, sans-serif\" font-size=\"14\" font-weight=\"400\" text-anchor=\"start\" fill=\"#c2410c\">13</text><text x=\"42\" y=\"205\" font-family=\"Arial, sans-serif\" font-size=\"14\" font-weight=\"400\" text-anchor=\"start\" fill=\"#c2410c\">9</text><text x=\"92\" y=\"145\" font-family=\"Arial, sans-serif\" font-size=\"14\" font-weight=\"400\" text-anchor=\"start\" fill=\"#c2410c\">8</text><text x=\"143\" y=\"126\" font-family=\"Arial, sans-serif\" font-size=\"14\" font-weight=\"400\" text-anchor=\"start\" fill=\"#c2410c\">4</text><text x=\"190\" y=\"96\" font-family=\"Arial, sans-serif\" font-size=\"14\" font-weight=\"400\" text-anchor=\"start\" fill=\"#c2410c\">8</text><text x=\"239\" y=\"78\" font-family=\"Arial, sans-serif\" font-size=\"14\" font-weight=\"400\" text-anchor=\"start\" fill=\"#c2410c\">4</text></g>",
        "alt": "三个13 cm乘9 cm长方形的阶梯并集，含两个边长5 cm的阴影重叠正方形、A/B/C未阴影区、外露边段和未求值的面积式。"
      }
    }
  }
];
