import fs from 'node:fs';
import { createElement as h } from 'react';
import { renderToStaticMarkup as r } from 'react-dom/server';
import * as L from 'lucide-react';
const C = `course-web-development-fundamentals|Globe|<main> <h1>Hello</h1>
course-frontend-development|Layout|<Card title={name} />
course-programming-basics|Terminal|for (let i = 0; i < 10; i++)
course-ui-ux-design-fundamentals|PenTool|Wireframe → Prototype
course-software-development-concepts|GitBranch|git merge feature/login
course-digital-skills-development|MonitorSmartphone|Docs · Sheets · Email
intern-web-development|Globe|GET /index.html 200
intern-frontend-development|AppWindow|useState(false)
intern-backend-development|Database|SELECT * FROM users;
intern-ui-ux-design|Frame|User flows
intern-graphic-design|Palette|#12658F  #159879
intern-digital-marketing|Megaphone|Reach · Clicks · Leads
intern-software-development|Cpu|npm run test ✓
intern-content-creation|Video|Script → Record → Edit
ws-git|GitPullRequest|Open pull request
ws-react|Atom|<App />
ws-secure|ShieldCheck|escape(input)`.split('\n');
C.forEach((line, i) => {
  const [id, icon, ...t] = line.split('|'); const bg = ['#12658F', '#159879', '#F5F9F8'][i % 3]; const ink = i % 3 === 2 ? '#12658F' : '#FFFFFF';
  const text = t.join('|').replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const svg = r(h(L[icon], { size: 130, color: ink, strokeWidth: 1.3 })).replace('<svg', '<svg x="405" y="70"');
  fs.writeFileSync(`public/images/${id}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360"><rect width="640" height="360" fill="${bg}"/><circle cx="470" cy="135" r="130" fill="${ink}" opacity=".08"/><rect x="40" y="205" width="560" height="190" rx="18" fill="#FFFFFF"/><circle cx="72" cy="232" r="6" fill="#12658F"/><circle cx="94" cy="232" r="6" fill="#159879"/><text x="66" y="295" font-family="monospace" font-size="27" fill="#12658F">${text}</text>${svg}</svg>`);
});
