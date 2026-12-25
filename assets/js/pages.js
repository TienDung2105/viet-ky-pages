/* Page layouts follow the four PDF references supplied by the owner. */
stories.music=[[referenceContent.title,referenceContent.intro],['From traditional sounds to the creative language of young people',referenceContent.intro]]
stories.festival=[[referenceContent.festivalTitle,referenceContent.festivalIntro],['Hanoi Autumn Festival 2026: discover the city through nine experiences',referenceContent.festivalIntro]]
stories.scholar=[['Người trẻ xếp hàng nhận học bạ, nhập vai Giám sinh Quốc Tử Giám','Trải nghiệm văn hóa tại Văn Miếu – Quốc Tử Giám.'],['Young visitors step into the life of a Quốc Tử Giám scholar','A cultural experience at Văn Miếu – Quốc Tử Giám.']]
let documentRouteKey='', documentQuery='', mediaFilter='all'
const draftNotes=new Map()
// Bounded DOM cache preserves decoded images and bound controls on revisits.
const documentViews=new Map()
const maxDocumentViews=8
const referenceImageSizes={"badge-giao":[820,460],"badge-goc":[900,476],"badge-loa":[810,424],"badge-tan":[740,490],"chua-giao":[585,387],"clock":[1091,1091],"drum":[1640,1640],"festival":[501,313],"issue-january":[1058,550],"january-heading":[690,200],"meeting":[1011,510],"multimedia-title":[776,218],"music-hero":[2631,1713],"music-show":[851,316],"music-stage":[900,587],"paper":[1024,1000],"scholar-banner-1280":[1280,756],"scholar-banner-2048":[2048,1210],"scholar-banner-3072":[3072,1815],"scholar-banner":[1639,968],"speaker":[600,451],"textile":[512,512],"weaving-full":[615,410],"weaving":[616,410]}
function referenceImage(id,alt='',eager=false){
 if(id==='scholar-banner')return `<img srcset="assets/images/reference/scholar-banner-1280.webp 1280w, assets/images/reference/scholar-banner-2048.webp 2048w, assets/images/reference/scholar-banner-3072.webp 3072w" sizes="100vw" src="assets/images/reference/scholar-banner-2048.webp" width="3072" height="1815" alt="${alt}" decoding="async" ${eager?'fetchpriority="high"':'loading="lazy"'}>`
 const [width,height]=referenceImageSizes[id]||[0,0]
 return `<img ${width?`width="${width}" height="${height}"`:""} src="assets/images/reference/${id}.webp" alt="${alt}" decoding="async" ${eager?'fetchpriority="high"':'loading="lazy"'}>`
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
 if(['loa','goc','giao','tan'].includes(key))return loaPage(key)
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
 const mediaTitle=t('Ra mắt không gian trưng bày di sản mới tại 105 Phùng Hưng','A new heritage exhibition space opens at 105 Phùng Hưng')
 const mediaIntro=t('Tối 17/12/2026, UBND phường Hoàn Kiếm (Hà Nội) tổ chức khai mạc Không gian trưng bày Di tích cách mạng Trụ sở Tòa soạn Báo Tin tức tại số 105 Phùng Hưng, nhân kỷ niệm 80 năm Ngày Toàn quốc kháng chiến (19/12/1946 - 19/12/2026). Không gian trưng bày giới thiệu những dấu ấn lịch sử của báo chí cách mạng Việt Nam thông qua hệ thống tư liệu, hình ảnh, hiện vật kết hợp công nghệ trình chiếu và các hoạt động trải nghiệm dành cho công chúng.','On 17 December 2026, Hoàn Kiếm ward opened a heritage exhibition at 105 Phùng Hưng to mark the 80th anniversary of National Resistance Day. Documents, photographs, objects, projections and public activities explore the history of Vietnamese journalism.')
 const arrow=direction=>`<svg viewBox="0 0 24 32" aria-hidden="true"><path d="${direction<0?'M19 3 5 16l14 13':'M5 3l14 13L5 29'}" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>`
 const sectionHead=(type,label)=>`<h2 class="media-section-title">${label}<button data-show-media="${type}">${t('Xem tất cả','View all')}</button></h2>`
 const miniCard=()=>`<a href="#read/phung" class="media-small-card"><div>${referenceImage('weaving-full')}</div><h3>${mediaTitle}</h3><em>Thu Phương</em></a>`
 return `<div class="multimedia-page media-reference"><h1 class="multimedia-heading">${referenceImage('multimedia-title','Multimedia',true)}</h1><div class="editorial-wrap"><div class="media-tabs" role="group" aria-label="${t('Loại nội dung','Content types')}">${[['all','Tất cả','All'],['video','Video','Video'],['infographic','Infographic','Infographic'],['photos','Ảnh','Photos'],['emagazine','Emagazine','Emagazine']].map(([id,vi,en])=>`<button data-media-filter="${id}" aria-pressed="${mediaFilter===id}">${t(vi,en)}</button>`).join('')}</div></div>
 <section data-media-section="video" class="video-reference"><div class="editorial-wrap">${sectionHead('video','Video')}</div><div class="video-deck" data-video-index="0" tabindex="0" aria-label="${t('Bài viết video nổi bật','Featured video stories')}"><button class="video-peek previous" data-video-step="-1" aria-label="${t('Bài trước','Previous story')}">${referenceImage('meeting')}</button><a href="#read/phung" class="video-main">${referenceImage('meeting',mediaTitle,true)}</a><button class="video-peek next" data-video-step="1" aria-label="${t('Bài sau','Next story')}">${referenceImage('meeting')}</button><button class="media-arrow previous" data-video-step="-1" aria-label="${t('Bài trước','Previous story')}">${arrow(-1)}</button><button class="media-arrow next" data-video-step="1" aria-label="${t('Bài sau','Next story')}">${arrow(1)}</button></div><div class="video-caption"><a href="#read/phung"><h3>${mediaTitle}</h3></a><em>Thu Phương</em><a class="pill" href="#read/phung">${t('Đọc bài viết','Read the story')}</a></div></section>
 <section data-media-section="infographic" class="editorial-wrap infographic-reference">${sectionHead('infographic','Infographic')}<div class="media-rail-shell"><div class="infographic-rail">${Array.from({length:6},()=>`<a href="#read/phung">${referenceImage('weaving-full')}<div><h3>${mediaTitle}</h3><em>Thu Phương</em></div></a>`).join('')}</div><button class="media-arrow next" data-scroll-rail="infographic" aria-label="${t('Xem tiếp infographic','More infographics')}">${arrow(1)}</button></div></section>
 <section data-media-section="photos" class="editorial-wrap photos-reference">${sectionHead('photos',t('Ảnh','Photos'))}<div class="photo-feature"><a href="#photo/weaving" class="framed-photo">${referenceImage('weaving-full',mediaTitle)}</a><div class="photo-feature-copy"><h3>${mediaTitle}</h3><em>Thu Phương</em><div class="media-rail-shell"><div class="photo-thumbnails">${Array.from({length:5},()=>`<a href="#photo/weaving">${referenceImage('weaving-full')}</a>`).join('')}</div><button class="media-arrow next" data-scroll-rail="photos" aria-label="${t('Xem tiếp ảnh','More photos')}">${arrow(1)}</button></div></div></div></section>
 <section data-media-section="emagazine" class="editorial-wrap emagazine-reference">${sectionHead('emagazine','Emagazine')}<a href="#read/phung" class="media-emagazine-main"><div>${referenceImage('weaving-full',mediaTitle)}</div><div class="media-emagazine-copy"><h3>${mediaTitle}</h3><p>${mediaIntro}</p><em>Thu Phương</em></div></a><div class="media-emagazine-grid">${Array.from({length:3},miniCard).join('')}</div></section></div>${issuePanel()}`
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
 const scroll=window.scrollY,routeKey=location.hash,cacheKey=locale+'|'+routeKey
 const title=category?nameOf(key==='da'?'tan':key):pageStory(key)[0]
 menu(false)
 if(dialog.open)dialog.close()
 const imageViewer=document.querySelector('#magazine-image-viewer')
 if(imageViewer?.open)imageViewer.close()
 document.querySelector('#home-page').hidden=true
 mount.hidden=false
 document.body.dataset.page=category?'category':'article'
 document.querySelector('.skip-link').href='#document-page'
 let view=documentViews.get(cacheKey),fresh=false
 if(!view){
  view=document.createElement('div');view.className='document-view'
  view.innerHTML=category?(key==='media'?multimediaPage():categoryPage(key==='da'?'tan':key)):articlePage(key)
  view.routeCleanup=[]
  documentViews.set(cacheKey,view);fresh=true
 }else{
  documentViews.delete(cacheKey);documentViews.set(cacheKey,view)
 }
 // Attach and initialize in the same task so no intermediate layout is painted.
 if(mount.firstElementChild!==view)mount.replaceChildren(view)
 if(fresh)bindDocumentControls(view)
 else{view.refreshTopics?.();view.applyMedia?.()}
 while(documentViews.size>maxDocumentViews){
  const oldest=documentViews.keys().next().value,discarded=documentViews.get(oldest)
  discarded.routeCleanup.forEach(cleanup=>cleanup());documentViews.delete(oldest)
 }
 document.title=title+' – Việt Ký'
 document.querySelectorAll('#nav a').forEach(a=>{if(a.hash===location.hash)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')})
 if(preserveScroll)scrollTo({top:scroll,left:0,behavior:'instant'})
 else if(documentRouteKey!==routeKey){scrollTo({top:0,left:0,behavior:'instant'});mount.focus({preventScroll:true})}
 documentRouteKey=routeKey
 document.dispatchEvent(new Event('pagechange'))
 return true
}
function bindDocumentControls(mount){
 const strip=mount.querySelector('.loa-topic-area .topic-strip')
 if(strip){
  const range=mount.querySelector('.loa-topic-control input')
  const controls=range.parentElement
  const sync=()=>{const max=strip.scrollWidth-strip.clientWidth;range.value=max>0?String(strip.scrollLeft/max*100):'0';controls.hidden=innerWidth>=1024&&max<=2}
  strip.addEventListener('scroll',sync,{passive:true})
  range.oninput=()=>strip.scrollLeft=(strip.scrollWidth-strip.clientWidth)*Number(range.value)/100
  mount.querySelectorAll('[data-topic-scroll]').forEach(b=>b.onclick=()=>strip.scrollBy({left:Number(b.dataset.topicScroll)*250,behavior:reducedMotion.matches?'instant':'smooth'}))
  mount.querySelectorAll('[data-loa-topic]').forEach(b=>b.onclick=()=>{mount.querySelectorAll('[data-loa-topic]').forEach(item=>item.setAttribute('aria-pressed',item===b));b.scrollIntoView({block:'nearest',inline:'center',behavior:reducedMotion.matches?'instant':'smooth'})})
  const layoutTopics=()=>{
   if(mount.topicViewport===innerWidth)return
   mount.topicViewport=innerWidth
   const badge=mount.querySelector('.category-badge'),rect=badge.getBoundingClientRect()
   const isGoc=badge.classList.contains('badge-goc'),isGiao=badge.classList.contains('badge-giao'),isTan=badge.classList.contains('badge-tan')
   const desired=rect.left+rect.width*(isGoc ? .60 : isGiao ? .342 : isTan ? .40 : .309)+(isGoc?18:isGiao?8:0)
   const inset=Math.ceil(desired+16)+'px'
   if(strip.parentElement.style.getPropertyValue('--topic-inset')!==inset)strip.parentElement.style.setProperty('--topic-inset',inset)
   if(innerWidth>=1024)strip.scrollLeft=0
   else{
    const target=mount.querySelector(`[data-loa-topic="${isGoc?2:1}"]`)
    strip.scrollLeft=Math.max(0,target.getBoundingClientRect().left+strip.scrollLeft-desired)
   }
   sync()
  }
  mount.refreshTopics=layoutTopics
  layoutTopics()
  const topicResize=new ResizeObserver(()=>{if(strip.isConnected&&mount.parentElement&&!mount.parentElement.hidden)layoutTopics()})
  topicResize.observe(mount.querySelector('.category-heading'))
  mount.routeCleanup.push(()=>topicResize.disconnect())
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
 mount.applyMedia=applyMedia
 applyMedia()
 mount.querySelectorAll('[data-show-media]').forEach(button=>button.onclick=()=>{
  const tab=mount.querySelector(`[data-media-filter="${button.dataset.showMedia}"]`)
  tab?.click()
 })
 bindMagazineMedia(mount)
 mount.querySelectorAll('[data-scroll-rail]').forEach(button=>button.onclick=()=>{
  const rail=button.parentElement.querySelector(button.dataset.scrollRail==='photos'?'.photo-thumbnails':'.infographic-rail')
  const end=rail.scrollLeft+rail.clientWidth>=rail.scrollWidth-2
  rail.scrollTo({left:end?0:rail.scrollLeft+rail.clientWidth*.7,behavior:reducedMotion.matches?'instant':'smooth'})
 })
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

/* Pointer-driven magazine galleries. All records use existing local imagery. */
function bindMagazineMedia(mount){
 const records=[
  {id:'phung',src:'assets/images/reference/meeting.webp'},
  {id:'music',src:'assets/images/reference/music-stage.webp'},
  {id:'festival',src:'assets/images/reference/festival.webp'}
 ].map(item=>({...item,title:pageStory(item.id)[0],intro:pageStory(item.id)[1]}))
 const wrap=(n,length)=>(n%length+length)%length
 const deck=mount.querySelector('.video-deck')
 if(deck){
  deck.querySelectorAll('.video-main,.video-peek').forEach(node=>node.remove())
  const track=document.createElement('div');track.className='magazine-video-track';deck.prepend(track)
  const panels=Array.from({length:5},()=>{const a=document.createElement('a');a.className='magazine-video-panel';a.innerHTML='<img draggable="false" decoding="async">';track.append(a);return a})
  const caption=mount.querySelector('.video-caption')
  let active=0,offset=0,gesture=null,animation=0,suppress=false,frame=0,pending=0
  const distance=()=>deck.clientWidth*(innerWidth>=1024?.55:.60)
  const paint=value=>{
   offset=value
   panels.forEach((panel,i)=>{
    const relative=i-2+value/distance(),depth=Math.min(1,Math.abs(relative))
    panel.style.transform=`translate3d(${(i-2)*distance()+value}px,0,0) perspective(900px) rotateY(${-Math.sign(relative)*(innerWidth>=1024?28:48)*depth}deg) scale(${1-(innerWidth>=1024?.04:.22)*depth})`
    panel.style.zIndex=String(10-Math.round(Math.abs(relative)*2))
   })
  }
  const refresh=()=>{
   deck.dataset.videoIndex=String(active)
   panels.forEach((panel,i)=>{
    const item=records[wrap(active+i-2,records.length)],img=panel.firstElementChild
    panel.href='#read/'+item.id;img.src=item.src;img.alt=item.title
    panel.tabIndex=i===2?0:-1;panel.setAttribute('aria-hidden',String(i!==2))
   })
   const item=records[active]
   caption.querySelector('h3').textContent=item.title
   caption.querySelectorAll('a').forEach(a=>a.href='#read/'+item.id)
   caption.querySelector('em').textContent=active===1?'Hà Phương':'Thu Phương'
   paint(0)
  }
  const move=step=>{
   if(animation)return
   const start=offset,target=-step*distance(),began=performance.now()
   const finish=()=>{animation=0;active=wrap(active+step,records.length);refresh()}
   if(reducedMotion.matches){finish();return}
   const tick=now=>{
    const progress=Math.min(1,(now-began)/340)
    paint(start+(target-start)*(1-(1-progress)**3))
    if(progress<1&&deck.isConnected)animation=requestAnimationFrame(tick);else finish()
   }
   animation=requestAnimationFrame(tick)
  }
  deck.querySelectorAll('[data-video-step]').forEach(button=>button.onclick=()=>move(Number(button.dataset.videoStep)))
  deck.onkeydown=e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();move(e.key==='ArrowRight'?1:-1)}}
  deck.ondragstart=e=>e.preventDefault()
  deck.onpointerdown=e=>{
   if(animation||!e.isPrimary||e.button!==0||e.target.closest('button'))return
   suppress=false;gesture={id:e.pointerId,x:e.clientX,y:e.clientY,dragging:false}
  }
  deck.onpointermove=e=>{
   if(gesture?.id!==e.pointerId)return
   const dx=e.clientX-gesture.x,dy=e.clientY-gesture.y
   if(!gesture.dragging){
    if(Math.abs(dy)>8&&Math.abs(dy)>Math.abs(dx)){gesture=null;return}
    if(Math.abs(dx)<8)return
    gesture.dragging=true;suppress=true;deck.setPointerCapture(e.pointerId);deck.classList.add('is-dragging')
   }
   pending=Math.max(-distance(),Math.min(distance(),dx))
   if(!frame)frame=requestAnimationFrame(()=>{frame=0;paint(pending)})
  }
  const finish=e=>{
   if(gesture?.id!==e.pointerId)return
   const dx=e.clientX-gesture.x,dragging=gesture.dragging
   gesture=null;deck.classList.remove('is-dragging');cancelAnimationFrame(frame);frame=0
   if(dragging)move(e.type==='pointerup'&&Math.abs(dx)>Math.min(90,distance()*.18)?-Math.sign(dx):0)
  }
  deck.onpointerup=finish;deck.onpointercancel=finish;deck.onlostpointercapture=finish
  deck.onpointerleave=e=>{if(gesture&&!gesture.dragging)gesture=null}
  deck.addEventListener('click',e=>{if(suppress&&e.detail){e.preventDefault();e.stopPropagation();suppress=false}},true)
  refresh()
 }
 const feature=mount.querySelector('.photo-feature')
 if(feature){
  const photos=[
   {id:'phung',src:'assets/images/reference/weaving-full.webp'},
   {id:'dao',src:'assets/images/articles/dao.webp'},
   {id:'chua',src:'assets/images/articles/chua.webp'},
   {id:'mua',src:'assets/images/articles/mua.webp'}
  ].map(item=>({...item,title:pageStory(item.id)[0],intro:pageStory(item.id)[1]}))
  const large=feature.querySelector('.framed-photo'),copy=feature.querySelector('.photo-feature-copy'),rail=feature.querySelector('.photo-thumbnails')
  const intro=document.createElement('p');intro.className='photo-feature-intro';copy.querySelector('h3').after(intro)
  copy.querySelector('em').remove()
  const mainButton=document.createElement('button');mainButton.type='button';mainButton.className=large.className;large.replaceWith(mainButton)
  let active=0
  rail.replaceChildren()
  const thumbs=photos.map((item,i)=>{
   const button=document.createElement('button');button.type='button';button.innerHTML='<img draggable="false" loading="lazy" decoding="async">'
   button.firstChild.src=item.src;button.firstChild.alt=item.title
   button.ariaLabel=t('Xem ảnh: ','View image: ')+item.title
   button.onclick=()=>show(i);rail.append(button);return button
  })
  function show(index){
   active=wrap(index,photos.length);feature.dataset.photoIndex=String(active)
   const item=photos[active]
   mainButton.innerHTML='<img draggable="false" decoding="async">';mainButton.firstChild.src=item.src;mainButton.firstChild.alt=item.title
   if(!reducedMotion.matches)mainButton.firstChild.animate([{opacity:.55},{opacity:1}],{duration:220,easing:'ease-out'})
   mainButton.ariaLabel=t('Phóng to ảnh: ','Enlarge image: ')+item.title
   copy.querySelector('h3').textContent=item.title;intro.textContent=item.intro
   thumbs.forEach((button,i)=>{button.setAttribute('aria-pressed',String(active===i));button.style.order=String(wrap(i-active-1,photos.length));button.hidden=i===active})
   rail.scrollLeft=0
  }
  const next=feature.querySelector('[data-scroll-rail]');next.removeAttribute('data-scroll-rail');next.onclick=()=>show(active+1)
  mainButton.onclick=()=>openMagazineImage(photos,active)
  feature.onkeydown=e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();show(active+(e.key==='ArrowRight'?1:-1))}}
  show(0)
 }
 const articleImages=[...mount.querySelectorAll('.article-body figure img')]
 articleImages.forEach((img,index)=>{
  const button=document.createElement('button');button.type='button';button.className='article-image-zoom';button.ariaLabel=t('Phóng to ảnh','Enlarge image')
  img.replaceWith(button);button.append(img)
  button.onclick=()=>openMagazineImage(articleImages.map(image=>({src:image.currentSrc||image.src,title:image.closest('figure').querySelector('figcaption')?.textContent||image.alt||mount.querySelector('h1').textContent})),index)
 })
}
function openMagazineImage(items,index=0){
 let viewer=document.querySelector('#magazine-image-viewer')
 if(!viewer){
  viewer=document.createElement('dialog');viewer.id='magazine-image-viewer';viewer.setAttribute('aria-label',t('Xem ảnh phóng to','Image viewer'))
  viewer.innerHTML='<button class="zoom-close" type="button">×</button><button class="zoom-prev" type="button">‹</button><figure><img decoding="async"><figcaption aria-live="polite"></figcaption></figure><button class="zoom-next" type="button">›</button>'
  document.body.append(viewer)
 }
 const previousFocus=document.activeElement
 const show=step=>{
  index=(index+step+items.length)%items.length
  const item=items[index],img=viewer.querySelector('img');img.src=item.src;img.alt=item.title
  viewer.querySelector('figcaption').textContent=`${item.title} · ${index+1} / ${items.length}`
  viewer.querySelectorAll('.zoom-prev,.zoom-next').forEach(button=>button.hidden=items.length<2)
 }
 viewer.querySelector('.zoom-close').ariaLabel=t('Đóng ảnh','Close image')
 viewer.querySelector('.zoom-prev').ariaLabel=t('Ảnh trước','Previous image')
 viewer.querySelector('.zoom-next').ariaLabel=t('Ảnh sau','Next image')
 viewer.querySelector('.zoom-close').onclick=()=>viewer.close()
 viewer.querySelector('.zoom-prev').onclick=()=>show(-1)
 viewer.querySelector('.zoom-next').onclick=()=>show(1)
 viewer.onkeydown=e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();show(e.key==='ArrowRight'?1:-1)}}
 viewer.onclick=e=>{if(e.target===viewer)viewer.close()}
 viewer.onclose=()=>{document.documentElement.classList.remove('image-viewer-open');previousFocus?.focus({preventScroll:true})}
 show(0);viewer.showModal();document.documentElement.classList.add('image-viewer-open');viewer.querySelector('.zoom-close').focus()
}

