const NOTION_API_KEY = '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';
const DATABASE_ID = '37bd5d77-eb0a-8164-9ae4-dcdd9546d0e4';

const HEADERS = {
  'Authorization': `Bearer ${NOTION_API_KEY}`,
  'Notion-Version': '2022-06-28',
  'Content-Type': 'application/json'
};

async function addPrompt(id, promptText, actionText) {
  const today = new Date().toISOString().split('T')[0];
  const res = await fetch('https://api.notion.com/v1/pages', {
    method: 'POST',
    headers: HEADERS,
    body: JSON.stringify({
      parent: { database_id: DATABASE_ID },
      properties: {
        "Name": {
          title: [ { text: { content: `Prompt ${id}` } } ]
        },
        "Prompt": {
          rich_text: [ { text: { content: promptText.substring(0, 2000) } } ]
        },
        "Action Taken": {
          rich_text: [ { text: { content: actionText.substring(0, 2000) } } ]
        },
        "Session Date": {
          date: { start: today }
        }
      }
    })
  });
  
  const data = await res.json();
  if (data.error) {
    console.error("Failed to add prompt:", data);
  } else {
    console.log(`Successfully added Prompt ${id} to Notion database!`);
  }
}

const args = process.argv.slice(2);
if (args.length >= 3) {
  addPrompt(args[0], args[1], args[2]).catch(console.error);
} else {
  console.log("Usage: node add_prompt_to_notion.js <id> <prompt_text> <action_text>");
}
