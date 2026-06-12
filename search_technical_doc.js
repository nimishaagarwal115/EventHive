const NOTION_API_KEY = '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';
const HEADERS = {
  'Authorization': `Bearer ${NOTION_API_KEY}`,
  'Notion-Version': '2022-06-28',
  'Content-Type': 'application/json'
};

async function main() {
  console.log("Searching for Technical Doc...");
  const searchRes = await fetch('https://api.notion.com/v1/search', {
    method: 'POST',
    headers: HEADERS,
    body: JSON.stringify({
      query: 'Technical Doc',
    })
  });
  
  const searchData = await searchRes.json();
  if (searchData.error) {
    console.error("Search failed:", searchData);
    return;
  }
  
  const results = searchData.results;
  console.log(`Found ${results.length} results.`);
  
  for (const page of results) {
    console.log(`- Type: ${page.object}, ID: ${page.id}`);
    if (page.object === 'page') {
      const titleProp = Object.values(page.properties).find(p => p.type === 'title');
      if (titleProp && titleProp.title.length > 0) {
        console.log(`  Title: ${titleProp.title[0].plain_text}`);
      }
    }
  }
  
  const page = results.find(r => r.object === 'page');
  if (page) {
    console.log(`\nFetching blocks for page ID: ${page.id}...`);
    
    async function fetchBlocks(blockId, depth = "") {
      let blocks = [];
      let cursor = undefined;
      do {
        const url = `https://api.notion.com/v1/blocks/${blockId}/children${cursor ? `?start_cursor=${cursor}` : ''}`;
        const res = await fetch(url, { method: 'GET', headers: HEADERS });
        const data = await res.json();
        if (data.error) break;
        blocks.push(...data.results);
        cursor = data.has_more ? data.next_cursor : undefined;
      } while (cursor);
      
      for (const block of blocks) {
        if (block.type === 'paragraph' && block.paragraph.rich_text.length > 0) {
          console.log(`${depth}P: ${block.paragraph.rich_text.map(t => t.plain_text).join('')}`);
        } else if (block.type.startsWith('heading_') && block[block.type].rich_text.length > 0) {
          console.log(`${depth}H: ${block[block.type].rich_text.map(t => t.plain_text).join('')}`);
        } else if (block.type === 'bulleted_list_item' && block.bulleted_list_item.rich_text.length > 0) {
          console.log(`${depth}*: ${block.bulleted_list_item.rich_text.map(t => t.plain_text).join('')}`);
        } else if (block.type === 'table') {
          console.log(`${depth}TABLE block found:`);
          await fetchBlocks(block.id, depth + "  ");
        } else if (block.type === 'table_row') {
          const cells = block.table_row.cells.map(cell => cell.map(t => t.plain_text).join(''));
          console.log(`${depth}ROW: | ${cells.join(' | ')} |`);
        }
      }
    }
    
    await fetchBlocks(page.id);
  }
}

main().catch(console.error);
