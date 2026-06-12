import fs from 'fs/promises';

async function updateCss() {
  const cssPath = 'src/index.css';
  let css = await fs.readFile(cssPath, 'utf8');

  // Add spacing and DEFAULT radius to @theme block
  const spacingAdditions = `
  --spacing-base: 4px;
  --spacing-xs: 8px;
  --spacing-sm: 12px;
  --spacing-md: 16px;
  --spacing-lg: 24px;
  --spacing-xl: 32px;
  --spacing-container-padding: 20px;
  --spacing-stack-gap: 16px;

  --radius-DEFAULT: 1rem;
`;

  css = css.replace(/(--radius-full: 9999px;)/, `$1${spacingAdditions}`);

  // Add utilities
  const utilities = `
@utility text-display-lg, font-display-lg {
  font-family: var(--font-inter);
  font-size: 48px;
  font-weight: 800;
  line-height: 56px;
  letter-spacing: -0.02em;
}
@utility text-headline-lg, font-headline-lg {
  font-family: var(--font-inter);
  font-size: 32px;
  font-weight: 700;
  line-height: 40px;
  letter-spacing: -0.01em;
}
@utility text-headline-lg-mobile, font-headline-lg-mobile {
  font-family: var(--font-inter);
  font-size: 28px;
  font-weight: 700;
  line-height: 36px;
}
@utility text-headline-md, font-headline-md {
  font-family: var(--font-inter);
  font-size: 24px;
  font-weight: 600;
  line-height: 32px;
}
@utility text-body-lg, font-body-lg {
  font-family: var(--font-inter);
  font-size: 18px;
  font-weight: 400;
  line-height: 28px;
}
@utility text-body-md, font-body-md {
  font-family: var(--font-inter);
  font-size: 16px;
  font-weight: 400;
  line-height: 24px;
}
@utility text-label-md, font-label-md {
  font-family: var(--font-inter);
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
  letter-spacing: 0.01em;
}
@utility text-label-sm, font-label-sm {
  font-family: var(--font-inter);
  font-size: 12px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0.03em;
}

/* Custom CSS classes that might be missing */
.primary-gradient {
  background: linear-gradient(135deg, var(--color-primary), var(--color-tertiary-container));
}
.brand-gradient {
  background: linear-gradient(135deg, var(--color-primary), var(--color-tertiary-container));
  -webkit-background-clip: text;
  color: transparent;
}
.glass-card {
  background-color: rgba(252, 248, 255, 0.6);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.4);
}
.dark .glass-card {
  background-color: rgba(30, 32, 36, 0.4);
}
.glass-panel {
  background-color: rgba(252, 248, 255, 0.6);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.4);
}
`;

  if (!css.includes('@utility text-display-lg')) {
    css += utilities;
    await fs.writeFile(cssPath, css);
    console.log('Updated index.css');
  } else {
    console.log('Already updated');
  }
}

updateCss().catch(console.error);
