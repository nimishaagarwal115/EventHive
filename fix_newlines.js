import fs from 'fs';

const pages = ['Splash.jsx', 'Registration.jsx', 'EventHub.jsx', 'DiscoveryMap.jsx', 'CreateEvent.jsx', 'Rewards.jsx'];

pages.forEach(file => {
  let p = 'src/pages/' + file;
  let text = fs.readFileSync(p, 'utf8');
  text = text.replace(/\\nimport Logo/g, '\nimport Logo');
  text = text.replace(/\\n<span/g, '\n<span');
  text = text.replace(/\\n<Logo/g, '\n<Logo');
  text = text.replace(/\\n<h1/g, '\n<h1');
  text = text.replace(/\\n<\/div>/g, '\n</div>');
  fs.writeFileSync(p, text);
});
console.log('Fixed newlines');
