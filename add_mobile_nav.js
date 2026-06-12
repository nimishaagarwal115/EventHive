import fs from 'fs/promises';

async function addMobileNav() {
  const pages = ['EventHub.jsx', 'DiscoveryMap.jsx', 'CreateEvent.jsx', 'Rewards.jsx'];

  const mobileNavHtml = `
      {/* Mobile Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 w-full h-16 bg-surface-container-lowest/95 backdrop-blur-xl border-t border-outline-variant/30 md:hidden flex items-center justify-around z-[60] px-sm pb-safe">
        <button className="flex flex-col items-center gap-1 p-2 text-primary active:scale-95 transition-transform" onClick={() => navigate('/hub')}>
          <span className="material-symbols-outlined text-[24px]" style={{fontVariationSettings: "'FILL' 1"}}>home</span>
          <span className="text-[10px] font-bold">Home</span>
        </button>
        <button className="flex flex-col items-center gap-1 p-2 text-on-surface-variant hover:text-primary active:scale-95 transition-colors" onClick={() => navigate('/map')}>
          <span className="material-symbols-outlined text-[24px]">explore</span>
          <span className="text-[10px] font-medium">Discover</span>
        </button>
        <button className="flex flex-col items-center gap-1 p-2 text-on-surface-variant hover:text-primary relative -top-4 active:scale-95 transition-transform" onClick={() => navigate('/create')}>
          <div className="w-12 h-12 rounded-full primary-gradient flex items-center justify-center glow-shadow text-white">
            <span className="material-symbols-outlined text-[28px]">add</span>
          </div>
        </button>
        <button className="flex flex-col items-center gap-1 p-2 text-on-surface-variant hover:text-primary active:scale-95 transition-colors" onClick={() => navigate('/rewards')}>
          <span className="material-symbols-outlined text-[24px]">emoji_events</span>
          <span className="text-[10px] font-medium">Rewards</span>
        </button>
        <button className="flex flex-col items-center gap-1 p-2 text-on-surface-variant hover:text-primary active:scale-95 transition-colors" onClick={() => navigate('/rewards')}>
          <span className="material-symbols-outlined text-[24px]">person</span>
          <span className="text-[10px] font-medium">Profile</span>
        </button>
      </nav>
    </>
  );
}`;

  for (const page of pages) {
    const path = "src/pages/" + page;
    let content = await fs.readFile(path, 'utf8');

    // Add padding to main
    content = content.replace(/<main className="([^"]*?md:ml-64[^"]*?)"/g, (match, classes) => {
      if (!classes.includes('pb-24')) {
        return '<main className="' + classes + ' pb-24 md:pb-0"';
      }
      return match;
    });

    // Replace the closing `</>` and `); }` with the mobile nav
    // We search for `</>\n  );\n}` or similar at the end
    if (!content.includes('Mobile Bottom Navigation')) {
      content = content.replace(/<\/>\s*\);\s*}\s*$/, mobileNavHtml);
      await fs.writeFile(path, content);
      console.log("Added mobile nav to " + page);
    } else {
      console.log("Mobile nav already in " + page);
    }
  }
}

addMobileNav().catch(console.error);
