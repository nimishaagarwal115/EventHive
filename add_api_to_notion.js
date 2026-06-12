

const NOTION_API_KEY = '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';
const DATABASE_ID = '37bd5d77-eb0a-81ce-b101-c52ef90f63e8';

const HEADERS = {
  'Authorization': `Bearer ${NOTION_API_KEY}`,
  'Notion-Version': '2022-06-28',
  'Content-Type': 'application/json'
};

async function addApiDoc(endpoint, method, description, status) {
  const res = await fetch('https://api.notion.com/v1/pages', {
    method: 'POST',
    headers: HEADERS,
    body: JSON.stringify({
      parent: { database_id: DATABASE_ID },
      properties: {
        "Endpoints": {
          title: [ { text: { content: endpoint } } ]
        },
        "Methods": {
          select: { name: method }
        },
        "Description": {
          rich_text: [ { text: { content: description } } ]
        },
        "Implementation": {
          select: { name: status }
        }
      }
    })
  });
  
  const data = await res.json();
  if (data.error) {
    console.error("Failed to add API doc:", data);
  } else {
    console.log(`Successfully added ${endpoint} API doc to Notion!`);
  }
}

const args = process.argv.slice(2);
if (args.length >= 4) {
  addApiDoc(args[0], args[1], args[2], args[3]).catch(console.error);
} else {
  console.log("Usage: node add_api_to_notion.js <endpoint> <method> <description> <status>");
}
