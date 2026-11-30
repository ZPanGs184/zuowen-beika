// 小作文：模板句 / 词块 / 故事线语料 / 整篇模板
// c=分类  s=栏目  en=英文(答案/背面)  zh=中文提示或场景(正面)  n=备注(可选)
const SMALL_CARDS = [

  // ============ 称呼与落款 ============
  {c:"小作文·格式", s:"称呼落款", en:"Dear Jack / Paul / John / Cousin,", zh:"写给朋友/同学/亲属的称呼（题干有名字直接抄，未给写 Dear Friend）", n:"结尾 Yours sincerely, Li Ming"},
  {c:"小作文·格式", s:"称呼落款", en:"Dear Professor Smith / Williams,", zh:"写给教授/外教的称呼", n:"Professor 1个f、2个s"},
  {c:"小作文·格式", s:"称呼落款", en:"Dear Mr. President,", zh:"写给大学校长的称呼"},
  {c:"小作文·格式", s:"称呼落款", en:"Dear Friends, / Dear Classmates, / Dear Club Members,", zh:"写给群体（留学生/全班/社团）的称呼", n:"名词用复数，实词首字母大写"},
  {c:"小作文·格式", s:"称呼落款", en:"Dear Sir or Madam,", zh:"写给机构/客服/未知收信人的称呼", n:"or 小写，Sir/Madam 大写单数"},
  {c:"小作文·格式", s:"称呼落款", en:"Yours sincerely,\nLi Ming", zh:"结尾落款（通用）", n:"仅 Yours 首字母大写，sincerely 小写加逗号"},

  // ============ 首段模板 ============
  {c:"小作文·首段", s:"速通版", en:"I am writing to [目的词块1] [事项1] (and [目的词块2] [事项2]).", zh:"首段速通版（单任务去掉括号，双任务用 and 连接）", n:"writing 只有1个 t"},
  {c:"小作文·首段", s:"进阶版", en:"Thank you for your email about / your inquiry about / your invitation to / your offer to help with / your congratulations on / sharing [对方来信或分享事项]. I am writing this letter to [目的词块1] [事项1] (and [目的词块2] [事项2]).", zh:"首段进阶版（回复来信）", n:"介词后接名词/动名词；invitation to 后接动词原形"},
  {c:"小作文·首段", s:"进阶版", en:"On behalf of [组织, 如 the Students' Union], I am writing this letter to [目的词块1] [事项1].", zh:"首段进阶版·代表组织（主动写信）", n:"代表组织用 On behalf of"},
  {c:"小作文·首段", s:"进阶版", en:"As [身份, 如 your team partner / a student of our university], I am writing this letter to [目的词块1] [事项1].", zh:"首段进阶版·个人身份", n:"个人身份用 As"},
  {c:"小作文·首段", s:"先祝贺再建议", en:"I am writing to congratulate you on [喜事, 如 your graduation] and put forward some suggestions on [事项].", zh:"模式3·先祝贺再提建议（速通版）", n:"congratulate you on"},
  {c:"小作文·首段", s:"先祝贺再建议", en:"Congratulations on your [喜事名词, 如 graduation]! I am writing this letter to put forward some suggestions on [事项].", zh:"模式3·先祝贺再提建议（进阶版）", n:"Congratulations 单独成句"},
  {c:"小作文·首段", s:"事务公函", en:"I am writing to complain about / apply for the position of / resign from my position as [具体商品/岗位/职务].", zh:"模式4·事务公函速通版（投诉/申请/辞职三选一）"},
  {c:"小作文·首段", s:"事务公函", en:"As a regular customer, I am writing this letter to bring to your attention a problem with [具体商品].", zh:"模式4·投诉信进阶版", n:"As a regular customer"},
  {c:"小作文·首段", s:"事务公函", en:"Having learned from your notice that volunteers are needed, I am writing this letter to apply for the position of [岗位].", zh:"模式4·申请信进阶版", n:"Having learned ... apply for"},
  {c:"小作文·首段", s:"事务公函", en:"I am writing this letter to formally resign from my position as [职务].", zh:"模式4·辞职信进阶版", n:"formally resign from"},

  // ============ 目的词块 ============
  {c:"小作文·目的词块", s:"介绍说明", en:"introduce [活动/手艺/家书/短剧/个人习惯]", zh:"目的：介绍情况/说明现状", n:"introduce 后直接接名词，不加 about"},
  {c:"小作文·目的词块", s:"介绍说明", en:"explain whether [从句, 如 they are currently on public display]", zh:"目的：说明现状（是否…）", n:"whether 后陈述语序"},
  {c:"小作文·目的词块", s:"建议方案", en:"put forward some suggestions on [名词或-ing, 如 preparing your oral report]", zh:"目的：提建议", n:"on 后接名词/动名词"},
  {c:"小作文·目的词块", s:"建议方案", en:"put forward my plan for [调查/项目]", zh:"目的：交计划方案", n:"for 后接名词"},
  {c:"小作文·目的词块", s:"建议方案", en:"suggest [-ing, 如 meeting next month]", zh:"目的：提建议（suggest 用法）", n:"suggest 后接动名词"},
  {c:"小作文·目的词块", s:"邀请", en:"extend you a sincere invitation to [动词原形, 如 join us / serve as a judge]", zh:"目的：发出邀请", n:"invitation to 后接动词原形"},
  {c:"小作文·目的词块", s:"邀请", en:"accept your invitation", zh:"目的：接受邀请"},
  {c:"小作文·目的词块", s:"推荐", en:"wholeheartedly recommend [推荐对象, 如 the art exhibition]", zh:"目的：推荐（书影/景点/展览/选题）", n:"recommend 1个c、2个m"},
  {c:"小作文·目的词块", s:"答疑感受", en:"answer your questions about [项目]", zh:"目的：答疑"},
  {c:"小作文·目的词块", s:"答疑感受", en:"share my impressions of [视频/作品]", zh:"目的：谈感受", n:"impressions 用复数"},
  {c:"小作文·目的词块", s:"答疑感受", en:"ask for information about / your advice on / your views on [旅程/方案]", zh:"目的：咨询意见", n:"information/advice 不可数不加 -s"},
  {c:"小作文·目的词块", s:"致谢欢迎致歉", en:"extend my sincere gratitude to you for [对方帮助, 如 your warm reception]", zh:"目的：致谢", n:"to you for"},
  {c:"小作文·目的词块", s:"致谢欢迎致歉", en:"welcome you to [our university / China]", zh:"目的：欢迎"},
  {c:"小作文·目的词块", s:"致谢欢迎致歉", en:"extend my sincere apologies for [过失或-ing, 如 having to cancel my visit]", zh:"目的：致歉", n:"apologies 复数，for 后接名词/动名词"},

  // ============ 尾段模板 ============
  {c:"小作文·尾段", s:"给建议推荐", en:"I hope these suggestions / these details about the event / my recommendation / my reply / my explanation / this information will be helpful. Please feel free to contact me if you need anything else.", zh:"尾段第1类·给建议/推荐/介绍/答复", n:"information 不可数，用 this"},
  {c:"小作文·尾段", s:"邀请分工", en:"Your participation / kind assistance / valuable feedback / kind reply / consideration will be greatly appreciated. I look forward to hearing from you.", zh:"尾段第2类·邀请/分工/交方案/追问", n:"look forward to hearing 用动名词"},
  {c:"小作文·尾段", s:"感谢致歉祝贺", en:"Once again, I would like to express my heartfelt thanks / sincere apologies / heartfelt congratulations to you. Best wishes to you.", zh:"尾段第3类·感谢/致歉/祝贺", n:"thanks/apologies/congratulations 用复数"},
  {c:"小作文·尾段", s:"事务公函", en:"I hope you can look into this matter / consider my application / approve my request. I look forward to hearing from you.", zh:"尾段第4类·事务公函（投诉/申请/辞职）"},
  {c:"小作文·尾段", s:"事务公函", en:"I would appreciate it if you could grant me an interview / resolve this issue / approve my request / share your views on [事项] at your earliest convenience.", zh:"尾段第4类·事务公函进阶版", n:"appreciate it if 保留 it"},

  // ============ 第二段 套路一：策划活动 ============
  {c:"小作文·套路一策划活动", s:"第1句", en:"The [活动或项目] will take place at [通用时间] in [通用地点] / online, aiming to [通用好处].", zh:"策划活动·第1句（速通版）", n:"线上选 online 去掉 in/at"},
  {c:"小作文·套路一策划活动", s:"第1句", en:"Scheduled for [通用时间] at [通用地点] / online, this [活动或项目] aims to [通用好处].", zh:"策划活动·第1句（进阶版）", n:"aims to 后接动词原形"},
  {c:"小作文·套路一策划活动", s:"第2句", en:"In particular, we / invited guests / volunteers / I plan to [通用动作1] and / and we hope you can [通用动作2].", zh:"策划活动·第2句（速通版）", n:"需对方协助选 and we hope you can"},
  {c:"小作文·套路一策划活动", s:"第2句", en:"In order to fulfill this aim, we / invited guests / volunteers / participants / I will [通用动作1] and [通用动作2].", zh:"策划活动·第2句（进阶版）"},
  {c:"小作文·套路一策划活动", s:"第3句固定", en:"With careful preparation, it will surely offer everyone a meaningful and rewarding experience.", zh:"策划活动·第3句固定收尾（速通版）"},
  {c:"小作文·套路一策划活动", s:"第3句分支", en:"With your enthusiasm/expertise, you are warmly welcome to [通用参与动作] and share your insights.", zh:"策划活动·第3句分支1（邀请指导/参加）", n:"同学选 enthusiasm，教授评委选 expertise"},
  {c:"小作文·套路一策划活动", s:"第3句分支", en:"To ensure everything goes smoothly, could you lend us a hand in [通用筹备工作(-ing形式)] beforehand?", zh:"策划活动·第3句分支2（安排前期筹备分工）", n:"in 后接动名词"},
  {c:"小作文·套路一策划活动", s:"第3句分支", en:"Considering practical needs, we/I will send in advance all the materials and relevant details needed.", zh:"策划活动·第3句分支3（告知提前寄发资料）"},

  // ============ 第二段 套路二：给建议和方案 ============
  {c:"小作文·套路二给建议", s:"第1句", en:"First of all, it would be a good idea for you / us / our university to [通用动作1], as this can [通用好处].", zh:"给建议·第1句（速通版）", n:"给个人 you，两人 us，学校 our/the university"},
  {c:"小作文·套路二给建议", s:"第1句", en:"To start with, it is a viable option for you / us / the university to [通用动作1], as it could [通用好处].", zh:"给建议·第1句（进阶版）"},
  {c:"小作文·套路二给建议", s:"第2句", en:"In addition, another practical step is to [通用动作2].", zh:"给建议·第2句（速通版）"},
  {c:"小作文·套路二给建议", s:"第2句", en:"Moreover, it is highly recommended that you / we / the university could [通用动作2].", zh:"给建议·第2句（进阶版）"},
  {c:"小作文·套路二给建议", s:"第3句固定", en:"With these practical steps, the goal will surely be achieved, and I welcome any thoughts you may have.", zh:"给建议·第3句固定收尾"},
  {c:"小作文·套路二给建议", s:"第3句分支", en:"If needed, I would be delighted to offer further guidance and lend you a hand in [协助事项(-ing形式)].", zh:"给建议·第3句分支1（帮亲友出主意）", n:"in 后接动名词"},
  {c:"小作文·套路二给建议", s:"第3句分支", en:"These feasible measures will be conducive to achieving the goal smoothly without bringing much burden.", zh:"给建议·第3句分支2（向学校/群体提建议）", n:"be conducive to achieving"},
  {c:"小作文·套路二给建议", s:"第3句分支", en:"Could you please tell me exactly what you think of this proposal, or suggest any adjustments you prefer?", zh:"给建议·第3句分支3（合作计划/征求意见）"},

  // ============ 第二段 套路三：介绍或推荐 ============
  {c:"小作文·套路三介绍推荐", s:"第1句", en:"First of all, [对象名称] stands/stand out for / is adapted from [核心特色或原著名称], which can [通用好处].", zh:"介绍推荐·第1句（速通版）", n:"单数 stands，复数 stand；改编 is adapted from"},
  {c:"小作文·套路三介绍推荐", s:"第1句", en:"To begin with, [对象名称] is/are renowned for / full of / adapted from [核心特色或原著名称], which gives it/them special appeal.", zh:"介绍推荐·第1句（进阶版）"},
  {c:"小作文·套路三介绍推荐", s:"第2句", en:"Moreover, you may take this chance to [通用体验或参与动作].", zh:"介绍推荐·第2句（速通版）", n:"to 后接动词原形"},
  {c:"小作文·套路三介绍推荐", s:"第2句", en:"In addition, what claims attention is [具体亮点或细节], as it could [通用好处].", zh:"介绍推荐·第2句（进阶版）"},
  {c:"小作文·套路三介绍推荐", s:"第3句固定", en:"I believe this experience will leave a deep impression on you and prove well worth your time.", zh:"介绍推荐·第3句固定收尾"},
  {c:"小作文·套路三介绍推荐", s:"第3句分支", en:"If time permits, you could / are warmly welcome to [通用体验或参与动作] to enjoy its/their charm firsthand.", zh:"介绍推荐·第3句分支1（建议体验/邀请参演）", n:"纯推荐 you could，邀请 you are warmly welcome to"},
  {c:"小作文·套路三介绍推荐", s:"第3句分支", en:"Currently, it is / they are open and accessible at [通用地点] / not publicly available yet, so I can share digital copies first.", zh:"介绍推荐·第3句分支2（说明目前能否观看）"},
  {c:"小作文·套路三介绍推荐", s:"第3句分支", en:"Meanwhile, could you please tell me more about [通用追问方向]?", zh:"介绍推荐·第3句分支3（看完分享继续追问）"},

  // ============ 第二段 套路四：表心意谈近况 ============
  {c:"小作文·套路四表心意", s:"前段模式A", en:"I am sorry that I am unable to [原定动作(原形)] due to an unexpected exam. If convenient, I hope I/we/you could [下一步动作].", zh:"爽约改期/忘还物品致歉（速通版）", n:"unable to 后接动词原形"},
  {c:"小作文·套路四表心意", s:"前段模式A", en:"I had been valuing [约定或物品] greatly, but owing to [突发原因, 如 an unexpected exam], I failed to [原定动作(原形)] as planned.", zh:"爽约改期/忘还物品致歉（进阶版）", n:"failed to 后接动词原形"},
  {c:"小作文·套路四表心意", s:"前段模式B", en:"I am truly grateful for [通用帮助内容(名词)], which helped me a lot. If convenient, I hope I/we/you could [下一步动作].", zh:"感谢热情招待/具体帮助（速通版）"},
  {c:"小作文·套路四表心意", s:"前段模式B", en:"It was very thoughtful of you to offer [通用帮助内容(名词)]. If it had not been for your timely support, things would not have gone so smoothly.", zh:"感谢热情招待/具体帮助（进阶版）", n:"虚拟语气 if it had not been for"},
  {c:"小作文·套路四表心意", s:"前段模式C", en:"In daily life, I usually [日常动作(原形)] / I was deeply impressed by [具体画面], which can [通用好处].", zh:"介绍习惯/谈观看感受（速通版）", n:"usually 后接动词原形"},
  {c:"小作文·套路四表心意", s:"前段模式C", en:"In daily life, I am accustomed to [日常习惯(-ing形式)] / I was deeply touched by [具体画面] in what you shared.", zh:"介绍习惯/谈观看感受（进阶版）", n:"accustomed to 后接动名词"},
  {c:"小作文·套路四表心意", s:"第3句固定", en:"Your kindness means a great deal to me, and it is a pleasure staying in touch with you.", zh:"表心意·第3句固定收尾"},
  {c:"小作文·套路四表心意", s:"第3句分支", en:"To make up for it / In return, I hope to [补救或回请动作], or please suggest any arrangement you prefer.", zh:"表心意·分支1（提议改期补救/回请）", n:"致歉 To make up for it，感谢 In return"},
  {c:"小作文·套路四表心意", s:"第3句分支", en:"Meanwhile, could you please share more details / practical tips regarding [通用追问或咨询事项]?", zh:"表心意·分支2（顺带请教/追问细节）"},

  // ============ 故事线语料（英一） ============
  {c:"小作文·故事线", s:"先贤汇报", en:"ancient scientist Zhang Heng / ancient mathematician Zu Chongzhi / ancient inventor Cai Lun / ancient astronomer Guo Shoujing", zh:"对象名称：先贤汇报（张衡/祖冲之/蔡伦/郭守敬）"},
  {c:"小作文·故事线", s:"先贤汇报", en:"creative ancient inventions / remarkable breakthroughs in math and astronomy / major innovations in papermaking / accurate calendar reform and water projects", zh:"核心特色：先贤汇报"},
  {c:"小作文·故事线", s:"先贤汇报", en:"collect reliable materials online / work out a clear plan and schedule / consult reliable sources in the library", zh:"动作1：先贤汇报"},
  {c:"小作文·故事线", s:"先贤汇报", en:"use clear pictures to explain key points / practice with partners for specific feedback / draft a clear outline in advance", zh:"动作2：先贤汇报"},
  {c:"小作文·故事线", s:"先贤汇报", en:"improve practical skills and boost preparation efficiency / build confidence and ensure a smooth performance", zh:"通用好处：先贤汇报"},
  {c:"小作文·故事线", s:"经典名著", en:"Journey to the West / Romance of the Three Kingdoms / Dream of the Red Chamber / Teahouse", zh:"对象名称：经典名著（西游记/三国演义/红楼梦/茶馆）"},
  {c:"小作文·故事线", s:"经典名著", en:"classic Chinese culture / vivid stories of teamwork and courage / memorable characters and engaging plots / profound wisdom and lasting artistic value", zh:"核心特色：经典名著"},
  {c:"小作文·故事线", s:"经典名著", en:"read selected chapters or watch clips first / discuss classic plots and characters together", zh:"动作1：经典名著"},
  {c:"小作文·故事线", s:"经典名著", en:"take a role in our short play / sharing session / exchange reading notes and personal reflections", zh:"动作2：经典名著"},
  {c:"小作文·故事线", s:"经典名著", en:"broaden horizons and deepen cultural understanding / appreciate the beauty of Chinese literature and art", zh:"通用好处：经典名著"},
  {c:"小作文·故事线", s:"非遗文创", en:"traditional Chinese crafts like paper-cutting / Chinese knotting / bamboo weaving / Chinese calligraphy", zh:"对象名称：非遗剪纸与实用文创"},
  {c:"小作文·故事线", s:"非遗文创", en:"turning classic folk patterns into practical cloth bags / making delicate bookmarks, fans, and keychains / delicate handiwork with rich cultural meanings", zh:"核心特色：非遗文创"},
  {c:"小作文·故事线", s:"非遗文创", en:"hold/join hands-on workshops to try craft making / watch live demonstrations by young craftspeople", zh:"动作1：非遗文创"},
  {c:"小作文·故事线", s:"非遗文创", en:"prepare/preparing bilingual guide cards and check/checking venue facilities / put/putting up posters and set/setting up display tables", zh:"动作2：非遗文创（筹备分工）"},
  {c:"小作文·故事线", s:"非遗文创", en:"combine traditional culture with modern everyday life / spark greater interest in traditional Chinese arts", zh:"通用好处：非遗文创"},
  {c:"小作文·故事线", s:"传统饮食", en:"Chinese food traditions / traditional festival customs / handwritten family letters / old family photos", zh:"对象名称：传统饮食与手写家书"},
  {c:"小作文·故事线", s:"传统饮食", en:"warm family care, hospitality, and wisdom in daily life / distinctive local flavors and festive atmosphere / touching stories of ordinary Chinese families", zh:"核心特色：传统饮食"},
  {c:"小作文·故事线", s:"传统饮食", en:"make dumplings together and taste famous local dishes / try making zongzi and experience Chinese tea culture", zh:"动作1：传统饮食"},
  {c:"小作文·故事线", s:"传统饮食", en:"visit them on public display at the City Museum now / view the free exhibition at our university library now", zh:"动作2：传统饮食（看展填此项）"},
  {c:"小作文·故事线", s:"传统饮食", en:"foster warm bonds / make it easier to adjust to the new environment / experience authentic everyday life in China", zh:"通用好处：传统饮食"},
  {c:"小作文·故事线", s:"历史名迹", en:"historical sites like Dujiangyan and ancient towns / the Great Wall and the Forbidden City / the Classical Gardens of Suzhou", zh:"对象名称：历史名迹与古镇建筑"},
  {c:"小作文·故事线", s:"历史名迹", en:"classic traditional architecture and centuries-old local history / remarkable ancient engineering and natural scenery / peaceful courtyards and authentic local customs", zh:"核心特色：历史名迹"},
  {c:"小作文·故事线", s:"历史名迹", en:"conduct field visits and interviews / book tickets early to avoid crowds / check opening hours and plan the route ahead", zh:"动作1：历史名迹"},
  {c:"小作文·故事线", s:"历史名迹", en:"take a guided tour and compare old photos with the sites today / talk with local residents and record building conditions", zh:"动作2：历史名迹"},
  {c:"小作文·故事线", s:"历史名迹", en:"broaden horizons and deepen cultural understanding / raise awareness of cultural heritage protection", zh:"通用好处：历史名迹"},
  // 英二
  {c:"小作文·故事线", s:"规律作息", en:"(encourage students to) keep regular hours and exercise daily / go jogging or play badminton after class / keep shared spaces tidy and air the room often", zh:"动作1：规律作息（体育建议/室友习惯）", n:"主语为学校时加 encourage students to"},
  {c:"小作文·故事线", s:"规律作息", en:"upgrade sports facilities and hold regular campus runs / reschedule our visit for next month / mail it back via EMS / buy a new copy as a replacement", zh:"动作2：规律作息（体育建议/致歉改期/寄还物品）"},
  {c:"小作文·故事线", s:"规律作息", en:"relieve daily stress and improve fitness / stay energetic and boost study efficiency / create a comfortable and harmonious living environment", zh:"通用好处：规律作息"},

  // ============ 告示 Notice ============
  {c:"小作文·告示", s:"整篇模板", en:"Notice\nDecember 20th, 2026\nHosted by [主办方, 如 the Students' Union], [活动或项目名称] will take place from 2:00 p.m. to 5:00 p.m. on December 25th at the Student Center, aiming to [通用好处].\nFeaturing a variety of informative and engaging activities, this event offers a great opportunity to [具体活动内容]. Moreover, Professor Smith will be invited to [嘉宾或互动环节], and with thorough arrangements, it is bound to bring everyone a truly rewarding experience.\nInterested students may sign up by emailing 123@university.edu.cn before December 23rd. For further details, please feel free to contact us. We look forward to your active participation.\nThe Students' Union", zh:"告示 Notice·完整模板（标题/日期/正文/落款）", n:"标题 Notice 不加标点，正文不写称呼"},
  {c:"小作文·告示", s:"招募分支", en:"Meanwhile, volunteers / student assistants are needed to [筹备或协助职责]. Applicants are expected to be responsible, highly motivated, and good at communication, and relevant experience is preferred.", zh:"告示·含招募人员时的替换句"},
  {c:"小作文·告示", s:"常用词", en:"the Students' Union / Postgraduates' Association / our university", zh:"主办方常用词（学生会/研究生会/我校）"},
  {c:"小作文·告示", s:"常用词", en:"the Campus Singing / Speech Contest / the Chinese Culture Summer Camp / Festival / an International Academic Conference / a Campus Sports Research Project / a Library Orientation Session", zh:"活动或项目名称常用词"},

  // ============ 公文三类信 ============
  {c:"小作文·投诉信", s:"整篇模板", en:"Dear Sir or Madam,\nI am writing to file a complaint regarding one of your products.\nI have long been a loyal customer of your brand, yet this shopping experience really let me down. Just days after my purchase, faults appeared one after another, ranging from [问题1] to [问题2], causing considerable inconvenience in my daily life. According to your after-sales guarantee, I hope you can either send me a replacement or give me a full refund.\nThank you for looking into this matter. I would appreciate it if my request could receive due attention, and I look forward to your prompt reply.\nYours sincerely,\nLi Ming", zh:"投诉信·完整模板", n:"ranging from ... to ..."},
  {c:"小作文·投诉信", s:"常用词", en:"frequent shutdowns / a short-lived battery / an unstable system / unqualified materials / missing pages and printing errors", zh:"问题1/问题2 常用词（名词短语）"},
  {c:"小作文·申请信", s:"整篇模板", en:"Dear Sir or Madam,\nHaving learned from your notice that you are looking for [申请的职位或项目成员], I am keen to apply for this position / join this program.\nAs a senior student with a solid academic record, I believe I am well qualified for this role. For one thing, my academic training and practical experience in [相关领域] fit your requirements well, making me a strong candidate. For another, I am responsible, diligent, highly motivated, and good at communication. Once given the opportunity to join your team, I will spare no effort to perform all my duties well.\nThank you for your time and kind consideration. I look forward to hearing from you.\nYours sincerely,\nLi Ming", zh:"申请信·完整模板", n:"For one thing... For another..."},
  {c:"小作文·申请信", s:"常用词", en:"community volunteers / volunteers for the online teaching program / participants for your academic summer camp / a student assistant / club member / campus editor", zh:"申请职位/项目成员常用词"},
  {c:"小作文·申请信", s:"常用词", en:"organizing campus activities / cultural exchange / volunteer service and teamwork", zh:"相关领域常用词"},
  {c:"小作文·辞职信", s:"整篇模板", en:"Dear Mr. / Ms. [姓氏] / Sir or Madam,\nIt is with deep regret that I am writing to formally resign from my post as [职位名称].\nThroughout my time working here, I have greatly appreciated your generous support and got along very well with my colleagues. However, due to [辞职原因1] as well as [辞职原因2], I find myself unable to devote enough time and energy to this role. Under the circumstances, I feel it is best to step down, and I will ensure a smooth handover before leaving.\nI sincerely apologize for any inconvenience my departure may cause, and I wish you and all my colleagues continued success.\nYours sincerely,\nLi Ming", zh:"辞职信·完整模板", n:"It is with deep regret that..."},
  {c:"小作文·辞职信", s:"常用词", en:"an editor of the university magazine / a teaching / research assistant / a part-time receptionist", zh:"职位名称常用词"},
  {c:"小作文·辞职信", s:"常用词", en:"heavy academic pressure / my upcoming postgraduate entrance exam / family relocation to another city / a long daily commute", zh:"辞职原因1/2 常用词"},

  // ============ 会议纪要 ============
  {c:"小作文·会议纪要", s:"整篇模板", en:"Minutes of the Meeting on [会议主题]\n\nTime: From 2:00 p.m. to 4:00 p.m. on December 20th, 2026\nPlace: Student Center\nPresent: Faculty members and student representatives\nPresided by: Zhang Wei\n\nSummary:\nThe meeting focused on ways of [会议主题]. Following a thorough discussion, three feasible measures were put forward for adoption.\n\nAll attendees agreed that the top priority is to [举措1]. Moreover, it was considered necessary to [举措2]. In addition, joint efforts should be made to [举措3].\n\nOverall, the meeting offered a valuable opportunity for participants to share their ideas and experience on [会议主题], and it also helped to [会议意义].\n\nSubmitted by: Li Ming\nDate: December 21st, 2026", zh:"会议纪要·完整模板（齐头式）", n:"标题、文头、正文、落款均靠左顶格"},
  {c:"小作文·会议纪要", s:"常用词", en:"creating a better reading environment / building a green and energy-saving campus / enriching campus cultural life", zh:"会议主题常用词（-ing 短语）"},
  {c:"小作文·会议纪要", s:"常用词", en:"post clear rules at the library entrance / remind students not to bring smelly food inside / recruit student volunteers for daily supervision / reduce daily power waste and promote recycling", zh:"举措1/2/3 常用词（动词原形短语）"},
  {c:"小作文·会议纪要", s:"常用词", en:"reduce unnecessary conflicts among students / build a more harmonious and orderly campus / raise public awareness of environmental protection", zh:"会议意义常用词（动词原形短语）"}
];
