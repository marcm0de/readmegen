import { ReadmeData, TemplateName } from '@/store/readme-store';

function generateBadges(data: ReadmeData): string {
  if (data.badges.length === 0) return '';
  return data.badges.map((b) => `[![${b.label}](${b.imageUrl})](${b.url})`).join('\n') + '\n';
}

function generateTechBadges(data: ReadmeData): string {
  if (data.techStack.length === 0) return '';
  return data.techStack.map((t) => {
    const info = TECH_BADGES[t];
    if (!info) return '';
    return `![${t}](${info.badge})`;
  }).filter(Boolean).join(' ') + '\n';
}

function generateToc(sections: string[]): string {
  return sections
    .map((s) => `- [${s}](#${s.toLowerCase().replace(/\s+/g, '-')})`)
    .join('\n');
}

function generateScreenshots(data: ReadmeData): string {
  if (data.screenshots.length === 0) return '';
  let md = '## Screenshots\n\n';
  data.screenshots.forEach((ss) => {
    md += `![${ss.alt}](${ss.url})\n`;
    if (ss.caption) md += `*${ss.caption}*\n`;
    md += '\n';
  });
  return md;
}

export const TECH_BADGES: Record<string, { badge: string; color: string }> = {
  React: { badge: 'https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB', color: '#61DAFB' },
  'Next.js': { badge: 'https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white', color: '#000000' },
  TypeScript: { badge: 'https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white', color: '#007ACC' },
  JavaScript: { badge: 'https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black', color: '#F7DF1E' },
  Python: { badge: 'https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white', color: '#3776AB' },
  'Node.js': { badge: 'https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white', color: '#339933' },
  Rust: { badge: 'https://img.shields.io/badge/Rust-000000?style=for-the-badge&logo=rust&logoColor=white', color: '#000000' },
  Go: { badge: 'https://img.shields.io/badge/Go-00ADD8?style=for-the-badge&logo=go&logoColor=white', color: '#00ADD8' },
  Docker: { badge: 'https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white', color: '#2496ED' },
  PostgreSQL: { badge: 'https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white', color: '#316192' },
  MongoDB: { badge: 'https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white', color: '#47A248' },
  Redis: { badge: 'https://img.shields.io/badge/Redis-DC382D?style=for-the-badge&logo=redis&logoColor=white', color: '#DC382D' },
  TailwindCSS: { badge: 'https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white', color: '#38B2AC' },
  Vue: { badge: 'https://img.shields.io/badge/Vue.js-35495E?style=for-the-badge&logo=vuedotjs&logoColor=4FC08D', color: '#4FC08D' },
  Angular: { badge: 'https://img.shields.io/badge/Angular-DD0031?style=for-the-badge&logo=angular&logoColor=white', color: '#DD0031' },
  Svelte: { badge: 'https://img.shields.io/badge/Svelte-FF3E00?style=for-the-badge&logo=svelte&logoColor=white', color: '#FF3E00' },
  AWS: { badge: 'https://img.shields.io/badge/AWS-232F3E?style=for-the-badge&logo=amazon-aws&logoColor=white', color: '#232F3E' },
  Firebase: { badge: 'https://img.shields.io/badge/Firebase-FFCA28?style=for-the-badge&logo=firebase&logoColor=black', color: '#FFCA28' },
  GraphQL: { badge: 'https://img.shields.io/badge/GraphQL-E10098?style=for-the-badge&logo=graphql&logoColor=white', color: '#E10098' },
  Prisma: { badge: 'https://img.shields.io/badge/Prisma-2D3748?style=for-the-badge&logo=prisma&logoColor=white', color: '#2D3748' },
  Swift: { badge: 'https://img.shields.io/badge/Swift-FA7343?style=for-the-badge&logo=swift&logoColor=white', color: '#FA7343' },
  Kotlin: { badge: 'https://img.shields.io/badge/Kotlin-7F52FF?style=for-the-badge&logo=kotlin&logoColor=white', color: '#7F52FF' },
  Flutter: { badge: 'https://img.shields.io/badge/Flutter-02569B?style=for-the-badge&logo=flutter&logoColor=white', color: '#02569B' },
  'C++': { badge: 'https://img.shields.io/badge/C++-00599C?style=for-the-badge&logo=cplusplus&logoColor=white', color: '#00599C' },
};

export const PRESET_BADGES: { label: string; imageUrl: string; urlTemplate: string }[] = [
  { label: 'npm version', imageUrl: 'https://img.shields.io/npm/v/{package}?style=flat-square', urlTemplate: 'https://www.npmjs.com/package/{package}' },
  { label: 'License', imageUrl: 'https://img.shields.io/github/license/{owner}/{repo}?style=flat-square', urlTemplate: 'https://github.com/{owner}/{repo}/blob/main/LICENSE' },
  { label: 'Build Status', imageUrl: 'https://img.shields.io/github/actions/workflow/status/{owner}/{repo}/ci.yml?style=flat-square', urlTemplate: 'https://github.com/{owner}/{repo}/actions' },
  { label: 'Stars', imageUrl: 'https://img.shields.io/github/stars/{owner}/{repo}?style=flat-square', urlTemplate: 'https://github.com/{owner}/{repo}' },
  { label: 'Forks', imageUrl: 'https://img.shields.io/github/forks/{owner}/{repo}?style=flat-square', urlTemplate: 'https://github.com/{owner}/{repo}/network/members' },
  { label: 'Issues', imageUrl: 'https://img.shields.io/github/issues/{owner}/{repo}?style=flat-square', urlTemplate: 'https://github.com/{owner}/{repo}/issues' },
  { label: 'PRs Welcome', imageUrl: 'https://img.shields.io/badge/PRs-welcome-brightgreen.svg?style=flat-square', urlTemplate: 'https://makeapullrequest.com' },
  { label: 'Downloads', imageUrl: 'https://img.shields.io/npm/dm/{package}?style=flat-square', urlTemplate: 'https://www.npmjs.com/package/{package}' },
];

export const LICENSE_OPTIONS = [
  'MIT', 'Apache-2.0', 'GPL-3.0', 'BSD-3-Clause', 'BSD-2-Clause', 'ISC', 'MPL-2.0', 'LGPL-3.0', 'Unlicense', 'AGPL-3.0',
];

export function generateMarkdown(data: ReadmeData, template: TemplateName): string {
  switch (template) {
    case 'minimal':
      return generateMinimal(data);
    case 'standard':
      return generateStandard(data);
    case 'detailed':
      return generateDetailed(data);
    case 'awesome':
      return generateAwesome(data);
    default:
      return generateStandard(data);
  }
}

function generateMinimal(data: ReadmeData): string {
  let md = `# ${data.projectName || 'Project Name'}\n\n`;
  if (data.description) md += `${data.description}\n\n`;
  md += generateBadges(data);
  if (data.techStack.length) md += '\n' + generateTechBadges(data) + '\n';
  if (data.installation) md += `## Install\n\n\`\`\`bash\n${data.installation}\n\`\`\`\n\n`;
  if (data.usage) md += `## Usage\n\n${data.usage}\n\n`;
  if (data.license) md += `## License\n\n${data.license}\n`;
  return md;
}

function generateStandard(data: ReadmeData): string {
  const sections: string[] = [];
  let md = '';

  if (data.logoUrl) md += `<p align="center"><img src="${data.logoUrl}" alt="${data.projectName}" width="200"></p>\n\n`;
  md += `# ${data.projectName || 'Project Name'}\n\n`;
  if (data.description) md += `> ${data.description}\n\n`;
  md += generateBadges(data);
  if (data.techStack.length) md += '\n' + generateTechBadges(data) + '\n';

  if (data.features) sections.push('Features');
  if (data.installation) sections.push('Installation');
  if (data.usage) sections.push('Usage');
  if (data.screenshots.length) sections.push('Screenshots');
  if (data.contributing) sections.push('Contributing');
  if (data.license) sections.push('License');
  if (data.authorName || data.authorGithub) sections.push('Contact');

  if (sections.length > 0) {
    md += '\n## Table of Contents\n\n' + generateToc(sections) + '\n\n';
  }

  if (data.features) md += `## Features\n\n${data.features}\n\n`;
  if (data.installation) {
    md += `## Installation\n\n`;
    if (data.prerequisites) md += `### Prerequisites\n\n${data.prerequisites}\n\n`;
    md += `\`\`\`bash\n${data.installation}\n\`\`\`\n\n`;
  }
  if (data.usage) md += `## Usage\n\n${data.usage}\n\n`;
  md += generateScreenshots(data);
  if (data.contributing) md += `## Contributing\n\n${data.contributing}\n\n`;
  if (data.license) md += `## License\n\nDistributed under the ${data.license} License. See \`LICENSE\` for more information.\n\n`;
  if (data.authorName || data.authorGithub) {
    md += `## Contact\n\n`;
    if (data.authorName) md += `**${data.authorName}**`;
    if (data.authorGithub) md += ` - [@${data.authorGithub}](https://github.com/${data.authorGithub})`;
    md += '\n';
  }

  return md;
}

function generateDetailed(data: ReadmeData): string {
  const sections: string[] = [];
  let md = '';

  md += `<div align="center">\n`;
  if (data.logoUrl) md += `  <img src="${data.logoUrl}" alt="${data.projectName}" width="200">\n`;
  md += `  <h1>${data.projectName || 'Project Name'}</h1>\n`;
  if (data.description) md += `  <p><strong>${data.description}</strong></p>\n`;
  md += generateBadges(data).split('\n').map(l => l ? `  ${l}` : '').join('\n');
  md += `\n</div>\n\n`;

  if (data.techStack.length) md += '### Built With\n\n' + generateTechBadges(data) + '\n';

  if (data.features) sections.push('Features');
  sections.push('Getting Started');
  if (data.usage) sections.push('Usage');
  if (data.screenshots.length) sections.push('Screenshots');
  sections.push('Roadmap');
  if (data.contributing) sections.push('Contributing');
  if (data.license) sections.push('License');
  sections.push('Contact');
  if (data.acknowledgments) sections.push('Acknowledgments');

  md += '## Table of Contents\n\n' + generateToc(sections) + '\n\n';
  md += '---\n\n';

  if (data.features) md += `## Features\n\n${data.features}\n\n`;

  md += `## Getting Started\n\n`;
  md += `To get a local copy up and running follow these steps.\n\n`;
  if (data.prerequisites) md += `### Prerequisites\n\n${data.prerequisites}\n\n`;
  md += `### Installation\n\n\`\`\`bash\n${data.installation || '# Clone the repo\ngit clone https://github.com/username/repo.git\n\n# Install dependencies\nnpm install'}\n\`\`\`\n\n`;

  if (data.usage) md += `## Usage\n\n${data.usage}\n\n_For more examples, please refer to the [Documentation](https://example.com)._\n\n`;

  md += generateScreenshots(data);

  md += `## Roadmap\n\n- [ ] Feature 1\n- [ ] Feature 2\n- [ ] Feature 3\n\nSee the [open issues](https://github.com/${data.authorGithub || 'username'}/${(data.projectName || 'repo').toLowerCase().replace(/\s+/g, '-')}/issues) for a full list of proposed features.\n\n`;

  if (data.contributing) md += `## Contributing\n\n${data.contributing}\n\n`;
  if (data.license) md += `## License\n\nDistributed under the ${data.license} License. See \`LICENSE\` for more information.\n\n`;

  md += `## Contact\n\n`;
  if (data.authorName) md += `${data.authorName}`;
  if (data.authorGithub) md += ` - [@${data.authorGithub}](https://github.com/${data.authorGithub})`;
  md += `\n\nProject Link: [https://github.com/${data.authorGithub || 'username'}/${(data.projectName || 'repo').toLowerCase().replace(/\s+/g, '-')}](https://github.com/${data.authorGithub || 'username'}/${(data.projectName || 'repo').toLowerCase().replace(/\s+/g, '-')})\n\n`;

  if (data.acknowledgments) md += `## Acknowledgments\n\n${data.acknowledgments}\n`;

  return md;
}

function generateAwesome(data: ReadmeData): string {
  let md = '';

  md += `<div align="center">\n`;
  if (data.logoUrl) md += `  <a href="https://github.com/${data.authorGithub || 'username'}/${(data.projectName || 'repo').toLowerCase().replace(/\s+/g, '-')}"><img src="${data.logoUrl}" alt="${data.projectName}" width="200"></a>\n`;
  md += `\n  <h3 align="center">${data.projectName || 'Project Name'}</h3>\n\n`;
  if (data.description) md += `  <p align="center">\n    ${data.description}\n    <br />\n    <a href="#"><strong>Explore the docs »</strong></a>\n    <br />\n    <br />\n    <a href="#">View Demo</a>\n    ·\n    <a href="#">Report Bug</a>\n    ·\n    <a href="#">Request Feature</a>\n  </p>\n`;
  md += `</div>\n\n`;

  md += generateBadges(data) + '\n';

  const sections: string[] = ['About The Project'];
  if (data.installation || data.prerequisites) sections.push('Getting Started');
  if (data.usage) sections.push('Usage');
  if (data.screenshots.length) sections.push('Screenshots');
  sections.push('Roadmap');
  if (data.contributing) sections.push('Contributing');
  if (data.license) sections.push('License');
  sections.push('Contact');
  if (data.acknowledgments) sections.push('Acknowledgments');

  md += '<details>\n  <summary>Table of Contents</summary>\n  <ol>\n';
  sections.forEach((s) => {
    md += `    <li><a href="#${s.toLowerCase().replace(/\s+/g, '-')}">${s}</a></li>\n`;
  });
  md += '  </ol>\n</details>\n\n---\n\n';

  md += `## About The Project\n\n`;
  if (data.features) md += `${data.features}\n\n`;
  if (data.techStack.length) md += '### Built With\n\n' + generateTechBadges(data) + '\n';
  md += `<p align="right">(<a href="#top">back to top</a>)</p>\n\n`;

  if (data.installation || data.prerequisites) {
    md += `## Getting Started\n\n`;
    if (data.prerequisites) md += `### Prerequisites\n\n${data.prerequisites}\n\n`;
    md += `### Installation\n\n\`\`\`bash\n${data.installation || 'npm install'}\n\`\`\`\n\n`;
    md += `<p align="right">(<a href="#top">back to top</a>)</p>\n\n`;
  }

  if (data.usage) {
    md += `## Usage\n\n${data.usage}\n\n`;
    md += `<p align="right">(<a href="#top">back to top</a>)</p>\n\n`;
  }

  md += generateScreenshots(data);

  md += `## Roadmap\n\n- [x] Initial release\n- [ ] Add more features\n- [ ] Multi-language support\n\n`;
  md += `<p align="right">(<a href="#top">back to top</a>)</p>\n\n`;

  if (data.contributing) md += `## Contributing\n\n${data.contributing}\n\n<p align="right">(<a href="#top">back to top</a>)</p>\n\n`;
  if (data.license) md += `## License\n\nDistributed under the ${data.license} License. See \`LICENSE\` for more information.\n\n<p align="right">(<a href="#top">back to top</a>)</p>\n\n`;

  md += `## Contact\n\n`;
  if (data.authorName) md += `${data.authorName}`;
  if (data.authorGithub) md += ` - [@${data.authorGithub}](https://github.com/${data.authorGithub})`;
  md += '\n\n';
  md += `<p align="right">(<a href="#top">back to top</a>)</p>\n\n`;

  if (data.acknowledgments) md += `## Acknowledgments\n\n${data.acknowledgments}\n\n<p align="right">(<a href="#top">back to top</a>)</p>\n`;

  return md;
}
