function outputSuggestions(type) {
  if (type === "person") {
    return [
      {
        id: "bio",
        label: "人物小传",
        description: "生成适合展陈和公众号的 150 字人物介绍。",
        outputType: "bio"
      },
      {
        id: "guide",
        label: "导览讲解词",
        description: "生成 30 秒口播，适合现场讲解。",
        outputType: "guide_script"
      },
      {
        id: "relation",
        label: "关系摘要",
        description: "解释这个人与空间、事件和主题的连接。",
        outputType: "relation_summary"
      }
    ];
  }

  if (type === "space") {
    return [
      {
        id: "guide",
        label: "空间导览词",
        description: "生成适合参观动线的讲解词。",
        outputType: "guide_script"
      },
      {
        id: "relation",
        label: "关系摘要",
        description: "解释空间连接的人物与事件。",
        outputType: "relation_summary"
      },
      {
        id: "route",
        label: "到访路线",
        description: "把空间放进一条可讲述的古村路线。",
        outputType: "route"
      }
    ];
  }

  if (type === "event") {
    return [
      {
        id: "recap",
        label: "活动复盘",
        description: "生成适合展示的事件摘要。",
        outputType: "relation_summary"
      },
      {
        id: "guide",
        label: "现场讲解词",
        description: "生成 30 秒活动讲解。",
        outputType: "guide_script"
      }
    ];
  }

  return [
    {
      id: "summary",
      label: "关系摘要",
      description: "生成该主题下人物、空间与事件的关系说明。",
      outputType: "relation_summary"
    },
    {
      id: "route",
      label: "主题路线",
      description: "根据相关条目生成参观路线。",
      outputType: "route"
    },
    {
      id: "style",
      label: "展陈文案",
      description: "生成适合大屏展示的主题文案。",
      outputType: "style_summary"
    }
  ];
}

function relationSentence(entry, entriesById) {
  const relations = entry.relations || [];
  if (!relations.length) return "";

  const labels = relations
    .map((relation) => entriesById.get(relation.targetId)?.title || relation.targetId)
    .slice(0, 4);

  return labels.length ? ` 相关连接包括：${labels.join("、")}。` : "";
}

export function buildTemplateAnswer(query, context) {
  const primary = context.entries[0];
  if (!primary) {
    return {
      mode: "template",
      query,
      answerTitle: "当前资料库没有找到明确证据",
      answer:
        "我没有在当前 Wiki 条目和资料索引中找到足够可靠的证据。可以换一个人物、空间、事件或年份继续查询。",
      resultType: "mixed",
      relatedEntryIds: [],
      sourceIds: [],
      imageIds: [],
      suggestedOutputs: []
    };
  }

  const entriesById = new Map((context.allEntries || context.entries).map((entry) => [entry.id, entry]));
  const relationEntryIds = (primary.relations || []).map((relation) => relation.targetId);
  const relatedEntryIds = Array.from(
    new Set([...context.entries.map((entry) => entry.id), ...relationEntryIds])
  );
  const sourceIds = Array.from(
    new Set([
      ...(primary.sources || []).map((source) => source.sourceId),
      ...context.sources.map((source) => source.id)
    ])
  ).slice(0, 10);
  const imageIds = Array.from(
    new Set(context.entries.flatMap((entry) => entry.images || []))
  ).slice(0, 10);
  const relationText = relationSentence(primary, entriesById);
  const supporting = context.sources.slice(0, 3).map((source) => source.title).filter(Boolean);
  const supportText = supporting.length ? ` 可追溯来源包括：${supporting.join("、")}。` : "";

  return {
    mode: "template",
    query,
    answerTitle: `${primary.title}：${primary.summary}`,
    answer: `${primary.body || primary.summary}${relationText}${supportText}`,
    resultType: primary.type,
    relatedEntryIds,
    sourceIds,
    imageIds,
    suggestedOutputs: outputSuggestions(primary.type)
  };
}
