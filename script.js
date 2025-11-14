fetch('data.json')
  .then(r => { if(!r.ok) throw new Error('data.json not found'); return r.json() })
  .then(d => {
    document.getElementById('name').textContent = d.name || '';
    document.getElementById('subtitle').textContent = d.title || '';
    document.getElementById('location').textContent = d.location || '';
    document.getElementById('phone').textContent = d.phone || '';
    document.getElementById('email').textContent = d.email || '';
    document.getElementById('email').href = 'mailto:' + (d.email || '');
    if(d.facebook) document.getElementById('facebook').href = d.facebook;
    if(d.github) document.getElementById('github').href = d.github;
    if(d.resume) document.getElementById('resume-link').href = d.resume;

    const avatar = document.getElementById('avatar');
    if(d.avatar) { avatar.src = d.avatar; avatar.alt = d.name || 'Avatar' }

    document.getElementById('about-text').textContent = d.about || '';

    const techGrid = document.getElementById('tech-grid'); techGrid.innerHTML = '';
    (d.tech || []).forEach(group => {
      const block = document.createElement('div'); block.className='tech-block';
      const h4 = document.createElement('h4'); h4.textContent = group.title;
      const p = document.createElement('p'); p.textContent = (group.items || []).join(', ');
      block.appendChild(h4); block.appendChild(p); techGrid.appendChild(block);
    });

    const skillsList = document.getElementById('skills-list'); skillsList.innerHTML='';
    (d.skills || []).forEach(sg => {
      const el = document.createElement('div'); el.className='skill-category';
      const h4 = document.createElement('h4'); h4.textContent = sg.title;
      const ul = document.createElement('ul');
      (sg.items||[]).forEach(it=>{ const li=document.createElement('li'); li.textContent=it; ul.appendChild(li) });
      el.appendChild(h4); el.appendChild(ul); skillsList.appendChild(el);
    });

    const expList = document.getElementById('experience-list'); expList.innerHTML='';
    (d.experience||[]).forEach(e => {
      const el = document.createElement('div'); el.className='exp-item';
      const h4 = document.createElement('h4'); h4.textContent = `${e.role} — ${e.company}${e.years? ' · '+e.years : ''}`;
      const p = document.createElement('p'); p.textContent = e.description || '';
      el.appendChild(h4); el.appendChild(p); expList.appendChild(el);
    });

    const eduList = document.getElementById('education-list'); eduList.innerHTML='';
    (d.education||[]).forEach(ed => {
      const el=document.createElement('div'); el.className='education-item';
      el.innerHTML = `<strong>${ed.degree}</strong><div style="color:var(--muted)">${ed.place}${ed.year? ' · '+ed.year : ''}</div>`;
      eduList.appendChild(el);
    });

    const achList = document.getElementById('achievements-list'); achList.innerHTML='';
    (d.achievements||[]).forEach(a=>{ const div=document.createElement('div'); div.className='achievement-item'; div.textContent='• '+a; achList.appendChild(div) });
  })
  .catch(err => { console.error(err); document.getElementById('about-text').textContent = 'Content failed to load.' });
