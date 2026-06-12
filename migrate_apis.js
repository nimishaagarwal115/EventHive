

const NOTION_API_KEY = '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';
const DATABASE_ID = '37bd5d77-eb0a-81ce-b101-c52ef90f63e8';

const HEADERS = {
  'Authorization': `Bearer ${NOTION_API_KEY}`,
  'Notion-Version': '2022-06-28',
  'Content-Type': 'application/json'
};

const apis = [
  { endpoint: "/auth/register", method: "POST", desc: "This API is to register a user successfully using username, email and password.", status: "To Do" },
  { endpoint: "/auth/login", method: "POST", desc: "This API is to login a user using email and password.", status: "To Do" },
  { endpoint: "/events", method: "POST", desc: "Create a new event.", status: "To Do" },
  { endpoint: "/events", method: "GET", desc: "Get a list of all available events.", status: "To Do" },
  { endpoint: "/events/:id", method: "GET", desc: "Get detailed information for a specific event by ID.", status: "To Do" },
  { endpoint: "/events/:id", method: "PUT", desc: "Update an existing event.", status: "To Do" },
  { endpoint: "/events/:id", method: "DELETE", desc: "Delete an event.", status: "To Do" },
  { endpoint: "/rsvp", method: "POST", desc: "RSVP to a specific event (Accept/Decline/Maybe).", status: "To Do" },
  { endpoint: "/events/:id/attendees", method: "GET", desc: "Get a list of all attendees for a specific event.", status: "To Do" },
  { endpoint: "/chat/message", method: "POST", desc: "Send a real-time message to an event chat room.", status: "To Do" },
  { endpoint: "/chat/:eventId", method: "GET", desc: "Fetch message history for an event chat room.", status: "To Do" },
  { endpoint: "/media/upload", method: "POST", desc: "Upload images to the event media gallery.", status: "To Do" },
  { endpoint: "/media/:eventId", method: "GET", desc: "Fetch all images associated with a specific event.", status: "To Do" }
];

async function main() {
  for (const api of apis) {
    console.log(`Adding ${api.endpoint} (${api.method})...`);
    const res = await fetch('https://api.notion.com/v1/pages', {
      method: 'POST',
      headers: HEADERS,
      body: JSON.stringify({
        parent: { database_id: DATABASE_ID },
        properties: {
          "Endpoints": {
            title: [ { text: { content: api.endpoint } } ]
          },
          "Methods": {
            select: { name: api.method }
          },
          "Description": {
            rich_text: [ { text: { content: api.desc } } ]
          },
          "Implementation": {
            select: { name: api.status }
          }
        }
      })
    });
    
    const data = await res.json();
    if (data.error) {
      console.error(`Failed to add API doc for ${api.endpoint}:`, data);
    } else {
      console.log(`Successfully added ${api.endpoint}!`);
    }
  }
}

main().catch(console.error);
