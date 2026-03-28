document.addEventListener('DOMContentLoaded',()=>{
  const tabs = document.querySelectorAll('.tab');
  const panels = document.querySelectorAll('.panel');

  tabs.forEach(t=>t.addEventListener('click',()=>{
    const target = t.dataset.target;
    tabs.forEach(x=>x.classList.remove('active'));
    t.classList.add('active');
    panels.forEach(p=>p.classList.toggle('active', p.id===target));
  }));

  // Auto-load images from assets/images if present
  const galleryGrid = document.getElementById('galleryGrid');
  fetch('assets/images/manifest.json').then(r=>r.json()).then(list=>{
    galleryGrid.innerHTML = '';
    list.forEach(src=>{
      const img = document.createElement('img');
      img.src = 'assets/images/'+src;
      img.alt = src;
      galleryGrid.appendChild(img);
    });
  }).catch(()=>{
    // no manifest — leave placeholder
  });
});
