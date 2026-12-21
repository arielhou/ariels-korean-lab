(() => {
  const el = id => document.getElementById(id)
  const story = el('story'), start = el('start'), stage = el('stage')
  const meta = document.querySelector('meta[name="lab-account"]')
  const name = meta && JSON.parse(decodeURIComponent(meta.content))?.name
  const key = 'ariel.story.' + (name ? 'player.'+name : 'guest')
  let page, replay, seen = false
  try { seen = localStorage.getItem(key)==='done' } catch {}
  const titles = ['如果会说，却写不下来呢？','天、地、人，能拼出元音吗？','嘴巴里藏着哪些字母？','字母怎么住进小方格？','来拼出「韩文」吧！']
  const dates = [
    ['1443 年','世宗大王完成了新文字的创制。最初有 28 个字母，分别是 17 个辅音和 11 个元音。'],
    ['1446 年','新文字正式颁布，取名「训民正音」，意思是教百姓正确的读音。集贤殿的学者们还写下了造字原理和用法。'],
    ['1997 年','联合国教科文组织将《训民正音》手稿列入《世界记忆名录》。今天，韩国每年 10 月 9 日都会庆祝韩文日。']
  ]
  const sounds = [
    ['ㄱ','ㄱ → ㅋ','舌头后部抬起来，挡住气流。想象从侧面看舌头弯起来的轮廓。'],
    ['ㄴ','ㄴ → ㄷ → ㅌ','舌尖抬起来，贴住上齿龈。像不像 ㄴ 翘起的一端？'],
    ['ㅁ','ㅁ → ㅂ → ㅍ','把双唇合上。ㅁ 取的是嘴巴的外形。'],
    ['ㅅ','ㅅ → ㅈ → ㅊ','露出牙齿。ㅅ 的尖角取自牙齿的形状。'],
    ['ㅇ','ㅇ → ㆆ → ㅎ','圆圈代表喉咙。中间的 ㆆ 是古字母，今天不用记。']
  ]
  const blocks = [
    ['아','ㅇ + ㅏ','元音 · V','开头的 ㅇ 只占位，听到的是 ㅏ。竖向元音放右边。'],
    ['오','ㅇ + ㅗ','元音 · V','换成横向元音 ㅗ，就把它放在 ㅇ 下方。'],
    ['가','ㄱ + ㅏ','辅音 + 元音 · CV','把 아 左边的圆圈换成 ㄱ，开头就有了辅音。'],
    ['구','ㄱ + ㅜ','辅音 + 元音 · CV','ㄱ 在上，ㅜ 在下。把 가 和 구 写在一起就是 가구（家具）。'],
    ['안','ㅇ + ㅏ + ㄴ','元音 + 辅音 · VC','开头的 ㅇ 不出声。底下的 ㄴ 叫收音，是音节末尾的辅音。'],
    ['옷','ㅇ + ㅗ + ㅅ','元音 + 辅音 · VC','ㅗ 已经在 ㅇ 下面了，收音 ㅅ 再往下放一层。'],
    ['강','ㄱ + ㅏ + ㅇ','辅音 + 元音 + 辅音 · CVC','这回 ㅇ 在底下，要读出鼻音，像拼音 ang 末尾的 ng。'],
    ['곰','ㄱ + ㅗ + ㅁ','辅音 + 元音 + 辅音 · CVC','从上往下看，最底下的 ㅁ 是收音。곰 的意思是熊。']
  ]
  function explore(intro, rows, display, extra=''){
    stage.innerHTML='<p>'+intro+'</p><div class="picks">'+rows.map(r=>'<button>'+r[0]+'</button>').join('')+'</div><div class="paper" aria-live="polite"></div>'+extra
    const buttons = [...stage.querySelectorAll('.picks button')]
    buttons.forEach((b,i)=>b.onclick=()=>{
      buttons.forEach(x=>x.setAttribute('aria-pressed',String(x===b)))
      stage.querySelector('.paper').innerHTML=display(rows[i])
    })
    buttons[0].click()
  }
  function puzzle(){
    const parts = [['ㅎ','ㅏ','ㄴ'],['ㄱ','ㅡ','ㄹ']]
    const slots = ['开头的辅音','中间的元音','底下的收音']
    let n=0
    stage.innerHTML='<p>照着 <strong lang="ko">한글</strong> 的样子，依次选出每个音节的三个字母。</p><div class="paper"><div class="pieces" lang="ko"></div><p role="status"></p></div><div class="picks"></div>'
    const status=stage.querySelector('[role=status]'), picks=stage.querySelector('.picks')
    function draw(){
      stage.querySelector('.pieces').innerHTML=parts.map((row,i)=>n>=i*3+3?'<b>'+'한글'[i]+'</b>':'<div class="tile">'+row.map((x,j)=>'<span>'+(n>i*3+j?x:'·')+'</span>').join('')+'</div>').join('')
      if(n===6){
        async function win(){
          picks.replaceChildren()
          status.textContent='正在收集星星…'
          el('forward').disabled=true
          try{
            await window.completePrologue()
            status.textContent='★ 初始平原通关！한 和 글 各占一个方格。你已经拼出了韩文的名字！'
          }catch{
            status.textContent='星星还没保存，请检查本地服务。'
            picks.innerHTML='<button>重新保存</button>'
            picks.firstChild.onclick=win
            return
          }finally{el('forward').disabled=false}
        picks.innerHTML='<button>再拼一次 ↻</button>'
        picks.firstChild.onclick=puzzle
        }
        win()
        return
      }
      const i=Math.floor(n/3), j=n%3
      status.textContent='找一找「'+'한글'[i]+'」'+slots[j]+'。'
      if(j===0){
        picks.innerHTML=[...['ㄴㅏㅎ','ㄹㅡㄱ'][i]].map(x=>'<button>'+x+'</button>').join('')
        for(const b of picks.children)b.onclick=()=>{
          if(b.textContent!==parts[i][n%3]){
            status.textContent='再看看「'+'한글'[i]+'」'+slots[n%3]+'，找找 '+parts[i][n%3]+'。'
            return
          }
          b.disabled=true
          n++
          draw()
          picks.querySelector('button:not(:disabled)')?.focus({preventScroll:true})
        }
      }
    }
    draw()
  }
  function show(){
    el('chapter').textContent='序章  /  初始平原　'+(page+1)+' / 5'
    el('scene').textContent=titles[page]
    el('prev').disabled=!page
    el('skip').hidden=replay||page===4
    el('forward').textContent=page===4?(replay?'回到地图 ▶':'进入第一关 ▶'):'继续 ▶'
    if(page===0) explore('想给家人捎句话，却不会写汉字，怎么办？过去，朝鲜半岛主要用汉字书写，许多百姓很难写下自己的话。世宗大王想让大家都能读写。点年份，翻开故事。',dates,([year,line])=>'<b>'+year+'</b><p>'+line+'</p>', '<small>改编自《首尔大学韩国语》韩文概况 · <a target="_blank" rel="noopener" href="https://www.unesco.org/en/memory-world/hunminjeongum-manuscript">看手稿介绍 ↗</a></small>')
    if(page===1) explore('古人用一点代表天（ㆍ），一横代表地（ㅡ），一竖代表人（ㅣ）。后来，点变成了短笔画。把天上的小点换个位置试试。', [['上','ㅡ','ㅗ'],['下','ㅡ','ㅜ'],['左','ㅣ','ㅓ'],['右','ㅣ','ㅏ']],([dir,line,v])=>'<div class="formula"><span class="dots d'+dir+'">'+line+'</span>→<strong>'+v+'</strong></div>点在 '+line+' 的'+dir+'边，就变成了 '+v+'。')
    if(page===2) explore('五个基本辅音的形状来自发音器官。点一个字母，看看它模仿了哪里，再看看古人怎样添笔造出新字母。',sounds,([x,path,line])=>'<div class="formula">'+path+'</div>'+line,'<small>今天常用的基本字母有 24 个，辅音 14 个，元音 10 个。<a target="_blank" rel="noopener" href="https://www.hangeul.go.kr/lang/en/html/education/Hangeul.do">韩国国立韩文博物馆 ↗</a></small>')
    if(page===3) explore('韩文以音节为单位，一个音节写成一块。点开看看，哪些字母在左右，哪些在上下？',blocks,([x,sum,type,line])=>'<div class="formula">'+sum+' → '+x+'</div><b>'+type+'</b><p>'+line+'</p>','<small>V 代表元音，C 代表辅音。这里按读音分类，开头不发音的 ㅇ 不算一个音。</small>')
    if(page===4)puzzle()
    story.scrollTop=0
    el('scene').focus({preventScroll:true})
  }
  function open(review){
    replay=review
    page=0
    story.showModal()
    show()
  }
  function finish(){
    seen=true
    try { localStorage.setItem(key,'done') } catch {}
    story.close()
    if(!replay) location.assign(start.href)
  }
  el('leave').onclick=()=>story.close()
  el('prev').onclick=()=>{page--;show()}
  el('forward').onclick=()=>{if(page===4)return finish();page++;show()}
  el('skip').onclick=finish
  el('prologue').onclick=e=>{e.preventDefault();open(true)}
  start.addEventListener('click',e=>{
    if(start.dataset.storyOnly==='true'){e.preventDefault();open(true);return}
    if(seen||start.dataset.newGame!=='true'||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return
    e.preventDefault()
    open(false)
  })
})()
