const NOTION_API_KEY = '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';
const HEADERS = {
  'Authorization': `Bearer ${NOTION_API_KEY}`,
  'Notion-Version': '2022-06-28',
  'Content-Type': 'application/json'
};

async function main() {
  console.log("Searching for EventHive page...");
  const searchRes = await fetch('https://api.notion.com/v1/search', {
    method: 'POST',
    headers: HEADERS,
    body: JSON.stringify({
      query: 'EventHive',
      filter: {
        value: 'page',
        property: 'object'
      }
    })
  });
  
  const searchData = await searchRes.json();
  if (searchData.error) {
    console.error("Search failed:", searchData);
    return;
  }
  
  const page = searchData.results[0];
  if (!page) {
    console.error("Could not find EventHive page. Has it been shared with the integration?");
    return;
  }
  
  console.log(`Found EventHive page with ID: ${page.id}`);
  
  // Create Database
  console.log("Creating Prompt Log Database...");
  const dbRes = await fetch('https://api.notion.com/v1/databases', {
    method: 'POST',
    headers: HEADERS,
    body: JSON.stringify({
      parent: {
        type: "page_id",
        page_id: page.id
      },
      title: [
        {
          type: "text",
          text: {
            content: "Prompt Log"
          }
        }
      ],
      properties: {
        "Name": {
          title: {}
        },
        "Prompt": {
          rich_text: {}
        },
        "Action Taken": {
          rich_text: {}
        },
        "Session Date": {
          date: {}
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
  console.log(`Created Database with ID: ${dbId}`);
  
  const prompts = [
    {
      id: "1",
      prompt: "make a prompt log for all the prompts that i have given you while working on this app",
      action: "Created prompt_log.md file to track current and future prompts."
    },
    {
      id: "2",
      prompt: "yes",
      action: "Initialized prompt_log.md with the first entries."
    },
    {
      id: "3",
      prompt: "ok now lets refine the Discover page of our app, there is no map, i want a real map from the google maps, so that the user can choose whatever area and can see the events happening, use this api key : AIzaSyC4RrpYSP5rjAqZ81dD6y8801SNHqO3IzY",
      action: "Replaced the static map placeholder in the Discover page with an interactive Google Map using the provided API key."
    },
    {
      id: "4",
      prompt: "now i can see the map, but i cannot select locations and do stuff, i want the map so that the user will get the option to get their current location and according to that they can see the nearby events, also the filters section on this page is doing nothing, make it responsive and make the user select everything based on their choice, improve and refine everything",
      action: "Implemented geolocation, map controls, interactive filters (Category, Date, Price, Experience), and a responsive Event Preview Card."
    },
    {
      id: "5",
      prompt: "now mark some events in my map, so that whenever user uses its current location, they can see the nearby events, use some kind of markers for offline and online events, also make the date range work and let people filter it and the app should show the filtered areas",
      action: "Dynamically generated events near the user's geolocation. Used distinct markers for Online vs Offline events. Implemented map bounds fitting so the map automatically zooms/pans to show the filtered events."
    },
    {
      id: "6",
      prompt: "it is not taking my actual current location, fix this",
      action: "Fixed a bounding box bug where the map was zooming out to try and fit both the old San Francisco mock events AND the new local events simultaneously."
    },
    {
      id: "7",
      prompt: "use the notion access token and make a Prompt Log as a database in the EventHive and add all the prompts till now there and keep updating it : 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",
      action: "Created a Node script to interact with the Notion API, created the Prompt Log database, and migrated all prompts."
    }
  ];
  
  const today = new Date().toISOString().split('T')[0];
  
  for (const item of prompts) {
    console.log(`Adding prompt ${item.id}...`);
    await fetch('https://api.notion.com/v1/pages', {
      method: 'POST',
      headers: HEADERS,
      body: JSON.stringify({
        parent: { database_id: dbId },
        properties: {
          "Name": {
            title: [
              {
                text: { content: `Prompt ${item.id}` }
              }
            ]
          },
          "Prompt": {
            rich_text: [
              {
                text: { content: item.prompt.substring(0, 2000) }
              }
            ]
          },
          "Action Taken": {
            rich_text: [
              {
                text: { content: item.action.substring(0, 2000) }
              }
            ]
          },
          "Session Date": {
            date: { start: today }
          }
        }
      })
    });
  }
  
  console.log("All prompts added to Notion!");
}

main().catch(console.error);
