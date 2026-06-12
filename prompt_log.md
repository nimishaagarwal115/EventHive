# Prompt Log

This file tracks the prompts and requests made to the AI assistant during the development of this application.

## Session: 2026-06-10

### Prompts

1. **Prompt:** "make a prompt log for all the prompts that i have given you while working on this app"
   - **Action Taken:** Created this `prompt_log.md` file to track current and future prompts, as history from previous sessions was unavailable.
2. **Prompt:** "yes" (in response to creating this file)
   - **Action Taken:** Initialized `prompt_log.md` with the first entries.
3. **Prompt:** "ok now lets refine the Discover page of our app, there is no map, i want a real map from the google maps, so that the user can choose whatever area and can see the events happening, use this api key : AIzaSyC4RrpYSP5rjAqZ81dD6y8801SNHqO3IzY"
   - **Action Taken:** Replaced the static map placeholder in the Discover page with an interactive Google Map using the provided API key. Added custom `OverlayView` markers for the initial mock events.
4. **Prompt:** "now i can see the map, but i cannot select locations and do stuff, i want the map so that the user will get the option to get their current location and according to that they can see the nearby events, also the filters section on this page is doing nothing, make it responsive and make the user select everything based on their choice, improve and refine everything"
   - **Action Taken:** Implemented geolocation, map controls, interactive filters (Category, Date, Price, Experience), and a responsive Event Preview Card.
5. **Prompt:** "now mark some events in my map, so that whenever user uses its current location, they can see the nearby events, use some kind of markers for offline and online events, also make the date range work and let people filter it and the app should show the filtered areas"
   - **Action Taken:** Will dynamically generate events near the user's geolocation so the map isn't empty there. Will use distinct markers for Online vs Offline events. Will implement map bounds fitting so the map automatically zooms/pans to show the filtered events ("filtered areas").
6. **Prompt:** "it is not taking my actual current location, fix this"
   - **Action Taken:** Fixed a bounding box bug where the map was zooming out to try and fit both the old San Francisco mock events AND the new local events simultaneously. Now, it correctly clears the old events and smoothly zooms in exactly on your location.
7. **Prompt:** "Generate complete Swagger/OpenAPI documentation for the EventHive backend., also update my notion docs : api doc and prompt log for everything being done. Prepare EventHive backend for deployment."
   - **Action Taken:** Generated Health endpoint, Production configuration, Deployment guide, and CORS production configuration.
8. **Prompt:** "Analyze my entire frontend application and generate a backend integration report. Connect the Authentication module to the frontend."
   - **Action Taken:** Created centralized Axios API client (`eventService` and `mediaService`), configured backend base URL, and connected Register/Login screens. Store JWT token securely.
9. **Prompt:** "Connect Event Management module to the frontend."
   - **Action Taken:** Replaced mock event data with backend data for Map and Hub. Refactored Event Hub to handle dynamic IDs.
10. **Prompt:** "Proceed with Event Management integration. Use the real Media Upload endpoint. Create event first, then upload banner/image using FormData..."
    - **Action Taken:** Converted CreateEvent.jsx into a stateful 5-step form. Integrated Cloudinary media uploads. Changed routing from /hub to /hub/:id. Added loading and empty states.
11. **Prompt:** "when i created the event, i am not sure if it has published by event or not, neither it was visible on the map, fix this and also my Home page is no more visible!!, fix that and it is not easy for a person to give latitude and longitude to create event, refine those also"
    - **Action Taken:** Added a success state to CreateEvent.jsx. Integrated Google Maps Autocomplete for address lookup. Added fallback `/hub` route.
12. **Prompt:** "nothing is visible in my web app when i run the localhost link!! fix this perfectly without any errors"
    - **Action Taken:** Fixed missing `Navigate` import in App.jsx which crashed the React router.
13. **Prompt:** "i can see it now but what are you doing?? u removed my home page and replaced it with the discover page, keep both pages seperate and bring back my home page... then the 2nd error is that when i am creating the event, it is not able to search because map is nnot build there properly... then update my prompt log and api doc in my notion"
    - **Action Taken:** Restored `EventHub.jsx` as a dynamic Home Dashboard for `/hub` (fetching first upcoming event). Added visual Google Map widget to CreateEvent.jsx. synced docs to Notion.
