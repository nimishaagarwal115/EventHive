import fs from 'fs';

const pages = ['EventHub.jsx', 'DiscoveryMap.jsx', 'CreateEvent.jsx'];

pages.forEach(file => {
  let p = 'src/pages/' + file;
  let text = fs.readFileSync(p, 'utf8');
  
  // Replace Desktop Sidebar (which uses <aside>)
  text = text.replace(/<aside className="fixed left-0 top-0[^>]*>[\s\S]*?<\/aside>/, '<DesktopSidebar />');

  // Add imports if not present
  if (!text.includes("import DesktopSidebar")) {
    text = text.replace("import React from 'react';", "import React from 'react';\nimport DesktopSidebar from '../components/DesktopSidebar';\nimport MobileNav from '../components/MobileNav';");
  }

  fs.writeFileSync(p, text);
  console.log('Replaced aside nav in ' + file);
});
