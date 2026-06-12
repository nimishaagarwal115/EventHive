const NOTION_API_KEY = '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';
const EVENTHIVE_PAGE_ID = '379d5d77-eb0a-8022-81bc-d8d58451983d'; // Obtained from previous run

const HEADERS = {
  'Authorization': `Bearer ${NOTION_API_KEY}`,
  'Notion-Version': '2022-06-28',
  'Content-Type': 'application/json'
};

async function main() {
  console.log("Creating API Documentation Database...");
  const dbRes = await fetch('https://api.notion.com/v1/databases', {
    method: 'POST',
    headers: HEADERS,
    body: JSON.stringify({
      parent: {
        type: "page_id",
        page_id: EVENTHIVE_PAGE_ID
      },
      title: [
        {
          type: "text",
          text: {
            content: "API Documentation"
          }
        }
      ],
      properties: {
        "Endpoints": {
          title: {}
        },
        "Methods": {
          select: {
            options: [
              { name: "GET", color: "blue" },
              { name: "POST", color: "purple" },
              { name: "PUT", color: "orange" },
              { name: "DELETE", color: "red" },
              { name: "PATCH", color: "yellow" }
            ]
          }
        },
        "Description": {
          rich_text: {}
        },
        "Implementation": {
          select: {
            options: [
              { name: "Done", color: "green" },
              { name: "In progress", color: "yellow" },
              { name: "To Do", color: "gray" }
            ]
          }
        }
      }
    })
  });
  
  const dbData = await dbRes.json();
  if (dbData.error) {
    console.error("Failed to create database:", dbData);
    return;
  }
  
  const dbId = dbData.id;
  console.log(`Created API Database with ID: ${dbId}`);
  
  // Create a helper script for future use with the new DB ID
  const fs = require('fs');
  const helperScript = `const NOTION_API_KEY = '${NOTION_API_KEY}';
const DATABASE_ID = '${dbId}';

const HEADERS = {
  'Authorization': \`Bearer \${NOTION_API_KEY}\`,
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
    console.log(\`Successfully added \${endpoint} API doc to Notion!\`);
  }
}

const args = process.argv.slice(2);
if (args.length >= 4) {
  addApiDoc(args[0], args[1], args[2], args[3]).catch(console.error);
} else {
  console.log("Usage: node add_api_to_notion.js <endpoint> <method> <description> <status>");
}
`;

  fs.writeFileSync('add_api_to_notion.js', helperScript);
  console.log("Created add_api_to_notion.js helper script.");

  // Now let's add an entry for the Google Maps API we just used as our first API doc
  console.log("Adding Google Maps API as the first entry...");
  const entryRes = await fetch('https://api.notion.com/v1/pages', {
    method: 'POST',
    headers: HEADERS,
    body: JSON.stringify({
      parent: { database_id: dbId },
      properties: {
        "Endpoints": {
          title: [ { text: { content: "Google Maps JS API (via @react-google-maps/api)" } } ]
        },
        "Methods": {
          select: { name: "GET" }
        },
        "Description": {
          rich_text: [ { text: { content: "Loads Google Maps API to render the Discovery Map and provides Geolocation and bounds fitting." } } ]
        },
        "Implementation": {
          select: { name: "Done" }
        }
      }
    })
  });
  
  const entryData = await entryRes.json();
  if (entryData.error) {
    console.error("Failed to add entry:", entryData);
  } else {
    console.log("Successfully logged Google Maps API.");
  }
}

main().catch(console.error);
