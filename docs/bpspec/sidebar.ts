import type { SidebarsConfig } from "@docusaurus/plugin-content-docs";

const sidebar: SidebarsConfig = {
  apisidebar: [
    {
      type: "doc",
      id: "bpspec/犇站-api",
    },
    {
      type: "category",
      label: "用户历史",
      items: [
        {
          type: "doc",
          id: "bpspec/get-history-feed",
          label: "用户历史",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "bpspec/get-history-username-by-uid",
          label: "获取这个用户曾经/当前使用的用户名",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "bpspec/get-history-uid-by-username",
          label: "查询曾经使用过相同名字的所有用户 ID",
          className: "api-method get",
        },
      ],
    },
    {
      type: "category",
      label: "检索",
      items: [
        {
          type: "doc",
          id: "bpspec/get-feed",
          label: "通过犇犇 ID 查找犇犇",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "bpspec/search-db",
          label: "通过数据库查询进行检索",
          className: "api-method get",
        },
      ],
    },
    {
      type: "category",
      label: "统计",
      items: [
        {
          type: "doc",
          id: "bpspec/get-statistics",
          label: "获取每日/累计的数据量统计",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "bpspec/get-heatmap",
          label: "统计用户一年中每日的犇犇数量（热力图）",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "bpspec/get-activity-circle",
          label: "计算并获取用户社交圈（犇圈）",
          className: "api-method get",
        },
      ],
    },
    {
      type: "category",
      label: "杂项",
      items: [
        {
          type: "doc",
          id: "bpspec/get-random",
          label: "获取一条随机犇犇（未下架）",
          className: "api-method get",
        },
      ],
    },
    {
      type: "category",
      label: "实用工具",
      items: [
        {
          type: "doc",
          id: "bpspec/who-at-me",
          label: "找到近 24h 内提及（@）到指定用户名的犇犇",
          className: "api-method get",
        },
      ],
    },
  ],
};

export default sidebar.apisidebar;
