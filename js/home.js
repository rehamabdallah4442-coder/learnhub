// Render top 3 popular courses on homepage
document.addEventListener('DOMContentLoaded', () => {
  const wrap = document.getElementById('popularCourses');
  if (!wrap || typeof COURSES === 'undefined') return;
  const top = COURSES.slice(0, 3);
  wrap.innerHTML = top.map(c => `
    <article class="course-card">
      <div class="course-thumb">${c.icon}</div>
      <div class="course-body">
        <span class="course-tag">${c.cat}</span>
        <h3>${c.title}</h3>
        <p>${c.desc}</p>
        <div class="course-meta">
          <span class="price">${c.price}</span>
          <span class="rate">★ ${c.rating}</span>
        </div>
      </div>
    </article>
  `).join('');
});
