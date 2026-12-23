{
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

  const projects = [
    {
      name: 'OpenCorner',
      url: '',
      client: 'Independent product | discovery for homemade and small businesses',
      status: ['dev', 'Closed testing'],
      testerInvite: true,
      roles: ['Product Engineer', 'Full Stack Developer'],
      text: 'An Android-first Flutter app that helps people discover homemade products and small businesses. I am building the mobile experience and Go API, with Firebase, Cloudflare and Google Cloud supporting the product.',
      did: [
        'Built the mobile application with Flutter and Dart, backed by a Go API.',
        'Developing the product through its closed testing phase.',
        'Working across mobile, backend and cloud services to bring the product to launch.'
      ],
      tags: ['Flutter', 'Dart', 'Go', 'Firebase', 'Cloudflare', 'Google Cloud']
    },
    {
      name: 'cloud.bimpos.com',
      url: 'https://cloud.bimpos.com',
      page: 'bimpos-cloud.html',
      client: 'Bimpos · point of sale and back office for restaurants and retail',
      status: ['dev', 'In development'],
      roles: ['Technical Lead', 'Delivery Lead', 'Client Partner'],
      text: 'A Visual Basic 6 desktop back office moving to a multi-tenant cloud platform while customers keep trading. Branches keep working offline; a sync layer keeps them consistent with the cloud. The hard part is reproducing years of business rules exactly.',
      did: [
        "Lead the migration in phases scoped with the client's decision makers: MVP, P1 and P2 are live, P3 to P5 in progress.",
        'Treat the VB6 code as the source of truth, and record every conflict as a decision instead of guessing.',
        'Built the safety net: 6,000+ backend tests plus API and browser suites in CI. Writing them found eight real bugs.'
      ],
      tags: ['React 19', 'Vite', 'Node.js', 'Express 5', 'Prisma', 'PostgreSQL', 'Redis', 'VB.NET sync', 'AWS']
    },
    {
      name: 'tasklogger.io',
      url: 'https://tasklogger.io',
      page: 'tasklogger.html',
      client: 'Bimpos · internal software operations platform',
      status: ['live', 'Live'],
      roles: ['Lead Developer', 'Architecture'],
      text: "The platform Bimpos runs its software operations on, rebuilt from an internal desktop system into a multi-tenant web app: tasks, logs, scenarios, workflows, releases and notifications, with access control across branches.",
      did: [
        'Largest contributor on both the frontend and the backend, and owner of the architecture.',
        'Designed the access model: branch hierarchies and groups, access policies, branch switching and transfer history.',
        'Backed it with 870+ backend tests, browser flows and CI that includes CodeQL and secret scanning.'
      ],
      tags: ['React 18', 'Vite', 'MUI', 'Node.js', 'Express', 'MySQL', 'TypeORM', 'Socket.IO', 'Redis', 'Docker']
    },
    {
      name: 'ifpc360.com',
      url: 'https://ifpc360.com',
      page: 'ifpc360.html',
      client: 'IFPC · food business consultancy',
      status: ['live', 'Live'],
      roles: ['Engineering Owner', 'Maintainer'],
      text: 'An audit platform where auditors answer KPIs with photos and audio, and the system turns them into assessment, consolidated and non-conformity reports, in English and Arabic.',
      did: [
        'Own support, maintenance, optimization and new features on a platform that changes every week.',
        'Made the PDF report pipeline faster and observable: no duplicate image work, per-request caching, per-stage timings.',
        'Shipped consolidated reports with pillar selection, NCR creation from audits, two-factor login support, and an end-to-end test harness.'
      ],
      tags: ['React 18', 'Material UI', 'Node.js', 'Express 5', 'Prisma', 'MySQL', 'AWS S3', 'Puppeteer']
    }
  ];

  const skills = [
    ['Frontend', ['React.js', 'TypeScript', 'Dart', 'Flutter', 'HTML', 'CSS', 'Tailwind CSS', 'shadcn/ui']],
    ['Backend', ['Node.js', 'Express', 'Go', 'REST APIs', 'Socket.io', 'JWT auth', 'RBAC', 'Middlewares', 'Cron jobs']],
    ['Data', ['MySQL', 'PostgreSQL', 'Prisma', 'TypeORM', 'Redis']],
    ['System Design', ['Multi-tenant architecture', 'API design', 'Scalability', 'Caching strategy', 'Real-time systems', 'Background jobs', 'Performance & observability']],
    ['AI-Driven Development', ['AI agent orchestration', 'Multi-agent workflows', 'Claude Code', 'Codex', 'Neon', 'Prompt engineering', 'MCP', 'AI-assisted code review']],
    ['Cloud & DevOps', ['AWS EC2', 'RDS', 'S3', 'CloudFront', 'Firebase', 'Cloudflare', 'Google Cloud', 'Security groups', 'GitHub Actions', 'PM2', 'Docker']],
    ['Tools', ['Postman', 'Git', 'WordPress']],
    ['Leadership', ['Team lead', 'Delivery lead', 'Client communication', 'Stakeholder management', 'Agile/Scrum', 'Onboarding', 'Mentoring']]
  ];

  const lock = '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>';
  document.getElementById('cases').innerHTML = projects.map((p, i) => `
    <article class="case reveal">
      <div class="case-bar">
        <div class="case-dots" aria-hidden="true"><i></i><i></i><i></i></div>
        ${p.url ? `<a class="case-url" href="${esc(p.url)}" target="_blank" rel="noopener" aria-label="Visit ${esc(p.name)} (opens in a new tab)">${lock}<span>https://<b>${esc(p.name)}</b></span></a>` : `<span class="case-url">${esc(p.name)}</span>`}
        <span class="status ${esc(p.status[0])}">${esc(p.status[1])}</span>
      </div>
      <div class="case-body">
        <div>
          <span class="num">0${i + 1}</span>
          <h3>${esc(p.name)}</h3>
          <p class="client">${esc(p.client)}</p>
          <p class="case-text">${esc(p.text)}</p>
          ${p.testerInvite ? `<aside class="tester-invite"><strong>Want to try OpenCorner?</strong><p>Join the closed test to explore new features as they arrive. Email us your Gmail address and we will share access details.</p><a class="btn primary" href="mailto:salimdawoodcareer@gmail.com?subject=OpenCorner%20closed%20testing&body=Hi%2C%20I%27d%20like%20to%20join%20the%20OpenCorner%20closed%20test.%20My%20Gmail%20address%20is%3A%20">Share your Gmail to join</a></aside>` : ``}
          <p class="role-label">My role</p>
          <div class="case-roles">${p.roles.map(r => `<span>${esc(r)}</span>`).join('')}</div>
        </div>
        <ul class="ticks">${p.did.map(d => `<li>${esc(d)}</li>`).join('')}</ul>
      </div>
      <div class="case-foot">
        <div class="tags">${p.tags.map(t => `<span>${esc(t)}</span>`).join('')}</div>
        ${p.page ? `<a class="case-cta" href="${esc(p.page)}">Read the case study →</a>` : ''}
      </div>
    </article>`).join('');

  document.getElementById('skillRows').innerHTML = skills.map(([group, items]) => `
    <tr><th scope="row">${esc(group)}</th>
    <td><div class="chips">${items.map(i => `<span>${esc(i)}</span>`).join('')}</div></td></tr>`).join('');

  document.getElementById('year').textContent = new Date().getFullYear();

  // mobile menu
  const menuBtn = document.getElementById('menuBtn');
  const links = document.getElementById('navLinks');
  menuBtn.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.textContent = open ? 'Close' : 'Menu';
  });
  links.addEventListener('click', e => {
    if (e.target.closest('a')) {
      links.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
      menuBtn.textContent = 'Menu';
    }
  });

  // active link while scrolling
  const navMap = new Map([...links.querySelectorAll('a')].map(a => [a.getAttribute('href').slice(1), a]));
  const spy = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        navMap.forEach(a => a.classList.remove('active'));
        const a = navMap.get(en.target.id);
        if (a) a.classList.add('active');
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  document.querySelectorAll('main section[id]').forEach(s => spy.observe(s));

  // reveal on scroll
  document.querySelectorAll('.hero-text, .portrait, .tile, .how > *, .skills, .cv, #contact .wrap').forEach(el => el.classList.add('reveal'));
  const reveal = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add('in'); reveal.unobserve(en.target); }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => reveal.observe(el));

  // copy buttons
  document.querySelectorAll('.copy').forEach(btn => {
    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(btn.dataset.copy);
        btn.textContent = 'Copied';
      } catch (err) {
        btn.textContent = 'Select & copy';
      }
      setTimeout(() => { btn.textContent = 'Copy'; }, 1800);
    });
  });
}
