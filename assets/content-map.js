// assets/content-map.js

const contentMap = {
  siteUrl: "https://app-index-leyu.com.cn",
  primaryTag: "乐鱼体育",
  sections: [
    {
      id: "sports-live",
      title: "体育直播",
      tags: ["乐鱼体育", "足球", "篮球", "网球", "电竞"],
      description: "实时体育赛事直播与数据服务"
    },
    {
      id: "event-highlights",
      title: "赛事集锦",
      tags: ["乐鱼体育", "精彩回放", "进球瞬间", "赛后分析"],
      description: "热门赛事的高光时刻与深度复盘"
    },
    {
      id: "news-feed",
      title: "体育资讯",
      tags: ["乐鱼体育", "转会新闻", "赛前前瞻", "球星动态"],
      description: "最新体育新闻与专家评论"
    },
    {
      id: "community",
      title: "球迷社区",
      tags: ["乐鱼体育", "讨论区", "竞猜", "球迷故事"],
      description: "球迷互动与竞猜娱乐"
    },
    {
      id: "training-tips",
      title: "训练技巧",
      tags: ["乐鱼体育", "健身", "战术解析", "营养建议"],
      description: "专业训练指导与运动科学"
    }
  ]
};

function filterSectionsByTag(tag) {
  const lowerTag = tag.toLowerCase();
  return contentMap.sections.filter(section =>
    section.tags.some(t => t.toLowerCase().includes(lowerTag))
  );
}

function searchContent(query) {
  const lowerQuery = query.toLowerCase();
  const results = [];
  for (const section of contentMap.sections) {
    const matchTitle = section.title.toLowerCase().includes(lowerQuery);
    const matchDesc = section.description.toLowerCase().includes(lowerQuery);
    const matchTag = section.tags.some(t => t.toLowerCase().includes(lowerQuery));
    if (matchTitle || matchDesc || matchTag) {
      results.push({
        sectionId: section.id,
        title: section.title,
        matchedField: matchTitle ? "title" : matchDesc ? "description" : "tags",
        matchedValue: query
      });
    }
  }
  return results;
}

function getSectionById(id) {
  return contentMap.sections.find(section => section.id === id) || null;
}

function getAllTags() {
  const tagSet = new Set();
  contentMap.sections.forEach(section => {
    section.tags.forEach(tag => tagSet.add(tag));
  });
  return Array.from(tagSet).sort();
}

function generateTagCloud() {
  const tagCount = {};
  contentMap.sections.forEach(section => {
    section.tags.forEach(tag => {
      tagCount[tag] = (tagCount[tag] || 0) + 1;
    });
  });
  return Object.entries(tagCount)
    .sort((a, b) => b[1] - a[1])
    .map(([tag, count]) => ({ tag, count }));
}

// Simple demo usage (uncomment to test in Node.js):
// console.log("All tags:", getAllTags());
// console.log("Filter by '篮球':", filterSectionsByTag("篮球"));
// console.log("Search '直播':", searchContent("直播"));
// console.log("Tag cloud:", generateTagCloud());