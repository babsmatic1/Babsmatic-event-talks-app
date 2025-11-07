const fs = require('fs').promises;
const path = require('path');

async function build() {
  try {
    const talksData = await fs.readFile(path.join(__dirname, 'src', 'talks.json'), 'utf-8');
    const css = await fs.readFile(path.join(__dirname, 'src', 'style.css'), 'utf-8');
    const js = await fs.readFile(path.join(__dirname, 'src', 'script.js'), 'utf-8');
    let template = await fs.readFile(path.join(__dirname, 'src', 'template.html'), 'utf-8');

    template = template.replace('{{CSS}}', css);
    template = template.replace('{{JS}}', js);
    template = template.replace('{{TALKS_DATA}}', talksData);

    await fs.mkdir(path.join(__dirname, 'dist'), { recursive: true });
    await fs.writeFile(path.join(__dirname, 'dist', 'index.html'), template);

    console.log('Website built successfully to dist/index.html');
  } catch (error) {
    console.error('Error building website:', error);
  }
}

build();