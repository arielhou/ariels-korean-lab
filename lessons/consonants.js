// 字母、名称、发音动作、练习提示、示范词、第二个词、可选记忆钩子
const lessons = [
['ㄱ','기역','舌头后面，轻轻一放','舌尖放松，让舌面后部贴一下软腭，也就是上腭靠后的柔软部分。自然放开，不刻意憋气，接上 아，读 가。','试试 가 和 카。两次都用舌头后部抵住软腭，听听哪一次送出的气更明显。','가구 家具','기차 火车','把 ㄱ 想成口腔侧面的一道拐角。看到拐角，想起舌头后面抬起来，碰一下，再放开。'],
['ㄴ','니은','舌尖轻贴，鼻子出声','用舌尖轻贴上门牙后面的小凸起，先让声音从鼻腔出来，再放下舌尖，接上 아，读 나。','用手指轻碰鼻翼，拖长开头的鼻音，再读 나。感觉到轻轻的振动了吗？','나비 蝴蝶','나무 树','把 ㄴ 横着的那一笔想成舌面，左边竖起来的一小截，就是抬起来的舌尖。'],
['ㄷ','디귿','和 ㄴ 找同一个位置','放松下巴，舌尖和舌前部贴住上齿龈。这次先挡住气流，松开就接 아，读 다。','交替读 나、다。나 开头可以哼长一点，다 的开头一下就放开了。','다리 腿','두부 豆腐'],
['ㄹ','리을','舌尖轻快地弹一下','舌尖轻碰一下上齿龈，马上离开，接上 아，读 라。再试试连读 아라。','慢慢读 오리、머리。舌尖只碰一下就走，别往后卷，也不用连续颤动。','오리 鸭子','머리 头','想象舌尖在敲门。只敲一下，门一开就走。读 리 时，舌尖也只在上齿龈轻点一下。'],
['ㅁ','미음','先合上嘴唇，轻哼一声','双唇轻轻合拢，舌头放松，让声音从鼻腔出来。接着张嘴发 아，就能读出 마。','读 마、나。一个合上嘴唇，一个抬起舌尖。闭上眼睛，感受哪里在动。','모자 帽子','머리 头','方方的 ㅁ 像一个「口」字。看到它，先把嘴巴合上，像尝到好吃的东西一样哼一声，再读 마。'],
['ㅂ','비읍','合上双唇，再轻轻打开','自然合住双唇。这次别先哼出声，短暂挡住气流，再松开双唇接 아，读 바。','读 마、바、파。第一声有鼻音，第二声双唇自然打开，第三声能感觉到更明显的一股气。','바다 大海','비누 肥皂'],
['ㅅ','시옷','留一条细缝，让气流擦过去','上下牙稍微靠近，舌前部靠近上齿龈，留一道细缝。让气流连续擦过，再张嘴接 아，读 사。','试试 사 和 시。接 이 时，舌面前部自然抬高，听起来会更接近中文「西」的开头。','사과 苹果','소리 声音','把 ㅅ 想成两颗小尖牙。想象一条小蛇从牙缝里钻过去，发出细细的嘶嘶声。'],
['ㅇ','이응','站在音节开头，安安静静','再看一眼第一课的 아。元音单独成音节时，前面写一个 ㅇ。这个位置的 ㅇ 不发音，直接读元音就好。','慢慢读 아이。아 和 이 开头都写了 ㅇ，听到的是两个元音。ㅇ 放在音节底部的读法留到收音课。','아이 孩子','오이 黄瓜','把开头的 ㅇ 想成一个空座位。位置留好了，让旁边的元音自己开口。'],
['ㅈ','지읒','先挡一下，再擦着放开','放松舌尖，舌面前部靠近上齿龈后方，先短暂贴住，再留一道窄缝，让气流擦过，顺势接 아，读 자。','先拉长 사 开头的摩擦声，再读 자。注意 자 开头多了一个短暂挡住气流的动作。','자두 李子','지우개 橡皮'],
['ㅎ','히읗','像给镜子呵一口气','张开嘴，放松喉咙，轻轻呼出一股气，顺势带出 아，读 하。','交替读 아、하。听听 하 开头短短的呼气声。','하마 河马','호수 湖','想象冬天对着玻璃呵气。玻璃上起了一小片雾，嘴里刚好发出 하。'],
['ㅋ','키읔','舌头后面一松，送出一股气','和 ㄱ 一样，用舌面后部短暂挡住气流。松开时明显送气，再接 아，读 카。','把手心放在嘴前，交替读 가、카。用相同的音量，感受 카 开头的气流。','코 鼻子','카메라 相机','ㄱ 里面多了一横。把它想成一阵风，提醒自己读 ㅋ 时多送一股气。'],
['ㅌ','티읕','舌尖一放，气流跟出来','舌尖和舌前部贴住上齿龈，像准备读 다。松开时让一股气冲出来，接 아，读 타。','手心放在嘴前，读 다、타。留意气流从舌尖放开的那一刻出来。','타조 鸵鸟','토끼 兔子'],
['ㅍ','피읖','双唇一开，气流往前送','双唇闭合，短暂挡住气流。打开时送出一股明显的气，连上 아，读 파。','试着让一小片纸巾竖在嘴前，交替读 바、파。留意纸巾在双唇打开时怎么动。','파도 海浪','포도 葡萄','海浪拍到岸上，扑地一下扬起水花。读 파도 时，想象第一股气从双唇间扑出来。'],
['ㅊ','치읓','短短一擦，带出气流','先摆好 ㅈ 的舌位。舌面前部短暂挡住气流，松开时带着摩擦送出一股气，接 아，读 차。','交替读 자、차。让手心感受送气的差别，舌尖不用往后卷。','차표 车票','치마 裙子'],
['ㄲ','쌍기역','保持 ㄱ 的位置，放开时更干脆','舌头后部抵住软腭，舌面抵稳，声带稍稍收紧，干脆地放开，马上接 아，读 까。','慢慢读 가、카、까。카 送气明显，까 开头干脆。保持音量差不多。','까치 喜鹊','꼬리 尾巴'],
['ㄸ','쌍디귿','舌尖贴稳，利落地放开','舌尖和舌前部贴住上齿龈，声带收紧一点。松开的同时带出 아，读 따。','读 다、타、따。注意 따 只读一拍，别读成两个 다。','따다 采摘','띠 带子'],
['ㅃ','쌍비읍','双唇合稳，干脆地放开','双唇闭合，声带稍稍收紧，随即打开读 빠。打开后直接接元音，不用再吹一口气。','手心放在嘴前，交替读 파、빠。两次都合唇，빠 的气流更短。','빠르다 快','뿌리 根'],
['ㅆ','쌍시옷','把摩擦声收得更集中','像读 사 一样留一条窄缝，舌前部再紧一点，让气流集中擦出，接 아，读 싸。','交替读 사、싸。仔细听开头的摩擦声，别把后面的 아 喊得更响。','싸다 包起来','쓰다 写'],
['ㅉ','쌍지읒','挡得稳，放得快','和 ㅈ 一样，舌面前部先贴住再放开。声带收紧，摩擦后马上带出 아，读 짜。','用同样的音量读 자、차、짜。听听第三个音，开头紧凑，后面没有长长的送气。','짜다 咸','찌개 炖菜']
]

const recordings = {
  ...syllableClips,
  "사": "https://krdicmedia.korean.go.kr/multimedia/multimedia_files/convert/20160913/10000/07000/314652/SND000324006.mp3",
  "나": "https://krdicmedia.korean.go.kr/multimedia/multimedia_files/convert/20160913/20000/16000/318550/SND000327904.mp3",
  "마": "https://krdicmedia.korean.go.kr/multimedia/multimedia_files/convert/20160913/60000/51000/310095/SND000319449.mp3",
  "하": "https://krdicmedia.korean.go.kr/multimedia/multimedia_files/convert/20160913/20000/18000/338085/SND000347439.mp3",
  "아": "https://krdicmedia.korean.go.kr/multimedia/multimedia_files/convert/20160913/30000/21000/295063/SND000304417.mp3",

  "가": "https://krdicmedia.korean.go.kr/multimedia/multimedia_files/convert/20160913/20000/17000/300622/SND000309976.mp3",
  "다": "https://krdicmedia.korean.go.kr/multimedia/multimedia_files/convert/20160913/30000/23000/314723/SND000324077.mp3",
  "타": "https://krdicmedia.korean.go.kr/multimedia/multimedia_files/convert/20160913/10000/01000/333647/SND000343001.mp3",
  "바": "https://krdicmedia.korean.go.kr/multimedia/multimedia_files/convert/20120702/109833/SND000108165.mp3",
  "파": "https://krdicmedia.korean.go.kr/multimedia/multimedia_files/convert/20160913/40000/38000/327246/SND000336600.mp3",
  "자": "https://krdicmedia.korean.go.kr/multimedia/multimedia_files/convert/20160913/50000/49000/325762/SND000335116.mp3",
  "차": "https://krdicmedia.korean.go.kr/multimedia/multimedia_files/convert/20160913/50000/50000/304456/SND000313810.mp3",

  "가구": "https://krdicmedia.korean.go.kr/multimedia/multimedia_files/convert/20170223/442850/SND000020379.mp3",
  "나비": "https://krdicmedia.korean.go.kr/multimedia/multimedia_files/convert/20160913/20000/16000/304826/SND000314180.mp3",
  "다리": "https://krdicmedia.korean.go.kr/multimedia/multimedia_files/convert/20120219/29446/SND000018149.mp3",
  "모자": "https://krdicmedia.korean.go.kr/multimedia/multimedia_files/convert/20120510/78189/SND000066892.mp3",
  "바다": "https://krdicmedia.korean.go.kr/multimedia/multimedia_files/convert/20160913/30000/28000/322755/SND000332109.mp3",
  "사과": "https://krdicmedia.korean.go.kr/multimedia/multimedia_files/convert/20120601/91370/SND000080073.mp3",
  "아이": "https://krdicmedia.korean.go.kr/multimedia/multimedia_files/convert/20120321/48242/SND000036945.mp3",
  "자두": "https://krdicmedia.korean.go.kr/multimedia/multimedia_files/convert/20120420/66297/SND000055000.mp3",
  "하마": "https://krdicmedia.korean.go.kr/multimedia/multimedia_files/convert/20120314/43911/SND000032614.mp3",
  "타조": "https://krdicmedia.korean.go.kr/multimedia/multimedia_files/convert/20120619/102557/SND000091260.mp3",
  "파도": "https://krdicmedia.korean.go.kr/multimedia/multimedia_files/convert/20120528/89120/SND000077823.mp3",
  "차표": "https://krdicmedia.korean.go.kr/multimedia/multimedia_files/convert/20120126/15314/SND000007585.mp3",
  "까치": "https://krdicmedia.korean.go.kr/multimedia/multimedia_files/convert/20160913/30000/22000/303158/SND000312512.mp3",
  "따다": "https://krdicmedia.korean.go.kr/multimedia/multimedia_files/convert/20120213/25866/SND000014569.mp3",
  "빠르다": "https://krdicmedia.korean.go.kr/multimedia/multimedia_files/convert/20120116/9383/SND000004624.mp3",
  "싸다": "https://krdicmedia.korean.go.kr/multimedia/multimedia_files/convert/20120608/95737/SND000084440.mp3",
  "짜다": "https://krdicmedia.korean.go.kr/multimedia/multimedia_files/convert/20120423/67917/SND000056620.mp3",
  "기차": "https://krdicmedia.korean.go.kr/multimedia/multimedia_files/convert/20160913/50000/45000/305007/SND000314361.mp3",
  "나무": "https://krdicmedia.korean.go.kr/multimedia/multimedia_files/convert/20120521/84983/SND000073686.mp3",
  "두부": "https://krdicmedia.korean.go.kr/multimedia/multimedia_files/convert/20120221/30643/SND000019346.mp3",
  "오리": "https://krdicmedia.korean.go.kr/multimedia/multimedia_files/convert/20160913/30000/21000/324324/SND000333678.mp3",
  "머리": "https://krdicmedia.korean.go.kr/multimedia/multimedia_files/convert/20120509/77505/SND000066208.mp3",
  "비누": "https://krdicmedia.korean.go.kr/multimedia/multimedia_files/convert/20120109/4801/SND000002319.mp3",
  "소리": "https://krdicmedia.korean.go.kr/multimedia/multimedia_files/convert/20120608/95660/SND000084363.mp3",
  "오이": "https://krdicmedia.korean.go.kr/multimedia/multimedia_files/convert/20160913/30000/21000/324244/SND000333598.mp3",
  "지우개": "https://krdicmedia.korean.go.kr/multimedia/multimedia_files/convert/20160913/50000/48000/327416/SND000336770.mp3",
  "호수": "https://krdicmedia.korean.go.kr/multimedia/multimedia_files/convert/20160913/10000/03000/338915/SND000348269.mp3",
  "코": "https://krdicmedia.korean.go.kr/multimedia/multimedia_files/convert/20160913/40000/37000/308376/SND000317730.mp3",
  "토끼": "https://krdicmedia.korean.go.kr/multimedia/multimedia_files/convert/20160913/40000/38000/341515/SND000350869.mp3",
  "포도": "https://krdicmedia.korean.go.kr/multimedia/multimedia_files/convert/20160913/10000/02000/319208/SND000328562.mp3",
  "치마": "https://krdicmedia.korean.go.kr/multimedia/multimedia_files/convert/20120201/19064/SND000009454.mp3",
  "꼬리": "https://krdicmedia.korean.go.kr/multimedia/multimedia_files/convert/20120305/38805/SND000027508.mp3",
  "띠": "https://krdicmedia.korean.go.kr/multimedia/multimedia_files/convert/20120213/26226/SND000014929.mp3"
}
const letters = lessons.map(row=>row[0])
const param = new URLSearchParams(location.search).get('letter')

const root = document.querySelector('#unit')
const link = c => 'consonants.html?letter='+encodeURIComponent(c)
const topbar = (url,label)=>`<nav><a href="${url}" class="back-link">← ${label}</a>Ariel’s Korean Lab</nav>`
const progressBar = '<div class="unit-progress" data-consonants aria-live="polite"><span>已完成 · 0 / 19</span><progress aria-label="基础辅音学习进度" max="19" value="0"></progress></div>'
const awardLink = '<a id="award" href="consonants.html?letter=done" hidden>查看完成纪念页 ✦</a>'
const sources = `<details><summary>发音依据与记忆法参考</summary>
<p>声带与气流的区别参考<a href="https://www.sciencedirect.com/science/article/pii/S0095447011001021" target="_blank" rel="noopener">韩语三类塞音研究</a>。发音分类参考韩国国立国语院<a href="https://www.korean.go.kr/kornorms/m/m_regltn.do?regltn_code=0002" target="_blank" rel="noopener">《标准发音法》第 2 条</a>。拼读与送气练习参考<a href="https://epstopik.hrdkorea.or.kr/epstopik/eps_klt/EPS-TOPIK_textbook1.pdf#page=29" target="_blank" rel="noopener">韩国人力资源开发院 EPS-TOPIK 教材</a>。</p>
<p>字形联想参考<a href="https://www.hangeul.go.kr/lang/en/html/education/Hangeul.do" target="_blank" rel="noopener">韩国国立韩文博物馆</a>及<a href="https://learn-korean-hangul.com/hangul/mnemonics/" target="_blank" rel="noopener">公开的韩文字母记忆法</a>。课堂小故事帮助记忆，读音以<a href="https://krdict.korean.go.kr/" target="_blank" rel="noopener">韩国语基础词典</a>录音为准。</p><p>拼音对照参考<a href="https://www.tup.tsinghua.edu.cn/upload/books/yz/110986-01.pdf" target="_blank" rel="noopener">《普通话语音基础知识》</a>。语流位置与元音开头的音高参考<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7580931/" target="_blank" rel="noopener">首尔韩语语音研究</a>。</p></details>`
function block(n,title,body,cls=''){
  return `<section class="${cls}"><small>${String(n).padStart(2,'0')} / ${title}</small>${body}</section>`
}
const groups = [
  ['ㄱㅋㄲ','舌面后部与软腭','先试着说「哥、科」。舌头后面碰到的那片柔软区域就是软腭。','先听 가구，两个 ㄱ听起来一样吗？再把手心放在嘴前，读 가、카、까。再换一个元音读。加一笔的 ㅋ 提醒你送气，双写的 ㄲ 提醒你抵稳后干脆地放开。'],
  ['ㄷㅌㄸ','舌尖与上齿龈','说一声「搭」，留意舌尖在上门牙后面碰到的小凸起。','比较 다리 的 다 和 바다 的 다。两处都接 ㅏ，后一个夹在元音之间，连读时常能听到更明显的声带振动。'],
  ['ㅂㅍㅃ','双唇开合','把两片嘴唇轻轻合上。照照镜子，确认上下嘴唇贴在一起。','把一小片纸巾放在嘴前，轮流读 바、파、빠。留意纸巾怎么动，再听元音开头的高低。'],
  ['ㅈㅊㅉ','舌面前部与硬腭前缘','舌面前部先贴住上齿龈后方，再留一道窄缝。每个音开头都有短短的摩擦声。','读 자、차、짜，保持舌尖放松。留意 차 的气流和 짜 干脆的开头。'],
  ['ㅅㅆ','舌前部的窄缝','这组只有松音和紧音。舌头留出细缝，气流可以连续通过。','读 사、싸，再读 시、씨。接 이 时留意摩擦声怎么变化。'],
  ['ㄴㅁ','鼻音','两个音都让气流从鼻腔通过。读 ㄴ 时舌尖贴住上齿龈，读 ㅁ 时双唇合上。','用手轻触鼻翼，慢慢交替读 나、마。感受鼻翼的振动，再留意是嘴唇还是舌尖在动。'],
  ['ㄹ','舌尖轻弹','先听 라，再把它放到 아 后面读成 아라。舌尖在上齿龈轻轻碰一下，马上离开。','把下面每个音节前加一个 아，连起来读。比如 아라、아러、아로。'],
  ['ㅎㅇ','喉部送气与无声占位','先说 아，再轻轻呵一口气读 하。ㅎ 在喉部形成轻微摩擦，音节开头的 ㅇ 只占位置。','对着手心交替读 하、아。注意 ㅇ 放在音节底部时有鼻音，留到收音课再练。']
]
const hints = {
  ㄱ:'借拼音 g、k 找发音位置。自然放开，句首有时听起来接近 k，连读时也可能听起来更像 g。',
  ㅋ:'像拼音 k 的送气动作。舌面后部一松开，就让气流明显冲出来。',
  ㄲ:'借拼音 g 的短促放气找感觉，放开后马上接元音。别把两个 ㄱ 读成两拍。',
  ㄷ:'借拼音 d、t 找舌尖的位置。自然放开，别只凭后面接的元音选 d 或 t。',
  ㅌ:'像拼音 t，放开舌尖的同时送出一股明显的气。',
  ㄸ:'可从拼音 d 的不送气动作入手，舌尖贴稳，放开时更干脆。',
  ㅂ:'借拼音 b、p 找双唇闭合的位置。自然打开双唇，别刻意压紧。',
  ㅍ:'像拼音 p，双唇一开就把气往前送。',
  ㅃ:'从拼音 b 的短促放气入手，双唇合稳，放开时更干脆。',
  ㅈ:'可借拼音 j、q 体会先挡后擦。读 자 时，直接接 아，别多带一个 i。',
  ㅊ:'送气像拼音 q。读 차 时舌尖别卷起来，也别读成「掐」。',
  ㅉ:'可借拼音 j 的短促摩擦入手，声带收紧，紧接元音。',
  ㅅ:'读 사 时可以借拼音 s 找感觉，读 시 时听起来更接近 x。',
  ㅆ:'从拼音 s 的摩擦声入手，放开时更干脆，气流更集中。普通话没有对应的紧音。',
  ㄴ:'接近拼音 n，如「拿」的开头。舌尖贴上齿龈，双唇保持打开。',
  ㅁ:'接近拼音 m，如「妈」的开头。先合唇，发出鼻音。',
  ㄹ:'可以从拼音 l 找舌尖的位置，碰一下就离开。别保持 l 的姿势，也别像拼音 r 那样卷舌。',
  ㅎ:'可借拼音 h 感受呼气。读 하 时让喉咙放松，别用舌根用力摩擦。',
  ㅇ:'像普通话「啊」直接从元音开始。这里不用加拼音 ng 的鼻音。'
}
const pos = groups.findIndex(([set])=>param && [...set].includes(param))
const kinds = ['松音（平音）','送气音','紧音']
const syllableFor = (c,v=0)=>String.fromCharCode(44032+[...'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ'].indexOf(c)*588+v*28)
const sample = set => [...set].map(c=>syllableFor(c)).join('　')
function tissueFigure(label,i){
  const strong=i===2
  const motion=strong?'大幅飘起':'微微飘动'
  return `<figure><svg viewBox="0 0 260 158" role="img" aria-label="${label}，嘴前的面巾纸${motion}">
    <path fill="#f4d4bd" d="M12 26Q32 5 67 14Q88 20 88 48L102 65Q107 72 91 74L94 82L89 88L94 94L90 100Q94 120 66 118L57 142H14Z"/>
    <path fill="#65373a" d="M12 30Q32 2 67 13Q82 16 87 34Q66 36 56 28Q51 50 34 60L31 93L12 104ZM77 87L94 83V94L79 93Z"/>
    <path fill="#f4d4bd" d="M38 65C16 53 19 91 38 87Z"/>
    <path fill="none" stroke="#65373a" stroke-width="3" stroke-linecap="round" d="M69 50Q74 54 80 50"/>
    <ellipse cx="62" cy="69" rx="11" ry="6" fill="#efa99b"/>
    <path fill="#c56860" d="M76 87Q91 75 98 83Q100 87 76 87M76 91L97 92Q93 104 76 91"/>
    <path fill="#bce5c2" d="M12 114L65 132L62 146H12Z"/>
    <g fill="none" stroke="#499884" stroke-width="${strong?3:2}" stroke-linecap="round" stroke-linejoin="round">
    ${strong?'<path d="M106 88H166l-7 -5m7 5l-7 5M111 80Q130 79 147 70l-7 -1m7 1l-4 6M110 96Q135 99 154 109l-3 -7m3 7l-8 1"/>':'<path d="M107 88h26l-5 -4m5 4l-5 4"/>'}
    </g>
    <g fill="#fffdf5" stroke="#87a9a4" stroke-width="1.8" stroke-linejoin="round">
    <path stroke-dasharray="4 5" fill="none" d="M145 35V138"/>
    <g transform="rotate(${[-9,-5,-54][i]} 145 35)">
    <path d="M145 35H171C168 69 187 97 175 140Q160 132 146 140C155 107 139 77 145 35Z"/>
    <path d="M153 43C151 80 165 104 156 130M165 111l-2 17" fill="none" stroke="#d1e2de"/>
    </g></g>
    <path fill="#f4d4bd" stroke="#d38877" stroke-width="1.5" d="M197 9L174 29L155 42Q145 47 143 39L153 30L141 35Q130 36 135 26L158 12L166 9"/>
    </svg><figcaption>${label}<br>${motion}</figcaption></figure>`
}
function indexPage(){
  return topbar('../index.html','返回首页')+`<div class="unit-intro welcome"><p>WORLD 02 · 辅音山谷</p><h2>辅音山谷</h2>
  <p>选一关出发，集齐 8 颗星领取徽章。</p>${progressBar}${awardLink}</div>`+
  [['按组学首音 · 同一个发音位置，三种读法',0,4],['摩擦、鼻音、轻弹与喉音',4,8]].map(([title,start,end])=>
    `<section><h2>${title}</h2>${start===0?`<p>下面四组首音，为什么要一组一组地学？因为每组里的三个音，舌头或嘴唇的发音位置基本相同，区别主要在于发音时的松紧程度和送气情况。跟着下面的图示，学着分辨松音、紧音和送气音。</p>
    <div class="types"><div><strong>松音（平音） · 가</strong>自然放松，舌头一松开就顺势发声。句首也可能带气，听听后面的 ㅏ，声音通常从较低的音高开始。</div>
    <div><strong>紧音 · 까</strong>声带比发松音时更紧，声门收窄。舌头抵稳后干脆地放开，很快接上 ㅏ。别挤嗓子，也不用提高音量。</div>
    <div><strong>送气音 · 카</strong>舌头放开的瞬间，快速送出一股明显的气，再接上 ㅏ。把手心放在嘴前试试，气流一下就过去了。</div></div>
    <div class="tissue-test"><strong>面巾纸小实验</strong>
    <p>捏住一层面巾纸的上沿，放在嘴前约一掌远。保持距离和音量不变，依次读 가、까、카，看看纸的下摆。</p>
    <div class="tissue-strip">${['松音 · 가','紧音 · 까','送气音 · 카'].map(tissueFigure).join('')}</div></div>
    <p class="note">图中是示意，纸飘得多远只能作参考。首尔韩语里，句首的松音和送气音有时送气量很接近，再听听元音刚开始的音高。紧音和送气音后面通常较高。</p>`:'<p>后四组换个方法练。读 사、싸 时听气流摩擦的声音，读 나、마 时轻触鼻翼。读 라 时留意舌尖，再把手放在嘴前，比较 하 和 아 开头的气流。</p>'}<div class="groups">${groups.slice(start,end).map(([set,name],i)=>
    `<a href="${link(set[0])}" class="vowel-card" data-members="${set}"><small>0${start+i+1} · ${name}</small><strong lang="ko">${sample(set)}</strong><span>${[...set].join(' · ')}</span></a>`).join('')}</div></section>`).join('')+
    '<p class="note">鼻音说的是气流从哪里走。同样用双唇发音，ㅁ 走鼻腔，ㅂ、ㅍ、ㅃ 从嘴里放气。音节末尾的收音留到后面学。</p>'+sources
}
function groupPage(){
  const [set,name,intro,exercise]=groups[pos]
  const rows=[...set].map(c=>lessons[letters.indexOf(c)])
  const first=syllableFor(set[0])
  const labels=set.length===3?kinds:[['松音','紧音'],['舌尖鼻音','双唇鼻音'],['闪音'],['喉音','无声占位']][pos-4]
  const hook=rows.find(row=>row[7])?.[7]
  const dict=entry=>{
    const [w,meaning]=entry.split(' ')
    return `<a class="dict" href="https://krdict.korean.go.kr/kor/dicMarinerSearch/search?mainSearchWord=${encodeURIComponent(w)}" target="_blank" rel="noopener">${w} · ${meaning} ↗</a>`
  }
  const nav=d=>{
    const target=groups[pos+d]
    return target?`<a href="${link(target[0][0])}">${d<0?'← 上一组':'下一组'} · ${target[0]}${d>0?' →':''}</a>`:'<a href="consonants.html">辅音目录</a>'
  }
  document.title=set+' · '+name+' | Ariel’s Korean Lab'
  let n=1
  return topbar('consonants.html','基础辅音')+
    block(n++,'第 '+(pos+1)+' 组 · '+name,`<h1 lang="ko">${sample(set)}</h1><p>${intro}${pos<4?'保持这个位置，分别换成松音、紧音、送气音。':''}</p>
    <label>换个元音练一练 <select id="change">${[...'ㅏㅓㅗㅜㅡㅣ'].map((v,i)=>`<option value="${[0,4,8,13,18,20][i]}">${v}</option>`).join('')}</select></label>
    <div class="row" aria-live="polite">${rows.map(([c],i)=>`<div><small>${labels[i]}</small><b lang="ko">${syllableFor(c)}</b></div>`).join('')}</div>
    <p class="note">换元音后，按从左到右的顺序读。下方的单音节示范和跟读固定搭配 ㅏ。</p>`,'hero')+
    block(n++,'发音对照',`<h2>听一听，再试着读</h2>
    <div class="sounds compare">${rows.map(([c,letter,title,tip,,one,two],i)=>{
      const word=syllableFor(c)
      return `<article><small>${labels[i]} · ${letter}</small><h3>${c} · ${syllableFor(c)}</h3>
      <button data-word="${word}" data-src="${recordings[word]}" aria-pressed="${i===0}">▶ 听 ${word}</button>
      <p>${tip}</p><p class="hint"><strong>拼音提示</strong><br>${hints[c]}</p>
      </article>`
    }).join('')}</div>
    <div class="sounds"><button data-slow>▶ 慢速听 ${first}</button></div>
    <p class="note" role="status" id="status">原音来自韩国国立国语院《韩国语基础词典》。部分单音节截自词典例词。慢速听会播放刚选的发音，跟读区固定练习本组单音节。</p>`)+
    block(n++,'例词示范',`<h2>放进单词里听一听</h2><div class="sounds compare">${rows.map(([c,,,,,one,two])=>{
      const word=one.split(' ')[0]
      return `<article><h3>${c} · ${one}</h3><button data-word="${word}" data-src="${recordings[word]}">▶ 听 ${word}</button><div class="examples">${dict(one)}${dict(two)}</div></article>`
    }).join('')}</div>`)+
    block(n++,'对比练习' ,`<h2>轮到你来分辨</h2><p>${exercise}</p>
    ${pos<4?'<p>松音在一句话开头也可能带明显气流。除了感受送气，还可以听紧接着的元音，首尔口音里，松音后的起调往往比送气音、紧音后低。试着听相对高低，不用套普通话声调。</p>':''}
    ${pos<3?'<p>拼音只用来找发音位置。松音在连续说话时夹在两个元音之间，常会浊化。普通话 g、d、b 本身是不送气的清音，所以只是听感上的近似。别按元音开口大小去换声母。</p>':''}
    ${pos===1?'<div class="sounds"><button data-word="다리" data-src="'+recordings['다리']+'">▶ 听 다리 · 腿</button><button data-word="바다" data-src="'+recordings['바다']+'">▶ 听 바다 · 海</button></div>':''}`)+
    (hook?block(n++,'Ariel 的记忆钩子','<p>'+hook+'</p>','hook'):'')+
    block(n++,'跟读',`<h2>听一个，跟读一个</h2>
    <div class="echo-set" role="group" aria-label="单音节跟读">${rows.map(([c])=>`<button data-echo="${syllableFor(c)}">▶ ${syllableFor(c)}</button>`).join('')}</div><p>${set.length===1?'先听 라，跟读一遍。再录下自己的 라，听回放对比。':`点一个音，跟读一遍。再按下录音，依次读 ${sample(set)}，听回放对比。`}</p><p id="cue" role="status"></p>
    <div class="practice"><button id="record">● 开始录音</button><button id="playback" disabled>▶ 听我的录音</button></div>
    <p class="note">${set.length===1?'再试试连读 아라，感受舌尖轻轻弹一下。':'再试试连读整组，听听每个音的开头有什么不同。'}录音仅在本页回放，最长 15 秒。</p>`,'hero')+
    `<div class="completion">${progressBar}<button id="finish" data-members="${set}">完成本组</button>${awardLink}</div>
    <nav class="lesson-navigation">${nav(-1)}${nav(1)}</nav>`+sources
}
if(pos>=0){
  root.innerHTML=groupPage()
  document.querySelector('#change').onchange=e=>{
    const sounds=[...groups[pos][0]].map(c=>syllableFor(c,Number(e.target.value)))
    document.querySelectorAll('.row b').forEach((el,i)=>el.textContent=sounds[i])
    document.querySelector('h1').textContent=sounds.join('　')
  }
  const script=document.createElement('script')
  script.src='vowel.js'
  document.body.append(script)
}else if(param==='done'){
  root.innerHTML=topbar('consonants.html','基础辅音')+'<section class="certificate"><p class="milestone">✦ 8 组 · 19 个辅音 ✦</p><h2 lang="ko">잘했어요!</h2><h3>基础辅音，全部通关啦！</h3><p>再来一轮，听听自己的进步。</p><p class="recite" lang="ko">가 카 까<br>다 타 따<br>바 파 빠<br>자 차 짜<br>사 싸</p><a class="review" href="consonants.html">回顾基础辅音</a><a class="back-link" href="../index.html">返回首页</a></section>'
}else root.innerHTML=indexPage()
