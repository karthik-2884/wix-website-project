const projects={
 'spanish-modern':{title:'Oak & Ochre',folder:'Spanish Modern'}
};
const project=projects[new URLSearchParams(window.location.search).get('project')]||projects['spanish-modern'];
document.title=`${project.title} - Studio M2 Interior Design`;
document.getElementById('projectTitle').textContent=project.title;
document.getElementById('caseStudyTitle').textContent=`${project.title}: a considered interior, shaped around the way its clients live.`;
const gallery=document.getElementById('projectGallery');
const imageCount=project.folder==='Spanish Modern'?16:8;
const imageExtension=project.folder==='Spanish Modern'?'png':'jpg';
const spanishPortraits=[2,3,4,5,6,8,10,12,16];
const spanishLandscapes=[1,7,9,11,13,14,15];
const imageOrder=project.folder==='Spanish Modern'?[2,8,16,1,7,3,10,6,9,13,4,12,5,11,14,15]:Array.from({length:imageCount},(_,index)=>index+1);
imageOrder.forEach(index=>{const image=document.createElement('img');image.src=`${encodeURIComponent(project.folder)}/${index}.${imageExtension}`;image.alt=`${project.title} project photo ${index}`;if(project.folder==='Spanish Modern'){image.classList.add(spanishPortraits.includes(index)?'project-portrait':'project-landscape');}image.onerror=()=>image.remove();gallery.appendChild(image);});

const galleryImages=[...gallery.querySelectorAll('img')];
const lightbox=document.createElement('div');
lightbox.className='project-lightbox';
lightbox.setAttribute('role','dialog');
lightbox.setAttribute('aria-modal','true');
lightbox.setAttribute('aria-label',`${project.title} image gallery`);
lightbox.innerHTML='<button class="project-lightbox-close" type="button" aria-label="Close gallery">&times;</button><button class="project-lightbox-prev" type="button" aria-label="Previous image">&#10094;</button><img class="project-lightbox-image" alt=""><button class="project-lightbox-next" type="button" aria-label="Next image">&#10095;</button>';
document.body.appendChild(lightbox);
const lightboxImage=lightbox.querySelector('.project-lightbox-image');
let currentImage=0;
const showImage=index=>{currentImage=(index+galleryImages.length)%galleryImages.length;lightboxImage.src=galleryImages[currentImage].src;lightboxImage.alt=galleryImages[currentImage].alt;lightbox.classList.add('is-open');document.body.classList.add('lightbox-open');};
const closeLightbox=()=>{lightbox.classList.remove('is-open');document.body.classList.remove('lightbox-open');};
galleryImages.forEach((image,index)=>{image.tabIndex=0;image.setAttribute('role','button');image.addEventListener('click',()=>showImage(index));image.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();showImage(index);}});});
lightbox.querySelector('.project-lightbox-close').addEventListener('click',closeLightbox);
lightbox.querySelector('.project-lightbox-prev').addEventListener('click',()=>showImage(currentImage-1));
lightbox.querySelector('.project-lightbox-next').addEventListener('click',()=>showImage(currentImage+1));
lightbox.addEventListener('click',event=>{if(event.target===lightbox)closeLightbox();});
document.addEventListener('keydown',event=>{if(!lightbox.classList.contains('is-open'))return;if(event.key==='Escape')closeLightbox();if(event.key==='ArrowLeft')showImage(currentImage-1);if(event.key==='ArrowRight')showImage(currentImage+1);});
