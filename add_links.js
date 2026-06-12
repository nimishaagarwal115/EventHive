import fs from 'fs/promises';

async function main() {
  const fileMappings = {
    'Splash.jsx': {
      replace: [
        {
          search: /<main className="splash-container px-container-padding">/,
          replace: '<main className="splash-container px-container-padding cursor-pointer" onClick={() => navigate(\'/register\')}>'
        }
      ]
    },
    'Registration.jsx': {
      replace: [
        {
          search: /<form className="space-y-md" >/,
          replace: '<form className="space-y-md" onSubmit={(e) => { e.preventDefault(); navigate(\'/hub\'); }}>'
        },
        {
          search: /<a className="text-primary font-label-md text-label-md hover:underline transition-all" href="#">Login<\/a>/,
          replace: '<a className="text-primary font-label-md text-label-md hover:underline transition-all cursor-pointer" onClick={(e) => { e.preventDefault(); navigate(\'/hub\'); }}>Login</a>'
        }
      ]
    },
    'EventHub.jsx': getNavReplacements(),
    'DiscoveryMap.jsx': getNavReplacements(),
    'CreateEvent.jsx': getNavReplacements(),
    'Rewards.jsx': getNavReplacements(),
  };

  function getNavReplacements() {
    return {
      replace: [
        {
          search: /<span className="material-symbols-outlined" data-icon="home">home<\/span>/g,
          replace: '<span className="material-symbols-outlined cursor-pointer" data-icon="home" onClick={() => navigate(\'/hub\')}>home</span>'
        },
        {
          search: /<span className="material-symbols-outlined" data-icon="explore">explore<\/span>/g,
          replace: '<span className="material-symbols-outlined cursor-pointer" data-icon="explore" onClick={() => navigate(\'/map\')}>explore</span>'
        },
        {
          search: /<span className="material-symbols-outlined" data-icon="add_circle">add_circle<\/span>/g,
          replace: '<span className="material-symbols-outlined cursor-pointer" data-icon="add_circle" onClick={() => navigate(\'/create\')}>add_circle</span>'
        },
        {
          search: /<span className="material-symbols-outlined" data-icon="person">person<\/span>/g,
          replace: '<span className="material-symbols-outlined cursor-pointer" data-icon="person" onClick={() => navigate(\'/rewards\')}>person</span>'
        },
        {
          search: /<span className="material-symbols-outlined" data-icon="map">map<\/span>/g,
          replace: '<span className="material-symbols-outlined cursor-pointer" data-icon="map" onClick={() => navigate(\'/map\')}>map</span>'
        },
        {
          search: /<button className="p-xs rounded-full hover:bg-primary\/10 transition-colors material-symbols-outlined" data-icon="account_circle">account_circle<\/button>/g,
          replace: '<button className="p-xs rounded-full hover:bg-primary/10 transition-colors material-symbols-outlined" data-icon="account_circle" onClick={() => navigate(\'/rewards\')}>account_circle</button>'
        },
        {
          search: /<button className="fixed bottom-8 right-8 w-14 h-14 bg-gradient-to-tr from-primary to-primary-container text-white rounded-full flex items-center justify-center shadow-\[0_4px_20px_rgba\(77,65,223,0\.4\)\] hover:scale-110 active:scale-95 transition-all z-50">/g,
          replace: '<button className="fixed bottom-8 right-8 w-14 h-14 bg-gradient-to-tr from-primary to-primary-container text-white rounded-full flex items-center justify-center shadow-[0_4px_20px_rgba(77,65,223,0.4)] hover:scale-110 active:scale-95 transition-all z-50" onClick={() => navigate(\'/create\')}>'
        }
      ]
    };
  }

  for (const [filename, config] of Object.entries(fileMappings)) {
    const path = "src/pages/" + filename;
    let content = await fs.readFile(path, 'utf8');
    for (const rep of config.replace) {
      content = content.replace(rep.search, rep.replace);
    }
    await fs.writeFile(path, content);
    console.log("Updated navigation in " + filename);
  }
}

main().catch(console.error);
