import fs from 'fs/promises';

async function fixNavAndLogo() {
  const pages = [
    'Splash.jsx',
    'Registration.jsx',
    'EventHub.jsx',
    'DiscoveryMap.jsx',
    'CreateEvent.jsx',
    'Rewards.jsx'
  ];

  for (const page of pages) {
    const path = "src/pages/" + page;
    let content = await fs.readFile(path, 'utf8');

    // Add Logo import if not present and if EventHive or hive is used
    if (page !== 'Splash.jsx' && !content.includes("import Logo")) {
      content = content.replace("import React from 'react';", "import React from 'react';\\nimport Logo from '../components/Logo';");
    }

    // Fix Registration.jsx hive icon
    if (page === 'Registration.jsx') {
      content = content.replace(
        /<span className="material-symbols-outlined text-\[48px\] text-primary"[^>]*>hive<\/span>/,
        '<Logo className="w-12 h-12 inline-block animate-float" />'
      );
    }

    // Fix "EventHive" headers in sidebars
    content = content.replace(
      /<span className="font-headline-md text-headline-md font-bold text-primary">EventHive<\/span>/g,
      '<Logo className="w-8 h-8" />\\n<span className="font-headline-md text-headline-md font-bold text-primary">EventHive</span>'
    );

    // Fix the navigation links
    // First, remove onClick from spans
    content = content.replace(/<span className="material-symbols-outlined cursor-pointer" data-icon="home" onClick={\(\) => navigate\('\/hub'\)}>home<\/span>/g, '<span className="material-symbols-outlined" data-icon="home">home</span>');
    content = content.replace(/<span className="material-symbols-outlined cursor-pointer" data-icon="explore" onClick={\(\) => navigate\('\/map'\)}>explore<\/span>/g, '<span className="material-symbols-outlined" data-icon="explore">explore</span>');
    content = content.replace(/<span className="material-symbols-outlined cursor-pointer" data-icon="add_circle" onClick={\(\) => navigate\('\/create'\)}>add_circle<\/span>/g, '<span className="material-symbols-outlined" data-icon="add_circle">add_circle</span>');
    content = content.replace(/<span className="material-symbols-outlined cursor-pointer" data-icon="person" onClick={\(\) => navigate\('\/rewards'\)}>person<\/span>/g, '<span className="material-symbols-outlined" data-icon="person">person</span>');

    // Now add onClick to the parent <a> tags
    content = content.replace(/<a ([^>]*)>\s*<span className="material-symbols-outlined" data-icon="home">home<\/span>/g, '<a $1 onClick={(e) => { e.preventDefault(); navigate(\'/hub\'); }}>\\n<span className="material-symbols-outlined" data-icon="home">home</span>');
    
    content = content.replace(/<a ([^>]*)>\s*<span className="material-symbols-outlined" data-icon="explore">explore<\/span>/g, '<a $1 onClick={(e) => { e.preventDefault(); navigate(\'/map\'); }}>\\n<span className="material-symbols-outlined" data-icon="explore">explore</span>');
    
    content = content.replace(/<a ([^>]*)>\s*<span className="material-symbols-outlined" data-icon="add_circle">add_circle<\/span>/g, '<a $1 onClick={(e) => { e.preventDefault(); navigate(\'/create\'); }}>\\n<span className="material-symbols-outlined" data-icon="add_circle">add_circle</span>');
    
    content = content.replace(/<a ([^>]*)>\s*<span className="material-symbols-outlined" data-icon="person">person<\/span>/g, '<a $1 onClick={(e) => { e.preventDefault(); navigate(\'/rewards\'); }}>\\n<span className="material-symbols-outlined" data-icon="person">person</span>');

    // In Splash, add a small logo next to the EventHive text
    if (page === 'Splash.jsx') {
      content = content.replace(
        /<h1 className="font-display-lg text-display-lg brand-gradient mb-2">\s*EventHive\s*<\/h1>/,
        '<div className="flex items-center justify-center gap-2 mb-2">\\n<Logo className="w-10 h-10 animate-float" />\\n<h1 className="font-display-lg text-display-lg brand-gradient m-0">EventHive</h1>\\n</div>'
      );
    }

    await fs.writeFile(path, content);
    console.log("Processed " + page);
  }
}

fixNavAndLogo().catch(console.error);
