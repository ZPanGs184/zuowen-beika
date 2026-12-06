/* 小作文「万能句」成品句素材（南萧素材参考）
   结构：groups[{ name, desc, tag, items:[{en, zh, note, keys[]}] }]
   en=英文  zh=中文  note=注释(放哪一步)  keys=重点标签(高亮)  tag=整类重点(高亮)
*/
window.SENT_DATA = [
  { name:'第一件事 · 六类成品句', desc:'开头句：让对方看懂「是什么/有什么/为什么/我什么态度」', groups:[
    { name:'3.1 介绍事物', desc:'展览、老街、遗址、比赛、课程', tag:'', items:[
      { en:'I am writing to introduce the exhibition of a young craftsman\'s works on our campus.', zh:'我写信介绍我们校园里一位年轻手艺人的作品展。', note:'起句，点明介绍对象', keys:['2025 英一'] },
      { en:'The exhibition, which will be held in the Art Center from May 12 to 16, is particularly worth visiting for its live demonstration.', zh:'展览于 5 月 12—16 日在艺术中心举行，特别值得看的是现场演示。', note:'定语从句＋worth doing', keys:['一句两个信息'] },
      { en:'It features paper-cutting and clay figures, and the craftsman will show how to make them on the spot.', zh:'它展出手工剪纸和泥塑，手艺人会当场演示怎么做。', note:'第二个看点（features 可换 includes / showcase / boast / is equipped with）', keys:[] },
      { en:'The contest features a two-hour recitation of Tang poems, and about forty students will each read one poem within five minutes.', zh:'比赛以两小时唐诗朗诵为主，约四十名学生每人五分钟内朗诵一首。', note:'写规模、人数、时长', keys:[] },
      { en:'It is characterized by robot demonstrations, and you can operate simple robots yourself.', zh:'展览以机器人演示为特色，你们可以亲自操作简单的机器人。', note:'科技、展览类', keys:[] },
      { en:'It will help you understand our local culture.', zh:'它能帮你了解我们本地文化。', note:'好处句，收在介绍后', keys:['好处句','内容句'] },
      { en:'It can not only help the elderly with daily affairs, but also ease adult children\'s burden.', zh:'它不仅能帮老人处理日常事务，还能减轻成年子女的负担。', note:'补充句：好处递进', keys:[] }
    ]},
    { name:'3.2 回应来信', desc:'回答问题', tag:'', items:[
      { en:'I am delighted to receive your email about Chinese knots, and it is a pleasure to tell you about the craft.', zh:'很高兴收到你关于中国结的邮件，也很乐意给你介绍这门传统手艺。', note:'朋友来信的寒暄式开头', keys:[] },
      { en:'Thank you for your email about handwritten family letters in China. I am glad to answer your questions one by one.', zh:'谢谢你关于中国家庭手写信的来信，我很乐意逐条回答。', note:'来信两个问题以上', keys:['2026 英一'] },
      { en:'To answer your first question, the letters are usually written by grandparents and kept in the family for years.', zh:'先回答第一个问题：这些信多由祖辈所写，在家里一存就是多年。', note:'第一问落地', keys:[] },
      { en:'As for your second question, they are now on display at the city library until the end of this month.', zh:'至于第二个问题：它们正在市图书馆展出，持续到月底。', note:'第二问落地（As for 可换 when it comes to）', keys:[] },
      { en:'I hope this helps. Please write to me if you need further information.', zh:'希望这些对你有用，如需更多信息请写信给我。', note:'收口', keys:[] }
    ]},
    { name:'3.3 表达感受', desc:'谈观后感、看完、收到之后', tag:'', items:[
      { en:'I am writing to tell you how much I enjoyed your travel video.', zh:'我写信是想告诉你我有多喜欢你的旅行视频。', note:'起句，直接给态度', keys:[] },
      { en:'What impressed me most was the ancient water town, which dates back to the Ming Dynasty.', zh:'最打动我的是那座明代古镇。', note:'感受落到具体细节', keys:[] },
      { en:'It was almost like being there myself.', zh:'简直像我自己也去了一趟。', note:'收口，为追问铺路', keys:[] },
      { en:'It left a deep impression on me.', zh:'它给我留下深刻印象。', note:'替换上一句，避免重复', keys:[] }
    ]},
    { name:'3.4 提出计划', desc:'决定，很像通知', tag:'', items:[
      { en:'As a resident who enjoys walking, I am writing to present my plan for a weekend walking program in our community.', zh:'作为一名喜欢步行的居民，我写信提出社区周末步行活动的计划。', note:'先亮身份，再给计划', keys:[] },
      { en:'To begin with, the program will include three steps: member recruitment, weekly walks and a monthly record.', zh:'首先，计划分三步：招募成员、每周集体步行、每月记录。', note:'三步并列', keys:[] },
      { en:'In addition, the program will run every Saturday morning, lasting about one hour.', zh:'此外，活动每周六上午举行，持续约一个小时。', note:'频率＋时长', keys:[] },
      { en:'Finally, it features a monthly record of each member\'s distance, with small prizes for the most active walkers.', zh:'最后，活动每月记录每位成员的里程，并给最积极的参与者发小奖品。', note:'附加安排', keys:[] }
    ]},
    { name:'3.5 通报事件', desc:'通知、招募', tag:'', items:[
      { en:'To provide better care for the elderly in our community, the Students\' Union is now recruiting volunteers for the weekend service program.', zh:'为给社区老人提供更好的照料，学生会现为周末服务项目招募志愿者。', note:'通知起句：目的＋主体＋动作', keys:[] },
      { en:'Volunteers are now being recruited for our smartphone class for the elderly.', zh:'现为老年智能手机课堂招募志愿者。', note:'更简洁的被动式起句', keys:[] },
      { en:'The class is scheduled to be held every Saturday morning in the community center, which will last for two hours.', zh:'课程每周六上午在社区中心举行，每次两个小时。', note:'时间地点时长', keys:[] },
      { en:'If you are interested, please sign up at the community office before next Friday.', zh:'如有兴趣，请于下周五前到社区办公室报名。', note:'报名方式＋截止', keys:[] }
    ]},
    { name:'3.6 表明立场', desc:'二选一', tag:'', items:[
      { en:'I am so delighted to hear from you. I would recommend that you go to the intangible cultural heritage craft fair.', zh:'很高兴收到你的来信，我建议你去非遗手作市集。', note:'一句表态，不做和事佬', keys:['建议句式','省略了 should'] },
      { en:'If I had to choose between the two, I would pick the craft fair without hesitation.', zh:'要是两者中非得选，我会毫不犹豫选手作市集。', note:'虚拟语气表态', keys:[] },
      { en:'My choice is the craft fair, and here is why.', zh:'我选的是手作市集，理由如下。', note:'收口，把理由交给下一块', keys:[] }
    ]}
  ]},
  { name:'第二件事 · 九类成品句', desc:'决定分数的核心句', tag:'决定分数', groups:[
    { name:'1｜邀请对方', desc:'invite / attend / serve as', tag:'', items:[
      { en:'On behalf of the Students\' Union, I am writing to invite you to serve as a judge at our Chinese poetry recitation contest, which will be held in the Art Center on December 12.', zh:'我代表学生会写信，邀请您担任我校中文诗词朗诵比赛的评委，比赛于 12 月 12 日在艺术中心举行。', note:'正式邀请＋角色＋时间地点', keys:[] },
      { en:'I would like to invite you to a handicraft workshop this Saturday, and you can make one under my guidance.', zh:'我想邀请你本周六来手工坊，你可以在我的指导下编一个。', note:'朋友之间的邀请', keys:[] },
      { en:'We would be honored if you could attend, as it will open your mind to smart technology.', zh:'如你们能到场，我们将深感荣幸，因为它会让你们看到智能科技的未来。', note:'邀请＋理由', keys:['一句两用'] },
      { en:'Please let me know whether the date suits you and which poem you would like to read.', zh:'请告知日期是否方便、您想朗诵哪首诗。', note:'让对方回话', keys:[] }
    ]},
    { name:'2｜请对方帮忙、分工', desc:'不要都背', tag:'不要都背', items:[
      { en:'As for the help you offered, we could really use a hand with the recording work.', zh:'至于你说要帮忙的事，我们在录音这块确实缺人手。', note:'承接 2025 英一对方主动帮忙', keys:[] },
      { en:'Since you kindly offered to help, would you mind photographing the exhibits and editing a short video?', zh:'既然你主动提出帮忙，介意给展品拍照并剪一段短视频吗？', note:'委婉派活', keys:[] },
      { en:'What we need most is someone who can receive our international guests, and I can think of no one better than you.', zh:'我们最需要能接待国际来宾的人，想不出比你更合适的。', note:'派活＋抬高', keys:[] },
      { en:'You could either photograph the exhibits or edit a short video, whichever suits you better.', zh:'你可以给展品拍照，也可以剪视频，哪个方便做哪个。', note:'给两个选项', keys:['四选一背诵'] }
    ]},
    { name:'3｜咨询、追问细节', desc:'', tag:'', items:[
      { en:'I am writing to inquire about your summer Chinese course.', zh:'我写信咨询你们的暑期汉语课程。', note:'咨询信起句', keys:[] },
      { en:'I would like to know whether we could meet at the community square, and I would appreciate it if you could tell me what to prepare.', zh:'我想知道能否在社区广场集合，也想知道需要准备些什么。', note:'两问一句问完', keys:[] },
      { en:'Could you tell me when the course starts, how much the tuition is, and whether a placement test is required?', zh:'能否告知何时开课、学费多少、是否需分班测试？', note:'三问并列', keys:['三个并列的宾从'] },
      { en:'What I am most eager to know is how you planned such a cheap trip.', zh:'我最想知道的是你怎么把这趟旅行安排得这么省。', note:'点明「最想知道」', keys:[] }
    ]},
    { name:'4｜提建议、给提示', desc:'', tag:'', items:[
      { en:'As for practising, it is highly advisable for you to record yourself daily and compare it with a model speech, which will improve your pronunciation and stage manners.', zh:'练法方面，建议每天录下自己的演讲，和示范音频对比，这会改善发音和台上表现。', note:'it is highly advisable 原样保留', keys:['核心句式'] },
      { en:'Watching contest videos and copying the winners\' opening sentences is a good way to sound natural.', zh:'看往届比赛视频、模仿获奖者的开场句，是让自己听起来自然的好办法。', note:'第二条建议', keys:[] },
      { en:'As for my advice, I would recommend that you book a seat on the library app before you go, as seats are limited.', zh:'至于我的建议，我建议你去之前在图书馆 App 上预约座位，因为座位有限。', note:'一条建议＋理由', keys:[] },
      { en:'As for my advice, I would recommend that you arrive before nine in the morning and take the boat trip first.', zh:'至于我的建议，我建议你早上九点前到，先去坐一段船。', note:'给参观类题目用', keys:[] }
    ]},
    { name:'5｜讲理由', desc:'', tag:'', items:[
      { en:'Since you have taught Chinese poetry for years, we hope you can score the entries on pronunciation, fluency and emotional expression.', zh:'您多年教授中国诗歌，我们希望您从发音、流利度、情感表达三方面打分。', note:'as／since 代替 because', keys:[] },
      { en:'Compared with the science and technology center, which is usually crowded and noisy, the craft fair offers a warmer atmosphere.', zh:'与通常拥挤吵闹的科技体验馆相比，手作市集的氛围更温暖。', note:'二选一必用对比句', keys:[] },
      { en:'Not only does it decorate doors and windows during festivals, but it also serves as a gift of warm wishes.', zh:'节日里它不仅能装饰门窗，还能作为传递祝福的礼物。', note:'倒装双理由', keys:['一篇一处'] },
      { en:'It will help you relax after a busy week and learn new skills.', zh:'它能帮你在忙碌一周后放松、学到新本事。', note:'好处句', keys:[] }
    ]},
    { name:'6｜说明细节', desc:'最高频', tag:'最高频 · 四句', items:[
      { en:'The exhibition is scheduled to be held at the Student Center this Friday afternoon, which will last for about two hours.', zh:'展览本周五下午在学生中心举行，持续约两个小时。', note:'时间地点时长', keys:[] },
      { en:'It is characterized by robot demonstrations, and you can operate simple robots yourself.', zh:'展览以机器人演示为特色，你们可以亲自操作简单的机器人。', note:'看点', keys:[] },
      { en:'Besides, students will show smart devices, such as an app that helps you find an empty classroom.', zh:'此外，同学们会展示智能设备，比如帮你找到空教室的应用。', note:'补充节目', keys:[] },
      { en:'About forty students will each read one poem within five minutes.', zh:'约四十名学生每人五分钟内朗诵一首。', note:'人数＋动作，写规模', keys:[] }
    ]},
    { name:'7｜说明要求', desc:'通知、招募通用', tag:'', items:[
      { en:'Volunteers will help elderly people with house cleaning, teach them how to use smartphones, and accompany them during the afternoon walk.', zh:'志愿者将帮老人打扫卫生、教他们使用智能手机，并陪他们午后散步。', note:'职责三项并列', keys:[] },
      { en:'Candidates are expected to be patient, warm-hearted, and willing to spend at least two hours each weekend.', zh:'报名者应耐心、热心，并愿意每周至少抽出两小时。', note:'要求三项并列', keys:[] },
      { en:'Besides, those who can speak local dialects will be preferred, as they can communicate with the elderly more easily.', zh:'此外，会说本地方言者优先，因为他们能更方便地与老人交流。', note:'优先条件＋理由', keys:['加分项'] },
      { en:'If you are interested, please sign up at the Students\' Union office before next Tuesday.', zh:'如有兴趣，请于下周二前到学生会办公室报名。', note:'报名方式＋截止', keys:[] }
    ]},
    { name:'8｜表态、确认', desc:'是不是／能不能', tag:'', items:[
      { en:'As to whether the letters are on public display, the answer is yes.', zh:'至于这些家书是否公开展出，答案是肯定的。', note:'是否展出的直接回答', keys:['2026 英一专用'] },
      { en:'To set your mind at rest, they are now on display at the city library until the end of this month.', zh:'让你放心，它们正在市图书馆展出，持续到月底。', note:'确认＋补信息', keys:[] },
      { en:'You are welcome to come and see them whenever it suits you; just let me know in advance.', zh:'什么时候方便都欢迎你来看，提前告诉我一声就行。', note:'把「能不能」写成「欢迎」', keys:[] }
    ]},
    { name:'9｜征求对方意见', desc:'', tag:'', items:[
      { en:'I would like to know whether we could meet at the community square, and I would appreciate it if you could tell me what to prepare.', zh:'我想知道能否在社区广场集合，也想知道需要准备什么。', note:'计划后接征意见', keys:[] },
      { en:'I would appreciate it if you could reply at your earliest convenience.', zh:'如能尽早回复，我将不胜感激。', note:'收尾万能句', keys:[] },
      { en:'Your thoughts on this would carry a lot of weight with me.', zh:'你这方面的看法对我很有分量。', note:'抬高对方', keys:[] },
      { en:'Do tell me if anything strikes you as impractical.', zh:'要是觉得哪里不现实，一定告诉我。', note:'具体到「挑毛病」', keys:[] }
    ]}
  ]},
  { name:'四、切换句', desc:'第一块和第二块之间的过渡', tag:'', groups:[
    { name:'切换句', desc:'', tag:'', items:[
      { en:'To answer your first question, the letters are usually written by grandparents and kept for years. As for your second question, they are now on display at the city library.', zh:'先回答你第一个问题：这些信多由祖辈所写、一存多年。至于第二个问题：它们正在市图书馆展出。', note:'来信带两三个问号时', keys:[] },
      { en:'When it comes to the topic, a familiar one such as your hometown gives you plenty to say.', zh:'说到选题，选家乡这类熟悉的题目，你有话可说。', note:'换话题、第二块起句', keys:[] },
      { en:'As for my advice, I would recommend that you arrive before nine and take the boat trip first.', zh:'至于我的建议，我建议你九点前到，先坐一段船。', note:'第二块是建议时', keys:[] },
      { en:'As for the help you offered, we could really use a hand with the recording work.', zh:'至于你说要帮忙的事，我们在录音这块确实缺人手。', note:'第二块是分工时', keys:[] }
    ]}
  ]},
  { name:'五、三套成品骨架', desc:'完整范文范例，按真题同构', tag:'', groups:[
    { name:'骨架1 · 邀请＋细节', desc:'2022 英一同构', tag:'', items:[
      { en:'Dear Professor Smith,\nOn behalf of the Students\' Union, I am writing to invite you to organize a team for the international innovation contest. The contest features a two-hour presentation, and about forty students will each show their designs within five minutes. Since you have taught engineering for years, we hope you can score the entries on creativity and practicality.\nWe would be honored if you could attend, as it will open your mind to student innovation. Please let me know whether the date suits you and which team you would like to judge. I am looking forward to your reply.\nYours sincerely,\nLi Ming', zh:'邀请教授组队＋介绍赛事（2022 英一同构完整范文）', note:'第一块·3.1介绍 ＋ 第二块·1邀请/5理由', keys:['完整范文'] }
    ]},
    { name:'骨架2 · 介绍＋请对方帮忙', desc:'2025 英一同构', tag:'', items:[
      { en:'Dear Paul,\nThank you for your email about the exhibition. I am glad to tell you what will be on show.\nOn behalf of the Students\' Union, I am writing to introduce the exhibition of a young craftsman\'s works, which will be held in the Art Center from May 12 to 16.\nIt features paper-cutting and clay figures, and the craftsman will give a live demonstration every afternoon.\nAs for the help you offered, we could really use a hand with photo taking and guiding visitors, and I can think of no one better than you.\nI hope this helps, and I look forward to seeing you on campus.\nYours sincerely,\nLi Ming', zh:'介绍手工艺展＋说明他怎么帮忙（2025 英一同构完整范文）', note:'第一块·3.2回应/3.1介绍 ＋ 第二块·2分工', keys:['完整范文'] }
    ]},
    { name:'骨架3 · 通知＋职责要求', desc:'2023 英一同构', tag:'', items:[
      { en:'Volunteers Wanted\nTo assist Professor Smith with his research on campus sports activities, the Students\' Union is now recruiting one student assistant.\nFirst of all, the assistant will collect data at the stadium, interview student athletes and sort the questionnaires.\nIn addition, candidates are expected to be patient, responsible and available at least two afternoons a week.\nBesides, those who are familiar with basic data tools will be preferred.\nIf you are interested, please sign up at the Students\' Union office before next Friday, and your help will surely make a difference.\nThe Students\' Union\nMay 10, 2027', zh:'通知招募＋讲职责要求（2023 英一同构完整范文）', note:'第一块·3.5通报 ＋ 第二块·6细节/7要求', keys:['完整范文'] }
    ]}
  ]}
];

/* 考前 20 句（单独陈列，方便最后冲刺过一遍） */
window.SENT_TOP20 = [
  { en:'On behalf of the Students\' Union, I am writing to invite you to serve as a judge at our Chinese poetry recitation contest.', zh:'我代表学生会写信，邀请您担任我校中文诗词朗诵比赛的评委。' },
  { en:'We would be honored if you could attend, as it will open your mind to smart technology.', zh:'如你们能到场，我们将深感荣幸，因为它会让你们看到智能科技的未来。' },
  { en:'Please let me know whether the date suits you and which poem you would like to read.', zh:'请告知日期是否方便、您想朗诵哪首诗。' },
  { en:'On behalf of the Students\' Union, I am writing to introduce the exhibition of a young craftsman\'s works, which will be held in the Art Center from May 12 to 16.', zh:'我代表学生会写信，介绍校园里一位年轻手艺人的作品展，展览于 5 月 12—16 日在艺术中心举行。' },
  { en:'The street, which dates back to the Ming Dynasty, is particularly worth visiting for its morning market.', zh:'这条老街可追溯到明代，特别值得看的是它的早市。' },
  { en:'It features an old opera stage, with local operas staged every weekend.', zh:'它有一座老戏台，每周末都有地方戏曲上演。' },
  { en:'The exhibition is scheduled to be held at the Student Center this Friday afternoon, which will last for about two hours.', zh:'展览本周五下午在学生中心举行，持续约两个小时。' },
  { en:'It is characterized by robot demonstrations, and you can operate simple robots yourself.', zh:'展览以机器人演示为特色，你们可以亲自操作简单的机器人。' },
  { en:'I am delighted to receive your email about Chinese knots, and it is a pleasure to tell you about the craft.', zh:'很高兴收到你关于中国结的邮件，也很乐意给你介绍这门传统手艺。' },
  { en:'Thank you for your email about handwritten family letters in China. I am glad to answer your questions one by one.', zh:'谢谢你关于中国家庭手写信的来信，我很乐意逐条回答。' },
  { en:'As for your second question, you can bring your own books and a laptop, as long as you keep quiet.', zh:'至于第二个问题，只要保持安静，你可以带自己的书和笔记本电脑。' },
  { en:'As for the help you offered, we could really use a hand with the recording work.', zh:'至于你说要帮忙的事，我们在录音这块确实缺人手。' },
  { en:'What we need most is someone who can receive our international guests, and I can think of no one better than you.', zh:'我们最需要能接待国际来宾的人，想不出比你更合适的。' },
  { en:'To set your mind at rest, the letters are now on display at the city library until the end of this month.', zh:'让你放心，这些信正在市图书馆展出，持续到月底。' },
  { en:'Could you tell me when the course starts, how much the tuition is, and whether a placement test is required?', zh:'能否告知何时开课、学费多少、是否需分班测试？' },
  { en:'As for practising, it is highly advisable for you to record yourself daily and compare it with a model speech.', zh:'练法方面，建议每天录下自己的演讲，和示范音频对比。' },
  { en:'Compared with the science and technology center, which is usually crowded and noisy, the craft fair offers a warmer atmosphere.', zh:'与通常拥挤吵闹的科技体验馆相比，手作市集的氛围更温暖。' },
  { en:'Candidates are expected to be patient, warm-hearted, and willing to spend at least two hours each weekend.', zh:'报名者应耐心、热心，并愿意每周至少抽出两小时。' },
  { en:'If you are interested, please sign up at the Students\' Union office before next Tuesday.', zh:'如有兴趣，请于下周二前到学生会办公室报名。' },
  { en:'I hope this helps. Please write to me if you need further information.', zh:'希望这些对你有用，如需更多信息请写信给我。' }
];
