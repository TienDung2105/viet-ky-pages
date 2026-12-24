/* Page layouts follow the four PDF references supplied by the owner. */
stories.music=[[referenceContent.title,referenceContent.intro],['From traditional sounds to the creative language of young people',referenceContent.intro]]
stories.festival=[[referenceContent.festivalTitle,referenceContent.festivalIntro],['Hanoi Autumn Festival 2026: discover the city through nine experiences',referenceContent.festivalIntro]]
stories.scholar=[['Người trẻ xếp hàng nhận học bạ, nhập vai Giám sinh Quốc Tử Giám','Trải nghiệm văn hóa tại Văn Miếu – Quốc Tử Giám.'],['Young visitors step into the life of a Quốc Tử Giám scholar','A cultural experience at Văn Miếu – Quốc Tử Giám.']]
let documentRouteKey='', documentQuery='', mediaFilter='all'
const draftNotes=new Map()
function referenceImage(id,alt='',eager=false){
 return `<img src="assets/images/reference/${id}.webp" alt="${alt}" decoding="async" ${eager?'fetchpriority="high"':'loading="lazy"'}>`
}
function pageStory(id){
 if(id==='music')return [referenceContent.title,referenceContent.intro]
 if(id==='festival')return [referenceContent.festivalTitle,referenceContent.festivalIntro]
 if(id==='scholar')return ['Người trẻ xếp hàng nhận học bạ, nhập vai Giám sinh Quốc Tử Giám','Một trải nghiệm văn hóa tại Văn Miếu – Quốc Tử Giám.']
 return story(id)
}
function pagePhoto(id,alt='',eager=false){
 return ['festival','music','scholar'].includes(id)?referenceImage(({festival:'festival',music:'music-stage',scholar:'scholar-banner'})[id],alt,eager):image(id,alt,eager)
}
function editorialCard(id,kind='standard'){
 const [title,intro]=pageStory(id)
 return `<a href="#read/${id}" class="editorial-card ${kind}"><div class="editorial-photo">${pagePhoto(id,'')}</div><div class="editorial-copy"><h3>${title}</h3>${kind==='list'||kind==='lead'?`<p>${intro}</p>`:''}<em>${id==='music'?'Hà Phương':'Thu Phương'}</em></div></a>`
}
function issuePanel(){return document.querySelector('.issue').outerHTML}
function pageTopics(key){
 const items=t(['Festival Thu Hà Nội 2026','Hà Nội hôm nay','Sự kiện miễn phí ở Hà Nội','Lễ hội Văn hóa Thế giới 2026'],['Hanoi Autumn Festival 2026','Hanoi today','Free cultural events','World Culture Festival 2026'])
 return `<div class="topic-strip" aria-label="${t('Chủ đề chuyên mục','Category topics')}">${items.map((name,i)=>`<button type="button" data-topic="${i}" aria-pressed="false">${name}</button>`).join('')}</div>`
}
function popularPanel(){return `<aside class="popular-panel"><h2>${t('Bài đọc nhiều','Most read')}</h2>${['cassette','vi','tet','gom'].map((id,i)=>`<a href="#read/${id}"><img class="rank-star" src="assets/images/decor/rank-${i+1}.png" alt="${i+1}"><div>${pagePhoto(id)}</div><h3>${story(id)[0]}</h3></a>`).join('')}</aside>`}
function categoryPage(key){
 if(['loa','goc','giao'].includes(key))return loaPage(key)
 const title=nameOf(key)
 const badges={loa:'loa',goc:'goc',giao:'giao',tan:'tan'}
 const storyIds=[...new Set(['festival',...list(key)])]
 return `<div class="category-heading"><div class="wrap"><div class="category-badge badge-${key}">${referenceImage('badge-'+badges[key],'',true)}<h1>${title}</h1></div></div></div>
 ${pageTopics(key)}
 <div class="editorial-wrap category-body"><div class="category-lead"><a href="#read/festival" class="editorial-card lead"><div class="editorial-photo">${image('autumn',referenceContent.festivalTitle,true)}</div><h2>${referenceContent.festivalTitle}</h2><p>${referenceContent.festivalIntro}</p><em>Thu Phương</em></a><div class="category-side">${['festival','music'].map(id=>editorialCard(id)).join('')}</div></div>
 <div class="category-lower"><section class="category-list" aria-label="${t('Danh sách bài','Stories')}">${storyIds.slice(0,4).map(id=>editorialCard(id,'list')).join('')}</section>${popularPanel()}</div>
 <p id="topic-status" class="topic-status" role="status"></p></div>
 <section class="scholar-feature"><a href="#read/scholar">${referenceImage('scholar-banner','Người trẻ xếp hàng nhận học bạ, nhập vai Giám sinh Quốc Tử Giám')}</a></section>
 <div class="editorial-wrap card-grid category-bottom">${['festival','music',...list(key).slice(0,1)].map(id=>editorialCard(id)).join('')}</div>${issuePanel()}`
}
function loaPage(key='loa'){
 const topics=t(['Festival Thu Hà Nội 2026','Festival Thu Hà Nội 2026','Hà Nội hôm nay','Sự kiện miễn phí ở Hà Nội','Lễ hội Văn hóa Thế giới 2026','Lễ hội Văn hóa Thế giới 2026'],['Hanoi Autumn Festival 2026','Hanoi Autumn Festival 2026','Hanoi today','Free events in Hanoi','World Culture Festival 2026','World Culture Festival 2026'])
 if(key==='giao')topics[1]=t('Hà Nội hôm nay','Hanoi today')
 const shortIntro=t('Hà Nội những ngày cuối tháng 9 mang một diện mạo dịu dàng hơn khi tiết trời chuyển mát, hàng cây thay lá và những thức quà đặc trưng lần lượt xuất hiện trên phố.','Hanoi takes on a gentler appearance in late September as the air cools, leaves change and seasonal food returns to the streets.')
 const repeated=()=>editorialCard('festival')
 const listCard=()=>`<a href="#read/festival" class="editorial-card list"><div class="editorial-photo">${referenceImage('festival')}</div><div class="editorial-copy"><h3>${pageStory('festival')[0]}</h3><p>${shortIntro}</p><em>Thu Phương</em></div></a>`
 return `<div class="loa-page ${key}-page"><div class="category-heading"><div class="category-badge badge-${key}">${referenceImage('badge-'+key,'',true)}<h1>${nameOf(key)}</h1></div></div>
 <div class="loa-topic-area"><div class="topic-strip" aria-label="${t('Chủ đề ','Topics in ')+nameOf(key)}">${topics.map((topic,i)=>`<button data-loa-topic="${i}" aria-pressed="false">${topic}</button>`).join('')}</div><div class="loa-topic-control"><button data-topic-scroll="-1" aria-label="${t('Cuộn trái','Scroll left')}">◂</button><input type="range" min="0" max="100" value="0" aria-label="${t('Cuộn chủ đề','Scroll topics')}"><button data-topic-scroll="1" aria-label="${t('Cuộn phải','Scroll right')}">▸</button></div></div>
 <div class="editorial-wrap category-body"><div class="category-lead"><a href="#read/festival" class="editorial-card lead"><div class="editorial-photo">${image('autumn',referenceContent.festivalTitle,true)}</div><h2>${referenceContent.festivalTitle}</h2><p>${referenceContent.festivalIntro}</p><em>Thu Phương</em></a><div class="category-side">${repeated()}${repeated()}</div></div>
 <div class="category-lower"><section class="category-list" aria-label="${t('Danh sách bài','Stories')}">${Array.from({length:4},listCard).join('')}</section><aside class="popular-panel"><h2>${t('Bài đọc nhiều','Most read')}</h2>${['cassette','vi','tet','vi'].map((id,i)=>`<a href="#read/${id}"><img class="rank-star" src="assets/images/decor/rank-${i+1}.png" alt="${i+1}"><div>${pagePhoto(id)}</div><h3>${story(id)[0]}</h3></a>`).join('')}</aside></div></div>
 <section class="scholar-feature"><a href="#read/scholar">${referenceImage('scholar-banner','Người trẻ xếp hàng nhận học bạ, nhập vai Giám sinh Quốc Tử Giám')}</a></section>
 <div class="editorial-wrap card-grid category-bottom">${repeated()}${repeated()}${repeated()}</div>${issuePanel()}</div>`
}
function multimediaPage(){
 return `<div class="editorial-wrap multimedia-page"><h1 class="multimedia-heading">${referenceImage('multimedia-title','Multimedia',true)}</h1>
 <div class="media-tabs" role="group" aria-label="${t('Loại nội dung','Content types')}">${[['all','Tất cả','All'],['video','Video','Video'],['infographic','Infographic','Infographic'],['photos','Ảnh','Photos'],['emagazine','Emagazine','Emagazine']].map(([id,vi,en])=>`<button data-media-filter="${id}" aria-pressed="${mediaFilter===id}">${t(vi,en)}</button>`).join('')}</div>
 <section data-media-section="video"><h2 class="media-section-title">Video <a href="#read/music">${t('Đọc bài viết','Read the story')}</a></h2><div class="media-stage">${referenceImage('meeting','Ra mắt không gian trưng bày di sản mới tại 105 Phùng Hưng',true)}<h3>Ra mắt không gian trưng bày di sản mới tại 105 Phùng Hưng</h3><em>Thu Phương</em><a class="pill" href="#read/music">${t('Đọc bài viết','Read the story')}</a><p class="asset-note">${t('Video đang được cập nhật. Bạn có thể đọc bài viết.','The video is being updated. You can read the story.')}</p></div></section>
 <section data-media-section="infographic"><h2 class="media-section-title">Infographic <a href="#read/gom">${t('Xem bài viết','View story')}</a></h2><div class="infographic-rail">${['vi','gom','chua','dao'].map(id=>`<a href="#read/${id}">${pagePhoto(id)}<div><h3>${story(id)[0]}</h3><em>Thu Phương</em></div></a>`).join('')}</div></section>
 <section data-media-section="photos"><h2 class="media-section-title">${t('Ảnh','Photos')} <a href="#photo/0">${t('Xem bộ ảnh','Open gallery')}</a></h2><div class="photo-feature"><a href="#photo/0" class="framed-photo">${image('phung')}</a><div><h3>${story('phung')[0]}</h3><em>Thu Phương</em><div class="photo-thumbnails">${['vi','dao','chua'].map((id,i)=>`<a href="#photo/${list('media').indexOf(id)}">${image(id)}</a>`).join('')}</div></div></div></section>
 <section data-media-section="emagazine"><h2 class="media-section-title">Emagazine</h2><div class="emagazine-feature">${editorialCard('music','lead')}</div><div class="card-grid emagazine-grid">${['vi','dao','chua'].map(id=>editorialCard(id)).join('')}</div></section></div>${issuePanel()}`
}
function articlePage(id){
 const music=id==='music',title=pageStory(id)[0],intro=pageStory(id)[1],byline=music?'Hà Phương':'Thu Phương'
 const hero=music?referenceImage('music-hero',title,true):pagePhoto(id,title,true)
 let body
 if(music){
 body=referenceContent.body.map(block=>`${block.heading?`<h2>${block.heading}</h2>`:''}${block.paragraphs.map(p=>`<p>${p}</p>`).join('')}${block.image?`<figure>${referenceImage(block.image)}<figcaption>${block.caption}</figcaption></figure>`:''}`).join('')
 }else if(id==='festival'){
 body=`<figure>${referenceImage('festival')}<figcaption>${title}</figcaption></figure><p>${referenceContent.festivalIntro}</p>`
 }else if(id==='scholar'){
 body=`<p>${t('Nhận học bạ, nhập vai Giám sinh Quốc Tử Giám qua một trải nghiệm văn hóa.','Step into the life of a Quốc Tử Giám scholar through a cultural experience.')}</p><figure>${referenceImage('scholar-banner','Nhập vai Giám sinh Quốc Tử Giám')}</figure>`
 }else body=story(id).slice(2).map(p=>`<p>${p}</p>`).join('')+`<figure>${pagePhoto(id)}<figcaption>${title}</figcaption></figure>`
 const note=draftNotes.get(id)||{name:'',message:''}
 return `<article class="article-page"><div class="article-cover">${hero}</div><div class="reading-wrap">
 <div class="article-toolbar"><div class="breadcrumb"><a href="#">${t('Trang chủ','Home')}</a> <span aria-hidden="true">›</span> <a href="#section/giao">${t('Giao thời','Transitions')}</a></div><div class="share-tools"><span>${t('Chia sẻ','Share')}</span><button data-copy-link aria-label="${t('Sao chép liên kết','Copy link')}">↗</button><a href="mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(location.href)}" aria-label="Email">@</a></div></div>
 <h1 class="article-title">${title}</h1>
 <div class="audio-strip"><button type="button" disabled aria-label="${t('Chưa có bản thu','Recording unavailable')}"><svg width="20" height="22" aria-hidden="true" viewBox="0 0 20 22"><path d="M2 1v20l17-10Z" fill="currentColor"/></svg></button><div><b>${t('Nghe bài viết','Listen to the story')}</b><span>${t('Bản thu đang được cập nhật','Recording coming soon')}</span></div><span class="audio-line" aria-hidden="true"></span><span>0:00</span></div>
 <p class="article-intro">${intro}</p><div class="article-body">${body}</div><p class="article-byline">${byline}</p>
 <section class="more-reading"><h2>${t('Có thể bạn cũng quan tâm','You may also like')}</h2>${['vi','dao','gom'].map(id=>editorialCard(id,'list')).join('')}</section>
 <div class="article-tags">${['Sáng tạo','Di sản','Văn hóa'].map(label=>`<a href="#section/giao">${label}</a>`).join('')}</div>
 <section class="reader-notes"><h2>${t('Diễn đàn','Discussion')}</h2><form data-note-form="${id}"><label>${t('Tên của bạn','Your name')}<input name="name" required maxlength="80" autocomplete="name"></label><label>${t('Chia sẻ ý kiến','Your thoughts')}<textarea name="message" rows="3" required maxlength="2000"></textarea></label><button class="pill" type="submit">${t('Lưu ý kiến','Save note')}</button><p class="note-help">${t('Ý kiến được lưu riêng trên trình duyệt này. Chưa gửi tới tòa soạn.','Notes are saved in this browser only and are not sent to the editors.')}</p><p data-note-status role="status"></p></form><div class="saved-note"></div></section>
 </div><section class="editorial-wrap related-articles"><h2>${t('Bài viết liên quan','Related stories')}</h2><div class="card-grid">${['festival','cho','phung','chua','tet','gong'].filter(item=>item!==id).map(id=>editorialCard(id)).join('')}</div></section></article>`
}
function showHomePage(){
 const mount=document.querySelector('#document-page')
 if(!mount)return
 const wasDocument=!mount.hidden
 mount.hidden=true
 document.querySelector('#home-page').hidden=false
 document.querySelector('.skip-link').href='#home-page'
 document.body.dataset.page='home'
 document.dispatchEvent(new Event('pagechange'))
 document.querySelectorAll('#nav a').forEach(a=>a.removeAttribute('aria-current'))
 if(wasDocument){documentRouteKey='';scrollTo(0,0)}
}
function renderDocumentRoute(preserveScroll=false){
 const [type,key]=location.hash.slice(1).split('/')
 const category=type==='section'&&['loa','goc','giao','tan','media','da'].includes(key)
 const article=type==='read'&&(Object.hasOwn(stories,key)||['music','festival','scholar'].includes(key))
 if(!category&&!article)return false
 const mount=document.querySelector('#document-page')
 if(!mount)return false
 const scroll=window.scrollY,routeKey=location.hash
 const title=category?nameOf(key==='da'?'tan':key):pageStory(key)[0]
 menu(false)
 if(dialog.open)dialog.close()
 document.querySelector('#home-page').hidden=true
 mount.hidden=false
 document.body.dataset.page=category?'category':'article'
 document.querySelector('.skip-link').href='#document-page'
 mount.innerHTML=category?(key==='media'?multimediaPage():categoryPage(key==='da'?'tan':key)):articlePage(key)
 document.title=title+' – Việt Ký'
 document.querySelectorAll('#nav a').forEach(a=>{if(a.hash===location.hash)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')})
 if(preserveScroll)scrollTo(0,scroll)
 else if(documentRouteKey!==routeKey){scrollTo(0,0);mount.focus({preventScroll:true})}
 documentRouteKey=routeKey
 document.dispatchEvent(new Event('pagechange'))
 bindDocumentControls(mount)
 return true
}
function bindDocumentControls(mount){
 const strip=mount.querySelector('.loa-topic-area .topic-strip')
 if(strip){
  const range=mount.querySelector('.loa-topic-control input')
  const sync=()=>{const max=strip.scrollWidth-strip.clientWidth;range.value=max>0?String(strip.scrollLeft/max*100):'0'}
  strip.addEventListener('scroll',sync,{passive:true})
  range.oninput=()=>strip.scrollLeft=(strip.scrollWidth-strip.clientWidth)*Number(range.value)/100
  mount.querySelectorAll('[data-topic-scroll]').forEach(b=>b.onclick=()=>strip.scrollBy({left:Number(b.dataset.topicScroll)*250,behavior:reducedMotion.matches?'instant':'smooth'}))
  mount.querySelectorAll('[data-loa-topic]').forEach(b=>b.onclick=()=>{mount.querySelectorAll('[data-loa-topic]').forEach(item=>item.setAttribute('aria-pressed',item===b));b.scrollIntoView({block:'nearest',inline:'center',behavior:reducedMotion.matches?'instant':'smooth'})})
  requestAnimationFrame(()=>{strip.scrollLeft=170;sync()})
 }
 mount.querySelectorAll('[data-topic]').forEach(button=>button.onclick=()=>{
  mount.querySelectorAll('[data-topic]').forEach(b=>b.setAttribute('aria-pressed',b===button))
  const i=Number(button.dataset.topic)
  const rows=[...mount.querySelectorAll('.category-list .editorial-card')]
  rows.forEach((r,index)=>r.hidden=index!==i%rows.length)
  mount.querySelector('#topic-status').textContent=t('Đang xem chủ đề ','Showing topic ')+button.textContent
 })
 const applyMedia=()=>{
  mount.querySelectorAll('[data-media-section]').forEach(section=>section.hidden=mediaFilter!=='all'&&section.dataset.mediaSection!==mediaFilter)
  mount.querySelectorAll('[data-media-filter]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.mediaFilter===mediaFilter))
 }
 mount.querySelectorAll('[data-media-filter]').forEach(button=>button.onclick=()=>{mediaFilter=button.dataset.mediaFilter;applyMedia()})
 applyMedia()
 const copy=mount.querySelector('[data-copy-link]')
 if(copy)copy.onclick=async()=>{
  try{await navigator.clipboard.writeText(location.href);copy.textContent='✓';copy.ariaLabel=t('Đã sao chép liên kết','Link copied')}
  catch{copy.outerHTML=`<input class="copy-link-fallback" aria-label="${t('Liên kết bài viết','Story link')}" readonly>`;mount.querySelector('.copy-link-fallback').value=location.href;mount.querySelector('.copy-link-fallback').select()}
 }
 const form=mount.querySelector('[data-note-form]')
 if(form){
  const id=form.dataset.noteForm
  let saved=draftNotes.get(id)
  try{saved=saved||JSON.parse(localStorage.getItem('vietky-note-'+id)||'null')}catch{}
  if(saved){form.elements.name.value=saved.name;form.elements.message.value=saved.message}
  form.onsubmit=e=>{
   e.preventDefault()
   const note={name:form.elements.name.value.trim(),message:form.elements.message.value.trim()}
   if(!note.name||!note.message)return
   draftNotes.set(id,note)
   try{localStorage.setItem('vietky-note-'+id,JSON.stringify(note))}catch{}
   form.querySelector('[data-note-status]').textContent=t('Đã lưu ý kiến trên thiết bị này.','Your note is saved on this device.')
   const preview=mount.querySelector('.saved-note');preview.replaceChildren()
   const by=document.createElement('b'),p=document.createElement('p');by.textContent=note.name;p.textContent=note.message;preview.append(by,p)
  }
 }
}
