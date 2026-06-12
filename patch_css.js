import fs from 'fs/promises';

async function patchMoreCss() {
  const cssPath = 'src/index.css';
  let css = await fs.readFile(cssPath, 'utf8');

  const additions = `
.input-focus-ring:focus {
  outline: none;
  box-shadow: 0 0 0 2px var(--color-primary);
}
.glow-shadow {
  box-shadow: 0 4px 20px rgba(77, 65, 223, 0.4);
}
.custom-scrollbar::-webkit-scrollbar {
  width: 6px;
}
.custom-scrollbar::-webkit-scrollbar-track {
  background: transparent;
}
.custom-scrollbar::-webkit-scrollbar-thumb {
  background-color: var(--color-surface-dim);
  border-radius: 10px;
}
.fade-up {
  animation: fadeUp 0.8s ease-out forwards;
  opacity: 0;
  transform: translateY(20px);
}
@keyframes fadeUp {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
.loading-bar-container {
  width: 200px;
  height: 4px;
  background-color: var(--color-surface-dim);
  border-radius: 2px;
  overflow: hidden;
  margin: 0 auto;
}
.loading-bar-fill {
  height: 100%;
  background-color: var(--color-primary);
  width: 50%;
  animation: loading 2s infinite ease-in-out;
}
@keyframes loading {
  0% { transform: translateX(-100%); }
  100% { transform: translateX(200%); }
}
.masonry-grid {
  column-count: 2;
  column-gap: 16px;
}
.masonry-item {
  break-inside: avoid;
  margin-bottom: 16px;
}
@media (min-width: 1024px) {
  .masonry-grid {
    column-count: 3;
  }
}
`;

  if (!css.includes('.input-focus-ring')) {
    css += additions;
    await fs.writeFile(cssPath, css);
    console.log('Added more CSS');
  }
}

patchMoreCss().catch(console.error);
