import type { SidebarsConfig } from "@docusaurus/plugin-content-docs";

const sidebar: SidebarsConfig = {
  apisidebar: [
    {
      type: "doc",
      id: "spider/犇站爬虫-http-api",
    },
    {
      type: "category",
      label: "任务队列",
      items: [
        {
          type: "doc",
          id: "spider/请求抓取",
          label: "请求抓取",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "spider/获取任务列表",
          label: "获取任务列表",
          className: "api-method get",
        },
      ],
    },
  ],
};

export default sidebar.apisidebar;
