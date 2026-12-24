// Replace the value below to enable email on the card and in saved contacts.
const businessEmail = "YOUR_EMAIL_HERE";

const byId = id => document.getElementById(id)
const website = byId('site').getAttribute('href')
const email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(businessEmail) ? businessEmail : ''
if(email){
 const link=byId('email')
 link.href='mailto:'+email
 link.querySelector('strong').textContent=email
 link.hidden=false
}
const details=['Dhruv Sharma','Founder, ARVION ENERGY','+91 70826 48186',email,'Rewari, Haryana, India',website].filter(Boolean).join('\n')
const contact=['BEGIN:VCARD','VERSION:3.0','N:Sharma;Dhruv;;;','FN:Dhruv Sharma','ORG:ARVION ENERGY','TITLE:Founder','TEL;TYPE=CELL,WORK:+917082648186',email&&'EMAIL;TYPE=WORK:'+email,'ADR;TYPE=WORK:;;;Rewari;Haryana;;India','URL:'+website,'END:VCARD'].filter(Boolean).join('\r\n')+'\r\n'
const card=byId('card')
function flip(keyboard){
 const back=card.classList.toggle('turned')
 document.querySelector('.front').inert=back
 document.querySelector('.back').inert=!back
 if(keyboard)byId(back?'hide':'show').focus({preventScroll:true})
}
card.onclick=e=>{
 if(!e.target.closest('a')&&!window.getSelection()?.toString())flip(e.detail===0)
}
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&card.classList.contains('turned'))flip(true)
})
document.addEventListener('click',e=>{
 if(e.target.closest('a,button,#card')&&navigator.vibrate&&!matchMedia('(prefers-reduced-motion: reduce)').matches)navigator.vibrate(12)
})
byId('save').onclick=()=>{
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([contact],{type:'text/vcard;charset=utf-8'}))
 a.download='Dhruv-Sharma-ARVION.vcf'
 document.body.append(a)
 a.click()
 a.remove()
 setTimeout(()=>URL.revokeObjectURL(a.href),30000)
 byId('notice').textContent='Open the .vcf file to add Dhruv to your contacts.'
}
byId('share').onclick=async()=>{
 byId('copy').hidden=true
 byId('notice').textContent=''
 if(navigator.share){
  try{await navigator.share({title:'Dhruv Sharma · ARVION ENERGY',text:details});return}
  catch(error){if(error.name==='AbortError')return}
 }
 try{
  await navigator.clipboard.writeText(details)
  byId('notice').textContent='Contact details copied.'
 }catch{
  byId('copy').value=details
  byId('copy').hidden=false
  byId('copy').select()
  byId('notice').textContent='Copy these contact details to share them.'
 }
}
const lines=document.querySelector('.lines')
for(let i=0;i<40;i++){
 const path=document.createElementNS('http://www.w3.org/2000/svg','path')
 path.setAttribute('d','M-50 '+(180+i*10)+' C260 '+(210+i*18)+' 40 '+(730+i*8)+' 720 '+(840+i*5)+' S1220 '+(90+i*17)+' 1550 '+(60+i*8))
 lines.append(path)
}
