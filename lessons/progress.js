(() => {
  const vowels = 'a eo o u eu i ya yeo yo yu'.split(' ')
  const consonants = [...'ㄱㄴㄷㄹㅁㅂㅅㅇㅈㅎㅋㅌㅍㅊㄲㄸㅃㅆㅉ']
  const units = [
    {key:'ariel.vowels.v1', param:'done', ids:vowels},
    {key:'ariel.consonants.v1', param:'cons', ids:consonants},
    {key:'ariel.prologue.v1',param:'story',ids:['hangul']}
  ]
  const current = location.pathname.endsWith('/consonants.html') ? 1 : 0
  const unit = units[current]
  const lesson = url => current ? new URL(url.href).searchParams.get('letter') : url.pathname.match(/vowel-([a-z]+)\.html$/)?.[1]
  const id = lesson(location)
  const finish = document.querySelector('#finish')
  const members = element => element.dataset.members ? [...element.dataset.members] : [lesson(element)]
  const targets = finish?.dataset.members ? [...finish.dataset.members] : [id]
  const award = document.querySelector('#award')
  let portable = location.protocol === 'file:'

  const stages = [vowels.map(x=>[x]), ['ㄱㅋㄲ','ㄷㅌㄸ','ㅂㅍㅃ','ㅈㅊㅉ','ㅅㅆ','ㄴㅁ','ㄹ','ㅎㅇ'].map(x=>[...x]), [['hangul']]]
  const cleared = (i,ids) => ids.every(x=>units[i].done.has(x))
  const next = i => stages[i].find(ids=>!cleared(i,ids))
  const route = (i,ids) => i ? 'consonants.html?letter='+encodeURIComponent(ids[0]) : 'vowel-'+ids[0]+'.html'
  const start = document.querySelector('#start')
  const level = stages[current].findIndex(ids=>ids.includes(id))
  const questions = [
    [
      ['嘴角不往两边拉，下巴自然放下，读哪一个？','아','어','오','想想中文的「啊」。'],
      ['像发呆时一样放松嘴唇，下巴比 아 稍收。哪个是这个音？','어','오','우','嘴唇不用收圆，短横朝左。'],
      ['哪个音要把嘴唇收成脐橙的小肚脐，开口又比 우 大一点？','오','어','으','想想圆圆的 O。'],
      ['轮船拉响汽笛，嘴唇从 오 再往前送。你会读什么？','우','으','오','小圆口，长长的「呜」。'],
      ['保持 우 的高舌位，把嘴唇放平，会更接近哪个音？','으','이','어','想想一条平平的横线。'],
      ['嘴角向两侧展开，上下牙之间留条小缝。选哪个？','이','우','아','像微笑着读中文的「一」。'],
      ['从 이 的口型快速滑到 아，合成一拍。','야','여','요','看看哪个字母有两条朝右的短横。'],
      ['从 이 滑到 어，结尾双唇放松。','여','야','유','找两条朝左的短横。'],
      ['从 이 快速滑到圆唇的 오。','요','유','여','两条短竖向上。'],
      ['从 이 滑到 우，最后留一个很小的圆口。','유','요','야','想想屋檐下的两滴雨。']
    ],[
      ['发音位置在软腭，哪个是送气音？','카','가','까','在 ㄱ 上加一笔。'],
      ['舌尖贴上齿龈，哪个是紧音？','따','다','타','双写辅音，只起一次音。'],
      ['双唇先合拢。哪一个是松音？','바','파','빠','找单个 ㅂ。'],
      ['先挡住气流，再带着摩擦明显送气。','차','자','짜','找 ㅈ 上多一笔的字。'],
      ['哪个音的开头是紧音？','싸','사','차','找双写的 ㅅ。'],
      ['哪个鼻音需要先合上双唇？','마','나','바','先合上嘴，轻轻哼一声。'],
      ['读 오리 时，哪个辅音让舌尖轻弹一下？','ㄹ','ㄴ','ㅎ','想想轻敲一下门的动作。'],
      ['哪个音节开头的辅音只占位置，不发音？','아','하','마','找圆圆的空座位。']
    ]
  ]
  if (!start) {
    const home = document.createElement('div')
    home.className='gamebar'
    home.innerHTML='<a href="../index.html"><img src="buddy.svg" alt="袜袜"> 冒险地图</a><span class="stars"></span>'
    document.body.prepend(home)
  }
  const meta = document.querySelector('meta[name="lab-account"]')
  const profile = meta ? JSON.parse(decodeURIComponent(meta.content)) : null
  const signed = Boolean(profile?.name)
  async function post(action,data){
    const response=await fetch('/api/'+action,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)})
    const result=await response.json()
    if(!response.ok)throw new Error(result.error||'保存失败，请重试。')
  }
  function bilingual(el,ko,zh){
    el.innerHTML='<span lang="zh-CN">'+zh+'</span><span lang="ko">'+ko+'</span>'
    el.classList.add('translate')
    el.setAttribute('aria-label',zh+' · '+ko)
  }
  if(start){
    const top=document.querySelector('.accounts')
    const open=document.createElement('button')
    open.className='account-btn'
    bilingual(open,signed?'내 계정':'로그인',signed?'我的账号':'登录')
    top.prepend(open)
    const register=document.createElement('button')
    if(!signed){
      bilingual(register,'회원가입','注册')
      top.append(register)
    }else{
      const map=document.createElement('button')
      bilingual(map,'세계 선택','选择世界')
      map.onclick=()=>document.querySelector('.portals a').focus()
      top.append(map)
    }
    const dialog=document.createElement('dialog')
    dialog.id='profile'
    dialog.setAttribute('aria-labelledby','profile-title')
    dialog.innerHTML='<button class="dismiss" aria-label="关闭">×</button><h2 id="profile-title"></h2><p>本地账号 · 进度保存在这台 Mac 上。</p><div></div><p role="status"></p>'
    document.body.append(dialog)
    dialog.querySelector('h2').textContent=signed?profile.name+' 的存档':'袜袜的存档屋'
    const area=dialog.querySelector('div')
    const status=dialog.querySelector('[role=status]')
    function show(mode){
      const form=area.querySelector('form')
      status.textContent=''
      if(form){
        const signup=mode==='register'
        dialog.querySelector('h2').textContent=signup?'注册冒险账号':'登录冒险账号'
        form.querySelector('input[type=password]').autocomplete=signup?'new-password':'current-password'
        form.querySelector('button').value=mode
        bilingual(form.querySelector('button'),signup?'회원가입':'로그인',signup?'注册并登录':'登录')
      }
      dialog.showModal()
    }
    open.onclick=()=>show('login')
    register.onclick=()=>show('register')
    dialog.querySelector('.dismiss').onclick=()=>dialog.close()
    async function submit(action,data){
      status.textContent='处理中…'
      const buttons=area.querySelectorAll('button')
      buttons.forEach(b=>b.disabled=true)
      try{
        await post(action,data)
        location.replace(location.pathname+'?updated='+Date.now())
      }catch(e){
        status.textContent=e instanceof TypeError?'请检查本地服务是否在运行。':e.message
        buttons.forEach(b=>b.disabled=false)
      }
    }
    if(!profile){
      if(location.protocol==='https:'||location.protocol==='http:'){
        register.remove()
        bilingual(open,'내 기록','我的进度')
        dialog.querySelector('p').textContent='星星会自动保存在当前浏览器里。'
        area.innerHTML='<p>下次用同一台设备和浏览器打开这个网址，就能继续冒险。清除网站数据或关闭无痕窗口后，进度可能丢失。</p>'
      }else area.innerHTML='<p>直接打开文件时可以用游客模式游玩。要登录，请先启动本地账号服务，再进入账号版。</p><a class="play" href="http://127.0.0.1:4173/">进入账号版</a>'
    }else if(signed){
      area.innerHTML='<p>每次过关都会自动保存。可选择把这个浏览器里的游客星星加到当前账号，已有记录会保留。</p><button>导入游客进度</button><button>退出登录</button>'
      const [merge,exit]=area.querySelectorAll('button')
      merge.onclick=()=>{
        try{
          const done=units.map(u=>{
            const saved=JSON.parse(localStorage.getItem(u.key)||'[]')
            return u.ids.filter(x=>saved.includes(x))
          })
          if(!done.flat().length){status.textContent='这个浏览器还没有游客进度。';return}
          submit('win',{name:profile.name,done})
        }catch{status.textContent='无法读取游客进度。'}
      }
      exit.onclick=()=>submit('logout',{})
    }else{
      area.innerHTML='<form><label>用户名<input name="user" autocomplete="username" minlength="2" maxlength="24" placeholder="2–24 个字符" required></label><label>密码<input name="password" type="password" autocomplete="current-password" minlength="8" maxlength="128" placeholder="至少 8 个字符" required></label><button value="login">登录</button></form><p>首次使用请注册。请使用独立密码，本地版暂不支持找回密码。关闭窗口可继续用游客模式。</p>'
      area.querySelector('form').onsubmit=e=>{
        e.preventDefault()
        submit(e.submitter?.value||'login',Object.fromEntries(new FormData(e.target)))
      }
    }
  }
  let quiz, result, onward
  if (finish && level>=0) {
    const [question,answer,...rest]=questions[current][level]
    const hint=rest.pop()
    const choices=[answer,...rest]
    for(let i=choices.length-1;i>0;i--){
      const j=Math.floor(Math.random()*(i+1))
      ;[choices[i],choices[j]]=[choices[j],choices[i]]
    }
    quiz=document.createElement('div')
    quiz.innerHTML='<small>LEVEL '+String(level+1).padStart(2,'0')+'　/　通关挑战</small><h2>'+question+'</h2><div class="options"></div><p role="status"></p>'
    result=document.createElement('div')
    result.hidden=true
    result.className='victory'
    result.setAttribute('role','status')
    result.innerHTML='<img src="buddy.svg" alt="袜袜"><h2>★ 闯关成功！</h2><p>袜袜：잘했어요！这颗星星送给你。</p><a class="play"></a>'
    onward=result.querySelector('a')
    finish.hidden=true
    finish.before(quiz,result)
    choices.forEach(choice=>{
      const btn=document.createElement('button')
      btn.textContent=choice
      btn.lang='ko'
      btn.onclick=()=>{
        if(choice===answer){
          complete()

        }else{
          btn.disabled=true
          quiz.querySelector('p').textContent='再试一次！'+hint
        }
      }
      quiz.querySelector('.options').append(btn)
    })
  }
  function read() {
    const hash = new URLSearchParams(location.hash.slice(1))
    for (const [i,u] of units.entries()) {
      if(signed){u.done=new Set(profile.done[i]);continue}
      let saved = []
      try { saved = JSON.parse(localStorage.getItem(u.key) || '[]') }
      catch { portable = true }
      if (portable && hash.has(u.param)) saved = [...(Array.isArray(saved)?saved:[]), ...hash.get(u.param).split(',')]
      u.done = new Set(u.ids.filter(x => Array.isArray(saved) && saved.includes(x)))
    }
  }

  function render() {
    const scores = stages.map((list,i)=>list.filter(ids=>cleared(i,ids)).length)
    const total=scores[0]+scores[1]+scores[2]
    document.querySelectorAll('.stars').forEach(el=>el.textContent='★ '+total+' / 19')
    if(start){
      const i=next(0)?0:1
      start.dataset.newGame=String(total===0)
      start.dataset.storyOnly=String(total===18&&!scores[2])
      start.href='lessons/'+(next(i)?route(i,next(i)):'vowels.html')
      bilingual(start,total===19?'다시 보기':total?'이어하기':'모험 시작',total===19?'通关回顾':total?'继续冒险':'开始冒险')
    }
    if(result){
      const passed=cleared(current,targets)
      quiz.hidden=passed
      result.hidden=!passed
      onward.href=next(current)?route(current,next(current)):award.href
      onward.textContent=next(current)?'下一关 ▶':'领取世界徽章 ▶'
    }
    document.querySelectorAll('.unit-progress').forEach(meter=>{
      const i=meter.hasAttribute('data-story')?2:Number(meter.hasAttribute('data-consonants'))
      const bar=meter.querySelector('progress')
      bar.max=stages[i].length
      bar.value=scores[i]
      meter.querySelector('span').textContent='已通关 '+scores[i]+' / '+bar.max
    })
    document.querySelectorAll('.vowel-card').forEach((card,i) => {
      card.dataset.level='LV '+String(i+1).padStart(2,'0')
      const complete = members(card).every(x => unit.done.has(x))
      card.classList.toggle('learned', complete)
      card.setAttribute('aria-label', card.textContent + (complete ? '，已完成' : '，未完成'))
    })
    if (finish) {
      const label = current ? '本组' : '本课'
      finish.disabled = targets.every(x => unit.done.has(x))
      finish.textContent = finish.disabled ? '✓ ' + label + '已完成' : '完成' + label
    }
    if (award) award.hidden = unit.done.size !== unit.ids.length
    if (portable) {
      const hash = '#' + units.map(u=>u.param+'='+[...u.done].join(',')).join('&')
      document.querySelectorAll('a[href]').forEach(link => {
        if (link.protocol === location.protocol && link.host === location.host && link.pathname.endsWith('.html')) link.hash = hash
      })
      try { history.replaceState(null, '', hash) } catch {}
    }
  }
  if(start) window.completePrologue=async()=>{
    const story=units[2]
    if(story.done.has('hangul'))return
    if(signed){
      await post('win',{name:profile.name,done:[[],[],['hangul']]})
      profile.done[2]=['hangul']
    }else{
      try{localStorage.setItem(story.key,JSON.stringify(['hangul']))}catch{portable=true}
    }
    story.done.add('hangul')
    render()
  }
  function refresh() { read(); render() }
  let saving=false
  async function complete() {
    if(saving)return
    read()
    if (!targets.every(x => unit.ids.includes(x))) return
    if (targets.every(x => unit.done.has(x))) return render()
    if(signed){
      saving=true
      const line=quiz.querySelector('p')
      line.textContent='正在保存星星…'
      const done=[[],[]]
      done[current]=targets
      try{
        await post('win',{name:profile.name,done})
        profile.done[current]=[...new Set([...profile.done[current],...targets])]
      }catch(e){
        line.textContent=e instanceof TypeError?'存档服务未连接，请启动后再点一次答案。':e.message
        return
      }finally{saving=false}
    }
    targets.forEach(x => unit.done.add(x))
    if(!signed) try { localStorage.setItem(unit.key, JSON.stringify([...unit.done])) } catch { portable = true }
    render()
    if (unit.done.size === unit.ids.length) location.assign(award.href)
    result.classList.add('won')
    onward.focus({preventScroll:true})
    result.scrollIntoView({block:'nearest'})
  }
  window.addEventListener('pageshow', e=>e.persisted && meta ? location.reload() : refresh())
  window.addEventListener('storage', refresh)
  refresh()
})()
