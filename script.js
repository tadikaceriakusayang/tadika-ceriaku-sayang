const menuButton=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav');
menuButton?.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));});
nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menuButton?.setAttribute('aria-expanded','false');}));
document.querySelectorAll('.tab').forEach(tab=>tab.addEventListener('click',()=>{
  document.querySelectorAll('.tab').forEach(t=>t.classList.remove('active'));tab.classList.add('active');
  const filter=tab.dataset.filter;
  document.querySelectorAll('.package-card').forEach(card=>{card.hidden=filter!=='all'&&!card.dataset.type.split(' ').includes(filter);});
}));
const packageSelect=document.querySelector('#packageSelect');
document.querySelectorAll('.choose-package').forEach(button=>button.addEventListener('click',()=>{
  packageSelect.value=button.dataset.package;document.querySelector('#daftar').scrollIntoView({behavior:'smooth'});
}));
document.querySelector('#year').textContent=new Date().getFullYear();
document.querySelector('#registrationForm')?.addEventListener('submit',event=>{
  event.preventDefault();
  const data=new FormData(event.currentTarget);
  // Configure the school's verified WhatsApp number before publishing.
  const whatsappNumber=''; 
  if(!whatsappNumber){alert('Terima kasih! Borang reka bentuk ini belum disambungkan kepada nombor WhatsApp rasmi. Sila hubungi pihak tadika untuk menghantar pertanyaan.');return;}
  const message=[
    'Assalamualaikum, saya ingin bertanya tentang pendaftaran Tadika Ceriaku Sayang.',
    `Nama penjaga: ${data.get('guardian')}`,
    `Telefon: ${data.get('phone')}`,
    `Nama anak: ${data.get('child')}`,
    `Umur: ${data.get('age')}`,
    `Sesi: ${data.get('session')}`,
    `Pakej: ${data.get('package')}`,
    `Catatan: ${data.get('notes')||'-'}`
  ].join('\n');
  window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`,'_blank','noopener');
});