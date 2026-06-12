import fs from 'fs/promises';

const screens = [
  { name: 'Splash', url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sX2E2YzBiZmQ5NWQ1NTQ3YmI5OTliZTYwZGVhMDU0ODg0EgsSBxDI6bbGygYYAZIBIwoKcHJvamVjdF9pZBIVQhMxOTY4ODg5OTM2NzM3NjEyMzkz&filename=&opi=89354086' },
  { name: 'Registration', url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sX2M5Y2RhNjk0MzM2ZDRjODZhODExZWYyOGIxNzVmZTJkEgsSBxDI6bbGygYYAZIBIwoKcHJvamVjdF9pZBIVQhMxOTY4ODg5OTM2NzM3NjEyMzkz&filename=&opi=89354086' },
  { name: 'EventHub', url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzEwYmU1OWM5YTM0ODQyZTZiNjVlZWE0MjJhOTI2MzhkEgsSBxDI6bbGygYYAZIBIwoKcHJvamVjdF9pZBIVQhMxOTY4ODg5OTM2NzM3NjEyMzkz&filename=&opi=89354086' },
  { name: 'DiscoveryMap', url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzQwZWJlNGMyNzllYzQ3MzY4MTMzODkzNDEyYmQwMTgwEgsSBxDI6bbGygYYAZIBIwoKcHJvamVjdF9pZBIVQhMxOTY4ODg5OTM2NzM3NjEyMzkz&filename=&opi=89354086' },
  { name: 'Rewards', url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzc2ZmNlOTBlOGI2YjQ5YTU5MWI2ZTU5MzhjNjE1NDQ2EgsSBxDI6bbGygYYAZIBIwoKcHJvamVjdF9pZBIVQhMxOTY4ODg5OTM2NzM3NjEyMzkz&filename=&opi=89354086' },
  { name: 'CreateEvent', url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sX2FhMDJhZWY3NmE1MDRlMmE5YjRlZGZiZmI5ZTlmZjEyEgsSBxDI6bbGygYYAZIBIwoKcHJvamVjdF9pZBIVQhMxOTY4ODg5OTM2NzM3NjEyMzkz&filename=&opi=89354086' }
];

async function convertHtmlToJsx(html) {
  // Extract body content
  let bodyMatch = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
  if (!bodyMatch) return '<div></div>';
  let body = bodyMatch[1];

  // Remove script tags at the bottom
  body = body.replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '');

  // Convert class to className
  body = body.replace(/ class="/g, ' className="');

  // Convert for to htmlFor
  body = body.replace(/ for="/g, ' htmlFor="');

  // Replace HTML comments
  body = body.replace(/<!--([\s\S]*?)-->/g, '{/*$1*/}');

  // Self-close void tags (img, input, br, hr)
  body = body.replace(/<(img|input|br|hr)([^>]*?)(?!\/)> /g, '<$1$2 /> ');
  body = body.replace(/<(img|input|br|hr)([^>]*?)(?!\/)>(\s*)/g, '<$1$2 />$3');
  
  // Style strings to objects (basic handling)
  body = body.replace(/style="([^"]*)"/g, (match, styles) => {
    const styleObj = {};
    styles.split(';').forEach(s => {
      const [key, value] = s.split(':');
      if (key && value) {
        const camelKey = key.trim().replace(/-([a-z])/g, g => g[1].toUpperCase());
        styleObj[camelKey] = value.trim();
      }
    });
    return `style={${JSON.stringify(styleObj)}}`;
  });
  
  // Fix strokes, fill-rule, clip-rule SVG attributes
  body = body.replace(/stroke-width="/g, 'strokeWidth="');
  body = body.replace(/stroke-linecap="/g, 'strokeLinecap="');
  body = body.replace(/stroke-linejoin="/g, 'strokeLinejoin="');
  body = body.replace(/fill-rule="/g, 'fillRule="');
  body = body.replace(/clip-rule="/g, 'clipRule="');
  body = body.replace(/stroke-miterlimit="/g, 'strokeMiterlimit="');
  body = body.replace(/clip-path="/g, 'clipPath="');

  return body.trim();
}

async function main() {
  for (const screen of screens) {
    console.log(`Downloading ${screen.name}...`);
    const res = await fetch(screen.url);
    const html = await res.text();
    const jsxContent = await convertHtmlToJsx(html);
    
    // Check if we need to wrap multiple elements
    const isFragment = jsxContent.startsWith('<') && !jsxContent.startsWith('<div');
    const wrappedContent = `<>
      ${jsxContent}
    </>`;
    
    const fileContent = `import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function ${screen.name}() {
  const navigate = useNavigate();
  return (
    ${wrappedContent}
  );
}
`;
    await fs.writeFile(`src/pages/${screen.name}.jsx`, fileContent);
    console.log(`Saved ${screen.name}.jsx`);
  }
}

main().catch(console.error);
