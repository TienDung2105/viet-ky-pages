const $ = s => document.querySelector(s)
let locale = new URLSearchParams(location.search).get('lang') === 'en' ? 1 : 0
const t = (vi,en) => locale ? en : vi
const story = id => stories[id][locale]
const ids = Object.keys(stories)
const categories = {
 loa:['Loa phường','Bulletin','cho phung mua'],
 goc:['Gốc tích','Origins','dao chua vi gong'],
 giao:['Giao thời','Transitions','cassette autumn phung'],
 tan:['Tân sắc','New colours','dao chua gom mua'],
 da:['Đa thanh','Voices','dao phung mua chua gong vi'],
 media:['Multimedia','Multimedia','phung mua chua dao cho gom gong tet autumn']
}
const list = key => categories[key][2].split(' ')
const nameOf = key => categories[key][locale]
const email = 'tapchivietky@gmail.com'
const labels = {
 about:['Về chúng tôi','About us'], search:['Tìm kiếm','Search'],
 more:['Đọc tiếp','Read more'], all:['Xem tất cả','View all'],
 order:['Đặt tạp chí','Order a copy'],
 address:['Số 36 Xuân Thủy, phường Cầu Giấy, thành phố Hà Nội','36 Xuân Thủy, Cầu Giấy, Hanoi']
}
// Keep shared photos and controls mounted. Only translated fragments change visibility.
const bilingual = (vi,en) => `<span class="vi-copy" lang="vi">${vi}</span><span class="en-copy" lang="en">${en}</span>`
const field = (id,index=0) => bilingual(stories[id][0][index],stories[id][1][index])
function imageFolder(id) {
  if (id === 'mast') return 'branding'
  if (id === 'headline' || id === 'hero') return 'featured'
  if (id === 'dec' || id === 'issue') return 'magazine'
  return Object.hasOwn(categories, id) ? 'sections' : 'articles'
}
const responsiveImages={
 hero:['(max-width:760px) 300px, (max-width:1450px) 31vw, 450px',[600,1003]],
 headline:['(max-width:760px) 475px, (max-width:960px) 50vw, 530px',[600,1202]],
 autumn:['100vw',[900,1500,2096]]
}
// Hold offscreen article photos until they approach the viewport.
function loadPhoto(img){
 if(!img.dataset.src)return
 img.src=img.dataset.src
 delete img.dataset.src
 nearby?.unobserve(img)
}
const nearby='IntersectionObserver' in window ? new IntersectionObserver(entries=>{
 for(const entry of entries)if(entry.isIntersecting)loadPhoto(entry.target)
},{rootMargin:'350px 0px'}) : null
const imageSizes={"autumn-1500":[1500,726],"autumn-900":[900,435],"autumn":[2096,1014],"cassette":[486,324],"cho":[390,293],"chua":[600,399],"dao":[932,525],"gom":[410,284],"gong":[480,296],"mua":[702,471],"phung":[1000,667],"tet":[400,266],"vi":[369,246],"headline-600":[600,150],"headline":[1202,300],"hero-600":[600,567],"hero":[1003,948],"da":[410,162],"giao":[422,162],"goc":[421,162],"loa":[507,159],"media":[804,184],"tan":[353,164],"logo":[461,308],"mast":[794,146],"dec":[1103,293],"viet-ky-15-800":[800,450],"viet-ky-15":[1560,878]}
let buildingHome=true
function image(id,alt='',eager=false){
 if(['music','festival','scholar'].includes(id))return referenceImage(({music:'music-stage',festival:'festival',scholar:'scholar-banner'})[id],alt,eager)
 const base='assets/images/'+imageFolder(id)+'/'+id
 const [width,height]=imageSizes[id]||[0,0]
 const dimensions=width?`width="${width}" height="${height}"`:''
 const variants=responsiveImages[id]
 let sources=''
 if(variants){
  const [sizes,widths]=variants
  const srcset=widths.map(w=>base+(w===widths.at(-1)?'':'-'+w)+'.webp '+w+'w').join(', ')
  sources=`srcset="${srcset}" sizes="${sizes}"`
 }
 if(buildingHome && nearby && !eager && !variants && imageFolder(id)==='articles'){
  return `<img ${dimensions} data-src="${base}.webp" alt="${alt}" decoding="async">`
 }
 return `<img ${dimensions} ${sources} src="${base}.webp" alt="${alt}" decoding="async" ${eager?'fetchpriority="high"':'loading="lazy"'}>`
}
const link = (id,html,cls='') => `<a class="${cls}" href="#read/${id}">${html}</a>`
const author = '<em>Thu Phương</em>'
const button = label => `<span class="pill">${label}<i aria-hidden="true">›</i></span>`
const logo = `<a href="#" class="brand"><img src="assets/images/branding/logo.webp" decoding="async" alt="Việt Ký">${image('mast','Tạp chí điện tử Việt Ký – Cục Di sản văn hóa | Bộ Văn hóa, Thể thao và Du lịch',true)}</a>`
function heading(key){
 return `<h2><a href="#section/${key}">${bilingual(image(key,categories[key][0]),categories[key][1])}</a><a class="all" href="#section/${key}">${bilingual(...(key==='giao'?labels.more:labels.all))}</a></h2>`
}
function row(id,translate=false){
 const [title,intro]=translate ? [field(id),field(id,1)] : story(id)
 return link(id,`<div class="photo">${image(id)}</div><div class="copy"><h3>${title}</h3><p>${intro}</p>${author}</div>`,'row')
}
const section = key => `<section class="box">${heading(key)}${list(key).slice(0,2).map(id=>row(id,true)).join('')}</section>`
function giaoHome(){
 const summaries=[
  ['Người Dao còn bảo tồn nhiều phong tục tập quán truyền thống, đặc biệt là các nghi lễ chu kỳ đời người. Lễ cấp sắc là nghi lễ quan trọng, công nhận sự trưởng thành đối với người đàn ông ở tất cả các ngành Dao. Sau khi trải qua nghi lễ này, người đàn ông Dao được công nhận là con cháu Bàn Vương, được trao quyền làm thầy, được cấp âm binh và được thờ cúng tổ tiên.','Dao communities preserve traditional customs, particularly life-cycle ceremonies. The cấp sắc ceremony marks adulthood and a man’s responsibilities within the community.'],
  ['TPO - Màn trình chiếu nghệ thuật 3D Mapping trên mặt tiền di tích 105 Phùng Hưng kết hợp hình ảnh, ánh sáng và âm thanh, đưa câu chuyện lịch sử đến gần hơn với công chúng bằng công nghệ hiện đại, diễn ra tối 17/12, nhân dịp kỷ niệm 80 năm Ngày Toàn quốc kháng chiến (19/12/1946 - 19/12/2026).','A 3D mapping projection combines images, light and sound on the historic façade at 105 Phùng Hưng, marking the 80th anniversary of National Resistance Day.']
 ]
 return `<section class="box giao-home"><h2><a href="#section/giao">${bilingual(image('giao','Giao thời'),'Transitions')}</a><a class="all" href="#section/giao">${bilingual(...labels.all)}</a></h2>${['dao','chua'].map((id,i)=>link(id,`<div class="photo">${id==='chua'?referenceImage('chua-giao'):image(id)}</div><div class="copy"><h3>${field(id)}</h3><p>${bilingual(...summaries[i])}</p>${author}</div>`,'row')).join('')}</section>`
}
const tags = [
 ['Thu Hà Nội','Hanoi in autumn','read/autumn'],
 ['Làng lụa Vạn Phúc','Vạn Phúc silk village','topic/1'],
 ['Việt Ký','Việt Ký','about'],
 ['Gốm Việt','Vietnamese pottery','read/gom'],
 ['Tái sinh điệu Ví Giặm','Reviving Ví Giặm','read/vi'],
 ['Nghệ nhân Lệ Vi','Artisan Lệ Vi','topic/5'],
 ['Văn hóa','Culture','section/goc'],
 ['Tò he','Dough figurines','topic/7'],
 ['Làng nghề truyền thống','Traditional craft villages','topic/8']
]
const related = {1:['mua','gom'],5:['gom','chua'],7:['cho','tet'],8:['gom','mua','chua']}
const issuePhoto = '<img src="assets/images/reference/issue-january.webp" width="1058" height="550" style="height:auto" alt="Việt Ký số 15, tháng 1/2027" loading="lazy">' 
function contactIcon(name){
 const paths={
  pin:'M12 2a7 7 0 0 0-7 7c0 5 7 12 7 12s7-7 7-12a7 7 0 0 0-7-7Zm0 4a3 3 0 1 1 0 6 3 3 0 1 1 0-6ZM5 20l4-1 1 1-2 1h8l-2-1 1-1 4 1v2H5Z',
  mail:'M1 5h22l-11 7ZM1 6.5l11 7 11-7V19H1Z',
  phone:'M6 2C4 1 1 5 2 9c2 7 9 14 16 13 2 0 5-3 4-5l-5-3-3 3q-5-2-7-7l3-3Z'
 }
 return `<svg aria-hidden="true" viewBox="0 0 24 24"><path fill="currentColor" fill-rule="evenodd" d="${paths[name]}"/></svg>`
}
document.documentElement.lang=t('vi','en')
$('#site').innerHTML=`
<header><div class="wrap">
 <div class="top">${logo}
 <a class="search" href="#search" aria-label="${t(...labels.search)}"><svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="10" cy="10" r="7.5"/><path d="M16 16l6 6"/></svg><span>${bilingual(...labels.search)}</span></a>
 <a class="lang" href="?lang=${t('en','vi')}" aria-label="${t('English','Tiếng Việt')}">${bilingual('<b>VN</b> | EN','VN | <b>EN</b>')}</a>
 <button id="menu" aria-expanded="false" aria-controls="nav" aria-label="Menu"><svg width="24" height="24" stroke="currentColor" stroke-width="2"><path d="M2 5h20M2 12h20M2 19h20"/></svg></button></div>
 <nav id="nav"><a href="#about">${bilingual(...labels.about)}</a>${Object.keys(categories).filter(k=>k!=='da').map(k=>`<a href="#section/${k}">${bilingual(...categories[k])}</a>`).join('')}</nav>
</div></header>
<main id="home-page">
 <div class="wrap">
 <section class="hero" aria-label="${t('Tin nổi bật','Featured')}"><div id="feature" aria-live="polite"></div><div id="dots"></div></section>
 <div class="grid"><div>${section('loa')}${section('goc')}</div>
 <aside class="latest"><h2>${bilingual('Chuyện mới nhất','Latest stories')}</h2>${['cassette','vi','tet','gom','gong'].map((id,i)=>link(id,`<img class="rank-star" src="assets/images/decor/rank-${i+1}.png" alt="${i+1}"><div class="photo">${image(id)}</div>${field(id)}`)).join('')}</aside></div></div>
 <section class="wide"><button aria-label="${t('Ảnh trước','Previous')}" data-step="-1">‹</button><div id="banner"></div><button aria-label="${t('Ảnh sau','Next')}" data-step="1">›</button></section>
 <div class="wrap">
 <div class="grid">${giaoHome()}<aside class="rank"><div><button>${bilingual('Đọc nhiều','Most read')}</button><button>${bilingual('Bình luận nhiều','Most discussed')}</button></div><ol></ol></aside></div>
 <div class="grid home-tan"><section class="voices">${heading('tan')}<div>${['dao','phung','mua'].map(id=>link(id,`<div class="photo">${image(id)}</div><h3>${field(id)}</h3>${author}`)).join('')}</div></section><aside class="tags"><h2>TAGS HOT TREND</h2>${tags.map(tag=>`<a href="#${tag[2]}">${bilingual(...tag)}</a>`).join('')}</aside></div>
 </div>
 <section class="media"><div><h2>${bilingual(image('media','Multimedia'),'Multimedia')}</h2><a href="#section/media">${button(bilingual(...labels.more))}</a></div>
 <div class="rail">${list('media').map((id,i)=>`<a href="#photo/${i}">${image(id)}<h3>${field(id)}</h3>${author}<span>↗</span></a>`).join('')}</div></section>
 <section class="issue wrap">${issuePhoto}<div><div>${bilingual(referenceImage('january-heading','Tạp chí Việt Ký số tháng 1'),'Việt Ký · December')}</div><p>${bilingual('Đón đọc Tạp chí Việt Ký số 15<br>Phát hành tháng 1/2027.','Việt Ký No. 15 · January 2027')}</p><a href="#order">${bilingual(...labels.order)}</a></div></section>
</main><main id="document-page" hidden tabindex="-1"></main>
<footer><div class="wrap">${logo}<div class="contact"><div><b>${bilingual('GIẤY PHÉP','LICENCE')}</b>
 <p><b>${bilingual('Cơ quan chủ quản','Publisher')}:</b> ${bilingual('Cục Di sản văn hóa','Department of Cultural Heritage')}</p>
 <p><b>${bilingual('Số giấy phép','Licence number')}:</b> 99/GP-BTTTT ${bilingual('ngày','dated')} 09/09/2023</p>
 <p><b>${bilingual('Chịu trách nhiệm nội dung','Editorial responsibility')}:</b> ${bilingual('Tổng Biên tập','Editor-in-chief')}: Triệu Thị Thúy Quỳnh</p></div>
 <div class="office"><b>${bilingual('LIÊN HỆ TÒA SOẠN','CONTACT')}:</b>
 <p>${contactIcon('pin')}<span>${bilingual('Địa chỉ','Address')}: ${bilingual(...labels.address)}</span></p>
 <p>${contactIcon('mail')}<a href="mailto:${email}">Email: ${email}</a></p>
 <p>${contactIcon('phone')}<a href="tel:0374439694">${bilingual('Điện thoại','Phone')}: 0374439694</a></p></div></div>
 <small>© ${bilingual('Bản quyền thuộc về Tạp chí điện tử Việt Ký. Mọi hành động sử dụng nội dung đăng tải trên Tạp chí điện tử Việt Ký phải dẫn nguồn và có sự đồng ý bằng văn bản. Nghiêm cấm sao chép dưới mọi hình thức.','Việt Ký. All rights reserved. Written permission and attribution are required for reuse.')}</small></div></footer>`
const slides=['mua','cho','dao','chua','phung']
const photos=['autumn','dao','phung','chua']
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)')

// Keep the outgoing slide visible until the incoming photo is ready.
function carousel(track,items,render,dots){
 track.innerHTML=items.map(render).join('')
 const panels=[...track.children]
 const root=track.parentElement
 let current=0, target=0, version=0
 function deactivate(i){
  panels[i].inert=true
  panels[i].setAttribute('aria-hidden','true')
  dots?.children[i].setAttribute('aria-pressed','false')
 }
 function activate(i){
  panels[i].inert=false
  panels[i].removeAttribute('aria-hidden')
  dots?.children[i].setAttribute('aria-pressed','true')
  root.dataset.slide=i
 }
 panels.forEach((_,i)=>deactivate(i))
 activate(0)
 // Each carousel owns its timer. A new interaction invalidates a pending auto advance.
 let timer, hovered=false, touching=false, cycle=0
 function schedule(){
  clearTimeout(timer)
  const ticket=++cycle
  if(hovered||touching||document.hidden||root.closest("[hidden]")||reducedMotion.matches||root.contains(document.activeElement))return
  timer=setTimeout(()=>go(current+1,1,ticket),3000)
 }
 root.addEventListener('pointerenter',e=>{
  if(e.pointerType==='mouse'){hovered=true;schedule()}
 })
 root.addEventListener('pointerleave',e=>{
  if(e.pointerType==='mouse'){hovered=false;schedule()}
 })
 document.addEventListener('visibilitychange',schedule)
 document.addEventListener('pagechange',schedule)
 root.addEventListener('focusin',schedule)
 root.addEventListener('focusout',()=>requestAnimationFrame(schedule))
 schedule()
 async function go(index,direction,autoTicket){
  if(autoTicket===undefined)schedule()
  const token=++version
  target=(index+items.length)%items.length
  if(target===current)return
  const next=panels[target]
  const photo=next.querySelector('.art img')||next.querySelector('img')
  loadPhoto(photo)
  photo.loading='eager'
  try{await photo.decode()}catch{
   if(token===version){target=current;schedule()}
   return
  }
  if(token!==version)return
  if(autoTicket!==undefined && autoTicket!==cycle){target=current;return}
  const previous=panels[current]
  const sign=direction||Math.sign(target-current)
  const moveFocus=previous.contains(document.activeElement)
  panels.forEach(panel=>panel.getAnimations().forEach(animation=>animation.cancel()))
  deactivate(current)
  current=target
  activate(current)
  schedule()
  if(moveFocus)next.focus({preventScroll:true})
  if(reducedMotion.matches)return
  const distance=sign*(dots?24:38)
  const timing={duration:330,easing:'cubic-bezier(.22,.7,.25,1)'}
  previous.animate([
   {opacity:1,visibility:'visible',transform:'translateX(0)'},
   {opacity:0,visibility:'visible',transform:`translateX(${-distance}px)`}
  ],{...timing,duration:240})
  next.animate([{opacity:0,transform:`translateX(${distance}px)`},
                {opacity:1,transform:'translateX(0)'}],timing)
 }
 const step=d=>go(target+d,d)
 if(dots) dots.onclick=e=>{
  const button=e.target.closest('button')
  if(button)go(Number(button.dataset.index))
 }
 root.querySelectorAll('[data-step]').forEach(b=>b.onclick=()=>step(Number(b.dataset.step)))
 root.addEventListener('keydown',e=>{
  if(e.key!=='ArrowRight'&&e.key!=='ArrowLeft')return
  e.preventDefault()
  step(e.key==='ArrowRight'?1:-1)
  if(dots?.contains(e.target))dots.children[target].focus({preventScroll:true})
 })
 let start
 root.addEventListener('touchstart',e=>{
  touching=true
  schedule()
  start=e.touches.length===1?e.touches[0]:null
 },{passive:true})
 function releaseTouch(e){
  touching=e.touches.length>0
  schedule()
 }
 root.addEventListener('touchcancel',e=>{start=null;releaseTouch(e)},{passive:true})
 root.addEventListener('touchend',e=>{
  releaseTouch(e)
  if(!start)return
  const end=e.changedTouches[0]
  const dx=start.clientX-end.clientX,dy=start.clientY-end.clientY
  start=null
  if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)*1.4)step(Math.sign(dx))
 },{passive:true})
}
$('#dots').innerHTML=slides.map((id,i)=>`<button aria-label="${story(id)[0]}" data-index="${i}"></button>`).join('')
carousel($('#feature'),slides,(id,i)=>link(id,`<div class="lead">
 <strong class="${[0,1,4].includes(i)?'loa-label':''}">${bilingual(...categories[i===2||i===3?'goc':'loa'])}</strong>
 <h1>${i?field(id):bilingual(image('headline',stories[id][0][0],true),stories[id][1][0])}</h1>
 <p>${field(id,1)}</p>${button(bilingual(...labels.more))}</div>
 <div class="art">${image(i?id:'hero','',i===0)}</div>`,i?'alternate':''),$('#dots'))
// White display lettering follows the geometry of the original Hà Nội artwork.
const posters={
 dao:{
  lettering:'M68 60A38 42 0 1 0 68 117 M87 136V78A33 33 0 0 1 153 78V136M80 115H160 M101 35L116 19H124L139 35 M135 15L150 3 M178 136V47H210A24 24 0 0 1 210 95H178 M344 59C316 30 271 53 285 78C294 94 344 87 344 112C344 140 300 143 280 119 M368 136V78A33 33 0 0 1 434 78V136M361 115H441 M380 18Q401 45 422 18 M401 17L414 3 M519 60A38 42 0 1 0 519 117',
  width:532,script:['người Dao','Dao traditions'],
  caption:['Ánh đèn trong nghi lễ trưởng thành','Lamplight at a coming-of-age ceremony']
 },
 phung:{
  lettering:'M18 46V135M68 46V135M3 85H83 M104 128V78A31 31 0 0 1 166 78V128M96 128H180 M112 16L128 36 M244 135V46L300 91V135M233 38L244 46M300 46V91 M416 90A45 45 0 1 1 326 90A45 45 0 1 1 416 90 M354 33L368 17H375L389 33 M439 85V135',
  width:454,star:true,script:['Phùng Hưng','Phùng Hưng'],
  caption:['Ánh sáng kể chuyện ngôi nhà số 105','The story of No. 105 told in light']
 },
 chua:{
  lettering:'M23 128V51H46C97 51 97 128 46 128H23 M8 89H48 M107 128V78A31 31 0 0 1 169 78V128M99 128H183 M114 16L130 36 M241 46V128H290 M312 135V78A31 31 0 0 1 374 78V135M305 113H381 M390 51H458 M424 51V135',
  width:466,script:['chùa Linh Phước','Linh Phước Pagoda'],
  caption:['Sắc men trên từng mảnh khảm sành','Glazed ceramics, piece by piece']
 }
}
function bannerSlide(id){
 const poster=posters[id]
 const photo=image(id,story(id)[0])
 if(!poster)return link(id,photo+'<span class="autumn-caption">'+bilingual('Khi phố phường khoác lên mình sắc vàng lãng mạn','When Hanoi’s streets turn autumn gold')+'</span>')
 return link(id,`${photo}<div class="poster" aria-hidden="true">
  <svg class="display-type" viewBox="0 0 ${poster.width} 156">
   <path d="${poster.lettering}" fill="none" stroke="white" stroke-width="12"/>
   ${poster.star?'<path fill="white" d="M439 32l4 12h13l-11 8 4 12-10-8-11 8 4-12-10-8h13Z"/><circle cx="371" cy="150" r="6" fill="white"/>':''}
   ${id==='chua'?'<circle cx="343" cy="150" r="6" fill="white"/>':''}
  </svg>
  <svg class="depth-masks" width="0" height="0" aria-hidden="true"><defs>
<clipPath id="${id}-subject-dao" clipPathUnits="objectBoundingBox"><path d="M0 .65L.08 .65 .09 .35 .13 .25 .15 .20 .145 .15 .15 .115 .17 .08 .21 .06 .24 .07 .26 .10 .274 .13 .28 .17 .271 .20 .268 .225 .30 .26 .32 .30 .34 .45 .35 .65 .75 .65 .77 .34 .79 .25 .79 .21 .795 .17 .79 .14 .80 .11 .82 .095 .85 .09 .88 .11 .89 .14 .89 .18 .88 .22 .88 .25 .92 .29 .96 .36 1 .6V1H0Z"/></clipPath>
<clipPath id="${id}-subject-phung" clipPathUnits="objectBoundingBox"><path d="M0 .76L.14 .76 .16 .62 .19 .59 .19 .55 .185 .51 .195 .475 .21 .459 .23 .459 .247 .48 .255 .52 .25 .565 .28 .60 .31 .65 .33 .60 .35 .58 .35 .55 .345 .51 .355 .485 .38 .477 .399 .49 .413 .52 .41 .56 .405 .59 .44 .63 .46 .65 .46 .61 .478 .585 .48 .56 .477 .53 .487 .50 .51 .49 .528 .51 .534 .55 .53 .59 .55 .63 .58 .66 .59 .61 .603 .58 .604 .54 .603 .51 .615 .475 .637 .465 .658 .48 .67 .51 .67 .55 .66 .59 .70 .64 .72 .65 .726 .60 .735 .57 .735 .53 .73 .50 .74 .48 .76 .475 .779 .49 .79 .52 .79 .56 .78 .59 .82 .64 .88 .72 1 .76V1H0Z"/></clipPath>
<clipPath id="${id}-subject-chua" clipPathUnits="objectBoundingBox"><path d="M0 .78L.17 .74 .20 .67 .25 .63 .26 .58 .30 .58 .30 .53 .34 .50 .337 .45 .36 .42 .365 .35 .38 .31 .38 .28 .39 .24 .395 .21 .398 .18 .404 .16 .405 .14 .416 .11 .422 .13 .423 .14 .43 .17 .432 .20 .435 .225 .45 .25 .444 .28 .452 .30 .46 .34 .47 .37 .478 .39 .47 .42 .49 .44 .51 .47 .51 .51 .55 .54 .56 .58 .59 .59 .60 .64 .67 .68 .72 .71 1 .80V1H0Z"/></clipPath>
</defs></svg>
<span class="subject-layer subject-${id}" style="background-image:url(assets/images/articles/${id}.webp);clip-path:url(#${id}-subject-${id})"></span>
  <em>${bilingual(...poster.script)}</em>
  <b>${bilingual(...poster.caption)}</b>
 </div>`,'poster-'+id)
}
carousel($('#banner'),photos,bannerSlide)
buildingHome=false
document.querySelectorAll('img[data-src]').forEach(img=>{
 if(!img.closest('[inert]'))nearby.observe(img)
})
function rank(i){
 document.querySelectorAll('.rank button').forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
 $('.rank ol').innerHTML=(i?['vi','gom','cassette','tet','gong']:['chua','mua','autumn','cho','dao']).map(id=>'<li>'+link(id,field(id))+'</li>').join('')
}
document.querySelectorAll('.rank button').forEach((b,i)=>b.onclick=()=>rank(i))
rank(0)
const dialog=$('dialog'), content=$('#content')
const menu=open=>$('#menu').setAttribute('aria-expanded',open)
$('#menu').onclick=()=>menu($('#menu').getAttribute('aria-expanded')!=='true')
function syncLanguage(){
 document.documentElement.lang=t('vi','en')
 document.title='Việt Ký – '+t('Tạp chí điện tử','Online magazine')
 const toggle=$('.lang')
 toggle.href='?lang='+t('en','vi')
 toggle.ariaLabel=t('English','Tiếng Việt')
 $('.search').ariaLabel=t(...labels.search)
 $('.hero').ariaLabel=t('Tin nổi bật','Featured')
 $('#close').ariaLabel=t('Đóng','Close')
 $('[data-step="-1"]').ariaLabel=t('Ảnh trước','Previous')
 $('[data-step="1"]').ariaLabel=t('Ảnh sau','Next')
 document.querySelectorAll('#banner img').forEach((img,i)=>img.alt=story(photos[i])[0])
 document.querySelectorAll('#dots button').forEach((dot,i)=>dot.ariaLabel=story(slides[i])[0])
}
syncLanguage()
$('.lang').addEventListener('click',event=>{
 if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey||event.button!==0)return
 event.preventDefault()
 locale=1-locale
 const url=new URL(location.href)
 url.searchParams.set('lang',t('vi','en'))
 try{history.replaceState(history.state,'',url)}
 catch(error){if(error.name!=='SecurityError')throw error}
 syncLanguage()
 if(document.body.dataset.page!=="home")renderDocumentRoute(true)
})
window.addEventListener('popstate',()=>{
 const next=Number(new URLSearchParams(location.search).get('lang')==='en')
 if(locale!==next){
  locale=next
  syncLanguage()
  if(location.hash)route()
 }
})
function closeReader(){
 history.replaceState(null,'',location.pathname+location.search)
 dialog.close()
 document.title='Việt Ký – '+t('Tạp chí điện tử','Online magazine')
}
$('#close').onclick=closeReader
dialog.oncancel=e=>{e.preventDefault();closeReader()}
dialog.onclick=e=>{
 if(e.target===dialog){const b=dialog.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)closeReader()}}
const normalize=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('đ','d')
function route(){
 if(renderDocumentRoute())return
 showHomePage()
 const {about,search,more,address,order}=Object.fromEntries(
  Object.entries(labels).map(([key,values])=>[key,values[locale]])
 )
 menu(false)
 const [type,key]=location.hash.slice(1).split('/')
 let title,html
 if(type==='read'&&ids.includes(key)){
 const [name,intro,...body]=story(key)
 title=name
 html=`<article><em>Thu Phương</em><p><b>${intro}</b></p>${image(key)}${body.map(s=>'<p>'+s+'</p>').join('')}<hr><h3>${more}</h3>${row(ids[(ids.indexOf(key)+1)%ids.length])}</article>`
 }else if(type==='section'&&Object.hasOwn(categories,key)){
 title=nameOf(key)
 html=key==='media'?`<div class="gallery">${list(key).map((id,i)=>`<a href="#photo/${i}">${image(id)}${story(id)[0]}</a>`).join('')}</div>`:list(key).map(id=>row(id)).join('')
 }else if(type==='photo'&&key==='weaving'){
 title=t('Ra mắt không gian trưng bày di sản mới tại 105 Phùng Hưng','A new heritage exhibition at 105 Phùng Hưng')
 html=`<div class="viewer">${referenceImage('weaving-full',title,true)}${link('phung',button(more))}</div>`
 }else if(type==='photo'&&/^\d$/.test(key)&&list('media')[key]){
 const items=list('media'),i=+key,id=items[i]
 title=story(id)[0]
 html=`<div class="viewer">${image(id)}<div><a href="#photo/${(i+items.length-1)%items.length}" aria-label="${t('Ảnh trước','Previous')}">←</a>${i+1} / ${items.length}<a href="#photo/${(i+1)%items.length}" aria-label="${t('Ảnh sau','Next')}">→</a></div>${link(id,button(more))}</div>`
 }else if(type==='topic'&&Object.hasOwn(related,key)){
 title=tags[key][locale]
 html='<h3>'+t('Bài đọc liên quan','Related stories')+'</h3>'+related[key].map(id=>row(id)).join('')
 }else if(type==='about'){
 title=about
 html=`${logo}<p>${t('Việt Ký kể chuyện văn hóa Việt qua những phiên chợ, làng nghề, nghi lễ và ký ức gia đình. Từ một mảnh gốm trên mái chùa đến tiếng khèn gọi bạn, mỗi bài viết mời bạn nhìn gần hơn vào đời sống của một vùng đất.','Việt Ký explores Vietnamese culture through markets, workshops, ceremonies and family memories. Each story takes a closer look at the people and places behind a tradition.')}</p><p>${address}</p><a href="mailto:${email}">${email}</a> · <a href="tel:0374439694">0374439694</a>`
 }else if(type==='order'){
 title=order
 html=`${issuePhoto}<p>${t('Đặt số 15 tháng 1/2027 qua email của tòa soạn. Vui lòng ghi số lượng và địa chỉ nhận trong thư để tòa soạn xác nhận giá và phí giao hàng.','To order the January 2027 issue, include your quantity and delivery address in the email. Contact the editors for pricing and shipping.')}</p><a class="pill" href="mailto:${email}?subject=${encodeURIComponent(order+' Việt Ký · 15 · 1/2027')}">${t('Soạn email','Compose email')}</a><p>${email} · <a href="tel:0374439694">0374439694</a></p>`
 }else if(type==='search'){
 title=search
 html=`<input type="search" aria-label="${search}" placeholder="${t('Tên bài viết, địa danh…','Story title, place…')}"><div id="results" aria-live="polite"></div>`
 }else{closeReader();return}
 document.title=title+' – Việt Ký'
 content.innerHTML=`<h2 id="caption" tabindex="-1">${title}</h2>${html}`
 if(!dialog.open)dialog.showModal()
 dialog.scrollTop=0
 $('#caption').focus({preventScroll:true})
 if(type==='search'){
 const field=$('input')
 field.oninput=()=>{
 const results=ids.filter(id=>normalize(story(id).join(' ')).includes(normalize(field.value.trim())))
 $('#results').innerHTML=results.map(id=>row(id)).join('')||t('Chưa tìm thấy bài phù hợp. Thử một từ khóa khác nhé.','No stories found. Try another keyword.')
 }
 field.oninput();field.focus()
 }
}
window.onhashchange=route
if(location.hash)route()
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)})
