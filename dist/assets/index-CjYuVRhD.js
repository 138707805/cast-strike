/*! three.js, Copyright three.js authors, MIT License */
function M(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296}}var W=(e,t,n)=>t+(n-t)*e(),tc=(e,t,n)=>Math.min(n,Math.max(t,e)),K=(e,t,n)=>e+(t-e)*n,i=(e,t,n)=>{let r=tc((n-e)/(t-e),0,1);return r*r*(3-2*r)},a=[{id:`ripple`,name:`잔물결 갯바위`,level:`잔잔함`,desc:`볕이 좋고 물살이 순한 첫 어장. 손맛을 익히기에 좋아요.`,unlock:0,castBase:20,tensionMul:1,frenzyMul:1,palette:{skyTop:`#1458b8`,skyMid:`#3f98e4`,skyLow:`#bfe4f4`,sun:`#fff0c4`,cloud:`#ffffff`,cloudDark:`#9db9d4`,seaDeep:`#04506e`,seaShallow:`#16a5a8`,seaGlow:`#3fe0c0`,foam:`#f4ffff`,waterTop:`#8ff2ea`,waterMid:`#1c9fb4`,waterDeep:`#07496b`,ray:`#e4fff4`,ambUp:`#9fe4f0`,ambDown:`#3b6f72`,sand:`#e6d3a0`,sandDark:`#8d8a68`,rock:`#4c585c`,rockTop:`#8b9a78`,plants:[`#3f9a58`,`#e98a6a`,`#c9d86a`],glow:`#bff7e8`,isle:`#4d6f66`,isleTop:`#79a05c`},scene:{platform:`rock`,floor:`reef`,sunDir:[-.34,.5,-.8],sunPower:1.12,sunSize:1,cloudAmount:.42,waveAmp:.75,haze:.0011,fog:.034,rays:1,floorDepth:9,storm:!1}},{id:`coral`,name:`산호빛 해협`,level:`거센 물살`,desc:`노을이 물드는 산호 골짜기. 빠르고 화려한 녀석들이 지나다녀요.`,unlock:1500,castBase:25,tensionMul:1.12,frenzyMul:1.15,palette:{skyTop:`#2c2a7c`,skyMid:`#b8467f`,skyLow:`#ff9a52`,sun:`#ffc46b`,cloud:`#ff9d86`,cloudDark:`#6b3f86`,seaDeep:`#2a1d5a`,seaShallow:`#a0527e`,seaGlow:`#ff9a62`,foam:`#ffe6cf`,waterTop:`#ffc78f`,waterMid:`#a5568f`,waterDeep:`#2b1c5c`,ray:`#ffd39a`,ambUp:`#ffc0a0`,ambDown:`#5a3f86`,sand:`#e8b088`,sandDark:`#7d5584`,rock:`#5d4270`,rockTop:`#a8648a`,plants:[`#ff4f74`,`#ffa733`,`#b75cff`],glow:`#ffe08a`,isle:`#54315f`,isleTop:`#a04f6a`},scene:{platform:`pier`,floor:`garden`,sunDir:[.2,.115,-.97],sunPower:.95,sunSize:1.7,cloudAmount:.6,waveAmp:.85,haze:.0014,fog:.037,rays:.95,floorDepth:8,storm:!1}},{id:`abyss`,name:`폭풍의 심해구`,level:`폭풍 경보`,desc:`번개가 내리꽂히는 밤바다. 바닥이 보이지 않는 골에 전설이 잠들어 있어요.`,unlock:5e3,castBase:30,tensionMul:1.25,frenzyMul:1.35,palette:{skyTop:`#0b0f26`,skyMid:`#232c52`,skyLow:`#4c6184`,sun:`#b9d0ff`,cloud:`#4a5680`,cloudDark:`#0c1024`,seaDeep:`#070b22`,seaShallow:`#1b3560`,seaGlow:`#3a6a9a`,foam:`#c4d8ee`,waterTop:`#4e7ac0`,waterMid:`#1d2a66`,waterDeep:`#090a26`,ray:`#8fb4ff`,ambUp:`#6a8ad8`,ambDown:`#2a1f5a`,sand:`#3a4270`,sandDark:`#1c1f42`,rock:`#343a70`,rockTop:`#6a7cc4`,plants:[`#2bf0d0`,`#a56bff`,`#3f9cff`],glow:`#5cffe0`,isle:`#161b36`,isleTop:`#2a3358`},scene:{platform:`boat`,floor:`canyon`,sunDir:[-.3,.42,-.85],sunPower:.5,sunSize:.7,cloudAmount:.95,waveAmp:1.7,haze:.0055,fog:.043,rays:.55,floorDepth:12,storm:!0}}],o=e=>a.find(t=>t.id===e),s={common:{label:`일반`,weight:.75},rare:{label:`희귀`,weight:.2},legendary:{label:`전설`,weight:.05}},c=[`none`,`dots`,`blotch`,`bars`,`rings`,`moss`,`candy`,`line`,`veins`,`spots`,`plates`,`bolt`],l=[{id:`pebbling`,name:`은비늘 조약이`,grade:`common`,spotId:`ripple`,minCm:12,maxCm:28,hp:100,stamina:60,speed:.6,pull:.75,frenzyEvery:13,reward:[40,62],colors:{back:`#4b86b4`,belly:`#f3fbff`,fin:`#8fc4de`,mark:`#ffd66b`},body:{plan:`fish`,len:1.7,height:.235,width:.13,top:[.12,.55,.84,.98,1,.88,.66,.42,.26],bottom:[.1,.5,.82,1,.98,.82,.56,.34,.24],side:[.2,.7,.95,1,.96,.8,.55,.32,.16],tail:{kind:`fork`,size:.24},dorsal:{kind:`soft`,h:.1,from:.4,to:.66},pectoral:.13,pattern:`dots`,eye:{s:.13,y:.16,size:.034},mouth:.05,swim:{amp:.42,waves:1.05,freq:9},gloss:1,extras:[]},desc:`조약돌 틈에서 반짝이다 들키면 돌인 척한다.`},{id:`sunnap`,name:`볕쬐기 뭉툭이`,grade:`common`,spotId:`ripple`,minCm:15,maxCm:34,hp:115,stamina:75,speed:.55,pull:.85,frenzyEvery:14,reward:[45,75],colors:{back:`#b9793f`,belly:`#ffe9c2`,fin:`#e2a45a`,mark:`#7c4a22`},body:{plan:`fish`,len:1.8,height:.32,width:.25,top:[.42,.82,.98,1,.92,.78,.6,.44,.34],bottom:[.4,.78,.95,1,.95,.76,.54,.38,.3],side:[.5,.92,1,.96,.84,.66,.46,.3,.18],tail:{kind:`fan`,size:.2},dorsal:{kind:`spiky`,h:.13,from:.26,to:.82},pectoral:.2,pattern:`blotch`,eye:{s:.13,y:.36,size:.04},mouth:.09,swim:{amp:.36,waves:.95,freq:7},gloss:.45,extras:[]},desc:`낮에는 얕은 바위에 배를 데우느라 입질이 느긋하다.`},{id:`barley`,name:`청보리돔`,grade:`common`,spotId:`ripple`,minCm:20,maxCm:45,hp:130,stamina:90,speed:.7,pull:1,frenzyEvery:12,reward:[55,90],colors:{back:`#2f8f5b`,belly:`#eaf7b8`,fin:`#7cc25a`,mark:`#1b6043`},body:{plan:`fish`,len:2.1,height:.47,width:.17,top:[.1,.52,.86,1,.98,.84,.58,.3,.18],bottom:[.1,.42,.72,.94,1,.88,.56,.27,.17],side:[.18,.66,.95,1,.94,.74,.46,.24,.13],tail:{kind:`fork`,size:.26},dorsal:{kind:`spiky`,h:.15,from:.24,to:.84},pectoral:.2,pattern:`bars`,eye:{s:.14,y:.24,size:.038},mouth:.06,swim:{amp:.36,waves:.95,freq:7.5},gloss:.8,extras:[]},desc:`떼 지어 돌면 바닷속에 보리밭 물결이 인다.`},{id:`duskribbon`,name:`노을리본 장어`,grade:`rare`,spotId:`ripple`,minCm:45,maxCm:90,hp:220,stamina:125,speed:.95,pull:1.4,frenzyEvery:11,reward:[150,220],colors:{back:`#f0563f`,belly:`#ffd9a0`,fin:`#ffb03b`,mark:`#8e2358`},body:{plan:`eel`,len:4.2,height:.072,width:.052,top:[.3,.84,1,.96,.92,.86,.74,.52,.2],bottom:[.3,.86,1,.98,.94,.86,.72,.5,.2],side:[.36,.9,1,.98,.94,.84,.68,.46,.16],tail:{kind:`point`,size:.1},dorsal:{kind:`ribbon`,h:.075,from:.1,to:1},pectoral:.05,pattern:`rings`,eye:{s:.036,y:.3,size:.0115},mouth:.035,swim:{amp:.72,waves:1.7,freq:6.5},gloss:.75,extras:[]},desc:`해 질 녘이면 물 위로 리본을 풀어 노을을 묶어 둔다.`},{id:`oldrock`,name:`갯바위 터줏영감`,grade:`legendary`,spotId:`ripple`,minCm:95,maxCm:170,hp:340,stamina:190,speed:1.1,pull:1.85,frenzyEvery:9,reward:[500,700],colors:{back:`#4c5a63`,belly:`#d6c9a5`,fin:`#6f8a80`,mark:`#e8b84a`},body:{plan:`fish`,len:4,height:.44,width:.3,top:[.24,.62,.92,1,.94,.8,.6,.4,.3],bottom:[.34,.8,.98,1,.92,.76,.54,.36,.28],side:[.42,.86,1,.98,.86,.66,.46,.28,.18],tail:{kind:`fan`,size:.24},dorsal:{kind:`spiky`,h:.17,from:.22,to:.86},pectoral:.24,pattern:`moss`,eye:{s:.15,y:.34,size:.027},mouth:.13,swim:{amp:.3,waves:.9,freq:4.6},gloss:.4,extras:[`beard`,`barnacles`]},desc:`등에 따개비를 인 채 백 년째 같은 바위를 지킨다는 소문.`},{id:`candybar`,name:`사탕줄 나비돔`,grade:`common`,spotId:`coral`,minCm:14,maxCm:30,hp:120,stamina:75,speed:.75,pull:.9,frenzyEvery:12,reward:[60,90],colors:{back:`#ff5b8f`,belly:`#fff3f6`,fin:`#ffc23d`,mark:`#ffffff`},body:{plan:`fish`,len:1.6,height:.68,width:.13,top:[.05,.16,.56,.9,1,.94,.7,.32,.12],bottom:[.05,.16,.5,.84,1,.96,.72,.32,.12],side:[.18,.44,.84,1,.96,.8,.52,.28,.14],tail:{kind:`fan`,size:.2},dorsal:{kind:`sail`,h:.24,from:.34,to:.9},pectoral:.17,pattern:`candy`,eye:{s:.19,y:.08,size:.04},mouth:.05,swim:{amp:.32,waves:.85,freq:8.5},gloss:.7,extras:[`streamers`]},desc:`산호 사이를 뱅글뱅글 돌아 줄무늬가 휘었다.`},{id:`puffbell`,name:`볼빵빵 방울복`,grade:`common`,spotId:`coral`,minCm:16,maxCm:36,hp:140,stamina:95,speed:.6,pull:1.05,frenzyEvery:11,reward:[65,100],colors:{back:`#f2a51f`,belly:`#fffbe6`,fin:`#ff7f50`,mark:`#a65412`},body:{plan:`puffer`,len:1.6,height:.66,width:.62,top:[.2,.6,.86,.98,1,.86,.5,.24,.16],bottom:[.16,.64,.94,1,1,.88,.5,.22,.15],side:[.2,.66,.94,1,.97,.8,.44,.2,.12],tail:{kind:`fan`,size:.18},dorsal:{kind:`soft`,h:.13,from:.7,to:.86},pectoral:.19,pattern:`dots`,eye:{s:.2,y:.42,size:.062},mouth:.04,swim:{amp:.34,waves:.7,freq:10},gloss:.6,extras:[`spikes`]},desc:`삐치면 두 배로 부풀고, 칭찬하면 방울 소리를 낸다.`},{id:`plumechat`,name:`산호깃 재롱치`,grade:`common`,spotId:`coral`,minCm:22,maxCm:48,hp:150,stamina:90,speed:.8,pull:1,frenzyEvery:10,reward:[70,110],colors:{back:`#7a4be0`,belly:`#ffd7ef`,fin:`#ff7ac6`,mark:`#35e0d0`},body:{plan:`fish`,len:2.2,height:.29,width:.16,top:[.1,.56,.9,1,.92,.76,.56,.36,.22],bottom:[.1,.46,.8,.98,1,.84,.58,.34,.2],side:[.2,.68,.95,1,.92,.74,.5,.3,.15],tail:{kind:`moon`,size:.34},dorsal:{kind:`plume`,h:.38,from:.24,to:.8},pectoral:.26,pattern:`line`,eye:{s:.13,y:.2,size:.034},mouth:.05,swim:{amp:.42,waves:1,freq:8},gloss:.85,extras:[`streamers`]},desc:`깃털 지느러미를 흔들며 낚싯줄 앞에서 춤부터 춘다.`},{id:`glasswing`,name:`유리날개 가오리`,grade:`rare`,spotId:`coral`,minCm:60,maxCm:130,hp:245,stamina:140,speed:1,pull:1.45,frenzyEvery:9.5,reward:[210,290],colors:{back:`#3fc9d8`,belly:`#e9ffff`,fin:`#a5f3ee`,mark:`#ff9ad5`},body:{plan:`ray`,len:3.4,height:.12,width:1.12,top:[.3,.72,.98,1,.74,.34,.2,.14,.06],bottom:[.3,.7,.95,1,.7,.32,.19,.13,.06],side:[.08,.3,.72,1,.52,.09,.024,.016,.007],tail:{kind:`point`,size:.12},dorsal:{kind:`none`,h:0,from:0,to:0},pectoral:0,pattern:`veins`,eye:{s:.13,y:.72,size:.022},mouth:.02,swim:{amp:.14,waves:1.2,freq:3.6},gloss:.9,extras:[]},desc:`날개 너머로 산호가 그대로 비쳐 그림자만 헤엄치는 듯하다.`},{id:`rubysail`,name:`홍옥돛 임금치`,grade:`legendary`,spotId:`coral`,minCm:150,maxCm:290,hp:380,stamina:205,speed:1.35,pull:1.9,frenzyEvery:8,reward:[700,950],colors:{back:`#28337f`,belly:`#ffe2c9`,fin:`#ff2f55`,mark:`#ffd23f`},body:{plan:`fish`,len:4.8,height:.19,width:.12,top:[.14,.6,.94,1,.9,.74,.54,.34,.2],bottom:[.12,.54,.88,1,.94,.78,.54,.32,.19],side:[.2,.7,.96,1,.92,.74,.52,.34,.2],tail:{kind:`moon`,size:.3},dorsal:{kind:`greatsail`,h:.3,from:.14,to:.8},pectoral:.17,pattern:`line`,eye:{s:.1,y:.14,size:.02},mouth:.07,swim:{amp:.34,waves:.9,freq:7},gloss:1,extras:[`bill`]},desc:`붉은 돛을 펴면 해협의 물길이 스스로 비켜선다.`},{id:`lampkin`,name:`등불이 초롱치`,grade:`common`,spotId:`abyss`,minCm:18,maxCm:40,hp:145,stamina:90,speed:.75,pull:1,frenzyEvery:11,reward:[80,110],colors:{back:`#3a2f6b`,belly:`#8d7ad6`,fin:`#5a4ba5`,mark:`#ffe66b`},body:{plan:`fish`,len:1.9,height:.6,width:.44,top:[.36,.76,.96,1,.92,.72,.46,.26,.18],bottom:[.5,.92,1,.98,.86,.64,.4,.24,.17],side:[.5,.9,1,.94,.8,.58,.36,.22,.13],tail:{kind:`fan`,size:.22},dorsal:{kind:`soft`,h:.14,from:.6,to:.86},pectoral:.17,pattern:`none`,eye:{s:.17,y:.46,size:.034},mouth:.22,swim:{amp:.36,waves:.8,freq:6.5},gloss:.3,extras:[`lamp`,`teeth`]},desc:`이마의 등불로 길 잃은 새우를 집까지 데려다준다.`},{id:`sawmoray`,name:`톱니턱 심연곰치`,grade:`common`,spotId:`abyss`,minCm:55,maxCm:110,hp:160,stamina:100,speed:.85,pull:1.1,frenzyEvery:10,reward:[85,115],colors:{back:`#235d5a`,belly:`#b9e08d`,fin:`#2f8d78`,mark:`#d8f36a`},body:{plan:`eel`,len:3.9,height:.125,width:.088,top:[.3,.74,1,.98,.92,.84,.7,.46,.16],bottom:[.32,.78,.98,1,.94,.84,.68,.44,.15],side:[.42,.86,1,.98,.92,.8,.62,.4,.13],tail:{kind:`point`,size:.09},dorsal:{kind:`ribbon`,h:.055,from:.16,to:1},pectoral:0,pattern:`spots`,eye:{s:.052,y:.4,size:.0115},mouth:.1,swim:{amp:.66,waves:1.45,freq:5.6},gloss:.5,extras:[`teeth`]},desc:`턱에서 톱질 소리가 나지만 사실은 이갈이 중이다.`},{id:`ironscale`,name:`무쇠비늘 볼치`,grade:`common`,spotId:`abyss`,minCm:28,maxCm:60,hp:180,stamina:115,speed:.7,pull:1.15,frenzyEvery:11,reward:[90,120],colors:{back:`#4a5570`,belly:`#b9c4d8`,fin:`#77839f`,mark:`#ff7a3d`},body:{plan:`fish`,len:2.4,height:.38,width:.22,top:[.2,.66,.94,1,.95,.8,.56,.34,.22],bottom:[.26,.7,.96,1,.92,.74,.5,.3,.2],side:[.3,.8,1,.98,.88,.68,.44,.27,.16],tail:{kind:`moon`,size:.24},dorsal:{kind:`spiky`,h:.12,from:.28,to:.8},pectoral:.17,pattern:`plates`,eye:{s:.13,y:.24,size:.03},mouth:.08,swim:{amp:.3,waves:.85,freq:6.2},gloss:1,extras:[]},desc:`비늘끼리 부딪히면 대장간 소리가 바닥까지 울린다.`},{id:`boltshark`,name:`벼락무늬 상어`,grade:`rare`,spotId:`abyss`,minCm:140,maxCm:260,hp:275,stamina:155,speed:1.15,pull:1.5,frenzyEvery:8.5,reward:[270,350],colors:{back:`#2c4a8a`,belly:`#e3ecff`,fin:`#23386b`,mark:`#ffe14a`},body:{plan:`fish`,len:4.6,height:.2,width:.18,top:[.16,.6,.88,1,.98,.8,.54,.32,.22],bottom:[.08,.42,.82,1,.96,.76,.5,.3,.2],side:[.24,.78,.98,1,.92,.72,.46,.27,.17],tail:{kind:`shark`,size:.27},dorsal:{kind:`shark`,h:.17,from:.4,to:.56},pectoral:.24,pattern:`bolt`,eye:{s:.12,y:.12,size:.015},mouth:.1,swim:{amp:.4,waves:.95,freq:5.4},gloss:.45,extras:[`teeth`,`gills`]},desc:`폭풍 치는 날 태어나 옆구리에 첫 벼락을 새겼다.`},{id:`stormwyrm`,name:`해룡 너울마루`,grade:`legendary`,spotId:`abyss`,minCm:320,maxCm:620,hp:420,stamina:230,speed:1.4,pull:2,frenzyEvery:7.5,reward:[900,1200],colors:{back:`#1c6f8c`,belly:`#c9fff1`,fin:`#37f0d0`,mark:`#ffd23f`},body:{plan:`dragon`,len:9,height:.082,width:.07,top:[.42,1,.8,.94,.98,.9,.72,.46,.14],bottom:[.38,.86,.76,.96,1,.92,.72,.44,.13],side:[.46,1,.74,.94,1,.9,.7,.42,.12],tail:{kind:`plume`,size:.14},dorsal:{kind:`mane`,h:.075,from:.07,to:.98},pectoral:.13,pattern:`plates`,eye:{s:.066,y:.42,size:.0105},mouth:.085,swim:{amp:.78,waves:1.8,freq:3.8},gloss:.9,extras:[`horns`,`whiskers`,`beard`,`teeth`]},desc:`숨을 고르면 너울이 일고, 뒤척이면 폭풍이 된다.`}],u=e=>l.find(t=>t.id===e),d=e=>l.filter(t=>t.spotId===e);function f(e,t,n=20){let r=t()**tc(1.8-n/32,.55,1.6);return Math.round((e.minCm+(e.maxCm-e.minCm)*r)*10)/10}var p=1.1,m=1.1;function h(e,t,n=!1,r=!1){let i=tc((t-e.minCm)/(e.maxCm-e.minCm),0,1),a=e.reward[0]+(e.reward[1]-e.reward[0])*i;return Math.round(a*(n?p:1)*(r?m:1))}var g=[{id:`typhoon`,name:`태풍의 강태공`,short:`강태공`,role:`파워`,skill:`태풍 끌어올리기`,effect:`거리 28% 회수, HP 10% 감소, 1.5초 기절`,cd:16,mana:30,color:`#2ff0c8`,deep:`#06404a`,pull:.28,comboPull:.1,hpCut:.1,stun:1.5,fx:{kind:`vortex`,duration:2.6,shake:.5,zoom:.35,flash:`#8dffe6`}},{id:`frost`,name:`빙결의 서하`,short:`서하`,role:`제어`,skill:`빙결 결계`,effect:`5초 동안 도주·폭주·텐션 상승 정지`,cd:20,mana:35,color:`#8fe0ff`,deep:`#152c6e`,freeze:5,counterMana:20,fx:{kind:`crystal`,duration:2.2,shake:.35,zoom:.45,flash:`#d8f6ff`}},{id:`thunder`,name:`번개의 하루`,short:`하루`,role:`연타·치명`,skill:`뇌전 쇼크`,effect:`HP 90 피해, 텐션 즉시 안정화`,cd:18,mana:30,color:`#ffd84a`,deep:`#4a1f78`,damage:90,stun:.5,fx:{kind:`bolt`,duration:1.7,shake:.7,zoom:.3,flash:`#fff6c2`}}],_=[{id:`rod`,name:`낚싯대`,desc:`멀리 던질수록 큰 녀석이 물어요.`,costs:[200,450,900,1700,3e3]},{id:`line`,name:`줄`,desc:`안전 구간이 넓어지고 덜 끊어져요.`,costs:[250,500,1e3,1900,3200]},{id:`reel`,name:`릴`,desc:`같은 시간에 더 많이 감아요.`,costs:[300,600,1100,2e3,3500]}];function v({rod:e=0,line:t=0,reel:n=0}={}){return{castMul:1+e*.06,perfectHalf:.07+e*.01,safeLow:35-t*2,safeHigh:80+t*2,tensionMul:1-t*.04,reelSpeed:1.1*(1+n*.1)}}var y=e=>`${Math.round(e*100)}%`;function b(e,t){let n=v({[e]:t});return e===`rod`?`캐스팅 거리 ${y(n.castMul)} · 퍼펙트 폭 ${y(n.perfectHalf*2)}`:e===`line`?`안전 구간 ${n.safeLow}~${n.safeHigh} · 텐션 상승 ${y(n.tensionMul)}`:`감는 속도 ${n.reelSpeed.toFixed(2)}m/s`}var x=(e,t)=>_.find(t=>t.id===e)?.costs[t]??null,S=`cast-strike.save.v2`,C=2;function w(){return{v:C,gold:50,dex:{},upgrades:{rod:0,line:0,reel:0},unlocked:[a[0].id],muted:!1,stats:{caught:0,attempts:0}}}var T=(e,t)=>typeof e==`number`&&Number.isFinite(e)&&e>=0?Math.floor(e):t;function E(e,t=C){let n;try{n=JSON.parse(e??``)}catch{return null}if(!n||typeof n!=`object`||n.v!==t)return null;let r=w();r.gold=T(n.gold,r.gold),r.muted=n.muted===!0;for(let e of Object.keys(r.upgrades))r.upgrades[e]=Math.min(5,T(n.upgrades?.[e],0));if(Array.isArray(n.unlocked)){let e=n.unlocked;r.unlocked=a.filter((t,n)=>n===0||e.includes(t.id)).map(e=>e.id)}for(let e of l){let t=n.dex?.[e.id];t&&T(t.count,0)>0&&(r.dex[e.id]={count:T(t.count,1),maxCm:Number.isFinite(t.maxCm)&&t.maxCm>0?t.maxCm:e.minCm})}return r.stats.caught=T(n.stats?.caught,0),r.stats.attempts=T(n.stats?.attempts,0),r}function D(e,t){try{return e.setItem(S,JSON.stringify(t)),!0}catch{return!1}}function O(e,t){let n=t?d(t):l,r=n.filter(t=>e.dex[t.id]).length;return{found:r,total:n.length,pct:Math.round(r/n.length*100)}}var k={gaugePeriod:1.1,goodHalf:.24,castMul:{perfect:1,good:.85,miss:.6},castMana:{perfect:15,good:8,miss:0},hookMana:10,manaRegen:1.6,manaSafe:1.4,manaStart:50,comboMana:10,flyTime:1.1,waitMin:1.2,waitMax:3.5,nibbleTime:.7,biteWindow:1,failTime:1.8,tensionStart:50,snapAt:100,slackBelow:15,slackTime:1.2,rise:19,fall:12,resistPull:.35,sweetMid:60,sweetHalf:5,sweetFrenzyHalf:2.5,sweetRise:.55,sweetDamage:1.25,reelDamage:4,resistDamage:2,exhaustedReel:2.4,exhaustedDrift:1.2,frenzyWarn:1.2,frenzyMin:2,frenzyMax:3,frenzyRise:2,counterWindow:{common:1.05,rare:.95,legendary:.85},counterStun:.8,counterHp:.08,counterMana:12,counterFailDist:2,counterFailTension:14,jumpTime:1.7,jumpMin:7,jumpMax:12,jumpLandTension:7,cutin:.6,slowmo:.4,slowScale:.25,comboShow:2.4},A=e=>.4+.6*e,j=(e,t)=>e-t>1e-6?e-t:0,e=class{save;rng;emit;persist;spot=a[0];mode=`idle`;under=!1;time=0;gaugeT=0;mana=k.manaStart;cds=g.map(()=>0);slowLeft=0;input={reel:!1,pull:0};result=null;failReason=null;failLeft=0;fish=null;nextFish=null;quality=null;castDistance=0;distance=0;tension=0;slackT=0;freezeLeft=0;stunLeft=0;stunBy=null;frenzyLeft=0;warnLeft=0;frenzyIn=0;counterLeft=0;jumpT=null;jumpIn=0;combo=null;comboLabel=``;comboLeft=0;flyLeft=0;biteIn=0;biteLeft=0;nibbling=!1;constructor({save:e,rng:t=Math.random,onEvent:n=()=>{},persist:r=()=>{}}){this.save=e,this.rng=t,this.emit=n,this.persist=r,this.enter(a[0].id)}enter(e){this.spot=o(e)??a[0],this.time=0,this.gaugeT=0,this.mana=k.manaStart,this.cds=g.map(()=>0),this.slowLeft=0,this.input={reel:!1,pull:0},this.toIdle()}clearFight(){this.fish=null,this.nextFish=null,this.quality=null,this.castDistance=this.distance=this.tension=this.slackT=0,this.freezeLeft=this.stunLeft=this.frenzyLeft=this.warnLeft=this.counterLeft=0,this.stunBy=null,this.jumpT=null,this.combo=null}get gear(){return v(this.save.upgrades)}get safeCenter(){let e=this.gear;return(e.safeLow+e.safeHigh)/2}get sweet(){let e=this.frenzy?k.sweetFrenzyHalf:k.sweetHalf;return[k.sweetMid-e,k.sweetMid+e]}get inSweet(){let[e,t]=this.sweet;return this.mode===`reeling`&&this.input.reel&&this.tension>=e&&this.tension<=t}get held(){return this.freezeLeft>0||this.stunLeft>0}get frenzy(){return this.frenzyLeft>0}get exhausted(){return this.fish!==null&&this.fish.hp<=0}get hpRatio(){return this.fish?this.fish.hp/this.fish.maxHp:1}get airborne(){return this.jumpT!==null&&this.jumpT>.2&&this.jumpT<.8}get resisting(){return this.fish!==null&&this.fish.dir!==0&&this.input.pull===-this.fish.dir}get timeScale(){return this.slowLeft>0?k.slowScale:1}get gaugePos(){return function(e){let t=e/k.gaugePeriod%1;return t<.5?t*2:2-t*2}(this.gaugeT)}startCast(){return this.mode===`failed`&&this.toIdle(),this.mode===`idle`&&(this.mode=`casting`,this.gaugeT=0,this.emit(`castStart`),!0)}stopCast(){if(this.mode!==`casting`)return null;let e=function(e,t){let n=Math.abs(e-.5);return n<=t?`perfect`:n<=k.goodHalf?`good`:`miss`}(this.gaugePos,this.gear.perfectHalf);return this.castWith(e),e}castWith(e){this.clearFight(),this.under=!1,this.quality=e,this.castDistance=this.spot.castBase*this.gear.castMul*k.castMul[e],this.distance=this.castDistance,this.addMana(k.castMana[e]),this.nextFish=function(e,t){let n=t(),r=n<s.legendary.weight?`legendary`:n<s.legendary.weight+s.rare.weight?`rare`:`common`;return((e,t)=>t[Math.min(t.length-1,Math.floor(e()*t.length))])(t,d(e).filter(e=>e.grade===r))}(this.spot.id,this.rng),this.mode=`waiting`,this.flyLeft=k.flyTime,this.biteIn=W(this.rng,k.waitMin,k.waitMax),this.nibbling=!1,this.save.stats.attempts+=1,this.persist(),this.emit(`cast`,{quality:e})}startBite(){this.mode=`bite`,this.flyLeft=0,this.biteLeft=k.biteWindow,this.emit(`bite`)}hook(){if(this.mode===`waiting`)return this.flyLeft<=0&&this.fail(`early`),!1;if(this.mode!==`bite`||!this.nextFish)return!1;this.mode=`reeling`,this.under=!0;let e=this.setFish(this.nextFish);return this.tension=k.tensionStart,this.addMana(k.hookMana),this.emit(`hook`,{fish:e}),!0}setFish(e){return this.fish={def:e,hp:e.hp,maxHp:e.hp,dir:0,runLeft:1.1},this.counterLeft=0,this.jumpT=null,this.frenzyIn=this.frenzyGap()*.6,this.jumpIn=W(this.rng,k.jumpMin,k.jumpMax)*.6,this.fish}frenzyGap(){return(this.fish?.def.frenzyEvery??10)/this.spot.frenzyMul}addMana(e){this.mana=tc(this.mana+e,0,100)}center(e){this.tension+=(this.safeCenter-this.tension)*e}damage(e){let t=this.fish;!t||t.hp<=0||(t.hp=Math.max(0,t.hp-e),t.hp>0||(t.dir=0,this.counterLeft=0,this.endFrenzy(),this.emit(`exhausted`)))}pull(e){e!==this.input.pull&&(this.input.pull=e,e!==0&&this.counterLeft>0&&this.fish&&this.resolveCounter(e===-this.fish.dir?`good`:`wrong`))}startDash(e){let t=this.fish;t&&e!==0&&(t.dir=e,this.counterLeft=k.counterWindow[t.def.grade],t.runLeft=this.counterLeft+.6,this.emit(`dash`,{dir:e}))}resolveCounter(e){let t=this.fish;if(!t)return;let n=t.dir;this.counterLeft=0,e===`good`?(this.stunLeft=Math.max(this.stunLeft,k.counterStun),this.stunBy=`counter`,t.dir=0,this.addMana(k.counterMana),this.center(.5),this.damage(t.maxHp*k.counterHp)):(this.distance=this.capDistance(this.distance+k.counterFailDist),this.tension=Math.max(this.tension,Math.min(97,this.tension+k.counterFailTension)),t.runLeft=1.2),this.emit(`counter`,{good:e===`good`,why:e,dir:n})}capDistance(e){return tc(e,0,this.castDistance+12)}startJump(){this.fish&&this.jumpT===null&&(this.jumpT=0,this.counterLeft=0,this.fish.dir=0,this.emit(`jump`))}stepJump(e){let t=this.fish;if(this.jumpT!==null){let n=this.jumpT;this.jumpT+=e/k.jumpTime,n<.8&&this.jumpT>=.8&&(!this.held&&t.hp>0&&(this.tension=Math.min(97,this.tension+k.jumpLandTension)),this.emit(`jumpLand`)),this.jumpT>=1&&(this.jumpT=null,this.jumpIn=W(this.rng,k.jumpMin,k.jumpMax),t.runLeft=.7)}else this.held||t.hp<=0||(this.jumpIn-=e*A(this.hpRatio),this.jumpIn<=0&&this.counterLeft<=0&&this.distance>3&&this.startJump())}useSkill(e,t=!1){let n=g[e];if(!n)return{ok:!1,reason:`unknown`};let r=this.fish;if(this.mode!==`reeling`||!r)return{ok:!1,reason:`mode`};if(!t){if(this.cds[e]>0)return{ok:!1,reason:`cooldown`,left:this.cds[e]};if(this.mana<n.mana)return{ok:!1,reason:`mana`,need:n.mana-this.mana};this.mana-=n.mana}this.cds[e]=n.cd,this.slowLeft=k.cutin+k.slowmo;let i=null,a=``;return n.id===`typhoon`?(this.held&&(i=`pull`,a=`${this.freezeLeft>0?`빙결`:this.stunBy===`thunder`?`번개`:this.stunBy===`counter`?`카운터`:`기절`} → 태풍 콤보!`,this.addMana(k.comboMana)),this.distance=Math.max(0,this.distance*(1-n.pull-(i?n.comboPull:0))),this.center(.75),this.stun(n.stun,n.id),this.endFrenzy(),this.damage(r.maxHp*n.hpCut)):n.id===`frost`?((this.frenzy||this.warnLeft>0)&&(i=`counter`,a=`폭주 → 빙결 카운터!`,this.addMana(n.counterMana),this.center(1)),this.freezeLeft=n.freeze,this.endFrenzy()):(this.center(1),this.stun(n.stun,n.id),this.damage(n.damage)),r.dir=0,this.counterLeft=0,this.slackT=0,i&&(this.combo=i,this.comboLabel=a,this.comboLeft=k.comboShow),this.emit(`skill`,{i:e,id:n.id,combo:i,label:a}),{ok:!0,combo:i}}stun(e,t){e>=this.stunLeft&&(this.stunLeft=e,this.stunBy=t)}startFrenzy(){this.fish&&(this.warnLeft=0,this.frenzyLeft=W(this.rng,k.frenzyMin,k.frenzyMax),this.fish.runLeft=0,this.counterLeft=0,this.emit(`frenzyStart`))}endFrenzy(){!this.frenzy&&this.warnLeft<=0||(this.frenzyLeft=0,this.warnLeft=0,this.frenzyIn=this.frenzyGap(),this.emit(`frenzyEnd`))}stepFrenzy(e){if(this.exhausted)return this.endFrenzy();this.frenzy?this.frenzyLeft<=e?(this.endFrenzy(),this.jumpT===null&&this.distance>3&&this.rng()<.6&&this.startJump()):this.frenzyLeft-=e:this.warnLeft>0?this.warnLeft<=e?this.startFrenzy():this.warnLeft-=e:this.jumpT===null&&(this.frenzyIn-=e*A(this.hpRatio),this.frenzyIn<=0&&(this.warnLeft=k.frenzyWarn,this.emit(`frenzyWarn`)))}stepDir(e){let t=this.fish;if(this.held||t.hp<=0||this.jumpT!==null)t.dir=0,t.runLeft=.4;else if(this.counterLeft>0&&(this.counterLeft=j(this.counterLeft,e),this.counterLeft===0&&this.input.pull!==-t.dir&&this.resolveCounter(`miss`)),t.runLeft-=e,!(t.runLeft>0)){if(this.frenzy)t.dir=t.dir?-t.dir:this.rng()<.5?-1:1,t.runLeft=W(this.rng,.6,1);else if(t.dir)t.dir=0,t.runLeft=W(this.rng,.6,1.5);else{let e=this.rng()<.5?-1:1;if(this.warnLeft<=0&&this.rng()<.6)return this.startDash(e);t.dir=e,t.runLeft=W(this.rng,1.2,2.3)}}}stepReeling(e){let t=this.fish,n=this.gear,r=this.held;r||this.stepFrenzy(e),this.stepDir(e),this.stepJump(e);let i=this.input.reel,a=t.dir!==0,o=this.frenzy&&!r,s=this.resisting,c=this.inSweet,l=this.hpRatio;this.distance=this.capDistance(this.distance+function(e){if(e.hpRatio<=0)return-e.reelSpeed*(e.reel?k.exhaustedReel:k.exhaustedDrift);let t=0;return e.reel&&(t-=e.reelSpeed*(e.running&&!e.resisting?.7:1)),e.running&&(t+=e.resisting?-k.resistPull:e.speed*A(e.hpRatio)*(e.frenzy?1.6:e.dashing?1.4:1)),t}({reel:i,resisting:s,running:a,frenzy:o,dashing:this.counterLeft>0,hpRatio:l,speed:t.def.speed,reelSpeed:n.reelSpeed})*e),this.tension=tc(this.tension+function(e){if(e.hpRatio<=0)return(e.center-e.tension)*2;if(e.held)return e.reel?0:-k.fall*.4;let t=e.pull*A(e.hpRatio),n=k.rise*t*e.sens*(e.frenzy?k.frenzyRise:1)*(e.sweet?k.sweetRise:1);if(e.resisting)return(e.center-e.tension)*.9+(e.reel?n*.4:0);if(e.airborne)return(e.reel?n*.5:-k.fall*.5)+30*Math.sin((e.t??0)*9);let r=e.running?7*t+40*Math.sin((e.t??0)*8):0;return(e.reel?n:-k.fall)+r}({reel:i,held:r,resisting:s,running:a,frenzy:o,sweet:c,airborne:this.airborne,hpRatio:l,pull:t.def.pull,sens:this.spot.tensionMul*n.tensionMul,tension:this.tension,center:this.safeCenter,t:this.time})*e,0,100);let u=(i?k.reelDamage*(c?k.sweetDamage:1):0)+(s?k.resistDamage:0);if(u>0&&this.damage(u*t.maxHp/t.def.stamina*e),this.freezeLeft=j(this.freezeLeft,e),this.stunLeft=j(this.stunLeft,e),this.stunLeft===0&&(this.stunBy=null),this.tension>=n.safeLow&&this.tension<=n.safeHigh&&this.addMana(k.manaSafe*e),this.distance<=0)return this.catchFish();if(this.tension>=k.snapAt)return this.fail(`snap`);this.slackT=this.tension<k.slackBelow&&!r&&t.hp>0&&this.jumpT===null?this.slackT+e:0,this.slackT>=k.slackTime&&this.fail(`escape`)}fail(e){let t=this.fish;this.clearFight(),this.mode=`failed`,this.failReason=e,this.failLeft=k.failTime,this.emit(`fail`,{reason:e,fish:t})}catchFish(e){if(!this.fish)return;let t=u(this.fish.def.id),n=e??f(t,this.rng,this.castDistance),r=this.quality===`perfect`,i=this.exhausted,a=h(t,n,r,i);this.save.gold+=a,this.result={fish:t,size:n,gold:a,perfect:r,exhausted:i,...function(e,t,n){let r=e.dex[t],i=!r,a=!!r&&n>r.maxCm;return e.dex[t]={count:(r?.count??0)+1,maxCm:Math.max(r?.maxCm??0,n)},e.stats.caught+=1,{isNew:i,isRecord:a}}(this.save,t.id,n)},this.distance=0,this.fish.dir=0,this.freezeLeft=this.stunLeft=this.frenzyLeft=this.warnLeft=this.counterLeft=0,this.jumpT=null,this.mode=`result`,this.persist(),this.emit(`catch`,this.result)}toIdle(){this.clearFight(),this.under=!1,this.result=null,this.failReason=null,this.mode=`idle`}update(e){let t=this.timeScale;this.slowLeft=j(this.slowLeft,e),this.step(e*t)}tick(e){let t=1/60;for(let n=e;n>1e-9;n-=t)this.step(Math.min(t,n));this.slowLeft=j(this.slowLeft,e)}step(e){this.time+=e,this.addMana(k.manaRegen*e);for(let t=0;t<this.cds.length;t++)this.cds[t]=j(this.cds[t],e);this.combo&&(this.comboLeft=j(this.comboLeft,e))===0&&(this.combo=null),this.mode===`casting`?this.gaugeT+=e:this.mode===`waiting`?this.stepWaiting(e):this.mode===`bite`?(this.biteLeft=j(this.biteLeft,e),this.biteLeft===0&&this.fail(`late`)):this.mode===`reeling`?this.stepReeling(e):this.mode===`failed`&&(this.failLeft=j(this.failLeft,e),this.failLeft===0&&this.toIdle())}stepWaiting(e){this.flyLeft>0?(this.flyLeft=j(this.flyLeft,e),this.flyLeft===0&&this.emit(`splash`)):(this.biteIn=j(this.biteIn,e),!this.nibbling&&this.biteIn<=k.nibbleTime&&(this.nibbling=!0,this.emit(`nibble`)),this.biteIn===0&&this.startBite())}},N=[`title`,`surface`,`underwater`,`showcase`],ee=1e3,te=1001,ne=1002,re=1003,ie=1004,ae=1005,oe=1006,se=1007,ce=1008,le=1009,ue=1010,de=1011,fe=1012,pe=1013,me=1014,he=1015,ge=1016,_e=1017,ve=1018,ye=1020,be=35902,xe=35899,Se=1021,Ce=1022,we=1023,Te=1026,Ee=1027,et=1028,tt=1029,nt=1030,rt=1031,it=1033,at=33776,ot=33777,st=33778,ct=33779,lt=35840,ut=35841,dt=35842,P=35843,ft=36196,pt=37492,mt=37496,F=37488,ht=37489,I=37490,L=37491,gt=37808,_t=37809,vt=37810,yt=37811,bt=37812,xt=37813,St=37814,Ct=37815,wt=37816,Tt=37817,Et=37818,en=37819,tn=37820,nn=37821,rn=36492,an=36494,on=36495,sn=36283,cn=36284,ln=36285,un=36286,dn=2300,fn=2301,pn=2302,mn=2303,hn=2400,gn=2401,_n=2402,vn=3200,yn=`srgb`,bn=`srgb-linear`,xn=`linear`,Sn=`srgb`,Cn=7680,wn=35044,Tn=35048,En=2e3;function er(e){return document.createElement(e)}var tr={};function nr(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function rr(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function R(...e){e=rr(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function z(...e){e=rr(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function ir(...e){let t=e.join(` `);t in tr||(tr[t]=!0,R(...e))}var ar={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},or=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},sr=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),cr=Math.PI/180,lr=180/Math.PI;function ur(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(sr[e&255]+sr[e>>8&255]+sr[e>>16&255]+sr[e>>24&255]+`-`+sr[t&255]+sr[t>>8&255]+`-`+sr[t>>16&15|64]+sr[t>>24&255]+`-`+sr[n&63|128]+sr[n>>8&255]+`-`+sr[n>>16&255]+sr[n>>24&255]+sr[r&255]+sr[r>>8&255]+sr[r>>16&255]+sr[r>>24&255]).toLowerCase()}function B(e,t,n){return Math.max(t,Math.min(n,e))}function dr(e,t,n){return(1-n)*e+n*t}function fr(e){return 2**Math.floor(Math.log2(e))}function pr(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}var V=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=B(this.x,e.x,t.x),this.y=B(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=B(this.x,e,t),this.y=B(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(B(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(B(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},mr=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:R(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(B(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(gr.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(gr.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=B(this.x,e.x,t.x),this.y=B(this.y,e.y,t.y),this.z=B(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=B(this.x,e,t),this.y=B(this.y,e,t),this.z=B(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(B(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return hr.copy(this).projectOnVector(e),this.sub(hr)}reflect(e){return this.sub(hr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(B(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},hr=new H,gr=new mr,U=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return ir(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(_r.makeScale(e,t)),this}rotate(e){return ir(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(_r.makeRotation(-e)),this}translate(e,t){return ir(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(_r.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},_r=new U,vr=new U().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yr=new U().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),br=function(){let e={enabled:!0,workingColorSpace:bn,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=xr(e.r),e.g=xr(e.g),e.b=xr(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Sr(e.r),e.g=Sr(e.g),e.b=Sr(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?xn:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[bn]:{primaries:t,whitePoint:r,transfer:xn,toXYZ:vr,fromXYZ:yr,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:yn},outputColorSpaceConfig:{drawingBufferColorSpace:yn}},[yn]:{primaries:t,whitePoint:r,transfer:Sn,toXYZ:vr,fromXYZ:yr,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:yn}}}),e}();function xr(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Sr(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Cr,wr=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Cr===void 0&&(Cr=er(`canvas`)),Cr.width=e.width,Cr.height=e.height;let t=Cr.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Cr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=er(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=xr(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(xr(t[e]/255)*255):t[e]=xr(t[e]);return{data:t,width:e.width,height:e.height}}return R(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Tr=0,Er=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Tr++}),this.uuid=ur(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(ei(r[t].image)):e.push(ei(r[t]))}else e=ei(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function ei(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?wr.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(R(`Texture: Unable to serialize Texture.`),{})}var ti=0,ni=new H,ri=class e extends or{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=te,i=te,a=oe,o=ce,s=we,c=le,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ti++}),this.uuid=ur(),this.name=``,this.source=new Er(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new V(0,0),this.repeat=new V(1,1),this.center=new V(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new U,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ni).x}get height(){return this.source.getSize(ni).y}get depth(){return this.source.getSize(ni).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){R(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ee:e.x-=Math.floor(e.x);break;case te:e.x=e.x<0?0:1;break;case ne:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case ee:e.y-=Math.floor(e.y);break;case te:e.y=e.y<0?0:1;break;case ne:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ri.DEFAULT_IMAGE=null,ri.DEFAULT_MAPPING=300,ri.DEFAULT_ANISOTROPY=1;var ii=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=B(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=B(this.x,e.x,t.x),this.y=B(this.y,e.y,t.y),this.z=B(this.z,e.z,t.z),this.w=B(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=B(this.x,e,t),this.y=B(this.y,e,t),this.z=B(this.z,e,t),this.w=B(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(B(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ai=class extends or{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:oe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ii(0,0,e,t),this.scissorTest=!1,this.viewport=new ii(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new ri({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:oe,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Er(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},oi=class extends ai{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},si=class extends ri{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=re,this.minFilter=re,this.wrapR=te,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},t=class extends ri{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=re,this.minFilter=re,this.wrapR=te,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},ci=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/li.setFromMatrixColumn(e,0).length(),i=1/li.setFromMatrixColumn(e,1).length(),a=1/li.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(di,e,fi)}lookAt(e,t,n){let r=this.elements;return hi.subVectors(e,t),hi.lengthSq()===0&&(hi.z=1),hi.normalize(),pi.crossVectors(n,hi),pi.lengthSq()===0&&(Math.abs(n.z)===1?hi.x+=1e-4:hi.z+=1e-4,hi.normalize(),pi.crossVectors(n,hi)),pi.normalize(),mi.crossVectors(hi,pi),r[0]=pi.x,r[4]=mi.x,r[8]=hi.x,r[1]=pi.y,r[5]=mi.y,r[9]=hi.y,r[2]=pi.z,r[6]=mi.z,r[10]=hi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],ee=r[7],te=r[11],ne=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*ee,i[8]=a*C+o*D+s*j+c*te,i[12]=a*w+o*O+s*M+c*ne,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*ee,i[9]=l*C+u*D+d*j+f*te,i[13]=l*w+u*O+d*M+f*ne,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*ee,i[10]=p*C+m*D+h*j+g*te,i[14]=p*w+m*O+h*M+g*ne,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*ee,i[11]=_*C+v*D+y*j+b*te,i[15]=_*w+v*O+y*M+b*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=li.set(r[0],r[1],r[2]).length(),o=li.set(r[4],r[5],r[6]).length(),s=li.set(r[8],r[9],r[10]).length();i<0&&(a=-a),ui.copy(this);let c=1/a,l=1/o,u=1/s;return ui.elements[0]*=c,ui.elements[1]*=c,ui.elements[2]*=c,ui.elements[4]*=l,ui.elements[5]*=l,ui.elements[6]*=l,ui.elements[8]*=u,ui.elements[9]*=u,ui.elements[10]*=u,t.setFromRotationMatrix(ui),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=En,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=En,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},li=new H,ui=new ci,di=new H(0,0,0),fi=new H(1,1,1),pi=new H,mi=new H,hi=new H,gi=new ci,_i=new mr,vi=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(B(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-B(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(B(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-B(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(B(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-B(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:R(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return gi.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gi,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _i.setFromEuler(this),this.setFromQuaternion(_i,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vi.DEFAULT_ORDER=`XYZ`;var yi=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},bi=0,xi=new H,Si=new mr,Ci=new ci,wi=new H,Ti=new H,Ei=new H,ea=new mr,ta=new H(1,0,0),na=new H(0,1,0),ra=new H(0,0,1),ia={type:`added`},aa={type:`removed`},oa={type:`childadded`,child:null},sa={type:`childremoved`,child:null},ca=!0,la=!0,ua=class e extends or{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bi++}),this.uuid=ur(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new H,n=new vi,r=new mr,i=new H(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ci},normalMatrix:{value:new U}}),this.matrix=new ci,this.matrixWorld=new ci,this.matrixAutoUpdate=ca,this.matrixWorldAutoUpdate=la,this.matrixWorldNeedsUpdate=!1,this.layers=new yi,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Si.setFromAxisAngle(e,t),this.quaternion.multiply(Si),this}rotateOnWorldAxis(e,t){return Si.setFromAxisAngle(e,t),this.quaternion.premultiply(Si),this}rotateX(e){return this.rotateOnAxis(ta,e)}rotateY(e){return this.rotateOnAxis(na,e)}rotateZ(e){return this.rotateOnAxis(ra,e)}translateOnAxis(e,t){return xi.copy(e).applyQuaternion(this.quaternion),this.position.add(xi.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ta,e)}translateY(e){return this.translateOnAxis(na,e)}translateZ(e){return this.translateOnAxis(ra,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ci.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?wi.copy(e):wi.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Ti.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ci.lookAt(Ti,wi,this.up):Ci.lookAt(wi,Ti,this.up),this.quaternion.setFromRotationMatrix(Ci),r&&(Ci.extractRotation(r.matrixWorld),Si.setFromRotationMatrix(Ci),this.quaternion.premultiply(Si.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?z(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ia),oa.child=e,this.dispatchEvent(oa),oa.child=null):z(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(aa),sa.child=e,this.dispatchEvent(sa),sa.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ci.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ci.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ci),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ia),oa.child=e,this.dispatchEvent(oa),oa.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ti,e,Ei),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ti,ea,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ir(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ca}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ir(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ca=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ir(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),la}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ir(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),la=e}};ua.DEFAULT_UP=new H(0,1,0);var da=class extends ua{constructor(){super(),this.isGroup=!0,this.type=`Group`}},fa={type:`move`},pa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new da,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new da,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new da,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(fa)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new da;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ma={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},ha={h:0,s:0,l:0},ga={h:0,s:0,l:0};function _a(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var G=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=yn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,br.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=br.workingColorSpace){return this.r=e,this.g=t,this.b=n,br.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=br.workingColorSpace){if(e=function(e,t){return(e%t+t)%t}(e,1),t=B(t,0,1),n=B(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=_a(i,r,e+1/3),this.g=_a(i,r,e),this.b=_a(i,r,e-1/3)}return br.colorSpaceToWorking(this,r),this}setStyle(e,t=yn){function n(t){t!==void 0&&parseFloat(t)<1&&R(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:R(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);R(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=yn){let n=ma[e.toLowerCase()];return n===void 0?R(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xr(e.r),this.g=xr(e.g),this.b=xr(e.b),this}copyLinearToSRGB(e){return this.r=Sr(e.r),this.g=Sr(e.g),this.b=Sr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=yn){return br.workingToColorSpace(va.copy(this),e),Math.round(B(va.r*255,0,255))*65536+Math.round(B(va.g*255,0,255))*256+Math.round(B(va.b*255,0,255))}getHexString(e=yn){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=br.workingColorSpace){br.workingToColorSpace(va.copy(this),t);let n=va.r,r=va.g,i=va.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=br.workingColorSpace){return br.workingToColorSpace(va.copy(this),t),e.r=va.r,e.g=va.g,e.b=va.b,e}getStyle(e=yn){br.workingToColorSpace(va.copy(this),e);let t=va.r,n=va.g,r=va.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(ha),this.setHSL(ha.h+e,ha.s+t,ha.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ha),e.getHSL(ga),ha.s===0&&(ha.h=ga.h),ga.s===0&&(ga.h=ha.h);let n=dr(ha.h,ga.h,t),r=dr(ha.s,ga.s,t),i=dr(ha.l,ga.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},va=new G;G.NAMES=ma;var ya=class extends ua{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vi,this.environmentIntensity=1,this.environmentRotation=new vi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ba=new H,xa=new H,Sa=new H,Ca=new H,wa=new H,Ta=new H,Ea=new H,eo=new H,to=new H,no=new H,ro=new ii,io=new ii,ao=new ii,oo=class e{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ba.subVectors(e,t),r.cross(ba);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){ba.subVectors(r,t),xa.subVectors(n,t),Sa.subVectors(e,t);let a=ba.dot(ba),o=ba.dot(xa),s=ba.dot(Sa),c=xa.dot(xa),l=xa.dot(Sa),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Ca)!==null&&Ca.x>=0&&Ca.y>=0&&Ca.x+Ca.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Ca)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Ca.x),s.addScaledVector(a,Ca.y),s.addScaledVector(o,Ca.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ro.setScalar(0),io.setScalar(0),ao.setScalar(0),ro.fromBufferAttribute(e,t),io.fromBufferAttribute(e,n),ao.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ro,i.x),a.addScaledVector(io,i.y),a.addScaledVector(ao,i.z),a}static isFrontFacing(e,t,n,r){return ba.subVectors(n,t),xa.subVectors(e,t),ba.cross(xa).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ba.subVectors(this.c,this.b),xa.subVectors(this.a,this.b),ba.cross(xa).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;wa.subVectors(r,n),Ta.subVectors(i,n),eo.subVectors(e,n);let s=wa.dot(eo),c=Ta.dot(eo);if(s<=0&&c<=0)return t.copy(n);to.subVectors(e,r);let l=wa.dot(to),u=Ta.dot(to);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(wa,a);no.subVectors(e,i);let f=wa.dot(no),p=Ta.dot(no);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Ta,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Ea.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Ea,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(wa,a).addScaledVector(Ta,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},so=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(lo.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(lo.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=lo.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,lo):lo.fromBufferAttribute(r,t),lo.applyMatrix4(e.matrixWorld),this.expandByPoint(lo);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),uo.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),uo.copy(e.boundingBox)),uo.applyMatrix4(e.matrixWorld),this.union(uo)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,lo),lo.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(vo),yo.subVectors(this.max,vo),fo.subVectors(e.a,vo),po.subVectors(e.b,vo),mo.subVectors(e.c,vo),!Co(So,fo,po,mo,yo)))return!1;ho.subVectors(po,fo),go.subVectors(mo,po),_o.subVectors(fo,mo);let t=[0,-ho.z,ho.y,0,-go.z,go.y,0,-_o.z,_o.y,ho.z,0,-ho.x,go.z,0,-go.x,_o.z,0,-_o.x,-ho.y,ho.x,0,-go.y,go.x,0,-_o.y,_o.x,0];return Co(t,fo,po,mo,yo)?(bo.crossVectors(ho,go),t=[bo.x,bo.y,bo.z],Co(t,fo,po,mo,yo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,lo).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(lo).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(co[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),co[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),co[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),co[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),co[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),co[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),co[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),co[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(co)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},co=[new H,new H,new H,new H,new H,new H,new H,new H],lo=new H,uo=new so,fo=new H,po=new H,mo=new H,ho=new H,go=new H,_o=new H,vo=new H,yo=new H,bo=new H,xo=new H,So=[1,0,0,0,1,0,0,0,1];function Co(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){xo.fromArray(e,a);let o=i.x*Math.abs(xo.x)+i.y*Math.abs(xo.y)+i.z*Math.abs(xo.z),s=t.dot(xo),c=n.dot(xo),l=r.dot(xo);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var wo=new H,To=new V,Eo=0,es=class extends or{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Eo++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=wn,this.updateRanges=[],this.gpuType=he,this.version=0,this._normalizationScale=e===void 0?void 0:pr(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)To.fromBufferAttribute(this,t),To.applyMatrix3(e),this.setXY(t,To.x,To.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)wo.fromBufferAttribute(this,t),wo.applyMatrix3(e),this.setXYZ(t,wo.x,wo.y,wo.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)wo.fromBufferAttribute(this,t),wo.applyMatrix4(e),this.setXYZ(t,wo.x,wo.y,wo.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wo.fromBufferAttribute(this,t),wo.applyNormalMatrix(e),this.setXYZ(t,wo.x,wo.y,wo.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wo.fromBufferAttribute(this,t),wo.transformDirection(e),this.setXYZ(t,wo.x,wo.y,wo.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=pr(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=pr(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}(e,this.array):Math.round(e*t)}},ts=class extends es{constructor(e,t,n){super(new Uint16Array(e),t,n)}},ns=class extends es{constructor(e,t,n){super(new Uint32Array(e),t,n)}},rs=class extends es{constructor(e,t,n){super(new Float32Array(e),t,n)}},is=new so,as=new H,os=new H,ss=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?is.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;as.subVectors(e,this.center);let t=as.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(as,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(os.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(as.copy(e.center).add(os)),this.expandByPoint(as.copy(e.center).sub(os)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},cs=0,ls=new ci,us=new ua,ds=new H,fs=new so,ps=new so,ms=new H,hs=new H,gs=new H,_s=class e extends or{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cs++}),this.uuid=ur(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?ns:ts)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new U().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ls.makeRotationFromQuaternion(e),this.applyMatrix4(ls),this}rotateX(e){return ls.makeRotationX(e),this.applyMatrix4(ls),this}rotateY(e){return ls.makeRotationY(e),this.applyMatrix4(ls),this}rotateZ(e){return ls.makeRotationZ(e),this.applyMatrix4(ls),this}translate(e,t,n){return ls.makeTranslation(e,t,n),this.applyMatrix4(ls),this}scale(e,t,n){return ls.makeScale(e,t,n),this.applyMatrix4(ls),this}lookAt(e){return us.lookAt(e),us.updateMatrix(),this.applyMatrix4(us.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ds).negate(),this.translate(ds.x,ds.y,ds.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new rs(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&R(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new so);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];fs.setFromBufferAttribute(n),this.morphTargetsRelative?(hs.addVectors(this.boundingBox.min,fs.min),gs.addVectors(this.boundingBox.max,fs.max),this.boundingBox.expandByPoint(hs),this.boundingBox.expandByPoint(gs)):(this.boundingBox.expandByPoint(fs.min),this.boundingBox.expandByPoint(fs.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&z(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ss);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new H,1/0);else if(e){let n=this.boundingSphere.center;if(fs.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ps.setFromBufferAttribute(n),this.morphTargetsRelative?(hs.addVectors(fs.min,ps.min),gs.addVectors(fs.max,ps.max),fs.expandByPoint(hs),fs.expandByPoint(gs)):(fs.expandByPoint(ps.min),fs.expandByPoint(ps.max))}fs.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)ms.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(ms));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)ms.fromBufferAttribute(a,t),o&&(ds.fromBufferAttribute(e,t),ms.add(ds)),r=Math.max(r,n.distanceToSquared(ms))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&z(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){z(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new es(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new H,s[e]=new H;let l=new H,u=new H,d=new H,f=new V,p=new V,m=new V,h=new H,g=new H;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new H,b=new H,x=new H,S=new H;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new es(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new H,i=new H,a=new H,o=new H,s=new H,c=new H,l=new H,u=new H;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ms.fromBufferAttribute(e,t),ms.normalize(),e.setXYZ(t,ms.x,ms.y,ms.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new es(a,r,i)}if(this.index===null)return R(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},vs=new H,ys=new H,bs=new U,xs=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=vs.subVectors(n,t).cross(ys.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(vs),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||bs.getNormalMatrix(e),r=this.coplanarPoint(vs).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Ss=0,Cs=class extends or{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ss++}),this.uuid=ur(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new G(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Cn,this.stencilZFail=Cn,this.stencilZPass=Cn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){R(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new G().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new xs().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new V().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new V().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},ws=new H,Ts=new H,Es=new H,ec=new H,n=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ws)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ws.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ws.copy(this.origin).addScaledVector(this.direction,t),ws.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Ts.copy(e).add(t).multiplyScalar(.5),Es.copy(t).sub(e).normalize(),ec.copy(this.origin).sub(Ts);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Es),o=ec.dot(this.direction),s=-ec.dot(Es),c=ec.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Ts).addScaledVector(Es,d),f}intersectSphere(e,t){if(e.radius<0)return null;ws.subVectors(e.center,this.origin);let n=ws.dot(this.direction),r=ws.dot(ws)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ws)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let ee=S/w,te=C/w,ne=1/w,re=T-ee*D,ie=E-te*D,ae=O-ee*A,oe=k-te*A,se=j-ee*N,ce=M-te*N,le=se*oe-ce*ae,ue=re*ce-ie*se,de=ae*ie-oe*re;if(r){if(le<0||ue<0||de<0)return null}else if((le<0||ue<0||de<0)&&(le>0||ue>0||de>0))return null;let fe=le+ue+de;if(fe===0)return null;let pe=ne*(le*D+ue*A+de*N);return(fe>0?pe<0:pe>0)?null:this.at(pe/fe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},nc=class extends Cs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new G(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},rc=new ci,ic=new n,ac=new ss,oc=new H,sc=new H,cc=new H,lc=new H,uc=new H,dc=new H,fc=new H,pc=new V,mc=new V,hc=new V,gc=new ii,_c=new ii,vc=new H,yc=new H,bc=class extends ua{constructor(e=new _s,t=new nc){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){_c.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(gc.fromBufferAttribute(a[e],t),o?_c.addScaledVector(gc,r):_c.addScaledVector(gc.sub(n),r))}n.add(_c)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ac.copy(n.boundingSphere),ac.applyMatrix4(i),ic.copy(e.ray).recast(e.near),ac.containsPoint(ic.origin)===!1&&(ic.intersectSphere(ac,oc)===null||ic.origin.distanceToSquared(oc)>(e.far-e.near)**2)||(rc.copy(i).invert(),ic.copy(e.ray).applyMatrix4(rc),(n.boundingBox===null||ic.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ic)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=xc(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=xc(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=xc(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=xc(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function xc(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,sc),e.getVertexAttribute(`position`,c,cc),e.getVertexAttribute(`position`,l,lc);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;yc.copy(s),yc.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(yc);return c<n.near||c>n.far?null:{distance:c,point:yc.clone(),object:e}}(e,t,n,r,sc,cc,lc,vc);if(u){let t=new H;oo.getBarycoord(vc,sc,cc,lc,t),i&&(e.getVertexAttribute(`uv`,s,pc),e.getVertexAttribute(`uv`,c,mc),e.getVertexAttribute(`uv`,l,hc),u.uv=new V().addScaledVector(pc,t.x).addScaledVector(mc,t.y).addScaledVector(hc,t.z)),a&&(e.getVertexAttribute(`uv1`,s,pc),e.getVertexAttribute(`uv1`,c,mc),e.getVertexAttribute(`uv1`,l,hc),u.uv1=new V().addScaledVector(pc,t.x).addScaledVector(mc,t.y).addScaledVector(hc,t.z)),o&&(e.getVertexAttribute(`normal`,s,uc),e.getVertexAttribute(`normal`,c,dc),e.getVertexAttribute(`normal`,l,fc),u.normal=new H().addScaledVector(uc,t.x).addScaledVector(dc,t.y).addScaledVector(fc,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new H,materialIndex:0};oo.getNormal(sc,cc,lc,n.normal),u.face=n,u.barycoord=t}return u}var Sc=class extends ri{constructor(e=null,t=1,n=1,r,i,a,o,s,c=re,l=re,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Cc=class extends es{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},wc=new ss,Tc=new V(.5,.5),Ec=new H,el=class{constructor(e=new xs,t=new xs,n=new xs,r=new xs,i=new xs,a=new xs){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=En,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),wc.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),wc.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(wc)}intersectsSprite(e){return wc.center.set(0,0,0),wc.radius=.7071067811865476+Tc.distanceTo(e.center),wc.applyMatrix4(e.matrixWorld),this.intersectsSphere(wc)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Ec.x=r.normal.x>0?e.max.x:e.min.x,Ec.y=r.normal.y>0?e.max.y:e.min.y,Ec.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ec)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},tl=new ci,nl=class e{constructor(){this.coordinateSystem=En,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];tl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new el),n[e].setFromProjectionMatrix(tl,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new el),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},rl=class extends Cs{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new G(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},il=new H,al=new H,ol=new ci,sl=new n,cl=new ss,ll=new H,ul=new H,dl=class extends ua{constructor(e=new _s,t=new rl){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)il.fromBufferAttribute(t,e-1),al.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=il.distanceTo(al);e.setAttribute(`lineDistance`,new rs(n,1))}else R(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),cl.copy(n.boundingSphere),cl.applyMatrix4(r),cl.radius+=i,e.ray.intersectsSphere(cl)===!1)return;ol.copy(r).invert(),sl.copy(e.ray).applyMatrix4(ol);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=fl(this,e,sl,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=fl(this,e,sl,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=fl(this,e,sl,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=fl(this,e,sl,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function fl(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(il.fromBufferAttribute(s,i),al.fromBufferAttribute(s,a),n.distanceSqToSegment(il,al,ll,ul)>r)return;ll.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(ll);if(!(c<t.near||c>t.far))return{distance:c,point:ul.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var pl=new H,ml=new H,hl=class extends dl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)pl.fromBufferAttribute(t,e),ml.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+pl.distanceTo(ml);e.setAttribute(`lineDistance`,new rs(n,1))}else R(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},gl=class extends Cs{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new G(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},_l=new ci,vl=new n,yl=new ss,bl=new H,xl=class extends ua{constructor(e=new _s,t=new gl){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),yl.copy(n.boundingSphere),yl.applyMatrix4(r),yl.radius+=i,e.ray.intersectsSphere(yl)===!1)return;_l.copy(r).invert(),vl.copy(e.ray).applyMatrix4(_l);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);bl.fromBufferAttribute(l,n),Sl(bl,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)bl.fromBufferAttribute(l,a),Sl(bl,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Sl(e,t,n,r,i,a,o){let s=vl.distanceSqToPoint(e);if(s<n){let n=new H;vl.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Cl=class extends ri{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},wl=class extends ri{constructor(e,t,n=me,r,i,a,o=re,s=re,c,l=Te,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Er(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Tl=class extends wl{constructor(e,t=me,n=301,r,i,a=re,o=re,s,c=Te){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},El=class extends ri{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},eu=class e extends _s{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new rs(c,3)),this.setAttribute(`normal`,new rs(l,3)),this.setAttribute(`uv`,new rs(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new H;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},tu=class e extends _s{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new H,_=new H,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new rs(u,3)),this.setAttribute(`normal`,new rs(d,3)),this.setAttribute(`uv`,new rs(f,2));function _(n){let i=p,a=new V,m=new H,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},nu=class e extends _s{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new H,r=new H,i=new H;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new H;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new H;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new H,t=new H,n=new H,r=new H,o=new V,s=new V,c=new V;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new rs(i,3)),this.setAttribute(`normal`,new rs(i.slice(),3)),this.setAttribute(`uv`,new rs(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},ru=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){R(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new V:new H);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new H,r=[],i=[],a=[],o=new H,s=new ci;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new H)}i[0]=new H,a[0]=new H;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(B(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(B(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function r(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var iu=new H,au=new H,ou=new r,su=new r,cu=new r,lu=class extends ru{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new H){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(au.subVectors(n[0],n[1]).add(n[0]),s=au);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(iu.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=iu),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),ou.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),su.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),cu.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(ou.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),su.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),cu.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(ou.calc(o),su.calc(o),cu.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new H().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}},uu=class e extends nu{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},du=class e extends _s{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new rs(p,3)),this.setAttribute(`normal`,new rs(m,3)),this.setAttribute(`uv`,new rs(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},fu=class e extends _s{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new H,d=new H,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new rs(p,3)),this.setAttribute(`normal`,new rs(m,3)),this.setAttribute(`uv`,new rs(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function pu(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(hu(i))i.isRenderTargetTexture?(R(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(hu(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function mu(e){let t={};for(let n=0;n<e.length;n++){let r=pu(e[n]);for(let e in r)t[e]=r[e]}return t}function hu(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function gu(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:br.workingColorSpace}var _u={clone:pu,merge:mu},vu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bu=class extends Cs{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vu,this.fragmentShader=yu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=pu(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new G().setHex(r.value);break;case`v2`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new ii().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new U().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new ci().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},xu=class extends bu{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Su=class extends Cs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=vn,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Cu=class extends Cs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function wu(e,t){return!e||e.constructor===t?e:typeof t["B"+"YTES_PER_ELEMENT"]==`number`?new t(e):Array.prototype.slice.call(e)}function Tu(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Eu=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},ed=class extends Eu{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hn,endingEnd:hn}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case gn:i=e,o=2*t-n;break;case _n:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case gn:a=e,s=2*n-t;break;case _n:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},td=class extends Eu{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},nd=class extends Eu{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},rd=class extends Eu{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=od(n,t,g,y,r);i[p]=id(x,o,_,b,m)}return i}};function id(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function ad(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function od(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=id(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=ad(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var sd=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=wu(t,this.TimeBufferType),this.values=wu(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:wu(e.times,Array),values:wu(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Tu(e.settings)&&(n.settings={inTangents:wu(e.settings.inTangents,Array),outTangents:wu(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new nd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new td(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ed(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new rd(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case dn:t=this.InterpolantFactoryMethodDiscrete;break;case fn:t=this.InterpolantFactoryMethodLinear;break;case pn:t=this.InterpolantFactoryMethodSmooth;break;case mn:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return R(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return dn;case this.InterpolantFactoryMethodLinear:return fn;case this.InterpolantFactoryMethodSmooth:return pn;case this.InterpolantFactoryMethodBezier:return mn}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Tu(this.settings)&&(cd(this.settings.inTangents,e),cd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Tu(this.settings)&&(ld(this.settings.inTangents,e),ld(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(z(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(z(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){z(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){z(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){z(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===pn,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Tu(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function cd(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function ld(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}sd.prototype.ValueTypeName=``,sd.prototype.TimeBufferType=Float32Array,sd.prototype.ValueBufferType=Float32Array,sd.prototype.DefaultInterpolation=fn;var ud=class extends sd{constructor(e,t,n){super(e,t,n)}};ud.prototype.ValueTypeName=`bool`,ud.prototype.ValueBufferType=Array,ud.prototype.DefaultInterpolation=dn,ud.prototype.InterpolantFactoryMethodLinear=void 0,ud.prototype.InterpolantFactoryMethodSmooth=void 0;var dd=class extends sd{constructor(e,t,n,r){super(e,t,n,r)}};dd.prototype.ValueTypeName=`color`;var fd=class extends sd{constructor(e,t,n,r){super(e,t,n,r)}};fd.prototype.ValueTypeName=`number`;var pd=class extends Eu{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)mr.slerpFlat(i,0,a,c-o,a,c,s);return i}},md=class extends sd{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new pd(this.times,this.values,this.getValueSize(),e)}};md.prototype.ValueTypeName=`quaternion`,md.prototype.InterpolantFactoryMethodSmooth=void 0;var hd=class extends sd{constructor(e,t,n){super(e,t,n)}};hd.prototype.ValueTypeName=`string`,hd.prototype.ValueBufferType=Array,hd.prototype.DefaultInterpolation=dn,hd.prototype.InterpolantFactoryMethodLinear=void 0,hd.prototype.InterpolantFactoryMethodSmooth=void 0;var gd=class extends sd{constructor(e,t,n,r){super(e,t,n,r)}};gd.prototype.ValueTypeName=`vector`;var _d=new H,vd=new mr,yd=new H,bd=class extends ua{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new ci,this.projectionMatrix=new ci,this.projectionMatrixInverse=new ci,this.coordinateSystem=En,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(_d,vd,yd),yd.x===1&&yd.y===1&&yd.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_d,vd,yd.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(_d,vd,yd),yd.x===1&&yd.y===1&&yd.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_d,vd,yd.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},xd=new H,Sd=new V,Cd=new V,wd=class extends bd{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=lr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(cr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return lr*2*Math.atan(Math.tan(cr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){xd.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(xd.x,xd.y).multiplyScalar(-e/xd.z),xd.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xd.x,xd.y).multiplyScalar(-e/xd.z)}getViewSize(e,t){return this.getViewBounds(e,Sd,Cd),t.subVectors(Cd,Sd)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(cr*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Td=class extends bd{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ed=class extends _s{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},ef=-90,tf=1,nf=class extends ua{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new wd(ef,tf,e,t);r.layers=this.layers,this.add(r);let i=new wd(ef,tf,e,t);i.layers=this.layers,this.add(i);let a=new wd(ef,tf,e,t);a.layers=this.layers,this.add(a);let o=new wd(ef,tf,e,t);o.layers=this.layers,this.add(o);let s=new wd(ef,tf,e,t);s.layers=this.layers,this.add(s);let c=new wd(ef,tf,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},rf=class extends wd{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},af=RegExp(`[\\[\\]\\.:\\/]`,`g`),of=`[^\\[\\]\\.:\\/]`,sf=`((?:WC+[\\/:])*)`.replace(`WC`,of),cf=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,of),lf=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,of),uf=RegExp(`^`+sf+`([^\\[\\]:\\/]+)?`+cf+lf+`$`),df=[`material`,`materials`,`bones`,`map`],ff=[`__proto__`,`constructor`,`prototype`],pf=class{constructor(e,t,n){let r=n||mf.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},mf=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(af,``)}static parseTrackName(e){let t=uf.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);df.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){R(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(ff.includes(r)||ff.includes(n.objectIndex)||ff.includes(i)||ff.includes(a)){z(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){z(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){z(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){z(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){z(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){z(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){z(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){z(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};function hf(e,t,n,r){let i=function(e){switch(e){case le:case ue:return{byteLength:1,components:1};case fe:case de:case ge:return{byteLength:2,components:1};case _e:case ve:return{byteLength:2,components:4};case me:case pe:case he:return{byteLength:4,components:1};case be:case xe:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case Se:return e*t;case et:case tt:return e*t/i.components*i.byteLength;case nt:case rt:return e*t*2/i.components*i.byteLength;case Ce:return e*t*3/i.components*i.byteLength;case we:case it:return e*t*4/i.components*i.byteLength;case at:case ot:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case st:case ct:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ut:case P:return Math.max(e,16)*Math.max(t,8)/4;case lt:case dt:return Math.max(e,8)*Math.max(t,8)/2;case ft:case pt:case F:case ht:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case mt:case I:case L:case gt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case _t:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case vt:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case yt:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case bt:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case xt:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case St:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Ct:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case wt:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Tt:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Et:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case en:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case tn:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case nn:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case rn:case an:case on:return Math.ceil(e/4)*Math.ceil(t/4)*16;case sn:case cn:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ln:case un:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}mf.Composite=pf,mf.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},mf.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},mf.prototype.GetterByBindingType=[mf.prototype._getValue_direct,mf.prototype._getValue_array,mf.prototype._getValue_arrayElement,mf.prototype._getValue_toArray],mf.prototype.SetterByBindingTypeAndVersioning=[[mf.prototype._setValue_direct,mf.prototype._setValue_direct_setNeedsUpdate,mf.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mf.prototype._setValue_array,mf.prototype._setValue_array_setNeedsUpdate,mf.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mf.prototype._setValue_arrayElement,mf.prototype._setValue_arrayElement_setNeedsUpdate,mf.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mf.prototype._setValue_fromArray,mf.prototype._setValue_fromArray_setNeedsUpdate,mf.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?R(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function gf(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function _f(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e["B"+"YTE"];else if(r instanceof Uint8Array)s=e["UNSIGNED_B"+"YTE"];else if(r instanceof Uint8ClampedArray)s=e["UNSIGNED_B"+"YTE"];else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r["B"+"YTES_PER_ELEMENT"],version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a["B"+"YTES_PER_ELEMENT"],a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var q={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},vf=class extends oi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Cl(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new eu(5,5,5),i=new bu({name:`CubemapFromEquirect`,uniforms:pu(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new bc(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=oe),new nf(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},yf=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new nf(1,10,null),this._boxMesh=new bc(new eu(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Sf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function bf(e,t,n){return new vf(e,{minFilter:ce,generateMipmaps:t,type:ge,colorSpace:bn,depthBuffer:n})}function xf(e,t,n){return new bu({name:e,uniforms:t,vertexShader:q.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Sf(e){return xf(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Cf(e){return xf(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var wf=256,Tf=256,Ef=512,ep=class{constructor(e){this._cubeMapGenerator=new yf(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(fr(6/i),16),wf),o=Math.min(2*a,Tf),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=bf(a,!1,!1),n.texture.minFilter=oe);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=xf(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(fr(n),Tf),Ef);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=bf(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},J={common:{diffuse:{value:new G(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new U},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new U}},envmap:{envMap:{value:null},envMapRotation:{value:new U},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new U}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new U}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new U},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new U},normalScale:{value:new V(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new U},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new U}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new U}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new U}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new G(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new G(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0},uvTransform:{value:new U}},sprite:{diffuse:{value:new G(0xffffff)},opacity:{value:1},center:{value:new V(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new U},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0}}},tp={basic:{uniforms:mu([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.fog]),vertexShader:q.meshbasic_vert,fragmentShader:q.meshbasic_frag},lambert:{uniforms:mu([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new G(0)},envMapIntensity:{value:1}}]),vertexShader:q.meshlambert_vert,fragmentShader:q.meshlambert_frag},phong:{uniforms:mu([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new G(0)},specular:{value:new G(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:q.meshphong_vert,fragmentShader:q.meshphong_frag},standard:{uniforms:mu([J.common,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.roughnessmap,J.metalnessmap,J.fog,J.lights,{emissive:{value:new G(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:q.meshphysical_vert,fragmentShader:q.meshphysical_frag},toon:{uniforms:mu([J.common,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.gradientmap,J.fog,J.lights,{emissive:{value:new G(0)}}]),vertexShader:q.meshtoon_vert,fragmentShader:q.meshtoon_frag},matcap:{uniforms:mu([J.common,J.bumpmap,J.normalmap,J.displacementmap,J.fog,{matcap:{value:null}}]),vertexShader:q.meshmatcap_vert,fragmentShader:q.meshmatcap_frag},points:{uniforms:mu([J.points,J.fog]),vertexShader:q.points_vert,fragmentShader:q.points_frag},dashed:{uniforms:mu([J.common,J.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:q.linedashed_vert,fragmentShader:q.linedashed_frag},depth:{uniforms:mu([J.common,J.displacementmap]),vertexShader:q.depth_vert,fragmentShader:q.depth_frag},normal:{uniforms:mu([J.common,J.bumpmap,J.normalmap,J.displacementmap,{opacity:{value:1}}]),vertexShader:q.meshnormal_vert,fragmentShader:q.meshnormal_frag},sprite:{uniforms:mu([J.sprite,J.fog]),vertexShader:q.sprite_vert,fragmentShader:q.sprite_frag},background:{uniforms:{uvTransform:{value:new U},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:q.background_vert,fragmentShader:q.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new U}},vertexShader:q.backgroundCube_vert,fragmentShader:q.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:q.cube_vert,fragmentShader:q.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:q.equirect_vert,fragmentShader:q.equirect_frag},distance:{uniforms:mu([J.common,J.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:q.distance_vert,fragmentShader:q.distance_frag},shadow:{uniforms:mu([J.lights,J.fog,{color:{value:new G(0)},opacity:{value:1}}]),vertexShader:q.shadow_vert,fragmentShader:q.shadow_frag}};tp.physical={uniforms:mu([tp.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new U},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new U},clearcoatNormalScale:{value:new V(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new U},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new U},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new U},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new U},sheen:{value:0},sheenColor:{value:new G(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new U},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new U},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new U},transmissionSamplerSize:{value:new V},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new U},attenuationDistance:{value:0},attenuationColor:{value:new G(0)},specularColor:{value:new G(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new U},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new U},anisotropyVector:{value:new V},anisotropyMap:{value:null},anisotropyMapTransform:{value:new U}}]),vertexShader:q.meshphysical_vert,fragmentShader:q.meshphysical_frag};var np={r:0,b:0,g:0},rp=new ci,ip=new U;ip.set(-1,0,0,0,1,0,0,0,1);function ap(e,t,n,r,i,a){let o=new G(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new ep(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(np,gu(e)),n.buffers.color.setClear(np.r,np.g,np.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new bc(new eu(1,1,1),new bu({name:`BackgroundCubeMaterial`,uniforms:pu(tp.backgroundCube.uniforms),vertexShader:tp.backgroundCube.vertexShader,fragmentShader:tp.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(rp.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(ip),l.material.toneMapped=br.getTransfer(i.colorSpace)!==Sn,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new bc(new du(2,2),new bu({name:`BackgroundMaterial`,uniforms:pu(tp.background.uniforms),vertexShader:tp.background.vertexShader,fragmentShader:tp.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=br.getTransfer(i.colorSpace)!==Sn,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function op(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function sp(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function cp(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(R(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&R(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&R(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function lp(e){let t=this,n=null,r=0,i=!1,a=!1,o=new xs,s=new U,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var up=256,dp=3,fp=20,pp=256,mp=16,hp=3,gp=new H,_p=new G,vp=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new yf(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=gp}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(_p));let h=new nf(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(up,fr(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?up:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=bf(e,!1,!1),n=Math.log2(e)-dp;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=bf(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=xf(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${pp}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=xf(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:mp}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/mp);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-hp)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(pp*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=xf(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${fp}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function yp(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new vp(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new vp(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new vf(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function bp(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&ir(`WebGLRenderer: `+e+` extension not supported.`),t}}}function xp(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?ns:ts)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function Sp(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Cp(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:z(`WebGLInfo: Unknown draw mode:`,r)}}}}function wp(e,t,n){let r=new WeakMap,i=new ii;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new si(h,p,m,u);g.type=he,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new V(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function Tp(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var Ep={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function em(e,t,n,r,i,a){let o=new oi(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new _s;u.setAttribute(`position`,new rs([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new rs([0,2,0,0,2,0],2));let d=new xu({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new bc(u,d),p=new Td(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new oi(t,n,{type:ge,depthBuffer:!1,stencilBuffer:!1}),c=new oi(t,n,{type:ge,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new wl(t,n),a===!0&&(l.format=Ee,l.type=ye)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},br.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Ep[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var tm=new ri,nm=new wl(1,1),rm=new Tl(1),im=new si,am=new t,om=new Cl,sm=[],cm=[],lm=new Float32Array(16),um=new Float32Array(9),dm=new Float32Array(4);function fm(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=sm[i];if(a===void 0&&(a=new Float32Array(i),sm[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function pm(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function mm(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function hm(e,t){let n=cm[t];n===void 0&&(n=new Int32Array(t),cm[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function gm(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function _m(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(pm(n,t))return;e.uniform2fv(this.addr,t),mm(n,t)}}function vm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(pm(n,t))return;e.uniform3fv(this.addr,t),mm(n,t)}}function ym(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(pm(n,t))return;e.uniform4fv(this.addr,t),mm(n,t)}}function bm(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(pm(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),mm(n,t)}else{if(pm(n,r))return;dm.set(r),e.uniformMatrix2fv(this.addr,!1,dm),mm(n,r)}}function xm(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(pm(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),mm(n,t)}else{if(pm(n,r))return;um.set(r),e.uniformMatrix3fv(this.addr,!1,um),mm(n,r)}}function Sm(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(pm(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),mm(n,t)}else{if(pm(n,r))return;lm.set(r),e.uniformMatrix4fv(this.addr,!1,lm),mm(n,r)}}function Cm(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function wm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(pm(n,t))return;e.uniform2iv(this.addr,t),mm(n,t)}}function Tm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(pm(n,t))return;e.uniform3iv(this.addr,t),mm(n,t)}}function Em(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(pm(n,t))return;e.uniform4iv(this.addr,t),mm(n,t)}}function eh(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function th(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(pm(n,t))return;e.uniform2uiv(this.addr,t),mm(n,t)}}function nh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(pm(n,t))return;e.uniform3uiv(this.addr,t),mm(n,t)}}function rh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(pm(n,t))return;e.uniform4uiv(this.addr,t),mm(n,t)}}function ih(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function ah(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?ih(nm):tm,n.setTexture2D(t||a,i)}function oh(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||am,i)}function sh(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?ih(rm):om,n.setTextureCube(t||a,i)}function ch(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||im,i)}function lh(e,t){e.uniform1fv(this.addr,t)}function uh(e,t){let n=fm(t,this.size,2);e.uniform2fv(this.addr,n)}function dh(e,t){let n=fm(t,this.size,3);e.uniform3fv(this.addr,n)}function fh(e,t){let n=fm(t,this.size,4);e.uniform4fv(this.addr,n)}function ph(e,t){let n=fm(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function mh(e,t){let n=fm(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function hh(e,t){let n=fm(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function gh(e,t){e.uniform1iv(this.addr,t)}function _h(e,t){e.uniform2iv(this.addr,t)}function vh(e,t){e.uniform3iv(this.addr,t)}function yh(e,t){e.uniform4iv(this.addr,t)}function bh(e,t){e.uniform1uiv(this.addr,t)}function xh(e,t){e.uniform2uiv(this.addr,t)}function Sh(e,t){e.uniform3uiv(this.addr,t)}function Ch(e,t){e.uniform4uiv(this.addr,t)}function wh(e,t,n){let r=this.cache,i=t.length,a=hm(n,i),o;pm(r,a)||(e.uniform1iv(this.addr,a),mm(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?ih(nm):tm;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Th(e,t,n){let r=this.cache,i=t.length,a=hm(n,i);pm(r,a)||(e.uniform1iv(this.addr,a),mm(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||am,a[e])}function Eh(e,t,n){let r=this.cache,i=t.length,a=hm(n,i),o;pm(r,a)||(e.uniform1iv(this.addr,a),mm(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?ih(rm):om;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function eg(e,t,n){let r=this.cache,i=t.length,a=hm(n,i);pm(r,a)||(e.uniform1iv(this.addr,a),mm(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||im,a[e])}var tg=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return gm;case 35664:return _m;case 35665:return vm;case 35666:return ym;case 35674:return bm;case 35675:return xm;case 35676:return Sm;case 5124:case 35670:return Cm;case 35667:case 35671:return wm;case 35668:case 35672:return Tm;case 35669:case 35673:return Em;case 5125:return eh;case 36294:return th;case 36295:return nh;case 36296:return rh;case 35678:case 36198:case 36298:case 36306:case 35682:return ah;case 35679:case 36299:case 36307:return oh;case 35680:case 36300:case 36308:case 36293:return sh;case 36289:case 36303:case 36311:case 36292:return ch}}(t.type)}},ng=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return lh;case 35664:return uh;case 35665:return dh;case 35666:return fh;case 35674:return ph;case 35675:return mh;case 35676:return hh;case 5124:case 35670:return gh;case 35667:case 35671:return _h;case 35668:case 35672:return vh;case 35669:case 35673:return yh;case 5125:return bh;case 36294:return xh;case 36295:return Sh;case 36296:return Ch;case 35678:case 36198:case 36298:case 36306:case 35682:return wh;case 35679:case 36299:case 36307:return Th;case 35680:case 36300:case 36308:case 36293:return Eh;case 36289:case 36303:case 36311:case 36292:return eg}}(t.type)}},rg=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},ig=/(\w+)(\])?(\[|\.)?/g;function ag(e,t){e.seq.push(t),e.map[t.id]=t}function og(e,t,n){let r=e.name,i=r.length;for(ig.lastIndex=0;;){let a=ig.exec(r),o=ig.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){ag(n,l===void 0?new tg(s,e,t):new ng(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new rg(s),ag(n,e)),n=e}}}var sg=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);og(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function cg(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var lg=37297,ug=0,dg=new U;function fg(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var pg={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},mg=new H;function hg(e){return e!==``}function gg(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function _g(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var vg=/^[ \t]*#include +<([\w\d./]+)>/gm;function yg(e){return e.replace(vg,bg)}function bg(e,t){let n=q[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return yg(n)}var xg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sg(e){return e.replace(xg,Cg)}function Cg(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function wg(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var Tg={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},Eg={302:`ENVMAP_MODE_REFRACTION`},e_={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function t_(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return Tg[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:Eg[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:e_[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(hg).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(hg).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(hg).join(`
`)).length>0&&(g+=`
`)):(h=[wg(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(hg).join(`
`),g=[wg(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:q.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=pg[t];return n===void 0?(R(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,q.colorspace_pars_fragment,function(e,t){let n=function(e){br._getMatrix(dg,br.workingColorSpace,e);let t=`mat3( ${dg.elements.map(e=>e.toFixed(4))} )`;switch(br.getTransfer(e)){case xn:return[t,`LinearTransferOETF`];case Sn:return[t,`sRGBTransferOETF`];default:return R(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(br.getLuminanceCoefficients(mg),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${mg.x.toFixed(4)}, ${mg.y.toFixed(4)}, ${mg.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(hg).join(`
`)),o=yg(o),o=gg(o,n),o=_g(o,n),s=yg(s),s=gg(s,n),s=_g(s,n),o=Sg(o),s=Sg(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=cg(i,i.VERTEX_SHADER,v),x=cg(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=fg(i,b,`vertex`),n=fg(i,x,`fragment`);z(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):R(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new sg(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,lg)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=ug++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var n_=0,r_=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new i_(e),t.set(e,n)),n}},i_=class{constructor(e){this.id=n_++,this.code=e,this.usedTimes=0}};function a_(e,t,n,r,i,a){let o=new yi,s=new r_,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&R(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=tp[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,ee=m.isBatchedMesh===!0,te=!!i.map,ne=!!i.matcap,re=!!x,ie=re&&x.isPMREMTexture===!0,ae=!!i.aoMap,oe=!!i.lightMap,se=!!i.bumpMap&&i.wireframe===!1,ce=!!i.normalMap,le=!!i.displacementMap,ue=!!i.emissiveMap,de=!!i.metalnessMap,fe=!!i.roughnessMap,pe=i.anisotropy>0,me=i.clearcoat>0,he=i.diffuseRoughness>0,ge=i.dispersion>0,_e=i.retroreflectivity>0,ve=i.iridescence>0,ye=i.sheen>0,be=i.transmission>0,xe=pe&&!!i.anisotropyMap,Se=me&&!!i.clearcoatMap,Ce=me&&!!i.clearcoatNormalMap,we=me&&!!i.clearcoatRoughnessMap,Te=he&&!!i.diffuseRoughnessMap,Ee=ve&&!!i.iridescenceMap,et=ve&&!!i.iridescenceThicknessMap,tt=ye&&!!i.sheenColorMap,nt=ye&&!!i.sheenRoughnessMap,rt=!!i.specularMap,it=!!i.specularColorMap,at=!!i.specularIntensityMap,ot=be&&!!i.transmissionMap,st=be&&!!i.thicknessMap,ct=!!i.gradientMap,lt=!!i.alphaMap,ut=i.alphaTest>0,dt=!!i.alphaHash,P=!!i.extensions,ft=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ft=e.toneMapping);let pt=ie?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,mt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:ee,batchingColor:ee&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:br.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:te,matcap:ne,envMap:re,envMapMode:re&&x.mapping,envMapPMREM:ie,envMapMaxLod:ie?pt.length-1:null,envMapSize:ie?pt[0].width:null,aoMap:ae,lightMap:oe,bumpMap:se,normalMap:ce,displacementMap:le,emissiveMap:ue,normalMapObjectSpace:ce&&i.normalMapType===1,normalMapTangentSpace:ce&&i.normalMapType===0,packedNormalMap:ce&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:de,roughnessMap:fe,anisotropy:pe,anisotropyMap:xe,clearcoat:me,clearcoatMap:Se,clearcoatNormalMap:Ce,clearcoatRoughnessMap:we,diffuseRoughness:he,diffuseRoughnessMap:Te,dispersion:ge,retroreflection:_e,iridescence:ve,iridescenceMap:Ee,iridescenceThicknessMap:et,sheen:ye,sheenColorMap:tt,sheenRoughnessMap:nt,specularMap:rt,specularColorMap:it,specularIntensityMap:at,transmission:be,transmissionMap:ot,thicknessMap:st,gradientMap:ct,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:lt,alphaTest:ut,alphaHash:dt,combine:i.combine,mapUv:te&&p(i.map.channel),aoMapUv:ae&&p(i.aoMap.channel),lightMapUv:oe&&p(i.lightMap.channel),bumpMapUv:se&&p(i.bumpMap.channel),normalMapUv:ce&&p(i.normalMap.channel),displacementMapUv:le&&p(i.displacementMap.channel),emissiveMapUv:ue&&p(i.emissiveMap.channel),metalnessMapUv:de&&p(i.metalnessMap.channel),roughnessMapUv:fe&&p(i.roughnessMap.channel),anisotropyMapUv:xe&&p(i.anisotropyMap.channel),clearcoatMapUv:Se&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Ce&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Te&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ee&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:et&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:tt&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:nt&&p(i.sheenRoughnessMap.channel),specularMapUv:rt&&p(i.specularMap.channel),specularColorMapUv:it&&p(i.specularColorMap.channel),specularIntensityMapUv:at&&p(i.specularIntensityMap.channel),transmissionMapUv:ot&&p(i.transmissionMap.channel),thicknessMapUv:st&&p(i.thicknessMap.channel),alphaMapUv:lt&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ce||pe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(te||lt),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ce===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ft,decodeVideoTexture:te&&i.map.isVideoTexture===!0&&br.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ue&&i.emissiveMap.isVideoTexture===!0&&br.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:P&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(P&&i.extensions.multiDraw===!0||ee)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return mt.vertexUv1s=c.has(1),mt.vertexUv2s=c.has(2),mt.vertexUv3s=c.has(3),c.clear(),mt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=tp[t];n=_u.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new t_(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function o_(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function s_(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function c_(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function l_(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||s_),r.length>1&&r.sort(t||c_),i.length>1&&i.sort(t||c_)}}}function u_(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new l_,e.set(t,[i])):n>=r.length?(i=new l_,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function d_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new H,color:new G};break;case`SpotLight`:n={position:new H,direction:new H,color:new G,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new H,color:new G,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new H,skyColor:new G,groundColor:new G};break;case`RectAreaLight`:n={color:new G,position:new H,halfWidth:new H,halfHeight:new H}}return e[t.id]=n,n}}}var f_=0;function p_(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function m_(e){let t=new d_,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new H,a=new ci,o=new ci;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(p_);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=J.LTC_FLOAT_1,r.rectAreaLTC2=J.LTC_FLOAT_2):(r.rectAreaLTC1=J.LTC_HALF_1,r.rectAreaLTC2=J.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=f_++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function h_(e){let t=new m_(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function g_(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new h_(e),t.set(n,[a])):r>=i.length?(a=new h_(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var __=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,v_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,y_=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],b_=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],x_=new ci,S_=new H,C_=new H;function w_(e,t,n){let r=new el,i=new V,a=new V,o=new ii,s=new Su,c=new Cu,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new bu({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new V},radius:{value:4}},vertexShader:__,fragmentShader:v_}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new _s;m.setAttribute(`position`,new es(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new bc(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(R(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){R(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){R(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new oi(i.x,i.y,{format:nt,type:ge,minFilter:oe,magFilter:oe,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new wl(i.x,i.y,he),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=Te,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=re,d.map.depthTexture.magFilter=re}else l.isPointLight?(d.map=new vf(i.x),d.map.depthTexture=new Tl(i.x,me)):(d.map=new oi(i.x,i.y),d.map.depthTexture=new wl(i.x,i.y,me)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=Te,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=oe,d.map.depthTexture.magFilter=oe):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=re,d.map.depthTexture.magFilter=re);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),S_.setFromMatrixPosition(l.matrixWorld),e.position.copy(S_),C_.copy(e.position),C_.add(y_[t]),e.up.copy(b_[t]),e.lookAt(C_),e.updateMatrixWorld(),n.makeTranslation(-S_.x,-S_.y,-S_.z),x_.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(x_,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new oi(i.x,i.y,{format:nt,type:ge}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function T_(e,t){let n=new function(){let t=!1,n=new ii,r=null,i=new ii(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?se(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=ar[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?se(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new G(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,ee={},te=e.getParameter(e.SCISSOR_BOX),ne=e.getParameter(e.VIEWPORT),re=new ii().fromArray(te),ie=new ii().fromArray(ne);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e["UNSIGNED_B"+"YTE"],a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e["UNSIGNED_B"+"YTE"],a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),se(e.DEPTH_TEST),r.setFunc(3),fe(!1),pe(1),se(e.CULL_FACE),de(0);function se(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ce(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let le={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};le[103]=e.MIN,le[104]=e.MAX;let ue={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function de(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ce(e.BLEND),p=!1);else if(p===!1&&(se(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:z(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:z(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:z(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:z(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(le[n],le[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ue[r],ue[i],ue[o],ue[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function fe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function pe(t){t===0?ce(e.CULL_FACE):(se(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function me(t,n,i){t?(se(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ce(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:se,disable:ce,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:de,setMaterial:function(t,a){t.side===2?ce(e.CULL_FACE):se(e.CULL_FACE);let o=t.side===1;a&&(o=!o),fe(o),t.blending===1&&t.transparent===!1?de(0):de(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),me(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?se(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:fe,setCullFace:pe,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:me,setScissorTest:function(t){t?se(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=ee[r];i===void 0&&(i={type:void 0,texture:void 0},ee[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=ee[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},scissor:function(t){re.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),re.copy(t))},viewport:function(t){ie.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ie.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,ee={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new G(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,re.set(0,0,e.canvas.width,e.canvas.height),ie.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function E_(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new V,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):er(`canvas`)}function v(e,t,n){let r=1,i=Te(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),R(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&R(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];R(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||R(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e["UNSIGNED_B"+"YTE"]&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e["UNSIGNED_B"+"YTE"]&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e["B"+"YTE"]&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e["UNSIGNED_B"+"YTE"]&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e["UNSIGNED_B"+"YTE"]&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e["B"+"YTE"]&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e["UNSIGNED_B"+"YTE"]&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e["B"+"YTE"]&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e["UNSIGNED_B"+"YTE"]&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e["B"+"YTE"]&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?xn:br.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e["UNSIGNED_B"+"YTE"]&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,R(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&j(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(t){t.removeEventListener(`dispose`,O),E(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function j(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}let M=0;function N(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)R(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)R(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ge(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function le(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=me(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=br.getPrimaries(br.workingColorSpace),r=o.colorSpace===``?null:br.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=we(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(pe(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===Ee,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=Te(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let ue={[ee]:e.REPEAT,[te]:e.CLAMP_TO_EDGE,[ne]:e.MIRRORED_REPEAT},de={[re]:e.NEAREST,[ie]:e.NEAREST_MIPMAP_NEAREST,[ae]:e.NEAREST_MIPMAP_LINEAR,[oe]:e.LINEAR,[se]:e.LINEAR_MIPMAP_NEAREST,[ce]:e.LINEAR_MIPMAP_LINEAR},fe={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function pe(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&ir(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=re,s=s!==1003&&s!==1006&&a.mipmaps.length>0?ie:re),e.texParameteri(n,e.TEXTURE_WRAP_S,ue[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ue[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ue[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,de[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,de[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,fe[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function me(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&j(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function he(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ge(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=me(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=br.getPrimaries(br.workingColorSpace),r=o.colorSpace===``?null:br.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=we(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);pe(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===Ee,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=he(n.start,r.width,4),c=he(t.start,r.width,4);n.start<=i+1&&a===c&&he(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=hf(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data["B"+"YTES_PER_ELEMENT"],(i+1)*r/g.data["B"+"YTES_PER_ELEMENT"]);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=hf(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data["B"+"YTES_PER_ELEMENT"],(i+1)*t/r.data["B"+"YTES_PER_ELEMENT"]);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e["UNSIGNED_B"+"YTE"],null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=Te(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=Te(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function _e(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Ce(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,Se(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ve(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Ce(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Se(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Se(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);Ce(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Se(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Se(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ye(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?le(i.depthTexture,0):N(i.depthTexture,0);let u=c.__webglTexture,d=Se(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)Ce(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)Ce(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function be(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ye(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ye(i.__webglFramebuffer[0],t,0):ye(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ve(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ve(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let xe=[];function Se(e){return Math.min(i.maxSamples,e.samples)}function Ce(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function we(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(br.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&R(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):z(`WebGLTextures: Unsupported texture color space:`,n)),t}function Te(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=M;return e>=i.maxTextures&&R(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),M+=1,e},this.resetTextureUnits=function(){M=0},this.getTextureUnits=function(){return M},this.setTextureUnits=function(e){M=e},this.setTexture2D=N,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ge(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ge(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=le,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&_e(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&be(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&Ce(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=Se(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),ve(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),pe(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)_e(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else _e(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),pe(c,a),_e(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),pe(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)_e(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else _e(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&be(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(Ce(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(xe.length=0,xe.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&xe.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,xe))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=be,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=Ce,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function e1(e,t){return{convert:function(n,r=``){let i,a=br.getTransfer(r);if(n===1009)return e["UNSIGNED_B"+"YTE"];if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e["B"+"YTE"];if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var t1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,n1=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,r1=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new El(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new bu({vertexShader:t1,fragmentShader:n1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new bc(new du(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},i1=class extends or{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new r1,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new V,C=null,w=null,T=new wd;T.viewport=new ii;let E=new wd;E.viewport=new ii;let D=[T,E],O=new rf,k=null,A=null;function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,ne.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function ee(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new pa,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new pa,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new pa,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?Ee:Te,a=_.stencil?ye:me);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new oi(d.textureWidth,d.textureHeight,{format:we,type:le,depthTexture:new wl(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new oi(f.framebufferWidth,f.framebufferHeight,{format:we,type:le,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ne.setContext(r),ne.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;ee(O,i);for(let e=0;e<a.length;e++)ee(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=lr*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,O,i)},this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let te=null,ne=new gf;ne.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new wd,o.layers.enable(n),o.viewport=new ii,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new El,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}te&&te(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){te=e},this.dispose=function(){}}},a1=new ci,o1=new U;o1.set(-1,0,0,0,1,0,0,0,1);function s1(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(a1.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(o1),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,gu(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function c1(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array["B"+"YTES_PER_ELEMENT"]}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?R(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):R(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array["B"+"YTES_PER_ELEMENT"]),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var l1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),u1=null,d1=class{constructor(e={}){let{canvas:t=function(){let e=er(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=le}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([it,rt,tt]),g=new Set([le,me,fe,ye,_e,ve]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=yn;let j=0,M=0,N=null,ee=-1,ne=null,re=new ii,ie=new ii,ae=null,se=new G(0),ue=0,de=t.width,pe=t.height,he=1,be=null,xe=null,Se=new ii(0,0,de,pe),Ce=new ii(0,0,de,pe),we=!1,Te=new el,Ee=new nl,et=!1,at=!1,ot=new ci,st=new H,ct=new ii,lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ut=!1;function dt(){return N===null?he:1}let P=n;function ft(e,n){return t.getContext(e,n)}let pt,mt,F,ht,I,L,gt,_t,vt,yt,bt,xt,St,Ct,wt,Tt,Et,en,tn,nn,rn,an,on;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,ln,!1),t.addEventListener(`webglcontextrestored`,un,!1),t.addEventListener(`webglcontextcreationerror`,dn,!1),P===null){let t=`webgl2`;if((P=ft(t,e))===null)throw ft(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}sn()}catch(e){throw t.removeEventListener(`webglcontextlost`,ln,!1),t.removeEventListener(`webglcontextrestored`,un,!1),t.removeEventListener(`webglcontextcreationerror`,dn,!1),z(`WebGLRenderer: `+e.message),e}function sn(){pt=new bp(P),pt.init(),rn=new e1(P,pt),mt=new cp(P,pt,e,rn),F=new T_(P,pt),mt.reversedDepthBuffer&&d&&F.buffers.depth.setReversed(!0),O=P.createFramebuffer(),k=P.createFramebuffer(),A=P.createFramebuffer(),ht=new Cp(P),I=new o_,L=new E_(P,pt,F,I,mt,rn,ht),gt=new yp(T),_t=new _f(P),an=new op(P,_t),vt=new xp(P,_t,ht,an),yt=new Tp(P,vt,_t,an,ht),en=new wp(P,mt,L),wt=new lp(I),bt=new a_(T,gt,pt,mt,an,wt),xt=new s1(T,I),St=new u_,Ct=new g_(pt),Et=new ap(T,gt,F,yt,p,s),Tt=new w_(T,yt,mt),on=new c1(P,ht,mt,F),tn=new sp(P,pt,ht),nn=new Sp(P,pt,ht),ht.programs=bt.programs,T.capabilities=mt,T.extensions=pt,T.properties=I,T.renderLists=St,T.shadowMap=Tt,T.state=F,T.info=ht}m!==1009&&(w=new em(m,t.width,t.height,o,r,i));let cn=new i1(T,P);function ln(e){e.preventDefault(),nr(`WebGLRenderer: Context Lost.`),E=!0}function un(){nr(`WebGLRenderer: Context Restored.`),E=!1;let e=ht.autoReset,t=Tt.enabled,n=Tt.autoUpdate,r=Tt.needsUpdate,i=Tt.type;sn(),ht.autoReset=e,Tt.enabled=t,Tt.autoUpdate=n,Tt.needsUpdate=r,Tt.type=i}function dn(e){z(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function fn(e){let t=e.target;t.removeEventListener(`dispose`,fn),function(e){(function(e){let t=I.get(e).programs;t!==void 0&&(t.forEach(function(e){bt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&bt.releaseShaderCache(e)})(e),I.remove(e)}(t)}function pn(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),et===!0&&wt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Tn(e,t,r),e.side=0,e.needsUpdate=!0,Tn(e,t,r),e.side=2):Tn(e,t,r)}this.xr=cn,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let e=pt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=pt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(e){e!==void 0&&e!==he&&(he=e,this.setSize(de,pe,!1))},this.getSize=function(e){return e.set(de,pe)},this.setSize=function(e,n,r=!0){cn.isPresenting?R(`WebGLRenderer: Can't change size while VR device is presenting.`):(de=e,pe=n,t.width=Math.floor(e*he),t.height=Math.floor(n*he),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(de*he,pe*he).floor()},this.setDrawingBufferSize=function(e,n,r){de=e,pe=n,he=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)z(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){R(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(re)},this.getViewport=function(e){return e.copy(Se)},this.setViewport=function(e,t,n,r){e.isVector4?Se.set(e.x,e.y,e.z,e.w):Se.set(e,t,n,r),F.viewport(re.copy(Se).multiplyScalar(dt()).round())},this.getScissor=function(e){return e.copy(Ce)},this.setScissor=function(e,t,n,r){e.isVector4?Ce.set(e.x,e.y,e.z,e.w):Ce.set(e,t,n,r),F.scissor(ie.copy(Ce).multiplyScalar(dt()).round())},this.getScissorTest=function(){return we},this.setScissorTest=function(e){F.setScissorTest(we=e)},this.setOpaqueSort=function(e){be=e},this.setTransparentSort=function(e){xe=e},this.getClearColor=function(e){return e.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor(...arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=Et.getClearColor(),r=Et.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,P.clearBufferuiv(P.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,P.clearBufferiv(P.COLOR,0,v))}else r|=P.COLOR_BUFFER_BIT}t&&(r|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&P.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ln,!1),t.removeEventListener(`webglcontextrestored`,un,!1),t.removeEventListener(`webglcontextcreationerror`,dn,!1),w!==null&&w.dispose(),Et.dispose(),St.dispose(),Ct.dispose(),L.dispose(),I.dispose(),gt.dispose(),yt.dispose(),vt.dispose(),an.dispose(),on.dispose(),bt.dispose(),cn.dispose(),cn.removeEventListener(`sessionstart`,hn),cn.removeEventListener(`sessionend`,gn),_n.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=lt);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=lt),L.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:br.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=gt.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=I.get(r),b=x.state.lights;if(et===!0&&(at===!0||e!==ne)){let t=e===ne&&r.id===ee;wt.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==wt.numPlanes||v.numIntersection!==wt.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===wn(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=I.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Tn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,h):Tn(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(F.useProgram(w.program)&&(k=O=E=!0),r.id!==ee&&(ee=r.id,O=!0),E||ne!==e){F.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(P,`projectionMatrix`,e.projectionMatrix),A.setValue(P,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(P,st.setFromMatrixPosition(e.matrixWorld)),mt.logarithmicDepthBuffer&&A.setValue(P,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(P,`isOrthographic`,e.isOrthographicCamera===!0),ne!==e&&(ne=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(P,`sunShadowMap`,b.state.sunShadowMap,L),b.state.directionalShadowMap.length>0&&A.setValue(P,`directionalShadowMap`,b.state.directionalShadowMap,L),b.state.spotShadowMap.length>0&&A.setValue(P,`spotShadowMap`,b.state.spotShadowMap,L),b.state.pointShadowMap.length>0&&A.setValue(P,`pointShadowMap`,b.state.pointShadowMap,L)),i.isSkinnedMesh){A.setOptional(P,i,`bindMatrix`),A.setOptional(P,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(P,`boneTexture`,e.boneTexture,L))}i.isBatchedMesh&&(A.setOptional(P,i,`batchingTexture`),A.setValue(P,`batchingTexture`,i._matricesTexture,L),A.setOptional(P,i,`batchingIdTexture`),A.setValue(P,`batchingIdTexture`,i._indirectTexture,L),A.setOptional(P,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(P,`batchingColorTexture`,i._colorsTexture,L));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&en.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(P,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=(u1===null&&(u1=new Sc(l1,16,16,nt,ge),u1.name=`DFG_LUT`,u1.minFilter=oe,u1.magFilter=oe,u1.wrapS=te,u1.wrapT=te,u1.generateMipmaps=!1,u1.needsUpdate=!0),u1)),O){if(A.setValue(P,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(j,k),a&&r.fog===!0&&xt.refreshFogUniforms(j,a),xt.refreshMaterialUniforms(j,r,he,pe,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}sg.upload(P,tr(v),j,L)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(sg.upload(P,tr(v),j,L),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(P,`center`,i.center),A.setValue(P,`modelViewMatrix`,i.modelViewMatrix),A.setValue(P,`normalMatrix`,i.normalMatrix),A.setValue(P,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];on.update(n,w),on.bind(n,w)}}return w}(e,t,n,r,i);F.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=vt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;an.setup(i,r,s,n,c);let h,g=tn;if(c!==null&&(h=_t.get(c),(g=nn).setIndex(h)),i.isMesh)r.wireframe===!0?(F.setLineWidth(r.wireframeLinewidth*dt()),g.setMode(P.LINES)):g.setMode(P.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),F.setLineWidth(e*dt()),i.isLineSegments?g.setMode(P.LINES):i.isLineLoop?g.setMode(P.LINE_LOOP):g.setMode(P.LINE_STRIP)}else i.isPoints?g.setMode(P.POINTS):i.isSprite&&g.setMode(P.TRIANGLES);if(i.isBatchedMesh){if(pt.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?_t.get(c).bytesPerElement:1,o=I.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(P,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=Ct.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),at=this.localClippingEnabled,(et=wt.init(this.clippingPlanes,at))===!0&&wt.setGlobalState(this.clippingPlanes,t),D!==null&&Tt.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];pn(o,n,t,e),r.add(o)}else pn(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=I.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}pt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let mn=null;function hn(){_n.stop()}function gn(){_n.start()}let _n=new gf;function vn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Ee:Te;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ct.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ot);let i=yt.update(e),a=e.material;a.visible&&b.push(e,i,a,n,ct.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Ee:Te;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=yt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ct.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ct.copy(e.boundingSphere.center)),ct.applyMatrix4(e.matrixWorld).applyMatrix4(ot)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,ct.z,s,t)}}else a.visible&&b.push(e,i,a,n,ct.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)vn(i[e],t,n,r)}function bn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),et===!0&&wt.setGlobalState(T.clippingPlanes,n),r&&F.viewport(re.copy(r)),i.length>0&&Sn(i,t,n),a.length>0&&Sn(a,t,n),o.length>0&&Sn(o,t,n),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function xn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=pt.has(`EXT_color_buffer_half_float`)||pt.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new oi(1,1,{generateMipmaps:!0,type:e?ge:le,minFilter:ce,samples:Math.max(4,mt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:br.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||re;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(se),(ue=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),ut&&Et.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),et===!0&&wt.setGlobalState(T.clippingPlanes,r),Sn(e,n,r),L.updateMultisampleRenderTarget(a),L.updateRenderTargetMipmap(a),pt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Cn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(L.updateMultisampleRenderTarget(a),L.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(se,ue),d!==void 0&&(r.viewport=d),T.toneMapping=u}function Sn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Cn(o,t,n,s,l,c)}}function Cn(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function wn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Tn(e,t,n){t.isScene!==!0&&(t=lt);let r=I.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=bt.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=bt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=gt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,fn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return rr(e,s),d}else s.uniforms=bt.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=bt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=wt.uniform),rr(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=wn(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function tr(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=sg.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function rr(e,t){let n=I.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function ir(e){let t=I.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=mt.textureFormatReadable(e.format),t.__typeReadable=mt.textureTypeReadable(e.type)),t}_n.setAnimationLoop(function(e){mn&&mn(e)}),typeof self<`u`&&_n.setContext(self),this.setAnimationLoop=function(e){mn=e,cn.setAnimationLoop(e),e===null?_n.stop():_n.start()},cn.addEventListener(`sessionstart`,hn),cn.addEventListener(`sessionend`,gn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){z(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=cn.enabled===!0&&cn.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),cn.enabled===!0&&cn.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(cn.cameraAutoUpdate===!0&&cn.updateCamera(t),t=cn.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=Ct.get(e,C.length),x.init(t),x.state.textureUnits=L.getTextureUnits(),C.push(x),ot.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Ee.setFromArrayCamera(t):Te.setFromProjectionMatrix(ot,En,t.reversedDepth),at=this.localClippingEnabled,et=wt.init(this.clippingPlanes,at),b=St.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,cn.enabled===!0&&cn.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&vn(e,t,-1/0,T.sortObjects)}vn(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(be,xe),(ut=cn.enabled===!1||cn.isPresenting===!1||cn.hasDepthSensing()===!1)&&Et.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),et===!0&&wt.beginShadows();let i=x.state.shadowsArray;if(Tt.render(i,e,t),et===!0&&wt.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)xn(n,r,e,i[t]);ut&&Et.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];bn(b,e,n,n.viewport)}}else r.length>0&&xn(n,r,e,t),ut&&Et.render(e),bn(b,e,t)}N!==null&&M===0&&(L.updateMultisampleRenderTarget(N),L.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),an.resetDefaultState(),ee=-1,ne=null,C.pop(),C.length>0?(x=C[C.length-1],L.setTextureUnits(x.state.textureUnits),et===!0&&wt.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()},this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=I.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),I.get(e.texture).__webglTexture=t,I.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=I.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=I.get(e);if(o.__useDefaultFramebuffer!==void 0){F.bindFramebuffer(P.FRAMEBUFFER,o.__webglFramebuffer),re.copy(e.viewport),ie.copy(e.scissor),ae=e.scissorTest,F.viewport(re),F.scissor(ie),F.setScissorTest(ae),ee=-1;return}if(o.__webglFramebuffer===void 0)L.setupRenderTarget(e);else if(o.__hasExternalTextures)L.rebindTextures(e,I.get(e.texture).__webglTexture,I.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&I.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);L.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=I.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&L.useMultisampledRTT(e)===!1?I.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,re.copy(e.viewport),ie.copy(e.scissor),ae=e.scissorTest}else re.copy(Se).multiplyScalar(he).round(),ie.copy(Ce).multiplyScalar(he).round(),ae=we;if(n!==0&&(r=O),F.bindFramebuffer(P.FRAMEBUFFER,r)&&F.drawBuffers(e,r),F.viewport(re),F.scissor(ie),F.setScissorTest(ae),i){let r=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=I.get(e.textures[r]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,t.__webglTexture,n)}ee=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=F.getBoundFramebuffer(P.READ_FRAMEBUFFER);F.bindFramebuffer(P.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let u=ir(o);if(u.__formatReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&P.readPixels(t,n,r,i,rn.convert(c),rn.convert(l),a)}finally{F.bindFramebuffer(P.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=F.getBoundFramebuffer(P.READ_FRAMEBUFFER);F.bindFramebuffer(P.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let f=ir(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,p),P.bufferData(P.PIXEL_PACK_BUFFER,a.byteLength,P.STREAM_READ),P.readPixels(t,n,r,i,rn.convert(u),rn.convert(d),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),F.bindFramebuffer(P.READ_FRAMEBUFFER,o);let m=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(P,m,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,p),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,a),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(p),P.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;L.setTexture2D(e,0),F.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,n,0,0,o,s,i,a),F.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=rn.convert(t.format),_=rn.convert(t.type),v;t.isData3DTexture?(L.setTexture3D(t,0),v=P.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(L.setTexture2DArray(t,0),v=P.TEXTURE_2D_ARRAY):(L.setTexture2D(t,0),v=P.TEXTURE_2D),F.activeTexture(P.TEXTURE0),F.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,t.flipY),F.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),F.pixelStorei(P.UNPACK_ALIGNMENT,t.unpackAlignment);let y=F.getParameter(P.UNPACK_ROW_LENGTH),b=F.getParameter(P.UNPACK_IMAGE_HEIGHT),x=F.getParameter(P.UNPACK_SKIP_PIXELS),S=F.getParameter(P.UNPACK_SKIP_ROWS),C=F.getParameter(P.UNPACK_SKIP_IMAGES);F.pixelStorei(P.UNPACK_ROW_LENGTH,h.width),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,h.height),F.pixelStorei(P.UNPACK_SKIP_PIXELS,l),F.pixelStorei(P.UNPACK_SKIP_ROWS,u),F.pixelStorei(P.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=I.get(e),r=I.get(t),h=I.get(n.__renderTarget),g=I.get(r.__renderTarget);F.bindFramebuffer(P.READ_FRAMEBUFFER,h.__webglFramebuffer),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(e).__webglTexture,i,d+n),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(t).__webglTexture,a,m+n)),P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.DEPTH_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||I.has(e)){let n=I.get(e),r=I.get(t);F.bindFramebuffer(P.READ_FRAMEBUFFER,k),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,n.__webglTexture,i),T?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,r.__webglTexture,a),i===0?T?P.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):P.copyTexSubImage2D(v,a,f,p,l,u,o,s):P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.COLOR_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?P.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h);F.pixelStorei(P.UNPACK_ROW_LENGTH,y),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,b),F.pixelStorei(P.UNPACK_SKIP_PIXELS,x),F.pixelStorei(P.UNPACK_SKIP_ROWS,S),F.pixelStorei(P.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&P.generateMipmap(v),F.unbindTexture()},this.initRenderTarget=function(e){I.get(e).__webglFramebuffer===void 0&&L.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?L.setTextureCube(e,0):e.isData3DTexture?L.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?L.setTexture2DArray(e,0):L.setTexture2D(e,0),F.unbindTexture()},this.resetState=function(){j=0,M=0,N=null,F.reset(),an.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return En}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=br._getDrawingBufferColorSpace(e),t.unpackColorSpace=br._getUnpackColorSpace()}},f1=(e,t,n,r)=>t+(e-t)*Math.exp(-n*r),p1=e=>e<.5?4*e**3:1-(-2*e+2)**3/2,m1=()=>({pos:new H(0,3,6),look:new H(0,1,-14),roll:0,zoom:1}),h1=class{camera=new wd(60,1,.05,1600);goal=m1();cur=m1();from=m1();t=1;dur=1;shakeV=0;punchV=0;time=0;focus={x:.5,y:.5};eye=new H;move(e){e<=0?(this.t=1,this.copy(this.cur,this.goal)):(this.copy(this.from,this.cur),this.t=0,this.dur=e)}get moving(){return this.t<1}shake(e){this.shakeV=Math.min(1.2,Math.max(this.shakeV,e))}punch(e){this.punchV=e}copy(e,t){e.pos.copy(t.pos),e.look.copy(t.look),e.roll=t.roll,e.zoom=t.zoom}update(e,t,n,r,i,a,o){let s=this.cur,c=this.goal;if(this.time+=e,this.t<1){this.t=Math.min(1,this.t+e/this.dur);let t=p1(this.t);s.pos.lerpVectors(this.from.pos,c.pos,t),s.look.lerpVectors(this.from.look,c.look,t),s.roll=K(this.from.roll,c.roll,t),s.zoom=K(this.from.zoom,c.zoom,t)}else{let n=1-Math.exp(-t*e);s.pos.lerp(c.pos,n),s.look.lerp(c.look,n),s.roll=K(s.roll,c.roll,n),s.zoom=K(s.zoom,c.zoom,n)}this.focus.x=o?i:f1(this.focus.x,i,6,e),this.focus.y=o?a:f1(this.focus.y,a,6,e),this.shakeV=f1(this.shakeV,0,4.5,e),this.punchV=f1(this.punchV,0,7,e);let l=this.shakeV*this.shakeV*.5,u=this.time*31,d=this.camera;this.eye.set(Math.sin(u)+Math.sin(u*1.7+2),Math.sin(u*1.3+1)+Math.sin(u*2.1),0).multiplyScalar(l*.5),d.position.copy(s.pos).add(this.eye),d.up.set(0,1,0),d.lookAt(this.eye.multiplyScalar(-.6).add(s.look)),d.rotateZ(s.roll+l*.12*Math.sin(u*.9)),d.aspect=n/r,d.fov=(e=>K(62,46,tc((e-.6)/.9,0,1)))(d.aspect)/s.zoom*(1-this.punchV*.16),d.setViewOffset(n,r,n*(.5-this.focus.x),r*(.5-this.focus.y),n,r),d.updateMatrixWorld(!0)}},g1=256;function _1(e,t,n){let r=Array.from({length:t},(t,r)=>function(e,t){let n=M(t),r=Array.from({length:e*e},()=>{let e=n()*Math.PI*2;return[Math.cos(e),Math.sin(e)]}),i=e=>e*e*e*(e*(e*6-15)+10);return(t,n)=>{let a=t*e,o=n*e,s=Math.floor(a),c=Math.floor(o),l=a-s,u=o-c,d=(t,n)=>{let[i,a]=((t,n)=>r[(n%e+e)%e*e+(t%e+e)%e])(s+t,c+n);return i*(l-t)+a*(u-n)},f=i(l),p=d(0,0)+(d(1,0)-d(0,0))*f;return(p+(d(0,1)+(d(1,1)-d(0,1))*f-p)*i(u))*1.5}}(e*2**r,n+r*17));return(e,n)=>r.reduce((t,r,i)=>t+r(e,n)*.5**i,0)/(2-.5**(t-1))}function v1(e,t){let n=M(t),r=Array.from({length:e*e},()=>[n(),n()]);return(t,n)=>{let i=t*e,a=n*e,o=Math.floor(i),s=Math.floor(a),c=9,l=9;for(let t=-1;t<=1;t++)for(let n=-1;n<=1;n++){let u=r[(s+t+e)%e*e+(o+n+e)%e],d=Math.hypot(o+n+u[0]-i,s+t+u[1]-a);d<c?(l=c,c=d):d<l&&(l=d)}return[c,l]}}function y1(e,t){let n=g1*g1,r=new Float32Array(n*4);for(let t=0;t<n;t++)r.set(e(t%g1/g1,Math.floor(t/g1)/g1),t*4);let i=new Uint8Array(n*4);for(let e=0;e<4;e++){let a=0,o=1;if(t){a=1/0,o=-1/0;for(let t=e;t<n*4;t+=4)a=Math.min(a,r[t]),o=Math.max(o,r[t])}for(let t=e;t<n*4;t+=4)i[t]=Math.max(0,Math.min(255,Math.round((r[t]-a)/(o-a)*255)))}let a=new Sc(i,g1,g1,we);return a.wrapS=a.wrapT=ee,a.magFilter=oe,a.minFilter=ce,a.generateMipmaps=!0,a.anisotropy=4,a.needsUpdate=!0,a}var b1=null,x1=()=>b1??={noise:function(){let e=_1(4,5,11),t=_1(8,4,47),n=v1(9,5),r=_1(24,3,83);return y1((i,a)=>[e(i,a),t(i,a),n(i,a)[0],r(i,a)],!0)}(),ripple:function(){let e=_1(7,5,131),t=_1(12,4,7),n=v1(7,77),r=v1(12,21),i=_1(6,3,201),a=_1(6,3,305),o=1/g1;return y1((s,c)=>{let l=e(s,c),u=s+1+i(s,c)*.075,d=c+1+a(s,c)*.075,[f,p]=n(u%1,d%1),[m,h]=r(u%1,d%1);return[.5-(e(s+o,c)-l)*9,.5-(e(s,c+o)-l)*9,.5+t(s,c)*.8,1-Math.min(1,(p-f)*1.7+.25*(h-m))]},!1)}()},S1=e=>({value:e}),C1=()=>S1(new G),Y={uTime:S1(0),uNoise:S1(null),uRipple:S1(null),uSunDir:S1(new H(0,1,0)),uSunW:S1(new H(0,1,0)),uSunCol:C1(),uSkyTop:C1(),uSkyMid:C1(),uSkyLow:C1(),uCloudC:C1(),uCloudD:C1(),uSky:S1(new ii),uBoltDir:S1(new H(0,.2,-1)),uSeaDeep:C1(),uSeaShallow:C1(),uSeaGlow:C1(),uFoamC:C1(),uWTop:C1(),uWMid:C1(),uWDeep:C1(),uAmbUp:C1(),uAmbDown:C1(),uRayC:C1(),uDens:S1(new V),uAmp:S1(1),uLight:S1(new ii(0,0,0,0)),uLightCol:S1(new G)};function w1(e){let t=e.palette,n=e.scene;Y.uSunDir.value.set(...n.sunDir).normalize(),Y.uSunW.value.set(Y.uSunDir.value.x/1.33,0,Y.uSunDir.value.z/1.33),Y.uSunW.value.y=Math.sqrt(Math.max(.2,1-Y.uSunW.value.lengthSq())),Y.uSunW.value.normalize(),Y.uSunCol.value.set(t.sun).multiplyScalar(n.sunPower);for(let[e,n]of[[`uSkyTop`,t.skyTop],[`uSkyMid`,t.skyMid],[`uSkyLow`,t.skyLow],[`uCloudC`,t.cloud],[`uCloudD`,t.cloudDark],[`uSeaDeep`,t.seaDeep],[`uSeaShallow`,t.seaShallow],[`uSeaGlow`,t.seaGlow],[`uFoamC`,t.foam],[`uWTop`,t.waterTop],[`uWMid`,t.waterMid],[`uWDeep`,t.waterDeep],[`uAmbUp`,t.ambUp],[`uAmbDown`,t.ambDown],[`uRayC`,t.ray]])Y[e].value.set(n);Y.uSky.value.set(n.cloudAmount,n.sunSize,0,+!!n.storm),Y.uDens.value.set(n.haze,n.fog),Y.uAmp.value=n.waveAmp}var T1=[[.24,.97,17,.17],[-.62,.78,9.5,.1],[.9,.43,6.1,.062],[-.3,-.95,3.7,.034],[.72,-.69,2.3,.018]],E1=.75;function e0(e,t,n=Y.uTime.value){let r=0;for(let[i,a,o,s]of T1){let c=Math.PI*2/o;r+=s*Y.uAmp.value*Math.sin(c*(i*e+a*t-Math.sqrt(9.8/c)*n))}return r}var t0=`
vec3 waveAt(vec2 p, float fade, out vec3 n){
  vec3 o = vec3(p.x, 0., p.y); n = vec3(0., 1., 0.);
  ${T1.map(([e,t,n,r])=>{let i=Math.PI*2/n;return`{ vec2 d = vec2(${e.toFixed(3)}, ${t.toFixed(3)}); float a = ${r.toFixed(4)}*uAmp*fade; float f = ${i.toFixed(5)}*(dot(d,p) - ${Math.sqrt(9.8/i).toFixed(5)}*uTime);
      float c = cos(f), s = sin(f); o.xz += d*${E1.toFixed(2)}*a*c; o.y += a*s; n.xz -= d*${i.toFixed(5)}*a*c; n.y -= ${(E1*i).toFixed(5)}*a*s; }`}).join(`
  `)}
  n = normalize(n); return o;
}`,n0=`
uniform float uTime, uAmp; uniform sampler2D uNoise, uRipple;
uniform vec3 uSunDir, uSunW, uSunCol, uSkyTop, uSkyMid, uSkyLow, uCloudC, uCloudD, uBoltDir;
uniform vec4 uSky, uLight; uniform vec3 uLightCol;
uniform vec3 uSeaDeep, uSeaShallow, uSeaGlow, uFoamC, uWTop, uWMid, uWDeep, uAmbUp, uAmbDown, uRayC;
uniform vec2 uDens;

vec3 skyColor(vec3 d){
  float h = max(d.y, 0.);
  vec3 c = mix(uSkyLow, uSkyMid, smoothstep(0., .26, h));
  c = mix(c, uSkyTop, smoothstep(.12, .8, h));
  float s = max(dot(d, uSunDir), 0.);
  c += uSunCol*(pow(s, 6.)*.14 + pow(s, 40.)*.3 + pow(s, 3.)*exp(-h*7.)*.22);
  float b = max(dot(d, uBoltDir), 0.);
  c += vec3(.62,.7,1.)*uSky.z*(.25 + pow(b, 8.)*1.6);
  return c;
}
// 물속에서 어느 방향을 보느냐에 따른 물빛
vec3 waterColor(vec3 d){
  float k = d.y*.5 + .5;
  vec3 c = mix(uWDeep, uWMid, smoothstep(.12, .56, k));
  c = mix(c, uWTop, smoothstep(.55, .98, k)*.85);
  c += uSunCol*pow(max(dot(d, uSunW), 0.), 5.)*.35 + vec3(.5,.6,1.)*uSky.z*.18*k;
  return c;
}
float caustic(vec2 p){
  float a = texture2D(uRipple, p*.085 + uTime*vec2(.013,.018)).a;
  float b = texture2D(uRipple, p*.112 - uTime*vec2(.017,.012) + .37).a;
  return pow(min(a, b), 3.2);
}
// 거리와 물에 따른 색 감쇠. 카메라가 물속이면 물안개, 물 밖이면 하늘빛 안개를 입힌다.
vec3 atmos(vec3 c, vec3 wp){
  vec3 v = wp - cameraPosition; float dist = length(v); v /= max(dist, 1e-4);
  if (cameraPosition.y < 0.) {
    c *= mix(vec3(1.), exp(-dist*vec3(.05,.014,.01)), .8);
    return mix(c, waterColor(v), 1. - exp(-pow(dist*uDens.y, 1.35)));
  }
  if (wp.y < -.05) c = mix(c, uSeaDeep, 1. - exp(wp.y*.55));
  return mix(c, skyColor(vec3(v.x, .015, v.z)), 1. - exp(-dist*uDens.x));
}
vec3 lit(vec3 alb, vec3 N, vec3 wp, float gloss){
  vec3 V = normalize(cameraPosition - wp);
  bool under = wp.y < 0.;
  vec3 L = under ? uSunW : uSunDir;
  float att = under ? exp(wp.y*.045) : 1.;
  float nl = dot(N, L);
  float dif = clamp(nl*.75 + .25, 0., 1.);
  vec3 c = alb*(mix(uAmbDown, uAmbUp, N.y*.5 + .5)*.62 + uSunCol*dif*att*.95);
  if (under) c += alb*uSunCol*caustic(wp.xz + wp.y*L.xz*.9)*max(N.y*.65 + .35, 0.)*att*1.9;
  vec3 H = normalize(L + V);
  float nh = max(dot(N, H), 0.);
  c += uSunCol*att*gloss*(pow(nh, 22.)*.22 + pow(nh, 110.)*.8)*step(0., nl);
  vec3 l = uLight.xyz - wp; float d2 = dot(l, l);
  c += (alb + gloss*.25)*uLightCol*uLight.w*(max(dot(N, normalize(l)), 0.)*.8 + .2)/(1. + d2*.12);
  c += alb*vec3(.55,.65,1.)*uSky.z*(under ? .25 : .8)*(N.y*.5 + .5);
  return c;
}`,r0={body:0,fin:1,eye:2,mouth:3,tooth:4,horn:5,spike:6,glow:7,shell:8,hair:9};function i0(e,t){let n=tc(t,0,1)*(e.length-1),r=Math.min(e.length-2,Math.floor(n)),i=n-r,a=t=>e[tc(t,0,e.length-1)],[o,s,c,l]=[a(r-1),a(r),a(r+1),a(r+2)];return Math.max(.004,.5*(2*s+(c-o)*i+(2*o-5*s+4*c-l)*i*i+(3*s-o-3*c+l)*i*i*i))}var a0=class{a={position:[],normal:[],aUv:[],aPart:[],aJaw:[],aFlap:[]};idx=[];get count(){return this.a.aPart.length}add(e){return this.a.position.push(e.s,e.y,e.z),this.a.normal.push(...e.n),this.a.aUv.push(e.u,e.v),this.a.aPart.push(e.part),this.a.aJaw.push(e.jaw??0),this.a.aFlap.push(e.flap??0,e.row??0),this.count-1}tri(e,t,n){this.idx.push(e,t,n)}grid(e,t,n,r=!1){let i=this.count;for(let r=0;r<=e;r++)for(let i=0;i<=t;i++)this.add(n(r/e,i/t));for(let n=0;n<e;n++)for(let e=0;e<t;e++){let a=i+n*(t+1)+e,o=a+t+1;r?(this.tri(a,o,a+1),this.tri(a+1,o,o+1)):(this.tri(a,a+1,o),this.tri(a+1,o+1,o))}}tube(e,t,n,r,i={},a=1){let o=this.count,s=new H,c=new H(.2,.1,.97),l=new H,u=e.map(([e,t,n])=>new H(-e*a,t,n));u.forEach((o,d)=>{s.copy(u[Math.min(d+1,u.length-1)]).sub(u[Math.max(0,d-1)]).normalize(),c.addScaledVector(s,-c.dot(s)),c.lengthSq()<1e-6&&c.set(0,1,0).addScaledVector(s,-s.y),c.normalize(),l.crossVectors(s,c);let f=d/(u.length-1);for(let o=0;o<n;o++){let s=o/n*Math.PI*2,u=Math.cos(s),p=Math.sin(s),m=[c.x*u+l.x*p,c.y*u+l.y*p,c.z*u+l.z*p];this.add({s:e[d][0]-m[0]*t[d]/a,y:e[d][1]+m[1]*t[d],z:e[d][2]+m[2]*t[d],n:m,u:f,v:o/n,part:r,jaw:i.jaw,flap:i.flap?.(f),row:i.row})}});for(let e=0;e<u.length-1;e++)for(let t=0;t<n;t++){let r=o+e*n+t,i=o+e*n+(t+1)%n;this.tri(r,i,r+n),this.tri(i,i+n,r+n)}}ball(e,t,n,r,i,a,o=0,s=1){this.grid(10,12,(c,l)=>{let u=c*Math.PI,d=l*Math.PI*2,f=Math.cos(u)*(o||1),p=Math.sin(u)*Math.cos(d),m=Math.sin(u)*Math.sin(d);return{s:e-p*r/a,y:t+m*r,z:n+f*r*s,n:[p,m,f],u:c,v:l,part:i}},o>=0)}build(){let e=new _s,t={position:3,normal:3,aUv:2,aPart:1,aJaw:1,aFlap:2};for(let n of Object.keys(t))e.setAttribute(n,new es(new Float32Array(this.a[n]),t[n]));return e.setIndex(this.idx),e}};function o0(e){let t=e.len,n=e.height*t/2,r=e.width*t/2,i=e.plan===`ray`?2.1:1,a=e=>e<.075?.42+.58*Math.sqrt(1-(1-Math.max(0,e)/.075)**2):1,o=t=>i0(e.top,t)*n*a(t),s=t=>i0(e.bottom,t)*n*a(t),c=t=>i0(e.side,t)*r*a(t);return{L:t,H:n,W:r,top:o,bottom:s,side:c,at:(t,n)=>{let r=Math.cos(n),a=Math.sin(n);return[(a>0?o(t):s(t))*Math.sign(a)*Math.abs(a)**i,c(t)*Math.sign(r)*Math.abs(r)**(e.plan===`dragon`?.85:1)]}}}var s0=.24;function c0(e,t){let n=Math.sin(Math.PI*tc(t,0,1));switch(e){case`soft`:return Math.sin(Math.PI*t**.62)**.8*(1-t*.35);case`spiky`:return(t<.62?Math.sin(Math.PI*Math.min(1,.12+t*1.15))**.6:.62+.3*Math.sin((t-.62)*8.3))*(1-.25*Math.abs(Math.sin(t*Math.PI*11))*(t<.62?1:.2))*Math.min(1,t*9,(1-t)*6);case`ribbon`:return Math.min(1,t*7,(1-t)*5)*(.86+.14*Math.sin(t*60));case`sail`:return Math.min(1,t*1.25)**1.4*Math.min(1,(1-t)*5)*(1+.4*n);case`greatsail`:return Math.sin(Math.PI*t**.55)**.45*(1-.34*t)*(1-.1*Math.abs(Math.sin(t*Math.PI*17)));case`shark`:return Math.min(1,t*2.1)*Math.min(1,(1-t)*3+.1);case`mane`:return(.42+.58*Math.abs(Math.sin(t*Math.PI*21))**1.6)*Math.min(1,t*10+.45)*(1-t*.45);case`plume`:return(.24+.76*Math.abs(Math.sin(t*Math.PI*5))**.7)*(1.1-t*.6)*Math.min(1,t*14+.2);case`none`:return 0}}function l0(e,t){let n=Math.abs(t);switch(e){case`fork`:return .42+.62*n**1.5;case`fan`:return .86+.12*Math.cos(n*3)-.05*Math.abs(Math.sin(t*14));case`moon`:return .26+.9*n**2.1;case`shark`:return t>0?.3+1.05*n**1.7:.3+.5*n**1.5;case`point`:return 1-.35*n;case`plume`:return .6+.5*Math.abs(Math.cos(t*Math.PI*2.5))}}var u0={fork:.78,fan:.92,moon:1.12,shark:1.02,point:.34,plume:.95},d0=new Map,f0=`varying vec2 vUv; varying vec3 vN, vW, vL; varying float vPart, vT; 
uniform vec3 uJ[18]; uniform float uLen, uPhase, uJaw, uPuff, uWing, uInflate, uHalf;
attribute vec2 aUv, aFlap; attribute float aPart, aJaw;
void spine(float s, out vec3 C, out vec3 T){
  float k = clamp(s, 0., 1.); float f = k*${17 .toFixed(1)}; int i = int(min(floor(f), ${16 .toFixed(1)})); float t = f - float(i);
  vec3 a = uJ[max(i - 1, 0)], b = uJ[i], c = uJ[i + 1], d = uJ[min(i + 2, 17)];
  if (i == 0) a = b*2. - c; if (i == 16) d = c*2. - b;
  C = .5*(2.*b + (c - a)*t + (2.*a - 5.*b + 4.*c - d)*t*t + (3.*b - a - 3.*c + d)*t*t*t);
  T = -normalize(.5*((c - a) + 2.*(2.*a - 5.*b + 4.*c - d)*t + 3.*(3.*b - a - 3.*c + d)*t*t));
  C -= T*(s - k)*uLen;
}
vec3 rig(out vec3 N){
  float s = position.x; vec3 C, T; spine(s, C, T);
  vec3 S = normalize(cross(T, vec3(0., 1., 0.))); vec3 U = cross(S, T);
  vec3 q = vec3(0., position.yz);
  if (aPart < 6.5 && aPart != 1.) q.yz *= 1. + uPuff*.34*smoothstep(.06, .3, s)*smoothstep(.95, .6, s);
  if (aPart == 6.) q.yz *= 1. + uPuff*.06;
  // 턱: 경첩에서 멀수록 크게 내려간다
  q.y -= aJaw*uJaw*.62; q.x -= aJaw*uJaw*.1;
  // 지느러미 펄럭임과 노젓기
  if (aFlap.x < 0.) { q.y += aFlap.y*sin(uPhase*.62)*.9; q.x += aFlap.y*cos(uPhase*.62)*.45; }
  else q.z += aFlap.x*sin(uPhase*1.15 - s*11. - aFlap.y*1.7);
  if (uWing > 0.) { float w = abs(position.z)/uHalf; float b = w*w*uHalf*uWing; q.y += b*sin(uPhase - w*1.5 - s*3.2)*.85 + b*.22; }
  N = normalize(T*normal.x + U*normal.y + S*normal.z);
  return C + T*q.x + U*q.y + S*q.z + N*uInflate;
}
void main(){
  vec3 n; vec3 p = rig(n); vUv = aUv; vPart = aPart; vL = position; vT = position.z/uHalf;
  vec4 w = modelMatrix*vec4(p, 1.); vW = w.xyz; vN = normalize(mat3(modelMatrix)*n);
  gl_Position = projectionMatrix*viewMatrix*w;
}`,p0=`varying vec2 vUv; varying vec3 vN, vW, vL; varying float vPart, vT;
uniform vec3 uBack, uBelly, uFin, uMark; uniform vec2 uScales; uniform float uGloss, uFreeze, uFrenzy, uHit, uSil, uGlass, uEmit, uDead, uShow; uniform int uPat; uniform vec3 uEye;
${n0}
float band(float x, float w){ float f = abs(fract(x) - .5)*2.; return smoothstep(w, w - .16, f); }
void main(){
  int part = int(vPart + .5); vec3 N = normalize(vN); if (!gl_FrontFacing) N = -N;
  vec3 V = normalize(cameraPosition - vW); float s = vUv.x, y = vUv.y;
  vec3 c; float gloss = uGloss, alpha = 1.; vec3 glow = vec3(0.);
  if (part == 0) {
    float n = texture2D(uNoise, vec2(s*1.6, y*.35)).r; float n2 = texture2D(uNoise, vec2(s*5., y*1.1)).g;
    float cs = smoothstep(-.42, .3, y + (n - .5)*.3);
    c = mix(uBelly, uBack, cs); c *= mix(1.05, .66, smoothstep(.45, 1., y));
    c = mix(c, mix(uBack, uMark, .3), .28*smoothstep(.12, .0, abs(y - .06))*smoothstep(.2, .3, s)); // 옆줄
    if (uPat == 1) { vec2 q = vec2(s*16., y*5.); q.x += .5*floor(mod(q.y, 2.)); float d = length((fract(q) - .5)*vec2(1., 1.)); c = mix(c, uMark, smoothstep(.27, .2, d)*smoothstep(-.1, .25, y)*.85); }
    else if (uPat == 2) c = mix(c, uMark, smoothstep(.54, .68, n + n2*.16)*smoothstep(-.5, .1, y)*.8);
    else if (uPat == 3) c = mix(c, uMark, band(s*5.5 + sin(y*2.)*.09 + (n2 - .5)*.2, .46)*smoothstep(-.6, .2, y)*smoothstep(.15, .28, s)*.82);
    else if (uPat == 4) { c = mix(c, uMark, band(s*13. + (n2 - .5)*.25, .42)*.88); c = mix(c, uFin, smoothstep(.16, .05, abs(band(s*13., .62) - .5))*.5); }
    else if (uPat == 5) { c = mix(c, vec3(.2,.34,.17), smoothstep(.42, .7, n2*.6 + n*.4 + y*.22)*.85); c = mix(c, uMark, smoothstep(.72, .78, texture2D(uNoise, vec2(s*7., y*2.)).a)*.55*smoothstep(-.4, 0., y)); }
    else if (uPat == 6) c = mix(uBack, uMark, band(s*6. + y*.42, .48)*smoothstep(.12, .2, s));
    else if (uPat == 7) { float w = .1 + .05*sin(s*24.); c = mix(c, uMark, smoothstep(w, w - .06, abs(y - .22 - .1*sin(s*8.)))*smoothstep(.12, .24, s)); glow += uMark*uEmit*smoothstep(.06, .0, abs(y - .22 - .1*sin(s*8.)))*.5; }
    else if (uPat == 8) { float r = length(vec2((s - .3)*1.5, vT)); float vein = smoothstep(.055, .0, abs(fract(atan(vT, s - .02)*7. + n*.25) - .5))*smoothstep(.05, .22, r); c = mix(c, uMark, vein*.8); c = mix(c, uFin, smoothstep(.3, 1., abs(vT))*.6); glow += uMark*vein*.22; }
    else if (uPat == 9) { float d = texture2D(uNoise, vec2(s*2.2, y*.42 + .3)).b; c = mix(c, uMark, smoothstep(.34, .22, d)*.9*smoothstep(-.75, -.2, y)); glow += uMark*uEmit*smoothstep(.2, .1, d)*.35; }
    else if (uPat == 10) { vec2 q = vec2(s*uScales.x*.36, asin(clamp(y, -1., 1.))*uScales.y*.36); q.x += .5*mod(floor(q.y), 2.); vec2 f = fract(q) - .5; float e = max(abs(f.x)*1.05, abs(f.y)); float seam = smoothstep(.38, .5, e);
      c *= 1. - seam*.62; c = mix(c, uMark, seam*.3*uEmit); glow += uMark*seam*uEmit*.42*(.6 + .4*sin(uTime*2. - s*18.)); N = normalize(N + vec3(f.x, f.y, 0.)*.32*(1. - uSil)); }
    else if (uPat == 11) { float z = abs(fract(s*7.) - .5)*2.; float line = y - .3 + (z - .5)*.52; float w = smoothstep(.11, .06, abs(line))*smoothstep(.2, .28, s)*smoothstep(.9, .8, s); c = mix(c, uMark, w); glow += uMark*w*uEmit*(.8 + .5*sin(uTime*9. + s*20.)); }
    if (uPat != 10) { // 비늘
      vec2 q = vec2(s*uScales.x, asin(clamp(y, -1., 1.))*uScales.y); q.x += .5*mod(floor(q.y), 2.); vec2 f = fract(q) - vec2(.5, .5); float d = length(f - vec2(.18, 0.));
      float fade = (1. - smoothstep(.25, .7, fwidth(q.x) + fwidth(q.y)))*smoothstep(.17, .3, s)*uGloss; float edge = smoothstep(.42, .62, d);
      c *= 1. - edge*.42*fade; c += (1. - edge)*.05*fade; N = normalize(N + (vec3(f.x, f.y, 0.)*.55)*fade);
    }
    // 아가미
    float gx = uEye.x + uEye.z*1.9 + .035; float gill = smoothstep(.013, .0, abs(s - gx - .045*(1. - y*y)))*smoothstep(.78, .6, abs(y + .1)); c *= 1. - gill*.6*step(vL.x, .5);
    c = mix(c, c*.72, smoothstep(gx + .05, gx - .02, s)*.25);
    float nv = 1. - max(dot(N, V), 0.); vec3 irid = .5 + .5*cos(6.283*(nv*1.1 + s*1.4 + y*.3 + vec3(0., .33, .67)));
    c += irid*uGloss*.16*(.3 + nv);
    if (uGlass > .5) { float w = abs(vT); alpha = mix(.94, .46, smoothstep(.12, .85, w)); glow += uFin*.16*smoothstep(.75, 1., w); }
  } else if (part == 1) {
    float ray = abs(fract(vUv.x*14. + .02*sin(vUv.y*9.)) - .5)*2.; ray = smoothstep(.68, .96, ray);
    c = mix(mix(uBack, uFin, .62), uFin, smoothstep(0., .5, y)); c = mix(c, uMark, smoothstep(.72, 1., y)*.42); c *= 1. - ray*.34; c += .12*ray*y;
    alpha = mix(1., .74, smoothstep(.1, .8, y)*(1. - ray*.7)); gloss = .35;
    float thru = max(dot(-N, vW.y < 0. ? uSunW : uSunDir), 0.); glow += c*uSunCol*thru*.32 + uFin*uEmit*smoothstep(.55, 1., y)*.35;
    if (vUv.y > .985) alpha *= .85;
  } else if (part == 2) {
    float r = vUv.x*3.1416; float pupil = smoothstep(.6, .54, r);
    c = mix(mix(uMark, vec3(1.,.92,.7), .35), vec3(.015), pupil); c = mix(c, vec3(.03), smoothstep(1.02, 1.16, r)*.86); c *= mix(.6, 1.1, smoothstep(.5, .95, r)); gloss = 2.6;
    glow += uMark*uEmit*(1. - pupil)*smoothstep(1.1, .8, r)*.8; glow += smoothstep(.2, .1, length(vec2(cos(vUv.y*6.283), sin(vUv.y*6.283))*r - vec2(.24, .34)))*vec3(1.2);
  } else if (part == 3) { c = mix(vec3(.34,.05,.07), vec3(.06,.008,.015), smoothstep(0., .5, .5 - abs(vUv.y - .5))); gloss = .15; }
  else if (part == 4) { c = vec3(.95,.93,.82); gloss = .8; }
  else if (part == 5) { c = mix(uMark, uBack, smoothstep(.1, 0., vUv.x)*.6)*(1. - .22*smoothstep(.6, 1., sin(vUv.x*60.))); gloss = .9; }
  else if (part == 6) { c = mix(uBack*.8, uBelly, vUv.x); gloss = .4; }
  else if (part == 7) { c = uMark; float pulse = .75 + .25*sin(uTime*3.); glow += uMark*2.8*pulse; }
  else if (part == 8) { c = vUv.x > .75 ? vec3(.08,.07,.06) : mix(vec3(.5,.47,.42), vec3(.88,.85,.76), vUv.x); gloss = .15; }
  else { c = mix(uBack, uFin, vUv.x); gloss = .3; glow += uFin*uEmit*vUv.x*.4; }

  if (uSil > .5) { float e = pow(1. - max(dot(N, V), 0.), 2.); gl_FragColor = vec4(vec3(.012,.03,.06) + vec3(.1,.34,.5)*e*.55, 1.); return; }
  c = mix(c, vec3(dot(c, vec3(.3,.5,.2)))*.85, uDead*.35);
  float ice = uFreeze*(.62 + .38*texture2D(uNoise, vL.xy*.6 + vL.z*.4).b); c = mix(c, vec3(.55,.82,1.)*(.35 + dot(c, vec3(.33))*.9), ice*.78); gloss += uFreeze*.8;
  vec3 o = lit(c, N, vW, gloss*.85);
  float rim = pow(1. - max(dot(N, V), 0.), 3.); float up = N.y*.5 + .5;
  o += rim*up*mix(uWTop, uSunCol, .35)*(.34 + uShow*.3);
  o += uShow*c*(.26 + .3*max(dot(N, V), 0.));
  o += glow*(1. - uFreeze*.7);
  float beat = .7 + .3*sin(uTime*18.); o += uFrenzy*vec3(2.1,.08,.04)*(pow(1. - max(dot(N, V), 0.), 2.)*1.3 + .12)*beat;
  o += uFreeze*vec3(.4,.75,1.)*rim*.8; o += uHit*vec3(1.1)*(.35 + rim);
  gl_FragColor = vec4(atmos(o, vW), alpha);
}`,m0=`varying vec2 vUv; varying vec3 vN, vW, vL; varying float vPart, vT; uniform float uFreeze; ${n0}
void main(){
  vec3 V = normalize(cameraPosition - vW); float n = texture2D(uNoise, vL.xy*.42 + vL.z*.3).b; float n2 = texture2D(uNoise, vL.xy*1.3 - vL.z*.7).b;
  vec3 N = normalize(vN + vec3(n - .4, n2 - .4, .4 - n)*1.05); float f = pow(1. - abs(dot(N, V)), 2.);
  float n3 = texture2D(uNoise, vL.xy*.8 + vec2(vL.z, -vL.z)*.5 + n*.3).a; float crack = smoothstep(.035, .0, abs(n3 - .5))*.9 + smoothstep(.05, .0, abs(n2 - .3))*.4;
  vec3 c = mix(vec3(.3,.62,.95), vec3(.92,.99,1.), f) + crack*.35; c += uSunCol*pow(max(dot(reflect(-V, N), uSunW), 0.), 24.)*2.;
  gl_FragColor = vec4(atmos(c*(uAmbUp*.6 + .55), vW), uFreeze*clamp(.2 + f*.72 + crack*.3, 0., .92));
}`,h0=class{species;group=new da;joints=Array.from({length:18},()=>new H);lag=new Float32Array(18);ice;phase=0;uniforms;constructor(e){var t;this.species=e;let n=e.body,r=n.len,i=e.colors,a=n.plan===`eel`||n.plan===`dragon`?78:n.plan===`ray`?60:n.pattern===`plates`?30:34;this.uniforms={...Y,uJ:{value:this.joints},uLen:{value:r},uPhase:{value:0},uJaw:{value:0},uPuff:{value:0},uWing:{value:n.plan===`ray`?.62:0},uInflate:{value:0},uHalf:{value:n.width*r/2},uBack:{value:new G(i.back)},uBelly:{value:new G(i.belly)},uFin:{value:new G(i.fin)},uMark:{value:new G(i.mark)},uScales:{value:new V(a,a*(n.height+n.width)*.5/1.35)},uGloss:{value:n.gloss},uPat:{value:c.indexOf(n.pattern)},uEye:{value:new H(n.eye.s,n.eye.y,n.eye.size)},uFreeze:{value:0},uFrenzy:{value:0},uHit:{value:0},uSil:{value:0},uDead:{value:0},uShow:{value:0},uGlass:{value:+(n.plan===`ray`)},uEmit:{value:e.spotId===`abyss`?.75:0}};let o=((t=d0.get(e.id))||(t={body:function(e){let t=e.body,n=o0(t),{L:r}=n,i=new a0,a=M(e.hp*7+e.id.length),o=t.plan===`eel`||t.plan===`dragon`,s=o?84:46,c=e=>o?e**1.25:e**1.15,l=(e,t)=>{let[i,a]=n.at(e,t-.001),[o,s]=n.at(e,t+.001),c=Math.max(0,e-.006),l=Math.min(1,e+.006),[u,d]=n.at(c,t),[f,p]=n.at(l,t),m=new H(0,o-i,s-a),h=new H(-(l-c)*r,f-u,p-d),g=new H().crossVectors(m,h).normalize(),[_,v]=n.at(e,t);return g.y*_+g.z*v<0&&g.negate(),e<.004&&g.lerp(new H(1,g.y*.4,0),.75).normalize(),[g.x,g.y,g.z]},u=e=>e<t.mouth?(1-e/t.mouth)**1.1*t.mouth*r:0,d=(e,t,r)=>{let[i,a]=n.at(e,t);return{s:e,y:i,z:a,n:l(e,t),u:e,v:Math.sin(t),part:r0.body,jaw:r?u(e):0}},f=-.24,p=Math.PI+s0;i.grid(s,18,(e,t)=>d(c(e),K(f,p,t),!1)),i.grid(s,14,(e,t)=>d(c(e),K(p,Math.PI*2+f,t),!0));let m=(e,t,r)=>{let[i,a]=n.at(e,t);return{s:e+.002,y:i,z:a*.97,n:[.3,0,Math.sign(a)],u:e,v:r,part:r0.mouth,jaw:r*u(e)}};i.grid(8,1,(e,n)=>m(e*t.mouth,f,n),!0),i.grid(8,1,(e,n)=>m(e*t.mouth,p,n));let[h]=n.at(0,f),g=n.at(0,f)[1],_=(e,t,r)=>{let a=i.add({s:-.004,y:h*.9+(r?-.1:.25)*n.H*.2,z:0,n:[1,0,0],u:0,v:r?-.5:.3,part:r0.body,jaw:r*u(0)}),o=[];for(let n=0;n<=12;n++)o.push(i.add({...d(0,K(e,t,n/12),r===1)}));for(let e=0;e<12;e++)i.tri(a,o[e],o[e+1])};_(f,p,0),_(p,Math.PI*2+f,1),i.grid(1,1,(e,t)=>({s:.004,y:h,z:K(g,-g,e),n:[1,0,0],u:0,v:t,part:r0.mouth,jaw:t*u(0)}));let v=t.eye.size*r,y=Math.asin(tc(t.eye.y,-1,1));for(let e of[1,-1]){let[a,o]=n.at(t.eye.s,e>0?y:Math.PI-y);t.plan===`ray`?i.ball(t.eye.s,n.top(t.eye.s)*.95,e*n.W*.13,v,r0.eye,r,e):i.ball(t.eye.s,a,o-e*v*.42,v,r0.eye,r,e)}let b=e=>t.extras.includes(e);if(b(`teeth`)){let e=t.plan===`dragon`?9:11,a=t.mouth*r*(o?.13:.12);for(let o of[1,-1])for(let s=0;s<e;s++)for(let c of[0,1]){let l=t.mouth*(.03+.8*(s+c*.5)/e),d=o>0?f:p,[m,h]=n.at(l,d),g=a*(s%3==0?1.35:.85)*(1-s/e*.45),_=c?g:-g;i.tube([[l,m-_*.15,h*.95],[l,m+_*.45,+h],[l,m+_,h*.93]],[g*.26,g*.17,5e-4],5,r0.tooth,{jaw:c*u(l)},r)}}if(b(`spikes`))for(let e=0;e<150;e++){let a=.1+.72*((e+.5)/150),o=e*2.39996,[s,c]=n.at(a,o),u=l(a,o),d=.075*r;Math.abs(a-t.eye.s)<.07&&Math.sin(o)>.1||i.tube([[a,s,c],[a-u[0]*d/r,s+u[1]*d,c+u[2]*d]],[d*.16,.001],4,r0.spike,{},r)}if(b(`bill`)&&i.tube([[.05,n.top(0)*.6,0],[-.02,n.top(0)*.35,0],[-.16,.004*r,0],[-.34,-.002*r,0]],[.02,.0155,.0075,.001].map(e=>e*r),9,r0.horn,{},r),b(`lamp`)){let e=n.top(.12);i.tube([[.15,e*.94,0],[.09,e*1.5,0],[-.04,e*1.92,0],[-.17,e*1.8,0],[-.23,e*1.42,0]],[.016,.011,.009,.007,.007].map(e=>e*r),7,r0.hair,{flap:e=>e*e*.12*r,row:.3},r),i.grid(8,10,(t,n)=>{let i=t*Math.PI,a=n*Math.PI*2,o=.058*r,s=[Math.sin(i)*Math.cos(a),Math.cos(i),Math.sin(i)*Math.sin(a)];return{s:-.23-s[0]*o/r,y:e*1.24+s[1]*o,z:s[2]*o,n:s,u:t,v:n,part:r0.glow,flap:.12*r,row:.3}},!0)}if(b(`beard`)){let e=t.plan===`dragon`;for(let o=0;o<9;o++){let s=t.mouth*(e?.5:.35)+o/9*t.mouth*.8,c=(o%3-1)*n.side(s)*.45,l=-n.bottom(s)*.93,d=r*(e?.045:.1)*(.7+a()*.6);i.tube([[s,l,c],[s+.012,l-d*.4,c*1.1],[s+.03,l-d*.8,c*1.1],[s+.05,l-d,c*1.1]],[.09,.075,.045,.004].map(e=>e*d),5,r0.hair,{jaw:u(s),flap:e=>e*e*d*.6,row:o},r)}}if(b(`barnacles`))for(let e=0;e<34;e++){let e=W(a,.14,.72),t=Math.PI/2+W(a,-1.05,1.05),[o,s]=n.at(e,t),c=l(e,t),u=r*W(a,.008,.02),d=u*1.1;i.tube([[e,o,s],[e-c[0]*d/r,o+c[1]*d,s+c[2]*d],[e-c[0]*d*.6/r,o+c[1]*d*.6,s+c[2]*d*.6]],[u,u*.55,u*.2],7,r0.shell,{},r)}if(b(`horns`))for(let e of[1,-1]){let t=n.top(.09),a=n.side(.09)*.45*e;i.tube([[.092,t*.85,a],[.115,t*1.5,a*1.5],[.15,t*1.9,a*2],[.19,t*1.95,a*2.2],[.215,t*2.3,a*2.2]],[.0105,.0088,.0066,.004,5e-4].map(e=>e*r),8,r0.horn,{},r),i.tube([[.135,t*1.75,a*1.8],[.142,t*2.15,a*2.4],[.15,t*2.5,a*2.6]],[.005,.0035,4e-4].map(e=>e*r),6,r0.horn,{},r);for(let e=0;e<4;e++){let n=t*(.55-e*.42);i.tube([[.1,n,a*1.9],[.125,n*1.4,a*3.2],[.155-e*.004,n*1.9,a*3.7]],[.006,.0038,4e-4].map(e=>e*r),5,r0.horn,{},r)}}if(b(`whiskers`))for(let e of[1,-1]){let t=n.side(.02)*.8*e,a=n.top(.02)*.15;i.tube(Array.from({length:12},(n,i)=>{let o=i/11;return[.012-.03*Math.sin(o*2.4)+o*o*.2,a+Math.sin(o*Math.PI)*.02*r-o*.012*r,t+e*r*.05*Math.sin(o*2.2)]}),Array.from({length:12},(e,t)=>r*.0042*(1-t/11.6)),6,r0.hair,{flap:e=>e*e*r*.05,row:e},r)}return i.build()}(e),fin:function(e){let t=e.body,n=o0(t),{L:r}=n,i=new a0,a=t.dorsal,o=t.plan===`eel`||t.plan===`dragon`;if(a.kind!==`none`){let e={soft:.5,spiky:.35,ribbon:.25,sail:.75,greatsail:.42,shark:.95,mane:.9,plume:1.15,none:0}[a.kind],s={soft:.28,spiky:.14,ribbon:.5,sail:.3,greatsail:.22,shark:.04,mane:.45,plume:.6,none:0}[a.kind];i.grid(o?130:a.kind===`greatsail`?72:48,6,(t,i)=>{let c=K(a.from,a.to,t),l=c0(a.kind,t)*a.h*r;return{s:c+i*l*e/r,y:n.top(Math.min(1,c))*.9+i*l,z:0,n:[0,.15,1],u:t*(o?5:1),v:i,part:r0.fin,flap:s*i*i*l,row:t*6}}),t.plan===`fish`&&(a.kind===`shark`||a.kind===`greatsail`)&&i.grid(8,3,(e,t)=>{let i=.045*r*Math.sin(Math.PI*Math.min(1,e*.8+.2)),a=.84+e*.05;return{s:a+t*i/r,y:n.top(a)*.9+t*i,z:0,n:[0,0,1],u:e,v:t,part:r0.fin,flap:.1*t*i}})}let s=t.tail,c=u0[s.kind],l=(n.top(1)+n.bottom(1))/2;i.grid(30,9,(e,t)=>{let n=e*2-1,i=l0(s.kind,n)*s.size*r*t,a=n*c;return{s:.985+Math.cos(a)*i/r,y:n*l*(1-t)+Math.sin(a)*i,z:0,n:[0,0,1],u:e,v:t,part:r0.fin,flap:.22*t*t*s.size*r,row:n*1.2}}),t.plan===`fish`&&i.grid(16,5,(e,i)=>{let o=c0(a.kind===`sail`?`sail`:`soft`,e)*(a.kind===`sail`?a.h*.9:Math.min(.11,t.height*.42))*r,s=K(.62,a.kind===`sail`?.9:.82,e);return{s:s+i*o*.7/r,y:-n.bottom(s)*.9-i*o,z:0,n:[0,-.15,1],u:e,v:i,part:r0.fin,flap:.24*i*i*o,row:3+e*3}}),t.plan===`eel`&&i.grid(90,4,(e,t)=>{let i=K(.42,1,e),o=c0(`ribbon`,e)*a.h*.7*r;return{s:i+t*o*.25/r,y:-n.bottom(i)*.9-t*o,z:0,n:[0,-.15,1],u:e*4,v:t,part:r0.fin,flap:.5*t*t*o,row:2+e*6}});let u=(e,t,a,o,s,c,l)=>{for(let u of[1,-1]){let[d,f]=n.at(e,u>0?t:Math.PI-t);i.grid(10,7,(t,n)=>{let i=a*r*n*(.62+.42*Math.sin(Math.PI*Math.min(1,t*.8+.28))),p=(t-.35)*.95;return{s:e+(t-.5)*o*(1-n*.2)+i*(l+p*.45)/r,y:d-i*(c+p*.5),z:f*.92+u*i*s,n:[.2,s,u*c+u*.3],u:t,v:n,part:r0.fin,flap:-1,row:n*n*a*r*.34}},u<0)}};if(t.pectoral>0){let e=a.kind===`shark`;u(t.plan===`dragon`?.17:t.plan===`eel`?.09:t.plan===`puffer`?.4:.29,e?-.62:-.24,t.pectoral,e?.12:o?.035:.095,e?.86:.62,e?.36:.3,e?.62:.66),t.plan===`fish`&&u(.44,-.95,t.pectoral*.66,.075,.3,.72,.62),t.plan===`dragon`&&u(.56,-.4,t.pectoral*.7,.03,.62,.4,.66)}if(t.extras.includes(`streamers`)){let e=l0(s.kind,1)*s.size*r,t=c,n=.007*r;for(let a of[1,-1])i.tube(Array.from({length:8},(n,i)=>{let o=i/7;return[.985+Math.cos(t)*e*.97/r+o*.34,a*(Math.sin(t)*e*.97*(1-o*.25)),0]}),Array.from({length:8},(e,t)=>n*(1.2-t/7)),5,r0.hair,{flap:e=>.22*s.size*r*(1+e*.6),row:a*1.2},r)}return i.build()}(e)},d0.set(e.id,t)),t),s=n.plan===`ray`,l=e=>new bu({uniforms:this.uniforms,vertexShader:f0,fragmentShader:p0,...e}),u=new bc(o.body,l({side:2,transparent:s})),d=new bc(o.fin,l({side:2,transparent:!0}));this.ice=new bc(o.body,new bu({uniforms:{...this.uniforms,uInflate:{value:.028*r**.5}},vertexShader:f0,fragmentShader:m0,transparent:!0,depthWrite:!1,side:0})),u.renderOrder=1,d.renderOrder=2,this.ice.renderOrder=3;for(let e of[u,d,this.ice])e.frustumCulled=!1,this.group.add(e);this.ice.visible=!1,this.swim(0)}swim(e,{freq:t=1,amp:n=1,turn:r=0,stiff:i=1}={}){let{plan:a,len:o,swim:s}=this.species.body;this.phase+=s.freq*t*e,this.uniforms.uPhase.value=this.phase,this.ice.visible=this.uniforms.uFreeze.value>.01;let c=o/17,l=a===`eel`||a===`dragon`;this.lag[0]=r;let u=Math.min(1,e*(l?9:14));for(let e=1;e<18;e++)this.lag[e]+=(this.lag[e-1]-this.lag[e])*u;let d=this.joints[0].set(o*(l?.36:.42),0,0).x,f=0,p=0,m=0,h=0;for(let e=1;e<18;e++){let t=e/17,r=l?.3+.7*t:.1+.9*t**1.6,o=this.phase-t*s.waves*Math.PI*2,u=this.lag[e]*i+r*s.amp*n*Math.sin(o),g=a===`dragon`?r*.46*n*Math.sin(o*.7+1):a===`eel`?r*.16*n*Math.sin(o*.6):0;d-=Math.cos(u)*Math.cos(g)*c,p-=Math.sin(u)*Math.cos(g)*c,f+=Math.sin(g)*c,this.joints[e].set(d,f,p),m+=p,h+=f}m/=18,h/=18;for(let e of this.joints)e.z-=m,e.y-=h}get middle(){return(this.joints[0].x+this.joints[17].x)/2-this.species.body.len*(this.species.body.extras.includes(`bill`)?-.07:.05)}mouth(e){let t=this.joints[0],n=this.joints[1],r=this.species.body.extras.includes(`bill`)?.02:0;return e.set(t.x+(t.x-n.x)*r,t.y-this.species.body.height*this.species.body.len*.04,t.z),this.group.localToWorld(e)}dispose(){this.group.traverse(e=>{e instanceof bc&&e.material.dispose()})}},g0=`
float cloudN(vec2 p){
  return texture2D(uNoise, p*.045 + uTime*vec2(.0016,.0007)).r*.62 + texture2D(uNoise, p*.13 + uTime*vec2(.0026,.001)).g*.27 + texture2D(uNoise, p*.42).a*.11;
}
vec4 clouds(vec3 d){
  if (d.y < .005) return vec4(0.);
  vec2 p = d.xz/(d.y + .16)*1.7 + 3.;
  float n = cloudN(p);
  float edge = mix(.74, .26, uSky.x);
  float a = smoothstep(edge, edge + .2, n)*smoothstep(.01, .16, d.y);
  if (a <= .001) return vec4(0.);
  float lit = clamp((n - cloudN(p + normalize(uSunDir.xz + 1e-3)*.42))*3.4 + .56, 0., 1.);
  vec3 c = mix(uCloudD, uCloudC, lit*(1. - .35*smoothstep(edge + .1, edge + .45, n)));
  float s = max(dot(d, uSunDir), 0.);
  c += uSunCol*(pow(s, 9.)*.7*(1. - a*.6) + lit*.12);
  float b = max(dot(d, uBoltDir), 0.);
  c += vec3(.75,.82,1.)*uSky.z*(.2 + pow(b, 10.)*2.6)*(.4 + n);
  return vec4(c, a);
}`,_0=class{group=new da;sea;ringAt=0;uniforms={...Y,uCenter:{value:new V},uRings:{value:Array.from({length:8},()=>new ii(0,0,-99,0))},uIce:{value:new ii(0,0,0,0)},uShadow:{value:new ii(0,0,0,0)},uShadowLen:{value:1},uShore:{value:new ii(0,6,9,1)},uShoreCol:{value:new G}};constructor(){let e=new bu({uniforms:this.uniforms,side:2,vertexShader:`uniform vec2 uCenter; varying vec2 vP; varying vec3 vW; varying float vH; ${n0} ${t0}
      void main(){
        vP = position.xz + uCenter; float d = length(position.xz); vec3 n;
        float fade = 1. - smoothstep(60., 320., d);
        vec3 o = waveAt(vP, fade, n); vW = o; vH = o.y;
        gl_Position = projectionMatrix*viewMatrix*vec4(o, 1.);
      }`,fragmentShader:`varying vec2 vP; varying vec3 vW; varying float vH;
      uniform vec4 uRings[8]; uniform vec4 uIce, uShadow, uShore; uniform vec3 uShoreCol; uniform float uShadowLen;
      ${n0} ${t0} ${g0}
      void main(){
        vec3 V = cameraPosition - vW; float dist = length(V); V /= dist;
        vec3 N; waveAt(vP, 1. - smoothstep(60., 320., dist), N);
        vec4 r1 = texture2D(uRipple, vP*.085 + uTime*vec2(.012,.02));
        vec4 r2 = texture2D(uRipple, vP*.031 - uTime*vec2(.009,.006));
        vec4 r3 = texture2D(uRipple, vP*.31 + uTime*vec2(-.03,.026));
        vec4 r4 = texture2D(uRipple, vP*.93 + uTime*vec2(.05,-.04));
        vec2 rn = (r1.xy - .5)*.4 + (r2.xy - .5)*.42 + (r3.xy - .5)*.36*exp(-dist*.05) + (r4.xy - .5)*.42*exp(-dist*.16);
        rn *= .55 + uAmp*.35;
        float foam = 0.; float bright = 0.;
        for (int i = 0; i < 8; i++) {
          vec4 q = uRings[i]; float t = uTime - q.z; if (q.w <= 0. || t < 0. || t > 5.) continue;
          vec2 dv = vP - q.xy; float d = length(dv); float front = t*(1.6 + q.w*.9);
          float env = exp(-pow((d - front)*(.9/(.5 + t*.35)), 2.))*exp(-t*1.1)*q.w;
          float w = sin((d - front)*(9. - t))*env;
          rn += normalize(dv + 1e-4)*w*.85; bright += max(w, 0.)*.5;
          foam += smoothstep(1.2 + q.w, 0., d)*exp(-t*1.7)*q.w*.62*smoothstep(.42, .8, r3.b + .1*r4.b);
        }
        N = normalize(N + vec3(rn.x, 0., rn.y));
        vec3 c;
        if (cameraPosition.y >= 0.) {
          float nv = max(dot(N, V), 0.);
          float fr = .025 + .975*pow(1. - nv, 5.);
          fr *= 1. - .35*smoothstep(20., 200., dist);
          vec3 R = reflect(-V, N); R.y = abs(R.y) + .02; R = normalize(R);
          vec3 refl = skyColor(R);
          vec4 k = clouds(R); refl = min(mix(refl, min(k.rgb, uCloudC*1.1), k.a*.28), vec3(1.5));
          float shore = uShore.w*smoothstep(uShore.z, uShore.z*.25, length(vP - uShore.xy) + (r2.b - .5)*3.);
          vec3 body = mix(uSeaDeep, uSeaShallow, clamp(.2 + (1. - nv)*.35 + vH*.42 + shore*.75, 0., 1.));
          body += uShoreCol*shore*(.28 + caustic(vP*1.6)*.9);
          float crest = smoothstep(-.02, .34, vH/max(uAmp, .4));
          float toSun = pow(max(dot(normalize(vec3(-V.x, 0., -V.z)), normalize(vec3(uSunDir.x, 0., uSunDir.z))), 0.), 3.);
          body += uSeaGlow*crest*(.12 + toSun*.55);
          if (uShadow.w > 0.) {
            vec2 q = vP - uShadow.xy; float cs = cos(uShadow.z), sn = sin(uShadow.z);
            q = vec2(q.x*cs + q.y*sn, -q.x*sn + q.y*cs)/uShadowLen; q.y += sin(q.x*3. - uTime*7.)*.06*(1. - q.x);
            float bodyS = smoothstep(1., .55, length(q*vec2(1.9, 6.5))); float tail = smoothstep(.2, .0, abs(q.y) - (-q.x - .5)*.55)*step(q.x, -.48)*step(-.78, q.x);
            body = mix(body, uSeaDeep*.25, max(bodyS, tail)*uShadow.w*.8);
          }
          c = mix(body, refl, fr);
          float sp = max(dot(R, uSunDir), 0.);
          c += uSunCol*(pow(sp, mix(1500., 380., smoothstep(4., 60., dist)))*1.9 + pow(sp, 60.)*.1)*(1. - uSky.w*.55);
          float glint = pow(max(r4.x*r3.y*2.2 - .5, 0.), 2.)*22.*exp(-dist*.05);
          c += uSunCol*glint*pow(sp, 60.)*(1. - uSky.w*.6);
          foam += smoothstep(.5, .85, crest*r1.b*1.35 + r3.b*.12)*smoothstep(.75, 1.7, uAmp)*.85;
          foam += shore*smoothstep(.72, .9, r1.b)*.3;
          c = mix(c, uFoamC*(uAmbUp*.45 + uSunCol*.6), clamp(foam, 0., 1.)*.9);
          c += bright*mix(uSeaGlow, uFoamC, .5)*.5;
          if (uIce.w > 0.) {
            float d = length(vP - uIce.xy); float a = uIce.w*smoothstep(uIce.z, uIce.z*.8, d + (texture2D(uNoise, vP*.12).b - .5)*1.6);
            c = mix(c, vec3(.72,.92,1.)*(.55 + texture2D(uNoise, vP*.2).b*.7), a*.85);
          }
          float hz = 1. - exp(-dist*uDens.x*1.15);
          c = mix(c, skyColor(vec3(-V.x, .012, -V.z)), hz);
        } else {
          vec3 n = -N; vec3 I = -V; vec3 T = refract(I, n, 1.33);
          vec3 inner = waterColor(normalize(vec3(I.x, -abs(I.y)*.4 + .12, I.z)))*1.08;
          float up = dot(T, T) > 0. ? 1. : 0.;
          float win = 0.; if (up > .5) win = 1. - pow(1. - clamp(dot(-n, T)*1.15, 0., 1.), 3.);
          vec3 above = mix(skyColor(vec3(T.x, abs(T.y), T.z)), uWTop, .42)*1.15;
          c = mix(inner, above, win*up);
          c += uSunCol*pow(max(dot(T, uSunDir), 0.), 26.)*up*1.4;
          c += mix(uWTop, uSunCol, .4)*pow(texture2D(uRipple, vP*.06 + uTime*vec2(.011,.017) + rn*.09).a*.62 + texture2D(uRipple, vP*.023 - uTime*vec2(.008,.005) + rn*.05).a*.38, 5.)*.62*exp(-dist*.03);
          c = mix(c, uFoamC*.8, clamp(foam*.5 + bright*.4, 0., .8));
          if (uIce.w > 0.) {
            float d = length(vP - uIce.xy); float crack = texture2D(uNoise, vP*.13).b; float a = uIce.w*smoothstep(uIce.z, uIce.z*.75, d + (crack - .5)*2.);
            c = mix(c, mix(vec3(.2,.5,.85), vec3(.8,.96,1.), smoothstep(.15, .6, crack))*(.55 + smoothstep(.08, .0, abs(crack - .32))*.9), a*.82);
          }
          c = mix(c, waterColor(I), 1. - exp(-pow(dist*uDens.y*.85, 1.35)));
        }
        gl_FragColor = vec4(c, 1.);
      }`});this.sea=new bc(function(e,t,n,r){let i=[0,0,0],a=[];for(let a=0;a<e;a++){let e=n*(r/n)**(a/91);for(let n=0;n<t;n++){let r=n/t*Math.PI*2;i.push(Math.cos(r)*e,0,Math.sin(r)*e)}}for(let e=0;e<t;e++)a.push(0,1+(e+1)%t,1+e);for(let e=0;e<91;e++)for(let n=0;n<t;n++){let r=1+e*t+n,i=1+e*t+(n+1)%t;a.push(r,i,r+t,i,i+t,r+t)}let o=new _s;return o.setAttribute(`position`,new es(new Float32Array(i),3)),o.setIndex(a),o}(92,120,.35,640),e),this.sea.frustumCulled=!1,this.group.add(function(){let e=new bu({uniforms:{...Y},side:1,depthWrite:!1,depthTest:!1,vertexShader:`varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix*viewMatrix*vec4(position + cameraPosition, 1.); }`,fragmentShader:`varying vec3 vP; ${n0} ${g0}
    void main(){
      vec3 d = normalize(vP); vec3 c;
      if (cameraPosition.y < 0.) c = waterColor(d);
      else {
        c = skyColor(d);
        float s = dot(d, uSunDir); float r = .00045*uSky.y*uSky.y;
        float disc = smoothstep(1. - r*1.5, 1. - r*.7, s);
        c = mix(c, uSunCol*4.2, disc*(1. - uSky.w*.6));
        vec4 k = clouds(d);
        c = mix(c, k.rgb, k.a*(1. - disc*.5));
      }
      gl_FragColor = vec4(c, 1.);
    }`}),t=new bc(new fu(700,32,20),e);return t.frustumCulled=!1,t.renderOrder=-10,t}(),this.sea)}ring(e,t,n){this.uniforms.uRings.value[this.ringAt].set(e,t,Y.uTime.value,n),this.ringAt=(this.ringAt+1)%8}update(e){this.uniforms.uCenter.value.set(e.x,e.z)}},v0=`varying vec2 vUv; void main(){ vUv = position.xy*.5 + .5; gl_Position = vec4(position.xy, 0., 1.); }`,y0=5,b0=class{gl;quad=new bc(new _s);scene=new ya;cam=new Td(-1,1,1,-1,0,1);main;mips=[];size=new V;bloom=!0;stats={calls:0,triangles:0};down=new bu({depthTest:!1,depthWrite:!1,vertexShader:v0,uniforms:{uT:{value:null},uPx:{value:new V},uFirst:{value:0}},fragmentShader:`varying vec2 vUv; uniform sampler2D uT; uniform vec2 uPx; uniform float uFirst;
    void main(){
      vec3 c = vec3(0.);
      for (int i = 0; i < 4; i++) { vec2 o = vec2(i < 2 ? -1. : 1., i == 0 || i == 2 ? -1. : 1.)*uPx; c += min(texture2D(uT, vUv + o).rgb, vec3(12.)); }
      c *= .25;
      if (uFirst > .5) { float l = max(c.r, max(c.g, c.b)); c *= smoothstep(.75, 1.9, l); }
      gl_FragColor = vec4(c, 1.);
    }`});up=new bu({depthTest:!1,depthWrite:!1,vertexShader:v0,blending:2,transparent:!0,uniforms:{uT:{value:null},uPx:{value:new V}},fragmentShader:`varying vec2 vUv; uniform sampler2D uT; uniform vec2 uPx;
    void main(){
      vec3 c = texture2D(uT, vUv).rgb*4.; vec2 d = uPx;
      c += (texture2D(uT, vUv + vec2(d.x, 0.)).rgb + texture2D(uT, vUv - vec2(d.x, 0.)).rgb + texture2D(uT, vUv + vec2(0., d.y)).rgb + texture2D(uT, vUv - vec2(0., d.y)).rgb)*2.;
      c += texture2D(uT, vUv + d).rgb + texture2D(uT, vUv - d).rgb + texture2D(uT, vUv + vec2(d.x, -d.y)).rgb + texture2D(uT, vUv + vec2(-d.x, d.y)).rgb;
      gl_FragColor = vec4(c/16., 1.);
    }`});fx={uScene:{value:null},uGlow:{value:null},uNoise:Y.uNoise,uTime:Y.uTime,uWTop:Y.uWTop,uWMid:Y.uWMid,uBloom:{value:.42},uAspect:{value:1},uDrops:{value:0},uFlash:{value:0},uFlashC:{value:new G(`#ffffff`)},uFrost:{value:0},uDanger:{value:0},uShift:{value:0},uVig:{value:.5},uUnder:{value:0},uLens:{value:9},uUp:{value:new H}};mix=new bu({depthTest:!1,depthWrite:!1,vertexShader:v0,uniforms:this.fx,fragmentShader:`varying vec2 vUv; uniform sampler2D uScene, uGlow, uNoise; uniform vec3 uFlashC, uWTop, uWMid, uUp;
    uniform float uTime, uBloom, uAspect, uDrops, uFlash, uFrost, uDanger, uShift, uVig, uUnder, uLens;
    vec3 film(vec3 x){ x *= .92; return clamp((x*(2.51*x + .03))/(x*(2.43*x + .59) + .14), 0., 1.); }
    vec3 srgb(vec3 c){ return mix(c*12.92, 1.055*pow(max(c, vec3(0.)), vec3(1./2.4)) - .055, step(.0031308, c)); }
    vec2 h2(vec2 p){ vec3 q = fract(vec3(p.xyx)*vec3(.1031,.1030,.0973)); q += dot(q, q.yzx + 33.33); return fract((q.xx + q.yz)*q.zy); }
    // 칸마다 물방울 하나. 안쪽은 렌즈처럼 장면을 뒤집어 굴절시킨다.
    vec3 drops(vec2 uv, float n, float amount){
      vec2 p = uv*vec2(uAspect, 1.)*n; vec2 id = floor(p); vec2 r = h2(id + n);
      if (r.x > amount) return vec3(0.);
      vec2 s = h2(id*1.7 + n*3.);
      float slide = (1. - uDrops)*(.25 + s.y*.5);
      vec2 q = fract(p) - vec2(.3 + .4*s.x, .72 - .3*s.y - slide*.6);
      float rad = .1 + .17*r.y; q.y *= .82; float d = length(q)/rad; if (d > 1.) return vec3(0.);
      float a = smoothstep(1., .75, d); return vec3(-q*(1.6/rad)*.045*(1. - d*d*.4), a);
    }
    void main(){
      vec2 uv = vUv; vec2 c0 = uv - .5;
      float lens = uLens + uUp.x + uUp.y*c0.y*2. + uUp.z*c0.x*2. + sin(uv.x*9. + uTime*5.)*.012 + sin(uv.x*23. - uTime*7.)*.005;
      float wet = uUnder > .5 ? 1. : 0.; float near = 1. - smoothstep(.3, .75, abs(uLens));
      float sub = near*smoothstep(.006, -.006, lens);
      float soak = max(wet, sub);
      uv += soak*vec2(sin(uv.y*16. + uTime*1.5), cos(uv.x*13. + uTime*1.2))*.0016;
      uv += sub*vec2(sin(uv.y*20. + uTime*6.), cos(uv.x*17. + uTime*5.))*.006;
      vec3 w = vec3(0.);
      if (uDrops > .002) {
        float amt = uDrops*.42;
        w = drops(uv, 6., amt*.55); vec3 b = drops(uv + .31, 13., amt*.8); if (b.z > w.z) w = b;
        vec3 e = drops(uv + .77, 26., amt); if (e.z > w.z) w = e;
        uv += w.xy*w.z;
      }
      float ice = 0.;
      if (uFrost > .002) {
        float edge = max(abs(c0.x)*1.75, abs(c0.y)*1.8); float n = texture2D(uNoise, vUv*vec2(uAspect, 1.)*1.7).b*.55 + texture2D(uNoise, vUv*vec2(uAspect, 1.)*4.).a*.35;
        ice = smoothstep(1.28 - uFrost*.52, 1.5 - uFrost*.35, edge + n*.55);
        uv += (n - .4)*ice*.03;
      }
      vec2 ca = c0*uShift*.03;
      vec3 c = uShift > .002 ? vec3(texture2D(uScene, uv + ca).r, texture2D(uScene, uv).g, texture2D(uScene, uv - ca).b) : texture2D(uScene, uv).rgb;
      c += texture2D(uGlow, uv).rgb*uBloom;
      c = mix(c, c*.55 + mix(uWMid, uWTop, vUv.y)*.45, sub*(1. - wet));
      float line = near*smoothstep(.02, .0, abs(lens));
      c = mix(c, uWTop*1.25 + .1, line*.75);
      c *= 1. - w.z*.12*smoothstep(-.01, .03, w.y); c += w.z*.16*smoothstep(.024, .05, -w.y);
      c = mix(c, vec3(.62,.86,1.)*1.05, ice*.62);
      float v = dot(c0, c0); c *= 1. - uVig*v*1.25;
      c = mix(c, vec3(1.1,.07,.1), uDanger*smoothstep(.22, .62, v)*.6);
      c = c*(1. - uFlash*.5) + uFlashC*uFlash*1.5;
      c = srgb(film(c));
      c += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233)))*43758.5453) - .5)/255.;
      gl_FragColor = vec4(c, 1.);
    }`});constructor(e){this.gl=e,this.quad.geometry.setAttribute(`position`,new es(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),this.quad.frustumCulled=!1,this.scene.add(this.quad);let t={type:e.extensions.has(`EXT_color_buffer_float`)||e.extensions.has(`EXT_color_buffer_half_float`)?ge:le,format:we,minFilter:oe,magFilter:oe,generateMipmaps:!1};this.main=new oi(4,4,{...t,samples:0});for(let e=0;e<y0;e++)this.mips.push(new oi(4,4,{...t,depthBuffer:!1}))}resize(e,t,n){this.size.set(e,t),this.main.samples!==n&&(this.main.samples=n,this.main.dispose()),this.main.setSize(e,t),this.mips.forEach((n,r)=>n.setSize(Math.max(2,e>>r+2),Math.max(2,t>>r+2))),this.fx.uAspect.value=e/t}pass(e,t){this.quad.material=e,this.gl.setRenderTarget(t),this.gl.render(this.scene,this.cam)}render(e,t){if(this.gl.setRenderTarget(this.main),this.gl.render(e,t),this.stats.calls=this.gl.info.render.calls,this.stats.triangles=this.gl.info.render.triangles,this.bloom){let e=this.main;this.mips.forEach((t,n)=>{this.down.uniforms.uT.value=e.texture,this.down.uniforms.uPx.value.set(1/e.width,1/e.height),this.down.uniforms.uFirst.value=+(n===0),this.pass(this.down,t),e=t});for(let e=4;e>0;e--){let t=this.mips[e];this.up.uniforms.uT.value=t.texture,this.up.uniforms.uPx.value.set(1/t.width,1/t.height),this.pass(this.up,this.mips[e-1])}}this.fx.uScene.value=this.main.texture,this.fx.uGlow.value=this.bloom?this.mips[0].texture:null;let n=t.matrixWorld.elements,r=Math.tan(t.fov*Math.PI/360)*.35,i=t.view?.enabled?t.view.offsetY/t.view.fullHeight*2:0;this.fx.uUp.value.set(-n[9]*.35-n[5]*r*i,n[5]*r,n[1]*r*t.aspect),this.pass(this.mix,null)}},x0=new Float64Array(1),S0=new Int32Array(x0.buffer);function C0(e,t=1e-4){t=Math.max(t,2**-52);let n=e.getIndex(),r=Object.values(e.attributes),i=0;for(let e of r)i+=e.itemSize;let a=r.length>0?r[0].count:0,o=n?n.count:a,s=t*.5,c=10**Math.log10(1/t),l=s*c,u=new Float64Array(a*i),d=0;for(let e of r){let t=e.itemSize;for(let n=0;n<a;n++)for(let r=0;r<t;r++){let t=Math.trunc(e.getComponent(n,r)*c+l)+0;u[n*i+d+r]=t===t?t:.5}d+=t}let f=1;for(;f<a*2;)f<<=1;let p=f-1,m=new Uint32Array(f).fill(0xffffffff),h=new Uint32Array(a).fill(0xffffffff),g=new Uint32Array(a),_=new Uint32Array(o),v=0;for(let e=0;e<o;e++){let t=n?n.getX(e):e,r=h[t];if(r===0xffffffff){let e=t*i,n=-0x7ee3623b;for(let t=0;t<i;t++)x0[0]=u[e+t],n^=S0[0]^S0[1],n=Math.imul(n,0x9e3779b1),n^=n>>>16;n=Math.imul(n,0x85ebca6b),n^=n>>>13,n=Math.imul(n,0xc2b2ae35),n^=n>>>16;let a=n&p;for(;;){let n=m[a];if(n===0xffffffff){g[v]=t,r=v++,m[a]=t;break}let o=n*i,s=!0;for(let t=0;t<i;t++)if(u[o+t]!==u[e+t]){s=!1;break}if(s){r=h[n];break}a=a+1&p}h[t]=r}_[e]=r}let y=g.subarray(0,v),b=new Map,x=e.clone();for(let t in e.attributes)x.setAttribute(t,w0(e.attributes[t],y,b));for(let t in e.morphAttributes)x.morphAttributes[t]=e.morphAttributes[t].map(e=>w0(e,y,b));return x.setIndex(v>65535?new ns(_.buffer,1):new ts(_,1)),x}function w0(e,t,n=new Map){let r=e.isInterleavedBufferAttribute,i=r?e.data:e,a=r?i.stride:e.itemSize,o=r?n.get(i):void 0;if(o===void 0){let s=new i.array.constructor(t.length*a);for(let e=0;e<t.length;e++)for(let n=0;n<a;n++)s[e*a+n]=i.array[t[e]*a+n];(o=r?new i.constructor(s,a,i.meshPerAttribute):new e.constructor(s,e.itemSize,e.normalized,e.meshPerAttribute)).setUsage(i.usage),r&&n.set(i,o)}let s=r?new e.constructor(o,e.itemSize,e.offset,e.normalized):o;return s.name=e.name,r||(s.gpuType=e.gpuType),s}var T0=(e,t,n)=>{let r=Math.sin(e*127.1+t*311.7+n*74.7)*43758.5453;return r-Math.floor(r)};function E0(e,t,n){let r=Math.floor(e),i=Math.floor(t),a=Math.floor(n),o=e=>e*e*(3-2*e),s=o(e-r),c=o(t-i),l=o(n-a),u=(e,t,n)=>e+(t-e)*n,d=e=>u(u(T0(r,i,a+e),T0(r+1,i,a+e),s),u(T0(r,i+1,a+e),T0(r+1,i+1,a+e),s),c);return u(d(0),d(1),l)}var ev=(e,t,n)=>E0(e,t,n)*.55+E0(e*2.1,t*2.1,n*2.1)*.29+E0(e*4.3,t*4.3,n*4.3)*.16,tv=class{pos=[];nor=[];col=[];fx=[];idx=[];c=new G;get triangles(){return this.idx.length/3}vert(e,t,n,r=0,i=0,a=0){return this.pos.push(e.x,e.y,e.z),this.nor.push(t.x,t.y,t.z),this.col.push(n.r,n.g,n.b),this.fx.push(r,i,a),this.pos.length/3-1}add(e,t,n,r=0){let i=this.pos.length/3,a=e.getAttribute(`position`),o=e.getAttribute(`normal`),s=new H,c=new H;for(let e=0;e<a.count;e++)s.fromBufferAttribute(a,e).applyMatrix4(t),c.fromBufferAttribute(o,e).transformDirection(t),n(s,c,this.c),this.vert(s,c,this.c,0,r);let l=e.getIndex();if(l)for(let e=0;e<l.count;e++)this.idx.push(i+l.getX(e));else for(let e=0;e<a.count;e++)this.idx.push(i+e)}tube(e,t,n,r,i=()=>[0,0,0]){let a=new H,o=new H,s=new H,c=new H,l=new H,u=this.pos.length/3;o.set(.31,.17,.93),e.forEach((u,d)=>{a.copy(e[Math.min(d+1,e.length-1)]).sub(e[Math.max(d-1,0)]).normalize(),o.addScaledVector(a,-o.dot(a)).normalize(),s.crossVectors(a,o);let f=d/(e.length-1);r(f,this.c);let p=i(f,u);for(let e=0;e<n;e++){let r=e/n*Math.PI*2;c.copy(o).multiplyScalar(Math.cos(r)).addScaledVector(s,Math.sin(r)),this.vert(l.copy(u).addScaledVector(c,t[d]),c,this.c,...p)}});for(let t=0;t<e.length-1;t++)for(let e=0;e<n;e++){let r=u+t*n+e,i=u+t*n+(e+1)%n;this.idx.push(r,i,r+n,i,i+n,r+n)}}blade(e,t,n,r,i,a,o,s=8,c=0){let l=new H(Math.cos(r),0,Math.sin(r)),u=new H(-l.z,.25,l.x).normalize(),d=new H,f=this.pos.length/3;for(let f=0;f<=s;f++){let p=f/s,m=n*Math.sin(Math.PI*Math.min(1,.18+p*.82))**.7*(1+.25*Math.sin(p*21+r*9));this.c.lerpColors(a,o,p*p);for(let n of[-1,1])d.copy(e).addScaledVector(l,n*m*.5+i*p*p*t).addScaledVector(u,Math.sin(p*5+r*3)*t*.05),d.y=e.y+t*p,this.vert(d,u,this.c,p*p*t*.16,c*p)}for(let e=0;e<s;e++){let t=f+e*2;this.idx.push(t,t+1,t+2,t+1,t+3,t+2)}}build(){let e=new _s;for(let[t,n]of[[`position`,this.pos],[`normal`,this.nor],[`color`,this.col],[`aFx`,this.fx]])e.setAttribute(t,new es(new Float32Array(n),3));return e.setIndex(this.idx),e}};function nv(e,t=5,n=11,r=.12){let i=M(e),a=Array.from({length:n},()=>new H(i()*2-1,i()*1.6-.6,i()*2-1).normalize()),o=a.map(()=>.62+i()*.34),s=new uu(1,t);s.deleteAttribute(`uv`),s.deleteAttribute(`normal`);let c=C0(s,1e-4),l=c.getAttribute(`position`),u=new H;for(let t=0;t<l.count;t++){u.fromBufferAttribute(l,t).normalize();let n=1;a.forEach((e,t)=>{let r=u.dot(e);r>.05&&(n=Math.min(n,o[t]/r))}),n+=(ev(u.x*2.6+e,u.y*2.6,u.z*2.6)-.5)*r*2,l.setXYZ(t,u.x*n,u.y*n,u.z*n)}return c.computeVertexNormals(),c}var rv=(e,t,n,r=1,i=r,a=r,o=0,s=0,c=0)=>{let l=new ci().makeRotationY(o);return s&&l.multiply(new ci().makeRotationX(s)),c&&l.multiply(new ci().makeRotationZ(c)),l.scale(new H(r,i,a)).setPosition(e,t,n)};function iv(e,t,n,r,i,a,o={}){let{flat:s=!1,depth:c=s?5:4,thick:l=s?.045:.085,glow:u=0}=o,d=t()*Math.PI,f=new H(Math.cos(d),0,Math.sin(d)),p=(n,r,o,l,d)=>{let m=n.clone().addScaledVector(r,o*.5).add(new H((t()-.5)*o*.12,0,(t()-.5)*o*.12)),h=n.clone().addScaledVector(r,o),g=1-d/c,_=1-(d-1)/c,v=d<=1;if(e.tube(v?[n,m,h,h.clone().addScaledVector(r,l*.7)]:[n,m,h],v?[l,l*.92,l*.8,l*.15]:[l,l*.86,l*.76],s?4:6,(e,t)=>t.lerpColors(i,a,(g+(_-g)*e)**2),e=>[0,u*(g+(_-g)*e)**2,0]),v)return;let y=s?2:t()<.55?3:2;for(let e=0;e<y;e++){let n=r.clone();if(s)n.addScaledVector(f,(e?1:-1)*(.28+t()*.35)).normalize();else{let r=e/y*Math.PI*2+t()*1.4;n.add(new H(Math.cos(r),.25,Math.sin(r)).multiplyScalar(.45+t()*.4)).normalize()}p(h,n,o*(.68+t()*.22),l*.74,d-1)}};p(n,new H((t()-.5)*.3,1,(t()-.5)*.3).normalize(),r*(s?.3:.36),r*l,c)}function av(e,t,n,r,i,a,o=0){let s=3+Math.floor(t()*4);for(let c=0;c<s;c++){let s=t()*Math.PI*2,c=r*(.5+t()*.6),l=r*(.09+t()*.05),u=n.clone().add(new H(Math.cos(s)*r*.16,0,Math.sin(s)*r*.16)),d=u.clone().add(new H(Math.cos(s)*r*.22,c,Math.sin(s)*r*.22)),f=u.clone().lerp(d,.5).add(new H(0,c*.06,0));e.tube([u,f,u.clone().lerp(d,.85),d,d.clone().add(new H(0,-l*.25,0)),u.clone().lerp(d,.7)],[l*.7,l,l*1.12,l*1.3,l*.95,l*.7],9,(e,t)=>{t.lerpColors(i,a,Math.min(1,e*1.5)),e>.7&&t.multiplyScalar(.25)},e=>[0,e>.5&&e<.7?o:0,0])}}function ov(e,t,n,r,i,a,o=.15){for(let s=0;s<26;s++){let c=s*2.4,l=Math.sqrt(s/26),u=new H(Math.cos(c),0,Math.sin(c)),d=n.clone().addScaledVector(u,r*.28*l),f=r*(.5+t()*.2),p=[0,.4,.75,1].map(e=>d.clone().addScaledVector(u,r*.5*l*e*e).add(new H(0,f*(e-.18*l*e*e),0))),m=r*.042;e.tube(p,[m*1.2,m,m*.85,m*1.1],5,(e,t)=>t.lerpColors(i,a,e*e),e=>[e*e*r*.14,o*e*e*e,0])}}function sv(){return new bu({uniforms:{...Y,uGloss:{value:.12}},side:2,vertexShader:`attribute vec3 color, aFx; varying vec3 vC, vN, vW, vF; uniform float uTime;
    void main(){
      vec3 p = (modelMatrix*vec4(position, 1.)).xyz;
      float ph = p.x*.6 + p.z*.45;
      p.xz += aFx.x*vec2(sin(uTime*1.1 + ph) + .45*sin(uTime*2.3 + ph*2.1 + p.y), cos(uTime*.85 + ph*1.3)*.7);
      vC = color; vF = aFx; vN = normalize(mat3(modelMatrix)*normal); vW = p;
      gl_Position = projectionMatrix*viewMatrix*vec4(p, 1.);
    }`,fragmentShader:`varying vec3 vC, vN, vW, vF; uniform float uGloss; ${n0}
    void main(){
      vec3 N = normalize(vN); if (!gl_FrontFacing) N = -N;
      vec3 w = abs(N); float scale = .16;
      vec4 t = texture2D(uNoise, vW.xz*scale)*w.y + texture2D(uNoise, vW.xy*scale)*w.z + texture2D(uNoise, vW.zy*scale)*w.x;
      float grain = t.r*.5 + t.a*.5;
      vec3 a = vC*mix(.62, 1.32, grain)*mix(.78, 1.06, smoothstep(.05, .5, t.b));
      N = normalize(N + (vec3(t.a, t.g, t.r) - .5)*.55*(1. - min(vF.x*4., 1.)));
      vec3 c = lit(a, N, vW, uGloss);
      c += vC*vF.y*(1.7 + .5*sin(uTime*1.7 + vW.x*1.3 + vW.z));
      gl_FragColor = vec4(atmos(c, vW), 1.);
    }`})}var cv=e=>new G(e);function lv(e,t,n){let r=-e.scene.floorDepth,a=ev(t*.11+40,3.7,n*.11+40)-.5,o=Math.abs(t),s=i(-26,-62,n);if(e.scene.floor===`canyon`){let e=Math.sin(n*.09)*3,o=i(7,19,Math.abs(t-e)+a*7);return r-5*(1-o)+o*(9+a*9)+a*3+s*5}return e.scene.floor===`garden`?r+a*4.2+i(6,26,o)*4+s*3.5+Math.sin(t*.4+n*.23)*.35:r+a*2.4+i(8,30,o)*4.5+s*3+Math.sin(t*.9+Math.sin(n*.35)*1.8)*.12}var uv=(e,t,n)=>(r,i,a)=>{let o=tc(i.y*.75+.1+(E0(r.x*1.4+n,r.y*1.4,r.z*1.4)-.5)*.9,0,1);a.lerpColors(e,t,o*o)};function dv(e,t,n){for(let r=0;r<t;r++){let t=-W(e,5,52),r=2.4+Math.max(0,-t-6)*.05;n((e()<.5?-1:1)*(r+e()**1.4*(4+-t*.42)),t,1-tc(-t/52,0,1))}}function fv(e,t,n,r,a,o,s,c,l){let u=new du(2,2,44,44).rotateX(-Math.PI/2),d=u.getAttribute(`position`);for(let e=0;e<d.count;e++){let n=d.getX(e),r=d.getZ(e),a=Math.hypot(n,r),o=1-Math.abs(ev(n*2.1+t,1.5,r*2.1+t)*2-1),s=i(1,.12,a+(E0(n*3+t,4,r*3)-.5)*.4)*(.35+o**l*.95)-.04;d.setY(e,s)}u.computeVertexNormals(),e.add(u,rv(n,-.4,r,a,o,a*.7),(e,t,n)=>n.lerpColors(s,c,tc(i(.35,.85,t.y)*.8+(E0(e.x*.2,e.y*.4,e.z*.2)-.4)*.7,0,1)))}var pv={value:800},mv=class{group=new da;mat=sv();built=new Map;current=null;setSpot(e){let t=this.built.get(e.id);t||((t={above:new da,below:new da}).above.add(new bc(function(e){let t=new tv,n=M(e.castBase*31),r=e.palette,a=cv(r.isle),o=cv(r.isleTop),s=cv(r.rock),c=cv(r.rockTop),l=(e,t,n)=>new H(e,t,n),u=e=>(t,n,r)=>r.copy(e);if(e.scene.platform===`rock`){fv(t,3,-46,-190,62,26,a,o,1.4),fv(t,9,88,-290,95,34,a,o,1.2),fv(t,17,-170,-420,150,52,a,o,1.1),fv(t,23,24,-430,90,22,a,o,1.3);let e=-172;t.tube([l(-31,4.5,e),l(-31,13.5,e),l(-31,13.6,e),l(-31,16.5,e)],[1.7,1.35,1.35,1.15],14,(e,t)=>t.set(e>.3&&e<.7?`#e4573d`:`#fbf6e8`)),t.tube([l(-31,16.5,e),l(-31,16.8,e),l(-31,16.9,e),l(-31,18.5,e),l(-31,19.9,e)],[1.7,1.7,.9,.95,.05],12,(e,t)=>t.set(e>.6?`#c43c2a`:`#fff1b8`),e=>[0,e>.4&&e<.7?1.4:0,0]);let r=cv(`#2b3436`),u=Array.from({length:5},(e,t)=>nv(t*13+5,9,14,.1)),d=(e,a,o,l,d=.8)=>{let f=uv(s,c,l*7);t.add(u[Math.floor(n()*5)],rv(e,a,o,l,l*d,l,n()*6,W(n,-.2,.2)),(e,t,n)=>{f(e,t,n),n.lerp(r,i(.75,.15,e.y)*.75)})};for(let[e,t,n,r,i]of[[.4,.1,5.4,2.6,.62],[-2.5,.15,3.4,1.7,.9],[2.8,0,3.1,1.6,.8],[-1.1,-.1,2.3,1.05,.7],[1.35,-.15,1.7,.9,.7],[-3.9,.2,.6,1.5,.9],[4.4,.1,.1,1.7,1],[-2.4,-.2,-.4,.7,.7],[-6.4,.1,-3.4,1.6,1.1],[7.2,.2,-5,2.1,1.2],[-9,0,-11,1.8,1],[11,.3,-17,2.6,1.4]])d(e,t,n,r,i)}else if(e.scene.platform===`pier`){fv(t,5,-74,-240,80,30,a,o,2),fv(t,12,96,-300,110,46,a,o,1.8),fv(t,31,-200,-430,150,58,a,o,1.6);let e=Array.from({length:15},(e,t)=>{let n=t/14*Math.PI;return l(34+Math.cos(n)*15,Math.sin(n)*17-1,-150+Math.sin(t*2.1)*1.2)});t.tube(e,e.map((e,t)=>5.2-2.4*Math.sin(t/14*Math.PI)+E0(t*.9,2,7)*2.4),11,(e,t)=>t.lerpColors(a,o,.2+.6*Math.sin(e*Math.PI))),fv(t,41,55,-153,14,11,a,o,1.5),fv(t,47,13,-148,11,7,a,o,1.5);let r=[cv(`#8a5a3c`),cv(`#7a4d36`),cv(`#9c6a46`)],i=cv(`#4a2c26`),s=new eu(1,1,1,3,1,1);for(let e=0;e<15;e++)t.add(s,rv(W(n,-.03,.03),.95+W(n,-.012,.012),6.8-e*.44,2.7,.09,.4,W(n,-.012,.012)),u(r[e%3]));for(let e of[-1.2,1.2])t.add(s,rv(e,.8,3.6,.16,.2,7),u(i));for(let e of[.62,3.4])for(let n of[-1.38,1.38]){let a=e<1?2.15:1.7;t.tube([l(n,-3,e),l(n,a-.05,e),l(n,a,e),l(n,a,e)],[.15,.13,.11,.01],9,(e,t)=>t.copy(i).lerp(r[2],e*.6))}for(let e of[-1.38,1.38]){let n=Array.from({length:9},(t,n)=>{let r=n/8;return l(e,1.72-Math.sin(r*Math.PI)*.34-r*.28+.28*r*r,.62+r*2.78)});t.tube(n,n.map(()=>.025),5,(e,t)=>t.set(`#d8b98a`))}t.tube([l(-1.38,2.15,.62),l(-1.38,2.52,.62),l(-1.22,2.62,.55),l(-1.06,2.56,.5)],[.025,.025,.022,.02],5,(e,t)=>t.copy(i)),t.tube([2.54,2.5,2.3,2.26,2.25].map(e=>l(-1.06,e,.5)),[.02,.1,.12,.09,.01],10,(e,t)=>t.set(e<.15?`#4a2c26`:`#ffd27a`),e=>[0,e>.1&&e<.9?.9:0,0])}else{for(let e=0;e<9;e++){let r=W(n,-130,130),i=-W(n,130,300);fv(t,e*7+2,r,i,W(n,9,24),W(n,16,44),a,o,2.6)}let e=cv(`#2e4a66`),r=cv(`#d8e4ee`),i=cv(`#6b5a4e`),s=(e,t)=>Array.from({length:13},(n,r)=>{let i=r/12;return l(e*1.75*Math.sqrt(1-i**2.2),t+i*i*.42,6.6-i*6.4)});for(let n of[-1,1]){let i=s(n,1.28);t.tube(i,i.map(()=>.075),8,(e,t)=>t.copy(r));for(let r=0;r<6;r++){let i=s(n,1.16-r*.2);i.forEach(e=>{e.x*=1-r*.07,e.z+=r*.09}),t.tube(i,i.map(()=>.135),6,(t,n)=>n.copy(r===1?cv(`#e2574c`):e))}}let c=new eu(1,1,1);for(let e=0;e<13;e++){let n=6.6-e*.44,r=(6.6-n)/6.4;t.add(c,rv(0,.78+r*r*.3,n,3.1*Math.sqrt(Math.max(.02,1-r**2.2)),.06,.41),u(i.clone().multiplyScalar(.85+e%3*.1)))}t.tube([l(.9,1.4,1.75),l(.9,2.35,1.75),l(.9,2.42,1.75)],[.03,.025,.02],6,(e,t)=>t.copy(r)),t.tube([2.74,2.7,2.46,2.42].map(e=>l(.9,e,1.75)),[.03,.12,.13,.05],10,(e,t)=>t.set(e<.2?`#c8d4de`:`#ffe9b0`),e=>[0,+(e>.2&&e<.95),0])}return t.build()}(e),this.mat),e.scene.storm?function(){let e=M(3),t=new Float32Array(2520),n=new Float32Array(840);for(let r=0;r<420;r++){let i=[e()*22,e()*14,e()*26];t.set([...i,...i],r*6),n.set([0,1],r*2)}let r=new _s;r.setAttribute(`position`,new es(t,3)),r.setAttribute(`aE`,new es(n,1));let i=new hl(r,new bu({uniforms:{...Y},transparent:!0,depthWrite:!1,blending:2,vertexShader:`attribute float aE; varying float vA; uniform float uTime;
    void main(){
      vec3 box = vec3(22., 14., 26.); vec3 q = position + vec3(-uTime*3., -uTime*19., 0.);
      vec3 w = mod(q - cameraPosition, box) - box*.5 + cameraPosition; w += vec3(.09, .55, 0.)*aE;
      vA = step(0., w.y)*(1. - aE)*smoothstep(.6, 3., length(w - cameraPosition));
      gl_Position = projectionMatrix*viewMatrix*vec4(w, 1.);
    }`,fragmentShader:`varying float vA; uniform vec4 uSky; void main(){ gl_FragColor = vec4(vec3(.32,.42,.6)*vA*(.55 + uSky.z), 1.); }`}));return i.frustumCulled=!1,i}():function(){let e=new Ed,t=[0,0,.16,0,0,-.26],n=[];for(let e of[-1,1]){let r=t.length/3;t.push(e*.45,0,.13,e*.45,0,-.1,+e,0,-.12),n.push(0,r,1,1,r,r+1,r,r+2,r+1)}e.setAttribute(`position`,new es(new Float32Array(t),3)),e.setIndex(n);let r=M(8),i=new Float32Array(28);for(let e=0;e<7;e++)i.set([r()*6.28,W(r,9,20),W(r,14,40),W(r,.7,1.2)],e*4);e.setAttribute(`aG`,new Cc(i,4)),e.instanceCount=7;let a=new bc(e,new bu({uniforms:{...Y},side:2,vertexShader:`attribute vec4 aG; varying vec3 vW; uniform float uTime;
    void main(){
      float t = uTime*.12*aG.w + aG.x; float fl = sin(uTime*4.*aG.w + aG.x*9.)*(.35 + .65*step(0., sin(uTime*.5 + aG.x*4.)));
      vec3 p = position*1.25; p.y += abs(p.x)*(.22 + fl*.42);
      float cs = cos(-t), sn = sin(-t); p.xz = vec2(p.x*cs - p.z*sn, p.x*sn + p.z*cs);
      vW = vec3(cos(t)*aG.z, aG.y, -58. + sin(t)*aG.z*.6) + p; gl_Position = projectionMatrix*viewMatrix*vec4(vW, 1.);
    }`,fragmentShader:`varying vec3 vW; ${n0} void main(){ gl_FragColor = vec4(atmos(uAmbUp*.55 + uSunCol*.35, vW), 1.); }`}));return a.frustumCulled=!1,a}()),t.below.add(new bc(function(e){let t=new du(130,130,104,104).rotateX(-Math.PI/2).translate(0,0,-38),n=t.getAttribute(`position`);for(let t=0;t<n.count;t++)n.setY(t,lv(e,n.getX(t),n.getZ(t)));t.computeVertexNormals();let r=e.palette,a=cv(r.sand),o=cv(r.sandDark),s=cv(r.rock),c=cv(r.rockTop),l=t.getAttribute(`normal`),u=new Float32Array(n.count*3),d=new G,f=new G;for(let e=0;e<n.count;e++){let t=n.getX(e),r=n.getZ(e),p=ev(t*.3,9,r*.3);d.lerpColors(o,a,i(.32,.62,p)),f.lerpColors(s,c,p),d.lerp(f,i(.86,.6,l.getY(e))),d.toArray(u,e*3)}return t.deleteAttribute(`uv`),t.setAttribute(`color`,new es(u,3)),t.setAttribute(`aFx`,new es(new Float32Array(n.count*3),3)),t}(e),this.mat),new bc(function(e){let t=new tv,n=M(e.id.length*991+e.scene.floorDepth),r=e.palette,[i,a,o]=r.plants.map(cv),s=cv(r.rock),c=cv(r.rockTop),l=cv(r.glow),u=cv(`#fff4e4`),d=Array.from({length:5},(e,t)=>nv(t*7+3,4)),f=(t,n)=>lv(e,t,n),p=(e,r,i,a=1)=>{let o=f(e,r);return t.add(d[Math.floor(n()*5)],rv(e,o+i*a*.32,r,i,i*a,i*W(n,.8,1.2),n()*6),uv(s,c,n()*9)),o+i*a*.95},m=(e,t,n)=>new H(e,t,n),h=(e,r,i,a,o,s=5,c=0)=>{for(let l=0;l<s;l++){let s=W(n,-.5,.5),l=W(n,-.5,.5);t.blade(m(e+s,f(e+s,r+l)-.1,r+l),i*W(n,.6,1.1),W(n,.16,.3),n()*6,W(n,-.12,.12),a,o,11,c)}},g=(e,r,i,a,o,s=0)=>{for(let c=0;c<12;c++){let c=W(n,-.4,.4),l=W(n,-.4,.4);t.blade(m(e+c,f(e+c,r+l)-.04,r+l),i*W(n,.5,1.1),.055,n()*6,W(n,-.4,.4),a,o,4,s)}};if(e.scene.floor===`reef`){dv(n,34,(e,r)=>{let i=W(n,.5,1.9),o=p(e,r,i,W(n,.7,1.3));n()<.4&&iv(t,n,m(e,o-.15,r),W(n,.7,1.3),a,u)});for(let[e,t,n,r]of[[-6.5,-17,2.6,1.9],[7.5,-23,3.2,1.8],[-11,-31,4.4,1.9],[4.5,-40,4.2,1.7],[13,-36,5,1.8],[-3,-52,5.5,1.6]])p(e,t,n,r);dv(n,26,(e,t)=>h(e,t,W(n,1.4,4.2),cv(`#1f5e3c`),i)),dv(n,40,(e,t)=>g(e,t,W(n,.4,.9),cv(`#2c6a40`),o)),dv(n,9,(e,r)=>av(t,n,m(e,f(e,r),r),W(n,.8,1.4),a,u)),dv(n,7,(e,r)=>ov(t,n,m(e,f(e,r),r),W(n,.7,1.1),a,u))}else if(e.scene.floor===`garden`){dv(n,18,(e,t)=>{p(e,t,W(n,.7,2),W(n,.7,1.2))});for(let[e,t,n,r]of[[-7,-19,2.8,1.6],[8.5,-26,3.4,1.6],[-10,-36,4.6,1.5],[3.5,-46,5,1.3],[15,-40,5,1.6]])p(e,t,n,r);let e=[i,a,o,cv(`#ff86b8`),cv(`#38d6c0`)],r=()=>e[Math.floor(n()*e.length)];dv(n,54,(e,i)=>iv(t,n,m(e,f(e,i)-.1,i),W(n,.9,2.4),r(),u)),dv(n,26,(e,i)=>iv(t,n,m(e,f(e,i)-.1,i),W(n,1.6,3.4),r(),u,{flat:!0})),dv(n,20,(e,i)=>function(e,t,n,r,i,a){let o=r*(.3+t()*.25),s=t()*99;e.tube([n,n.clone().add(new H(0,o,0))],[r*.1,r*.16],8,(e,t)=>t.copy(i).multiplyScalar(.6));let c=[.12,.45,.8,1,.97,.6,.14],l=c.map((e,t)=>n.clone().add(new H(0,o+r*[.03,.05,.085,.12,.09,.03,-.04][t],0))).map(e=>e);e.tube(l,c.map((e,t)=>r*.62*e*(.9+E0(s+t,0,0)*.2)),18,(e,t)=>t.lerpColors(i,a,Math.max(0,1-Math.abs(e-.5)*3)).multiplyScalar(e>.6?.45:1))}(t,n,m(e,f(e,i)-.1,i),W(n,1.2,2.6),r(),u)),dv(n,18,(e,i)=>av(t,n,m(e,f(e,i)-.1,i),W(n,1,2.2),r(),u)),dv(n,14,(e,i)=>ov(t,n,m(e,f(e,i),i),W(n,.8,1.5),r(),u,.25)),dv(n,20,(e,t)=>h(e,t,W(n,1.6,4.4),cv(`#5a2f86`),a,4)),dv(n,26,(e,t)=>g(e,t,W(n,.4,1),cv(`#7a3f94`),i))}else{let e=(e,r,i,a)=>{let o=f(e,r);t.add(d[Math.floor(n()*5)],rv(e,o+a*.3,r,i,a,i,n()*6,W(n,-.12,.12),W(n,-.12,.12)),uv(s,c,n()*9))};for(let[t,n,r,i]of[[-5.5,-15,1.7,6.5],[6.5,-20,2,8],[-8,-27,2.8,10],[9,-33,3,11],[-3.6,-41,2.6,9.5],[4.5,-50,3.6,12],[-12,-46,4,13]])e(t,n,r,i);dv(n,26,(e,t)=>{p(e,t,W(n,.6,2.2),W(n,.8,1.9))});let r=(e,r,i,a)=>{let o=f(e,r),c=W(n,-.4,.4),l=[0,.35,.7,.92,1].map(t=>m(e+c*t*t*i,o+i*t,r));t.tube(l,[.05,.035,.03,.03,.03],5,(e,t)=>t.lerpColors(s,a,e),e=>[e*e*i*.12,e*.5,0]);let u=l[4],d=W(n,.09,.2);t.tube([-1,-.7,0,.7,1].map(e=>m(u.x,u.y+d*.9+e*d,u.z)),[.01,.7,1,.7,.01].map(e=>d*e),8,(e,t)=>t.copy(a),()=>[i*.12,1.5,0])};dv(n,46,(e,t)=>{let s=2+Math.floor(n()*4),c=[i,a,o][Math.floor(n()*3)];for(let i=0;i<s;i++)r(e+W(n,-.7,.7),t+W(n,-.7,.7),W(n,.8,3.2),c)}),dv(n,26,(e,t)=>h(e,t,W(n,2,6),cv(`#0d2440`),l,4,.8)),dv(n,14,(e,r)=>ov(t,n,m(e,f(e,r),r),W(n,.8,1.6),a,l,1.1)),dv(n,12,(e,r)=>iv(t,n,m(e,f(e,r),r),W(n,1.4,2.8),cv(`#2a2f6a`),o,{flat:!0,glow:.9}))}return t.build()}(e),this.mat),function(e){let t=M(71),n=new Ed;n.setAttribute(`position`,new es(new Float32Array([-1,0,0,1,0,0,-1,1,0,1,1,0]),3)),n.setIndex([0,1,2,1,3,2]);let r=new Float32Array(104);for(let e=0;e<26;e++)r.set([W(t,-15,15),-W(t,3,38),W(t,.35,1.7),t()],e*4);n.setAttribute(`aRay`,new Cc(r,4)),n.instanceCount=26;let i=new bc(n,new bu({uniforms:{...Y,uPower:{value:e.scene.rays}},transparent:!0,depthWrite:!1,blending:2,side:2,vertexShader:`attribute vec4 aRay; varying vec2 vUv; varying float vA, vS; uniform vec3 uSunW; uniform float uTime;
    void main(){
      vec3 top = vec3(aRay.x + sin(uTime*.12 + aRay.w*20.)*1.2, .2, aRay.y) + modelMatrix[3].xyz;
      vec3 dir = -normalize(uSunW + vec3(0., .3, 0.)); vec3 p = top + dir*position.y*15.;
      vec3 side = normalize(cross(dir, cameraPosition - p));
      p += side*position.x*aRay.z*(.55 + position.y*1.25);
      vUv = position.xy; vS = aRay.w; float d = length(p - cameraPosition);
      vA = smoothstep(1.5, 6., d)*exp(-d*.024);
      gl_Position = projectionMatrix*viewMatrix*vec4(p, 1.);
    }`,fragmentShader:`varying vec2 vUv; varying float vA, vS; uniform float uTime, uPower; uniform sampler2D uNoise; uniform vec3 uRayC; uniform vec4 uSky;
    void main(){
      float x = abs(vUv.x);
      float streak = texture2D(uNoise, vec2(vUv.x*.11 + vS*3., uTime*.018 + vS)).r;
      float a = smoothstep(1., .1, x)*smoothstep(1., .25, vUv.y)*smoothstep(0., .05, vUv.y)*smoothstep(.28, .85, streak);
      a *= .6 + .4*sin(uTime*(.35 + vS*.5) + vS*40.);
      gl_FragColor = vec4((uRayC + uSky.z*vec3(.6,.7,1.))*a*vA*uPower*.42, 1.);
    }`}));return i.frustumCulled=!1,i.renderOrder=5,i}(e),function(e){let t=M(5),n=new da,r=new Float32Array(840),i=new Float32Array(280);for(let e=0;e<280;e++)r.set([t()*24,t()*14,t()*24],e*3),i[e]=t();let a=new _s;a.setAttribute(`position`,new es(r,3)),a.setAttribute(`aS`,new es(i,1));let o=new xl(a,new bu({uniforms:{...Y,uPx:pv,uGlow:{value:+!!e.scene.storm},uGlowC:{value:cv(e.palette.glow)}},transparent:!0,depthWrite:!1,blending:2,vertexShader:`attribute float aS; varying float vA, vG; uniform float uTime, uPx, uGlow;
    void main(){
      vec3 box = vec3(24., 14., 24.);
      vec3 q = position + vec3(sin(uTime*.2 + aS*30.)*.6 + uTime*.12, -uTime*(.06 + aS*.08), cos(uTime*.17 + aS*20.)*.5);
      vec3 w = mod(q - cameraPosition, box) - box*.5 + cameraPosition;
      vec4 mv = viewMatrix*vec4(w, 1.); float d = -mv.z;
      vG = uGlow*step(.72, aS);
      vA = smoothstep(.4, 2., d)*exp(-d*.09)*step(w.y, -.05)*(.35 + .65*fract(aS*7.));
      gl_PointSize = uPx*(.011 + .03*fract(aS*13.) + vG*.05)/max(d, .3); gl_Position = projectionMatrix*mv;
    }`,fragmentShader:`varying float vA, vG; uniform vec3 uAmbUp, uGlowC;
    void main(){ float r = length(gl_PointCoord - .5)*2.; float a = smoothstep(1., .1, r); gl_FragColor = vec4(mix(uAmbUp*.55, uGlowC*(1.2*a*a + .2), vG)*a*vA, 1.); }`})),s=new Float32Array(330),c=new Float32Array(220),l=[[-2.6,-8],[3.4,-13],[-5,-20],[5.5,-27],[.8,-34],[-1.8,-5]];for(let n=0;n<110;n++){let[r,i]=l[n%l.length];s.set([r+W(t,-.35,.35),lv(e,r,i),i+W(t,-.35,.35)],n*3),c.set([t(),t()],n*2)}let u=new _s;u.setAttribute(`position`,new es(s,3)),u.setAttribute(`aS`,new es(c,2));let d=new xl(u,new bu({uniforms:{...Y,uPx:pv},transparent:!0,depthWrite:!1,blending:1,vertexShader:`attribute vec2 aS; varying float vA; varying vec3 vW; uniform float uTime, uPx;
    void main(){
      float h = -position.y; float k = fract(uTime*(.05 + aS.y*.05)*9./h + aS.x);
      vec3 w = position + vec3(sin(uTime*2.4 + aS.x*50.)*.1*(1. + k*3.), k*h, cos(uTime*2. + aS.y*50.)*.1*(1. + k*3.)) + modelMatrix[3].xyz;
      vW = w; vec4 mv = viewMatrix*vec4(w, 1.); float d = -mv.z; vA = smoothstep(.3, 1.2, d)*smoothstep(0., .06, k)*smoothstep(1., .96, k);
      gl_PointSize = uPx*(.035 + aS.y*aS.y*.11)*(.6 + k*.7)/max(d, .3); gl_Position = projectionMatrix*mv;
    }`,fragmentShader:`varying float vA; varying vec3 vW; ${n0}
    void main(){
      vec2 q = gl_PointCoord*2. - 1.; float r = length(q); if (r > 1.) discard;
      float rim = smoothstep(.55, .95, r)*smoothstep(1., .93, r); float hi = smoothstep(.34, .0, length(q - vec2(-.35, -.42)));
      vec3 c = atmos(uWTop*1.1 + uSunCol*.25, vW);
      gl_FragColor = vec4(c + hi*uSunCol*.9, (rim*.75 + hi*.9 + .07)*vA*exp(-length(vW - cameraPosition)*.03));
    }`}));return o.frustumCulled=d.frustumCulled=!1,o.renderOrder=d.renderOrder=6,n.add(o,d),n}(e),function(e){let t=new Ed,n=new fu(1,8,6),r=n.getAttribute(`position`),i=[];for(let e=0;e<r.count;e++){let t=r.getX(e);i.push(t*.5,r.getY(e)*.17*(1-t*.12),r.getZ(e)*.07)}let a=r.count;i.push(-.44,0,0,-.78,.2,0,-.66,0,0,-.78,-.2,0),t.setAttribute(`position`,new es(new Float32Array(i),3)),t.setIndex([...Array.from(n.getIndex().array),a,a+1,a+2,a,a+2,a+3]);let o=M(19),s=new Float32Array(216);for(let e=0;e<54;e++)s.set([o()*.9+e%3*2.1,W(o,-1.1,1.1),W(o,-1.3,1.3),e%3],e*4);t.setAttribute(`aOff`,new Cc(s,4)),t.instanceCount=54;let[c,l]=e.palette.plants,u=new bc(t,new bu({uniforms:{...Y,uA:{value:cv(e.scene.storm?`#5a78c8`:l)},uB:{value:cv(e.scene.storm?`#2bf0d0`:e.id===`coral`?c:`#e8f6ff`)}},side:2,vertexShader:`attribute vec4 aOff; varying vec3 vW, vN; varying float vK; uniform float uTime;
    vec3 path(float t, float k){ float r = 7. + k*3.; return vec3(cos(t)*r*1.3, -4.6 - k*.7 + sin(t*2.)*.7, -19. - k*5. + sin(t)*r*.55); }
    void main(){
      float t = uTime*(.16 - aOff.w*.02) + aOff.x*.62; vec3 c = path(t, aOff.w); vec3 f = normalize(path(t + .02, aOff.w) - c);
      vec3 sd = normalize(cross(vec3(0.,1.,0.), f));
      vec3 p = position; p.z += sin(uTime*11. + aOff.x*30. + p.x*5.)*.06*(.5 - p.x);
      vW = c + sd*aOff.z + vec3(0., aOff.y + sin(uTime + aOff.x*9.)*.15, 0.) + (f*p.x + vec3(0.,1.,0.)*p.y + sd*p.z)*.62 + modelMatrix[3].xyz;
      vN = normalize(sd*sign(p.z + 1e-4) + vec3(0., p.y*3., 0.)); vK = p.y;
      gl_Position = projectionMatrix*viewMatrix*vec4(vW, 1.);
    }`,fragmentShader:`varying vec3 vW, vN; varying float vK; uniform vec3 uA, uB; ${n0}
    void main(){ gl_FragColor = vec4(atmos(lit(mix(uB, uA, smoothstep(-.06, .1, vK)), normalize(vN), vW, .6), vW), 1.); }`}));return u.frustumCulled=!1,u}(e)),this.built.set(e.id,t),this.group.add(t.above,t.below));for(let e of this.built.values())e.above.visible=e.below.visible=!1;this.current=t}anchor(e){for(let t of this.built.values())t.below.position.z=e}update(e){this.current&&(this.current.above.visible=e>-.4,this.current.below.visible=e<.4)}},hv=-4.2,gv=3,_v=class{group=new da;rigs=new Map;rig=null;yaw=.5;vel=0;idle=0;dragging=!1;species=null;show(e,t=!0){this.rig&&(this.rig.group.visible=!1);let n=this.rigs.get(e.id);n||(n=new h0(e),this.rigs.set(e.id,n),this.group.add(n.group),n.uniforms.uShow.value=1),this.rig=n,n.uniforms.uSil.value=+!t,n.group.visible=!0,n.group.scale.setScalar(gv/this.reach(e)),this.species=e,this.yaw=-.35,this.vel=0,this.idle=9,this.dragging=!1}hide(){this.rig&&(this.rig.group.visible=!1),this.rig=null,this.species=null}reach({body:e}){return e.len*Math.max(e.plan===`ray`?1.3:1.2,e.extras.includes(`bill`)?1.45:0)*(e.height>.45?1.25:1)}drag(e){this.dragging=!0,this.vel=e*.012,this.yaw+=this.vel,this.idle=0}release(){this.dragging=!1}get angle(){return this.yaw}distance(e,t,n,r){let i=2*Math.tan(e/2);return Math.max(gv*1.12*r/(i*t),gv*.72*r/(i*n))}update(e,t){let n=this.rig;if(!n)return;this.idle+=e,this.dragging||(this.vel=f1(this.vel,0,3,e),this.yaw+=this.vel*e*40+e*.42*Math.min(1,this.idle*.6));let r=n.middle*n.group.scale.x;n.group.position.copy(t),n.group.position.x-=Math.cos(this.yaw)*r,n.group.position.z+=Math.sin(this.yaw)*r,n.group.position.y+=Math.sin(Y.uTime.value*1.1)*.07,n.group.rotation.set(n.species.body.plan===`ray`?.42:.06,this.yaw,0,`YXZ`),n.uniforms.uJaw.value=.12+.1*Math.sin(Y.uTime.value*1.7),n.swim(e,{freq:.75,amp:.8})}},vv=class{gl;post;scene=new ya;cam=new wd(24,1.6,.1,1600);ocean=new _0;constructor(e){this.gl=e,this.post=new b0(e),this.post.fx.uVig.value=.35,this.scene.add(this.ocean.group),this.ocean.group.children[1].visible=!1}draw(e,t,n){w1(o(e.spotId));let r=new h0(e),{body:i}=e,a=Y.uTime.value;Y.uTime.value=5,r.uniforms.uShow.value=1,r.uniforms.uSil.value=+!t,r.uniforms.uJaw.value=.12;for(let e=0;e<40;e++)r.swim(1/30,{amp:.75});let s=i.len*Math.max(i.plan===`ray`?1.35:1.22,i.extras.includes(`bill`)?1.5:0,(i.height+.42)*1.6*(i.plan===`eel`||i.plan===`dragon`?0:1))/(2*Math.tan(12*Math.PI/180)*1.6);r.group.position.set(-Math.cos(.42)*r.middle,-5,-s),r.group.rotation.set(i.plan===`ray`?.75:.1,-.42,0,`YXZ`),this.cam.position.set(0,-5,0),this.cam.rotation.set(0,0,0),this.cam.fov=24,this.scene.add(r.group),this.shoot(this.scene,!0,n),this.scene.remove(r.group),r.dispose(),Y.uTime.value=a}shoot(e,t,n){let r=this.gl.domElement,i=Math.min(1,r.width/n.width,r.height/n.height),a=Math.round(n.width*i),o=Math.round(n.height*i),{fx:s}=this.post;this.cam.aspect=a/o,this.cam.updateProjectionMatrix(),this.cam.updateMatrixWorld(),pv.value=o*this.cam.projectionMatrix.elements[5],s.uUnder.value=+!!t,s.uLens.value=t?-5:5,this.post.resize(a,o,4);let c=this.gl.getPixelRatio();this.gl.setViewport(0,0,a/c,o/c),this.post.render(e,this.cam),n.getContext(`2d`).drawImage(r,0,r.height-o,a,o,0,0,n.width,n.height),this.gl.setViewport(0,0,r.width/c,r.height/c)}},yv=3.7,X=(e,t,n)=>new H(e,t,n),bv=class{group=new da;crank;bend={value:new H};vel=new H;want=new H;spin=0;constructor(){let e=sv();e.uniforms={...e.uniforms,uGloss:{value:1.1},uBend:this.bend},e.vertexShader=`attribute vec3 color, aFx; varying vec3 vC, vN, vW, vF; uniform vec3 uBend;
      void main(){ vec3 q = position; float t = clamp(-q.z/${yv.toFixed(2)}, 0., 1.); q += uBend*t*t*(1.4 - .4*t); vC = color; vF = aFx; vN = normalize(mat3(modelMatrix)*normal); vec4 w = modelMatrix*vec4(q, 1.); vW = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }`,e.fragmentShader=`varying vec3 vC, vN, vW, vF; uniform float uGloss; ${n0}
      void main(){ vec3 N = normalize(vN); vec3 V = normalize(cameraPosition - vW); vec3 c = lit(vC, N, vec3(vW.x, max(vW.y, .1), vW.z), uGloss); c += skyColor(reflect(-V, N))*(.05 + .5*pow(1. - max(dot(N, V), 0.), 4.)); gl_FragColor = vec4(c, 1.); }`;let t=new bc(function(){let e=new tv,t=new G(`#c99a63`),n=new G(`#12181f`),r=new G(`#28d3f2`),i=new G(`#e9b53a`),a=new G(`#9fb2c4`),o=new G(`#1d2c3c`),s=(t,n,r,i,a=14)=>e.tube([X(0,0,t+r),X(0,0,t+r*.98),X(0,0,t-r*.98),X(0,0,t-r)],[n*.8,n,n,n*.8],a,(e,t)=>t.copy(i));e.tube([X(0,0,.62),X(0,0,.6),X(0,0,.3),X(0,0,.14)],[.02,.048,.043,.036],14,(e,r)=>r.copy(e<.2?n:t)),s(.13,.043,.02,i),e.tube([X(0,0,.11),X(0,0,-.18)],[.033,.033],14,(e,t)=>t.copy(n)),s(-.19,.041,.018,r),e.tube([X(0,0,-.2),X(0,0,-.32),X(0,0,-.44)],[.036,.04,.026],14,(e,n)=>n.copy(t)),s(-.45,.029,.012,i);let c=Array.from({length:26},(e,t)=>-.45-t/25*3.25);e.tube(c.map(e=>X(0,0,e)),c.map((e,t)=>.021-t/25*.0165),9,(e,t)=>t.copy(e<.06?r:e>.93?i:o).lerp(r,e>.06&&e<.93?.12:0));for(let[t,n]of[[-.8,.062],[-1.3,.05],[-1.8,.041],[-2.25,.034],[-2.7,.028],[-3.1,.023],[-3.45,.019],[-3.7+.01,.015]]){let o=-n-.026,c=Array.from({length:15},(e,r)=>{let i=r/14*Math.PI*2;return X(Math.cos(i)*n,o+Math.sin(i)*n,t)});e.tube(c,c.map(()=>n*.13+.0022),6,(e,t)=>t.copy(i)),e.tube([X(-.012,-.012,t+.05),X(-n*.8,o,t)],[.005,.004],5,(e,t)=>t.copy(a)),e.tube([X(.012,-.012,t+.05),X(n*.8,o,t)],[.005,.004],5,(e,t)=>t.copy(a)),s(t+.05,.0245-.0165*(-t/yv),.02,r,9)}return e.tube([X(0,-.03,-.02),X(0,-.12,-.03),X(0,-.17,-.03)],[.022,.018,.03],9,(e,t)=>t.copy(n)),e.tube([X(0,-.22,.12),X(0,-.22,.1),X(0,-.22,-.04),X(0,-.22,-.06)],[.03,.075,.082,.05],18,(e,t)=>t.copy(n).lerp(r,e>.5?.5:.05)),e.tube([X(0,-.22,-.06),X(0,-.22,-.075),X(0,-.22,-.2),X(0,-.22,-.215),X(0,-.22,-.23)],[.045,.095,.074,.098,.03],20,(e,t)=>t.copy(e>.2&&e<.62?new G(`#e6fbff`):i)),e.build()}(),e);this.crank=new bc(function(){let e=new tv,t=new G(`#b9c9d8`),n=new G(`#10161d`);return e.tube([X(0,0,0),X(-.09,0,0)],[.018,.016],9,(e,n)=>n.copy(t)),e.tube([X(-.085,-.03,0),X(-.09,.05,0),X(-.095,.15,0)],[.012,.015,.011],7,(e,n)=>n.copy(t)),e.tube([X(-.09,.15,0),X(-.13,.15,0),X(-.17,.15,0),X(-.19,.15,0)],[.012,.032,.034,.012],12,(e,t)=>t.copy(n)),e.build()}(),e),this.crank.position.set(-.05,-.22,.03),t.frustumCulled=this.crank.frustumCulled=!1,this.group.add(t,this.crank)}update(e,t,n,r){this.want.set(t,n,0);let i=this.bend.value,a=Math.min(e,1/30);this.vel.addScaledVector(this.want.sub(i),130*a).multiplyScalar(Math.exp(-7*a)),i.addScaledVector(this.vel,a),i.z=(i.x*i.x+i.y*i.y)*.16,this.spin+=r*e*13,this.crank.rotation.x=this.spin}tip(e){return e.copy(this.bend.value),e.z-=yv,e.y-=.02,this.group.localToWorld(e)}},xv=class{group=new da;constructor(){let e=new tv,t=new G(`#ff3b46`),n=new G(`#fdfdf6`),r=new G(`#141a22`),i=new G(`#e6ff5c`),a=[[-.62,.006],[-.5,.012],[-.3,.016],[-.26,.05],[-.18,.13],[-.06,.18],[0,.187],[.012,.187],[.09,.172],[.19,.11],[.25,.045],[.27,.022]];e.tube(a.map(([e])=>X(0,e,0)),a.map(([,e])=>e),22,(e,i)=>{let o=a[Math.round(e*(a.length-1))][0];i.copy(o<-.2?r:o<.005?n:t)}),e.tube([X(0,.27,0),X(0,.44,0),X(0,.445,0),X(0,.56,0),X(0,.565,0),X(0,.72,0)],[.017,.015,.019,.019,.015,.013],9,(e,t)=>t.copy(e<.3?n:e<.7?r:i),e=>[0,e>.7?.7:0,0]),e.tube([.7,.72,.77,.82,.84].map(e=>X(0,e,0)),[.01,.035,.045,.034,.002],12,(e,t)=>t.copy(i),()=>[0,.9,0]);let o=sv();o.uniforms={...o.uniforms,uGloss:{value:1.2}},this.group.add(new bc(e.build(),o))}},Sv=class{max;mesh;uniforms={...Y,uRes:{value:new V(1,1)},uCol:{value:new G(`#ffffff`)},uAlpha:{value:1},uCore:{value:0},uMin:{value:1.3},uHead:{value:1}};at;next;info;n=0;i=0;constructor(e,t){this.max=e;let n=new _s,r=t=>new es(new Float32Array(e*2*t),t).setUsage(Tn);this.at=r(3),this.next=r(3),this.info=r(3),n.setAttribute(`position`,this.at),n.setAttribute(`aNext`,this.next),n.setAttribute(`aInfo`,this.info),n.setIndex(new es(new Uint16Array(e*6),1)),this.mesh=new bc(n,new bu({uniforms:this.uniforms,transparent:!0,depthWrite:!1,side:2,blending:t?2:1,vertexShader:`attribute vec3 aNext, aInfo; uniform vec2 uRes; uniform float uMin; varying vec2 vUv; varying float vThin; varying vec3 vW;
      void main(){
        vec4 a = projectionMatrix*viewMatrix*vec4(position, 1.), b = projectionMatrix*viewMatrix*vec4(aNext, 1.);
        vec2 d = b.xy/max(b.w, .01) - a.xy/max(a.w, .01); d.x *= uRes.x/uRes.y; d = normalize(d + 1e-6); vec2 n = vec2(-d.y, d.x); n.x *= uRes.y/uRes.x;
        float px = aInfo.y*projectionMatrix[1][1]/max(a.w, .05)*uRes.y*.5; vThin = min(1., px/uMin); px = max(px, uMin);
        a.xy += n*aInfo.x*px/uRes.y*2.*a.w; vUv = vec2(aInfo.x, aInfo.z); vW = position; gl_Position = a;
      }`,fragmentShader:`varying vec2 vUv; varying float vThin; varying vec3 vW; uniform vec3 uCol; uniform float uAlpha, uCore, uHead; ${n0}
      void main(){
        if (vUv.y > uHead) discard; float e = abs(vUv.x);
        if (uCore > .5) { float c = smoothstep(.34, .06, e); float g = pow(1. - e, 2.2); gl_FragColor = vec4((uCol*g*1.5 + vec3(1.6)*c)*uAlpha*vThin, 1.); }
        else { float a = smoothstep(1., .35, e)*uAlpha*(.35 + .65*vThin); gl_FragColor = vec4(uCol*(.55 + uSunCol*.35 + uAmbUp*.25), a); }
      }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=7}begin(){this.n=this.i=0}add(e,t){if(e.length<2||this.n+e.length>this.max)return;let n=this.mesh.geometry.getIndex(),r=new H;e.forEach((i,a)=>{let o=e[a+1];o&&r.copy(o).sub(i);let s=a/(e.length-1),c=(this.n+a)*2;for(let e=0;e<2;e++)this.at.setXYZ(c+e,i.x,i.y,i.z),this.next.setXYZ(c+e,i.x+r.x,i.y+r.y,i.z+r.z),this.info.setXYZ(c+e,e?1:-1,t(s),s);if(o)for(let e of[c,c+1,c+2,c+1,c+3,c+2])n.setX(this.i++,e)}),this.n+=e.length}end(){this.mesh.visible=this.i>0,this.mesh.geometry.setDrawRange(0,this.i),this.at.needsUpdate=this.next.needsUpdate=this.info.needsUpdate=!0,this.mesh.geometry.getIndex().needsUpdate=!0}},Cv=class{ribbon=new Sv(72,!1);points=Array.from({length:64},()=>new H);curve=new lu(Array.from({length:5},()=>new H));side=new H;update(e,t,n,r,i){let a=this.curve.points,o=e.distanceTo(t),s=tc(1-n/100,0,1);this.side.subVectors(t,e).cross(X(0,1,0)).normalize();for(let n=0;n<5;n++){let c=n/4,l=Math.sin(c*Math.PI);a[n].lerpVectors(e,t,c),a[n].y-=l*o*i*(.35+s),a[n].addScaledVector(this.side,l*Math.sin(r*1.9+c*5)*o*.03*s)}let c=tc((n-55)/45,0,1)*.02;this.points.forEach((e,t)=>{let n=t/63;this.curve.getPoint(n,e);let i=Math.sin(n*Math.PI);e.addScaledVector(this.side,i*(Math.sin(n*24-r*9)*.035*s+Math.sin(n*60+r*95)*c))});let l=tc((n-72)/28,0,1);this.ribbon.uniforms.uCol.value.setRGB(.95+l*1.2,1-l*.72,1-l*.8),this.ribbon.uniforms.uAlpha.value=.82,this.ribbon.begin(),this.ribbon.add(this.points,()=>.0065+l*.004),this.ribbon.end()}},wv=M(20260731),Tv=(e,t)=>W(wv,e,t),Ev=e=>{let t=wv()*Math.PI*2,n=Tv(-1,1),r=Math.sqrt(1-n*n);return e.set(Math.cos(t)*r,n,Math.sin(t)*r)},ey={glow:0,drop:1,bubble:2,spark:3,shard:4,foam:5},ty=class{points;N=1500;at=0;p;vel;a;c;lo=1/0;hi=-1;constructor(e){let t=e=>new es(new Float32Array(this.N*e),e).setUsage(Tn);this.p=t(3),this.vel=t(4),this.a=t(4),this.c=t(4);for(let e=0;e<this.N;e++)this.a.setXYZW(e,-99,.01,0,0);let n=new _s;n.setAttribute(`position`,this.p),n.setAttribute(`aVel`,this.vel),n.setAttribute(`aLife`,this.a),n.setAttribute(`aCol`,this.c),this.points=new xl(n,new bu({uniforms:{...Y,uPx:pv,uClock:e},transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:205,vertexShader:`attribute vec4 aVel, aLife, aCol; varying vec4 vC; varying float vK, vT, vR; varying vec3 vW; uniform float uPx, uClock;
      void main(){
        float t = uClock - aLife.x; float k = t/aLife.y; vK = floor(aLife.w + .01); vR = fract(aLife.w)*6.283; vT = k; vC = vec4(aCol.rgb, 1.);
        if (k < 0. || k >= 1.) { gl_Position = vec4(2., 2., 2., 1.); gl_PointSize = 0.; return; }
        float dr = max(aCol.a, .001); vec3 p = position + aVel.xyz*(1. - exp(-dr*t))/dr; p.y -= aVel.w*(t - (1. - exp(-dr*t))/dr)/dr;
        if (vK == 2.) { p.x += sin(t*5. + vR)*.09; p.z += cos(t*4.3 + vR)*.09; if (p.y > -.02) k = 1.; }
        if ((vK == 1. || vK == 5.) && position.y > -.3 && p.y < -.25) k = 1.;
        vW = p; vec4 mv = viewMatrix*vec4(p, 1.); float s = aLife.z;
        if (vK == 0. || vK == 3.) s *= 1. - k*k; else if (vK == 5.) s *= .5 + 1.6*sqrt(k); else if (vK == 2.) s *= .7 + .5*k; else s *= 1. - .5*k*k;
        gl_PointSize = k >= 1. || mv.z > -.12 ? 0. : clamp(uPx*s/-mv.z, 1., 420.); gl_Position = projectionMatrix*mv;
      }`,fragmentShader:`varying vec4 vC; varying float vK, vT, vR; varying vec3 vW; ${n0}
      void main(){
        vec2 q = gl_PointCoord*2. - 1.; float d = length(q); float cs = cos(vR + vT*3.), sn = sin(vR + vT*3.); vec2 w = vec2(q.x*cs - q.y*sn, q.x*sn + q.y*cs); float fade = 1. - smoothstep(.6, 1., vT);
        vec3 c = vC.rgb; float a = 0.;
        if (vK < .5) { float g = pow(max(1. - d, 0.), 2.); gl_FragColor = vec4(c*g*2.*fade, 0.); return; }
        if (vK < 1.5) { a = smoothstep(1., .7, d); c = c*(uAmbUp*.5 + uSunCol*.35)*(.55 + .75*smoothstep(.2, 1., d)) + uSunCol*smoothstep(.42, .0, length(q - vec2(-.3, -.35)))*1.1; a *= .82; }
        else if (vK < 2.5) { float rim = smoothstep(.5, .92, d)*smoothstep(1., .92, d); float hi = smoothstep(.32, .0, length(q - vec2(-.35, -.4))); a = rim*.8 + hi + .05*step(d, 1.); c = c*(.7 + hi); }
        else if (vK < 3.5) { float s = max(0., 1. - abs(w.x)*9.*(.15 + abs(w.y)))*max(0., 1. - abs(w.y)) + max(0., 1. - abs(w.y)*9.*(.15 + abs(w.x)))*max(0., 1. - abs(w.x)); s += pow(max(1. - d, 0.), 3.); gl_FragColor = vec4(c*s*2.2*fade, 0.); return; }
        else if (vK < 4.5) { float h = max(abs(w.x)*1.9 + abs(w.y)*.55, abs(w.y)); a = smoothstep(1., .82, h)*.85; c *= .7 + .9*smoothstep(.0, .3, w.x + w.y*.2); }
        else { float n = texture2D(uNoise, gl_PointCoord*.35 + vR).r; a = smoothstep(1., .1, d + (n - .5)*1.3)*smoothstep(1., .55, d)*.4; c *= (uAmbUp*.5 + uSunCol*.45)*(.72 + n*.5); }
        a *= fade; if (a < .01) discard; c = atmos(c, vW); gl_FragColor = vec4(c*a, a);
      }`})),this.points.frustumCulled=!1,this.points.renderOrder=8}emit(e,t){let n=e.color instanceof G?e.color:new G(e.color),r=new H;for(let i=0;i<e.n;i++){let i=this.at;this.at=(this.at+1)%this.N,this.lo=Math.min(this.lo,i),this.hi=Math.max(this.hi,i),Ev(r);let a=e.spread??0;this.p.setXYZ(i,e.at.x+r.x*a*wv(),e.at.y+r.y*a*wv(),e.at.z+r.z*a*wv());let o=Tv(...e.speed);if(e.up!==void 0){let t=wv()*6.283,n=wv()**.6*(e.cone??.4);r.set(Math.cos(t)*n,e.up,Math.sin(t)*n)}this.vel.setXYZW(i,r.x*o,r.y*o,r.z*o,e.gravity??0),this.a.setXYZW(i,t+wv()*.05,Tv(...e.life),Tv(...e.size),ey[e.kind]+wv()*.98),this.c.setXYZW(i,n.r,n.g,n.b,e.drag??1.2)}}flush(){if(!(this.hi<0)){for(let e of[this.p,this.vel,this.a,this.c])e.clearUpdateRanges(),e.addUpdateRange(this.lo*e.itemSize,(this.hi-this.lo+1)*e.itemSize),e.needsUpdate=!0;this.lo=1/0,this.hi=-1}}},ny=class{mesh;at=0;a;b;c;N=14;constructor(e){let t=new Ed;t.setAttribute(`position`,new es(new Float32Array([-1,-1,0,1,-1,0,-1,1,0,1,1,0]),3)),t.setIndex([0,1,2,1,3,2]),t.instanceCount=this.N,this.a=new Cc(new Float32Array(this.N*4),4),this.b=new Cc(new Float32Array(this.N*4).fill(-99),4),this.c=new Cc(new Float32Array(this.N*3),3),t.setAttribute(`aAt`,this.a),t.setAttribute(`aT`,this.b),t.setAttribute(`aCol`,this.c),this.mesh=new bc(t,new bu({uniforms:{...Y,uClock:e},transparent:!0,depthWrite:!1,blending:2,side:2,vertexShader:`attribute vec4 aAt, aT; attribute vec3 aCol; varying vec2 vQ; varying float vK; varying vec3 vC; uniform float uClock;
      void main(){ float k = (uClock - aT.x)/aT.y; vK = k; vQ = position.xy; vC = aCol; if (k < 0. || k >= 1.) { gl_Position = vec4(2.); return; }
        float s = aAt.w*(1. - pow(1. - k, 3.)); vec3 x = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]), y = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
        if (aT.z > .5) { x = vec3(1.,0.,0.); y = vec3(0.,0.,1.); } gl_Position = projectionMatrix*viewMatrix*vec4(aAt.xyz + (x*position.x + y*position.y)*s, 1.); }`,fragmentShader:`varying vec2 vQ; varying float vK; varying vec3 vC; uniform sampler2D uNoise; void main(){ float d = length(vQ); float w = mix(.22, .05, vK); float a = smoothstep(1. - w, .98, d)*smoothstep(1., .985, d); a *= .7 + .6*texture2D(uNoise, vQ*.4 + vK).r; gl_FragColor = vec4(vC*a*pow(1. - vK, 1.5)*1.25, 1.); }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=7}add(e,t,n,r,i,a=!1,o=0){let s=this.at;this.at=(this.at+1)%this.N,this.a.setXYZW(s,e.x,e.y,e.z,t),this.b.setXYZW(s,i+o,n,+!!a,0),this.c.setXYZ(s,r.r,r.g,r.b),this.a.needsUpdate=this.b.needsUpdate=this.c.needsUpdate=!0}},ry=class{group=new da;pool=[];at=0;constructor(){let e=new tu(1,1,1,40,14,!0).translate(0,.5,0);for(let t=0;t<3;t++)for(let t of[0,1]){let n={uT:{value:0},uP:{value:1}},r=new bc(e,new bu({uniforms:{...Y,...n,uCrown:{value:t}},transparent:!0,depthWrite:!1,side:2,vertexShader:`varying vec2 vUv; varying vec3 vW, vN; uniform float uT, uP, uCrown; uniform sampler2D uNoise;
        void main(){ vUv = uv; float a = uv.x*6.283; float n = texture2D(uNoise, vec2(uv.x, .31 + uP*.1)).r; float rise = uT < .32 ? 1. - pow(1. - uT/.32, 2.) : 1. - pow((uT - .32)/.68, 2.)*1.1;
          float h = max(rise, 0.)*(uCrown > .5 ? .75 + n*1.1 : 1.5 + n*2.2)*uP; float R = uCrown > .5 ? (.35 + uT*1.25 + uv.y*uv.y*.75*(.4 + uT))*uP : (.3 + uT*.3)*uP*(1. - uv.y*.55 + pow(uv.y, 6.)*.5);
          vec3 p = vec3(cos(a)*R, uv.y*h - .25*uP*step(uv.y, .01), sin(a)*R); vN = vec3(cos(a), .3, sin(a)); vec4 w = modelMatrix*vec4(p, 1.); vW = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }`,fragmentShader:`varying vec2 vUv; varying vec3 vW, vN; uniform float uT, uCrown; ${n0}
        void main(){ float n = texture2D(uNoise, vec2(vUv.x*3., vUv.y*.55 - uT*1.1)).r*.6 + texture2D(uNoise, vec2(vUv.x*9., vUv.y*1.6 - uT*2.1)).g*.4; float cut = mix(.24, .78, vUv.y*.75 + uT*.5); float a = smoothstep(cut, cut + .13, n)*(1. - smoothstep(.68, 1., uT));
          vec3 c = mix(uSeaGlow*.5 + uFoamC*.35, uFoamC, smoothstep(cut + .04, cut + .26, n))*(uAmbUp*.5 + uSunCol*(.45 + .35*max(dot(normalize(vN), uSunDir), 0.)) + uSky.z*.4); c += uLightCol*uLight.w*.12; gl_FragColor = vec4(atmos(c, vW), a*.92); }`}));r.visible=!1,r.frustumCulled=!1,r.renderOrder=6,this.group.add(r),this.pool.push({m:r,u:n,t:9,life:1})}}add(e,t,n){for(let r=0;r<2;r++){let r=this.pool[this.at];this.at=(this.at+1)%this.pool.length,r.m.position.set(e,0,t),r.u.uP.value=n,r.t=0,r.life=.55+n*.35}}update(e){for(let t of this.pool)t.t+=e,t.u.uT.value=Math.min(1,t.t/t.life),t.m.visible=t.t<t.life}},iy=class{group=new da;u={uK:{value:0},uPow:{value:0},uTint:{value:new G(`#2ff0c8`)}};constructor(){let e=new tu(1,1,1,64,24,!0);for(let t of[0,1,2]){let n=new bc(e,new bu({uniforms:{...Y,...this.u,uLayer:{value:t}},transparent:!0,depthWrite:!1,side:2,blending:2,vertexShader:`varying vec2 vUv; varying vec3 vN, vW; uniform float uK, uPow, uLayer, uTime;
        void main(){ vUv = uv; float y = uv.y; float a = uv.x*6.283 - uTime*(3.5 + uLayer) ; float R = (.42 + pow(y, 1.7)*1.7)*(1. + uLayer*.34)*(.35 + .65*uPow) + .12*sin(a*3. + y*9. - uTime*7.);
          vec3 p = vec3(cos(a)*R + sin(y*5. + uTime*4.)*.22*y, (y - .42)*5.2, sin(a)*R + cos(y*4.4 + uTime*3.4)*.22*y); vN = vec3(cos(a), 0., sin(a)); vec4 w = modelMatrix*vec4(p, 1.); vW = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }`,fragmentShader:`varying vec2 vUv; varying vec3 vN, vW; uniform vec3 uTint; uniform float uPow, uLayer, uTime; uniform sampler2D uNoise;
        void main(){ float tw = vUv.x*2. + vUv.y*(1.5 + uLayer*.5); float n = texture2D(uNoise, vec2(tw - uTime*.55, vUv.y*.42 - uTime*.35)).r; float n2 = texture2D(uNoise, vec2(tw*2. - uTime*.9, vUv.y*1.2 + uLayer)).a;
          float band = smoothstep(.5, .74, n*.68 + n2*.4); float line = pow(abs(sin((vUv.x*2. + vUv.y*2.4 + uLayer*.2)*6.283)), 14.); float V = abs(dot(normalize(vN), normalize(cameraPosition - vW)));
          float a = (band*.55 + line*.5*n2 + .05)*smoothstep(0., .14, vUv.y)*smoothstep(1., .72, vUv.y)*uPow*(1.25 - V*.7)*(uLayer > 1.5 ? .45 : .8); if (vW.y > .05) a *= .35;
          gl_FragColor = vec4(mix(uTint, vec3(.9,1.,1.), band*.55 + line*.25)*a, 1.); }`}));n.frustumCulled=!1,n.renderOrder=6,this.group.add(n)}let t=new Float32Array(780);for(let e=0;e<780;e++)t[e]=wv();let n=new _s;n.setAttribute(`position`,new es(t,3));let r=new xl(n,new bu({uniforms:{...Y,...this.u,uPx:pv},transparent:!0,depthWrite:!1,blending:2,vertexShader:`uniform float uTime, uPx, uPow; varying float vA; void main(){ float y = fract(position.x + uTime*(.35 + position.z*.4)); float a = position.y*6.283 + uTime*(5. + position.z*3.) + y*7.; float R = (.4 + pow(y, 1.6)*1.9)*(.7 + position.z*.7)*(.4 + .6*uPow);
        vec4 mv = viewMatrix*modelMatrix*vec4(cos(a)*R, (y - .42)*5.2, sin(a)*R, 1.); vA = uPow*smoothstep(0., .1, y)*smoothstep(1., .8, y); gl_PointSize = clamp(uPx*(.03 + position.z*position.z*.09)/max(-mv.z, .3), 1., 60.); gl_Position = projectionMatrix*mv; }`,fragmentShader:`varying float vA; uniform vec3 uTint; void main(){ float d = length(gl_PointCoord*2. - 1.); float a = smoothstep(.55, .9, d)*smoothstep(1., .9, d) + smoothstep(.4, 0., length(gl_PointCoord*2. - vec2(.65)))*.8; gl_FragColor = vec4(mix(uTint, vec3(1.), .55)*a*vA, 1.); }`}));r.frustumCulled=!1,r.renderOrder=7,this.group.add(r),this.group.visible=!1}set(e){this.group.visible=e<1,this.u.uK.value=e,this.u.uPow.value=i(0,.16,e)*i(1,.68,e)}},ay=class{mesh;u={uK:{value:2}};constructor(){let e=new Ed,t=[],n=[],r=(e,t,n)=>new H(Math.cos(n/6*6.283)*t,e,Math.sin(n/6*6.283)*t),i=new H,a=new H,o=(e,r,o)=>{i.subVectors(r,e),a.subVectors(o,e),i.cross(a).normalize();for(let a of[e,r,o])t.push(a.x,a.y,a.z),n.push(i.x,i.y,i.z)};for(let e=0;e<6;e++){let[t,n,i,a]=[r(0,.13,e),r(0,.13,e+1),r(.68,.17,e),r(.68,.17,e+1)];o(t,i,n),o(n,i,a),o(i,new H(.02,1,.01),a)}e.setAttribute(`position`,new es(new Float32Array(t),3)),e.setAttribute(`normal`,new es(new Float32Array(n),3));let s=new Float32Array(208),c=new Float32Array(208),l=new H;for(let e=0;e<52;e++)Ev(l),l.y*=.8,l.normalize(),s.set([l.x,l.y,l.z,wv()],e*4),c.set([Tv(-.42,.42),Tv(.45,1.5),Tv(.6,1.5),wv()],e*4);e.setAttribute(`aDir`,new Cc(s,4)),e.setAttribute(`aS`,new Cc(c,4)),e.instanceCount=52,this.mesh=new bc(e,new bu({uniforms:{...Y,...this.u},transparent:!0,depthWrite:!1,side:2,blending:1,vertexShader:`attribute vec4 aDir, aS; varying vec3 vN, vW; varying float vY, vR, vA; uniform float uK;
      void main(){ float g0 = clamp((uK - aS.w*.05)/.1, 0., 1.); float g = 1. - pow(1. - g0, 3.); g *= 1. + .18*sin(g0*3.14); float out0 = smoothstep(.46 + aS.w*.12, 1., uK);
        vec3 Y = normalize(aDir.xyz); vec3 X = normalize(cross(Y, vec3(.31,.93,.2))); vec3 Z = cross(X, Y); float sp = aDir.w*6. + out0*3.*(aS.w - .5); X = X*cos(sp) + Z*sin(sp); Z = cross(X, Y);
        vec3 p = X*position.x*aS.z*1.3 + Y*position.y*aS.y + Z*position.z*aS.z*1.3; vec3 c = vec3(aS.x, 0., 0.) + Y*(.12 + out0*2.6); c.y -= out0*out0*1.2;
        vec4 w = modelMatrix*vec4(c + p*g*(1. - out0*.6), 1.); vW = w.xyz; vN = normalize(mat3(modelMatrix)*(X*normal.x + Y*normal.y + Z*normal.z)); vY = position.y; vR = aDir.w; vA = g0*(1. - out0); gl_Position = projectionMatrix*viewMatrix*w; }`,fragmentShader:`varying vec3 vN, vW; varying float vY, vR, vA; ${n0}
      void main(){ vec3 N = normalize(vN); if (!gl_FrontFacing) N = -N; vec3 V = normalize(cameraPosition - vW); float f = pow(1. - max(dot(N, V), 0.), 2.); float n = texture2D(uNoise, vW.xy*.7 + vR).b; vec3 R = reflect(-V, N);
        vec3 c = mix(vec3(.16,.5,.95), vec3(.85,.97,1.), f*.8 + vY*.25) + n*.18; c += vec3(.8,.95,1.)*pow(max(dot(R, uSunW), 0.), 9.)*1.6 + uLightCol*uLight.w*.1; gl_FragColor = vec4(atmos(c, vW), vA*(.42 + f*.5 + (1. - n)*.12)); }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=6,this.mesh.visible=!1}set(e){this.mesh.visible=e<1,this.u.uK.value=e}};function oy(e,t){let n=[],r=new H;return e.forEach((i,a)=>{let o=i.clone();a>0&&a<e.length-1&&o.addScaledVector(Ev(r),t*Tv(.25,1)),n.push(o)}),n}var sy=class{ribbon=new Sv(420,!0);left=0;life=1;constructor(){this.ribbon.uniforms.uCore.value=1,this.ribbon.uniforms.uMin.value=2,this.ribbon.uniforms.uCol.value.set(`#ffd23a`),this.ribbon.mesh.visible=!1}strike(e,t,n){this.life=this.left=t;let r=e.filter((t,n)=>n%3==0||n===e.length-1);this.ribbon.begin();let i=oy(r,.26);this.ribbon.add(i,()=>n),this.ribbon.add(oy(r,.42),()=>n*.42);for(let e=0;e<9;e++){let e=i[Math.floor(Tv(.2,1)*(i.length-1))],t=Ev(new H);t.y-=.35;let r=Tv(.7,2.3);this.ribbon.add(oy(Array.from({length:9},(n,i)=>e.clone().addScaledVector(t,r*i/8)),.16),e=>n*.5*(1-e))}this.ribbon.end()}update(e){this.left-=e;let t=Math.max(0,this.left/this.life);this.ribbon.mesh.visible=t>0,this.ribbon.uniforms.uAlpha.value=t>.86?1:t*(.45+.55*Number(Math.sin(this.left*95)>-.2))}},cy=class{hooks;group=new da;clock={value:0};parts=new ty(this.clock);shocks=new ny(this.clock);splashes=new ry;vortex=new iy;crystals=new ay;bolt=new sy;skill=null;light=0;lightFade=4;constructor(e){this.hooks=e,this.group.add(this.parts.points,this.shocks.mesh,this.splashes.group,this.vortex.group,this.crystals.mesh,this.bolt.ribbon.mesh)}get active(){return this.skill!==null}puff(e){this.parts.emit(e,this.clock.value)}shock(e,t,n,r,i=!1,a=0){this.shocks.add(e,t,n,new G(r),this.clock.value,i,a)}glow(e,t,n,r=4){Y.uLight.value.set(e.x,e.y,e.z,0),Y.uLightCol.value.set(t),this.light=n,this.lightFade=r}resize(e,t){this.bolt.ribbon.uniforms.uRes.value.set(e,t)}splash(e,t,n){let r=new H(e,.05,t);this.splashes.add(e,t,n*.62),this.puff({kind:`drop`,n:Math.round(26+n*44),at:r,color:`#dff6ff`,size:[.02,.045+n*.022],life:[.6,1.1+n*.22],speed:[1.6+n*.7,3+n*1.75],up:1.5,cone:.95,gravity:9.8,drag:.25,spread:.12*n}),this.puff({kind:`foam`,n:Math.round(6+n*9),at:r,color:`#ffffff`,size:[.2*n,.45*n],life:[.5,1.1],speed:[.4,1+n*.5],up:.8,cone:1.1,gravity:2.5,drag:1.4,spread:.25*n}),n>1.8&&this.puff({kind:`bubble`,n:70,at:r.clone().setY(-.8),color:`#e8fbff`,size:[.05,.2],life:[.9,2.1],speed:[.4,2.6],spread:.9,gravity:-1.6,drag:1.8})}start(e){this.skill={fx:e,t:0,hits:0},this.vortex.set(1),this.crystals.set(1)}update(e,t){this.clock.value+=e,this.splashes.update(e),this.bolt.update(e),this.light*=Math.exp(-this.lightFade*e),Y.uLight.value.w=this.light;let n=this.skill;if(n){let r=n.t;n.t+=e;let i=n.t/n.fx.duration;t&&this.play(n,r,i,t,e),(i>=1||!t)&&(this.skill=null,this.vortex.set(1),this.crystals.set(1))}this.parts.flush()}play(e,t,n,{fish:r,size:i,line:a},o){let s=t===0;if(e.fx.kind===`vortex`){if(this.vortex.group.position.copy(r),this.vortex.group.scale.set(1,1,1).multiplyScalar(K(.75,1.25,Math.min(1,i/5))),this.vortex.set(n),s){this.glow(r,`#4dffdc`,7,1.2),this.hooks.shake(e.fx.shake);for(let e=0;e<4;e++)this.shock(r.clone().setY(r.y-1.6+e*.9),2.6+e*.5,.9,`#46ffd6`,!0,e*.16)}wv()<o*40&&n<.75&&this.puff({kind:`bubble`,n:3,at:r,color:`#d8fff6`,size:[.05,.16],life:[.6,1.4],speed:[1,3.4],spread:1.2,gravity:-3,drag:1.6}),e.hits===0&&n>.28&&(e.hits=1,this.splash(r.x,r.z,2.4),this.hooks.shake(e.fx.shake*.7))}else e.fx.kind===`crystal`?(this.crystals.mesh.position.copy(r),this.crystals.mesh.scale.setScalar(K(.7,1.5,Math.min(1,i/5))),this.crystals.set(n),s&&(this.glow(r,`#9be4ff`,8,1.6),this.hooks.shake(e.fx.shake),this.shock(r,4.2,.8,`#9fe6ff`),this.shock(r,6.5,1.2,`#5cb8ff`,!1,.1),this.puff({kind:`shard`,n:70,at:r,color:`#c9f1ff`,size:[.05,.2],life:[.8,2],speed:[2,7],spread:.3,gravity:.7,drag:2}),this.puff({kind:`spark`,n:40,at:r,color:`#aee9ff`,size:[.08,.26],life:[.6,1.5],speed:[1,5],spread:.5,drag:2.2}))):e.hits<3&&e.t>=e.hits*.24&&(e.hits+=1,this.bolt.strike(a,e.hits===3?.62:.34,e.hits===3?.3:.19),this.glow(r,`#ffe27a`,10+e.hits*3,5),this.hooks.shake(e.fx.shake*(.5+e.hits*.2)),this.hooks.flash(e.fx.flash,.12+e.hits*.06),this.hooks.strike(e.hits),this.shock(r,2.4+e.hits*1.5,.5,`#ffe06a`),this.shock(r,1.6+e.hits,.38,`#ffffff`,!1,.05),this.puff({kind:`spark`,n:26+e.hits*10,at:r,color:`#ffd94a`,size:[.07,.24],life:[.25,.75],speed:[3,9],spread:.2,drag:3.4}),this.puff({kind:`bubble`,n:14,at:r,color:`#fff4cf`,size:[.04,.12],life:[.5,1.3],speed:[1,4],spread:.4,gravity:-2,drag:2.2}))}shatter(e,t){this.puff({kind:`shard`,n:60,at:e,color:`#d6f5ff`,size:[.05,.19],life:[.6,1.5],speed:[1,5],spread:t*.35,gravity:2.2,drag:1.7}),this.shock(e,t*.9+1,.5,`#bdeeff`)}},ly=1.7,uy=-3.4,dy=[2,1.5,1.15,.85,.6],fy=(e=0,t=0,n=0)=>new H(e,t,n),py=class e{gl;hooks;renderer;soft;showcase=new _v;scene=new ya;director=new h1;ocean=new _0;world=new mv;post;thumbs;rod=new bv;bobber=new xv;line=new Cv;vfx;rigs=new Map;rig=null;leaper=null;spot;w=1;h=1;tier=0;slow=0;frames=0;rng=M(7);pos=fy();aim=1;yaw=0;pitch=0;roll=0;depth=6;anchor=0;jumpFrom=fy();jumping=!1;jumpDir=1;hit=0;hp=0;freeze=0;fury=0;swingT=9;wind=0;land=fy(0,0,-9);launch=fy();bob=fy();dip=0;ringIn=0;view=`title`;pending=null;breached=!1;landT=null;landFrom=fy();landed=!1;boltIn=4;boltT=9;leapT=-3;leapAt=fy();above=!0;flee=0;mouth=fy();tip=fy();tmp=fy();static create(t,n){let r={antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:`high-performance`},i=t.getContext(`webgl2`,r);return i&&!i.isContextLost()?new e(new d1({canvas:t,context:i,...r}),n):null}constructor(e,t){this.gl=e,this.hooks=t,e.toneMapping=0;let n=e.getContext(),r=n.getExtension(`WEBGL_debug_renderer_info`);this.renderer=String(n.getParameter(r?r.UNMASKED_RENDERER_WEBGL:n.RENDERER)),Y.uNoise.value=x1().noise,Y.uRipple.value=x1().ripple,this.post=new b0(e),this.thumbs=new vv(e),this.vfx=new cy({shake:e=>this.director.shake(e),flash:(e,t)=>this.flash(e,t),strike:t.strike});let i=this.director.camera;for(i.add(this.rod.group),this.scene.add(i,this.ocean.group,this.world.group,this.bobber.group,this.line.ribbon.mesh,this.vfx.group,this.showcase.group);dy[this.tier]>window.devicePixelRatio&&this.tier<2;)this.tier++;this.soft=/swiftshader|llvmpipe|software/i.test(this.renderer),this.soft&&(this.tier=dy.length-1),this.setSpot(o(`ripple`)),this.fishRig(l[0]),this.resize(),this.pose(0,null),this.director.move(0)}get camera(){return this.director.camera}get stats(){return{...this.post.stats,tier:this.tier,textures:this.gl.info.memory.textures,geometries:this.gl.info.memory.geometries}}resize(){this.w=Math.max(1,window.innerWidth),this.h=Math.max(1,window.innerHeight);let e=this.soft?tc(Math.sqrt(14e4/(this.w*this.h)),.45,.8):Math.min(dy[this.tier],Math.max(window.devicePixelRatio,1));this.gl.setPixelRatio(e),this.gl.setSize(this.w,this.h,!1);let t=this.gl.domElement;this.post.resize(t.width,t.height,e<1.6?4:0),this.post.bloom=this.tier<4,this.line.ribbon.uniforms.uRes.value.set(t.width,t.height),this.line.ribbon.uniforms.uMin.value=1.1*e,this.vfx.resize(t.width,t.height)}watch(e){this.soft||e>.2||(this.slow+=e,this.frames+=1,this.frames<45||(this.slow/this.frames>.025&&this.tier<dy.length-1&&(this.tier++,this.resize()),this.slow=this.frames=0))}setSpot(e){this.spot=e,w1(e),this.world.setSpot(e),this.world.anchor(this.anchor),this.ocean.uniforms.uShoreCol.value.set(e.palette.sand),this.ocean.uniforms.uShore.value.w=+(e.scene.platform===`rock`)}thumb(e,t,n){this.thumbs.draw(e,t,n),w1(this.spot)}spotThumb(e,t){let n=this.spot,{cam:r}=this.thumbs,i={ripple:-15,coral:11,abyss:-17}[e.id];this.setSpot(e),r.position.set(1.4,2.6,.4),r.lookAt(i,-4.5,-60),r.fov=44,r.updateMatrixWorld(!0);let a=[this.rod.group,this.bobber.group,this.line.ribbon.mesh,this.showcase.group,this.vfx.group,...this.rig?[this.rig.group]:[],...this.leaper?[this.leaper.group]:[]],o=a.map(e=>e.visible);a.forEach(e=>{e.visible=!1}),this.ocean.update(r.position),this.world.update(r.position.y),this.thumbs.shoot(this.scene,!1,t),a.forEach((e,t)=>{e.visible=o[t]}),this.setSpot(n)}flash(e,t){this.post.fx.uFlashC.value.set(e),this.post.fx.uFlash.value=Math.max(this.post.fx.uFlash.value,t)}project(e){return this.tmp.copy(e).project(this.camera),this.tmp.z>1?null:{x:(this.tmp.x*.5+.5)*this.w,y:(.5-this.tmp.y*.5)*this.h}}bobberOnScreen(){return this.project(fy(this.bob.x,this.bob.y+.85,this.bob.z))}fishOnScreen(){return this.rig?.group.visible?this.project(this.rig.group.position):null}fishRig(e){let t=this.rigs.get(e.id);return t||(t=new h0(e),this.rigs.set(e.id,t),this.scene.add(t.group),t.group.visible=!1),t}setRig(e){this.rig?.species!==e&&(this.rig&&(this.rig.group.visible=!1),this.rig=this.fishRig(e),this.rig.group.visible=!0)}on(e,t,n){let r=this.pos.clone().setZ(this.pos.z+this.anchor);switch(e){case`cast`:this.swingT=0,this.land.set(K(-.7,.7,this.rng()),0,-(5+n.castDistance*.36)),this.dip=0;break;case`splash`:this.splashAt(this.land.x,this.land.z,.8);break;case`nibble`:this.ocean.ring(this.bob.x,this.bob.z,.45);break;case`bite`:this.splashAt(this.bob.x,this.bob.z,.55),this.ringIn=.2;break;case`hook`:{let e=this.land.z+6.4,t=this.camera.position.z-e>2;if(t){let t=this.director.goal;t.pos.set(this.land.x*.5,2.05,e),t.look.set(this.land.x,.35,this.land.z),this.director.move(0),this.bob.copy(this.land)}this.anchor=(t?e:this.camera.position.z)-1.2,this.world.anchor(this.anchor),this.breached=!1,this.landT=null,this.setRig(n.fish.def),this.depth=9,this.pos.set(.6,-3.8,-8),this.aim=-1,this.yaw=-2.6,this.hp=n.fish.hp,this.fury=this.freeze=0,this.director.move(.68),this.splashAt(this.bob.x,this.bob.z,1.2);break}case`dash`:this.director.punch(-.35),this.vfx.puff({kind:`bubble`,n:34,at:r,color:`#e6fbff`,size:[.05,.2],life:[.5,1.4],speed:[.6,3],spread:.7,gravity:-2.4,drag:2});break;case`counter`:t.good?(this.director.punch(1),this.director.shake(.7),this.flash(`#c8fff4`,.32),this.vfx.glow(r,`#5cffe0`,9,5),this.vfx.shock(r,5,.55,`#5cffe0`),this.vfx.shock(r,3,.4,`#ffffff`,!1,.06),this.vfx.puff({kind:`spark`,n:46,at:r,color:`#8dffe8`,size:[.08,.28],life:[.3,.9],speed:[2,8],spread:.3,drag:3})):(this.director.shake(.5),this.flash(`#ff5a6e`,.14));break;case`frenzyWarn`:this.director.shake(.3);break;case`frenzyStart`:this.director.shake(.8),this.vfx.shock(r,4.5,.6,`#ff3a3a`),this.vfx.glow(r,`#ff4040`,6,2);break;case`exhausted`:this.flash(`#fff3c2`,.3),this.vfx.shock(r,5.5,.8,`#ffd76a`);break;case`jumpLand`:{let e=2.6+Math.min(1.3,this.rig.species.body.len*.16);this.splashAt(r.x,r.z,e),this.director.shake(.85),this.post.fx.uDrops.value=1;break}case`skill`:{let e=g[t.i];this.pending={fx:e.fx,id:e.id,t:.42};break}case`fail`:t.fish&&(this.flee=.01,this.director.shake(.5));break;case`catch`:this.startLanding(n)}}splashAt(e,t,n){this.vfx.splash(e,t,n),this.ocean.ring(e,t,Math.min(2.4,n)),n>.7&&this.ocean.ring(e,t,n*.6),this.hooks.splash(n)}startLanding(e){this.setRig(e.result.fish),this.landT=0,this.landed=!1,this.landFrom.copy(this.pos),this.pending=null}frame(e,t,n){this.watch(e);let r=e*t.timeScale,i=e*(t.timeScale<1?.5:1),{view:a}=n;Y.uTime.value+=r,a!==this.view&&this.enter(a,t),this.storm(e),this.pending&&(this.pending.t-=e)<=0&&(this.vfx.start(this.pending.fx),this.flash(this.pending.fx.flash,.42),this.hit=1,this.pending=null);let o=a===`showcase`,s=!o&&a===`underwater`&&this.rig!==null&&(t.fish!==null||this.landT!==null||this.flee>0);this.landT===null?t.fish&&this.rig?(this.setRig(t.fish.def),this.fight(r,t)):this.flee>0&&this.escape(r):this.landing(e),this.rig&&(this.rig.group.visible=s&&(this.landT===null||this.landT<1.7)),this.leap(r,a===`title`);let c=this.pose(r,n,t),l=.5,u=this.h>this.w?a===`title`?.5:.355:a===`title`?.5:.45;o&&n.rect&&(l=(n.rect.x+n.rect.w/2)/this.w,u=(n.rect.y+n.rect.h/2)/this.h);let d=t.jumpT!==null||this.landT!==null;this.director.update(c?0:e*(t.timeScale<1?.6:1),d?8:a===`underwater`?4.2:2.6,this.w,this.h,l,u,o||c);let f=this.camera.position.y>0;f!==this.above&&(this.above=f,this.hooks.surface(f),f&&!o&&(this.post.fx.uDrops.value=Math.max(this.post.fx.uDrops.value,.75))),this.tackle(e,r,t,a,s),this.vfx.update(i,s&&this.rig?{fish:this.rig.group.position,size:this.rig.species.body.len,line:this.line.points}:null),this.effects(e,t,a),this.renderScene()}renderScene(){let e=this.camera;pv.value=this.gl.domElement.height*e.projectionMatrix.elements[5],this.ocean.update(e.position),this.world.update(e.position.y),this.post.fx.uUnder.value=+(e.position.y<e0(e.position.x,e.position.z)),this.post.fx.uLens.value=e.position.y-e0(e.position.x,e.position.z),this.post.render(this.scene,e)}enter(e,t){let n=this.view;this.view=e,(e===`title`||n===`title`)&&this.pose(0,null,t),(e===`showcase`||n===`showcase`)&&(n===`showcase`&&this.showcase.hide(),this.landT=null),e===`surface`&&(this.anchor=0,this.flee=0,n===`underwater`&&this.director.move(.9)),n===`title`&&e!==`surface`&&this.world.anchor(this.anchor)}pose(e,t,n){let r=this.director.goal,a=Y.uTime.value,o=t?.view??this.view,s=this.spot.scene.waveAmp;if(r.zoom=1,r.roll=0,o===`showcase`){let n=t?.rect??{x:0,y:0,w:this.w,h:this.h},i=this.camera.fov*Math.PI/180;return r.pos.set(0,hv+.25,this.showcase.distance(i,n.w,n.h,this.h)-6),r.look.set(0,hv,-6),this.showcase.update(e,fy(0,hv,-6)),this.director.move(0),!0}if(o===`title`)return r.pos.set(Math.sin(a*.07)*.7,2.7+Math.sin(a*.4)*.05*s,5.6),r.look.set(Math.sin(a*.05)*2.4,2.1,-20),r.roll=Math.sin(a*.5)*.008*s,this.director.move(0),!0;if(o===`surface`){let e=n&&(n.mode===`waiting`||n.mode===`bite`)?i(0,1,1-n.flyLeft/1.1):0,t=K(6,this.land.z+6.4,e),o=this.spot.scene.platform===`boat`?e0(0,4)*.5*(1-e):0;return r.pos.set(this.land.x*.5*e,K(3.05,2.05,e)+o+Math.sin(a*.9)*.02,t),r.look.set(this.land.x*e,K(.95,.35,e),K(-14,this.land.z,e)),r.roll=Math.sin(a*.7)*.007*s,n?.mode===`bite`&&(r.zoom=1.14),!1}let c=this.rig?.species.body.len??2,l=this.pos,u=n?.jumpT??null;return this.landT===null?u!==null&&u>.05&&u<.9?(r.pos.set(l.x*.18,.62+this.depth*.045,this.anchor+.4),r.look.set(l.x*.72,Math.max(.25,l.y*.72+.35),this.anchor+l.z),r.roll=-l.x*.012):(r.pos.set(l.x*.2+Math.sin(a*.6)*.07,-3.28+Math.sin(a*.8)*.06,this.anchor),r.look.set(l.x*.46,K(uy,l.y,.55),this.anchor+l.z),r.roll=this.fury*Math.sin(a*5)*.035-l.x*.008,r.zoom=1+(this.vfx.active?.22:n&&n.timeScale<1?.34:0)):(r.pos.set(0,K(uy,1.15+c*.09,i(.05,.42,this.landT)),this.anchor),r.look.set(l.x*.7,K(l.y,Math.max(l.y,.5),.8),this.anchor+l.z)),!1}span(){return 2*Math.tan(this.camera.fov*this.director.goal.zoom*Math.PI/360)*Math.min(this.camera.aspect,.85)}fight(e,t){let n=this.rig,r=t.fish,i=n.species.body,a=i.plan===`dragon`||i.plan===`eel`,o=i.len*(i.plan===`ray`?1.15:a?.72:1),s=Y.uTime.value,c=this.span();r.hp<this.hp-.5*r.maxHp*.02&&(this.hit=Math.max(this.hit,.8)),this.hp=r.hp;let l=tc(t.distance/Math.max(8,t.castDistance),0,1.2)**.8,u=Math.min(o/(c*.36),16),d=Math.min(Math.max(o/(c*.95),2.3),u*.5);this.depth=f1(this.depth,K(d,u,l),2.4,e);let f=this.depth,p=f*c*.38,m=f*c*.43-i.len*.37,h=t.freezeLeft>0&&!this.pending,g=t.held,_=t.exhausted,v=t.frenzy,y=t.counterLeft>0,b=t.jumpT;r.dir&&(this.aim=r.dir);let x,S=1,C=.9,w=0,T=0;if(b!==null){this.jumping||(this.jumping=!0,this.jumpFrom.copy(this.pos),this.jumpDir=this.pos.x>0?-1:1);let t=this.jumpDir,n=p*.95,i=.5+f*.24+o*.06;if(this.aim=t,b<.2){let e=p1(b/.2)*.5+b/.2*.5;this.pos.set(K(this.jumpFrom.x,-t*n,e),K(this.jumpFrom.y,.05,e*e),-f),w=1.1}else if(b<.8){let e=(b-.2)/.6;this.pos.set(K(-t*n,t*n,e),i*4*e*(1-e),-f),w=K(1.1,-1.15,e),T=r.def.grade===`common`?Math.sin(e*6.28)*.7:p1(tc((e-.2)/.55,0,1))*Math.PI*2,this.breached||(this.breached=!0,this.splashAt(this.pos.x,this.anchor-f,1.5))}else{let e=(b-.8)/.2;this.pos.set(K(t*n,t*n*.7,e),K(0,-4,e),-f),w=K(-1.15,-.2,e)}S=2.4,C=1.5,this.roll=T,this.pitch=f1(this.pitch,w,16,e),x=t>0?-.05:-Math.PI+.05,b>.2&&b<.8&&this.rng()<e*60&&this.vfx.puff({kind:`drop`,n:3,at:this.pos.clone().setZ(this.anchor-f),color:`#e6f8ff`,size:[.03,.085],life:[.5,.9],speed:[.2,1.4],gravity:9,drag:.4,spread:o*.35})}else{this.jumping&&(this.jumping=!1,this.breached=!1);let n=v?1.3:y?1.2:1,i=Math.sin(s*.55)*.35,c=g?this.pos.x:_?0:r.dir?r.dir*p*n:i*p;this.pos.x=f1(this.pos.x,g?c:Math.min(c*this.aim,m)*this.aim,y||v?3.4:r.dir?1.7:1.2,e),this.pos.y=f1(this.pos.y,uy+(_?.35:r.dir?Math.sin(s*2.3)*.32:Math.sin(s*1.1)*.22),3,e),this.pos.z=-f;let l=(r.dir?.12:.42+(t.input.reel?.3:0))+(a?.3:0);x=-Math.PI/2+this.aim*(Math.PI/2-l),S=h?0:_?.35:g?.2:v?2.8:r.dir?1.9:1.05+(t.input.reel?.35:0),C=_?.6:g?.4:v?1.4:r.dir?1.25:.85,w=_?.18:tc((this.pos.y-uy)*.3,-.3,.3)+(r.dir?Math.sin(s*3.1)*.12:0),T=_?1.15+Math.sin(s*.9)*.12:g&&!h?.7+Math.sin(s*26)*.05:0,this.pitch=f1(this.pitch,w,5,e),this.roll=f1(this.roll%(Math.PI*2),T,5,e),v&&this.rng()<e*26&&this.vfx.puff({kind:`spark`,n:2,at:this.pos.clone().setZ(this.anchor-f),color:`#ff4a3a`,size:[.06,.2],life:[.3,.8],speed:[.5,2.4],spread:o*.3,drag:2}),(r.dir||v)&&this.rng()<e*16&&this.vfx.puff({kind:`bubble`,n:1,at:this.pos.clone().setZ(this.anchor-f),color:`#e6fbff`,size:[.03,.12],life:[.7,1.6],speed:[.1,.7],spread:o*.2,gravity:-1.8,drag:1.6})}let E=this.yaw;this.yaw=h?this.yaw:f1(this.yaw,x,b===null?y||v?7:4:12,e);let D=e>0?tc((this.yaw-E)/e*-.16,-.85,.85):0;this.freeze=f1(this.freeze,+!!h,h?9:14,e),n.uniforms.uFreeze.value>.6&&!h&&t.freezeLeft<=0&&(this.vfx.shatter(n.group.position,o),this.freeze=0),this.fury=f1(this.fury,v?1:t.warnLeft>0?.45:0,7,e);let O=n.uniforms;O.uFreeze.value=this.freeze,O.uFrenzy.value=this.fury,O.uDead.value=+!!_,O.uJaw.value=f1(O.uJaw.value,_?.45:v||b!==null?.6+.3*Math.sin(s*15):.16+.12*Math.sin(s*2.4),12,e),O.uPuff.value=f1(O.uPuff.value,v?1:r.dir?.35:0,6,e),this.place(e,S,C,h?0:D)}place(e,t,n,r){let i=this.rig,a=i.species.body.plan===`ray`?.5:0;i.group.position.set(this.pos.x,this.pos.y,this.anchor+this.pos.z),i.group.rotation.set(this.roll+a,this.yaw,this.pitch,`YZX`),i.uniforms.uHit.value=this.hit*.8,i.swim(e,{freq:t,amp:n,turn:r})}escape(e){this.flee+=e;let t=this.aim;this.freeze=this.fury=0;let n=this.rig.uniforms;n.uFreeze.value=0,n.uFrenzy.value=0,n.uDead.value=0,this.pos.x+=t*e*3.2*Math.min(1,this.flee*2),this.pos.z-=e*7*Math.min(1,this.flee*1.5),this.pos.y-=e*.7,this.yaw=f1(this.yaw,-Math.PI/2+t*(Math.PI/2+.75),5,e),this.pitch=f1(this.pitch,-.15,4,e),this.roll=f1(this.roll,0,6,e),this.place(e,2.6,1.3,0)}landing(e){let t=this.rig,n=t.species.body.len,r=t.species.body.plan===`dragon`||t.species.body.plan===`eel`,a=this.landT+=e,o=tc(n/(this.span()*(r?1:.8)),3.2,12),s=.55+n*(r?.3:.24)+o*.06,c=1-(1-tc(a/.95,0,1))**2.4;this.pos.set(K(this.landFrom.x,0,i(0,.5,a)),K(this.landFrom.y,s,c)+Math.sin(a*9)*.05,K(this.landFrom.z,-o,i(0,.6,a))),this.depth=o,!this.landed&&this.pos.y>-.1&&(this.landed=!0,this.splashAt(this.pos.x,this.anchor+this.pos.z,3+Math.min(1,n*.12)),this.flash(`#ffffff`,.75),this.director.shake(.7),this.post.fx.uDrops.value=1),this.yaw=f1(this.yaw,-.35+Math.sin(a*5)*.2,7,e),this.pitch=f1(this.pitch,r?.75:.95,7,e),this.roll=f1(this.roll,Math.sin(a*7)*.25,7,e),this.freeze=this.fury=0;let l=t.uniforms;l.uFreeze.value=0,l.uFrenzy.value=0,l.uDead.value=0,l.uJaw.value=.5+.2*Math.sin(a*12),this.place(e,1.7,1.15,0),this.landed&&this.rng()<e*70&&this.vfx.puff({kind:`drop`,n:3,at:t.group.position,color:`#e6f8ff`,size:[.03,.09],life:[.5,1],speed:[.1,1],gravity:9,drag:.4,spread:n*.35})}leap(e,t){if(!t){this.leaper&&(this.leaper.group.visible=!1),this.leaper=null,this.leapT=-2;return}let n=this.leapT;if(this.leapT+=e,n<0&&this.leapT>=0){let e=l.filter(e=>e.spotId===this.spot.id);this.leaper&&(this.leaper.group.visible=!1),this.leaper=this.fishRig(e[Math.floor(this.rng()*e.length)]),this.leaper.group.visible=!0;let t=this.leaper.uniforms;t.uFreeze.value=t.uFrenzy.value=t.uDead.value=t.uHit.value=0,t.uJaw.value=.4,this.leapAt.set(K(-1.6,1.6,this.rng()),this.rng()<.5?1:-1,-7-this.leaper.species.body.len*1.4),this.splashAt(this.leapAt.x-this.leapAt.y*1.6,this.leapAt.z,1.3)}let r=this.leaper;if(!r||this.leapT<0)return;let i=this.leapT/1.5,a=this.leapAt.y,o=r.species.body.len;r.group.position.set(this.leapAt.x+a*K(-1.7,1.7,i),4*(1.5+o*.16)*i*(1-i)-.1,this.leapAt.z),r.group.rotation.set(Math.sin(i*6.28)*.6,a>0?-.1:-Math.PI+.1,K(1.05,-1.1,i),`YZX`),r.swim(e,{freq:2,amp:1.3}),i>=1&&(this.splashAt(r.group.position.x,r.group.position.z,2.2),r.group.visible=!1,this.leaper=null,this.leapT=-(4+this.rng()*4))}tackle(e,t,n,r,a){let o=r===`surface`,s=this.camera,c=s.position.y>.15,l=this.rod.group,u=tc((s.aspect-.6)/1.2,0,1),d=n.mode,f=Y.uTime.value;l.visible=c&&r!==`title`&&r!==`showcase`,this.wind=f1(this.wind,+(d===`casting`),7,e),this.swingT+=t;let p=this.swingT,m=p<.62?p<.16?K(0,1,p1(p/.16)):p<.3?K(1,-.55,p1((p-.16)/.14)):K(-.55,0,p1((p-.3)/.32)):0,h=a?.42:d===`bite`?.1:0,g=.36+this.wind*(.3+Math.sin(f*5.7)*.05)+m*.95+h,_=s.fov<40?.7:1;l.position.set(K(.34,.95,u)*_,-1+Math.sin(f*1.3)*.012+m*.12,-1),l.rotation.set(g,K(.02,.1,u)-m*.35-this.wind*.12,0,`YXZ`),l.updateMatrixWorld(!0);let v=a?.45+n.tension/100:d===`bite`?.35+.25*Math.sin(f*22):p<.62?-m*1.1:d===`waiting`?.06:.03;this.rod.update(e,a?tc(this.pos.x*.12,-.4,.4):0,-v,+!!n.input.reel),this.rod.tip(this.tip);let y=this.ocean.uniforms.uShadow.value,b=.05,x=n.tension;y.w=f1(y.w,0,4,e);let S=1-n.flyLeft/1.1,C=this.bobber.group,w=o;if(o&&(d===`waiting`||d===`bite`)){if(S<.24)this.launch.copy(this.tip),this.bob.copy(this.tip),this.bob.y-=.35;else if(S<1){let e=(S-.24)/.76;this.bob.lerpVectors(this.launch,this.land,e),this.bob.y=K(this.launch.y-.35,0,e)+Math.sin(e*Math.PI)*3.4,C.rotation.set(e*9,0,e*2),b=.02}else{let e=e0(this.land.x,this.land.z),r=d===`bite`,a=n.nibbling&&!r,o=r?-.42-.34*Math.abs(Math.sin(f*9)):a?-.16*Math.max(0,Math.sin(f*13)):0;this.dip=f1(this.dip,o,r?22:12,t),this.bob.set(this.land.x+(r?Math.sin(f*7)*.16:0),e+this.dip+.05,this.land.z),C.rotation.set(Math.sin(f*1.4)*.12,0,Math.cos(f*1.1)*.13+(r?Math.sin(f*17)*.2:0)),r&&(this.ringIn-=t)<=0&&(this.ringIn=.26,this.ocean.ring(this.bob.x,this.bob.z,.9),this.vfx.puff({kind:`drop`,n:9,at:fy(this.bob.x,.05,this.bob.z),color:`#e6f8ff`,size:[.02,.05],life:[.35,.6],speed:[1,2.6],up:1.3,cone:.9,gravity:9.8,drag:.3}));let s=n.nextFish?i(2.6,0,r?0:n.biteIn):0,c=f*.8,l=K(4,.35,s);y.set(this.land.x+Math.cos(c)*l,this.land.z+Math.sin(c)*l*.6,c+1.75,Math.max(y.w,s*.75)),this.ocean.uniforms.uShadowLen.value=(n.nextFish?.body.len??2)*.62,b=.1,x=r?70:12}}else o&&(this.bob.copy(this.tip),this.bob.y-=.55,this.bob.x+=Math.sin(f*1.7)*.05,C.rotation.set(Math.sin(f*1.9)*.1,0,0),x=40,d===`failed`&&(w=!1));C.visible=w,C.position.copy(this.bob),C.scale.setScalar(d===`waiting`||d===`bite`?K(.5,1.15,i(.24,1,S)):.5);let T=this.line.ribbon.mesh;if(a&&this.rig&&!this.flee){this.rig.mouth(this.mouth);let e=c?this.tip:fy(.25+s.position.x,.1,this.anchor-1.1);this.line.update(e,this.mouth,this.landT===null?Math.max(x,22):60,f,c?.02:.05),T.visible=!0}else w&&o?(this.line.update(this.tip,fy(this.bob.x,this.bob.y+.1,this.bob.z),x,f,b),T.visible=!0):T.visible=!1}storm(e){let t=Y.uSky.value;if(!this.spot.scene.storm){t.z=0;return}if(this.boltIn-=e,this.boltT+=e,this.boltIn<=0){this.boltIn=5+this.rng()*6,this.boltT=0;let e=K(-.7,.7,this.rng());Y.uBoltDir.value.set(Math.sin(e),.22,-Math.cos(e)).normalize(),this.hooks.thunder()}let n=this.boltT;t.z=(Math.exp(-n*9)+(n>.16?Math.exp(-(n-.16)*6)*.8:0))*.6}effects(e,t,n){let r=this.post.fx,a=n===`underwater`&&t.mode===`reeling`,o=this.ocean.uniforms.uIce.value;this.hit=f1(this.hit,0,9,e),r.uFlash.value=f1(r.uFlash.value,0,8,e),r.uDrops.value=n===`showcase`?0:Math.max(0,r.uDrops.value-e*(this.above?.36:1.5)),r.uDanger.value=f1(r.uDanger.value,a?Math.max(i(82,100,t.tension),t.frenzy?.55:t.warnLeft>0?.35:0)*(.75+.25*Math.sin(Y.uTime.value*9)):0,8,e);let s=a&&t.freezeLeft>0&&!this.pending?1:0;r.uFrost.value=f1(r.uFrost.value,s*.72,s?6:3,e),r.uShift.value=f1(r.uShift.value,t.timeScale<1?.3:this.hit*.3,9,e),o.w=f1(o.w,s,s?7:2.4,e),s?(o.x=this.pos.x,o.y=this.anchor+this.pos.z,o.z=f1(o.z,7,2.5,e)):o.w<.02&&(o.z=.5)}},Z=e=>document.getElementById(e),my=e=>`${Math.round(e).toLocaleString(`ko-KR`)}G`;function hy(e,t){e.classList.remove(t),e.getBoundingClientRect(),e.classList.add(t)}var gy=(e,t,n,...r)=>`<linearGradient id="${e}" x1="0" y1="0" x2="${t}" y2="${n}">${r.map(([e,t])=>`<stop offset="${e}" stop-color="${t}"/>`).join(``)}</linearGradient>`,_y={typhoon:`<svg viewBox="0 0 200 200" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-linecap="round"><path stroke-width="9" d="M100 100c0-12 18-14 22-2 6 18-16 32-34 24-26-11-24-48 4-60 40-16 80 16 72 60"/><path stroke-width="6" opacity=".75" d="M100 100c0 14-20 14-24 0-6-22 22-38 44-26 30 16 26 60-8 74-46 18-90-22-78-70"/><path stroke-width="3" opacity=".5" d="M20 120C6 60 60 8 120 22M182 86c12 60-42 108-100 94"/></g></svg>`,frost:`<svg viewBox="0 0 200 200" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="6">${[0,60,120,180,240,300].map(e=>`<g transform="rotate(${e} 100 100)"><path d="M100 100V18"/><path d="M100 40l-17-15M100 40l17-15M100 64l-22-19M100 64l22-19" stroke-width="5"/><path d="M100 84l-10-9M100 84l10-9" stroke-width="4" opacity=".7"/></g>`).join(``)}</g></svg>`,thunder:`<svg viewBox="0 0 200 200" aria-hidden="true"><path fill="currentColor" d="M118 6 44 112h44l-20 82 90-114h-50z"/><path fill="currentColor" opacity=".45" d="M176 20l-26 40h16l-10 34 34-46h-18zM40 22 16 58h14l-8 30 30-40H36z"/></svg>`},vy=(e,t,n={})=>`
  <path d="M49 62h22v24c0 7-22 7-22 0z" fill="${t[2]}"/>
  <ellipse cx="37.500" cy="53" rx="4.200" ry="6.500" fill="${t[1]}"/><ellipse cx="82.500" cy="53" rx="4.200" ry="6.500" fill="${t[2]}"/>
  <path d="${n.jaw??`M38 40c0-16 10-24 22-24s22 8 22 24c0 14-2 24-8 31-4 5-9 8-14 8s-10-3-14-8c-6-7-8-17-8-31z`}" fill="url(#${e}sk)"/>
  <path d="M82 40c0 14-2 24-8 31-4 5-9 8-14 8 7-5 11-13 12-22 1-12 0-24-2-37 7 3 12 10 12 20z" fill="${t[2]}" opacity=".55"/>
  <path d="M60 52c1.500 4 3.500 7 3 9-.4 1.300-2.600 1.500-4.600 1" fill="none" stroke="${t[2]}" stroke-width="1.500" stroke-linecap="round"/>
  ${n.blush?`<ellipse cx="46" cy="61" rx="5" ry="2.600" fill="${n.blush}" opacity=".4"/><ellipse cx="74" cy="61" rx="5" ry="2.600" fill="${n.blush}" opacity=".4"/>`:``}`,yy=(e,t,n,r,i=4.6)=>`<g transform="translate(${e} ${t}) scale(${r} 1)">
  <path d="M-6.500.6C-4.500-3.200 2.500-4.200 6.200-.6 4 3.200-4 3.800-6.500.6z" fill="#fff"/><ellipse cx=".3" cy="-.1" rx="3.100" ry="${i/1.35}" fill="${n}"/><ellipse cx=".3" cy=".3" rx="1.500" ry="1.900" fill="#0b1420"/><circle cx="1.400" cy="-1.300" r=".9" fill="#fff"/>
  <path d="M-7.300.9C-5-4 3-5.200 7.200-1.200 3.200-3.300-3.200-2.700-7.300.9z" fill="#141a26"/></g>`,by={typhoon:e=>({defs:gy(`${e}sk`,.4,1,[0,`#e9b68c`],[1,`#c98d63`])+gy(`${e}jk`,1,1,[0,`#19c9ad`],[.55,`#0b7f86`],[1,`#073f52`])+gy(`${e}hr`,0,1,[0,`#31506a`],[1,`#101c2c`])+gy(`${e}ln`,1,0,[0,`#ffb23e`],[.5,`#ff5e7a`],[1,`#6a5cff`]),body:`<path d="M8 124c1-22 12-32 34-37l18 8 18-8c22 5 33 15 34 37z" fill="url(#${e}jk)"/>
      <path d="M42 87l18 9 18-9 4 5-22 17-22-17z" fill="#e8fff9"/><path d="M41 86l19 23-7 15H34c-2-16 0-28 7-38zM79 86l-19 23 7 15h19c2-16 0-28-7-38z" fill="#0a5f6c"/>
      <path d="M10 118c3-14 10-22 22-26l3 5c-10 4-16 11-18 21zM110 118c-3-14-10-22-22-26l-3 5c10 4 16 11 18 21z" fill="#baffea" opacity=".85"/><path d="M59 109h2v15h-2z" fill="#baffea"/>
      ${vy(e,[`#e9b68c`,`#d49c72`,`#a96c49`],{jaw:`M38 40c0-16 10-24 22-24s22 8 22 24c0 12-1 22-6 29-4 6-10 10-16 10s-12-4-16-10c-5-7-6-17-6-29z`})}
      <path d="M41 58c3 13 9 21 19 21s16-8 19-21c0 5-1 9-3 12-4 6-10 10-16 10s-12-4-16-10c-2-3-3-7-3-12z" fill="#22354a" opacity=".6"/><path d="M52 66.500c5-2.400 11-2.400 16 0-2 1.200-14 1.200-16 0z" fill="#22354a" opacity=".72"/>
      <path d="M53 70c4 2.200 10.500 2 14-1.400-2 4.600-11 5.800-14 1.400z" fill="#fff"/>
      ${yy(50,51,`#1c8f86`,1,4)}${yy(70,51,`#1c8f86`,-1,4)}
      <path d="M42 45.500c4-3.200 10-3.300 15-.6l-.8 2.600c-4.500-1.600-9-1.600-13.600 0zM78 45.500c-4-3.200-10-3.300-15-.6l.8 2.600c4.500-1.600 9-1.600 13.600 0z" fill="#16263a"/>
      <path d="M35 46c-5-20 7-36 26-36 9-6 22-1 27 7 7 1 9 8 6 13 2 5-1 11-6 17l-4 1c1-8-1-14-5-18-10 2-26 2-33-1-5 4-8 10-8 18z" fill="url(#${e}hr)"/>
      <path d="M42 24c12-10 32-12 46-3-10-2-20-1-28 3 9-1 17 1 23 5-12-3-28-3-41-5z" fill="#5f8aa8" opacity=".55"/>
      <path d="M36 33c8-6 40-7 48 0 1 4 0 8-3 10-6 2-13 1-16-3h-10c-3 4-10 5-16 3-3-2-4-6-3-10z" fill="#0c1826"/><path d="M40 34.500c5-2.500 13-3 17-1.500-.5 5-4 8-9 8-5 .5-8-2-8-6.500zM80 34.500c-5-2.500-13-3-17-1.500.5 5 4 8 9 8 5 .5 8-2 8-6.500z" fill="url(#${e}ln)"/><path d="M43 35.500c3-1.500 6-2 9-1.500l-6 5c-2-.5-3-2-3-3.500zM66 34c3-.6 6-.4 9 .4l-6 4.600c-1.800-1-2.800-2.800-3-5z" fill="#fff" opacity=".5"/>`}),frost:e=>({defs:gy(`${e}sk`,.4,1,[0,`#ffe6da`],[1,`#f0c3b4`])+gy(`${e}jk`,1,1,[0,`#f3fbff`],[.6,`#a9cdee`],[1,`#5c84c0`])+gy(`${e}hr`,.3,1,[0,`#eefaff`],[.5,`#a9d8f7`],[1,`#5b8fd0`])+gy(`${e}hd`,0,1,[0,`#4a78c4`],[1,`#1b2f6e`])+gy(`${e}ln`,1,1,[0,`#d8fbff`],[.5,`#5cc8ff`],[1,`#3a5fe0`]),body:`<path d="M24 62C20 28 38 6 60 6s40 22 36 56c-1 14-6 26-14 32H38C30 88 25 76 24 62z" fill="url(#${e}hd)"/>
      <path d="M28 60C26 32 40 13 60 13s34 19 32 47c-1 12-4 22-10 28H38c-6-6-9-16-10-28z" fill="#0f1e4c"/>
      <path d="M22 58c-4 10 0 24 8 32 6 6 14 5 20 3-10-6-18-18-20-34zM98 58c4 10 0 24-8 32-6 6-14 5-20 3 10-6 18-18 20-34z" fill="#fff"/><path d="M24 66c1 9 5 17 12 22M96 66c-1 9-5 17-12 22" stroke="#c4e2f8" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M32 40c-3 14-3 28 2 40 5 2 10 0 12-4L43 44zM88 40c3 14 3 28-2 40-5 2-10 0-12-4l3-32z" fill="#5b8fd0"/>
      <path d="M6 124c2-20 14-30 32-34l22 10 22-10c18 4 30 14 32 34z" fill="url(#${e}jk)"/><path d="M38 90l22 11 22-11 3 6-25 20-25-20z" fill="#24408c"/><path d="M58.500 112h3v12h-3z" fill="#24408c"/><path d="M18 124c1-10 5-18 12-22M102 124c-1-10-5-18-12-22" stroke="#4fd0ff" stroke-width="3.400" fill="none" stroke-linecap="round"/>
      ${vy(e,[`#ffe6da`,`#f6cfc0`,`#d69c92`],{jaw:`M39 42c0-16 9-25 21-25s21 9 21 25c0 13-3 22-9 29-4 5-8 7.500-12 7.500S52 76 48 71c-6-7-9-16-9-29z`,blush:`#ff8fa0`})}
      <path d="M55 69.500c3 1.700 7 1.700 10 0-1.500 3-8.500 3-10 0z" fill="#d85f74"/>
      ${yy(50,53,`#3fa4f0`,1,5.4)}${yy(70,53,`#3fa4f0`,-1,5.4)}<path d="M43.500 46.500c4-2 8-2 12-.6M76.500 46.500c-4-2-8-2-12-.6" stroke="#7fb0de" stroke-width="1.700" fill="none" stroke-linecap="round"/>
      <path d="M35 58c-4-24 5-44 25-44s29 20 25 44c-3-8-5-15-6-23-4 5-8 8-13 10 2-4 3-7 3-11-7 8-16 12-26 13-3 3-6 7-8 11z" fill="url(#${e}hr)"/><path d="M44 27c6-7 16-9 25-6-9 0-16 3-21 9-4 4-7 8-10 14 0-7 2-12 6-17z" fill="#fff" opacity=".75"/>
      <path d="M36 27c10-8 38-8 48 0l-1 8c-14-6-32-6-46 0z" fill="#1b2f6e"/><path d="M40 24c12-7 28-7 40 0 1 6-1 11-6 13-5 1-9-1-11-4h-6c-2 3-6 5-11 4-5-2-7-7-6-13z" fill="url(#${e}ln)" opacity=".94"/><path d="M43 26c7-4 15-5 23-4l-14 11c-5 2-9-1-9-7z" fill="#fff" opacity=".6"/>`}),thunder:e=>({defs:gy(`${e}sk`,.4,1,[0,`#f7c9a0`],[1,`#d99a70`])+gy(`${e}jk`,1,1,[0,`#7a3fc4`],[.55,`#44218c`],[1,`#1f0f4e`])+gy(`${e}hr`,.2,1,[0,`#fff3a8`],[.45,`#ffcf3a`],[1,`#d9811a`]),body:`<path d="M8 124c1-22 13-32 34-36l18 8 18-8c21 4 33 14 34 36z" fill="url(#${e}jk)"/>
      <path d="M42 88l6-6h24l6 6-18 15z" fill="#2a1460"/><path d="M42 88l18 15-3 6-19-17zM78 88l-18 15 3 6 19-17z" fill="#ffcf3a"/>
      <path d="M28 98l16 8-9 3 14 15H28l3-9-9-4zM92 98l-16 8 9 3-14 15h21l-3-9 9-4z" fill="#ffcf3a" opacity=".92"/>
      ${vy(e,[`#f7c9a0`,`#e6ad83`,`#b87850`])}
      <path d="M53 68.500c5 2.600 11 2 15.500-1.900-1.500 6-12.500 7.900-15.500 1.900z" fill="#8c2f3c"/><path d="M54.500 69c4 1.700 9 1.300 12.600-1.100l-.6 1.700c-3.400 1.800-8.400 2-11.200.7z" fill="#fff"/>
      ${yy(50,52,`#f0a020`,1,4.8)}${yy(70,52,`#f0a020`,-1,4.8)}
      <path d="M42.500 47c4-3.600 9-4 14-1.600l-.6 2.300c-4.600-1.300-8.600-1-12.800 1zM77.500 44.500c-4-2.600-9-2.600-13.500.6l.9 2.300c4.200-2 8.200-2.200 12.200-.7z" fill="#a85f14"/>
      <path d="M36 47c-4-10-2-20 4-26l-3-7 9 2 2-9 9 6 6-9 6 8 9-5-1 9 10 1-5 7c5 6 6 14 2 23l-3-3c0-6-2-11-5-14l-5 5-3-7-8 7-3-7-8 8-3-3c-4 4-6 8-6 14z" fill="url(#${e}hr)"/><path d="M46 20l6-6 1 6 8-7 1 6 9-4-3 6c-8-1-16 0-24 5z" fill="#fff" opacity=".6"/>
      <path d="M80 44c6 0 9 4 9 10s-3 10-9 10c-2-6-2-14 0-20z" fill="#1a1038"/><path d="M82.500 48c3 .4 4.500 2.800 4.500 6s-1.500 5.600-4.500 6c-1-4-1-8 0-12z" fill="#ffcf3a"/><path d="M83 63c-2 8-8 12-17 12" stroke="#1a1038" stroke-width="2.200" fill="none" stroke-linecap="round"/><rect x="61" y="72.500" width="7" height="4.400" rx="2.200" fill="#1a1038"/><path d="M84 45C84 22 72 10 60 9" stroke="#1a1038" stroke-width="2.600" fill="none" opacity=".0"/>`})};function xy(e,t,{bg:n=!0,color:r=`#fff`,deep:i=`#000`}={}){let a=`${t}-`,o=by[e](a);return`<svg viewBox="0 0 120 124" preserveAspectRatio="xMidYMin slice" aria-hidden="true"><defs>${o.defs}<radialGradient id="${a}bg" cx=".5" cy=".3" r=".85"><stop offset="0" stop-color="${r}" stop-opacity=".62"/><stop offset=".45" stop-color="${r}" stop-opacity=".16"/><stop offset="1" stop-color="${i}" stop-opacity="0"/></radialGradient></defs>
    ${n?`<rect width="120" height="124" fill="${i}"/><rect width="120" height="124" fill="url(#${a}bg)"/><g color="${r}" opacity=".3"><svg x="-14" y="-20" width="148" height="148" viewBox="0 0 200 200">${_y[e].replace(/^<svg[^>]*>|<\/svg>$/g,``)}</svg></g>`:``}${o.body}</svg>`}var Sy={snap:[`줄이 끊어졌어요!`,`바늘이 붉은 구간에 닿기 전에 릴에서 손을 떼세요.`],escape:[`바늘이 빠졌어요`,`줄이 느슨하면 도망가요. 조금씩 감아 주세요.`],early:[`너무 빨랐어요`,`찌가 쏙 잠기고 느낌표가 뜰 때 챔질하세요.`],late:[`미끼만 먹고 갔어요`,`찌가 잠기면 1초 안에 챔질하세요.`]},Cy={sweep:140,d:`M9.840 97.540A130 130 0 0 1 254.160 97.540`},wy=e=>(e-.5)*Cy.sweep,Ty=(e,t,n)=>Z(e).setAttribute(`stroke-dasharray`,`0 ${t} ${Math.max(0,n-t)} 200`),Ey=class{seen=new Map;shown={distance:0,tension:0,hp:0,ghost:0};hold=0;fxLeft=0;counterLeft=0;comboLeft=0;toastLeft=0;cutinLeft=0;cards;constructor(){for(let e of document.querySelectorAll(`.ring`))e.setAttribute(`d`,Cy.d);Ty(`zone-good`,50-k.goodHalf*100,50+k.goodHalf*100),Ty(`zone-slack`,0,k.slackBelow),Ty(`zone-over`,85,100),this.cards=g.map((e,t)=>{let n=document.createElement(`button`);return n.type=`button`,n.className=`card glass`,n.dataset.testid=`skill-card-${t}`,n.style.cssText=`--c:${e.color};--d:${e.deep}`,n.setAttribute(`aria-label`,`${e.name}, ${e.skill}. ${e.effect}. 마나 ${e.mana}`),n.innerHTML=`<span class="card-art">${xy(e.id,`card${t}`,{color:e.color,deep:e.deep})}</span><span class="card-sweep"></span>
        <span class="card-role">${e.role}</span><span class="card-cost">${e.mana}</span>
        <span class="card-cd" data-testid="skill-cd-${t}" hidden></span><span class="card-ready" data-testid="skill-ready-${t}" hidden></span>
        <span class="card-name"><b><kbd>${t+1}</kbd>${e.short}</b><small>${e.skill}</small></span>`,{el:n,cd:n.querySelector(`.card-cd`),ready:n.querySelector(`.card-ready`)}}),Z(`cards`).append(...this.cards.map(e=>e.el))}put(e,t,n){this.seen.get(e)!==t&&(this.seen.set(e,t),n(t))}text(e,t){this.put(e,t,t=>{Z(e).textContent=t})}show(e,t){this.put(`${e}?`,t,t=>{Z(e).toggleAttribute(`hidden`,!t)})}update(e,t){let{mode:n}=e,r=n===`reeling`,i=e.fish;this.hold=Math.max(0,this.hold-t);let a=this.shown;if(this.hold===0){let n=Math.min(1,t*16);a.distance+=(e.distance-a.distance)*n,a.tension+=(e.tension-a.tension)*n,a.hp+=((i?.hp??0)-a.hp)*n,i&&Math.abs(i.hp-a.hp)<.05&&(a.hp=i.hp)}a.ghost=a.ghost<a.hp?a.hp:a.ghost+(a.hp-a.ghost)*Math.min(1,t*2.6),this.text(`distance`,`${a.distance.toFixed(1)}m`),this.text(`fish-name`,i?i.def.name:n===`bite`?`입질이 왔어요!`:n===`waiting`?`입질을 기다리는 중`:`잔잔한 물밑`),this.put(`grade`,i?.def.grade??``,e=>{let t=Z(`fish-grade`);t.hidden=!e,t.dataset.grade=e,t.textContent=e?s[e].label:``});let o=i?a.hp/i.maxHp*100:0;this.put(`hp`,Math.round(o*10)/10,e=>{Z(`hp-fill`).style.width=`${e}%`,Z(`fish-hp`).setAttribute(`aria-valuenow`,String(Math.round(e))),Z(`fish-hp`).dataset.low=String(e<=30)}),this.put(`ghost`,i?Math.round(a.ghost/i.maxHp*1e3)/10:0,e=>{Z(`hp-ghost`).style.width=`${e}%`}),this.text(`hp-text`,i?i.hp<=0&&a.hp<1?`탈진! 쭉 감으세요`:`HP ${Math.ceil(a.hp)} / ${i.maxHp}`:``),this.gauge(e,r),this.put(`mana`,Math.floor(e.mana),e=>{Z(`mana-fill`).style.width=`${e}%`,Z(`mana-num`).textContent=String(e)}),this.skills(e,r);let c=n===`idle`||n===`casting`;this.show(`btn-cast`,c||n===`failed`||n===`result`),this.text(`btn-cast`,n===`casting`?`지금!`:n===`result`?`끌어올리는 중`:`캐스팅`),this.put(`landing`,n===`result`,e=>{Z(`btn-cast`).disabled=e}),this.put(`casting`,n===`casting`,e=>Z(`btn-cast`).classList.toggle(`hot`,e)),this.show(`btn-hook`,n===`waiting`||n===`bite`),this.put(`hot`,n===`bite`,e=>Z(`btn-hook`).classList.toggle(`hot`,e));for(let e of[`btn-left`,`btn-reel`,`btn-right`])this.show(e,r);this.put(`reelOn`,r&&e.input.reel,e=>Z(`btn-reel`).classList.toggle(`on`,e));let l=r&&e.counterLeft>0?i.dir:0,u=r?-i.dir:0;this.put(`counter`,l,t=>{let n=Z(`counter`);n.hidden=!t,t&&(n.dataset.side=t>0?`left`:`right`,n.querySelector(`b`).textContent=`${t>0?`왼쪽`:`오른쪽`}으로 당겨!`,n.querySelector(`small`).textContent=`물고기가 ${t>0?`오른쪽 ▶`:`◀ 왼쪽`} 돌진`,n.style.setProperty(`--t`,`${e.counterLeft}s`),hy(n,`go`))}),this.put(`pullL`,`${u<0}${l>0}${r&&e.input.pull<0}`,()=>{let t=Z(`btn-left`).classList;t.toggle(`want`,u<0),t.toggle(`hot`,l>0),t.toggle(`on`,r&&e.input.pull<0)}),this.put(`pullR`,`${u>0}${l<0}${r&&e.input.pull>0}`,()=>{let t=Z(`btn-right`).classList;t.toggle(`want`,u>0),t.toggle(`hot`,l<0),t.toggle(`on`,r&&e.input.pull>0)}),this.show(`bite`,n===`bite`),this.put(`edge`,r?e.frenzy?`on`:e.warnLeft>0?`warn`:``:``,e=>{Z(`edge`).dataset.on=e}),this.put(`fail`,n===`failed`?e.failReason:null,e=>{let t=Z(`banner`);t.hidden=!e,e&&([t.firstElementChild.textContent,t.lastElementChild.textContent]=Sy[e])}),this.text(`hint`,this.hintFor(e)),this.stepOverlays(t)}gauge(e,t){let n=e.mode===`idle`||e.mode===`casting`,r=this.shown.tension;if(this.show(`cast-gauge`,n),this.show(`tension-arc`,!n),n){let t=e.gear.perfectHalf*100;this.put(`perfect`,t,e=>Ty(`zone-perfect`,50-e,50+e)),Z(`cast-needle`).style.transform=`rotate(${wy(e.gaugePos)}deg)`;return}let{safeLow:i,safeHigh:a}=e.gear,[o,s]=e.sweet;this.put(`safe`,`${i}/${a}`,()=>Ty(`zone-safe`,i,a)),this.put(`sweet`,`${o}/${s}`,()=>Ty(`zone-sweet`,o,s)),this.put(`tension`,Math.round(r*10)/10,e=>{Z(`tension-needle`).style.transform=`rotate(${wy(e/100)}deg)`,Ty(`tension-value`,0,e),Z(`tension-fill`).style.width=`${e}%`,Z(`tension-num`).textContent=String(Math.round(e)),Z(`tension-arc`).setAttribute(`aria-valuenow`,String(Math.round(e)))});let c=t?r>85||e.frenzy?`danger`:r>a?`high`:r<i?`low`:e.inSweet?`sweet`:`ok`:`off`;this.put(`zone`,c,e=>{Z(`dial`).dataset.zone=e})}skills(e,t){let n=e.frenzy||e.warnLeft>0;g.forEach((r,i)=>{let a=this.cards[i],o=e.cds[i],s=o===0&&e.mana>=r.mana;this.put(`cd${i}`,o>0?o.toFixed(1):``,e=>{a.cd.hidden=!e,a.cd.textContent=e}),this.put(`sweep${i}`,Math.round(o/r.cd*1e3)/10,e=>a.el.style.setProperty(`--p`,`${e}%`)),this.put(`ready${i}`,s,e=>{a.ready.hidden=!e});let c=!t||!s?``:r.id===`typhoon`&&e.held?`콤보!`:r.id===`frost`&&n?`카운터!`:``;this.put(`state${i}`,o>0?`cooling`:s?c?`combo`:t?`ready`:`wait`:`nomana`,e=>{a.el.dataset.state=e}),this.put(`label${i}`,c||(t?`터치!`:`준비`),e=>{a.ready.textContent=e})})}stepOverlays(e){this.cutinLeft>0&&(this.cutinLeft-=e)<=0&&this.closeCutin(),this.toastLeft>0&&(this.toastLeft-=e)<=0&&(Z(`toast`).hidden=!0),this.fxLeft>0&&(this.fxLeft-=e)<=0&&(Z(`skill-fx`).hidden=!0),this.counterLeft>0&&(this.counterLeft-=e)<=0&&(Z(`counter-banner`).hidden=!0),this.comboLeft>0&&(this.comboLeft-=e)<=0&&(Z(`combo-banner`).hidden=!0)}hintFor(e){switch(e.mode){case`idle`:return`캐스팅을 누르고, 바늘이 금빛 구간에 오면 한 번 더!`;case`casting`:return`금빛 구간에서 멈추면 가장 멀리 날아가요`;case`waiting`:return`찌가 쏙 잠길 때까지 기다리세요`;case`bite`:return`지금 챔질!`;case`reeling`:return e.jumpT===null?e.exhausted?`물고기가 지쳤어요. 쭉 감으세요!`:e.held&&e.cds[0]===0&&e.mana>=g[0].mana?`묶였을 때 태풍을 쓰면 거리 38% 회수`:e.frenzy||e.warnLeft>0?e.cds[1]===0&&e.mana>=g[1].mana?`폭주에 빙결을 쓰면 카운터!`:`폭주 중엔 줄이 두 배로 팽팽해져요`:e.counterLeft>0?``:e.fish.dir&&!e.resisting?`${e.fish.dir<0?`오른쪽`:`왼쪽`}으로 당겨서 버티세요`:`밝은 금빛 구간에서 감으면 피해가 커져요`:`뛰어올랐다! 텐션을 지켜요`;default:return``}}pop(e,t=``){let n=Z(`pop`);n.textContent=e,n.dataset.tone=t,hy(n,`go`)}counter(e,t){if(!e){this.pop(t===`wrong`?`반대쪽이에요!`:`놓쳤어요!`,`danger`);return}let n=Z(`counter-banner`);n.hidden=!1,n.lastElementChild.textContent=`HP −8% · 마나 +12 · 0.8초 기절`,hy(n,`go`),this.counterLeft=1.5}combo(e,t){let n=Z(`combo-banner`);n.hidden=!1,n.firstElementChild.textContent=e,n.lastElementChild.textContent=t,hy(n,`go`),this.comboLeft=k.comboShow}cutin(e){let t=g[e],n=Z(`cutin`),r=`--c:${t.color};--d:${t.deep}`;n.hidden=!1,n.style.cssText=r,n.dataset.id=t.id,Z(`cutin-face`).innerHTML=xy(t.id,`cut`,{bg:!1}),Z(`cutin-motif`).innerHTML=_y[t.id],Z(`cutin-who`).textContent=t.name,Z(`cutin-name`).innerHTML=t.skill.split(` `).map(e=>`<span>${e}</span>`).join(` `),hy(n,`go`),this.cutinLeft=k.cutin,this.hold=k.cutin;let i=Z(`skill-fx`);i.hidden=!1,i.style.cssText=r,hy(i,`go`),this.fxLeft=.42+t.fx.duration}closeCutin(){this.cutinLeft=0,Z(`cutin`).hidden=!0}deny(e){hy(this.cards[e].el,`shake`)}toast(e){let t=Z(`toast`);t.hidden=!1,t.textContent=e,hy(t,`go`),this.toastLeft=1.9}snapTo(e){let t=e.fish?.hp??0;this.shown={distance:e.distance,tension:e.tension,hp:t,ghost:t},this.hold=0}clear(){this.closeCutin(),this.fxLeft=this.counterLeft=this.comboLeft=0;for(let e of[`skill-fx`,`counter-banner`,`combo-banner`,`counter`])Z(e).hidden=!0;this.seen.delete(`counter`),Z(`edge`).dataset.on=``,this.seen.delete(`edge`),Z(`pop`).classList.remove(`go`)}},e2=`2.0.0`,t2={rod:`<path d="M6 43C13 25 25 11 43 5"/><path d="M6 43l6-12" stroke-width="5"/><path d="M43 5c2 9 0 18-3 25"/><path d="M40 30c-3 0-3 5 0 5s4-2 4-4"/>`,line:`<ellipse cx="24" cy="9" rx="15" ry="4"/><ellipse cx="24" cy="39" rx="15" ry="4"/><path d="M14 13v22M34 13v22M14 18c6 3 14 3 20 0M14 24c6 3 14 3 20 0M14 30c6 3 14 3 20 0"/>`,reel:`<circle cx="21" cy="25" r="15"/><circle cx="21" cy="25" r="4"/><path d="M21 10v11M34 32l-9.500-5.500M8 32l9.500-5.500M36 25h6v-9"/><circle cx="42" cy="13" r="3"/>`},n2=.85,r2=2e4,i2=1100,a2=class{muted;ctx=null;master;water;bus={};noiseBuf;reel;sea;out=`world`;warnIn=0;above=!0;constructor(e=!1){this.muted=e}unlock(){window.AudioContext&&(this.ctx||this.build(new AudioContext),this.ctx.state===`suspended`&&!document.hidden&&this.ctx.resume())}build(e){this.ctx=e;let t=e.createDynamicsCompressor();t.threshold.value=-16,this.master=e.createGain(),this.master.gain.value=this.muted?0:n2,this.master.connect(t).connect(e.destination),this.noiseBuf=this.buffer(2,()=>Math.random()*2-1);let n=e.createConvolver();n.buffer=this.buffer(1.6,e=>(Math.random()*2-1)*(1-e/1.6)**3.2,2),this.water=e.createBiquadFilter(),this.water.type=`lowpass`,this.water.frequency.value=this.above?r2:i2,this.water.Q.value=.8;for(let[t,r]of[[`world`,.3],[`ui`,.14]]){let i=this.bus[t]=e.createGain(),a=e.createGain();a.gain.value=r,t===`world`?(i.connect(this.water),this.water.connect(this.master),this.water.connect(a)):(i.connect(this.master),i.connect(a)),a.connect(n)}n.connect(this.master);let r=e.createBufferSource(),i=e.createGain();i.gain.value=0,r.buffer=this.buffer(1,e=>{let t=e*14%1;return(Math.random()*2-1)*Math.exp(-t*26)*.8+Math.sin(e*2600)*Math.exp(-t*18)*.25}),r.loop=!0,r.connect(i).connect(this.bus.world),r.start(),this.reel={src:r,gain:i};let a=e.createBufferSource(),o=e.createBiquadFilter(),s=e.createGain(),c=e.createOscillator(),l=e.createGain();a.buffer=this.noiseBuf,a.loop=!0,o.type=`lowpass`,o.frequency.value=620,s.gain.value=0,c.frequency.value=.13,l.gain.value=.015,a.connect(o).connect(s).connect(this.bus.world),c.connect(l).connect(s.gain),a.start(),c.start(),this.sea={gain:s,filter:o},this.ambience()}buffer(e,t,n=1){let{sampleRate:r}=this.ctx,i=this.ctx.createBuffer(n,e*r,r);for(let e=0;e<n;e++){let n=i.getChannelData(e);for(let e=0;e<n.length;e++)n[e]=t(e/r)}return i}ambience(){let e=this.ctx.currentTime;this.sea.gain.gain.setTargetAtTime(this.above?.03:.06,e,.3),this.sea.filter.frequency.setTargetAtTime(this.above?620:210,e,.2)}setMuted(e){this.muted=e,this.ctx&&this.master.gain.setValueAtTime(e?0:n2,this.ctx.currentTime)}surface(e){this.above=e,this.ctx&&(this.water.frequency.setTargetAtTime(e?r2:i2,this.ctx.currentTime,e?.03:.12),this.ambience())}pause(){this.ctx?.suspend()}resume(){this.ctx&&this.ctx.resume()}env(e,t,n,r=.005){let i=this.ctx.createGain();return i.gain.setValueAtTime(1e-4,t),i.gain.exponentialRampToValueAtTime(e,t+r),i.gain.exponentialRampToValueAtTime(1e-4,t+n),i.connect(this.bus[this.out]),i}tone(e,t,n,{type:r=`sine`,gain:i=.3,at:a=0,attack:o}={}){let s=this.ctx.currentTime+a,c=this.ctx.createOscillator();c.type=r,c.frequency.setValueAtTime(e,s),c.frequency.exponentialRampToValueAtTime(Math.max(20,t),s+n),c.connect(this.env(i,s,n,o)),c.start(s),c.stop(s+n+.02)}noise(e,t,n,{type:r=`bandpass`,q:i=1,gain:a=.3,at:o=0,attack:s}={}){let c=this.ctx.currentTime+o,l=this.ctx.createBufferSource();l.buffer=this.noiseBuf,l.loop=!0;let u=this.ctx.createBiquadFilter();u.type=r,u.Q.value=i,u.frequency.setValueAtTime(e,c),u.frequency.exponentialRampToValueAtTime(Math.max(30,t),c+n),l.connect(u).connect(this.env(a,c,n,s)),l.start(c,Math.random()),l.stop(c+n+.02)}play(e){!this.muted&&this.ctx&&this.ctx.state===`running`&&(this.out=c2.has(e)?`ui`:`world`,s2[e](this))}tick(e,t,n,r){this.ctx&&(this.reel.gain.gain.setTargetAtTime(t&&!this.muted?.32:0,this.ctx.currentTime,.02),this.reel.src.playbackRate.value=.85+n*.007),this.warnIn-=e,r&&this.warnIn<=0&&(this.warnIn=.26,this.play(`warn`))}},o2=(e,t,n,r,i)=>t.forEach((t,a)=>e.tone(t,t,r,{...i,at:(i.at??0)+a*n})),s2={click:e=>{e.tone(620,880,.07,{type:`triangle`,gain:.34}),e.noise(4200,3200,.03,{q:3,gain:.08})},deny:e=>{e.tone(220,180,.09,{type:`square`,gain:.1}),e.tone(180,140,.12,{type:`square`,gain:.1,at:.1})},cast:e=>{e.noise(500,3400,.34,{q:1.4,gain:.5,attack:.09}),e.tone(300,900,.22,{gain:.07}),e.noise(5200,2400,.8,{q:6,gain:.1,at:.2,attack:.1})},perfect:e=>o2(e,[880,1175,1568],.06,.22,{type:`triangle`,gain:.16}),plop:e=>{e.tone(420,130,.16,{gain:.45}),e.noise(1400,500,.24,{gain:.2,at:.02})},nibble:e=>{e.tone(760,700,.06,{gain:.16}),e.tone(820,740,.06,{gain:.16,at:.12})},bite:e=>{e.tone(300,80,.24,{gain:.5}),e.tone(1318,1318,.4,{type:`triangle`,gain:.3}),e.tone(1760,1760,.45,{type:`triangle`,gain:.26,at:.09})},hook:e=>{e.tone(180,760,.12,{type:`sawtooth`,gain:.24}),e.tone(1200,420,.3,{type:`triangle`,gain:.26,at:.08}),e.noise(900,3e3,.18,{gain:.3}),e.noise(700,160,.9,{type:`lowpass`,gain:.5,at:.25,attack:.2})},warn:e=>e.tone(980,940,.11,{type:`square`,gain:.26}),snap:e=>{e.noise(5200,900,.09,{type:`highpass`,gain:.6}),e.tone(1500,90,.26,{type:`sawtooth`,gain:.28})},dash:e=>{e.noise(300,1500,.4,{type:`lowpass`,gain:.6,attack:.05}),e.tone(520,780,.12,{type:`square`,gain:.1}),e.tone(520,780,.12,{type:`square`,gain:.1,at:.15})},counterGood:e=>{e.tone(90,45,.35,{gain:.7}),e.noise(2600,500,.22,{gain:.6}),o2(e,[659,988,1319],.05,.3,{type:`triangle`,gain:.24})},counterBad:e=>{e.tone(330,150,.3,{type:`sawtooth`,gain:.3}),e.noise(400,160,.3,{type:`lowpass`,gain:.4})},frenzyWarn:e=>[0,.2,.4].forEach(t=>{e.tone(440,660,.15,{type:`sawtooth`,gain:.16,at:t}),e.tone(220,330,.15,{type:`square`,gain:.09,at:t})}),frenzy:e=>{e.noise(180,1400,.6,{type:`lowpass`,gain:.7,attack:.04}),e.tone(110,60,.5,{type:`sawtooth`,gain:.24})},exhausted:e=>{o2(e,[784,988,1319],.08,.35,{type:`triangle`,gain:.18}),e.tone(160,60,.5,{gain:.35})},jump:e=>{e.noise(500,3200,.55,{type:`lowpass`,gain:.75,attack:.03}),e.tone(220,760,.42,{gain:.14}),e.noise(6e3,3e3,.7,{type:`highpass`,gain:.12,at:.15,attack:.1})},splash:e=>{e.tone(120,38,.6,{gain:.8}),e.noise(2400,220,1,{type:`lowpass`,gain:.95,attack:.012}),e.noise(6500,2200,1.3,{type:`highpass`,gain:.22,at:.12,attack:.12}),[.35,.5,.62,.8].forEach(t=>e.tone(500+Math.random()*500,220,.08,{gain:.1,at:t}))},cutin:e=>{e.noise(300,7e3,.3,{q:.8,gain:.42,attack:.12}),e.tone(130,520,.28,{type:`sawtooth`,gain:.16}),e.tone(1046,1046,.3,{type:`triangle`,gain:.12,at:.2})},typhoon:e=>{e.noise(140,1100,1.6,{type:`lowpass`,gain:1,attack:.1}),e.noise(400,2200,1.3,{q:3,gain:.45,attack:.3}),e.noise(1800,500,1.4,{q:5,gain:.35,at:.25,attack:.4}),e.tone(80,40,.9,{gain:.7}),o2(e,[523,659,784],.07,.4,{type:`triangle`,gain:.1,at:.1})},frost:e=>{o2(e,[2093,2637,3136,3951,4699],.045,.6,{gain:.13}),e.noise(7e3,2500,.5,{type:`highpass`,gain:.24}),e.tone(160,50,.3,{gain:.4}),o2(e,[5274,4186,6272,3729],.07,.16,{type:`triangle`,gain:.08,at:.34})},shatter:e=>{e.noise(8e3,3e3,.28,{type:`highpass`,gain:.34}),o2(e,[4186,5274,3520,6272,2960],.035,.2,{type:`triangle`,gain:.1})},strike:e=>{e.noise(8e3,500,.16,{gain:.8,q:.6}),e.tone(1700,80,.13,{type:`sawtooth`,gain:.22}),e.tone(70,35,.35,{gain:.5})},thunder:e=>{e.noise(9e3,1800,.07,{type:`highpass`,gain:.5}),e.noise(220,50,1.6,{type:`lowpass`,gain:.95,at:.3})},rumble:e=>{e.noise(170,45,2.6,{type:`lowpass`,gain:.5,at:.7,attack:.5})},combo:e=>o2(e,[784,988,1175,1568],.055,.26,{type:`square`,gain:.09}),leap:e=>{e.noise(600,2600,.6,{type:`lowpass`,gain:.7,attack:.03}),e.tone(260,780,.4,{gain:.14})},fanfare:e=>[523,659,784,1046].forEach((t,n)=>{let r=n===3?.8:.18;e.tone(t,t,r,{type:`triangle`,gain:.26,at:n*.12}),e.tone(t/2,t/2,r,{type:`square`,gain:.07,at:n*.12}),n===3&&e.tone(t*1.5,t*1.5,r,{type:`triangle`,gain:.12,at:n*.12})}),record:e=>{s2.fanfare(e),o2(e,[1318,1568,2093],.1,.5,{type:`triangle`,gain:.17,at:.55})},coin:e=>{e.tone(1318,1318,.07,{type:`square`,gain:.17}),e.tone(1760,1760,.22,{type:`square`,gain:.17,at:.07})},fail:e=>[392,349,294].forEach((t,n)=>e.tone(t,t*.97,.26,{type:`triangle`,gain:.2,at:n*.17}))},c2=new Set([`click`,`deny`,`perfect`,`bite`,`warn`,`frenzyWarn`,`cutin`,`combo`,`counterGood`,`exhausted`,`fanfare`,`record`,`coin`,`fail`]),l2=Z(`app`),u2={getItem:e=>window.localStorage.getItem(e),setItem:(e,t)=>window.localStorage.setItem(e,t)},d2=function(e){try{let t=E(e.getItem(S));if(t)return t;let n=E(e.getItem(`cast-strike.save.v1`),1);return n&&D(e,n),n??w()}catch{return w()}}(u2),f2=()=>{D(u2,d2),i4()},Q=new a2(d2.muted),p2=new Ey,$=new e({save:d2,persist:f2,onEvent:((e,t)=>function(e,t){let n=e=>t;switch(T2=null,m2?.on(e,t,$),e){case`castStart`:Q.play(`click`),p2.snapTo($);break;case`cast`:{let{quality:e}=n(`cast`);p2.snapTo($),Q.play(`cast`),e===`perfect`&&Q.play(`perfect`),p2.pop({perfect:`퍼펙트!`,good:`좋아요!`,miss:`아쉬워요`}[e],e);break}case`nibble`:Q.play(`nibble`);break;case`bite`:Q.play(`bite`),h2(60);break;case`hook`:p2.snapTo($),p2.pop(`챔질 성공!`,`good`),Q.play(`hook`),h2(40);break;case`dash`:Q.play(`dash`),h2(30);break;case`counter`:{let e=n(`counter`);p2.counter(e.good,e.why),Q.play(e.good?`counterGood`:`counterBad`),h2(e.good?[30,20,60]:50);break}case`frenzyWarn`:p2.pop(`폭주 임박!`,`danger`),Q.play(`frenzyWarn`),h2([30,60,30]);break;case`frenzyStart`:p2.pop(`폭주!!`,`danger`),Q.play(`frenzy`),h2([40,40,80]);break;case`exhausted`:p2.pop(`탈진! 끌어올려요`,`perfect`),Q.play(`exhausted`);break;case`jump`:Q.play(`jump`);break;case`jumpLand`:h2(70);break;case`skill`:{let{i:e,id:t,combo:r,label:i}=n(`skill`);p2.cutin(e),Q.play(`cutin`),_2(.42,()=>{Q.play(t),h2(r?[60,30,90]:70),r&&(Q.play(`combo`),p2.combo(i,r===`counter`?`마나 +20 · 텐션 안정`:`거리 −38% · 마나 +10`))});break}case`fail`:{let{reason:e}=n(`fail`);p2.clear(),Q.play(e===`snap`?`snap`:`fail`),e===`snap`&&_2(.35,()=>Q.play(`fail`)),h2(e===`snap`?120:40);break}case`catch`:g2=[],p2.clear(),Q.play(`leap`),h2([50,30,120]),p2.pop(`낚았다!`,`perfect`),_2(.8,()=>Q.play(`coin`)),_2(ly,v4)}}(e,t))}),m2=py.create(Z(`scene`),{thunder:()=>Q.play(`rumble`),strike:()=>Q.play(`strike`),splash:e=>Q.play(e>1.4?`splash`:`plop`),surface:e=>Q.surface(e)}),h2=e=>{!d2.muted&&navigator.userActivation?.hasBeenActive&&navigator.vibrate?.(e)},g2=[],_2=(e,t)=>{g2.push({left:e,fn:t})};function v2(e){for(let t of g2)t.left-=e;let t=g2.filter(e=>e.left<=0);g2=g2.filter(e=>e.left>0);for(let e of t)e.fn()}var y2={result:Z(`modal-result`),reset:Z(`modal-reset`),dexfish:Z(`modal-dex`)},b2=String(performance.timeOrigin),x2={title:``,spots:`어장 선택`,fishing:``,dex:`도감`,shop:`장비 강화`},S2=[`title`],C2=e=>e!==void 0&&e in y2,w2={screen:()=>S2.findLast(e=>!C2(e)),modal:()=>{let e=S2.at(-1);return C2(e)?e:null},go(e){S2=[...S2,e],history.pushState({boot:b2,stack:S2},``),n4()},back(e=1){history.go(-e)},jump(e){let t=e.length>=S2.length&&S2.every((t,n)=>t===e[n]),n=S2.length;for(t||(n=1,history.replaceState({boot:b2,stack:e.slice(0,1)},``));n<e.length;n++)history.pushState({boot:b2,stack:e.slice(0,n+1)},``);S2=e,n4(!0)}};history.replaceState({boot:b2,stack:S2},``),window.addEventListener(`popstate`,e=>{let t=e.state;!t||t.boot!==b2?history.back():p2.cutinLeft>0&&t.stack.length<S2.length?(p2.closeCutin(),history.pushState({boot:b2,stack:S2},``)):t.stack.length>S2.length&&C2(t.stack.at(-1))?history.back():(S2=t.stack,n4())});for(let[e,t]of Object.entries(y2))t.addEventListener(`close`,()=>{S2.at(-1)===e&&!t.open&&w2.back()});var T2=null,E2=null,e4=null,t4=()=>T2??function(e,t,n){return t===`result`||t===`dexfish`?`showcase`:e===`fishing`?n?`underwater`:`surface`:`title`}(w2.screen(),w2.modal(),$.under||m2!==null&&m2.landT!==null&&w2.modal()===null);function n4(e=!1){let t=w2.screen(),n=w2.modal();if(T2=null,e4&&e4!==n&&(y2[e4].close(),e4===`result`&&$.mode===`result`&&($.toIdle(),p2.snapTo($))),e4=n,l2.dataset.modal=n??``,t!==E2||e){E2===`fishing`&&t!==`fishing`&&($.enter($.spot.id),g2=[]),p2.clear(),E2=t,l2.dataset.screen=t;for(let e of[`title`,`spots`,`fishing`,`dex`,`shop`])Z(`screen-${e}`).hidden=e!==t;Z(`btn-back`).hidden=Z(`gold-pill`).hidden=t===`title`,Z(`topbar-title`).textContent=t===`fishing`?$.spot.name:x2[t],r4(),S4()}n&&!y2[n].open&&y2[n].showModal()}function r4(){E2===`title`?function(e){let t=function(e){let t=null;for(let[n,r]of Object.entries(e.dex))(!t||r.maxCm>t.cm)&&(t={name:u(n)?.name??n,cm:r.maxCm});return t}(e);Z(`version`).textContent=`v${e2}`,Z(`title-stats`).innerHTML=`<div><dt>총 어획</dt><dd>${e.stats.caught}마리</dd></div><div><dt>최대 크기</dt><dd>${t?`${t.cm.toFixed(1)}cm`:`기록 없음`}</dd></div><div><dt>골드</dt><dd>${my(e.gold)}</dd></div>`}(d2):E2===`spots`?function(e,t,n){Z(`spot-list`).innerHTML=a.map((t,n)=>{let r=e.unlocked.includes(t.id),i=a[n-1],o=!i||e.unlocked.includes(i.id),s=O(e,t.id),c=e.gold>=t.unlock,l=o?c?`${my(t.unlock)}로 열기`:`${my(t.unlock)} 필요 · ${my(t.unlock-e.gold)} 부족`:`${i.name}부터 열어 주세요`;return`<button type="button" class="spot ${r?``:`locked`}" data-testid="spot-card-${n}" data-spot="${t.id}">
      <span class="spot-info"><span class="spot-tag">${t.level} · 캐스팅 ${t.castBase}m</span><b>${t.name}</b><small>${t.desc}</small><span class="spot-dex">도감 ${s.found}/${s.total}<i style="--p:${s.pct}%"></i></span></span>
      <span class="spot-lock ${o&&c?`can`:``}" data-testid="spot-lock-${n}" ${r?`hidden`:``}><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/></svg>${l}</span></button>`}).join(``);for(let e of document.querySelectorAll(`.spot`)){let r=e.dataset.spot;e.prepend(n(o(r))),e.addEventListener(`click`,()=>t(r))}}(d2,f4,c4):E2===`dex`?function(e,t,n){let r=O(e);Z(`dex-body`).innerHTML=`<div class="dex-total glass"><b>${r.pct}%</b><span>전체 완성률<small>${r.found}/${r.total}종 발견</small></span><i style="--p:${r.pct}%"></i></div>${a.map(t=>{let n=O(e,t.id);return`<section class="dex-group"><h2>${t.name}<span>${n.found}/${n.total} · ${n.pct}%</span></h2><div class="dex-grid">${d(t.id).map(t=>{let n=e.dex[t.id];return`<button type="button" class="dex-item ${n?``:`unknown`}" data-testid="dex-item-${t.id}" data-id="${t.id}" data-grade="${t.grade}"><em class="grade" data-grade="${t.grade}">${s[t.grade].label}</em><b>${n?t.name:`???`}</b><small>${n?`최대 ${n.maxCm.toFixed(1)}cm · ${n.count}마리`:`아직 못 만났어요`}</small></button>`}).join(``)}</div></section>`}).join(``)}`;for(let r of document.querySelectorAll(`.dex-item`)){let i=r.dataset.id;r.prepend(n(u(i),!!e.dex[i])),r.addEventListener(`click`,()=>t(i))}}(d2,m4,l4):E2===`shop`&&function(e,t){Z(`shop-body`).innerHTML=`<p class="page-lead">잡은 물고기로 번 골드로 장비를 다듬어요.</p>${_.map(t=>{let n=e.upgrades[t.id],r=n>=5,i=x(t.id,n)??0,a=!r&&e.gold<i;return`<button type="button" class="upgrade glass" data-testid="upgrade-${t.id}" data-id="${t.id}" ${r||a?`disabled`:``}>
      <svg class="up-icon" viewBox="0 0 48 48" aria-hidden="true">${t2[t.id]}</svg>
      <span class="up-head"><b>${t.name}</b><span class="lv">Lv.${n}</span><span class="pips" aria-hidden="true">${Array.from({length:5},(e,t)=>`<i class="${t<n?`on`:``}"></i>`).join(``)}</span></span>
      <span class="up-desc">${t.desc}</span>
      <span class="up-row"><small>현재</small>${b(t.id,n)}</span><span class="up-row next"><small>다음</small>${r?`더 올릴 단계가 없어요`:b(t.id,n+1)}</span>
      <span class="up-buy ${a?`short`:``}">${r?`최고 단계예요`:a?`${my(i)} · ${my(i-e.gold)} 부족`:`${my(i)}로 강화`}</span></button>`}).join(``)}`;for(let e of document.querySelectorAll(`.upgrade`))e.addEventListener(`click`,()=>t(e.dataset.id))}(d2,p4),i4()}function i4(){Z(`gold`).textContent=Math.round(d2.gold).toLocaleString(`ko-KR`)}var a4=new Map,o4=[];function s4(e,t,n,r){let i=a4.get(e);if(!i){let a=i=document.createElement(`canvas`);i.width=t,i.height=n,i.setAttribute(`aria-hidden`,`true`),a4.set(e,i),o4.push(()=>{r(a),a.classList.add(`ready`)})}return i}var c4=e=>s4(`spot:${e.id}`,720,480,t=>m2?.spotThumb(e,t)),l4=(e,t)=>s4(`fish:${e.id}:${t}`,288,180,n=>m2?.thumb(e,t,n));function u4(e){g2=[],$.enter(e),m2?.setSpot($.spot),p2.snapTo($)}function d4(e){u4(e),w2.jump([`title`,`spots`,`fishing`])}function f4(e){if(d2.unlocked.some(t=>t===e)){Q.play(`click`),u4(e),w2.go(`fishing`);return}let t=function(e,t){let n=o(t);if(!n)return{ok:!1,reason:`unknown`};if(e.unlocked.includes(n.id))return{ok:!1,reason:`already`};let r=a[a.indexOf(n)-1];return r&&!e.unlocked.includes(r.id)?{ok:!1,reason:`order`,prev:r.name}:e.gold<n.unlock?{ok:!1,reason:`gold`,need:n.unlock-e.gold}:(e.gold-=n.unlock,e.unlocked.push(n.id),{ok:!0})}(d2,e);t.ok?(f2(),Q.play(`fanfare`),p2.toast(`${o(e).name}이 열렸어요!`),r4()):(Q.play(`deny`),p2.toast(t.reason===`gold`?`골드가 ${my(t.need)} 모자라요`:t.reason===`order`?`${t.prev}부터 열어 주세요`:`지금은 열 수 없어요`))}function p4(e){if(!function(e,t){let n=e.upgrades[t];if(n===void 0)return{ok:!1,reason:`unknown`};let r=x(t,n);return r===null?{ok:!1,reason:`max`}:e.gold<r?{ok:!1,reason:`gold`,need:r-e.gold}:(e.gold-=r,e.upgrades[t]=n+1,{ok:!0,level:n+1,cost:r})}(d2,e).ok)return;f2(),Q.play(`coin`),r4();let t=document.querySelector(`.upgrade[data-id="${e}"]`);t?.classList.add(`bought`),t?.focus({preventScroll:!0})}function m4(e){let t=u(e),n=!!d2.dex[e];Q.play(`click`),function(e,t,n){let r=e.dex[t.id],i=o(t.spotId);Z(`dex-detail`).innerHTML=`<em class="grade" data-grade="${t.grade}">${s[t.grade].label}</em><h2 id="detail-name">${r?t.name:`???`}</h2><p class="desc">${r?t.desc:`${i.name}에서 만날 수 있어요.`}</p>
    <dl class="facts"><div><dt>사는 곳</dt><dd>${i.name}</dd></div><div><dt>HP</dt><dd>${r?t.hp:`???`}</dd></div><div><dt>크기</dt><dd>${r?`${t.minCm}~${t.maxCm}cm`:`알 수 없음`}</dd></div><div><dt>최대 기록</dt><dd>${r?`${r.maxCm.toFixed(1)}cm · ${r.count}마리`:`없음`}</dd></div></dl>
    <div class="row"><button type="button" class="btn primary" id="btn-detail-close">닫기</button></div>`,Z(`btn-detail-close`).addEventListener(`click`,n)}(d2,t,()=>w2.back()),Z(`modal-dex`).dataset.known=String(n),m2?.showcase.show(t,n),w2.go(`dexfish`)}function h4(){Object.assign(d2,w()),Q.setMuted(d2.muted),_4(),f2(),u4(a[0].id),w2.jump([`title`])}function g4(){d2.muted=!d2.muted,Q.setMuted(d2.muted),f2(),_4(),Q.play(`click`)}function _4(){Z(`mute-label`).textContent=d2.muted?`소리 켜기`:`소리 끄기`,Z(`btn-mute`).classList.toggle(`muted`,d2.muted)}function v4(){let e=$.result;e&&w2.screen()===`fishing`&&!w2.modal()&&(g2=[],p2.clear(),function(e){Z(`result-card`).dataset.grade=Z(`result-grade`).dataset.grade=e.fish.grade,Z(`result-grade`).textContent=s[e.fish.grade].label,Z(`result-name`).textContent=e.fish.name,Z(`result-size`).textContent=`${e.size.toFixed(1)}cm`,Z(`result-desc`).textContent=e.fish.desc,Z(`result-gold`).textContent=`+${my(e.gold)}`,Z(`result-bonus`).textContent=[e.perfect&&`퍼펙트 캐스팅 +10%`,e.exhausted&&`탈진 어획 +10%`].filter(Boolean).join(` · `);let t=Z(`result-stamp`);t.textContent=e.isNew?`NEW`:e.isRecord?`NEW RECORD`:``,t.hidden=!t.textContent}(e),m2?.showcase.show(e.fish),w2.go(`result`),Q.play(e.isNew||e.isRecord?`record`:`fanfare`))}function y4(e){let t=$.useSkill(e);t.ok||(p2.deny(e),Q.play(`deny`),p2.toast(t.reason===`cooldown`?`아직 준비 중 · ${t.left.toFixed(1)}초`:t.reason===`mana`?`마나 부족 · ${Math.ceil(t.need)} 더 필요해요`:`물고기를 건 다음에 쓸 수 있어요`))}var b4={reelPtr:null,reelX:0,drag:0,left:!1,right:!1,keyReel:!1,keyL:!1,keyR:!1},x4=22;function S4(){Object.assign(b4,{reelPtr:null,drag:0,left:!1,right:!1,keyReel:!1,keyL:!1,keyR:!1}),C4()}function C4(){$.input.reel=b4.reelPtr!==null||b4.keyReel,$.pull(b4.drag||Number(b4.right||b4.keyR)-Number(b4.left||b4.keyL))}function w4(e,t){e.addEventListener(`pointerdown`,e=>{e.button===0&&t(e)}),e.addEventListener(`click`,e=>{e.detail===0&&t(null)})}var T4=e=>{try{e.currentTarget.setPointerCapture(e.pointerId)}catch{}},E4=()=>{$.startCast()||$.stopCast()},e3=e=>{b4.reelPtr=e.pointerId,b4.reelX=e.clientX,b4.drag=0,C4()};w4(Z(`btn-cast`),E4),w4(Z(`btn-hook`),e=>{$.hook()&&e&&e3(e)}),Z(`btn-reel`).addEventListener(`pointerdown`,e=>{e.button===0&&(T4(e),e3(e))}),window.addEventListener(`pointermove`,e=>{if(e.pointerId!==b4.reelPtr)return;let t=e.clientX-b4.reelX;b4.drag=Math.abs(t)<x4?0:Math.sign(t),Math.abs(t)>44&&(b4.reelX=e.clientX-Math.sign(t)*x4*2),C4()});var t3=e=>{e.pointerId===b4.reelPtr&&(b4.reelPtr=null,b4.drag=0,C4())};window.addEventListener(`pointerup`,t3),window.addEventListener(`pointercancel`,t3);for(let e of[`left`,`right`]){let t=Z(`btn-${e}`);t.addEventListener(`pointerdown`,t=>{t.button===0&&(T4(t),b4[e]=!0,C4())});for(let n of[`pointerup`,`pointercancel`,`lostpointercapture`])t.addEventListener(n,()=>{b4[e]=!1,C4()})}p2.cards.forEach((e,t)=>w4(e.el,()=>y4(t)));for(let e of[`tank-result`,`tank-dex`]){let t=Z(e),n=null;t.addEventListener(`pointerdown`,e=>{T4(e),n=e.clientX}),t.addEventListener(`pointermove`,e=>{n!==null&&(m2?.showcase.drag(e.clientX-n),n=e.clientX)});for(let e of[`pointerup`,`pointercancel`,`lostpointercapture`])t.addEventListener(e,()=>{n=null,m2?.showcase.release()})}window.addEventListener(`keydown`,e=>{if(e.key===`Escape`){if(w2.modal())return;p2.cutinLeft>0?p2.closeCutin():w2.screen()!==`title`&&w2.back()}else if(!(e.ctrlKey||e.metaKey||e.altKey)){if(e.code===`KeyM`&&!e.repeat)g4();else if(w2.modal()&&(e.code===`ArrowLeft`||e.code===`ArrowRight`))m2?.showcase.drag(e.code===`ArrowLeft`?-14:14),m2?.showcase.release();else if(!(w2.screen()!==`fishing`||w2.modal())){if(e.code===`Space`){let t=e.target;if(t.closest(`button`)?.matches(`:focus-visible`)&&!Z(`controls`).contains(t)||(e.preventDefault(),e.repeat))return;$.mode===`reeling`?b4.keyReel=!0:$.mode===`waiting`||$.mode===`bite`?b4.keyReel=$.hook():E4()}else e.code===`ArrowLeft`?(e.preventDefault(),b4.keyL=!0):e.code===`ArrowRight`?(e.preventDefault(),b4.keyR=!0):/^(Digit|Numpad)[1-3]$/.test(e.code)&&!e.repeat&&y4(Number(e.code.at(-1))-1);C4()}}}),window.addEventListener(`keyup`,e=>{e.code===`Space`?(b4.keyReel=!1,Z(`controls`).contains(e.target)&&e.preventDefault()):e.code===`ArrowLeft`?b4.keyL=!1:e.code===`ArrowRight`&&(b4.keyR=!1),C4()}),Z(`screen-fishing`).addEventListener(`contextmenu`,e=>e.preventDefault()),window.addEventListener(`blur`,S4);for(let e of[`pointerdown`,`pointerup`,`keydown`])window.addEventListener(e,()=>Q.unlock(),{passive:!0});var n3=(e,t)=>Z(e).addEventListener(`click`,()=>{Q.play(`click`),t()});n3(`btn-start`,()=>w2.go(`spots`)),n3(`btn-dex`,()=>w2.go(`dex`)),n3(`btn-shop`,()=>w2.go(`shop`)),n3(`btn-reset`,()=>w2.go(`reset`)),n3(`btn-back`,()=>{p2.cutinLeft>0?p2.closeCutin():w2.back()}),n3(`btn-result-again`,()=>w2.back()),n3(`btn-result-spots`,()=>w2.back(2)),n3(`btn-reset-no`,()=>w2.back()),n3(`btn-reset-yes`,()=>{h4(),p2.toast(`처음 상태로 돌아왔어요`)}),Z(`btn-mute`).addEventListener(`click`,g4);var r3=performance.now(),i3=!1;function a3(e){requestAnimationFrame(a3);let t=Math.max(0,(e-r3)/1e3);r3=e;let n=Math.min(.1,t);if(v2(Math.min(.25,t)),E2===`fishing`){C4(),w2.modal()===null&&($.update(n/2),$.update(n/2)),p2.update($,n);let e=$.mode===`reeling`;i3&&$.freezeLeft<=0&&e&&Q.play(`shatter`),i3=$.freezeLeft>0,Q.tick(n,e&&$.input.reel,$.tension,e&&!$.held&&$.tension>$.gear.safeHigh)}else p2.stepOverlays(n);if(!m2)return;o4.shift()?.();let r=w2.modal(),i=r===`result`?`tank-result`:r===`dexfish`?`tank-dex`:null,a=i?Z(i).getBoundingClientRect():null,o=t4();if(l2.dataset.view=o,m2.frame(n,$,{view:o,rect:a&&{x:a.x,y:a.y,w:a.width,h:a.height}}),$.mode===`bite`){let e=m2.bobberOnScreen();e&&(Z(`bite`).style.transform=`translate(${e.x.toFixed(1)}px, ${e.y.toFixed(1)}px)`)}}if(_4(),n4(!0),function(e){let{game:t}=e,{save:n}=t;function r(){let r=t.fish,{gear:i}=t,a=t.result;return{screen:e.screen(),modal:e.modal(),mode:t.mode,spotId:t.spot.id,view:e.view(),fish:r?{id:r.def.id,name:r.def.name,grade:r.def.grade,hp:r.hp,maxHp:r.maxHp,stamina:r.hp/r.maxHp*100,dir:r.dir}:null,distance:t.distance,castDistance:t.castDistance,tension:t.tension,safe:[i.safeLow,i.safeHigh],sweet:t.sweet,mana:t.mana,skills:g.map((e,n)=>({id:e.id,cd:t.cds[n],cdMax:e.cd,ready:t.cds[n]===0&&t.mana>=e.mana})),gold:n.gold,caughtTotal:n.stats.caught,timeScale:t.timeScale,freezeLeft:t.freezeLeft,stunLeft:t.stunLeft,frenzy:t.frenzy,frenzyWarn:t.warnLeft>0,countering:t.counterLeft>0,counterLeft:t.counterLeft,quality:t.quality,failReason:t.failReason,combo:t.combo,result:a&&{id:a.fish.id,size:a.size,gold:a.gold,isNew:a.isNew,isRecord:a.isRecord},stats:{...n.stats},upgrades:{...n.upgrades},dex:structuredClone(n.dex),unlockedSpots:[...n.unlocked],muted:n.muted,jump:t.jumpT===null?null:{active:!0,t:t.jumpT},webgl:e.webgl()}}let i={start(n=t.spot.id){return e.startFishing(o(n)?n:t.spot.id),r()},cast(n=`perfect`){return e.screen()!==`fishing`&&i.start(),e.closeModals(),t.toIdle(),t.castWith(n),r()},bite(){return(e.screen()!==`fishing`||t.mode!==`waiting`)&&i.cast(`good`),t.startBite(),r()},hook(){return t.mode===`reeling`||(t.mode!==`bite`&&i.bite(),t.hook()),r()},setFish(e){let n=u(e);return n&&(t.mode===`waiting`||t.mode===`bite`?t.nextFish=n:(i.hook(),t.setFish(n))),r()},setDistance(e){return i.hook(),t.distance=Math.max(0,e),t.castDistance=Math.max(t.castDistance,e),r()},setTension(e){return i.hook(),t.tension=tc(e,0,100),r()},setMana(e){return t.mana=tc(e,0,100),r()},setDir(e){return i.hook(),e?t.startDash(Math.sign(e)):(t.fish.dir=0,t.counterLeft=0),r()},setHp(e){i.hook();let n=t.fish,a=tc(e,0,n.maxHp);return a<n.hp?t.damage(n.hp-a):n.hp=a,r()},counter(e=`good`){return i.hook(),t.counterLeft<=0&&t.startDash(1),t.resolveCounter(e===`good`?`good`:`wrong`),r()},jump(){return i.hook(),t.startJump(),r()},frenzy(e=!0){return i.hook(),e?t.startFrenzy():t.endFrenzy(),r()},skill(e){return i.hook(),t.useSkill(typeof e==`number`?e:g.findIndex(t=>t.id===e),!0),r()},tick(t=1){return e.tick(t),r()},catch(n){return i.hook(),t.catchFish(n),e.openResult(),r()},fail(e=`snap`){return i.hook(),t.fail(e),r()},grantGold(t){return n.gold=Math.max(0,Math.floor(n.gold+t)),e.saveNow(),r()},unlockSpot(t){let i=o(t);return i&&!n.unlocked.includes(i.id)&&(n.unlocked.push(i.id),e.saveNow()),r()},reset(){return e.resetAll(),r()},open(t){return e.open(t),r()},setView(t){return e.setView(t),r()}};Object.assign(window,{__castStrike:{version:e2,getState:r,debug:i}})}({game:$,screen:w2.screen,modal:w2.modal,view:t4,saveNow:f2,resetAll:h4,startFishing:d4,openResult:v4,setView:function(e){N.includes(e)&&(e===`showcase`&&m2&&!m2.showcase.species&&m2.showcase.show($.fish?.def??$.result?.fish??l[0]),T2=e)},webgl:()=>({ok:m2!==null,renderer:m2?.renderer??``,...m2?.stats}),open:e=>{e===`fishing`?d4($.spot.id):w2.jump(e===`title`?[`title`]:[`title`,e])},closeModals:()=>{w2.modal()&&w2.jump(S2.filter(e=>!C2(e)))},tick:e=>{$.tick(e),v2(e)}}),m2?(window.addEventListener(`resize`,()=>m2.resize()),document.addEventListener(`visibilitychange`,()=>{document.hidden?(S4(),Q.pause()):(r3=performance.now(),Q.resume())}),requestAnimationFrame(e=>{r3=e,a3(e),document.body.classList.add(`ready`)})):(l2.hidden=!0,Z(`nogl`).hidden=!1),`serviceWorker`in navigator&&window.isSecureContext){let e=navigator.serviceWorker.controller;navigator.serviceWorker.addEventListener(`controllerchange`,()=>{e&&w2.screen()===`title`&&location.reload()}),navigator.serviceWorker.register(`./sw.js`).catch(()=>{})}