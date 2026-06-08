import { Content } from "../types";

export async function getNotionContent(): Promise<Content[]> {
  const data: Content[] = [];
  let cursor: string | undefined;

  for(;;) {
    const content = await fetchContent(cursor);
    for (let key in content.results) {
      data.push({
        link: content.results[key].properties["Link"].url,
        number: content.results[key].properties["Number"].number,
        title: content.results[key].properties["Product Title"].title[0].plain_text
      })
    }
    if (!content.has_more) break;
    cursor = content.next_cursor;
  }

  return data;
}

async function fetchContent(cursor?: string) {
  const notionToken = process.env["NOTION_TOKEN"];
  const notionVersion = process.env["NOTION_VERSION"];
  const notionDatasource = process.env["NOTION_DATASOURCE"];

  const requestBody = {
    page_size: 100,
    start_cursor: cursor,
  }

  const resource = await fetch(`https://api.notion.com/v1/data_sources/${notionDatasource}/query`, {
    method: "POST",
    headers: {
      "Notion-Version": notionVersion as string,
      Authorization: notionToken as string,
      "Content-Type": "application/json"
    },
    body: JSON.stringify(requestBody)
  })

  return await resource.json();
}