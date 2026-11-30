/* 大作文模板（南萧「一页纸」模版部分）—— 三个版本，可切换查看 */
window.DA_TEMPLATES = [
  {
    id: 'full',
    name: '满分版本',
    desc: '完整表达最丰富，含图画 / 图表 / 文本三类分支，图表再分动态图与静态图。',
    blocks: [
      {
        h: '第一段 · 总起',
        items: [
          { label: '图画', en: 'Though deceptively simple, this scene conveys a meaningful message: 【图画描述】. It serves as a compelling testament to the significance of 【主题词】.', zh: '尽管画面看似简单，却传递出深刻的寓意：【图画描述】。它有力地证明了【主题词】的重要性。' },
          { label: '图表', en: 'The figures in the bar chart/line chart/pie chart/table reveal notable changes/differences concerning 【主题词】.', zh: '条形图／折线图／饼图／表格中的数据，揭示了有关【主题词】的显著变化／差异。' },
          { label: '图表·动态图', en: 'Between 【起始时间】 and 【终止时间】, the number/proportion of 【类别一】 rose/fell from about 【数据1】 to around 【数据2】, while that of 【类别二】 increased/decreased slightly/sharply from roughly 【数据3】 to approximately 【数据4】. By contrast, the figure for 【类别三】 remained broadly stable at around 【数据5】.', zh: '从【起始时间】到【终止时间】，【类别一】的数量／比例从约【数据1】上升／下降至约【数据2】；【类别二】则从约【数据3】小幅／大幅增加／减少至约【数据4】。相比之下，【类别三】的相应数值保持在约【数据5】，总体稳定。' },
          { label: '图表·静态图', en: '【类别一】 accounts for the largest share, at 【最大比例】, followed by 【类别二】, 【类别三】 and 【类别四】 at 【第二比例】, 【第三比例】 and 【第四比例】 respectively.', zh: '【类别一】占比最高，达到【最大比例】；随后是【类别二】、【类别三】和【类别四】，分别占【第二比例】、【第三比例】和【第四比例】。' },
          { label: '文本评论', en: '【主题词】 has long been a subject of public debate. The passage offers a fresh perspective on this issue, arguing that 【提炼文段大意】. While this view may not convince everyone, I find it original and illuminating, and I agree with it wholeheartedly.', zh: '长期以来，【主题词】一直是公众讨论的议题。上述文段为这一问题提供了新的视角，主张【提炼文段大意】。虽然这一观点未必能说服所有人，但我认为它新颖而富有启发性，并完全赞同。' }
        ]
      },
      {
        h: '第二段 · 中心段落',
        items: [
          { label: '', en: '【主题词】 has attracted attention, not least because of its far-reaching implications. At the individual level, it is reflected in the way people 【具体行为】, ultimately contributing to 【可见成果】. National policies on 【相关领域】 likewise focus on empowering individuals to 【个人能力/行为】. Beyond personal advancement, this principle can strengthen communities by 【社会效果】, laying the groundwork for sustainable progress. This is in line with national strategies for 【相关战略】: as this principle takes root, 【社会变化】.', zh: '【主题词】受到关注，一个重要原因是其影响深远。在个人层面，它体现在人们【具体行为】的方式之中，最终有助于【可见成果】。国家在【相关领域】方面的政策，同样着重于使个人能够【个人能力/行为】。除个人发展之外，这一原则还可以通过【社会效果】增强社区，为可持续进步奠定基础。这与国家的【相关战略】相契合：随着这一理念逐渐扎根，【社会变化】。' }
        ]
      },
      {
        h: '第三段 · 总结',
        items: [
          { label: '', en: 'In conclusion, a rational consensus has emerged that both individuals and communities benefit immeasurably when 【主题词】 guides action. Promoting this principle is therefore not merely advisable but essential for holistic development.', zh: '总之，人们已经形成一种基于理性认识的共识，即当【主题词】指导行动时，个人与社区都能获得不可估量的益处。因此，倡导这一原则不仅可取，而且是全面发展的必要条件。' }
        ]
      }
    ]
  },
  {
    id: 'simple',
    name: '简化版本',
    desc: '满分版的精简写法，第二段语料固定，背写量更少。',
    blocks: [
      {
        h: '第一段 · 总起',
        items: [
          { label: '按材料选用对应写法（以图画起手展示）', en: 'Though deceptively simple, this scene conveys a meaningful message: 【图画描述】. It serves as a compelling testament to the significance of 【主题词】.', zh: '尽管画面看似简单，却传递出深刻的寓意：【图画描述】。它有力地证明了【主题词】的重要性。' }
        ]
      },
      {
        h: '第二段 · 中心段落',
        items: [
          { label: '', en: '【主题词】 has attracted attention, not least because of its far-reaching implications. At the individual level, it is reflected in the way people 【具体行为】, ultimately contributing to personal development and well-being. National policies on 【相关领域】 likewise focus on empowering individuals to achieve their full potential. Beyond personal advancement, this principle can strengthen communities by 【社会效果】, laying the groundwork for sustainable progress. As this principle takes root across society, it creates a ripple effect that benefits social harmony and long-term prosperity.', zh: '【主题词】受到关注，一个重要原因是其影响深远。在个人层面，它体现在人们【具体行为】的方式之中，最终有助于个人发展与福祉。国家在【相关领域】方面的政策，同样着重于使个人能够充分发挥自身潜能。除个人发展之外，这一原则还可以通过【社会效果】增强社区，为可持续进步奠定基础。随着这一理念在全社会逐渐扎根，它会产生连锁效应，促进社会和谐与长期繁荣。' }
        ]
      },
      {
        h: '第三段 · 总结',
        items: [
          { label: '', en: 'In conclusion, a rational consensus has emerged that both individuals and communities benefit immeasurably when 【主题词】 guides action. Promoting this principle is therefore not merely advisable but essential for holistic development.', zh: '总之，人们已经形成一种基于理性认识的共识，即当【主题词】指导行动时，个人与社区都能获得不可估量的益处。因此，倡导这一原则不仅可取，而且是全面发展的必要条件。' }
        ]
      }
    ]
  },
  {
    id: 'fast',
    name: '速通版本',
    desc: '最快上手，第二段用〔1〕~〔5〕编号句按优先级拼接，图画/图表/文本各有对应句。',
    blocks: [
      {
        h: '第一段 · 总起',
        items: [
          { label: '', en: 'Though deceptively simple, this scene / this 【图表名称】 / this passage conveys a meaningful message: 【图画／图表／文本描述】. It serves as a compelling testament to the significance of 【主题词】.', zh: '尽管画面／【图表名称】／文本看似简单，却传递出深刻的寓意／信息：【图画／图表／文本描述】。它有力地证明了【主题词】的重要性。' }
        ]
      },
      {
        h: '第二段 · 中心段落',
        items: [
          { label: '〔1〕优先级顺序：图画／图表／文本', en: 'To begin with, experience suggests that 【主题词】 finds direct expression in phenomena exemplified by the way people 【具体行为】.', zh: '首先，从经验上讲，【主题词】直接体现在以人们【具体行为】为代表的现象之中。' },
          { label: '〔1〕优先级顺序：图表／图画／文本', en: 'To begin with, experience suggests that this trend/pattern can be explained in part by people\'s desire to 【具体行为】.', zh: '首先，从经验上讲，这一趋势／模式可以部分归因于人们【具体行为】的愿望。' },
          { label: '〔2〕二选一', en: 'This is hardly surprising, as people tend to favour behaviour they believe will have desirable consequences.', zh: '这并不令人意外，因为人们倾向于选择自己认为会带来理想结果的行为。' },
          { label: '〔2〕二选一（另一句）', en: 'Those who value such practices are exemplars of self-improvement and higher achievement.', zh: '重视这类做法的人，是自我完善和更高成就的典范。' },
          { label: '〔3〕', en: 'However, we should recognise that social conditions fundamentally shape the choices available to individuals.', zh: '然而，我们应该认识到，社会条件从根本上塑造了个人能够作出的选择。' },
          { label: '〔4〕优先级顺序：图表／图画／文本', en: 'From this perspective, it is the promotion of national strategies for 【相关战略】 that provides impetus for these developments.', zh: '基于这一认识，正是国家在【相关战略】方面的战略倡导与推广，为这些发展变化提供了动力。' },
          { label: '〔4〕优先级顺序：图画／图表／文本', en: 'From this perspective, a shared commitment to 【相关战略】 can create the conditions for communities and nations to flourish in harmony, laying the groundwork for sustainable progress.', zh: '基于这一认识，对【相关战略】的共同坚持能够为社区和国家在和谐中蓬勃发展创造条件，为可持续进步奠定基础。' },
          { label: '〔5〕', en: 'A study / An article published by 【权威机构／期刊】 lends support to the view that 【主题词】 plays an important role in driving this trend / fostering community prosperity.', zh: '【权威机构／期刊】刊载的一项研究／一篇文章支持这样一种观点，即【主题词】在推动这一趋势／促进社区繁荣方面发挥着重要作用。' },
          { label: '〔5〕（另一句）', en: 'A study / An article published by 【权威机构／期刊】 lends support to the view that societies placing greater emphasis on 【主题词】 enjoy higher levels of vitality and prosperity, a pattern consistent across multiple indicators.', zh: '【权威机构／期刊】刊载的一项研究／一篇文章支持这样一种观点，即更重视【主题词】的社会拥有更高水平的活力与繁荣，这一模式在多项指标上保持一致。' }
        ]
      },
      {
        h: '第三段 · 总结',
        items: [
          { label: '', en: 'In conclusion, a rational consensus has emerged that both individuals and communities benefit immeasurably when 【主题词】 guides action. Promoting this principle is therefore not merely advisable but essential for holistic development.', zh: '总之，人们已经形成一种基于理性认识的共识，即当【主题词】指导行动时，个人与社区都能获得不可估量的益处。因此，倡导这一原则不仅可取，而且是全面发展的必要条件。' }
        ]
      }
    ]
  }
];
