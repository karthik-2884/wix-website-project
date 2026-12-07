document.addEventListener('DOMContentLoaded',()=>{
  const heroImage=document.querySelector('.hero-frame img');
  if(heroImage)heroImage.alt='Warm mid-century dining room with sculptural lighting, dark artwork, and an oak dining table';
  const heroHeading=document.querySelector('.editorial-hero h1');
  if(heroHeading)heroHeading.innerHTML='Sculptural interiors<br><em>uniquely yours.</em>';
  const toggle=document.querySelector('.menu-toggle');
  const links=document.querySelector('.site-links');
  if(toggle&&links)toggle.addEventListener('click',()=>{const open=links.classList.toggle('is-open');toggle.setAttribute('aria-expanded',open);});
  const slides=[...document.querySelectorAll('.slide')];
  if(slides.length>1){let current=0;setInterval(()=>{slides[current].classList.remove('slide-active');current=(current+1)%slides.length;slides[current].classList.add('slide-active');},5500);}
  document.querySelectorAll('form[data-inquiry-form]').forEach(form=>form.addEventListener('submit',event=>{event.preventDefault();const message=form.querySelector('.form-message');if(message){message.textContent='Thank you. Madhu will be in touch soon.';message.hidden=false;}form.reset();}));
});
