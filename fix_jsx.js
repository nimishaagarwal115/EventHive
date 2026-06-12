import fs from 'fs/promises';

async function main() {
  const files = await fs.readdir('src/pages');
  for (const file of files) {
    if (file.endsWith('.jsx')) {
      const path = `src/pages/${file}`;
      let content = await fs.readFile(path, 'utf8');
      
      // Fix `/ />` to `/>`
      content = content.replace(/\/ \/>/g, '/>');
      content = content.replace(/\/\/>/g, '/>');
      
      // Replace inline styles that might still be bad
      // If there are any `style="...; "` left
      content = content.replace(/style="([^"]*)"/g, (match, styles) => {
        const styleObj = {};
        styles.split(';').forEach(s => {
          const parts = s.split(':');
          if (parts.length >= 2) {
            const key = parts[0].trim().replace(/-([a-z])/g, g => g[1].toUpperCase());
            const value = parts.slice(1).join(':').trim();
            styleObj[key] = value;
          }
        });
        return `style={${JSON.stringify(styleObj)}}`;
      });

      // Some attributes might not be camelCase yet
      content = content.replace(/tabindex="/g, 'tabIndex="');
      content = content.replace(/onclick="/gi, 'onClick="');
      content = content.replace(/onchange="/gi, 'onChange="');
      content = content.replace(/onsubmit="/gi, 'onSubmit="');
      content = content.replace(/oninput="/gi, 'onInput="');
      content = content.replace(/readonly/gi, 'readOnly');
      
      // Some attributes might be like `onClick="someJsCode()"` which is invalid JSX without braces
      // For now we can just remove simple onClick handlers from HTML to avoid errors, or wrap in arrow functions
      // Actually, removing `on[A-Z]\w*="[^"]*"` is safest for static conversion.
      content = content.replace(/on[A-Z]\w*="[^"]*"/g, '');

      // Remove svg comments just in case
      content = content.replace(/<!--[\s\S]*?-->/g, '');

      // Fix unescaped < or > in text nodes? Hopefully not too many.

      await fs.writeFile(path, content);
      console.log(`Fixed ${file}`);
    }
  }
}

main().catch(console.error);
