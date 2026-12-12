const detail = document.querySelector('#project-detail');
const detailImage = detail.querySelector('.detail-image');
const detailTitle = detail.querySelector('#detail-title');
const detailMeta = detail.querySelector('.detail-meta');
const detailDescription = detail.querySelector('.detail-description');

for (const project of document.querySelectorAll('.project')) {
  project.addEventListener('click', (event) => {
    if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    if (typeof detail.showModal !== 'function') return;

    event.preventDefault();
    const image = project.querySelector('img');
    detailImage.src = project.href || image.src;
    detailTitle.textContent = project.querySelector('.project-title').textContent;
    if (detailMeta) detailMeta.textContent = project.querySelector('.project-meta').textContent;
    detailDescription.textContent = project.dataset.description || project.querySelector('.work-description')?.textContent || '';
    detail.showModal();
  });
}
