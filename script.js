{
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

  const projects = [
    {
      name: 'cloud.bimpos.com',
      url: 'https://cloud.bimpos.com',
      client: 'Bimpos · hospitality business management',
      status: ['dev', 'In development'],
      text: 'Leading the move of a hospitality management desktop product to a multi-tenant cloud web app. MVP, P1 and P2 delivered; P3 to P5 in progress.',
      tags: ['React', 'Node.js', 'Express', 'Multi-tenant', 'RBAC', 'AWS']
    },
    {
      name: 'tasklogger.io',
      url: 'https://tasklogger.io',
      client: 'Bimpos · internal software operations platform',
      status: ['live', 'Live'],
      text: 'The platform Bimpos runs its software operations on, rebuilt from a desktop app into a multi-tenant web app. Teams track tasks and activity logs, manage clients and scenarios, run workflows and transfer work, with branch-to-branch and user-to-branch access control deciding who sees what.',
      tags: ['React', 'Node.js', 'Express', 'Workflows', 'Logs', 'Access control', 'Multi-tenant']
    },
    {
      name: 'ifpc360.com',
      url: 'https://ifpc360.com',
      client: 'IFPC · food business consultancy',
      status: ['live', 'Live'],
      text: 'Audit platform where auditors generate reports with KPIs, pillars, tasks and calendars. I own support, maintenance, optimization and new features.',
      tags: ['React', 'Node.js', 'Express', 'Reporting', 'AWS']
    }
  ];

  const skills = [
    ['Frontend', ['React.js', 'TypeScript', 'HTML', 'CSS', 'Tailwind CSS', 'shadcn/ui']],
    ['Backend', ['Node.js', 'Express', 'REST APIs', 'Socket.io', 'JWT auth', 'RBAC', 'Middlewares', 'Cron jobs']],
    ['Data', ['MySQL', 'PostgreSQL', 'Prisma', 'TypeORM', 'Redis', 'Multi-tenant architecture']],
    ['Cloud & DevOps', ['AWS EC2', 'RDS', 'S3', 'CloudFront', 'Security groups', 'GitHub Actions', 'PM2', 'Docker']],
    ['AI & tools', ['Claude', 'Codex', 'Agent orchestration', 'Postman', 'Git', 'WordPress']],
    ['Leadership', ['Team lead', 'Delivery lead', 'Client communication', 'Agile/Scrum', 'Onboarding', 'Mentoring']]
  ];

  const cards = document.getElementById('cards');
  cards.innerHTML = projects.map(p => `
    <article class="card reveal">
      <div class="card-top">
        <h3>${esc(p.name)}</h3>
        <span class="status ${esc(p.status[0])}">${esc(p.status[1])}</span>
      </div>
      <p class="client">${esc(p.client)}</p>
      <p>${esc(p.text)}</p>
      <div class="tags">${p.tags.map(t => `<span>${esc(t)}</span>`).join('')}</div>
      <a class="visit" href="${esc(p.url)}" target="_blank" rel="noopener">Visit ${esc(p.name)} →</a>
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
  document.querySelectorAll('.two, .cv, #contact .wrap, .hero-text, .portrait').forEach(el => el.classList.add('reveal'));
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
