(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const yu=39,Mu=34,Su=34,Eu=34,Tu=39,wu=34,Au=39,Cu=27,Ru=34,Iu=27,Pu=34,Du=34,Lu=34,Fu=34,Nu=34,Uu=34,Bu=34,Ou=34,ku=34,Vu=39,zu=34,Hu=34,Gu=34,Wu=27,Xu=27,qu=34,Yu=34,ju=27,Ku=34,$u=34,Zu=34,Ju=34,Qu={paw:yu,souffle:Mu,mug:Su,mochi:Eu,cake:Tu,bear:wu,bag:Au,pendant:Cu,donut:Ru,star:Iu,rabbit:Pu,cat:Du,chick:Lu,seal:Fu,panda:Nu,macaron:Uu,cupcake:Bu,ice:Ou,pudding:ku,teapot:Vu,perfume:zu,jewelbox:Hu,vase:Gu,key:Wu,moon:Xu,cloud:qu,seashell:Yu,crystal:ju,toast:Ku,melonbun:$u,berry:Zu,peach:Ju},Hr=[["主役色と差し色","主役を入れ替える","色の数が同じでも、大きい面の色が印象を決めます。","#e6a9ac","#86b6a1","#86b6a1","#e6a9ac"],["暖色と寒色","日なたと木陰","橙の面は暖かく、青緑の面は涼しく見えます。","#edab71","#ffeaab","#80b6bb","#cbe4df"],["色相の対比","近い色と向かい合う色","同じ青緑の模様も、橙色の地に置くと輪郭が目立ちます。","#77bcae","#51928e","#efa875","#51928e"],["近い色を重ねる","葉っぱを二通りに","黄緑に緑を重ねると、少しの色相差でやさしい模様ができます。","#a7b780","#7d9a79","#c3c591","#86a487"],["光と質感","つや消しとパール","同じピンクに光沢を足しました。傾けたときの光も工房で試してみて。","#cf969e","#dfabb0","#cf969e","#dfabb0"],["明るさの対比","明度と彩度","左は淡い青どうし。右は深い青に鮮やかな黄色。模様の見え方を比べて。","#b6d1d4","#cfdfd5","#345471","#efd453"],["季節の色","春の葉と冬の葉","同じ葉の形でも、春は桜色、冬は雪の白を添えると季節が伝わります。","#a9c59b","#e8b8ba","#69918b","#faf3e6"]];function eh(i){const e=Hr[i],t=(n,s,r)=>'<i style="background:'+n+(r?" linear-gradient(120deg,transparent 18%,#fff9 42%,transparent 60%)":"")+'"><b style="color:'+s+'">✿</b></i>';return'<div class="lessonSamples">'+t(e[3],e[4],!1)+t(e[5],e[6],i===4)+"<span>"+e[1]+"</span></div>"}const Ni=[["normal","普通","finish/0"],["fine-glitter","細粒ラメ","finish/1"],["pearl","パール","finish/2"],["large-glitter","大粒ラメ","finish/3"],["satin","サテン","finish/7"],["aurora","オーロラ","finish/4"],["foil","金箔","finish/5"],["silver","銀砂","finish/6"],["frost","すりガラス風","finish/8"],["opal","虹色シェル","finish/9"],...[["dot","ドット"],["heart","ハート"],["star","星"],["stripe","縞"],["ribbon","リボン"],["flower","花びら"],["check","市松"],["snow","雪の結晶"],["moon","三日月"],["diamond","ダイヤ柄"],["wave","波しま"]].map(([i,e])=>[i,e,"tool/"+i])];function th(i){const e=document.createElement("dialog");e.className="materialBook",e.setAttribute("aria-label","仕上げと模様の見本帳");let t=0;const n=[Ni.slice(0,4),Ni.slice(4,8),Ni.slice(8,10),Ni.slice(10,14),Ni.slice(14,18),Ni.slice(18)];function s(){const r=n[t];e.innerHTML='<div class="bookHeader"><b>工房の見本帳</b><button type="button" data-close>閉じる</button></div><div class="sampleGrid"></div><div class="bookPager"><button data-prev>前へ</button><span></span><button data-next>次へ</button></div>';for(const[c,l,d]of r){const u=i.querySelector('[data-act="'+d+'"]'),h=document.createElement("button");h.disabled=!u,h.innerHTML='<img alt="" src="./assets/decor/'+c+'.webp"><span>'+l+"</span><small>"+(u?["normal","fine-glitter","pearl","large-glitter","satin","dot","heart","star","stripe","ribbon"].includes(c)?"初期":"仕入れ済み":"未仕入れ")+"</small>",h.onclick=()=>{e.close(),u?.click();for(const f of i.querySelectorAll(".paintPicker select"))[...f.options].some(x=>x.value===d)&&(f.value=d)},e.querySelector(".sampleGrid").append(h)}const a=e.querySelector("[data-prev]"),o=e.querySelector("[data-next]");a.disabled=!t,o.disabled=t===n.length-1,a.onclick=()=>{t--,s()},o.onclick=()=>{t++,s()},e.querySelector(".bookPager span").textContent=(t<3?"質感":"模様")+"　"+(t+1)+" / "+n.length,e.querySelector("[data-close]").onclick=()=>e.close()}e.addEventListener("close",()=>e.remove(),{once:!0}),document.body.append(e),s(),e.showModal()}const nh=[.0143,.04351,.13438,.2839,.34828,.3362,.2908,.19536,.09564,.03201,.0049,.0093,.06327,.1655,.2904,.43345,.5945,.7621,.9163,1.0263,1.0622,1.0026,.85445,.6424,.4479,.2835,.1649,.0874,.04677,.0227,.01136],ih=[396e-6,.00121,.004,.0116,.023,.038,.06,.09098,.13902,.20802,.323,.503,.71,.862,.954,.99495,.995,.952,.87,.757,.631,.503,.381,.265,.175,.107,.061,.032,.017,.00821,.004102],sh=[.06785,.2074,.6456,1.3856,1.74706,1.77211,1.6692,1.28764,.81295,.46518,.272,.1582,.07825,.04216,.0203,.00875,.0039,.0021,.00165,.0011,8e-4,34e-5,19e-5,5e-5,2e-5,0,0,0,0,0,0],rh=[82.75,91.49,93.43,86.68,104.86,117.01,117.81,114.86,115.92,108.81,109.35,107.8,104.79,107.69,104.41,104.05,100,96.33,95.79,88.69,90.01,89.6,87.7,83.29,83.7,80.03,80.21,82.28,78.28,69.72,71.61],Es={X:nh,Y:ih,Z:sh,D:rh},ah=[{id:"red",name:"赤",price:0,starter:!0,reflectance:[.14,.115,.032,.028,.6,.96,.96],scattering:1,group:"basic"},{id:"yellow",name:"黄",price:0,starter:!0,reflectance:[.05,.06,.18,.83,.92,.94,.94],scattering:1,group:"basic"},{id:"blue",name:"青",price:0,starter:!0,reflectance:[.62,.72,.32,.12,.055,.05,.09],scattering:1,group:"basic"},{id:"white",name:"白",price:0,starter:!0,reflectance:[.94,.94,.94,.94,.94,.94,.94],scattering:1,group:"basic"},{id:"black",name:"黒",price:0,starter:!0,reflectance:[.035,.035,.035,.035,.035,.035,.035],scattering:1,group:"basic"},{id:"gray_1",name:"極薄灰",price:800,starter:!1,reflectance:[.8,.8,.8,.8,.8,.8,.8],scattering:1,group:"neutral"},{id:"gray_2",name:"薄灰",price:1050,starter:!1,reflectance:[.65,.65,.65,.65,.65,.65,.65],scattering:1,group:"neutral"},{id:"gray_3",name:"中灰",price:1300,starter:!1,reflectance:[.45,.45,.45,.45,.45,.45,.45],scattering:1,group:"neutral"},{id:"gray_4",name:"濃灰",price:1550,starter:!1,reflectance:[.25,.25,.25,.25,.25,.25,.25],scattering:1,group:"neutral"},{id:"gray_5",name:"極濃灰",price:1800,starter:!1,reflectance:[.12,.12,.12,.12,.12,.12,.12],scattering:1,group:"neutral"},{id:"magenta",name:"マゼンタ",price:1900,starter:!1,reflectance:[.5,.44,.12,.07,.3,.81,.84],scattering:1,group:"hue"},{id:"cyan",name:"シアン",price:1900,starter:!1,reflectance:[.35,.78,.82,.62,.13,.05,.04],scattering:1,group:"hue"},{id:"green",name:"緑",price:1900,starter:!1,reflectance:[.05,.12,.49,.75,.21,.06,.05],scattering:1,group:"hue"},{id:"orange",name:"橙",price:1900,starter:!1,reflectance:[.05,.07,.1,.26,.82,.92,.93],scattering:1,group:"hue"},{id:"violet",name:"紫",price:1900,starter:!1,reflectance:[.65,.56,.12,.055,.16,.45,.63],scattering:1,group:"hue"},{id:"pink",name:"ピンク",price:2500,starter:!1,reflectance:[.68,.58,.55,.63,.85,.92,.94],scattering:1,group:"tone"},{id:"light_blue",name:"水色",price:2500,starter:!1,reflectance:[.76,.88,.88,.77,.58,.48,.45],scattering:1,group:"tone"},{id:"mint",name:"ミント",price:2500,starter:!1,reflectance:[.55,.76,.89,.87,.66,.57,.51],scattering:1,group:"tone"},{id:"cream",name:"クリーム",price:2500,starter:!1,reflectance:[.65,.74,.85,.94,.95,.95,.95],scattering:1,group:"tone"},{id:"lavender",name:"薄紫",price:2500,starter:!1,reflectance:[.79,.78,.66,.59,.69,.84,.89],scattering:1,group:"tone"},{id:"navy",name:"紺",price:2500,starter:!1,reflectance:[.12,.21,.15,.08,.045,.035,.04],scattering:1,group:"tone"},{id:"wine",name:"ワイン",price:2500,starter:!1,reflectance:[.1,.08,.06,.055,.13,.27,.34],scattering:1,group:"tone"},{id:"brown",name:"茶",price:2500,starter:!1,reflectance:[.08,.09,.12,.19,.32,.43,.49],scattering:1,group:"tone"},{id:"olive",name:"オリーブ",price:2500,starter:!1,reflectance:[.06,.09,.21,.35,.31,.18,.12],scattering:1,group:"tone"},{id:"coral",name:"コーラル",price:2500,starter:!1,reflectance:[.32,.35,.33,.41,.74,.87,.89],scattering:1,group:"tone"}],oh={items:ah},$s=oh.items,ch=[.95047,1,1.08883],nc=i=>Math.max(0,Math.min(1,i)),lh=[Es.X,Es.Y,Es.Z].map((i,e)=>{const t=i.reduce((n,s,r)=>n+s*Es.D[r],0);return i.map((n,s)=>n*Es.D[s]*ch[e]/t)}),md=i=>new Map($s.map(e=>[e.id,Array.from({length:31},(t,n)=>{const s=i&&e.id==="red"?[.12,.12,.095,.055,.17,.82,.91]:e.reflectance,r=Math.floor(n/5),a=n%5/5,o=s[r]*(1-a)+s[Math.min(6,r+1)]*a;return(1-o)**2/(2*o)})])),dh=md(!1),uh=md(!0);function Qr(i,e=!1){const t=e?uh:dh,n=Array(31).fill(0);let s=0;for(const[l,d]of Object.entries(i)){if(!t.has(l)||!Number.isFinite(d)||d<0)throw Error("invalid pigment");const u=d*$s.find(h=>h.id===l).scattering;s+=u,t.get(l).forEach((h,f)=>n[f]+=u*h)}if(!s)throw Error("empty mixture");const r=n.map(l=>{const d=l/s;return 1/(1+d+Math.sqrt(d*d+2*d))}),[a,o,c]=lh.map(l=>l.reduce((d,u,h)=>d+u*r[h],0));return[3.2404542*a-1.5371385*o-.4985314*c,-.969266*a+1.8760108*o+.041556*c,.0556434*a-.2040259*o+1.0572252*c].map(l=>nc(l<=.0031308?12.92*l:1.055*l**(1/2.4)-.055))}const Ii=i=>"#"+i.map(e=>Math.round(nc(e)*255).toString(16).padStart(2,"0")).join("").toUpperCase(),Zs=i=>[1,3,5].map(e=>parseInt(i.slice(e,e+2),16)/255);function Di(i){const[e,t,n]=i.map(o=>o<=.04045?o/12.92:((o+.055)/1.055)**2.4),[s,r,a]=[(.4124564*e+.3575761*t+.1804375*n)/.95047,.2126729*e+.7151522*t+.072175*n,(.0193339*e+.119192*t+.9503041*n)/1.08883].map(o=>o>216/24389?Math.cbrt(o):(24389/27*o+16)/116);return[116*r-16,500*(s-r),200*(r-a)]}const Gr=Math.PI/180,Uc=i=>Math.sin(i*Gr),sr=i=>Math.cos(i*Gr);function zs(i,e){let t=(Math.hypot(i[1],i[2])+Math.hypot(e[1],e[2]))/2;const n=.5*(1-Math.sqrt(t**7/(t**7+25**7))),s=i[1]*(1+n),r=e[1]*(1+n),a=Math.hypot(s,i[2]),o=Math.hypot(r,e[2]),c=(Math.atan2(i[2],s)/Gr+360)%360,l=(Math.atan2(e[2],r)/Gr+360)%360;let d=l-c,u=(c+l)/2;!a||!o?(d=0,u=c+l):Math.abs(d)>180&&(d+=d>0?-360:360,u+=u<180?180:-180),t=(a+o)/2;const h=(i[0]+e[0])/2,f=1-.17*sr(u-30)+.24*sr(2*u)+.32*sr(3*u+6)-.2*sr(4*u-63),x=(e[0]-i[0])/(1+.015*(h-50)**2/Math.sqrt(20+(h-50)**2)),g=(o-a)/(1+.045*t),m=2*Math.sqrt(a*o)*Uc(d/2)/(1+.015*t*f),p=-2*Math.sqrt(t**7/(t**7+25**7))*Uc(60*Math.exp(-(((u-275)/25)**2)));return Math.sqrt(Math.max(0,x**2+g**2+m**2+p*g*m))}const Ji=(i,e)=>nc(1-zs(Di(i),Di(Zs(e)))/30),hh=[["アイボリー","#f1ebd5"],["ミルク","#f8f5f0"],["サンド","#cfb98f"],["キャメル","#b58958"],["琥珀","#c99736"],["マスタード","#b49a43"],["レモン","#e2d476"],["アプリコット","#e9aa82"],["テラコッタ","#bc6954"],["コーラル","#dc817e"],["桜ピンク","#eac7d0"],["ダスティローズ","#c09aa8"],["ベリー","#a35876"],["ガーネット","#95454f"],["モーヴ","#a68da7"],["ライラック","#beb0ca"],["プラム","#755d83"],["インディゴ","#52597d"],["スモーキーブルー","#879eb6"],["空色","#afcbd9"],["青磁","#9bbeb0"],["ティール","#487d81"],["フォレスト","#527367"],["セージ","#a3ae97"],["オリーブ","#87835d"],["エスプレッソ","#594941"],["ココア","#93746c"],["チャコール","#58575d"],["パールグレー","#c4c2bc"],["トープ","#a1978b"]].map(([i,e])=>({name:i,lab:Di(Zs(e))}));function ic(i){const e=Di(Zs(i));return hh.reduce((t,n)=>zs(e,n.lab)<zs(e,t.lab)?n:t).name}function fh(i,e,t){const n=i.getContext("2d");i.width=480,i.height=430;const[s,r=s,a=s]=e;n.fillStyle="#ede6d9",n.fillRect(0,0,480,430);function o(d,u,h="#514a43",f=2){const x=new Path2D(d);n.fillStyle=u,n.fill(x),n.strokeStyle=h,n.lineWidth=f,n.stroke(x)}function c(d,u,h){n.strokeStyle=u,n.lineWidth=h,n.stroke(new Path2D(d))}o("M64 401V166Q64 37 218 37Q368 37 368 166V401Z","#f9f4e8","#dfd7c9"),n.fillStyle="#d4c9ba",n.beginPath(),n.ellipse(220,395,88,8,0,0,7),n.fill(),c("M221 53V394M178 394H264","#746758",5),o("M208 63Q222 69 234 63L237 98L267 110L261 192L173 192L166 110L204 98Z","#d3bda4"),o("M177 178L250 176Q259 240 276 334Q233 351 159 339L173 254Z",r),c("M203 206L191 330M230 205L246 333","#766d6255",2),o(t==="summer"?"M197 94L170 103L141 145L165 161L180 143L174 245Q215 253 264 243L251 143L267 157L287 143L261 104L237 95L216 117Z":"M198 94L166 105Q147 120 131 225L153 235L180 159L164 267Q212 281 269 264L254 158L277 230L301 221L269 114L239 95L215 119Z",s),o("M198 94L216 119L203 146L185 109Z",r),o("M238 94L216 119L226 145L251 108Z",r),c("M216 119L215 247","#726355",1.6);for(const d of[155,177,199,221])n.fillStyle=a,n.beginPath(),n.arc(222,d,3.5,0,7),n.fill(),n.stroke();c("M246 112Q271 159 275 212",a,5),o("M260 207Q271 190 280 205L284 214L289 218L289 245Q269 255 250 243L251 218Z",a),c("M256 220Q272 231 285 220","#6b584a",1.5)}function xd(){if(typeof crypto.randomUUID=="function")return crypto.randomUUID();const i=crypto.getRandomValues(new Uint8Array(16));return i[6]=i[6]&15|64,i[8]=i[8]&63|128,Array.from(i,(e,t)=>([4,6,8,10].includes(t)?"-":"")+e.toString(16).padStart(2,"0")).join("")}const gd=JSON.parse('[{"stageId":"st01","order":1,"title":"春のお菓子展","theme":"spring","priorStageId":null,"rounds":[{"roundId":"st01-1","title":"桜ミルク","paletteId":"spring_01","candidateProductIds":["paw","souffle","mug"],"seed":101,"specialFinal":false},{"roundId":"st01-2","title":"レモンクリーム","paletteId":"spring_02","candidateProductIds":["souffle","mug","paw"],"seed":102,"specialFinal":false},{"roundId":"st01-3","title":"空色ソーダ","paletteId":"spring_03","candidateProductIds":["mug","paw","souffle"],"seed":103,"specialFinal":false},{"roundId":"st01-4","title":"桃キャンディ","paletteId":"spring_04","candidateProductIds":["paw","souffle","mug"],"seed":104,"specialFinal":false},{"roundId":"st01-5","title":"春の花束","paletteId":"spring_05","candidateProductIds":["souffle","mug","paw"],"seed":105,"specialFinal":true}],"rewardIds":["cat"],"balanceVersion":"collection-1","legacyRewardIds":["mochi","pearl"],"themeTags":["花のパステル","焼き菓子","草木染"],"decorationIdea":"砂糖菓子に見立てて、小さな点やハートをひとつ。","lesson":"主役色と差し色","backgroundId":"st01"},{"stageId":"st02","order":2,"title":"夏のフルーツフェスタ","theme":"spring","priorStageId":"st01","rounds":[{"roundId":"st02-1","title":"苺ミルク","paletteId":"spring_02","candidateProductIds":["souffle","mochi","paw"],"seed":201,"specialFinal":false},{"roundId":"st02-2","title":"バナナカスタード","paletteId":"spring_03","candidateProductIds":["mochi","paw","souffle"],"seed":202,"specialFinal":false},{"roundId":"st02-3","title":"抹茶ミルク","paletteId":"spring_04","candidateProductIds":["paw","souffle","mochi"],"seed":203,"specialFinal":false},{"roundId":"st02-4","title":"ブルーベリークリーム","paletteId":"spring_05","candidateProductIds":["souffle","mochi","paw"],"seed":204,"specialFinal":false},{"roundId":"st02-5","title":"マカロン","paletteId":"spring_06","candidateProductIds":["mochi","paw","souffle"],"seed":205,"specialFinal":true}],"rewardIds":["cake","macaron"],"balanceVersion":"collection-1","legacyRewardIds":["cake","dot"],"themeTags":["トロピカル","水辺","対照色"],"decorationIdea":"果実の断面を思い浮かべて、しま模様をひと筆。","lesson":"暖色と寒色","backgroundId":"st02"},{"stageId":"st03","order":3,"title":"レトロポップ展","theme":"spring","priorStageId":"st02","rounds":[{"roundId":"st03-1","title":"すみれ","paletteId":"spring_03","candidateProductIds":["paw","mug","cake"],"seed":301,"specialFinal":false},{"roundId":"st03-2","title":"チューリップ","paletteId":"spring_04","candidateProductIds":["mug","cake","paw"],"seed":302,"specialFinal":false},{"roundId":"st03-3","title":"ミントの葉","paletteId":"spring_05","candidateProductIds":["cake","paw","mug"],"seed":303,"specialFinal":false},{"roundId":"st03-4","title":"桃の花","paletteId":"spring_06","candidateProductIds":["paw","mug","cake"],"seed":304,"specialFinal":false},{"roundId":"st03-5","title":"花束リボン","paletteId":"spring_01","candidateProductIds":["mug","cake","paw"],"seed":305,"specialFinal":true}],"rewardIds":["chick"],"balanceVersion":"collection-1","legacyRewardIds":["bear","stencil"],"themeTags":["レトロポップ","対照色","墨と差し色"],"decorationIdea":"大きなダイヤを一つ置くと、どんな顔になる？","lesson":"色相の対比","backgroundId":"st03"},{"stageId":"st04","order":4,"title":"森の小さな雑貨展","theme":"summer","priorStageId":"st03","rounds":[{"roundId":"st04-1","title":"ラムネ","paletteId":"summer_04","candidateProductIds":["mug","mochi","bear"],"seed":401,"specialFinal":false},{"roundId":"st04-2","title":"メロンソーダ","paletteId":"summer_05","candidateProductIds":["mochi","bear","mug"],"seed":402,"specialFinal":false},{"roundId":"st04-3","title":"珊瑚の浜辺","paletteId":"summer_06","candidateProductIds":["bear","mug","mochi"],"seed":403,"specialFinal":false},{"roundId":"st04-4","title":"夕焼けソーダ","paletteId":"summer_01","candidateProductIds":["mug","mochi","bear"],"seed":404,"specialFinal":false},{"roundId":"st04-5","title":"貝殻ミルク","paletteId":"summer_02","candidateProductIds":["mochi","bear","mug"],"seed":405,"specialFinal":true}],"rewardIds":["pendant","vase"],"balanceVersion":"collection-1","legacyRewardIds":["pendant"],"themeTags":["草木染","焼き菓子","花のパステル"],"decorationIdea":"木陰の小物に、花びらをそっと添えて。","lesson":"近い色を重ねる","backgroundId":"st04"},{"stageId":"st05","order":5,"title":"宝石箱の展覧会","theme":"summer","priorStageId":"st04","rounds":[{"roundId":"st05-1","title":"ユニコーン","paletteId":"summer_05","candidateProductIds":["paw","souffle","mochi"],"seed":501,"specialFinal":false},{"roundId":"st05-2","title":"綿あめ","paletteId":"summer_06","candidateProductIds":["souffle","mochi","bear"],"seed":502,"specialFinal":false},{"roundId":"st05-3","title":"虹の雫","paletteId":"summer_01","candidateProductIds":["mochi","bear","paw"],"seed":503,"specialFinal":false},{"roundId":"st05-4","title":"ベリーゼリー","paletteId":"summer_02","candidateProductIds":["bear","paw","souffle"],"seed":504,"specialFinal":false},{"roundId":"st05-5","title":"夢色マカロン","paletteId":"summer_03","candidateProductIds":["paw","souffle","mochi"],"seed":505,"specialFinal":true}],"rewardIds":["bag","peach"],"balanceVersion":"collection-1","legacyRewardIds":["bag"],"themeTags":["宝石","墨と差し色","レトロポップ"],"decorationIdea":"貝殻を傾けるように、パールの光を眺めて。","lesson":"光と質感","backgroundId":"st05"},{"stageId":"st06","order":6,"title":"星空の宝物展","theme":"autumn","priorStageId":"st05","rounds":[{"roundId":"st06-1","title":"りんごミルク","paletteId":"autumn_06","candidateProductIds":["souffle","mug","cake"],"seed":601,"specialFinal":false},{"roundId":"st06-2","title":"蜜いも","paletteId":"autumn_01","candidateProductIds":["mug","cake","bag"],"seed":602,"specialFinal":false},{"roundId":"st06-3","title":"マロンラテ","paletteId":"autumn_02","candidateProductIds":["cake","bag","souffle"],"seed":603,"specialFinal":false},{"roundId":"st06-4","title":"かぼちゃクリーム","paletteId":"autumn_03","candidateProductIds":["bag","souffle","mug"],"seed":604,"specialFinal":false},{"roundId":"st06-5","title":"ベリーティー","paletteId":"autumn_04","candidateProductIds":["souffle","mug","cake"],"seed":605,"specialFinal":true}],"rewardIds":["autumnFrame","pudding"],"balanceVersion":"collection-1","legacyRewardIds":["autumnFrame"],"themeTags":["墨と差し色","宝石","水辺"],"decorationIdea":"星を散らす場所をひとつ選んでみよう。","lesson":"明るさの対比","backgroundId":"st06"},{"stageId":"st07","order":7,"title":"冬のホリデー展","theme":"winter","priorStageId":"st06","rounds":[{"roundId":"st07-1","title":"雪のリボン","paletteId":"winter_01","candidateProductIds":["bear","mug","pendant"],"seed":701,"specialFinal":false},{"roundId":"st07-2","title":"冬いちご","paletteId":"winter_02","candidateProductIds":["mug","pendant","bag"],"seed":702,"specialFinal":false},{"roundId":"st07-3","title":"ミントキャンディ","paletteId":"winter_03","candidateProductIds":["pendant","bag","bear"],"seed":703,"specialFinal":false},{"roundId":"st07-4","title":"星の夜","paletteId":"winter_04","candidateProductIds":["bag","bear","mug"],"seed":704,"specialFinal":false},{"roundId":"st07-5","title":"ジンジャーラテ","paletteId":"winter_05","candidateProductIds":["bear","mug","pendant"],"seed":705,"specialFinal":true}],"rewardIds":["winterFrame","teapot"],"balanceVersion":"collection-1","legacyRewardIds":["winterFrame"],"themeTags":["四季の祭","草木染","宝石"],"decorationIdea":"雪の結晶と銀の光で冬の贈り物に。","lesson":"季節の色","backgroundId":"st07"},{"stageId":"st08","order":8,"title":"色彩工房グランド展","theme":"spring","priorStageId":"st07","rounds":[{"roundId":"st08-1","title":"宝石キャンディ","paletteId":"spring_02","candidateProductIds":["pendant","cake","bag"],"seed":801,"specialFinal":false},{"roundId":"st08-2","title":"花色ソーダ","paletteId":"spring_03","candidateProductIds":["cake","bag","paw"],"seed":802,"specialFinal":false},{"roundId":"st08-3","title":"虹色スイーツ","paletteId":"spring_04","candidateProductIds":["bag","paw","bear"],"seed":803,"specialFinal":false},{"roundId":"st08-4","title":"フェアリーガーデン","paletteId":"spring_05","candidateProductIds":["paw","bear","souffle"],"seed":804,"specialFinal":false},{"roundId":"st08-5","title":"自分の最高傑作","paletteId":"spring_06","candidateProductIds":["bear","souffle","mug"],"seed":805,"specialFinal":true}],"rewardIds":["trophy","crystal"],"balanceVersion":"collection-1","legacyRewardIds":["trophy"],"themeTags":["対照色","四季の祭","レトロポップ"],"decorationIdea":"お気に入りの型に、あなたらしい印を。","lesson":"主役色と差し色","backgroundId":"st08"}]'),ph=[{id:"aurora",name:"オーロラ",finish:4,price:2400,groupName:"質感・ラメ"},{id:"foil",name:"金箔",finish:5,price:3e3,groupName:"質感・ラメ"},{id:"silver",name:"銀砂",finish:6,price:3600,groupName:"質感・ラメ"},{id:"flower",name:"花びら",finish:0,price:4200,groupName:"模様・スタンプ"},{id:"check",name:"市松",finish:0,price:4800,groupName:"模様・スタンプ"},{id:"snow",name:"雪の結晶",finish:0,price:5400,groupName:"模様・スタンプ"},{id:"frost",name:"すりガラス風",finish:8,price:2400,groupName:"質感・ラメ"},{id:"opal",name:"虹色シェル",finish:9,price:3600,groupName:"質感・ラメ"},{id:"stamp-moon",toolId:"moon",name:"三日月",finish:0,price:2400,groupName:"模様・スタンプ"},{id:"diamond",name:"ダイヤ柄",finish:0,price:3e3,groupName:"模様・スタンプ"},{id:"wave",name:"波しま",finish:0,price:3200,groupName:"模様・スタンプ"}],Tn=JSON.parse('[{"id":"atelier_1","name":"桜花束","family":"花のパステル","season":"spring","colors":[{"name":"主役","hex":"#CDA5B4"},{"name":"補助","hex":"#A785B2"},{"name":"アクセント","hex":"#C2C2AE"}],"harmony":"花のパステル","featureRatio":[0.6,0.3,0.1],"areaPatterns":[[0.6,0.3,0.1]],"theory":"花のパステル","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_2","name":"菫花束","family":"花のパステル","season":"summer","colors":[{"name":"主役","hex":"#A785B2"},{"name":"補助","hex":"#C2C2AE"},{"name":"アクセント","hex":"#85BFA3"}],"harmony":"花のパステル","featureRatio":[0.5,0.3,0.2],"areaPatterns":[[0.5,0.3,0.2]],"theory":"花のパステル","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_3","name":"杏花束","family":"花のパステル","season":"autumn","colors":[{"name":"主役","hex":"#FDF3B8"},{"name":"補助","hex":"#85BFA3"},{"name":"アクセント","hex":"#CDA5B4"}],"harmony":"花のパステル","featureRatio":[0.5,0.25,0.25],"areaPatterns":[[0.5,0.25,0.25]],"theory":"花のパステル","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_4","name":"桃花束","family":"花のパステル","season":"winter","colors":[{"name":"主役","hex":"#85BFA3"},{"name":"補助","hex":"#CDA5B4"},{"name":"アクセント","hex":"#9B91C1"}],"harmony":"花のパステル","featureRatio":[0.7,0.2,0.1],"areaPatterns":[[0.7,0.2,0.1]],"theory":"花のパステル","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_5","name":"撫子花束","family":"花のパステル","season":"spring","colors":[{"name":"主役","hex":"#CDA5B4"},{"name":"補助","hex":"#9B91C1"},{"name":"アクセント","hex":"#FDF3B8"}],"harmony":"花のパステル","featureRatio":[0.6,0.3,0.1],"areaPatterns":[[0.6,0.3,0.1]],"theory":"花のパステル","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_6","name":"藤花束","family":"花のパステル","season":"summer","colors":[{"name":"主役","hex":"#9B91C1"},{"name":"補助","hex":"#FDF3B8"},{"name":"アクセント","hex":"#85BFA3"}],"harmony":"花のパステル","featureRatio":[0.5,0.3,0.2],"areaPatterns":[[0.5,0.3,0.2]],"theory":"花のパステル","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_7","name":"鈴蘭花束","family":"花のパステル","season":"autumn","colors":[{"name":"主役","hex":"#FDF3B8"},{"name":"補助","hex":"#9FCA9D"},{"name":"アクセント","hex":"#FFB1C6"}],"harmony":"花のパステル","featureRatio":[0.5,0.25,0.25],"areaPatterns":[[0.5,0.25,0.25]],"theory":"花のパステル","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_8","name":"木蓮花束","family":"花のパステル","season":"winter","colors":[{"name":"主役","hex":"#9FCA9D"},{"name":"補助","hex":"#FFB1C6"},{"name":"アクセント","hex":"#9B91C1"}],"harmony":"花のパステル","featureRatio":[0.7,0.2,0.1],"areaPatterns":[[0.7,0.2,0.1]],"theory":"花のパステル","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_9","name":"朝顔花束","family":"花のパステル","season":"spring","colors":[{"name":"主役","hex":"#FFB1C6"},{"name":"補助","hex":"#9B91C1"},{"name":"アクセント","hex":"#FDF3B8"}],"harmony":"花のパステル","featureRatio":[0.6,0.3,0.1],"areaPatterns":[[0.6,0.3,0.1]],"theory":"花のパステル","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_10","name":"芍薬花束","family":"花のパステル","season":"summer","colors":[{"name":"主役","hex":"#CDA5B4"},{"name":"補助","hex":"#FDF3B8"},{"name":"アクセント","hex":"#9FCA9D"}],"harmony":"花のパステル","featureRatio":[0.5,0.3,0.2],"areaPatterns":[[0.5,0.3,0.2]],"theory":"花のパステル","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_11","name":"風船広場","family":"レトロポップ","season":"spring","colors":[{"name":"主役","hex":"#BC4B54"},{"name":"補助","hex":"#D19F39"},{"name":"アクセント","hex":"#2E6993"}],"harmony":"レトロポップ","featureRatio":[0.6,0.3,0.1],"areaPatterns":[[0.6,0.3,0.1]],"theory":"レトロポップ","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_12","name":"風車広場","family":"レトロポップ","season":"summer","colors":[{"name":"主役","hex":"#D19F39"},{"name":"補助","hex":"#2E6993"},{"name":"アクセント","hex":"#FFB162"}],"harmony":"レトロポップ","featureRatio":[0.5,0.3,0.2],"areaPatterns":[[0.5,0.3,0.2]],"theory":"レトロポップ","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_13","name":"積木広場","family":"レトロポップ","season":"autumn","colors":[{"name":"主役","hex":"#34749E"},{"name":"補助","hex":"#FFB162"},{"name":"アクセント","hex":"#CC4D54"}],"harmony":"レトロポップ","featureRatio":[0.5,0.25,0.25],"areaPatterns":[[0.5,0.25,0.25]],"theory":"レトロポップ","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_14","name":"紙笛広場","family":"レトロポップ","season":"winter","colors":[{"name":"主役","hex":"#FFB162"},{"name":"補助","hex":"#CD4E53"},{"name":"アクセント","hex":"#CCB333"}],"harmony":"レトロポップ","featureRatio":[0.7,0.2,0.1],"areaPatterns":[[0.7,0.2,0.1]],"theory":"レトロポップ","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_15","name":"万華鏡広場","family":"レトロポップ","season":"spring","colors":[{"name":"主役","hex":"#D75054"},{"name":"補助","hex":"#D0B631"},{"name":"アクセント","hex":"#0983BB"}],"harmony":"レトロポップ","featureRatio":[0.6,0.3,0.1],"areaPatterns":[[0.6,0.3,0.1]],"theory":"レトロポップ","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_16","name":"玩具広場","family":"レトロポップ","season":"summer","colors":[{"name":"主役","hex":"#D0B631"},{"name":"補助","hex":"#1187B6"},{"name":"アクセント","hex":"#FFB162"}],"harmony":"レトロポップ","featureRatio":[0.5,0.3,0.2],"areaPatterns":[[0.5,0.3,0.2]],"theory":"レトロポップ","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_17","name":"おはじき広場","family":"レトロポップ","season":"autumn","colors":[{"name":"主役","hex":"#548DAF"},{"name":"補助","hex":"#FFB162"},{"name":"アクセント","hex":"#F24E57"}],"harmony":"レトロポップ","featureRatio":[0.5,0.25,0.25],"areaPatterns":[[0.5,0.25,0.25]],"theory":"レトロポップ","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_18","name":"ヨーヨー広場","family":"レトロポップ","season":"winter","colors":[{"name":"主役","hex":"#FFB162"},{"name":"補助","hex":"#F65560"},{"name":"アクセント","hex":"#D19F39"}],"harmony":"レトロポップ","featureRatio":[0.7,0.2,0.1],"areaPatterns":[[0.7,0.2,0.1]],"theory":"レトロポップ","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_19","name":"凧広場","family":"レトロポップ","season":"spring","colors":[{"name":"主役","hex":"#F95A66"},{"name":"補助","hex":"#FFB737"},{"name":"アクセント","hex":"#548DAF"}],"harmony":"レトロポップ","featureRatio":[0.6,0.3,0.1],"areaPatterns":[[0.6,0.3,0.1]],"theory":"レトロポップ","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_20","name":"ビー玉広場","family":"レトロポップ","season":"summer","colors":[{"name":"主役","hex":"#FFB737"},{"name":"補助","hex":"#3799BE"},{"name":"アクセント","hex":"#FDF3B8"}],"harmony":"レトロポップ","featureRatio":[0.5,0.3,0.2],"areaPatterns":[[0.5,0.3,0.2]],"theory":"レトロポップ","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_21","name":"マンゴーのソルベ","family":"トロピカル","season":"spring","colors":[{"name":"主役","hex":"#C99340"},{"name":"補助","hex":"#45916B"},{"name":"アクセント","hex":"#CF4D54"}],"harmony":"トロピカル","featureRatio":[0.6,0.3,0.1],"areaPatterns":[[0.6,0.3,0.1]],"theory":"トロピカル","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_22","name":"パパイヤのソルベ","family":"トロピカル","season":"summer","colors":[{"name":"主役","hex":"#519E81"},{"name":"補助","hex":"#D94E55"},{"name":"アクセント","hex":"#CFB739"}],"harmony":"トロピカル","featureRatio":[0.5,0.3,0.2],"areaPatterns":[[0.5,0.3,0.2]],"theory":"トロピカル","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_23","name":"ライムのソルベ","family":"トロピカル","season":"autumn","colors":[{"name":"主役","hex":"#DA525A"},{"name":"補助","hex":"#CFB739"},{"name":"アクセント","hex":"#C99340"}],"harmony":"トロピカル","featureRatio":[0.5,0.25,0.25],"areaPatterns":[[0.5,0.25,0.25]],"theory":"トロピカル","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_24","name":"パインのソルベ","family":"トロピカル","season":"winter","colors":[{"name":"主役","hex":"#CFB739"},{"name":"補助","hex":"#FFAC2C"},{"name":"アクセント","hex":"#519E81"}],"harmony":"トロピカル","featureRatio":[0.7,0.2,0.1],"areaPatterns":[[0.7,0.2,0.1]],"theory":"トロピカル","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_25","name":"キウイのソルベ","family":"トロピカル","season":"spring","colors":[{"name":"主役","hex":"#FFAC2C"},{"name":"補助","hex":"#57A07F"},{"name":"アクセント","hex":"#F4525B"}],"harmony":"トロピカル","featureRatio":[0.6,0.3,0.1],"areaPatterns":[[0.6,0.3,0.1]],"theory":"トロピカル","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_26","name":"グアバのソルベ","family":"トロピカル","season":"summer","colors":[{"name":"主役","hex":"#57A07F"},{"name":"補助","hex":"#FA5E63"},{"name":"アクセント","hex":"#FFE35E"}],"harmony":"トロピカル","featureRatio":[0.5,0.3,0.2],"areaPatterns":[[0.5,0.3,0.2]],"theory":"トロピカル","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_27","name":"バナナのソルベ","family":"トロピカル","season":"autumn","colors":[{"name":"主役","hex":"#FD666B"},{"name":"補助","hex":"#FFE35E"},{"name":"アクセント","hex":"#FFAA4A"}],"harmony":"トロピカル","featureRatio":[0.5,0.25,0.25],"areaPatterns":[[0.5,0.25,0.25]],"theory":"トロピカル","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_28","name":"スイカのソルベ","family":"トロピカル","season":"winter","colors":[{"name":"主役","hex":"#FFE66D"},{"name":"補助","hex":"#FFAA4A"},{"name":"アクセント","hex":"#85BFA3"}],"harmony":"トロピカル","featureRatio":[0.7,0.2,0.1],"areaPatterns":[[0.7,0.2,0.1]],"theory":"トロピカル","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_29","name":"ココナツのソルベ","family":"トロピカル","season":"spring","colors":[{"name":"主役","hex":"#FFAA4A"},{"name":"補助","hex":"#85BFA3"},{"name":"アクセント","hex":"#FF7B7A"}],"harmony":"トロピカル","featureRatio":[0.6,0.3,0.1],"areaPatterns":[[0.6,0.3,0.1]],"theory":"トロピカル","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_30","name":"レモンのソルベ","family":"トロピカル","season":"summer","colors":[{"name":"主役","hex":"#85BFA3"},{"name":"補助","hex":"#FF7B7A"},{"name":"アクセント","hex":"#FFEB83"}],"harmony":"トロピカル","featureRatio":[0.5,0.3,0.2],"areaPatterns":[[0.5,0.3,0.2]],"theory":"トロピカル","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_31","name":"波のソーダ","family":"水辺","season":"spring","colors":[{"name":"主役","hex":"#459FAD"},{"name":"補助","hex":"#A5B9C2"},{"name":"アクセント","hex":"#5363AC"}],"harmony":"水辺","featureRatio":[0.6,0.3,0.1],"areaPatterns":[[0.6,0.3,0.1]],"theory":"水辺","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_32","name":"雫のソーダ","family":"水辺","season":"summer","colors":[{"name":"主役","hex":"#A5B9C2"},{"name":"補助","hex":"#6E6EAD"},{"name":"アクセント","hex":"#C2C2AE"}],"harmony":"水辺","featureRatio":[0.5,0.3,0.2],"areaPatterns":[[0.5,0.3,0.2]],"theory":"水辺","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_33","name":"水鏡のソーダ","family":"水辺","season":"autumn","colors":[{"name":"主役","hex":"#6E6EAD"},{"name":"補助","hex":"#C2C2AE"},{"name":"アクセント","hex":"#7CBDB6"}],"harmony":"水辺","featureRatio":[0.5,0.25,0.25],"areaPatterns":[[0.5,0.25,0.25]],"theory":"水辺","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_34","name":"渚のソーダ","family":"水辺","season":"winter","colors":[{"name":"主役","hex":"#C2C2AE"},{"name":"補助","hex":"#7CBDB6"},{"name":"アクセント","hex":"#9FCA9D"}],"harmony":"水辺","featureRatio":[0.7,0.2,0.1],"areaPatterns":[[0.7,0.2,0.1]],"theory":"水辺","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_35","name":"泡のソーダ","family":"水辺","season":"spring","colors":[{"name":"主役","hex":"#7CBDB6"},{"name":"補助","hex":"#9FCA9D"},{"name":"アクセント","hex":"#5C80C8"}],"harmony":"水辺","featureRatio":[0.6,0.3,0.1],"areaPatterns":[[0.6,0.3,0.1]],"theory":"水辺","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_36","name":"小舟のソーダ","family":"水辺","season":"summer","colors":[{"name":"主役","hex":"#7CBDB6"},{"name":"補助","hex":"#5C80C8"},{"name":"アクセント","hex":"#FDF3B8"}],"harmony":"水辺","featureRatio":[0.5,0.3,0.2],"areaPatterns":[[0.5,0.3,0.2]],"theory":"水辺","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_37","name":"飛沫のソーダ","family":"水辺","season":"autumn","colors":[{"name":"主役","hex":"#5C80C8"},{"name":"補助","hex":"#FDF3B8"},{"name":"アクセント","hex":"#A6D3F7"}],"harmony":"水辺","featureRatio":[0.5,0.25,0.25],"areaPatterns":[[0.5,0.25,0.25]],"theory":"水辺","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_38","name":"入江のソーダ","family":"水辺","season":"winter","colors":[{"name":"主役","hex":"#FDF3B8"},{"name":"補助","hex":"#A6D3F7"},{"name":"アクセント","hex":"#A5B9C2"}],"harmony":"水辺","featureRatio":[0.7,0.2,0.1],"areaPatterns":[[0.7,0.2,0.1]],"theory":"水辺","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_39","name":"灯台のソーダ","family":"水辺","season":"spring","colors":[{"name":"主役","hex":"#A6D3F7"},{"name":"補助","hex":"#C4C4C4"},{"name":"アクセント","hex":"#4096E9"}],"harmony":"水辺","featureRatio":[0.6,0.3,0.1],"areaPatterns":[[0.6,0.3,0.1]],"theory":"水辺","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_40","name":"潮風のソーダ","family":"水辺","season":"summer","colors":[{"name":"主役","hex":"#C4C4C4"},{"name":"補助","hex":"#4499EA"},{"name":"アクセント","hex":"#FDF3B8"}],"harmony":"水辺","featureRatio":[0.5,0.3,0.2],"areaPatterns":[[0.5,0.3,0.2]],"theory":"水辺","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_41","name":"シナモンのタルト","family":"焼き菓子","season":"spring","colors":[{"name":"主役","hex":"#9B5E47"},{"name":"補助","hex":"#D7863F"},{"name":"アクセント","hex":"#FFB162"}],"harmony":"焼き菓子","featureRatio":[0.6,0.3,0.1],"areaPatterns":[[0.6,0.3,0.1]],"theory":"焼き菓子","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_42","name":"蜂蜜のタルト","family":"焼き菓子","season":"summer","colors":[{"name":"主役","hex":"#D7863F"},{"name":"補助","hex":"#FFB162"},{"name":"アクセント","hex":"#9C4E61"}],"harmony":"焼き菓子","featureRatio":[0.5,0.3,0.2],"areaPatterns":[[0.5,0.3,0.2]],"theory":"焼き菓子","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_43","name":"胡桃のタルト","family":"焼き菓子","season":"autumn","colors":[{"name":"主役","hex":"#FFB162"},{"name":"補助","hex":"#A55469"},{"name":"アクセント","hex":"#9B5E47"}],"harmony":"焼き菓子","featureRatio":[0.5,0.25,0.25],"areaPatterns":[[0.5,0.25,0.25]],"theory":"焼き菓子","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_44","name":"林檎のタルト","family":"焼き菓子","season":"winter","colors":[{"name":"主役","hex":"#A55469"},{"name":"補助","hex":"#9A6346"},{"name":"アクセント","hex":"#C99340"}],"harmony":"焼き菓子","featureRatio":[0.7,0.2,0.1],"areaPatterns":[[0.7,0.2,0.1]],"theory":"焼き菓子","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_45","name":"苺のタルト","family":"焼き菓子","season":"spring","colors":[{"name":"主役","hex":"#9A6346"},{"name":"補助","hex":"#D19F39"},{"name":"アクセント","hex":"#FDF3B8"}],"harmony":"焼き菓子","featureRatio":[0.6,0.3,0.1],"areaPatterns":[[0.6,0.3,0.1]],"theory":"焼き菓子","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_46","name":"紅茶のタルト","family":"焼き菓子","season":"summer","colors":[{"name":"主役","hex":"#FFB162"},{"name":"補助","hex":"#FDF3B8"},{"name":"アクセント","hex":"#BD6176"}],"harmony":"焼き菓子","featureRatio":[0.5,0.3,0.2],"areaPatterns":[[0.5,0.3,0.2]],"theory":"焼き菓子","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_47","name":"キャラメルのタルト","family":"焼き菓子","season":"autumn","colors":[{"name":"主役","hex":"#FDF3B8"},{"name":"補助","hex":"#BD6176"},{"name":"アクセント","hex":"#BC614D"}],"harmony":"焼き菓子","featureRatio":[0.5,0.25,0.25],"areaPatterns":[[0.5,0.25,0.25]],"theory":"焼き菓子","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_48","name":"生姜のタルト","family":"焼き菓子","season":"winter","colors":[{"name":"主役","hex":"#CA6980"},{"name":"補助","hex":"#BC614D"},{"name":"アクセント","hex":"#FFB162"}],"harmony":"焼き菓子","featureRatio":[0.7,0.2,0.1],"areaPatterns":[[0.7,0.2,0.1]],"theory":"焼き菓子","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_49","name":"栗のタルト","family":"焼き菓子","season":"spring","colors":[{"name":"主役","hex":"#BC644B"},{"name":"補助","hex":"#FFB162"},{"name":"アクセント","hex":"#FDF3B8"}],"harmony":"焼き菓子","featureRatio":[0.6,0.3,0.1],"areaPatterns":[[0.6,0.3,0.1]],"theory":"焼き菓子","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_50","name":"カカオのタルト","family":"焼き菓子","season":"summer","colors":[{"name":"主役","hex":"#FFB162"},{"name":"補助","hex":"#FDF3B8"},{"name":"アクセント","hex":"#CA6980"}],"harmony":"焼き菓子","featureRatio":[0.5,0.3,0.2],"areaPatterns":[[0.5,0.3,0.2]],"theory":"焼き菓子","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_51","name":"夕凪の窓","family":"対照色","season":"spring","colors":[{"name":"主役","hex":"#5E476C"},{"name":"補助","hex":"#D19F39"},{"name":"アクセント","hex":"#426C74"}],"harmony":"対照色","featureRatio":[0.6,0.3,0.1],"areaPatterns":[[0.6,0.3,0.1]],"theory":"対照色","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_52","name":"朝焼けの窓","family":"対照色","season":"summer","colors":[{"name":"主役","hex":"#D19F39"},{"name":"補助","hex":"#426C74"},{"name":"アクセント","hex":"#C05E4D"}],"harmony":"対照色","featureRatio":[0.5,0.3,0.2],"areaPatterns":[[0.5,0.3,0.2]],"theory":"対照色","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_53","name":"夜明けの窓","family":"対照色","season":"autumn","colors":[{"name":"主役","hex":"#426C74"},{"name":"補助","hex":"#C05E4D"},{"name":"アクセント","hex":"#5B4D7C"}],"harmony":"対照色","featureRatio":[0.5,0.25,0.25],"areaPatterns":[[0.5,0.25,0.25]],"theory":"対照色","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_54","name":"夕映えの窓","family":"対照色","season":"winter","colors":[{"name":"主役","hex":"#C05E4D"},{"name":"補助","hex":"#6A5284"},{"name":"アクセント","hex":"#CFB739"}],"harmony":"対照色","featureRatio":[0.7,0.2,0.1],"areaPatterns":[[0.7,0.2,0.1]],"theory":"対照色","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_55","name":"薄暮の窓","family":"対照色","season":"spring","colors":[{"name":"主役","hex":"#6A5284"},{"name":"補助","hex":"#CFB739"},{"name":"アクセント","hex":"#007E8C"}],"harmony":"対照色","featureRatio":[0.6,0.3,0.1],"areaPatterns":[[0.6,0.3,0.1]],"theory":"対照色","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_56","name":"宵月の窓","family":"対照色","season":"summer","colors":[{"name":"主役","hex":"#CFB739"},{"name":"補助","hex":"#188795"},{"name":"アクセント","hex":"#FB635B"}],"harmony":"対照色","featureRatio":[0.5,0.3,0.2],"areaPatterns":[[0.5,0.3,0.2]],"theory":"対照色","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_57","name":"星空の窓","family":"対照色","season":"autumn","colors":[{"name":"主役","hex":"#188795"},{"name":"補助","hex":"#FF716D"},{"name":"アクセント","hex":"#835E8C"}],"harmony":"対照色","featureRatio":[0.5,0.25,0.25],"areaPatterns":[[0.5,0.25,0.25]],"theory":"対照色","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_58","name":"黄昏の窓","family":"対照色","season":"winter","colors":[{"name":"主役","hex":"#FF7B7A"},{"name":"補助","hex":"#835E8C"},{"name":"アクセント","hex":"#E0AB35"}],"harmony":"対照色","featureRatio":[0.7,0.2,0.1],"areaPatterns":[[0.7,0.2,0.1]],"theory":"対照色","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_59","name":"木漏れ日の窓","family":"対照色","season":"spring","colors":[{"name":"主役","hex":"#835E8C"},{"name":"補助","hex":"#FFDE47"},{"name":"アクセント","hex":"#419DAA"}],"harmony":"対照色","featureRatio":[0.6,0.3,0.1],"areaPatterns":[[0.6,0.3,0.1]],"theory":"対照色","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_60","name":"初夏の窓","family":"対照色","season":"summer","colors":[{"name":"主役","hex":"#FFE35E"},{"name":"補助","hex":"#419DAA"},{"name":"アクセント","hex":"#FF998A"}],"harmony":"対照色","featureRatio":[0.5,0.3,0.2],"areaPatterns":[[0.5,0.3,0.2]],"theory":"対照色","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_61","name":"若葉の織物","family":"草木染","season":"spring","colors":[{"name":"主役","hex":"#6F7B57"},{"name":"補助","hex":"#AA774A"},{"name":"アクセント","hex":"#A7A68E"}],"harmony":"草木染","featureRatio":[0.6,0.3,0.1],"areaPatterns":[[0.6,0.3,0.1]],"theory":"草木染","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_62","name":"苔の織物","family":"草木染","season":"summer","colors":[{"name":"主役","hex":"#A77C4A"},{"name":"補助","hex":"#C6C28D"},{"name":"アクセント","hex":"#906776"}],"harmony":"草木染","featureRatio":[0.5,0.3,0.2],"areaPatterns":[[0.5,0.3,0.2]],"theory":"草木染","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_63","name":"柳の織物","family":"草木染","season":"autumn","colors":[{"name":"主役","hex":"#C6C28D"},{"name":"補助","hex":"#906776"},{"name":"アクセント","hex":"#5F815A"}],"harmony":"草木染","featureRatio":[0.5,0.25,0.25],"areaPatterns":[[0.5,0.25,0.25]],"theory":"草木染","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_64","name":"麦の織物","family":"草木染","season":"winter","colors":[{"name":"主役","hex":"#90707C"},{"name":"補助","hex":"#5F815A"},{"name":"アクセント","hex":"#A7A68E"}],"harmony":"草木染","featureRatio":[0.7,0.2,0.1],"areaPatterns":[[0.7,0.2,0.1]],"theory":"草木染","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_65","name":"青竹の織物","family":"草木染","season":"spring","colors":[{"name":"主役","hex":"#61A273"},{"name":"補助","hex":"#A7A68E"},{"name":"アクセント","hex":"#FDF3B8"}],"harmony":"草木染","featureRatio":[0.6,0.3,0.1],"areaPatterns":[[0.6,0.3,0.1]],"theory":"草木染","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_66","name":"楓の織物","family":"草木染","season":"summer","colors":[{"name":"主役","hex":"#A7A68E"},{"name":"補助","hex":"#FDF3B8"},{"name":"アクセント","hex":"#A97687"}],"harmony":"草木染","featureRatio":[0.5,0.3,0.2],"areaPatterns":[[0.5,0.3,0.2]],"theory":"草木染","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_67","name":"橄欖の織物","family":"草木染","season":"autumn","colors":[{"name":"主役","hex":"#C6C28D"},{"name":"補助","hex":"#A97687"},{"name":"アクセント","hex":"#9B9B7F"}],"harmony":"草木染","featureRatio":[0.5,0.25,0.25],"areaPatterns":[[0.5,0.25,0.25]],"theory":"草木染","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_68","name":"小枝の織物","family":"草木染","season":"winter","colors":[{"name":"主役","hex":"#B48596"},{"name":"補助","hex":"#A7A68E"},{"name":"アクセント","hex":"#C1C1C1"}],"harmony":"草木染","featureRatio":[0.7,0.2,0.1],"areaPatterns":[[0.7,0.2,0.1]],"theory":"草木染","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_69","name":"菜花の織物","family":"草木染","season":"spring","colors":[{"name":"主役","hex":"#A7A68E"},{"name":"補助","hex":"#C1C1C1"},{"name":"アクセント","hex":"#FDF3B8"}],"harmony":"草木染","featureRatio":[0.6,0.3,0.1],"areaPatterns":[[0.6,0.3,0.1]],"theory":"草木染","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_70","name":"稲穂の織物","family":"草木染","season":"summer","colors":[{"name":"主役","hex":"#C2C2AE"},{"name":"補助","hex":"#FDF3B8"},{"name":"アクセント","hex":"#9D8A92"}],"harmony":"草木染","featureRatio":[0.5,0.3,0.2],"areaPatterns":[[0.5,0.3,0.2]],"theory":"草木染","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_71","name":"翡翠の小箱","family":"宝石","season":"spring","colors":[{"name":"主役","hex":"#366C67"},{"name":"補助","hex":"#804966"},{"name":"アクセント","hex":"#A77C4A"}],"harmony":"宝石","featureRatio":[0.6,0.3,0.1],"areaPatterns":[[0.6,0.3,0.1]],"theory":"宝石","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_72","name":"瑪瑙の小箱","family":"宝石","season":"summer","colors":[{"name":"主役","hex":"#834964"},{"name":"補助","hex":"#BE8644"},{"name":"アクセント","hex":"#435177"}],"harmony":"宝石","featureRatio":[0.5,0.3,0.2],"areaPatterns":[[0.5,0.3,0.2]],"theory":"宝石","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_73","name":"琥珀の小箱","family":"宝石","season":"autumn","colors":[{"name":"主役","hex":"#BE8644"},{"name":"補助","hex":"#405688"},{"name":"アクセント","hex":"#1B8076"}],"harmony":"宝石","featureRatio":[0.5,0.25,0.25],"areaPatterns":[[0.5,0.25,0.25]],"theory":"宝石","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_74","name":"水晶の小箱","family":"宝石","season":"winter","colors":[{"name":"主役","hex":"#405688"},{"name":"補助","hex":"#1B8076"},{"name":"アクセント","hex":"#854D6A"}],"harmony":"宝石","featureRatio":[0.7,0.2,0.1],"areaPatterns":[[0.7,0.2,0.1]],"theory":"宝石","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_75","name":"柘榴石の小箱","family":"宝石","season":"spring","colors":[{"name":"主役","hex":"#208379"},{"name":"補助","hex":"#905575"},{"name":"アクセント","hex":"#C99340"}],"harmony":"宝石","featureRatio":[0.6,0.3,0.1],"areaPatterns":[[0.6,0.3,0.1]],"theory":"宝石","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_76","name":"蛍石の小箱","family":"宝石","season":"summer","colors":[{"name":"主役","hex":"#905575"},{"name":"補助","hex":"#C99340"},{"name":"アクセント","hex":"#5B5999"}],"harmony":"宝石","featureRatio":[0.5,0.3,0.2],"areaPatterns":[[0.5,0.3,0.2]],"theory":"宝石","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_77","name":"真珠の小箱","family":"宝石","season":"autumn","colors":[{"name":"主役","hex":"#C99340"},{"name":"補助","hex":"#575EA3"},{"name":"アクセント","hex":"#2D8B82"}],"harmony":"宝石","featureRatio":[0.5,0.25,0.25],"areaPatterns":[[0.5,0.25,0.25]],"theory":"宝石","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_78","name":"藍玉の小箱","family":"宝石","season":"winter","colors":[{"name":"主役","hex":"#575EA3"},{"name":"補助","hex":"#298C8C"},{"name":"アクセント","hex":"#A66484"}],"harmony":"宝石","featureRatio":[0.7,0.2,0.1],"areaPatterns":[[0.7,0.2,0.1]],"theory":"宝石","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_79","name":"紅玉の小箱","family":"宝石","season":"spring","colors":[{"name":"主役","hex":"#499E95"},{"name":"補助","hex":"#A66484"},{"name":"アクセント","hex":"#D19F39"}],"harmony":"宝石","featureRatio":[0.6,0.3,0.1],"areaPatterns":[[0.6,0.3,0.1]],"theory":"宝石","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_80","name":"黒曜石の小箱","family":"宝石","season":"summer","colors":[{"name":"主役","hex":"#B36F91"},{"name":"補助","hex":"#C6C28D"},{"name":"アクセント","hex":"#4770C1"}],"harmony":"宝石","featureRatio":[0.5,0.3,0.2],"areaPatterns":[[0.5,0.3,0.2]],"theory":"宝石","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_81","name":"便箋のアトリエ","family":"墨と差し色","season":"spring","colors":[{"name":"主役","hex":"#433C45"},{"name":"補助","hex":"#A0A0A0"},{"name":"アクセント","hex":"#C2C2AE"}],"harmony":"墨と差し色","featureRatio":[0.6,0.3,0.1],"areaPatterns":[[0.6,0.3,0.1]],"theory":"墨と差し色","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_82","name":"栞のアトリエ","family":"墨と差し色","season":"summer","colors":[{"name":"主役","hex":"#A4A4A4"},{"name":"補助","hex":"#C2C2AE"},{"name":"アクセント","hex":"#AB5264"}],"harmony":"墨と差し色","featureRatio":[0.5,0.3,0.2],"areaPatterns":[[0.5,0.3,0.2]],"theory":"墨と差し色","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_83","name":"切手のアトリエ","family":"墨と差し色","season":"autumn","colors":[{"name":"主役","hex":"#C4C4C4"},{"name":"補助","hex":"#AB5264"},{"name":"アクセント","hex":"#3C3D43"}],"harmony":"墨と差し色","featureRatio":[0.5,0.25,0.25],"areaPatterns":[[0.5,0.25,0.25]],"theory":"墨と差し色","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_84","name":"封筒のアトリエ","family":"墨と差し色","season":"winter","colors":[{"name":"主役","hex":"#B35768"},{"name":"補助","hex":"#3E4754"},{"name":"アクセント","hex":"#AEAEAE"}],"harmony":"墨と差し色","featureRatio":[0.7,0.2,0.1],"areaPatterns":[[0.7,0.2,0.1]],"theory":"墨と差し色","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_85","name":"版画のアトリエ","family":"墨と差し色","season":"spring","colors":[{"name":"主役","hex":"#3E4754"},{"name":"補助","hex":"#C2C2AE"},{"name":"アクセント","hex":"#FDF3B8"}],"harmony":"墨と差し色","featureRatio":[0.6,0.3,0.1],"areaPatterns":[[0.6,0.3,0.1]],"theory":"墨と差し色","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_86","name":"銀筆のアトリエ","family":"墨と差し色","season":"summer","colors":[{"name":"主役","hex":"#C2C2AE"},{"name":"補助","hex":"#FDF3B8"},{"name":"アクセント","hex":"#BD6176"}],"harmony":"墨と差し色","featureRatio":[0.5,0.3,0.2],"areaPatterns":[[0.5,0.3,0.2]],"theory":"墨と差し色","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_87","name":"手帳のアトリエ","family":"墨と差し色","season":"autumn","colors":[{"name":"主役","hex":"#C2C2AE"},{"name":"補助","hex":"#CA6980"},{"name":"アクセント","hex":"#564258"}],"harmony":"墨と差し色","featureRatio":[0.5,0.25,0.25],"areaPatterns":[[0.5,0.25,0.25]],"theory":"墨と差し色","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_88","name":"羽根ペンのアトリエ","family":"墨と差し色","season":"winter","colors":[{"name":"主役","hex":"#CA6980"},{"name":"補助","hex":"#685567"},{"name":"アクセント","hex":"#C4C4C4"}],"harmony":"墨と差し色","featureRatio":[0.7,0.2,0.1],"areaPatterns":[[0.7,0.2,0.1]],"theory":"墨と差し色","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_89","name":"素描のアトリエ","family":"墨と差し色","season":"spring","colors":[{"name":"主役","hex":"#685567"},{"name":"補助","hex":"#C4C4C4"},{"name":"アクセント","hex":"#FDF3B8"}],"harmony":"墨と差し色","featureRatio":[0.6,0.3,0.1],"areaPatterns":[[0.6,0.3,0.1]],"theory":"墨と差し色","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_90","name":"影絵のアトリエ","family":"墨と差し色","season":"summer","colors":[{"name":"主役","hex":"#C4C4C4"},{"name":"補助","hex":"#FDF3B8"},{"name":"アクセント","hex":"#D8859B"}],"harmony":"墨と差し色","featureRatio":[0.5,0.3,0.2],"areaPatterns":[[0.5,0.3,0.2]],"theory":"墨と差し色","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_91","name":"雛祭の飾り","family":"四季の祭","season":"spring","colors":[{"name":"主役","hex":"#9D4854"},{"name":"補助","hex":"#C99340"},{"name":"アクセント","hex":"#3C7571"}],"harmony":"四季の祭","featureRatio":[0.6,0.3,0.1],"areaPatterns":[[0.6,0.3,0.1]],"theory":"四季の祭","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_92","name":"七夕の飾り","family":"四季の祭","season":"summer","colors":[{"name":"主役","hex":"#C99340"},{"name":"補助","hex":"#5B7C5D"},{"name":"アクセント","hex":"#937EB0"}],"harmony":"四季の祭","featureRatio":[0.5,0.3,0.2],"areaPatterns":[[0.5,0.3,0.2]],"theory":"四季の祭","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_93","name":"花火の飾り","family":"四季の祭","season":"autumn","colors":[{"name":"主役","hex":"#5B7C5D"},{"name":"補助","hex":"#937EB0"},{"name":"アクセント","hex":"#AA505F"}],"harmony":"四季の祭","featureRatio":[0.5,0.25,0.25],"areaPatterns":[[0.5,0.25,0.25]],"theory":"四季の祭","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_94","name":"十五夜の飾り","family":"四季の祭","season":"winter","colors":[{"name":"主役","hex":"#937EB0"},{"name":"補助","hex":"#AE5463"},{"name":"アクセント","hex":"#C6C28D"}],"harmony":"四季の祭","featureRatio":[0.7,0.2,0.1],"areaPatterns":[[0.7,0.2,0.1]],"theory":"四季の祭","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_95","name":"夏祭の飾り","family":"四季の祭","season":"spring","colors":[{"name":"主役","hex":"#B35768"},{"name":"補助","hex":"#C6C28D"},{"name":"アクセント","hex":"#449884"}],"harmony":"四季の祭","featureRatio":[0.6,0.3,0.1],"areaPatterns":[[0.6,0.3,0.1]],"theory":"四季の祭","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_96","name":"雪祭の飾り","family":"四季の祭","season":"summer","colors":[{"name":"主役","hex":"#C6C28D"},{"name":"補助","hex":"#54A18B"},{"name":"アクセント","hex":"#A785B2"}],"harmony":"四季の祭","featureRatio":[0.5,0.3,0.2],"areaPatterns":[[0.5,0.3,0.2]],"theory":"四季の祭","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_97","name":"収穫祭の飾り","family":"四季の祭","season":"autumn","colors":[{"name":"主役","hex":"#54A18B"},{"name":"補助","hex":"#A785B2"},{"name":"アクセント","hex":"#C15B6C"}],"harmony":"四季の祭","featureRatio":[0.5,0.25,0.25],"areaPatterns":[[0.5,0.25,0.25]],"theory":"四季の祭","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_98","name":"春分の飾り","family":"四季の祭","season":"winter","colors":[{"name":"主役","hex":"#9B91C1"},{"name":"補助","hex":"#CA6980"},{"name":"アクセント","hex":"#C6C28D"}],"harmony":"四季の祭","featureRatio":[0.7,0.2,0.1],"areaPatterns":[[0.7,0.2,0.1]],"theory":"四季の祭","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_99","name":"冬至の飾り","family":"四季の祭","season":"spring","colors":[{"name":"主役","hex":"#CA6980"},{"name":"補助","hex":"#FFF0A3"},{"name":"アクセント","hex":"#6EB4A3"}],"harmony":"四季の祭","featureRatio":[0.6,0.3,0.1],"areaPatterns":[[0.6,0.3,0.1]],"theory":"四季の祭","hint":"三つの色を好きな場所に。","evaluation":8},{"id":"atelier_100","name":"灯祭の飾り","family":"四季の祭","season":"summer","colors":[{"name":"主役","hex":"#FFF0A3"},{"name":"補助","hex":"#6EB4A3"},{"name":"アクセント","hex":"#9B91C1"}],"harmony":"四季の祭","featureRatio":[0.5,0.3,0.2],"areaPatterns":[[0.5,0.3,0.2]],"theory":"四季の祭","hint":"三つの色を好きな場所に。","evaluation":8}]');function sc(i,e){let t=e>>>0;const n=i.slice();for(let s=n.length-1;s>0;s--){t=Math.imul(t,1664525)+1013904223>>>0;const r=Math.floor(t/4294967296*(s+1));[n[s],n[r]]=[n[r],n[s]]}return n}const Bc=Tn.map(i=>i.colors.map(e=>Di(Zs(e.hex)))),ha=new Map;function mh(i,e){const t=i*1e3+e;if(ha.has(t))return ha.get(t);const n=Bc[i],s=Bc[e],r=n.map(o=>s.map(c=>zs(o,c))),a=r[0][0]>=10&&[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]].every(o=>o.reduce((c,l,d)=>c+r[d][l],0)>=36);return ha.set(t,a),a}function xh(i,e=[]){const t=sc(Tn.map((r,a)=>a),i),n=[],s=t.filter(r=>e.includes(Tn[r].family));for(let r=0;r<5;r++){const a=(r%2===0?[...s,...t]:t).find(o=>!n.some(c=>Tn[c].family===Tn[o].family)&&(!r||mh(n[r-1],o)));if(a===void 0)throw Error("配色候補が不足しています");n.push(a)}return n}function _d(i,e,t){const n=t.colors.map(u=>Di(Zs(u.hex))),s=[0,0,0],r=[0,0,0],a=[...i,[1,1,1]],o=[...e,Math.max(0,1-e.reduce((u,h)=>u+h,0))];a.forEach((u,h)=>{const f=Di(u),x=n.map(S=>zs(f,S)),g=Math.min(...x),m=x.indexOf(g);if(g>=25)return;const p=Math.max(0,(g-2)/23);s[m]+=o[h],r[m]+=o[h]*(1-p*p*(3-2*p))});const c=r.reduce((u,h,f)=>u+h/Math.max(t.featureRatio[f],s[f]),0)/3,l=Math.max(0,1-(s.reduce((u,h,f)=>u+Math.abs(h-t.featureRatio[f]),0)+Math.max(0,1-s.reduce((u,h)=>u+h,0)))/2),d=c*(.75+.25*l);return{assigned:s,quality:r,c,design:l,areas:e,discovered:!1,weight:.012+.64*d**2}}function gh(i,e,t){if(!i.assigned)return null;if(!e.some(r=>r>0))return{code:"unpainted",text:"白い素地を生かした一作だね。次はどんな色になるかな。"};const n=i.assigned,s=n.reduce((r,a,o)=>a<n[r]?o:r,0);return n.every(r=>r<.04)?{code:"unmatched",text:"次の号では、見本と並べた色も見てみたいな。"}:n[s]<.05?{code:"small",index:s,text:t[s]+"に近い色も、もう少し見てみたいな。"}:i.c>.8&&i.design>.8?{code:"harmony",text:"この三つの色、並んだときの表情が好き！"}:i.design<.75?{code:"placement",text:"次は差し色の場所を変えた作品も見てみたいな。"}:{code:"mixed",text:i.c>.65?"表紙で見た色だ。手に取るとまたかわいいね。":"今度は誌面と作品を並べて眺めてみたいな。"}}const _h=[{id:"trend",weight:40,preference:"color",comments:["流行の色に近いね。","色味が少し違うかな。"]},{id:"design",weight:25,preference:"layout",comments:["差し色が素敵！","色の配置が少し気になる。"]},{id:"product",weight:20,preference:"product",comments:["これを探していたの！"]},{id:"season",weight:15,preference:"theme",comments:["今の季節にぴったり。"]}],fa={items:_h},vh=JSON.parse('[{"id":"paw","name":"肉球スクイーズ","category":"squishy","price":1200,"unlockCost":0,"starter":true,"regions":[{"id":"body","name":"本体","area":0.6,"source":"body"},{"id":"pads","name":"手のひら","area":0.18,"source":"pads","pieces":[0]},{"id":"toe0","name":"左の指","area":0.045,"source":"pads","pieces":[1]},{"id":"toe1","name":"左中の指","area":0.045,"source":"pads","pieces":[2]},{"id":"toe2","name":"右中の指","area":0.045,"source":"pads","pieces":[3]},{"id":"toe3","name":"右の指","area":0.045,"source":"pads","pieces":[4]},{"id":"charm","name":"リボン","area":0.04,"source":"charm"}],"assetPath":"assets/products/paw/model.glb","assetVersion":8,"thumbnailRef":"assets/products/paw/thumb.webp","boundingBox":[[-0.10000000149011612,0,-0.042670466005802155],[0.10000000149011612,0.19883376359939575,0.042670466005802155]],"qaRef":"reports/views/paw.png","camera":{"yaw":-0.38,"pitch":0.32},"baseMaterial":"clay","roughness":0.73},{"id":"souffle","name":"スフレスクイーズ","category":"squishy","price":1200,"unlockCost":0,"starter":true,"regions":[{"id":"cake","name":"生地","area":0.55,"source":"cake"},{"id":"cream","name":"クリーム","area":0.26,"source":"cream"},{"id":"top","name":"大粒のベリー","area":0.065,"source":"top","pieces":[0]},{"id":"berry","name":"小粒のベリー","area":0.045,"source":"top","pieces":[1]},{"id":"seal","name":"飾りチョコ","area":0.08,"source":null,"ovals":[[0,-0.08,0.68,0.15,0.16,0.045]]}],"assetPath":"assets/products/souffle/model.glb","assetVersion":8,"thumbnailRef":"assets/products/souffle/thumb.webp","boundingBox":[[-0.10000000149011612,0,-0.10000000149011612],[0.10000000149011612,0.16712328791618347,0.10000000149011612]],"qaRef":"reports/views/souffle.png","camera":{"yaw":-0.38,"pitch":0.32},"baseMaterial":"clay","roughness":0.73},{"id":"mug","name":"マグカップ","category":"ceramic","price":1200,"unlockCost":0,"starter":true,"regions":[{"id":"body","name":"カップ","area":0.63,"source":"body"},{"id":"handle","name":"持ち手","area":0.14,"source":"handle"},{"id":"band","name":"裾のライン","area":0.105,"source":"band"},{"id":"petals","name":"花びら","area":0.095,"source":null,"ovals":[[0,0.19,0.635,0.12,0.14,0.045],[-0.125,0.09,0.62,0.13,0.1,0.052],[0.12,0.09,0.62,0.13,0.1,0.052],[-0.073,-0.018,0.625,0.1,0.11,0.052],[0.073,-0.018,0.625,0.1,0.11,0.052]]},{"id":"flower","name":"花芯","area":0.03,"source":null,"ovals":[[0,0.09,0.683,0.072,0.073,0.035]]}],"assetPath":"assets/products/mug/model.glb","wideScale":1.31,"assetVersion":8,"thumbnailRef":"assets/products/mug/thumb.webp","boundingBox":[[-0.10000000149011612,0,-0.07795174419879913],[0.10000000149011612,0.1533200740814209,0.07795174419879913]],"qaRef":"reports/views/mug.png","camera":{"yaw":-0.38,"pitch":0.32},"baseMaterial":"clay","roughness":0.32},{"id":"mochi","name":"お餅スクイーズ","category":"squishy","price":1200,"unlockCost":4000,"starter":true,"regions":[{"id":"body","name":"お餅","area":0.63,"source":"body"},{"id":"swirl","name":"ねり模様","area":0.22,"source":"swirl"},{"id":"star","name":"花飾り","area":0.07,"source":"star"},{"id":"leafL","name":"左の葉","area":0.04,"source":null,"ovals":[[-0.15,-0.08,0.635,0.13,0.07,0.04,-0.4]]},{"id":"leafR","name":"右の葉","area":0.04,"source":null,"ovals":[[0.1,-0.08,0.64,0.13,0.07,0.04,0.4]]}],"assetPath":"assets/products/mochi/model.glb","assetVersion":8,"thumbnailRef":"assets/products/mochi/thumb.webp","boundingBox":[[-0.10000000149011612,0,-0.08749999850988388],[0.10000000149011612,0.1697368323802948,0.08749999850988388]],"qaRef":"reports/views/mochi.png","camera":{"yaw":-0.38,"pitch":0.32},"baseMaterial":"clay","roughness":0.73},{"id":"cake","name":"ケーキスクイーズ","category":"squishy","price":1200,"unlockCost":6000,"starter":false,"regions":[{"id":"base","name":"スポンジ","area":0.48,"source":"base"},{"id":"icing","name":"上がけ","area":0.2,"source":"icing","pieces":[0]},{"id":"piping","name":"絞りクリーム","area":0.17,"source":"icing","pieces":[1,2,3,4,5,6,7,8,9,10,11,12]},{"id":"fruit","name":"左の果実","area":0.05,"source":"fruit","pieces":[0]},{"id":"fruit1","name":"中央の果実","area":0.05,"source":"fruit","pieces":[1]},{"id":"fruit2","name":"右の果実","area":0.05,"source":"fruit","pieces":[2]}],"assetPath":"assets/products/cake/model.glb","assetVersion":8,"thumbnailRef":"assets/products/cake/thumb.webp","boundingBox":[[-0.10000000149011612,0,-0.10000000149011612],[0.10000000149011612,0.16291390359401703,0.10000000149011612]],"qaRef":"reports/views/cake.png","camera":{"yaw":-0.38,"pitch":0.32},"baseMaterial":"clay","roughness":0.73},{"id":"bear","name":"クマスクイーズ","category":"squishy","price":1200,"unlockCost":8000,"starter":true,"regions":[{"id":"body","name":"胴体","area":0.35,"source":"body","pieces":[0]},{"id":"head","name":"顔","area":0.315,"source":"body","pieces":[1]},{"id":"ears","name":"両耳","area":0.09,"source":"ears","pieces":[0,1]},{"id":"feet","name":"両足","area":0.09,"source":"ears","pieces":[2,3]},{"id":"nose","name":"口もと","area":0.055,"source":"ears","pieces":[4]},{"id":"ribbon","name":"蝶ネクタイ","area":0.085,"source":"ribbon"},{"id":"eyes","name":"瞳と鼻先","area":0.015,"source":"eyes","ovals":[[-0.18,0.51,0.322,0.06,0.068,0.034],[0.18,0.51,0.322,0.06,0.068,0.034],[0,0.37,0.392,0.07,0.046,0.032]]}],"assetPath":"assets/products/bear/model.glb","assetVersion":8,"thumbnailRef":"assets/products/bear/thumb.webp","boundingBox":[[-0.06514285504817963,0,-0.051428571343421936],[0.06514285504817963,0.20000000298023224,0.051428571343421936]],"qaRef":"reports/views/bear.png","camera":{"yaw":-0.38,"pitch":0.32},"baseMaterial":"clay","roughness":0.73},{"id":"bag","name":"ミニバッグ","category":"fashion","price":1200,"unlockCost":12000,"starter":false,"regions":[{"id":"body","name":"バッグ本体","area":0.51,"source":"body"},{"id":"flap","name":"かぶせ","area":0.24,"source":"flap","pieces":[0]},{"id":"handle","name":"持ち手","area":0.12,"source":"flap","pieces":[1]},{"id":"clasp","name":"留め具","area":0.075,"source":"clasp"},{"id":"studs","name":"飾りボタン","area":0.055,"source":null,"ovals":[[-0.43,-0.07,0.3,0.065,0.065,0.04],[0.43,-0.07,0.3,0.065,0.065,0.04]]}],"assetPath":"assets/products/bag/model.glb","assetVersion":8,"thumbnailRef":"assets/products/bag/thumb.webp","boundingBox":[[-0.10000000149011612,0,-0.041233766824007034],[0.10000000149011612,0.1824675351381302,0.041233766824007034]],"qaRef":"reports/views/bag.png","camera":{"yaw":-0.38,"pitch":0.32},"baseMaterial":"clay","roughness":0.73},{"id":"pendant","name":"ハートペンダント","category":"accessory","price":1200,"unlockCost":9000,"starter":false,"regions":[{"id":"body","name":"台座","area":0.46,"source":"body"},{"id":"rim","name":"縁飾り","area":0.27,"source":"rim","pieces":[0]},{"id":"loop","name":"吊り環","area":0.07,"source":"rim","pieces":[1]},{"id":"inlay","name":"ハート","area":0.14,"source":"inlay"},{"id":"gems","name":"飾り石","area":0.06,"source":null,"ovals":[[-0.37,0.17,0.23,0.08,0.08,0.047],[0.37,0.17,0.23,0.08,0.08,0.047]]}],"assetPath":"assets/products/pendant/model.glb","assetVersion":8,"thumbnailRef":"assets/products/pendant/thumb.webp","boundingBox":[[-0.10000000149011612,0,-0.03231707215309143],[0.10000000149011612,0.1823170781135559,0.03231707215309143]],"qaRef":"reports/views/pendant.png","camera":{"yaw":-0.38,"pitch":0.32},"baseMaterial":"clay","roughness":0.73},{"id":"donut","name":"花糖ドーナツ","category":"sweets","price":1200,"unlockCost":0,"starter":true,"assetVersion":8,"assetPath":"assets/products/donut/model.glb","regions":[{"id":"dough","name":"生地","source":"dough","area":0.5416343025834838},{"id":"icing","name":"糖衣","source":"icing","area":0.43891055273746743},{"id":"pearls","name":"砂糖粒","source":"pearls","area":0.019455144679048804}],"thumbnailRef":"assets/products/donut/thumb.webp","boundingBox":[[-0.10000000149011612,0,-0.10000000149011612],[0.10000000149011612,0.07968609780073166,0.10000000149011612]],"qaRef":"reports/views/donut.png","camera":{"yaw":-0.38,"pitch":0.32},"baseMaterial":"clay","roughness":0.73},{"id":"star","name":"流れ星のチャーム","category":"fantasy","price":1200,"unlockCost":0,"starter":true,"assetVersion":8,"assetPath":"assets/products/star/model.glb","regions":[{"id":"body","name":"星","source":"body","area":0.9102556090516825},{"id":"loop","name":"吊り輪","source":"loop","area":0.027262191078991593},{"id":"center","name":"中央の石","source":"center","area":0.06248219986932579}],"thumbnailRef":"assets/products/star/thumb.webp","boundingBox":[[-0.10000000149011612,0,-0.024366118013858795],[0.10000000149011612,0.19964249432086945,0.024366118013858795]],"qaRef":"reports/views/star.png","camera":{"yaw":-0.38,"pitch":0.32},"baseMaterial":"clay","roughness":0.73},{"id":"rabbit","name":"月見うさぎ","category":"animal","price":1200,"unlockCost":0,"starter":true,"assetVersion":8,"assetPath":"assets/products/rabbit/model.glb","regions":[{"id":"body","name":"からだ","source":"body","area":0.6312789578781471},{"id":"ears","name":"耳","source":"ears","area":0.2817649315251138},{"id":"face","name":"瞳","source":"face","area":0.013370979044886403},{"id":"tail","name":"しっぽ","source":"tail","area":0.07358513155185283}],"thumbnailRef":"assets/products/rabbit/thumb.webp","boundingBox":[[-0.06329444795846939,0,-0.05964183062314987],[0.06329444795846939,0.20000000298023224,0.05964183062314987]],"qaRef":"reports/views/rabbit.png","camera":{"yaw":-0.38,"pitch":0.32},"baseMaterial":"clay","roughness":0.73},{"id":"cat","name":"おすわり猫","category":"animal","price":1200,"unlockCost":9600,"starter":false,"assetVersion":8,"assetPath":"assets/products/cat/model.glb","regions":[{"id":"body","name":"からだ","source":"body","area":0.7249131999289141},{"id":"ears","name":"耳","source":"ears","area":0.17932500109853636},{"id":"tail","name":"しっぽ","source":"tail","area":0.08627530367116812},{"id":"face","name":"瞳","source":"face","area":0.009486495301381462}],"thumbnailRef":"assets/products/cat/thumb.webp","boundingBox":[[-0.0858849436044693,0,-0.051941752433776855],[0.0858849436044693,0.20000000298023224,0.051941752433776855]],"qaRef":"reports/views/cat.png","camera":{"yaw":-0.38,"pitch":0.32},"baseMaterial":"clay","roughness":0.73},{"id":"chick","name":"たまごひよこ","category":"animal","price":1200,"unlockCost":3600,"starter":false,"assetVersion":8,"assetPath":"assets/products/chick/model.glb","regions":[{"id":"body","name":"たまご","source":"body","area":0.678389279070696},{"id":"wings","name":"翼","source":"wings","area":0.25417521237978613},{"id":"beak","name":"くちばし","source":"beak","area":0.021699619767562277},{"id":"eyes","name":"瞳","source":"eyes","area":0.012288005218808042},{"id":"tuft","name":"羽毛","source":"tuft","area":0.03344788356314751}],"thumbnailRef":"assets/products/chick/thumb.webp","boundingBox":[[-0.08914165198802948,0,-0.07096666842699051],[0.08914165198802948,0.19999998807907104,0.07096666842699051]],"qaRef":"reports/views/chick.png","camera":{"yaw":-0.38,"pitch":0.32},"baseMaterial":"clay","roughness":0.73},{"id":"seal","name":"お昼寝あざらし","category":"animal","price":1200,"unlockCost":4800,"starter":false,"assetVersion":8,"assetPath":"assets/products/seal/model.glb","regions":[{"id":"body","name":"からだ","source":"body","area":0.7795550288888379},{"id":"flippers","name":"ひれ","source":"flippers","area":0.2015370753819972},{"id":"face","name":"瞳","source":"face","area":0.00997520177027258},{"id":"nose","name":"鼻","source":"nose","area":0.00893269395889235}],"thumbnailRef":"assets/products/seal/thumb.webp","boundingBox":[[-0.10000000149011612,0,-0.056186944246292114],[0.10000000149011612,0.10922320932149887,0.056186944246292114]],"qaRef":"reports/views/seal.png","camera":{"yaw":-0.38,"pitch":0.32},"baseMaterial":"clay","roughness":0.73},{"id":"panda","name":"笹の子パンダ","category":"animal","price":1200,"unlockCost":6000,"starter":false,"assetVersion":8,"assetPath":"assets/products/panda/model.glb","regions":[{"id":"body","name":"からだ","source":"body","area":0.7439036355035835},{"id":"ears","name":"耳","source":"ears","area":0.10260891044945056},{"id":"patch","name":"目のふち","source":"patch","area":0.04744017352016011},{"id":"paws","name":"足","source":"paws","area":0.10604728052680591}],"thumbnailRef":"assets/products/panda/thumb.webp","boundingBox":[[-0.06979166716337204,0,-0.0494791641831398],[0.06979166716337204,0.20000000298023224,0.0494791641831398]],"qaRef":"reports/views/panda.png","camera":{"yaw":-0.38,"pitch":0.32},"baseMaterial":"clay","roughness":0.73},{"id":"macaron","name":"リボンマカロン","category":"sweets","price":1200,"unlockCost":7200,"starter":false,"assetVersion":8,"assetPath":"assets/products/macaron/model.glb","regions":[{"id":"shell","name":"コック","source":"shell","area":0.6768046539984437},{"id":"cream","name":"クリーム","source":"cream","area":0.29172464844994755},{"id":"bow","name":"リボン","source":"bow","area":0.031470697551608556}],"thumbnailRef":"assets/products/macaron/thumb.webp","boundingBox":[[-0.10000000149011612,0,-0.10000000149011612],[0.10000000149011612,0.13379256427288055,0.10000000149011612]],"qaRef":"reports/views/macaron.png","camera":{"yaw":-0.38,"pitch":0.32},"baseMaterial":"clay","roughness":0.73},{"id":"cupcake","name":"花咲くカップケーキ","category":"sweets","price":1200,"unlockCost":8400,"starter":false,"assetVersion":8,"assetPath":"assets/products/cupcake/model.glb","regions":[{"id":"cup","name":"カップ","source":"cup","area":0.29248343263274046},{"id":"ribs","name":"ひだ","source":"ribs","area":0.18478606743925707},{"id":"cream","name":"クリーム","source":"cream","area":0.48192310524091914},{"id":"fruit","name":"果実","source":"fruit","area":0.04080739468708322}],"thumbnailRef":"assets/products/cupcake/thumb.webp","boundingBox":[[-0.088590607047081,0,-0.088590607047081],[0.088590607047081,0.20000000298023224,0.088590607047081]],"qaRef":"reports/views/cupcake.png","camera":{"yaw":-0.38,"pitch":0.32},"baseMaterial":"clay","roughness":0.73},{"id":"ice","name":"ダブルアイス","category":"sweets","price":1200,"unlockCost":9600,"starter":false,"assetVersion":8,"assetPath":"assets/products/ice/model.glb","regions":[{"id":"cone","name":"コーン","source":"cone","area":0.2675139734618648},{"id":"lower","name":"下のアイス","source":"lower","area":0.39077420434441923},{"id":"upper","name":"上のアイス","source":"upper","area":0.23384128141345803},{"id":"rim","name":"ふち","source":"rim","area":0.10787054078025798}],"thumbnailRef":"assets/products/ice/thumb.webp","boundingBox":[[-0.049417246133089066,0,-0.049417246133089066],[0.049417246133089066,0.20000000298023224,0.049417246133089066]],"qaRef":"reports/views/ice.png","camera":{"yaw":-0.38,"pitch":0.32},"baseMaterial":"clay","roughness":0.73},{"id":"pudding","name":"さくらんぼプリン","category":"sweets","price":1200,"unlockCost":3600,"starter":false,"assetVersion":8,"assetPath":"assets/products/pudding/model.glb","regions":[{"id":"custard","name":"プリン","source":"custard","area":0.6760016670433168},{"id":"syrup","name":"カラメル","source":"syrup","area":0.2752875517254946},{"id":"cherry","name":"果実","source":"cherry","area":0.04405875079159541},{"id":"stem","name":"軸","source":"stem","area":0.0046520304395932235}],"thumbnailRef":"assets/products/pudding/thumb.webp","boundingBox":[[-0.10000000149011612,0,-0.10000000149011612],[0.10000000149011612,0.1806669682264328,0.10000000149011612]],"qaRef":"reports/views/pudding.png","camera":{"yaw":-0.38,"pitch":0.32},"baseMaterial":"clay","roughness":0.73},{"id":"teapot","name":"木の実の茶器","category":"goods","price":1200,"unlockCost":4800,"starter":false,"assetVersion":8,"assetPath":"assets/products/teapot/model.glb","regions":[{"id":"pot","name":"胴","source":"pot","area":0.6151859417643067},{"id":"spout","name":"注ぎ口","source":"spout","area":0.07404565501797929},{"id":"handle","name":"取っ手","source":"handle","area":0.12198593433793568},{"id":"lid","name":"ふた","source":"lid","area":0.18878246887977823}],"thumbnailRef":"assets/products/teapot/thumb.webp","boundingBox":[[-0.10000000149011612,0,-0.058141570538282394],[0.10000000149011612,0.1336236149072647,0.058141570538282394]],"qaRef":"reports/views/teapot.png","camera":{"yaw":-0.38,"pitch":0.32},"baseMaterial":"clay","roughness":0.73},{"id":"perfume","name":"しずく香水瓶","category":"goods","price":1200,"unlockCost":6000,"starter":false,"assetVersion":8,"assetPath":"assets/products/perfume/model.glb","regions":[{"id":"glass","name":"瓶","source":"glass","area":0.674397849358639},{"id":"neck","name":"首","source":"neck","area":0.12862189350977515},{"id":"stopper","name":"栓","source":"stopper","area":0.13038625832635717},{"id":"tag","name":"ラベル","source":"tag","area":0.06659399880522858}],"thumbnailRef":"assets/products/perfume/thumb.webp","boundingBox":[[-0.05810055881738663,0,-0.03743016719818115],[0.05810055881738663,0.20000000298023224,0.03743016719818115]],"qaRef":"reports/views/perfume.png","camera":{"yaw":-0.38,"pitch":0.32},"baseMaterial":"clay","roughness":0.73},{"id":"jewelbox","name":"ひみつの宝石箱","category":"goods","price":1200,"unlockCost":7200,"starter":false,"assetVersion":8,"assetPath":"assets/products/jewelbox/model.glb","regions":[{"id":"case","name":"箱","source":"case","area":0.5341041543802163},{"id":"lid","name":"ふた","source":"lid","area":0.42125228688096167},{"id":"clasp","name":"留め金","source":"clasp","area":0.01321863824152139},{"id":"gem","name":"宝石","source":"gem","area":0.03142492049730062}],"thumbnailRef":"assets/products/jewelbox/thumb.webp","boundingBox":[[-0.10000000149011612,0,-0.0736842080950737],[0.10000000149011612,0.1463157832622528,0.0736842080950737]],"qaRef":"reports/views/jewelbox.png","camera":{"yaw":-0.38,"pitch":0.32},"baseMaterial":"clay","roughness":0.73},{"id":"vase","name":"ひと枝の花瓶","category":"goods","price":1200,"unlockCost":8400,"starter":false,"assetVersion":8,"assetPath":"assets/products/vase/model.glb","regions":[{"id":"vase","name":"器","source":"vase","area":0.8264928813263107},{"id":"base","name":"高台","source":"base","area":0.12679366952102517},{"id":"band","name":"首飾り","source":"band","area":0.046713449152664115}],"thumbnailRef":"assets/products/vase/thumb.webp","boundingBox":[[-0.08260869234800339,0,-0.08260869234800339],[0.08260869234800339,0.20000000298023224,0.08260869234800339]],"qaRef":"reports/views/vase.png","camera":{"yaw":-0.38,"pitch":0.32},"baseMaterial":"clay","roughness":0.73},{"id":"key","name":"小鳥の鍵","category":"goods","price":1200,"unlockCost":9600,"starter":false,"assetVersion":8,"assetPath":"assets/products/key/model.glb","regions":[{"id":"loop","name":"輪","source":"loop","area":0.4921553877588849},{"id":"shaft","name":"軸","source":"shaft","area":0.1935385009432624},{"id":"teeth","name":"歯","source":"teeth","area":0.3143061112978528}],"thumbnailRef":"assets/products/key/thumb.webp","boundingBox":[[-0.05098039284348488,0,-0.014379085041582584],[0.05098039284348488,0.20000000298023224,0.014379085041582584]],"qaRef":"reports/views/key.png","camera":{"yaw":-0.38,"pitch":0.32},"baseMaterial":"clay","roughness":0.73},{"id":"moon","name":"三日月の飾り","category":"fantasy","price":1200,"unlockCost":3600,"starter":false,"assetVersion":8,"assetPath":"assets/products/moon/model.glb","regions":[{"id":"crescent","name":"月","source":"crescent","area":0.934768892601432},{"id":"bead","name":"光の粒","source":"bead","area":0.03362229504529757},{"id":"loop","name":"吊り輪","source":"loop","area":0.03160881235327036}],"thumbnailRef":"assets/products/moon/thumb.webp","boundingBox":[[-0.08338369429111481,0,-0.0244145430624485],[0.08338369429111481,0.20000000298023224,0.0244145430624485]],"qaRef":"reports/views/moon.png","camera":{"yaw":-0.38,"pitch":0.32},"baseMaterial":"clay","roughness":0.73},{"id":"cloud","name":"雨あがり雲","category":"fantasy","price":1200,"unlockCost":4800,"starter":false,"assetVersion":8,"assetPath":"assets/products/cloud/model.glb","regions":[{"id":"body","name":"雲","source":"body","area":0.9374947414793567},{"id":"rain","name":"雨粒","source":"rain","area":0.04974628263682464},{"id":"eyes","name":"瞳","source":"eyes","area":0.012758975883818696}],"thumbnailRef":"assets/products/cloud/thumb.webp","boundingBox":[[-0.10000000149011612,0,-0.045827921479940414],[0.10000000149011612,0.1804027110338211,0.045827921479940414]],"qaRef":"reports/views/cloud.png","camera":{"yaw":-0.38,"pitch":0.32},"baseMaterial":"clay","roughness":0.73},{"id":"seashell","name":"真珠の貝殻","category":"fantasy","price":1200,"unlockCost":6000,"starter":false,"assetVersion":8,"assetPath":"assets/products/seashell/model.glb","regions":[{"id":"fan","name":"貝","source":"fan","area":0.8816747260044492},{"id":"hinge","name":"ちょうつがい","source":"hinge","area":0.06883788613280614},{"id":"pearl","name":"真珠","source":"pearl","area":0.04948738786274466}],"thumbnailRef":"assets/products/seashell/thumb.webp","boundingBox":[[-0.09742894768714905,0,-0.04206348955631256],[0.09742894768714905,0.20000000298023224,0.04206348955631256]],"qaRef":"reports/views/seashell.png","camera":{"yaw":-0.38,"pitch":0.32},"baseMaterial":"clay","roughness":0.73},{"id":"crystal","name":"鉱石の花","category":"fantasy","price":1200,"unlockCost":7200,"starter":false,"assetVersion":8,"assetPath":"assets/products/crystal/model.glb","regions":[{"id":"main","name":"結晶","source":"main","area":0.4154192420543506},{"id":"cluster","name":"小結晶","source":"cluster","area":0.29786061100260347},{"id":"base","name":"台座","source":"base","area":0.286720146943046}],"thumbnailRef":"assets/products/crystal/thumb.webp","boundingBox":[[-0.07988578826189041,0,-0.05485660955309868],[0.07988578826189041,0.20000000298023224,0.05485660955309868]],"qaRef":"reports/views/crystal.png","camera":{"yaw":-0.38,"pitch":0.32},"baseMaterial":"clay","roughness":0.73},{"id":"toast","name":"山型食パン","category":"food","price":1200,"unlockCost":8400,"starter":false,"assetVersion":8,"assetPath":"assets/products/toast/model.glb","regions":[{"id":"crust","name":"耳","source":"crust","area":0.6500175110435248},{"id":"crumb","name":"生地","source":"crumb","area":0.3118802632401767},{"id":"butter","name":"バター","source":"butter","area":0.038102225716298566}],"thumbnailRef":"assets/products/toast/thumb.webp","boundingBox":[[-0.10000000149011612,0,-0.0404241606593132],[0.10000000149011612,0.18617936968803406,0.0404241606593132]],"qaRef":"reports/views/toast.png","camera":{"yaw":-0.38,"pitch":0.32},"baseMaterial":"clay","roughness":0.73},{"id":"melonbun","name":"格子のメロンパン","category":"food","price":1200,"unlockCost":9600,"starter":false,"assetVersion":8,"assetPath":"assets/products/melonbun/model.glb","regions":[{"id":"bun","name":"パン","source":"bun","area":0.7929366206081211},{"id":"ridge","name":"縦の格子","source":"ridge","area":0.09932808629162654},{"id":"cross","name":"横の格子","source":"cross","area":0.10773529310025237}],"thumbnailRef":"assets/products/melonbun/thumb.webp","boundingBox":[[-0.10000000149011612,0,-0.09200000017881393],[0.10000000149011612,0.14133332669734955,0.09200000017881393]],"qaRef":"reports/views/melonbun.png","camera":{"yaw":-0.38,"pitch":0.32},"baseMaterial":"clay","roughness":0.73},{"id":"berry","name":"つぶつぶいちご","category":"food","price":1200,"unlockCost":3600,"starter":false,"assetVersion":8,"assetPath":"assets/products/berry/model.glb","regions":[{"id":"fruit","name":"果実","source":"fruit","area":0.7207926863427667},{"id":"crown","name":"へた","source":"crown","area":0.22831788916740817},{"id":"seeds","name":"種","source":"seeds","area":0.05088942448982516}],"thumbnailRef":"assets/products/berry/thumb.webp","boundingBox":[[-0.08759690076112747,0,-0.08753570914268494],[0.08759690076112747,0.19999998807907104,0.08753570914268494]],"qaRef":"reports/views/berry.png","camera":{"yaw":-0.38,"pitch":0.32},"baseMaterial":"clay","roughness":0.73},{"id":"peach","name":"葉つき白桃","category":"food","price":1200,"unlockCost":4800,"starter":false,"assetVersion":8,"assetPath":"assets/products/peach/model.glb","regions":[{"id":"fruit","name":"果実","source":"fruit","area":0.935121248969113},{"id":"leaf","name":"葉","source":"leaf","area":0.05097649128828388},{"id":"stem","name":"枝","source":"stem","area":0.013902259742603118}],"thumbnailRef":"assets/products/peach/thumb.webp","boundingBox":[[-0.09999999403953552,0,-0.07365372031927109],[0.09999999403953552,0.18759433925151825,0.07365372031927109]],"qaRef":"reports/views/peach.png","camera":{"yaw":-0.38,"pitch":0.32},"baseMaterial":"clay","roughness":0.73}]'),bh={items:vh},yh=[{id:"spring_01",name:"桜ミルク",season:"spring",theory:"トーン",colors:[{id:"a",hex:"#F0CCD7",name:"桜色"},{id:"b",hex:"#FBF5C9",name:"クリーム"},{id:"c",hex:"#C5E0C1",name:"薄荷色"}],areaPatterns:[[.6,.3,.1],[.7,.25,.05]],hint:"大きな面と小さな飾りに、3色を振り分けましょう。",harmony:"パステルトーン",featureRatio:[.6,.3,.1],hidden:{id:"a",hex:"#BCDEF8",name:"空色"}},{id:"spring_02",name:"春の花",season:"spring",theory:"同系色",colors:[{id:"a",hex:"#F0CCD7",name:"桜色"},{id:"b",hex:"#DC92A7",name:"ローズ"},{id:"c",hex:"#B0CF8E",name:"若葉色"}],areaPatterns:[[.6,.3,.1],[.7,.25,.05]],hint:"大きな面と小さな飾りに、3色を振り分けましょう。",harmony:"対照色相配色",featureRatio:[.7,.25,.05],hidden:{id:"a",hex:"#BCDEF8",name:"空色"}},{id:"spring_03",name:"春の庭",season:"spring",theory:"類似色",colors:[{id:"a",hex:"#B0CF8E",name:"若葉色"},{id:"b",hex:"#C5E0C1",name:"薄荷色"},{id:"c",hex:"#FBF5C9",name:"クリーム"}],areaPatterns:[[.7,.25,.05],[.6,.3,.1]],hint:"最初の色を広く、後ろの色を差し色に使うのが今の流行です。",harmony:"類似色相配色",featureRatio:[.6,.3,.1],hidden:{id:"b",hex:"#DC92A7",name:"ローズ"}},{id:"spring_04",name:"桃の朝",season:"spring",theory:"暖色",colors:[{id:"a",hex:"#FBF5C9",name:"クリーム"},{id:"b",hex:"#EDBFA0",name:"桃色"},{id:"c",hex:"#DC92A7",name:"ローズ"}],areaPatterns:[[.7,.25,.05],[.6,.3,.1]],hint:"最初の色を広く、後ろの色を差し色に使うのが今の流行です。",harmony:"暖色配色",featureRatio:[.7,.25,.05],hidden:{id:"a",hex:"#BCDEF8",name:"空色"}},{id:"spring_05",name:"淡色の空",season:"spring",theory:"トーン",colors:[{id:"a",hex:"#BCDEF8",name:"空色"},{id:"b",hex:"#C3C7DA",name:"藤鼠"},{id:"c",hex:"#F0CCD7",name:"桜色"}],areaPatterns:[[.7,.25,.05],[.6,.3,.1]],hint:"最初の色を広く、後ろの色を差し色に使うのが今の流行です。",harmony:"パステルトーン",featureRatio:[.6,.3,.1],hidden:{id:"c",hex:"#E9AB70",name:"杏色"}},{id:"spring_06",name:"苺クリーム",season:"spring",theory:"色の面積",colors:[{id:"a",hex:"#FBF5C9",name:"クリーム"},{id:"b",hex:"#F0CCD7",name:"桜色"},{id:"c",hex:"#DC92A7",name:"ローズ"}],areaPatterns:[[.7,.25,.05],[.6,.3,.1]],hint:"最初の色を広く、後ろの色を差し色に使うのが今の流行です。",harmony:"同系色のアクセント",featureRatio:[.7,.25,.05],hidden:{id:"a",hex:"#BCDEF8",name:"空色"}},{id:"summer_01",name:"水面",season:"summer",theory:"寒色",colors:[{id:"a",hex:"#BCDEF8",name:"空色"},{id:"b",hex:"#C5E0C1",name:"薄荷色"},{id:"c",hex:"#306587",name:"深い海色"}],areaPatterns:[[.6,.3,.1],[.7,.25,.05]],hint:"大きな面と小さな飾りに、3色を振り分けましょう。",harmony:"寒色配色",featureRatio:[.6,.3,.1],hidden:{id:"b",hex:"#EDBFA0",name:"桃色"}},{id:"summer_02",name:"青い風",season:"summer",theory:"寒色",colors:[{id:"a",hex:"#BCDEF8",name:"空色"},{id:"b",hex:"#306587",name:"深い海色"},{id:"c",hex:"#F8F8F8",name:"雪白"}],areaPatterns:[[.6,.3,.1],[.7,.25,.05]],hint:"大きな面と小さな飾りに、3色を振り分けましょう。",harmony:"同系色と白",featureRatio:[.7,.25,.05],hidden:{id:"b",hex:"#EDBFA0",name:"桃色"}},{id:"summer_03",name:"夏の庭",season:"summer",theory:"類似色",colors:[{id:"a",hex:"#C5E0C1",name:"薄荷色"},{id:"b",hex:"#B0CF8E",name:"若葉色"},{id:"c",hex:"#BCDEF8",name:"空色"}],areaPatterns:[[.7,.25,.05],[.6,.3,.1]],hint:"最初の色を広く、後ろの色を差し色に使うのが今の流行です。",harmony:"寒色配色",featureRatio:[.6,.3,.1],hidden:{id:"b",hex:"#DC92A7",name:"ローズ"}},{id:"summer_04",name:"陽光と海",season:"summer",theory:"対比",colors:[{id:"a",hex:"#BCDEF8",name:"空色"},{id:"b",hex:"#F8F8F8",name:"雪白"},{id:"c",hex:"#E9AB70",name:"杏色"}],areaPatterns:[[.7,.25,.05],[.6,.3,.1]],hint:"最初の色を広く、後ろの色を差し色に使うのが今の流行です。",harmony:"補色のアクセント",featureRatio:[.7,.25,.05],hidden:{id:"a",hex:"#FFE565",name:"山吹色"}},{id:"summer_05",name:"涼しい朝",season:"summer",theory:"トーン",colors:[{id:"a",hex:"#BCDEF8",name:"空色"},{id:"b",hex:"#C5E0C1",name:"薄荷色"},{id:"c",hex:"#C3C7DA",name:"藤鼠"}],areaPatterns:[[.7,.25,.05],[.6,.3,.1]],hint:"最初の色を広く、後ろの色を差し色に使うのが今の流行です。",harmony:"パステルトーン",featureRatio:[.6,.3,.1],hidden:{id:"b",hex:"#EDBFA0",name:"桃色"}},{id:"summer_06",name:"海辺の白",season:"summer",theory:"明度対比",colors:[{id:"a",hex:"#F8F8F8",name:"雪白"},{id:"b",hex:"#BCDEF8",name:"空色"},{id:"c",hex:"#306587",name:"深い海色"}],areaPatterns:[[.7,.25,.05],[.6,.3,.1]],hint:"最初の色を広く、後ろの色を差し色に使うのが今の流行です。",harmony:"明度対比",featureRatio:[.7,.25,.05],hidden:{id:"c",hex:"#C5E0C1",name:"薄荷色"}},{id:"autumn_01",name:"橙の実",season:"autumn",theory:"暖色",colors:[{id:"a",hex:"#E9AB70",name:"杏色"},{id:"b",hex:"#FBF5C9",name:"クリーム"},{id:"c",hex:"#746157",name:"カカオ"}],areaPatterns:[[.6,.3,.1],[.7,.25,.05]],hint:"大きな面と小さな飾りに、3色を振り分けましょう。",harmony:"暖色配色",featureRatio:[.6,.3,.1],hidden:{id:"a",hex:"#BCDEF8",name:"空色"}},{id:"autumn_02",name:"秋の茶会",season:"autumn",theory:"暖色",colors:[{id:"a",hex:"#FBF5C9",name:"クリーム"},{id:"b",hex:"#746157",name:"カカオ"},{id:"c",hex:"#E9AB70",name:"杏色"}],areaPatterns:[[.6,.3,.1],[.7,.25,.05]],hint:"大きな面と小さな飾りに、3色を振り分けましょう。",harmony:"同系色の濃淡",featureRatio:[.7,.25,.05],hidden:{id:"a",hex:"#BCDEF8",name:"空色"}},{id:"autumn_03",name:"紅葉",season:"autumn",theory:"類似色",colors:[{id:"a",hex:"#FFE565",name:"山吹色"},{id:"b",hex:"#E9AB70",name:"杏色"},{id:"c",hex:"#774B59",name:"葡萄色"}],areaPatterns:[[.7,.25,.05],[.6,.3,.1]],hint:"最初の色を広く、後ろの色を差し色に使うのが今の流行です。",harmony:"暖色の明度対比",featureRatio:[.6,.3,.1],hidden:{id:"a",hex:"#BCDEF8",name:"空色"}},{id:"autumn_04",name:"カフェ",season:"autumn",theory:"トーン",colors:[{id:"a",hex:"#FBF5C9",name:"クリーム"},{id:"b",hex:"#746157",name:"カカオ"},{id:"c",hex:"#9E9E9E",name:"銀鼠"}],areaPatterns:[[.7,.25,.05],[.6,.3,.1]],hint:"最初の色を広く、後ろの色を差し色に使うのが今の流行です。",harmony:"ニュートラルカラー",featureRatio:[.7,.25,.05],hidden:{id:"a",hex:"#BCDEF8",name:"空色"}},{id:"autumn_05",name:"森の小径",season:"autumn",theory:"暖寒対比",colors:[{id:"a",hex:"#B0CF8E",name:"若葉色"},{id:"b",hex:"#FFE565",name:"山吹色"},{id:"c",hex:"#746157",name:"カカオ"}],areaPatterns:[[.7,.25,.05],[.6,.3,.1]],hint:"最初の色を広く、後ろの色を差し色に使うのが今の流行です。",harmony:"アースカラー",featureRatio:[.6,.3,.1],hidden:{id:"b",hex:"#C3C7DA",name:"藤鼠"}},{id:"autumn_06",name:"夕暮れ",season:"autumn",theory:"対比",colors:[{id:"a",hex:"#DC92A7",name:"ローズ"},{id:"b",hex:"#FFE565",name:"山吹色"},{id:"c",hex:"#306587",name:"深い海色"}],areaPatterns:[[.7,.25,.05],[.6,.3,.1]],hint:"最初の色を広く、後ろの色を差し色に使うのが今の流行です。",harmony:"暖寒対比",featureRatio:[.7,.25,.05],hidden:{id:"c",hex:"#C5E0C1",name:"薄荷色"}},{id:"winter_01",name:"雪の朝",season:"winter",theory:"無彩色",colors:[{id:"a",hex:"#F8F8F8",name:"雪白"},{id:"b",hex:"#9E9E9E",name:"銀鼠"},{id:"c",hex:"#434343",name:"墨色"}],areaPatterns:[[.6,.3,.1],[.7,.25,.05]],hint:"大きな面と小さな飾りに、3色を振り分けましょう。",harmony:"無彩色の濃淡",featureRatio:[.6,.3,.1],hidden:{id:"b",hex:"#C3C7DA",name:"藤鼠"}},{id:"winter_02",name:"霜と夜",season:"winter",theory:"明度対比",colors:[{id:"a",hex:"#9E9E9E",name:"銀鼠"},{id:"b",hex:"#306587",name:"深い海色"},{id:"c",hex:"#F8F8F8",name:"雪白"}],areaPatterns:[[.6,.3,.1],[.7,.25,.05]],hint:"大きな面と小さな飾りに、3色を振り分けましょう。",harmony:"明度対比",featureRatio:[.7,.25,.05],hidden:{id:"b",hex:"#C3C7DA",name:"藤鼠"}},{id:"winter_03",name:"静かな街",season:"winter",theory:"無彩色",colors:[{id:"a",hex:"#F8F8F8",name:"雪白"},{id:"b",hex:"#9E9E9E",name:"銀鼠"},{id:"c",hex:"#434343",name:"墨色"}],areaPatterns:[[.7,.25,.05],[.6,.3,.1]],hint:"最初の色を広く、後ろの色を差し色に使うのが今の流行です。",harmony:"無彩色の濃淡",featureRatio:[.6,.3,.1],hidden:{id:"b",hex:"#C3C7DA",name:"藤鼠"}},{id:"winter_04",name:"冬の贈り物",season:"winter",theory:"暖寒対比",colors:[{id:"a",hex:"#FBF5C9",name:"クリーム"},{id:"b",hex:"#774B59",name:"葡萄色"},{id:"c",hex:"#B0CF8E",name:"若葉色"}],areaPatterns:[[.7,.25,.05],[.6,.3,.1]],hint:"最初の色を広く、後ろの色を差し色に使うのが今の流行です。",harmony:"対照色相配色",featureRatio:[.7,.25,.05],hidden:{id:"a",hex:"#BCDEF8",name:"空色"}},{id:"winter_05",name:"氷の花",season:"winter",theory:"寒色",colors:[{id:"a",hex:"#BCDEF8",name:"空色"},{id:"b",hex:"#C3C7DA",name:"藤鼠"},{id:"c",hex:"#306587",name:"深い海色"}],areaPatterns:[[.7,.25,.05],[.6,.3,.1]],hint:"最初の色を広く、後ろの色を差し色に使うのが今の流行です。",harmony:"寒色配色",featureRatio:[.6,.3,.1],hidden:{id:"b",hex:"#EDBFA0",name:"桃色"}},{id:"winter_06",name:"夜の灯",season:"winter",theory:"面積比",colors:[{id:"a",hex:"#306587",name:"深い海色"},{id:"b",hex:"#9E9E9E",name:"銀鼠"},{id:"c",hex:"#FFE565",name:"山吹色"}],areaPatterns:[[.7,.25,.05],[.6,.3,.1]],hint:"最初の色を広く、後ろの色を差し色に使うのが今の流行です。",harmony:"明度と色相の対比",featureRatio:[.7,.25,.05],hidden:{id:"c",hex:"#746157",name:"カカオ"}}],Mh={items:yh},Sh=[{paletteId:"spring_01",candidates:[{productId:"paw",demand:.95,themeFit:.95},{productId:"souffle",demand:.87,themeFit:.9},{productId:"mug",demand:.79,themeFit:.85},{productId:"mochi",demand:.71,themeFit:.95},{productId:"cake",demand:.63,themeFit:.9}]},{paletteId:"spring_02",candidates:[{productId:"paw",demand:.87,themeFit:.95},{productId:"souffle",demand:.79,themeFit:.9},{productId:"mug",demand:.71,themeFit:.85},{productId:"cake",demand:.63,themeFit:.95},{productId:"bear",demand:.95,themeFit:.9}]},{paletteId:"spring_03",candidates:[{productId:"paw",demand:.79,themeFit:.95},{productId:"souffle",demand:.71,themeFit:.9},{productId:"mug",demand:.63,themeFit:.85},{productId:"bear",demand:.95,themeFit:.95},{productId:"bag",demand:.87,themeFit:.9}]},{paletteId:"spring_04",candidates:[{productId:"paw",demand:.71,themeFit:.95},{productId:"souffle",demand:.63,themeFit:.9},{productId:"mug",demand:.95,themeFit:.85},{productId:"bag",demand:.87,themeFit:.95},{productId:"pendant",demand:.79,themeFit:.9}]},{paletteId:"spring_05",candidates:[{productId:"paw",demand:.63,themeFit:.95},{productId:"souffle",demand:.95,themeFit:.9},{productId:"mug",demand:.87,themeFit:.85},{productId:"pendant",demand:.79,themeFit:.95},{productId:"mochi",demand:.71,themeFit:.9}]},{paletteId:"spring_06",candidates:[{productId:"paw",demand:.95,themeFit:.95},{productId:"souffle",demand:.87,themeFit:.9},{productId:"mug",demand:.79,themeFit:.85},{productId:"mochi",demand:.71,themeFit:.95},{productId:"cake",demand:.63,themeFit:.9}]},{paletteId:"summer_01",candidates:[{productId:"paw",demand:.87,themeFit:.95},{productId:"souffle",demand:.79,themeFit:.9},{productId:"mug",demand:.71,themeFit:.85},{productId:"cake",demand:.63,themeFit:.95},{productId:"bear",demand:.95,themeFit:.9}]},{paletteId:"summer_02",candidates:[{productId:"paw",demand:.79,themeFit:.95},{productId:"souffle",demand:.71,themeFit:.9},{productId:"mug",demand:.63,themeFit:.85},{productId:"bear",demand:.95,themeFit:.95},{productId:"bag",demand:.87,themeFit:.9}]},{paletteId:"summer_03",candidates:[{productId:"paw",demand:.71,themeFit:.95},{productId:"souffle",demand:.63,themeFit:.9},{productId:"mug",demand:.95,themeFit:.85},{productId:"bag",demand:.87,themeFit:.95},{productId:"pendant",demand:.79,themeFit:.9}]},{paletteId:"summer_04",candidates:[{productId:"paw",demand:.63,themeFit:.95},{productId:"souffle",demand:.95,themeFit:.9},{productId:"mug",demand:.87,themeFit:.85},{productId:"pendant",demand:.79,themeFit:.95},{productId:"mochi",demand:.71,themeFit:.9}]},{paletteId:"summer_05",candidates:[{productId:"paw",demand:.95,themeFit:.95},{productId:"souffle",demand:.87,themeFit:.9},{productId:"mug",demand:.79,themeFit:.85},{productId:"mochi",demand:.71,themeFit:.95},{productId:"cake",demand:.63,themeFit:.9}]},{paletteId:"summer_06",candidates:[{productId:"paw",demand:.87,themeFit:.95},{productId:"souffle",demand:.79,themeFit:.9},{productId:"mug",demand:.71,themeFit:.85},{productId:"cake",demand:.63,themeFit:.95},{productId:"bear",demand:.95,themeFit:.9}]},{paletteId:"autumn_01",candidates:[{productId:"paw",demand:.79,themeFit:.95},{productId:"souffle",demand:.71,themeFit:.9},{productId:"mug",demand:.63,themeFit:.85},{productId:"bear",demand:.95,themeFit:.95},{productId:"bag",demand:.87,themeFit:.9}]},{paletteId:"autumn_02",candidates:[{productId:"paw",demand:.71,themeFit:.95},{productId:"souffle",demand:.63,themeFit:.9},{productId:"mug",demand:.95,themeFit:.85},{productId:"bag",demand:.87,themeFit:.95},{productId:"pendant",demand:.79,themeFit:.9}]},{paletteId:"autumn_03",candidates:[{productId:"paw",demand:.63,themeFit:.95},{productId:"souffle",demand:.95,themeFit:.9},{productId:"mug",demand:.87,themeFit:.85},{productId:"pendant",demand:.79,themeFit:.95},{productId:"mochi",demand:.71,themeFit:.9}]},{paletteId:"autumn_04",candidates:[{productId:"paw",demand:.95,themeFit:.95},{productId:"souffle",demand:.87,themeFit:.9},{productId:"mug",demand:.79,themeFit:.85},{productId:"mochi",demand:.71,themeFit:.95},{productId:"cake",demand:.63,themeFit:.9}]},{paletteId:"autumn_05",candidates:[{productId:"paw",demand:.87,themeFit:.95},{productId:"souffle",demand:.79,themeFit:.9},{productId:"mug",demand:.71,themeFit:.85},{productId:"cake",demand:.63,themeFit:.95},{productId:"bear",demand:.95,themeFit:.9}]},{paletteId:"autumn_06",candidates:[{productId:"paw",demand:.79,themeFit:.95},{productId:"souffle",demand:.71,themeFit:.9},{productId:"mug",demand:.63,themeFit:.85},{productId:"bear",demand:.95,themeFit:.95},{productId:"bag",demand:.87,themeFit:.9}]},{paletteId:"winter_01",candidates:[{productId:"paw",demand:.71,themeFit:.95},{productId:"souffle",demand:.63,themeFit:.9},{productId:"mug",demand:.95,themeFit:.85},{productId:"bag",demand:.87,themeFit:.95},{productId:"pendant",demand:.79,themeFit:.9}]},{paletteId:"winter_02",candidates:[{productId:"paw",demand:.63,themeFit:.95},{productId:"souffle",demand:.95,themeFit:.9},{productId:"mug",demand:.87,themeFit:.85},{productId:"pendant",demand:.79,themeFit:.95},{productId:"mochi",demand:.71,themeFit:.9}]},{paletteId:"winter_03",candidates:[{productId:"paw",demand:.95,themeFit:.95},{productId:"souffle",demand:.87,themeFit:.9},{productId:"mug",demand:.79,themeFit:.85},{productId:"mochi",demand:.71,themeFit:.95},{productId:"cake",demand:.63,themeFit:.9}]},{paletteId:"winter_04",candidates:[{productId:"paw",demand:.87,themeFit:.95},{productId:"souffle",demand:.79,themeFit:.9},{productId:"mug",demand:.71,themeFit:.85},{productId:"cake",demand:.63,themeFit:.95},{productId:"bear",demand:.95,themeFit:.9}]},{paletteId:"winter_05",candidates:[{productId:"paw",demand:.79,themeFit:.95},{productId:"souffle",demand:.71,themeFit:.9},{productId:"mug",demand:.63,themeFit:.85},{productId:"bear",demand:.95,themeFit:.95},{productId:"bag",demand:.87,themeFit:.9}]},{paletteId:"winter_06",candidates:[{productId:"paw",demand:.71,themeFit:.95},{productId:"souffle",demand:.63,themeFit:.9},{productId:"mug",demand:.95,themeFit:.85},{productId:"bag",demand:.87,themeFit:.95},{productId:"pendant",demand:.79,themeFit:.9}]}],Eh={items:Sh},Th=[{id:"capacity_1",type:"production",price:0,requires:[],capacity:10},{id:"capacity_2",type:"production",price:1e4,requires:["capacity_1"],capacity:15},{id:"capacity_3",type:"production",price:25e3,requires:["capacity_2"],capacity:20},{id:"capacity_4",type:"production",price:55e3,requires:["capacity_3"],capacity:30},{id:"capacity_5",type:"production",price:11e4,requires:["capacity_4"],capacity:50},{id:"precision_1",type:"mixing",price:7500,requires:[],precisionTick:1}],wh={items:Th},Ah=0,Ch="capacity_1",Rh=20,Ih=1.8,Ph=.22,Dh={meanWeight:.65,minWeight:.35,demandExponent:9},Lh={baseTick:10,pixelsPerDose:8,baseWidth:320,maxTick:1e7},Fh={unlock2ColorsAfter:0,unlock3ColorsAfter:0},Nh=["spring","summer","autumn","winter"],Uh={spring:[1,2],summer:[3,4],autumn:[3,4],winter:[3,4]},Bh=1200,Oh=.25,kh=6,Vh=["spring_01","summer_01","autumn_01","winter_01","spring_02","summer_02","autumn_02","winter_02","spring_03","summer_04","autumn_03","winter_03","spring_04","summer_05","autumn_04","winter_05","spring_06","summer_06","autumn_05","winter_04","spring_05","summer_03","autumn_06","winter_06"],mt={initialWallet:Ah,baseCapacityId:Ch,durationSeconds:Rh,visitorsPerUnit:Ih,outsideWeight:Ph,score:Dh,brush:Lh,progression:Fh,seasonOrder:Nh,firstYearOrder:Uh,saleUnitPrice:Bh,trendDemandScale:Oh,hiddenDemandMultiplier:kh,issueOrder:Vh},zh=[{level:1,capacity:10,qualityRange:[.79,.91],designRange:[.65,.96]},{level:2,capacity:15,qualityRange:[.81,.925],designRange:[.65,.96]},{level:3,capacity:20,qualityRange:[.83,.94],designRange:[.65,.96]},{level:4,capacity:30,qualityRange:[.85,.955],designRange:[.65,.96]},{level:5,capacity:50,qualityRange:[.87,.97],designRange:[.65,.96]}],Hh={items:zh},Wr=ph,an=bh.items,es=Mh.items,rc=Eh.items,ea=wh.items,Rt=i=>an.find(e=>e.id===i),ui=i=>Math.max(...ea.filter(e=>i.owned.includes(e.id)&&e.capacity).map(e=>e.capacity));function eo(){return{schemaVersion:1,separateStamp09:!0,collectionVersion:1,catalog:[],wallet:mt.initialWallet,round:0,owned:[...$s,...an].filter(i=>i.starter).map(i=>i.id).concat(mt.baseCapacityId),draft:null,pending:null,gallery:[],receipts:[],sound:.25}}function Pi(i,e=!1){if(!e)return es.find(f=>f.id===mt.issueOrder[i%mt.issueOrder.length]);const t=6,n=3,s=Math.floor(i/t)%mt.seasonOrder.length,r=mt.seasonOrder[s],a=t*mt.seasonOrder.length,o=i<mt.progression.unlock2ColorsAfter?1:i<mt.progression.unlock3ColorsAfter?2:3,c=es.filter(f=>f.season===r&&f.colors.length<=o).map(f=>f.id).sort(),l=mt.firstYearOrder[r].map(f=>r+"_"+String(f).padStart(2,"0")).filter(f=>c.includes(f)),d=[...l,...c.filter(f=>!l.includes(f))],h=t/n*Math.floor(i/a)+Math.floor(i%t/n);return es.find(f=>f.id===(h<d.length?d[h]:c[h%c.length]))}function vd(i,e){const t=r=>r&&r.regions.length>=i.colors.length,n=(rc.find(r=>r.paletteId===i.id)?.candidates||[]).filter(r=>t(Rt(r.productId))).slice(0,5),s=an.filter(r=>e.includes(r.id)&&t(r)&&!n.some(a=>a.productId===r.id));for(const r of s){const a={productId:r.id,demand:.65,themeFit:.7};if(n.length<5)n.push(a);else{const o=n.findLastIndex(c=>!e.includes(c.productId));o>=0&&(n[o]=a)}}return n}function to(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0,i/4294967296)}function Gh(i,e,t,n){const s=n.colors.map((l,d)=>e.includes(d)?Ji(i[d],l.hex):0),r=mt.score.meanWeight*s.reduce((l,d)=>l+d,0)/s.length+mt.score.minWeight*Math.min(...s),a=n.colors.map((l,d)=>t.regions.reduce((u,h,f)=>u+(e[f]===d?h.area:0),0)),o=Math.max(...n.areaPatterns.map(l=>1-.5*a.reduce((d,u,h)=>d+Math.abs(u-l[h]),0))),c=rc.find(l=>l.paletteId===n.id)?.candidates.find(l=>l.productId===t.id)??{demand:.65,themeFit:.7};return{c:r,design:o,weight:yd(r,o,c.demand,c.themeFit)}}function bd(i,e,t,n){const s=rc.find(f=>f.paletteId===n.id)?.candidates.find(f=>f.productId===t.id),r=i.map((f,x)=>({c:f,area:e[x]||0})).filter(f=>f.area>0);let a=0,o=0,c=0,l=!1;const d=r.reduce((f,x)=>f+x.area,0),u=(f,x,g)=>{const m=f.map((A,T)=>Ji(A.c,x[T].hex)),p=.55*Math.min(...m)+.45*m.reduce((A,T)=>A+T)/m.length,S=1-f.reduce((A,T,C)=>A+Math.abs(T.area/d-g[C]),0)/2,v=f.reduce((A,T)=>A+T.area,0)/d,E=yd(p,S,s?.demand??.65,s?.themeFit??.7)*v*v;E>c&&(c=E,a=p,o=S)};for(const f of r){for(const x of n.colors)r.length===1&&u([f],[x],[1]);for(const x of r)if(f!==x){for(let g=0;g<3;g++)for(let m=0;m<3;m++)if(g!==m){const p=n.featureRatio[g],S=n.featureRatio[m];u([f,x],[n.colors[g],n.colors[m]],[p/(p+S),S/(p+S)]);for(const v of r)v!==f&&v!==x&&(u([f,x,v],[n.colors[g],n.colors[m],n.colors[3-g-m]],[p,S,1-p-S]),n.hidden&&Ji(f.c,n.colors[g].hex)>=.65&&Ji(x.c,n.colors[m].hex)>=.65&&Ji(v.c,n.hidden.hex)>=.68&&[f,x,v].every((E,A)=>Math.abs(E.area-n.featureRatio[A])<=[.13,.1,n.featureRatio[2]*.55][A])&&(l=!0))}}}const h=(c||.02)*(r.length===1?.38:1)*Math.min(1,d/.55)*(.85+.15*Math.min(1,d));return{c:a,design:o,areas:e,discovered:l,weight:(.007+h)*mt.trendDemandScale*(l?mt.hiddenDemandMultiplier:1)}}const yd=(i,e,t,n)=>.02+Math.exp(mt.score.demandExponent*(i-1))*(.55+.45*e)*(.6+.4*t)*(.85+.15*n);function Oc(i,e,t=an.filter(r=>r.starter).map(r=>r.id),n=null,s=null){const r=n??Pi(i),a=to(104729*(i+1)),o=Hh.items.find(h=>h.capacity===e),c=s?s.map(h=>({productId:h})):vd(r,t),l=Rt(c[Math.floor(a()*c.length)].productId),d=r.colors.map((h,f)=>{f===2&&!r.evaluation&&(h=es[Math.floor(a()*es.length)].colors[Math.floor(a()*3)]);const x=o.qualityRange[0]+a()*(o.qualityRange[1]-o.qualityRange[0]);let g=null,m=1/0;for(let p=0;p<800;p++){const S=Object.fromEntries($s.filter(A=>A.starter).map(A=>[A.id,a()<.34?0:Math.round(Math.exp(a()*7))]));if(!Object.values(S).some(Boolean))continue;const v=Qr(S),E=Math.abs(Ji(v,h.hex)-x);if(E<m&&(m=E,g=v),m<.008)break}return g}),u=l.regions.map((h,f)=>f%d.length);return a()<.3&&u.reverse(),{id:l.id,colors:d,assign:u,...(r.evaluation?(h,f,x,g)=>_d(h,f,g):bd)(d,d.map((h,f)=>l.regions.reduce((x,g,m)=>x+(u[m]===f?g.area:0),0)),l,r)}}function Wh(i,e,t,n,s){const r=to(i),a=[e,e],o=[],c=Math.ceil(mt.visitorsPerUnit*e),l=to(i^4994475),d=fa.items.reduce((f,x)=>f+x.weight,0);function u(f,x){const g=r()*(f+x+mt.outsideWeight);return g<f?0:g<f+x?1:2}for(let f=0;f<c;f++){const x=u(t,n),g=x<2&&!a[x]?u(a[0]?t:0,a[1]?n:0):x;g<2&&a[g]--;let m=l()*d;const p=fa.items.findIndex(S=>(m-=S.weight)<0);o.push({type:fa.items[p].id,look:(p+(l()<.35?3:0))%6,time:(f+.5)*mt.durationSeconds/c,preferred:x,actual:g})}const h=a.map(f=>e-f);return{events:o,sold:h,revenue:h.map((f,x)=>f*s[x])}}function Md(i,e){return!gd.some(t=>t.rewardIds.includes(e))||i.owned.includes(e)||i.catalog?.includes(e)}function Xh(i,e){const t=[...an,...ea,...Wr].find(s=>s.id===e);if(!t||!Md(i,e)||i.owned.includes(e)||"requires"in t&&t.requires.some(s=>!i.owned.includes(s)))return!1;const n="unlockCost"in t?t.unlockCost:t.price;return i.wallet<n?!1:(i.wallet-=n,i.owned.push(e),!0)}function qh(i,e){const t=i.pending;return!t||t.saleId!==e||i.receipts.includes(e)?!1:(i.wallet+=t.revenue[0],i.receipts.push(e),i.gallery.push({round:i.round+1,product:t.product,theme:t.theme??Pi(i.round,!0).name,discovery:t.discovery??null,image:t.image,workId:t.saleId,...t.reaction?{reaction:t.reaction,evaluationVersion:t.evaluationVersion}:{},...t.artwork?{artwork:t.artwork}:{},sold:t.sold,revenue:t.revenue,n:t.n,comment:t.comment,soldOut:t.soldOut}),i.round++,i.pending=null,i.draft=null,!0)}const Sd=i=>1+ea.filter(e=>e.capacity&&e.capacity<i).length;function Yh(i){const e=i.draft;if(i.pending&&!i.pending.theme&&(i.pending.theme=Pi(i.round,!0).name),!e||e.editionVersion===3||(e.legacyPalette??=Pi(i.round,!0),e.paintVersion===2))return;const t=Pi(i.round,!0),n=e.rival.colors.length;n<3&&(e.legacyPalette={...t,colors:t.colors.slice(0,n),areaPatterns:n===1?[[1]]:[[.72,.28],[.6,.4]]});function s(r,a,o){const c=Rt(r).regions,l=[...new Set(c.filter(d=>d.source!=null).map(d=>d.source))];return{assign:a.length?c.map(d=>a[l.indexOf(d.source)]??0):[],progress:Object.fromEntries(c.filter(d=>d.source!=null&&o[d.source]).map(d=>[d.id,o[d.source]]))}}Object.assign(e,s(e.id,e.assign,e.progress)),e.rival.assign=s(e.rival.id,e.rival.assign,{}).assign,(e.step==="ready"||e.step==="assign")&&(e.step="paint"),e.paintVersion=2}const Ed=new Promise((i,e)=>{const t=indexedDB.open("color-atelier-preview-08",1);t.onupgradeneeded=()=>t.result.createObjectStore("atelier"),t.onsuccess=()=>i(t.result),t.onerror=()=>e(t.error)});let Lr=0,pa=Promise.resolve();async function jh(){return new Promise((i,e)=>{const t=indexedDB.open("color-atelier");let n=!1;t.onupgradeneeded=()=>{n=!0,t.transaction.abort()},t.onerror=()=>n?i(null):e(t.error),t.onsuccess=()=>{const s=t.result;if(!s.objectStoreNames.contains("atelier")){s.close(),i(null);return}const r=s.transaction("atelier"),a=r.objectStore("atelier").get("state");r.oncomplete=()=>{s.close(),i(a.result??null)},r.onabort=()=>{s.close(),e(r.error)}}})}async function Kh(){const i=await Ed,e=await jh();return new Promise((t,n)=>{const s=i.transaction("atelier","readwrite"),r=s.objectStore("atelier"),a=r.get("state");a.onsuccess=()=>{const o=a.result??e;if(o?.schemaVersion>1||o?.collectionVersion>1){n(Error("新しい版で保存された記録です。"));return}!a.result&&e&&(r.put(e,"pre-v08"),r.put(e,"state")),Lr=o?.revision||0;const c=Object.assign(eo(),o);if(o&&(o.schemaVersion??0)===0&&(c.owned=[...new Set([...eo().owned,...o.owned||[],...o.unlockedPigmentIds||[],...o.unlockedProductIds||[],...o.unlockedEquipmentIds||[]])],c.round=o.round??o.marketRound??0,c.schemaVersion=1),o&&!o.collectionVersion){const l=r.get("pre-collection");l.onsuccess=()=>{l.result||r.put(o,"pre-collection")},c.catalog=["cake","pendant","bag"],c.collectionVersion=1,r.put(c,"state")}if(!o?.separateStamp09){o&&r.put(o,"pre-v09");for(const l of[c,c.stageRun?.checkpoint])l?.owned?.includes("moon")&&!l.owned.includes("stamp-moon")&&l.owned.push("stamp-moon");c.separateStamp09=!0,r.put(c,"state")}s.oncomplete=()=>t(c),s.onabort=()=>n(s.error||Error("保存領域を読み込めません。"))},a.onerror=()=>n(a.error)})}function $h(i){const e=structuredClone(i);return pa=pa.then(async()=>{const t=await Ed;return new Promise((n,s)=>{const r=t.transaction("atelier","readwrite"),a=r.objectStore("atelier"),o=a.get("state");o.onsuccess=()=>{if((o.result?.revision||0)!==Lr){r.abort();return}e.revision=Lr+1,a.put(e,"state")},r.oncomplete=()=>{Lr++,n()},r.onabort=()=>s(Error("保存できません。別のタブを閉じ、空き容量を確認して再読込してください。")),r.onerror=()=>s(r.error)})}),pa}const Zh={"st01-1":{colors:[{id:"a",hex:"#EAB7C7",name:"桜色"},{id:"b",hex:"#FCF5C4",name:"ミルク色"},{id:"c",hex:"#AAD5F7",name:"空色"}],hidden:{id:"c",hex:"#F8F8F8",name:"雪白"}},"st01-2":{colors:[{id:"a",hex:"#FFED92",name:"レモン色"},{id:"b",hex:"#E9B6C6",name:"桜色"},{id:"c",hex:"#AFD7F7",name:"空色"}],hidden:{id:"c",hex:"#F8F8F8",name:"雪白"}},"st01-3":{colors:[{id:"a",hex:"#B1D8F7",name:"空色"},{id:"b",hex:"#FCF4C2",name:"ミルク色"},{id:"c",hex:"#E9B4C4",name:"桜色"}],hidden:{id:"c",hex:"#9E9E9E",name:"銀鼠"}},"st01-4":{colors:[{id:"a",hex:"#E4A481",name:"あんず色"},{id:"b",hex:"#EAB7C6",name:"桜色"},{id:"c",hex:"#A9D4F7",name:"空色"}],hidden:{id:"c",hex:"#F8F8F8",name:"雪白"}},"st01-5":{colors:[{id:"a",hex:"#E9B6BB",name:"桜色"},{id:"b",hex:"#DF99AE",name:"すみれ色"},{id:"c",hex:"#B3DAF7",name:"空色"}],hidden:{id:"c",hex:"#E9AB70",name:"杏色"}},"st02-1":{colors:[{id:"a",hex:"#E7B0B5",name:"桜色"},{id:"b",hex:"#F4D7B7",name:"ミルク色"},{id:"c",hex:"#FFEF9E",name:"レモン色"}],hidden:{id:"a",hex:"#BCDEF8",name:"空色"}},"st02-2":{colors:[{id:"a",hex:"#F6D595",name:"レモン色"},{id:"b",hex:"#C5C5B2",name:"ミルク色"},{id:"c",hex:"#E8B2C3",name:"桜色"}],hidden:{id:"c",hex:"#9E9E9E",name:"銀鼠"}},"st02-3":{colors:[{id:"a",hex:"#AED5B5",name:"ミント色"},{id:"b",hex:"#F3D0A5",name:"ミルク色"},{id:"c",hex:"#FFED91",name:"レモン色"}],hidden:{id:"a",hex:"#BCDEF8",name:"空色"}},"st02-4":{colors:[{id:"a",hex:"#B69FB7",name:"すみれ色"},{id:"b",hex:"#97BBDD",name:"空色"},{id:"c",hex:"#E8B2C2",name:"桜色"}],hidden:{id:"c",hex:"#E9AB70",name:"杏色"}},"st02-5":{colors:[{id:"a",hex:"#EBBDBF",name:"桜色"},{id:"b",hex:"#B39BB3",name:"すみれ色"},{id:"c",hex:"#FCF4C1",name:"ミント色"}],hidden:{id:"a",hex:"#BCDEF8",name:"空色"}},"st03-1":{colors:[{id:"a",hex:"#C19EB4",name:"すみれ色"},{id:"b",hex:"#9BCBAC",name:"ミント色"},{id:"c",hex:"#E4A7AD",name:"桜色"}],hidden:{id:"c",hex:"#9E9E9E",name:"銀鼠"}},"st03-2":{colors:[{id:"a",hex:"#E3A4A8",name:"桜色"},{id:"b",hex:"#E39F7A",name:"あんず色"},{id:"c",hex:"#F5D090",name:"レモン色"}],hidden:{id:"a",hex:"#BCDEF8",name:"空色"}},"st03-3":{colors:[{id:"a",hex:"#9AC9A3",name:"ミント色"},{id:"b",hex:"#AEC1DB",name:"空色"},{id:"c",hex:"#F2C784",name:"レモン色"}],hidden:{id:"b",hex:"#FBF5C9",name:"クリーム"}},"st03-4":{colors:[{id:"a",hex:"#E39F76",name:"あんず色"},{id:"b",hex:"#E8B3B0",name:"桜色"},{id:"c",hex:"#C6C6AC",name:"ミルク色"}],hidden:{id:"a",hex:"#BCDEF8",name:"空色"}},"st03-5":{colors:[{id:"a",hex:"#E2A1A5",name:"桜色"},{id:"b",hex:"#A1CCA3",name:"ミント色"},{id:"c",hex:"#B07188",name:"ベリー色"}],hidden:{id:"a",hex:"#BCDEF8",name:"空色"}},"st04-1":{colors:[{id:"a",hex:"#99B8C8",name:"空色"},{id:"b",hex:"#96C7A0",name:"ミント色"},{id:"c",hex:"#C2C2B7",name:"ミルク色"}],hidden:{id:"a",hex:"#FFE565",name:"山吹色"}},"st04-2":{colors:[{id:"a",hex:"#A2CCA0",name:"ミント色"},{id:"b",hex:"#A2B8D5",name:"空色"},{id:"c",hex:"#F2C990",name:"レモン色"}],hidden:{id:"a",hex:"#F0CCD7",name:"桜色"}},"st04-3":{colors:[{id:"a",hex:"#E4A485",name:"あんず色"},{id:"b",hex:"#A4B9D6",name:"空色"},{id:"c",hex:"#C0C0AB",name:"ミルク色"}],hidden:{id:"c",hex:"#B0CF8E",name:"若葉色"}},"st04-4":{colors:[{id:"a",hex:"#E2A080",name:"あんず色"},{id:"b",hex:"#CBADC0",name:"桜色"},{id:"c",hex:"#B390A8",name:"すみれ色"}],hidden:{id:"b",hex:"#FBF5C9",name:"クリーム"}},"st04-5":{colors:[{id:"a",hex:"#C4C3A2",name:"ミルク色"},{id:"b",hex:"#91B4C7",name:"空色"},{id:"c",hex:"#E09CA2",name:"桜色"}],hidden:{id:"b",hex:"#EDBFA0",name:"桃色"}},"st05-1":{colors:[{id:"a",hex:"#BDACC2",name:"すみれ色"},{id:"b",hex:"#DF99A2",name:"桜色"},{id:"c",hex:"#90B4C7",name:"空色"}],hidden:{id:"b",hex:"#EDBFA0",name:"桃色"}},"st05-2":{colors:[{id:"a",hex:"#DE97A1",name:"桜色"},{id:"b",hex:"#82C2D8",name:"空色"},{id:"c",hex:"#C9C69A",name:"ミルク色"}],hidden:{id:"c",hex:"#F8F8F8",name:"雪白"}},"st05-3":{colors:[{id:"a",hex:"#A1CC9E",name:"ミント色"},{id:"b",hex:"#C59CB1",name:"すみれ色"},{id:"c",hex:"#E5A9A5",name:"桜色"}],hidden:{id:"c",hex:"#E9AB70",name:"杏色"}},"st05-4":{colors:[{id:"a",hex:"#AF7087",name:"ベリー色"},{id:"b",hex:"#C697AC",name:"すみれ色"},{id:"c",hex:"#DE989B",name:"桜色"}],hidden:{id:"b",hex:"#EDBFA0",name:"桃色"}},"st05-5":{colors:[{id:"a",hex:"#C4A1AD",name:"桜色"},{id:"b",hex:"#97C69C",name:"ミント色"},{id:"c",hex:"#B2ADC5",name:"すみれ色"}],hidden:{id:"b",hex:"#EDBFA0",name:"桃色"}},"st06-1":{colors:[{id:"a",hex:"#C39E9C",name:"桜色"},{id:"b",hex:"#C79D7E",name:"あんず色"},{id:"c",hex:"#FCF4C0",name:"ミルク色"}],hidden:{id:"c",hex:"#C5E0C1",name:"薄荷色"}},"st06-2":{colors:[{id:"a",hex:"#C79681",name:"あんず色"},{id:"b",hex:"#C6B280",name:"レモン色"},{id:"c",hex:"#CE738C",name:"ベリー色"}],hidden:{id:"a",hex:"#BCDEF8",name:"空色"}},"st06-3":{colors:[{id:"a",hex:"#B69787",name:"モカ色"},{id:"b",hex:"#D0BC99",name:"ミルク色"},{id:"c",hex:"#E8B1C2",name:"桜色"}],hidden:{id:"a",hex:"#BCDEF8",name:"空色"}},"st06-4":{colors:[{id:"a",hex:"#C7B487",name:"レモン色"},{id:"b",hex:"#C59681",name:"あんず色"},{id:"c",hex:"#FCF4BB",name:"ミント色"}],hidden:{id:"a",hex:"#BCDEF8",name:"空色"}},"st06-5":{colors:[{id:"a",hex:"#AF7F85",name:"ベリー色"},{id:"b",hex:"#C2A6A3",name:"桜色"},{id:"c",hex:"#FCF3BA",name:"ミルク色"}],hidden:{id:"a",hex:"#BCDEF8",name:"空色"}},"st07-1":{colors:[{id:"a",hex:"#83AFBD",name:"空色"},{id:"b",hex:"#AFA2B2",name:"すみれ色"},{id:"c",hex:"#FDF3B9",name:"ミルク色"}],hidden:{id:"a",hex:"#BCDEF8",name:"空色"}},"st07-2":{colors:[{id:"a",hex:"#BF9399",name:"桜色"},{id:"b",hex:"#AB7278",name:"ベリー色"},{id:"c",hex:"#FDF3B8",name:"ミルク色"}],hidden:{id:"b",hex:"#C3C7DA",name:"藤鼠"}},"st07-3":{colors:[{id:"a",hex:"#A7C29A",name:"ミント色"},{id:"b",hex:"#C08E96",name:"桜色"},{id:"c",hex:"#FDF3B7",name:"ミルク色"}],hidden:{id:"b",hex:"#C3C7DA",name:"藤鼠"}},"st07-4":{colors:[{id:"a",hex:"#82ABB8",name:"空色"},{id:"b",hex:"#A693A4",name:"すみれ色"},{id:"c",hex:"#FFEE96",name:"レモン色"}],hidden:{id:"a",hex:"#BCDEF8",name:"空色"}},"st07-5":{colors:[{id:"a",hex:"#B79281",name:"モカ色"},{id:"b",hex:"#C9A37E",name:"あんず色"},{id:"c",hex:"#FFEF9C",name:"レモン色"}],hidden:{id:"a",hex:"#F0CCD7",name:"桜色"}},"st08-1":{colors:[{id:"a",hex:"#B5878C",name:"ベリー色"},{id:"b",hex:"#A4C4B4",name:"ミント色"},{id:"c",hex:"#E4A7BA",name:"すみれ色"}],hidden:{id:"a",hex:"#BCDEF8",name:"空色"}},"st08-2":{colors:[{id:"a",hex:"#BF8D92",name:"桜色"},{id:"b",hex:"#92B49A",name:"ミント色"},{id:"c",hex:"#B4DAF7",name:"空色"}],hidden:{id:"a",hex:"#F0CCD7",name:"桜色"}},"st08-3":{colors:[{id:"a",hex:"#C5B181",name:"レモン色"},{id:"b",hex:"#C6A18E",name:"あんず色"},{id:"c",hex:"#E5A8BB",name:"すみれ色"}],hidden:{id:"a",hex:"#BCDEF8",name:"空色"}},"st08-4":{colors:[{id:"a",hex:"#91B38B",name:"ミント色"},{id:"b",hex:"#9C91A2",name:"すみれ色"},{id:"c",hex:"#EBBBCA",name:"桜色"}],hidden:{id:"c",hex:"#E9AB70",name:"杏色"}},"st08-5":{colors:[{id:"a",hex:"#AF858A",name:"ベリー色"},{id:"b",hex:"#C6B5B4",name:"桜色"},{id:"c",hex:"#E7B0C1",name:"すみれ色"}],hidden:{id:"a",hex:"#BCDEF8",name:"空色"}}},xs=gd,xn=i=>xs.find(e=>e.stageId===i.stageRun?.stageId),Vt=i=>i.atelierMode==="collection"?i.stageRun:null,Js=i=>(i.stageRun?.rounds??xn(i)?.rounds)?.[i.stageRun?.receipts.length],Fr=(i,e)=>Math.round(2e3*i/e),Jh=i=>i>=9e3?3:i>=6500?2:i>=4e3?1:0,Td=(i,e)=>!e.priorStageId||!!i.stageRecords?.[e.priorStageId],wd={wide:"太口スプレー",pearl:"パール仕上げ",dot:"ドットスタンプ",stencil:"ハート・星ステンシル",autumnFrame:"木の実の額縁",winterFrame:"雪の額縁",trophy:"デザイナー展トロフィー"};function Qh(i){const e=Js(i),t=es.find(n=>n.id===e.paletteId);return e.trendId?Tn.find(n=>n.id===e.trendId):{...t,...Zh[e.roundId],name:e.title}}function ef(i){const e=Js(i);return e.trendId?sc(an.filter(n=>i.owned.includes(n.id)&&!i.stageRun.receipts.some(s=>s.product===n.id)),e.seed).sort((n,s)=>Number(n.starter)-Number(s.starter)).slice(0,3).map(n=>n.id):[...new Set([...e.candidateProductIds,...an.filter(t=>t.starter).map(t=>t.id)])].filter(t=>i.owned.includes(t)).slice(0,3)}function no(i,e){if(i.pending)return!1;const t=i.atelierMode??"free";return t!==e&&(i.parked??={},i.parked[t]=i.draft,i.draft=i.parked[e]??null,delete i.parked[e]),i.atelierMode=e,!0}function kc(i,e,t=crypto.getRandomValues(new Uint32Array(1))[0],n=null,s=null,r=null){const a=xs.find(o=>o.stageId===e);return!a||!Td(i,a)||i.pending||i.stageRun&&!i.stageRun.complete?!1:(no(i,"collection"),i.draft=null,i.stageRun={runId:xd(),stageId:e,n:s??ui(i),seed:t,balanceVersion:r??"atelier-8",rounds:n?structuredClone(n):xh(t,a.themeTags).map((o,c)=>({...a.rounds[c],title:Tn[o].name,trendId:Tn[o].id,seed:(t>>>0)+c*7919>>>0})),checkpoint:{owned:i.owned.slice(),wallet:i.wallet,galleryCount:i.gallery.length,round:i.round,freeRound:i.freeRound??i.round,catalog:[...i.catalog??[]],tools:[...i.tools??[]]},receipts:[],complete:!1},!0)}function tf(i,e){const t=i.pending,n=Vt(i),s=i.freeRound??i.round;if(!qh(i,e))return!1;if(i.freeRound=s+(t.runId?0:1),!n||t.runId!==n.runId||t.roundIndex!==n.receipts.length||n.complete)return!0;const r=n.receipts.reduce((c,l)=>c+l.sold[0],0),a=i.gallery.at(-1);if(a.stageId=n.stageId,a.frame=i.tools?.includes("winterFrame")?"winter":i.tools?.includes("autumnFrame")?"autumn":null,n.receipts.push({saleId:e,sold:t.sold,product:t.product,galleryIndex:i.gallery.length-1,points:Fr(r+t.sold[0],n.n)-Fr(r,n.n)}),n.receipts.length!==5)return!0;n.complete=!0,n.sold=[0,1].map(c=>n.receipts.reduce((l,d)=>l+d.sold[c],0)),n.points=Fr(n.sold[0],n.n),n.stars=Jh(n.points),i.stageRecords??={};const o=i.stageRecords[n.stageId];if(n.record=!!o&&n.points>o.bestScore,n.reward=[],i.tools??=[],i.catalog??=[],!o)for(const c of n.balanceVersion==="atelier-8"?xn(i).rewardIds:xn(i).legacyRewardIds){const l=Rt(c);if(l&&!i.owned.includes(c)&&n.balanceVersion==="atelier-8")i.owned.push(c),n.reward.push({id:c,kind:"gift"});else if(l&&["mochi","bear"].includes(c)&&n.balanceVersion!=="atelier-8"){const d=i.owned.includes(c)&&!i.basicGrants?.includes(c)?l.unlockCost:0;d?i.wallet+=d:i.owned.includes(c)||i.owned.push(c),n.reward.push({id:c,kind:d?"refund":"gift",refund:d})}else if(l){if(i.owned.includes(c)||i.catalog.includes(c))continue;i.catalog.push(c),n.reward.push({id:c,kind:"catalog"})}else{if(i.tools.includes(c))continue;i.tools.push(c),n.reward.push({id:c,kind:"tool"})}}return(!o||n.record)&&(i.stageRecords[n.stageId]={bestScore:n.points,bestStars:n.stars,bestRunId:n.runId,date:new Date().toISOString(),capacity:n.n,balanceVersion:n.balanceVersion,firstRewardClaimed:!0}),!0}const nf={path:"./assets/v07/studio.mp3",category:"bgm",duration:63.7,loop:!0,bytes:637605,source:"Sound original instrumental, independent scene master",license:"本作用オリジナル",version:"0.7.0"},sf={path:"./assets/v07/market.mp3",category:"bgm",duration:39.7,loop:!0,bytes:397485,source:"Sound original instrumental, independent scene master",license:"本作用オリジナル",version:"0.7.0"},rf={path:"./assets/v07/home.mp3",category:"bgm",duration:47.7,loop:!0,bytes:477405,source:"Sound original instrumental, independent scene master",license:"本作用オリジナル",version:"0.7.0"},af={path:"./assets/v07/done.mp3",category:"jingle",duration:1.3,loop:!1,bytes:13725,source:"Sound original instrumental, independent scene master",license:"本作用オリジナル",version:"0.7.0"},of={path:"./assets/v07/stage.mp3",category:"jingle",duration:3,loop:!1,bytes:30645,source:"Sound original instrumental, independent scene master",license:"本作用オリジナル",version:"0.7.0"},cf={path:"./assets/v07/tap.wav",category:"effect",duration:.08,loop:!1,bytes:3884,source:"Seeded original procedural foley · tools/audio-release.py",license:"本作用オリジナル",version:"0.7.0"},lf={path:"./assets/v07/pigment.wav",category:"effect",duration:.19,loop:!1,bytes:9164,source:"Seeded original procedural foley · tools/audio-release.py",license:"本作用オリジナル",version:"0.7.0"},df={path:"./assets/v07/mix.wav",category:"effect",duration:.52,loop:!0,bytes:25004,source:"Seeded original procedural foley · tools/audio-release.py",license:"本作用オリジナル",version:"0.7.0"},uf={path:"./assets/v07/spray.wav",category:"effect",duration:.62,loop:!0,bytes:29804,source:"Seeded original procedural foley · tools/audio-release.py",license:"本作用オリジナル",version:"0.7.0"},hf={path:"./assets/v07/fill.wav",category:"effect",duration:.38,loop:!1,bytes:18284,source:"Seeded original procedural foley · tools/audio-release.py",license:"本作用オリジナル",version:"0.7.0"},ff={path:"./assets/v07/glitter.wav",category:"effect",duration:.36,loop:!1,bytes:17324,source:"Seeded original procedural foley · tools/audio-release.py",license:"本作用オリジナル",version:"0.7.0"},pf={path:"./assets/v07/stamp.wav",category:"effect",duration:.17,loop:!1,bytes:8204,source:"Seeded original procedural foley · tools/audio-release.py",license:"本作用オリジナル",version:"0.7.0"},mf={path:"./assets/v07/purchase.wav",category:"effect",duration:.24,loop:!1,bytes:11564,source:"Seeded original procedural foley · tools/audio-release.py",license:"本作用オリジナル",version:"0.7.0"},xf={path:"./assets/v07/soldout.wav",category:"effect",duration:.65,loop:!1,bytes:31244,source:"Seeded original procedural foley · tools/audio-release.py",license:"本作用オリジナル",version:"0.7.0"},gf={path:"./assets/v07/star.wav",category:"effect",duration:.34,loop:!1,bytes:16364,source:"Seeded original procedural foley · tools/audio-release.py",license:"本作用オリジナル",version:"0.7.0"},_f={path:"./assets/v07/unlock.wav",category:"effect",duration:.59,loop:!1,bytes:28364,source:"Seeded original procedural foley · tools/audio-release.py",license:"本作用オリジナル",version:"0.7.0"},ma={studio:nf,market:sf,home:rf,done:af,stage:of,tap:cf,pigment:lf,mix:df,spray:uf,fill:hf,glitter:ff,stamp:pf,purchase:mf,soldout:xf,star:gf,unlock:_f};class vf{ctx;music;fx;current="";desired="home";track=null;stroke=null;cache=new Map;voices=new Set;last=new Map;serial=0;strokeSerial=0;state=null;constructor(){document.addEventListener("visibilitychange",()=>{document.hidden?(this.endStroke(),this.ctx?.suspend().catch(()=>{})):this.ctx&&this.unlock()})}configure(e){if(this.state=e,!this.ctx)return;const t=this.ctx.currentTime;if(e.mute){for(const n of[this.music,this.fx])n.gain.cancelScheduledValues(t),n.gain.value=0;return}this.music.gain.setTargetAtTime(e.mute?0:e.bgmVolume??.5,t,.05),this.fx.gain.setTargetAtTime(e.mute?0:e.seVolume??e.sound??.65,t,.035)}unlock(){if(!document.hidden)try{this.ctx||(this.ctx=new AudioContext,this.music=this.ctx.createGain(),this.fx=this.ctx.createGain(),this.music.connect(this.ctx.destination),this.fx.connect(this.ctx.destination),this.configure(this.state??{})),this.ctx.resume().then(()=>this.scene(this.desired)).catch(()=>{})}catch{}}async buffer(e){return this.cache.has(e)||this.cache.set(e,fetch(ma[e].path).then(t=>{if(!t.ok)throw Error();return t.arrayBuffer()}).then(t=>this.ctx.decodeAudioData(t)).catch(()=>(this.cache.delete(e),null))),this.cache.get(e)}async scene(e){if(this.desired=e,!this.ctx||this.current===e||document.hidden)return;const t=++this.serial;this.current=e;const n=await this.buffer(e);if(t!==this.serial)return;if(!n){this.current="";return}const s=this.ctx.currentTime,r=this.ctx.createBufferSource(),a=this.ctx.createGain();r.buffer=n,r.loop=!0;const o=Math.max(0,n.duration-ma[e].duration);if(r.loopStart=Math.min(.035,o),r.loopEnd=Math.min(n.duration,r.loopStart+ma[e].duration),r.connect(a),a.connect(this.music),a.gain.value=0,a.gain.linearRampToValueAtTime(1,s+.55),r.start(),this.track){const c=this.track;c.gain.gain.cancelScheduledValues(s),c.gain.gain.setTargetAtTime(0,s,.12),c.src.stop(s+.55)}this.track={src:r,gain:a},r.onended=()=>{r.disconnect(),a.disconnect()}}async play(e,t=!1){if(!this.ctx||this.state?.mute||document.hidden)return;const n=performance.now(),s=e==="purchase"?300:e==="glitter"?560:65;if(!t&&n-(this.last.get(e)??-1e5)<s)return;this.last.set(e,n);const r=this.strokeSerial,a=await this.buffer(e);if(!a||document.hidden||this.state?.mute||t&&r!==this.strokeSerial||this.voices.size>=6)return;const o=this.ctx.createBufferSource();o.buffer=a,o.loop=t,o.connect(this.fx),this.voices.add(o),o.onended=()=>{this.voices.delete(o),o.disconnect()},t&&(this.stroke=o),o.start()}startStroke(e){this.endStroke(),this.play(e,!0)}endStroke(){this.strokeSerial++,this.stroke&&(this.stroke.stop(),this.stroke=null)}}function bf(i,e,t){let n,s,r=[],a=[],o=[],c=0,l=0;const d=e.querySelector("#pageBack"),u=e.querySelector("#pageNext"),h=p=>Array.from(p.children);function f(p){const S=new Set(p);r.forEach(v=>v.toggleAttribute("data-page-away",!S.has(v))),a.forEach(v=>v.toggleAttribute("data-page-away",!h(v).some(E=>S.has(E))))}function x(){if(!o.length)return;f(o[c]),s.style.transform="";const p=Math.min(1,n.clientHeight/Math.max(1,s.offsetHeight),n.clientWidth/Math.max(1,s.scrollWidth));p<1&&(s.style.transform="scale("+p+")"),i.scrollTop=0,n.scrollTop=0,e.querySelector("span").textContent=c+1+" / "+o.length,d.disabled=c===0,u.disabled=c===o.length-1}function g(p=!1){if(!(t.matches&&!["sell","mix","practice","paint","assign","ready"].includes(i.dataset.screen||""))){n?.parentNode===i&&(f(r),i.replaceChildren(...h(s))),o=[],e.hidden=!0;return}e.hidden=!1,n?.parentNode!==i&&(c=0,s=document.createElement("div"),s.className="folioBody",s.append(...Array.from(i.childNodes)),n=document.createElement("div"),n.className="folioWindow",n.append(s),i.append(n));const v=p?null:o[c]?.[0];s.querySelectorAll("[data-page-away]").forEach(C=>C.removeAttribute("data-page-away")),r=[],a=[];const E=[];for(const C of h(s))if(C.matches(".grid,.tiles,.layout")||C.matches(".storyPages")&&C.offsetHeight>n.clientHeight){a.push(C);const B=h(C),M=C.matches(".layout,.storyPages")?1:Math.min(3,i.clientWidth>=600?3:2);for(let b=0;b<B.length;b+=M)E.push(B.slice(b,b+M));r.push(...B)}else r.push(C),E.push([C]);s.style.transform="",o=[];let A=[];for(const C of E){const B=[...A,...C];f(B),A.length&&s.offsetHeight>n.clientHeight+1?(o.push(A),A=C):A=B}A.length&&o.push(A);const T=v?o.findIndex(C=>C.includes(v)):-1;c=p?0:T>=0?T:Math.min(c,Math.max(0,o.length-1)),x()}function m(){cancelAnimationFrame(l),l=requestAnimationFrame(()=>g())}return d.addEventListener("click",()=>{c&&(c--,x())}),u.addEventListener("click",()=>{c+1<o.length&&(c++,x())}),new ResizeObserver(m).observe(i),t.addEventListener("change",m),i.addEventListener("load",m,!0),document.fonts.ready.then(m),g}const li=document.querySelector("#app"),yf=document.querySelector("#gamePages"),Mf=matchMedia("(max-width:760px), (pointer:coarse) and (max-height:540px)"),Sf=i=>li.querySelector('[data-act="'+i+'"]');function Nr(i,e,t){const n=document.createElement("label"),s=document.createElement("select");n.append(i,s);for(const r of li.querySelectorAll("button[data-act]")){if(!e.some(o=>r.dataset.act.startsWith(o)))continue;const a=new Option(r.textContent.trim(),r.dataset.act);r.classList.contains("chosen")&&(a.selected=!0),s.add(a)}s.onchange=()=>Sf(s.value)?.click(),t.append(n)}function Ad(i){const e=document.createElement("button");e.type="button",e.dataset.act="map",e.textContent="マップ",i.append(e);const t=document.createElement("button");t.type="button",t.dataset.act="reset",t.textContent="最初から",t.setAttribute("aria-label","全進行をリセットしてタイトルに戻る"),i.append(t)}function Ef(){const i=li.querySelector(".sectionHead"),e=document.createElement("div");e.className="workBar",e.innerHTML="<strong>調色</strong>",Ad(e),i.after(e);const t=li.querySelector('[data-act^="pig/"]').parentElement;if(t.children.length>6){const n=document.createElement("div");n.className="compactPicker",Nr("顔料",["pig/"],n),t.after(n),t.classList.add("manyPigments")}}function Tf(){const i=li.querySelector(".layout > .panel"),e=document.createElement("div");e.className="compactPicker paintPicker",Nr("場所",["region/"],e),Nr("筆・模様",["tool/"],e),Nr("質感",["finish/"],e),i.append(e);const t=document.createElement("div");t.className="paintActions";const n=li.querySelector(".layout > .panel:last-child");for(const r of n.querySelectorAll("button,#coverage"))t.append(r);n.append(t);const s=document.createElement("div");s.className="workBar",s.innerHTML="<strong>塗装</strong>",Ad(s),li.querySelector(".sectionHead").after(s)}const wf=bf(li,yf,Mf);const ac="181",Af=0,Vc=1,Cf=2,Cd=1,Rf=2,Gn=3,Zn=0,Yt=1,Sn=2,jn=0,ts=1,zc=2,Hc=3,Gc=4,If=5,Ti=100,Pf=101,Df=102,Lf=103,Ff=104,Nf=200,Uf=201,Bf=202,Of=203,io=204,so=205,kf=206,Vf=207,zf=208,Hf=209,Gf=210,Wf=211,Xf=212,qf=213,Yf=214,ro=0,ao=1,oo=2,as=3,co=4,lo=5,uo=6,ho=7,Rd=0,jf=1,Kf=2,di=0,$f=1,Zf=2,Jf=3,Qf=4,ep=5,tp=6,np=7,Wc="attached",ip="detached",Id=300,os=301,cs=302,fo=303,po=304,ta=306,ls=1e3,wn=1001,Xr=1002,zt=1003,Pd=1004,Ns=1005,Nt=1006,Ur=1007,qn=1008,In=1009,Dd=1010,Ld=1011,Hs=1012,oc=1013,Li=1014,pn=1015,gs=1016,cc=1017,lc=1018,Gs=1020,Fd=35902,Nd=35899,Ud=1021,Bd=1022,sn=1023,Ws=1026,Xs=1027,na=1028,dc=1029,uc=1030,hc=1031,fc=1033,Br=33776,Or=33777,kr=33778,Vr=33779,mo=35840,xo=35841,go=35842,_o=35843,vo=36196,bo=37492,yo=37496,Mo=37808,So=37809,Eo=37810,To=37811,wo=37812,Ao=37813,Co=37814,Ro=37815,Io=37816,Po=37817,Do=37818,Lo=37819,Fo=37820,No=37821,Uo=36492,Bo=36494,Oo=36495,ko=36283,Vo=36284,zo=36285,Ho=36286,qs=2300,Ys=2301,xa=2302,Xc=2400,qc=2401,Yc=2402,sp=2500,rp=0,Od=1,Go=2,ap=3200,op=3201,kd=0,cp=1,ai="",Ct="srgb",Gt="srgb-linear",qr="linear",lt="srgb",Ui=7680,jc=519,lp=512,dp=513,up=514,Vd=515,hp=516,fp=517,pp=518,mp=519,Wo=35044,Kc="300 es",An=2e3,Yr=2001;function zd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function js(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function xp(){const i=js("canvas");return i.style.display="block",i}const $c={};function jr(...i){const e="THREE."+i.shift();console.log(e,...i)}function ye(...i){const e="THREE."+i.shift();console.warn(e,...i)}function Ge(...i){const e="THREE."+i.shift();console.error(e,...i)}function Ks(...i){const e=i.join(" ");e in $c||($c[e]=!0,ye(...i))}function gp(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}class _s{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Lt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Zc=1234567;const Bs=Math.PI/180,ds=180/Math.PI;function gn(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Lt[i&255]+Lt[i>>8&255]+Lt[i>>16&255]+Lt[i>>24&255]+"-"+Lt[e&255]+Lt[e>>8&255]+"-"+Lt[e>>16&15|64]+Lt[e>>24&255]+"-"+Lt[t&63|128]+Lt[t>>8&255]+"-"+Lt[t>>16&255]+Lt[t>>24&255]+Lt[n&255]+Lt[n>>8&255]+Lt[n>>16&255]+Lt[n>>24&255]).toLowerCase()}function Xe(i,e,t){return Math.max(e,Math.min(t,i))}function pc(i,e){return(i%e+e)%e}function _p(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function vp(i,e,t){return i!==e?(t-i)/(e-i):0}function Os(i,e,t){return(1-t)*i+t*e}function bp(i,e,t,n){return Os(i,e,1-Math.exp(-t*n))}function yp(i,e=1){return e-Math.abs(pc(i,e*2)-e)}function Mp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Sp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Ep(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Tp(i,e){return i+Math.random()*(e-i)}function wp(i){return i*(.5-Math.random())}function Ap(i){i!==void 0&&(Zc=i);let e=Zc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Cp(i){return i*Bs}function Rp(i){return i*ds}function Ip(i){return(i&i-1)===0&&i!==0}function Pp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Dp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Lp(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),d=a((e+n)/2),u=r((e-n)/2),h=a((e-n)/2),f=r((n-e)/2),x=a((n-e)/2);switch(s){case"XYX":i.set(o*d,c*u,c*h,o*l);break;case"YZY":i.set(c*h,o*d,c*u,o*l);break;case"ZXZ":i.set(c*u,c*h,o*d,o*l);break;case"XZX":i.set(o*d,c*x,c*f,o*l);break;case"YXY":i.set(c*f,o*d,c*x,o*l);break;case"ZYZ":i.set(c*x,c*f,o*d,o*l);break;default:ye("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function hn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function st(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Fp={DEG2RAD:Bs,RAD2DEG:ds,generateUUID:gn,clamp:Xe,euclideanModulo:pc,mapLinear:_p,inverseLerp:vp,lerp:Os,damp:bp,pingpong:yp,smoothstep:Mp,smootherstep:Sp,randInt:Ep,randFloat:Tp,randFloatSpread:wp,seededRandom:Ap,degToRad:Cp,radToDeg:Rp,isPowerOfTwo:Ip,ceilPowerOfTwo:Pp,floorPowerOfTwo:Dp,setQuaternionFromProperEuler:Lp,normalize:st,denormalize:hn};class Qe{constructor(e=0,t=0){Qe.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Xe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class fi{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],d=n[s+2],u=n[s+3],h=r[a+0],f=r[a+1],x=r[a+2],g=r[a+3];if(o<=0){e[t+0]=c,e[t+1]=l,e[t+2]=d,e[t+3]=u;return}if(o>=1){e[t+0]=h,e[t+1]=f,e[t+2]=x,e[t+3]=g;return}if(u!==g||c!==h||l!==f||d!==x){let m=c*h+l*f+d*x+u*g;m<0&&(h=-h,f=-f,x=-x,g=-g,m=-m);let p=1-o;if(m<.9995){const S=Math.acos(m),v=Math.sin(S);p=Math.sin(p*S)/v,o=Math.sin(o*S)/v,c=c*p+h*o,l=l*p+f*o,d=d*p+x*o,u=u*p+g*o}else{c=c*p+h*o,l=l*p+f*o,d=d*p+x*o,u=u*p+g*o;const S=1/Math.sqrt(c*c+l*l+d*d+u*u);c*=S,l*=S,d*=S,u*=S}}e[t]=c,e[t+1]=l,e[t+2]=d,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],c=n[s+1],l=n[s+2],d=n[s+3],u=r[a],h=r[a+1],f=r[a+2],x=r[a+3];return e[t]=o*x+d*u+c*f-l*h,e[t+1]=c*x+d*h+l*u-o*f,e[t+2]=l*x+d*f+o*h-c*u,e[t+3]=d*x-o*u-c*h-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),d=o(s/2),u=o(r/2),h=c(n/2),f=c(s/2),x=c(r/2);switch(a){case"XYZ":this._x=h*d*u+l*f*x,this._y=l*f*u-h*d*x,this._z=l*d*x+h*f*u,this._w=l*d*u-h*f*x;break;case"YXZ":this._x=h*d*u+l*f*x,this._y=l*f*u-h*d*x,this._z=l*d*x-h*f*u,this._w=l*d*u+h*f*x;break;case"ZXY":this._x=h*d*u-l*f*x,this._y=l*f*u+h*d*x,this._z=l*d*x+h*f*u,this._w=l*d*u-h*f*x;break;case"ZYX":this._x=h*d*u-l*f*x,this._y=l*f*u+h*d*x,this._z=l*d*x-h*f*u,this._w=l*d*u+h*f*x;break;case"YZX":this._x=h*d*u+l*f*x,this._y=l*f*u+h*d*x,this._z=l*d*x-h*f*u,this._w=l*d*u-h*f*x;break;case"XZY":this._x=h*d*u-l*f*x,this._y=l*f*u-h*d*x,this._z=l*d*x+h*f*u,this._w=l*d*u+h*f*x;break;default:ye("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],d=t[6],u=t[10],h=n+o+u;if(h>0){const f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(d-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>u){const f=2*Math.sqrt(1+n-o-u);this._w=(d-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>u){const f=2*Math.sqrt(1+o-n-u);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+d)/f}else{const f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Xe(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,d=t._w;return this._x=n*d+a*o+s*l-r*c,this._y=s*d+a*c+r*o-n*l,this._z=r*d+a*l+n*c-s*o,this._w=a*d-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t<=0)return this;if(t>=1)return this.copy(e);let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){const l=Math.acos(o),d=Math.sin(l);c=Math.sin(c*l)/d,t=Math.sin(t*l)/d,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(e=0,t=0,n=0){U.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Jc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Jc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),d=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+c*l+a*u-o*d,this.y=n+c*d+o*l-r*u,this.z=s+c*u+r*d-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this.z=Xe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this.z=Xe(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ga.copy(this).projectOnVector(e),this.sub(ga)}reflect(e){return this.sub(ga.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Xe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ga=new U,Jc=new fi;class Ve{constructor(e,t,n,s,r,a,o,c,l){Ve.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){const d=this.elements;return d[0]=e,d[1]=s,d[2]=o,d[3]=t,d[4]=r,d[5]=c,d[6]=n,d[7]=a,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],d=n[4],u=n[7],h=n[2],f=n[5],x=n[8],g=s[0],m=s[3],p=s[6],S=s[1],v=s[4],E=s[7],A=s[2],T=s[5],C=s[8];return r[0]=a*g+o*S+c*A,r[3]=a*m+o*v+c*T,r[6]=a*p+o*E+c*C,r[1]=l*g+d*S+u*A,r[4]=l*m+d*v+u*T,r[7]=l*p+d*E+u*C,r[2]=h*g+f*S+x*A,r[5]=h*m+f*v+x*T,r[8]=h*p+f*E+x*C,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8];return t*a*d-t*o*l-n*r*d+n*o*c+s*r*l-s*a*c}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8],u=d*a-o*l,h=o*c-d*r,f=l*r-a*c,x=t*u+n*h+s*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/x;return e[0]=u*g,e[1]=(s*l-d*n)*g,e[2]=(o*n-s*a)*g,e[3]=h*g,e[4]=(d*t-s*c)*g,e[5]=(s*r-o*t)*g,e[6]=f*g,e[7]=(n*c-l*t)*g,e[8]=(a*t-n*r)*g,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(_a.makeScale(e,t)),this}rotate(e){return this.premultiply(_a.makeRotation(-e)),this}translate(e,t){return this.premultiply(_a.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const _a=new Ve,Qc=new Ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),el=new Ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Np(){const i={enabled:!0,workingColorSpace:Gt,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===lt&&(s.r=Kn(s.r),s.g=Kn(s.g),s.b=Kn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===lt&&(s.r=ns(s.r),s.g=ns(s.g),s.b=ns(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ai?qr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ks("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ks("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Gt]:{primaries:e,whitePoint:n,transfer:qr,toXYZ:Qc,fromXYZ:el,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ct},outputColorSpaceConfig:{drawingBufferColorSpace:Ct}},[Ct]:{primaries:e,whitePoint:n,transfer:lt,toXYZ:Qc,fromXYZ:el,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ct}}}),i}const tt=Np();function Kn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ns(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Bi;class Up{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Bi===void 0&&(Bi=js("canvas")),Bi.width=e.width,Bi.height=e.height;const s=Bi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Bi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=js("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Kn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Kn(t[n]/255)*255):t[n]=Kn(t[n]);return{data:t,width:e.width,height:e.height}}else return ye("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Bp=0;class mc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=gn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(va(s[a].image)):r.push(va(s[a]))}else r=va(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function va(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Up.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ye("Texture: Unable to serialize Texture."),{})}let Op=0;const ba=new U;class Et extends _s{constructor(e=Et.DEFAULT_IMAGE,t=Et.DEFAULT_MAPPING,n=wn,s=wn,r=Nt,a=qn,o=sn,c=In,l=Et.DEFAULT_ANISOTROPY,d=ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Op++}),this.uuid=gn(),this.name="",this.source=new mc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Qe(0,0),this.repeat=new Qe(1,1),this.center=new Qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ba).x}get height(){return this.source.getSize(ba).y}get depth(){return this.source.getSize(ba).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){ye(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){ye(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Id)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ls:e.x=e.x-Math.floor(e.x);break;case wn:e.x=e.x<0?0:1;break;case Xr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ls:e.y=e.y-Math.floor(e.y);break;case wn:e.y=e.y<0?0:1;break;case Xr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Et.DEFAULT_IMAGE=null;Et.DEFAULT_MAPPING=Id;Et.DEFAULT_ANISOTROPY=1;class it{constructor(e=0,t=0,n=0,s=1){it.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const c=e.elements,l=c[0],d=c[4],u=c[8],h=c[1],f=c[5],x=c[9],g=c[2],m=c[6],p=c[10];if(Math.abs(d-h)<.01&&Math.abs(u-g)<.01&&Math.abs(x-m)<.01){if(Math.abs(d+h)<.1&&Math.abs(u+g)<.1&&Math.abs(x+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const v=(l+1)/2,E=(f+1)/2,A=(p+1)/2,T=(d+h)/4,C=(u+g)/4,B=(x+m)/4;return v>E&&v>A?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=T/n,r=C/n):E>A?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=T/s,r=B/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=C/r,s=B/r),this.set(n,s,r,t),this}let S=Math.sqrt((m-x)*(m-x)+(u-g)*(u-g)+(h-d)*(h-d));return Math.abs(S)<.001&&(S=1),this.x=(m-x)/S,this.y=(u-g)/S,this.z=(h-d)/S,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this.z=Xe(this.z,e.z,t.z),this.w=Xe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this.z=Xe(this.z,e,t),this.w=Xe(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class kp extends _s{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new it(0,0,e,t),this.scissorTest=!1,this.viewport=new it(0,0,e,t);const s={width:e,height:t,depth:n.depth},r=new Et(s);this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:Nt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new mc(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class hi extends kp{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Hd extends Et{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=zt,this.minFilter=zt,this.wrapR=wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Vp extends Et{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=zt,this.minFilter=zt,this.wrapR=wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ln{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ln.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ln.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=ln.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ln):ln.fromBufferAttribute(r,a),ln.applyMatrix4(e.matrixWorld),this.expandByPoint(ln);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),rr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),rr.copy(n.boundingBox)),rr.applyMatrix4(e.matrixWorld),this.union(rr)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ln),ln.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ts),ar.subVectors(this.max,Ts),Oi.subVectors(e.a,Ts),ki.subVectors(e.b,Ts),Vi.subVectors(e.c,Ts),Jn.subVectors(ki,Oi),Qn.subVectors(Vi,ki),xi.subVectors(Oi,Vi);let t=[0,-Jn.z,Jn.y,0,-Qn.z,Qn.y,0,-xi.z,xi.y,Jn.z,0,-Jn.x,Qn.z,0,-Qn.x,xi.z,0,-xi.x,-Jn.y,Jn.x,0,-Qn.y,Qn.x,0,-xi.y,xi.x,0];return!ya(t,Oi,ki,Vi,ar)||(t=[1,0,0,0,1,0,0,0,1],!ya(t,Oi,ki,Vi,ar))?!1:(or.crossVectors(Jn,Qn),t=[or.x,or.y,or.z],ya(t,Oi,ki,Vi,ar))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ln).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ln).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Un[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Un[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Un[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Un[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Un[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Un[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Un[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Un[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Un),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Un=[new U,new U,new U,new U,new U,new U,new U,new U],ln=new U,rr=new Ln,Oi=new U,ki=new U,Vi=new U,Jn=new U,Qn=new U,xi=new U,Ts=new U,ar=new U,or=new U,gi=new U;function ya(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){gi.fromArray(i,r);const o=s.x*Math.abs(gi.x)+s.y*Math.abs(gi.y)+s.z*Math.abs(gi.z),c=e.dot(gi),l=t.dot(gi),d=n.dot(gi);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>o)return!1}return!0}const zp=new Ln,ws=new U,Ma=new U;class Fn{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):zp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ws.subVectors(e,this.center);const t=ws.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ws,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ma.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ws.copy(e.center).add(Ma)),this.expandByPoint(ws.copy(e.center).sub(Ma))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Bn=new U,Sa=new U,cr=new U,ei=new U,Ea=new U,lr=new U,Ta=new U;class Qs{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Bn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Bn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Bn.copy(this.origin).addScaledVector(this.direction,t),Bn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Sa.copy(e).add(t).multiplyScalar(.5),cr.copy(t).sub(e).normalize(),ei.copy(this.origin).sub(Sa);const r=e.distanceTo(t)*.5,a=-this.direction.dot(cr),o=ei.dot(this.direction),c=-ei.dot(cr),l=ei.lengthSq(),d=Math.abs(1-a*a);let u,h,f,x;if(d>0)if(u=a*c-o,h=a*o-c,x=r*d,u>=0)if(h>=-x)if(h<=x){const g=1/d;u*=g,h*=g,f=u*(u+a*h+2*o)+h*(a*u+h+2*c)+l}else h=r,u=Math.max(0,-(a*h+o)),f=-u*u+h*(h+2*c)+l;else h=-r,u=Math.max(0,-(a*h+o)),f=-u*u+h*(h+2*c)+l;else h<=-x?(u=Math.max(0,-(-a*r+o)),h=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+h*(h+2*c)+l):h<=x?(u=0,h=Math.min(Math.max(-r,-c),r),f=h*(h+2*c)+l):(u=Math.max(0,-(a*r+o)),h=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+h*(h+2*c)+l);else h=a>0?-r:r,u=Math.max(0,-(a*h+o)),f=-u*u+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Sa).addScaledVector(cr,h),f}intersectSphere(e,t){Bn.subVectors(e.center,this.origin);const n=Bn.dot(this.direction),s=Bn.dot(Bn)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c;const l=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,s=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,s=(e.min.x-h.x)*l),d>=0?(r=(e.min.y-h.y)*d,a=(e.max.y-h.y)*d):(r=(e.max.y-h.y)*d,a=(e.min.y-h.y)*d),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-h.z)*u,c=(e.max.z-h.z)*u):(o=(e.max.z-h.z)*u,c=(e.min.z-h.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Bn)!==null}intersectTriangle(e,t,n,s,r){Ea.subVectors(t,e),lr.subVectors(n,e),Ta.crossVectors(Ea,lr);let a=this.direction.dot(Ta),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ei.subVectors(this.origin,e);const c=o*this.direction.dot(lr.crossVectors(ei,lr));if(c<0)return null;const l=o*this.direction.dot(Ea.cross(ei));if(l<0||c+l>a)return null;const d=-o*ei.dot(Ta);return d<0?null:this.at(d/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ze{constructor(e,t,n,s,r,a,o,c,l,d,u,h,f,x,g,m){ze.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,d,u,h,f,x,g,m)}set(e,t,n,s,r,a,o,c,l,d,u,h,f,x,g,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=d,p[10]=u,p[14]=h,p[3]=f,p[7]=x,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ze().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/zi.setFromMatrixColumn(e,0).length(),r=1/zi.setFromMatrixColumn(e,1).length(),a=1/zi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),d=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const h=a*d,f=a*u,x=o*d,g=o*u;t[0]=c*d,t[4]=-c*u,t[8]=l,t[1]=f+x*l,t[5]=h-g*l,t[9]=-o*c,t[2]=g-h*l,t[6]=x+f*l,t[10]=a*c}else if(e.order==="YXZ"){const h=c*d,f=c*u,x=l*d,g=l*u;t[0]=h+g*o,t[4]=x*o-f,t[8]=a*l,t[1]=a*u,t[5]=a*d,t[9]=-o,t[2]=f*o-x,t[6]=g+h*o,t[10]=a*c}else if(e.order==="ZXY"){const h=c*d,f=c*u,x=l*d,g=l*u;t[0]=h-g*o,t[4]=-a*u,t[8]=x+f*o,t[1]=f+x*o,t[5]=a*d,t[9]=g-h*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const h=a*d,f=a*u,x=o*d,g=o*u;t[0]=c*d,t[4]=x*l-f,t[8]=h*l+g,t[1]=c*u,t[5]=g*l+h,t[9]=f*l-x,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const h=a*c,f=a*l,x=o*c,g=o*l;t[0]=c*d,t[4]=g-h*u,t[8]=x*u+f,t[1]=u,t[5]=a*d,t[9]=-o*d,t[2]=-l*d,t[6]=f*u+x,t[10]=h-g*u}else if(e.order==="XZY"){const h=a*c,f=a*l,x=o*c,g=o*l;t[0]=c*d,t[4]=-u,t[8]=l*d,t[1]=h*u+g,t[5]=a*d,t[9]=f*u-x,t[2]=x*u-f,t[6]=o*d,t[10]=g*u+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Hp,e,Gp)}lookAt(e,t,n){const s=this.elements;return $t.subVectors(e,t),$t.lengthSq()===0&&($t.z=1),$t.normalize(),ti.crossVectors(n,$t),ti.lengthSq()===0&&(Math.abs(n.z)===1?$t.x+=1e-4:$t.z+=1e-4,$t.normalize(),ti.crossVectors(n,$t)),ti.normalize(),dr.crossVectors($t,ti),s[0]=ti.x,s[4]=dr.x,s[8]=$t.x,s[1]=ti.y,s[5]=dr.y,s[9]=$t.y,s[2]=ti.z,s[6]=dr.z,s[10]=$t.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],d=n[1],u=n[5],h=n[9],f=n[13],x=n[2],g=n[6],m=n[10],p=n[14],S=n[3],v=n[7],E=n[11],A=n[15],T=s[0],C=s[4],B=s[8],M=s[12],b=s[1],I=s[5],F=s[9],H=s[13],j=s[2],X=s[6],K=s[10],Q=s[14],G=s[3],ie=s[7],ae=s[11],we=s[15];return r[0]=a*T+o*b+c*j+l*G,r[4]=a*C+o*I+c*X+l*ie,r[8]=a*B+o*F+c*K+l*ae,r[12]=a*M+o*H+c*Q+l*we,r[1]=d*T+u*b+h*j+f*G,r[5]=d*C+u*I+h*X+f*ie,r[9]=d*B+u*F+h*K+f*ae,r[13]=d*M+u*H+h*Q+f*we,r[2]=x*T+g*b+m*j+p*G,r[6]=x*C+g*I+m*X+p*ie,r[10]=x*B+g*F+m*K+p*ae,r[14]=x*M+g*H+m*Q+p*we,r[3]=S*T+v*b+E*j+A*G,r[7]=S*C+v*I+E*X+A*ie,r[11]=S*B+v*F+E*K+A*ae,r[15]=S*M+v*H+E*Q+A*we,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],d=e[2],u=e[6],h=e[10],f=e[14],x=e[3],g=e[7],m=e[11],p=e[15];return x*(+r*c*u-s*l*u-r*o*h+n*l*h+s*o*f-n*c*f)+g*(+t*c*f-t*l*h+r*a*h-s*a*f+s*l*d-r*c*d)+m*(+t*l*u-t*o*f-r*a*u+n*a*f+r*o*d-n*l*d)+p*(-s*o*d-t*c*u+t*o*h+s*a*u-n*a*h+n*c*d)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8],u=e[9],h=e[10],f=e[11],x=e[12],g=e[13],m=e[14],p=e[15],S=u*m*l-g*h*l+g*c*f-o*m*f-u*c*p+o*h*p,v=x*h*l-d*m*l-x*c*f+a*m*f+d*c*p-a*h*p,E=d*g*l-x*u*l+x*o*f-a*g*f-d*o*p+a*u*p,A=x*u*c-d*g*c-x*o*h+a*g*h+d*o*m-a*u*m,T=t*S+n*v+s*E+r*A;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/T;return e[0]=S*C,e[1]=(g*h*r-u*m*r-g*s*f+n*m*f+u*s*p-n*h*p)*C,e[2]=(o*m*r-g*c*r+g*s*l-n*m*l-o*s*p+n*c*p)*C,e[3]=(u*c*r-o*h*r-u*s*l+n*h*l+o*s*f-n*c*f)*C,e[4]=v*C,e[5]=(d*m*r-x*h*r+x*s*f-t*m*f-d*s*p+t*h*p)*C,e[6]=(x*c*r-a*m*r-x*s*l+t*m*l+a*s*p-t*c*p)*C,e[7]=(a*h*r-d*c*r+d*s*l-t*h*l-a*s*f+t*c*f)*C,e[8]=E*C,e[9]=(x*u*r-d*g*r-x*n*f+t*g*f+d*n*p-t*u*p)*C,e[10]=(a*g*r-x*o*r+x*n*l-t*g*l-a*n*p+t*o*p)*C,e[11]=(d*o*r-a*u*r-d*n*l+t*u*l+a*n*f-t*o*f)*C,e[12]=A*C,e[13]=(d*g*s-x*u*s+x*n*h-t*g*h-d*n*m+t*u*m)*C,e[14]=(x*o*s-a*g*s-x*n*c+t*g*c+a*n*m-t*o*m)*C,e[15]=(a*u*s-d*o*s+d*n*c-t*u*c-a*n*h+t*o*h)*C,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,d=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,d*o+n,d*c-s*a,0,l*c-s*o,d*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,d=a+a,u=o+o,h=r*l,f=r*d,x=r*u,g=a*d,m=a*u,p=o*u,S=c*l,v=c*d,E=c*u,A=n.x,T=n.y,C=n.z;return s[0]=(1-(g+p))*A,s[1]=(f+E)*A,s[2]=(x-v)*A,s[3]=0,s[4]=(f-E)*T,s[5]=(1-(h+p))*T,s[6]=(m+S)*T,s[7]=0,s[8]=(x+v)*C,s[9]=(m-S)*C,s[10]=(1-(h+g))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=zi.set(s[0],s[1],s[2]).length();const a=zi.set(s[4],s[5],s[6]).length(),o=zi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],dn.copy(this);const l=1/r,d=1/a,u=1/o;return dn.elements[0]*=l,dn.elements[1]*=l,dn.elements[2]*=l,dn.elements[4]*=d,dn.elements[5]*=d,dn.elements[6]*=d,dn.elements[8]*=u,dn.elements[9]*=u,dn.elements[10]*=u,t.setFromRotationMatrix(dn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=An,c=!1){const l=this.elements,d=2*r/(t-e),u=2*r/(n-s),h=(t+e)/(t-e),f=(n+s)/(n-s);let x,g;if(c)x=r/(a-r),g=a*r/(a-r);else if(o===An)x=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Yr)x=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=An,c=!1){const l=this.elements,d=2/(t-e),u=2/(n-s),h=-(t+e)/(t-e),f=-(n+s)/(n-s);let x,g;if(c)x=1/(a-r),g=a/(a-r);else if(o===An)x=-2/(a-r),g=-(a+r)/(a-r);else if(o===Yr)x=-1/(a-r),g=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=x,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const zi=new U,dn=new ze,Hp=new U(0,0,0),Gp=new U(1,1,1),ti=new U,dr=new U,$t=new U,tl=new ze,nl=new fi;class Pn{constructor(e=0,t=0,n=0,s=Pn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],d=s[9],u=s[2],h=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Xe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Xe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Xe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,f),this._y=0);break;default:ye("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return tl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(tl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return nl.setFromEuler(this),this.setFromQuaternion(nl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Pn.DEFAULT_ORDER="XYZ";class xc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Wp=0;const il=new U,Hi=new fi,On=new ze,ur=new U,As=new U,Xp=new U,qp=new fi,sl=new U(1,0,0),rl=new U(0,1,0),al=new U(0,0,1),ol={type:"added"},Yp={type:"removed"},Gi={type:"childadded",child:null},wa={type:"childremoved",child:null};class gt extends _s{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=gn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=gt.DEFAULT_UP.clone();const e=new U,t=new Pn,n=new fi,s=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ze},normalMatrix:{value:new Ve}}),this.matrix=new ze,this.matrixWorld=new ze,this.matrixAutoUpdate=gt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Hi.setFromAxisAngle(e,t),this.quaternion.multiply(Hi),this}rotateOnWorldAxis(e,t){return Hi.setFromAxisAngle(e,t),this.quaternion.premultiply(Hi),this}rotateX(e){return this.rotateOnAxis(sl,e)}rotateY(e){return this.rotateOnAxis(rl,e)}rotateZ(e){return this.rotateOnAxis(al,e)}translateOnAxis(e,t){return il.copy(e).applyQuaternion(this.quaternion),this.position.add(il.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(sl,e)}translateY(e){return this.translateOnAxis(rl,e)}translateZ(e){return this.translateOnAxis(al,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(On.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ur.copy(e):ur.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),As.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?On.lookAt(As,ur,this.up):On.lookAt(ur,As,this.up),this.quaternion.setFromRotationMatrix(On),s&&(On.extractRotation(s.matrixWorld),Hi.setFromRotationMatrix(On),this.quaternion.premultiply(Hi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ge("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ol),Gi.child=e,this.dispatchEvent(Gi),Gi.child=null):Ge("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Yp),wa.child=e,this.dispatchEvent(wa),wa.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),On.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),On.multiply(e.parent.matrixWorld)),e.applyMatrix4(On),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ol),Gi.child=e,this.dispatchEvent(Gi),Gi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(As,e,Xp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(As,qp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){const u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),d=a(e.images),u=a(e.shapes),h=a(e.skeletons),f=a(e.animations),x=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),d.length>0&&(n.images=d),u.length>0&&(n.shapes=u),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){const c=[];for(const l in o){const d=o[l];delete d.metadata,c.push(d)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}gt.DEFAULT_UP=new U(0,1,0);gt.DEFAULT_MATRIX_AUTO_UPDATE=!0;gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const un=new U,kn=new U,Aa=new U,Vn=new U,Wi=new U,Xi=new U,cl=new U,Ca=new U,Ra=new U,Ia=new U,Pa=new it,Da=new it,La=new it;class fn{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),un.subVectors(e,t),s.cross(un);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){un.subVectors(s,t),kn.subVectors(n,t),Aa.subVectors(e,t);const a=un.dot(un),o=un.dot(kn),c=un.dot(Aa),l=kn.dot(kn),d=kn.dot(Aa),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;const h=1/u,f=(l*c-o*d)*h,x=(a*d-o*c)*h;return r.set(1-f-x,x,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Vn)===null?!1:Vn.x>=0&&Vn.y>=0&&Vn.x+Vn.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,Vn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Vn.x),c.addScaledVector(a,Vn.y),c.addScaledVector(o,Vn.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return Pa.setScalar(0),Da.setScalar(0),La.setScalar(0),Pa.fromBufferAttribute(e,t),Da.fromBufferAttribute(e,n),La.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Pa,r.x),a.addScaledVector(Da,r.y),a.addScaledVector(La,r.z),a}static isFrontFacing(e,t,n,s){return un.subVectors(n,t),kn.subVectors(e,t),un.cross(kn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return un.subVectors(this.c,this.b),kn.subVectors(this.a,this.b),un.cross(kn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return fn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return fn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return fn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return fn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return fn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;Wi.subVectors(s,n),Xi.subVectors(r,n),Ca.subVectors(e,n);const c=Wi.dot(Ca),l=Xi.dot(Ca);if(c<=0&&l<=0)return t.copy(n);Ra.subVectors(e,s);const d=Wi.dot(Ra),u=Xi.dot(Ra);if(d>=0&&u<=d)return t.copy(s);const h=c*u-d*l;if(h<=0&&c>=0&&d<=0)return a=c/(c-d),t.copy(n).addScaledVector(Wi,a);Ia.subVectors(e,r);const f=Wi.dot(Ia),x=Xi.dot(Ia);if(x>=0&&f<=x)return t.copy(r);const g=f*l-c*x;if(g<=0&&l>=0&&x<=0)return o=l/(l-x),t.copy(n).addScaledVector(Xi,o);const m=d*x-f*u;if(m<=0&&u-d>=0&&f-x>=0)return cl.subVectors(r,s),o=(u-d)/(u-d+(f-x)),t.copy(s).addScaledVector(cl,o);const p=1/(m+g+h);return a=g*p,o=h*p,t.copy(n).addScaledVector(Wi,a).addScaledVector(Xi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Gd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ni={h:0,s:0,l:0},hr={h:0,s:0,l:0};function Fa(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Ue{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ct){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=tt.workingColorSpace){return this.r=e,this.g=t,this.b=n,tt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=tt.workingColorSpace){if(e=pc(e,1),t=Xe(t,0,1),n=Xe(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Fa(a,r,e+1/3),this.g=Fa(a,r,e),this.b=Fa(a,r,e-1/3)}return tt.colorSpaceToWorking(this,s),this}setStyle(e,t=Ct){function n(r){r!==void 0&&parseFloat(r)<1&&ye("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ye("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);ye("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ct){const n=Gd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ye("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Kn(e.r),this.g=Kn(e.g),this.b=Kn(e.b),this}copyLinearToSRGB(e){return this.r=ns(e.r),this.g=ns(e.g),this.b=ns(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ct){return tt.workingToColorSpace(Ft.copy(this),e),Math.round(Xe(Ft.r*255,0,255))*65536+Math.round(Xe(Ft.g*255,0,255))*256+Math.round(Xe(Ft.b*255,0,255))}getHexString(e=Ct){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.workingToColorSpace(Ft.copy(this),t);const n=Ft.r,s=Ft.g,r=Ft.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let c,l;const d=(o+a)/2;if(o===a)c=0,l=0;else{const u=a-o;switch(l=d<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=d,e}getRGB(e,t=tt.workingColorSpace){return tt.workingToColorSpace(Ft.copy(this),t),e.r=Ft.r,e.g=Ft.g,e.b=Ft.b,e}getStyle(e=Ct){tt.workingToColorSpace(Ft.copy(this),e);const t=Ft.r,n=Ft.g,s=Ft.b;return e!==Ct?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ni),this.setHSL(ni.h+e,ni.s+t,ni.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ni),e.getHSL(hr);const n=Os(ni.h,hr.h,t),s=Os(ni.s,hr.s,t),r=Os(ni.l,hr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ft=new Ue;Ue.NAMES=Gd;let jp=0;class Cn extends _s{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=gn(),this.name="",this.type="Material",this.blending=ts,this.side=Zn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=io,this.blendDst=so,this.blendEquation=Ti,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=as,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ui,this.stencilZFail=Ui,this.stencilZPass=Ui,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){ye(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){ye(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ts&&(n.blending=this.blending),this.side!==Zn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==io&&(n.blendSrc=this.blendSrc),this.blendDst!==so&&(n.blendDst=this.blendDst),this.blendEquation!==Ti&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==as&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==jc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ui&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ui&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ui&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Ai extends Cn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=Rd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const St=new U,fr=new Qe;let Kp=0;class Ht{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Kp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Wo,this.updateRanges=[],this.gpuType=pn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)fr.fromBufferAttribute(this,t),fr.applyMatrix3(e),this.setXY(t,fr.x,fr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.applyMatrix3(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.applyMatrix4(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.applyNormalMatrix(e),this.setXYZ(t,St.x,St.y,St.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.transformDirection(e),this.setXYZ(t,St.x,St.y,St.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=hn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=st(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=hn(t,this.array)),t}setX(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=hn(t,this.array)),t}setY(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=hn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=hn(t,this.array)),t}setW(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=st(t,this.array),n=st(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=st(t,this.array),n=st(n,this.array),s=st(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=st(t,this.array),n=st(n,this.array),s=st(s,this.array),r=st(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Wo&&(e.usage=this.usage),e}}class Wd extends Ht{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Xd extends Ht{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class $n extends Ht{constructor(e,t,n){super(new Float32Array(e),t,n)}}let $p=0;const Qt=new ze,Na=new gt,qi=new U,Zt=new Ln,Cs=new Ln,At=new U;class _n extends _s{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$p++}),this.uuid=gn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(zd(e)?Xd:Wd)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ve().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Qt.makeRotationFromQuaternion(e),this.applyMatrix4(Qt),this}rotateX(e){return Qt.makeRotationX(e),this.applyMatrix4(Qt),this}rotateY(e){return Qt.makeRotationY(e),this.applyMatrix4(Qt),this}rotateZ(e){return Qt.makeRotationZ(e),this.applyMatrix4(Qt),this}translate(e,t,n){return Qt.makeTranslation(e,t,n),this.applyMatrix4(Qt),this}scale(e,t,n){return Qt.makeScale(e,t,n),this.applyMatrix4(Qt),this}lookAt(e){return Na.lookAt(e),Na.updateMatrix(),this.applyMatrix4(Na.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qi).negate(),this.translate(qi.x,qi.y,qi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new $n(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ye("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ln);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ge("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];Zt.setFromBufferAttribute(r),this.morphTargetsRelative?(At.addVectors(this.boundingBox.min,Zt.min),this.boundingBox.expandByPoint(At),At.addVectors(this.boundingBox.max,Zt.max),this.boundingBox.expandByPoint(At)):(this.boundingBox.expandByPoint(Zt.min),this.boundingBox.expandByPoint(Zt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ge('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ge("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){const n=this.boundingSphere.center;if(Zt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Cs.setFromBufferAttribute(o),this.morphTargetsRelative?(At.addVectors(Zt.min,Cs.min),Zt.expandByPoint(At),At.addVectors(Zt.max,Cs.max),Zt.expandByPoint(At)):(Zt.expandByPoint(Cs.min),Zt.expandByPoint(Cs.max))}Zt.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)At.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(At));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],c=this.morphTargetsRelative;for(let l=0,d=o.count;l<d;l++)At.fromBufferAttribute(o,l),c&&(qi.fromBufferAttribute(e,l),At.add(qi)),s=Math.max(s,n.distanceToSquared(At))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ge('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ge("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ht(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let B=0;B<n.count;B++)o[B]=new U,c[B]=new U;const l=new U,d=new U,u=new U,h=new Qe,f=new Qe,x=new Qe,g=new U,m=new U;function p(B,M,b){l.fromBufferAttribute(n,B),d.fromBufferAttribute(n,M),u.fromBufferAttribute(n,b),h.fromBufferAttribute(r,B),f.fromBufferAttribute(r,M),x.fromBufferAttribute(r,b),d.sub(l),u.sub(l),f.sub(h),x.sub(h);const I=1/(f.x*x.y-x.x*f.y);isFinite(I)&&(g.copy(d).multiplyScalar(x.y).addScaledVector(u,-f.y).multiplyScalar(I),m.copy(u).multiplyScalar(f.x).addScaledVector(d,-x.x).multiplyScalar(I),o[B].add(g),o[M].add(g),o[b].add(g),c[B].add(m),c[M].add(m),c[b].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let B=0,M=S.length;B<M;++B){const b=S[B],I=b.start,F=b.count;for(let H=I,j=I+F;H<j;H+=3)p(e.getX(H+0),e.getX(H+1),e.getX(H+2))}const v=new U,E=new U,A=new U,T=new U;function C(B){A.fromBufferAttribute(s,B),T.copy(A);const M=o[B];v.copy(M),v.sub(A.multiplyScalar(A.dot(M))).normalize(),E.crossVectors(T,M);const I=E.dot(c[B])<0?-1:1;a.setXYZW(B,v.x,v.y,v.z,I)}for(let B=0,M=S.length;B<M;++B){const b=S[B],I=b.start,F=b.count;for(let H=I,j=I+F;H<j;H+=3)C(e.getX(H+0)),C(e.getX(H+1)),C(e.getX(H+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ht(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);const s=new U,r=new U,a=new U,o=new U,c=new U,l=new U,d=new U,u=new U;if(e)for(let h=0,f=e.count;h<f;h+=3){const x=e.getX(h+0),g=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,g),a.fromBufferAttribute(t,m),d.subVectors(a,r),u.subVectors(s,r),d.cross(u),o.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,m),o.add(d),c.add(d),l.add(d),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,f=t.count;h<f;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),d.subVectors(a,r),u.subVectors(s,r),d.cross(u),n.setXYZ(h+0,d.x,d.y,d.z),n.setXYZ(h+1,d.x,d.y,d.z),n.setXYZ(h+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)At.fromBufferAttribute(e,t),At.normalize(),e.setXYZ(t,At.x,At.y,At.z)}toNonIndexed(){function e(o,c){const l=o.array,d=o.itemSize,u=o.normalized,h=new l.constructor(c.length*d);let f=0,x=0;for(let g=0,m=c.length;g<m;g++){o.isInterleavedBufferAttribute?f=c[g]*o.data.stride+o.offset:f=c[g]*d;for(let p=0;p<d;p++)h[x++]=l[f++]}return new Ht(h,d,u)}if(this.index===null)return ye("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new _n,n=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=e(c,n);t.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let d=0,u=l.length;d<u;d++){const h=l[d],f=e(h,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],d=[];for(let u=0,h=l.length;u<h;u++){const f=l[u];d.push(f.toJSON(e.data))}d.length>0&&(s[c]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const l in s){const d=s[l];this.setAttribute(l,d.clone(t))}const r=e.morphAttributes;for(const l in r){const d=[],u=r[l];for(let h=0,f=u.length;h<f;h++)d.push(u[h].clone(t));this.morphAttributes[l]=d}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,d=a.length;l<d;l++){const u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ll=new ze,_i=new Qs,pr=new Fn,dl=new U,mr=new U,xr=new U,gr=new U,Ua=new U,_r=new U,ul=new U,vr=new U;class on extends gt{constructor(e=new _n,t=new Ai){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){_r.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const d=o[c],u=r[c];d!==0&&(Ua.fromBufferAttribute(u,e),a?_r.addScaledVector(Ua,d):_r.addScaledVector(Ua.sub(t),d))}t.add(_r)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),pr.copy(n.boundingSphere),pr.applyMatrix4(r),_i.copy(e.ray).recast(e.near),!(pr.containsPoint(_i.origin)===!1&&(_i.intersectSphere(pr,dl)===null||_i.origin.distanceToSquared(dl)>(e.far-e.near)**2))&&(ll.copy(r).invert(),_i.copy(e.ray).applyMatrix4(ll),!(n.boundingBox!==null&&_i.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,_i)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,d=r.attributes.uv1,u=r.attributes.normal,h=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,g=h.length;x<g;x++){const m=h[x],p=a[m.materialIndex],S=Math.max(m.start,f.start),v=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let E=S,A=v;E<A;E+=3){const T=o.getX(E),C=o.getX(E+1),B=o.getX(E+2);s=br(this,p,e,n,l,d,u,T,C,B),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const x=Math.max(0,f.start),g=Math.min(o.count,f.start+f.count);for(let m=x,p=g;m<p;m+=3){const S=o.getX(m),v=o.getX(m+1),E=o.getX(m+2);s=br(this,a,e,n,l,d,u,S,v,E),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let x=0,g=h.length;x<g;x++){const m=h[x],p=a[m.materialIndex],S=Math.max(m.start,f.start),v=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let E=S,A=v;E<A;E+=3){const T=E,C=E+1,B=E+2;s=br(this,p,e,n,l,d,u,T,C,B),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const x=Math.max(0,f.start),g=Math.min(c.count,f.start+f.count);for(let m=x,p=g;m<p;m+=3){const S=m,v=m+1,E=m+2;s=br(this,a,e,n,l,d,u,S,v,E),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function Zp(i,e,t,n,s,r,a,o){let c;if(e.side===Yt?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===Zn,o),c===null)return null;vr.copy(o),vr.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(vr);return l<t.near||l>t.far?null:{distance:l,point:vr.clone(),object:i}}function br(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,mr),i.getVertexPosition(c,xr),i.getVertexPosition(l,gr);const d=Zp(i,e,t,n,mr,xr,gr,ul);if(d){const u=new U;fn.getBarycoord(ul,mr,xr,gr,u),s&&(d.uv=fn.getInterpolatedAttribute(s,o,c,l,u,new Qe)),r&&(d.uv1=fn.getInterpolatedAttribute(r,o,c,l,u,new Qe)),a&&(d.normal=fn.getInterpolatedAttribute(a,o,c,l,u,new U),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const h={a:o,b:c,c:l,normal:new U,materialIndex:0};fn.getNormal(mr,xr,gr,h.normal),d.face=h,d.barycoord=u}return d}class er extends _n{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],d=[],u=[];let h=0,f=0;x("z","y","x",-1,-1,n,t,e,a,r,0),x("z","y","x",1,-1,n,t,-e,a,r,1),x("x","z","y",1,1,e,n,t,s,a,2),x("x","z","y",1,-1,e,n,-t,s,a,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new $n(l,3)),this.setAttribute("normal",new $n(d,3)),this.setAttribute("uv",new $n(u,2));function x(g,m,p,S,v,E,A,T,C,B,M){const b=E/C,I=A/B,F=E/2,H=A/2,j=T/2,X=C+1,K=B+1;let Q=0,G=0;const ie=new U;for(let ae=0;ae<K;ae++){const we=ae*I-H;for(let et=0;et<X;et++){const at=et*b-F;ie[g]=at*S,ie[m]=we*v,ie[p]=j,l.push(ie.x,ie.y,ie.z),ie[g]=0,ie[m]=0,ie[p]=T>0?1:-1,d.push(ie.x,ie.y,ie.z),u.push(et/C),u.push(1-ae/B),Q+=1}}for(let ae=0;ae<B;ae++)for(let we=0;we<C;we++){const et=h+we+X*ae,at=h+we+X*(ae+1),ut=h+(we+1)+X*(ae+1),ht=h+(we+1)+X*ae;c.push(et,at,ht),c.push(at,ut,ht),G+=6}o.addGroup(f,G,M),f+=G,h+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new er(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function us(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(ye("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Ot(i){const e={};for(let t=0;t<i.length;t++){const n=us(i[t]);for(const s in n)e[s]=n[s]}return e}function Jp(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function qd(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}const Qp={clone:us,merge:Ot};var e0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,t0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Dn extends Cn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=e0,this.fragmentShader=t0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=us(e.uniforms),this.uniformsGroups=Jp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Yd extends gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ze,this.projectionMatrix=new ze,this.projectionMatrixInverse=new ze,this.coordinateSystem=An,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ii=new U,hl=new Qe,fl=new Qe;class qt extends Yd{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ds*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Bs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ds*2*Math.atan(Math.tan(Bs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ii.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ii.x,ii.y).multiplyScalar(-e/ii.z),ii.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ii.x,ii.y).multiplyScalar(-e/ii.z)}getViewSize(e,t){return this.getViewBounds(e,hl,fl),t.subVectors(fl,hl)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Bs*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Yi=-90,ji=1;class n0 extends gt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new qt(Yi,ji,e,t);s.layers=this.layers,this.add(s);const r=new qt(Yi,ji,e,t);r.layers=this.layers,this.add(r);const a=new qt(Yi,ji,e,t);a.layers=this.layers,this.add(a);const o=new qt(Yi,ji,e,t);o.layers=this.layers,this.add(o);const c=new qt(Yi,ji,e,t);c.layers=this.layers,this.add(c);const l=new qt(Yi,ji,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(const l of t)this.remove(l);if(e===An)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Yr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,d]=this.children,u=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;const g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,s),e.render(t,d),e.setRenderTarget(u,h,f),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}}class jd extends Et{constructor(e=[],t=os,n,s,r,a,o,c,l,d){super(e,t,n,s,r,a,o,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class i0 extends hi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new jd(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new er(5,5,5),r=new Dn({name:"CubemapFromEquirect",uniforms:us(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Yt,blending:jn});r.uniforms.tEquirect.value=t;const a=new on(s,r),o=t.minFilter;return t.minFilter===qn&&(t.minFilter=Nt),new n0(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}class oi extends gt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const s0={type:"move"};class Ba{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new oi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new oi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new oi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const g of e.hand.values()){const m=t.getJointPose(g,n),p=this._getHandJoint(l,g);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const d=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],h=d.position.distanceTo(u.position),f=.02,x=.005;l.inputState.pinching&&h>f+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=f-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(s0)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new oi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class r0 extends gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pn,this.environmentIntensity=1,this.environmentRotation=new Pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class a0{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Wo,this.updateRanges=[],this.version=0,this.uuid=gn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=gn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=gn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Bt=new U;class gc{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=hn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=st(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=hn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=hn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=hn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=hn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=st(t,this.array),n=st(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=st(t,this.array),n=st(n,this.array),s=st(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=st(t,this.array),n=st(n,this.array),s=st(s,this.array),r=st(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){jr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Ht(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new gc(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){jr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const pl=new U,ml=new it,xl=new it,o0=new U,gl=new ze,yr=new U,Oa=new Fn,_l=new ze,ka=new Qs;class c0 extends on{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Wc,this.bindMatrix=new ze,this.bindMatrixInverse=new ze,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ln),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,yr),this.boundingBox.expandByPoint(yr)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Fn),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,yr),this.boundingSphere.expandByPoint(yr)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Oa.copy(this.boundingSphere),Oa.applyMatrix4(s),e.ray.intersectsSphere(Oa)!==!1&&(_l.copy(s).invert(),ka.copy(e.ray).applyMatrix4(_l),!(this.boundingBox!==null&&ka.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,ka)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new it,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Wc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===ip?this.bindMatrixInverse.copy(this.bindMatrix).invert():ye("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,s=this.geometry;ml.fromBufferAttribute(s.attributes.skinIndex,e),xl.fromBufferAttribute(s.attributes.skinWeight,e),pl.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const a=xl.getComponent(r);if(a!==0){const o=ml.getComponent(r);gl.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(o0.copy(pl).applyMatrix4(gl),a)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Kd extends gt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class ia extends Et{constructor(e=null,t=1,n=1,s,r,a,o,c,l=zt,d=zt,u,h){super(null,a,o,c,l,d,s,r,u,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const vl=new ze,l0=new ze;class _c{constructor(e=[],t=[]){this.uuid=gn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){ye("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ze)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new ze;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){const o=e[r]?e[r].matrixWorld:l0;vl.multiplyMatrices(o,t[r]),vl.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new _c(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new ia(t,e,e,sn,pn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){const r=e.bones[n];let a=t[r];a===void 0&&(ye("Skeleton: No bone found with UUID:",r),a=new Kd),this.bones.push(a),this.boneInverses.push(new ze().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){const a=t[s];e.bones.push(a.uuid);const o=n[s];e.boneInverses.push(o.toArray())}return e}}class Xo extends Ht{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ki=new ze,bl=new ze,Mr=[],yl=new Ln,d0=new ze,Rs=new on,Is=new Fn;class u0 extends on{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Xo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,d0)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ln),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ki),yl.copy(e.boundingBox).applyMatrix4(Ki),this.boundingBox.union(yl)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ki),Is.copy(e.boundingSphere).applyMatrix4(Ki),this.boundingSphere.union(Is)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Rs.geometry=this.geometry,Rs.material=this.material,Rs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Is.copy(this.boundingSphere),Is.applyMatrix4(n),e.ray.intersectsSphere(Is)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ki),bl.multiplyMatrices(n,Ki),Rs.matrixWorld=bl,Rs.raycast(e,Mr);for(let a=0,o=Mr.length;a<o;a++){const c=Mr[a];c.instanceId=r,c.object=this,t.push(c)}Mr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Xo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ia(new Float32Array(s*this.count),s,this.count,na,pn));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Va=new U,h0=new U,f0=new Ve;class Si{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Va.subVectors(n,t).cross(h0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Va),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||f0.getNormalMatrix(e),s=this.coplanarPoint(Va).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const vi=new Fn,p0=new Qe(.5,.5),Sr=new U;class vc{constructor(e=new Si,t=new Si,n=new Si,s=new Si,r=new Si,a=new Si){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=An,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],d=r[4],u=r[5],h=r[6],f=r[7],x=r[8],g=r[9],m=r[10],p=r[11],S=r[12],v=r[13],E=r[14],A=r[15];if(s[0].setComponents(l-a,f-d,p-x,A-S).normalize(),s[1].setComponents(l+a,f+d,p+x,A+S).normalize(),s[2].setComponents(l+o,f+u,p+g,A+v).normalize(),s[3].setComponents(l-o,f-u,p-g,A-v).normalize(),n)s[4].setComponents(c,h,m,E).normalize(),s[5].setComponents(l-c,f-h,p-m,A-E).normalize();else if(s[4].setComponents(l-c,f-h,p-m,A-E).normalize(),t===An)s[5].setComponents(l+c,f+h,p+m,A+E).normalize();else if(t===Yr)s[5].setComponents(c,h,m,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),vi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),vi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(vi)}intersectsSprite(e){vi.center.set(0,0,0);const t=p0.distanceTo(e.center);return vi.radius=.7071067811865476+t,vi.applyMatrix4(e.matrixWorld),this.intersectsSphere(vi)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Sr.x=s.normal.x>0?e.max.x:e.min.x,Sr.y=s.normal.y>0?e.max.y:e.min.y,Sr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Sr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class $d extends Cn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ue(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Kr=new U,$r=new U,Ml=new ze,Ps=new Qs,Er=new Fn,za=new U,Sl=new U;class bc extends gt{constructor(e=new _n,t=new $d){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Kr.fromBufferAttribute(t,s-1),$r.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Kr.distanceTo($r);e.setAttribute("lineDistance",new $n(n,1))}else ye("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Er.copy(n.boundingSphere),Er.applyMatrix4(s),Er.radius+=r,e.ray.intersectsSphere(Er)===!1)return;Ml.copy(s).invert(),Ps.copy(e.ray).applyMatrix4(Ml);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,d=n.index,h=n.attributes.position;if(d!==null){const f=Math.max(0,a.start),x=Math.min(d.count,a.start+a.count);for(let g=f,m=x-1;g<m;g+=l){const p=d.getX(g),S=d.getX(g+1),v=Tr(this,e,Ps,c,p,S,g);v&&t.push(v)}if(this.isLineLoop){const g=d.getX(x-1),m=d.getX(f),p=Tr(this,e,Ps,c,g,m,x-1);p&&t.push(p)}}else{const f=Math.max(0,a.start),x=Math.min(h.count,a.start+a.count);for(let g=f,m=x-1;g<m;g+=l){const p=Tr(this,e,Ps,c,g,g+1,g);p&&t.push(p)}if(this.isLineLoop){const g=Tr(this,e,Ps,c,x-1,f,x-1);g&&t.push(g)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Tr(i,e,t,n,s,r,a){const o=i.geometry.attributes.position;if(Kr.fromBufferAttribute(o,s),$r.fromBufferAttribute(o,r),t.distanceSqToSegment(Kr,$r,za,Sl)>n)return;za.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(za);if(!(l<e.near||l>e.far))return{distance:l,point:Sl.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const El=new U,Tl=new U;class m0 extends bc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)El.fromBufferAttribute(t,s),Tl.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+El.distanceTo(Tl);e.setAttribute("lineDistance",new $n(n,1))}else ye("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class x0 extends bc{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Zd extends Cn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const wl=new ze,qo=new Qs,wr=new Fn,Ar=new U;class g0 extends gt{constructor(e=new _n,t=new Zd){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wr.copy(n.boundingSphere),wr.applyMatrix4(s),wr.radius+=r,e.ray.intersectsSphere(wr)===!1)return;wl.copy(s).invert(),qo.copy(e.ray).applyMatrix4(wl);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){const h=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let x=h,g=f;x<g;x++){const m=l.getX(x);Ar.fromBufferAttribute(u,m),Al(Ar,m,c,s,e,t,this)}}else{const h=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let x=h,g=f;x<g;x++)Ar.fromBufferAttribute(u,x),Al(Ar,x,c,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Al(i,e,t,n,s,r,a){const o=qo.distanceSqToPoint(i);if(o<t){const c=new U;qo.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class _0 extends Et{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Jd extends Et{constructor(e,t,n=Li,s,r,a,o=zt,c=zt,l,d=Ws,u=1){if(d!==Ws&&d!==Xs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:u};super(h,s,r,a,o,c,d,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new mc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Qd extends Et{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class sa extends _n{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,d=c+1,u=e/o,h=t/c,f=[],x=[],g=[],m=[];for(let p=0;p<d;p++){const S=p*h-a;for(let v=0;v<l;v++){const E=v*u-r;x.push(E,-S,0),g.push(0,0,1),m.push(v/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let S=0;S<o;S++){const v=S+l*p,E=S+l*(p+1),A=S+1+l*(p+1),T=S+1+l*p;f.push(v,E,T),f.push(E,A,T)}this.setIndex(f),this.setAttribute("position",new $n(x,3)),this.setAttribute("normal",new $n(g,3)),this.setAttribute("uv",new $n(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sa(e.width,e.height,e.widthSegments,e.heightSegments)}}class yc extends Cn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=kd,this.normalScale=new Qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Nn extends yc{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Qe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Xe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ue(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ue(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ue(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class v0 extends Cn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ap,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class b0 extends Cn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Cr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function y0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function M0(i){function e(s,r){return i[s]-i[r]}const t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Cl(i,e,t){const n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){const o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=i[o+c]}return s}function eu(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}class tr{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){const o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){const o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class S0 extends tr{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xc,endingEnd:Xc}}intervalChanged_(e,t,n){const s=this.parameterPositions;let r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case qc:r=e,o=2*t-n;break;case Yc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case qc:a=e,c=2*n-t;break;case Yc:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}const l=(n-t)*.5,d=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,d=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,f=this._weightNext,x=(n-t)/(s-t),g=x*x,m=g*x,p=-h*m+2*h*g-h*x,S=(1+h)*m+(-1.5-2*h)*g+(-.5+h)*x+1,v=(-1-f)*m+(1.5+f)*g+.5*x,E=f*m-f*g;for(let A=0;A!==o;++A)r[A]=p*a[d+A]+S*a[l+A]+v*a[c+A]+E*a[u+A];return r}}class E0 extends tr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,d=(n-t)/(s-t),u=1-d;for(let h=0;h!==o;++h)r[h]=a[l+h]*u+a[c+h]*d;return r}}class T0 extends tr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class vn{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Cr(t,this.TimeBufferType),this.values=Cr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Cr(e.times,Array),values:Cr(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new T0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new E0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new S0(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case qs:t=this.InterpolantFactoryMethodDiscrete;break;case Ys:t=this.InterpolantFactoryMethodLinear;break;case xa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ye("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return qs;case this.InterpolantFactoryMethodLinear:return Ys;case this.InterpolantFactoryMethodSmooth:return xa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){const n=this.times,s=n.length;let r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(Ge("KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,s=this.values,r=n.length;r===0&&(Ge("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){const c=n[o];if(typeof c=="number"&&isNaN(c)){Ge("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){Ge("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&y0(s))for(let o=0,c=s.length;o!==c;++o){const l=s[o];if(isNaN(l)){Ge("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===xa,r=e.length-1;let a=1;for(let o=1;o<r;++o){let c=!1;const l=e[o],d=e[o+1];if(l!==d&&(o!==1||l!==e[0]))if(s)c=!0;else{const u=o*n,h=u-n,f=u+n;for(let x=0;x!==n;++x){const g=t[u+x];if(g!==t[h+x]||g!==t[f+x]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];const u=o*n,h=a*n;for(let f=0;f!==n;++f)t[h+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}}vn.prototype.ValueTypeName="";vn.prototype.TimeBufferType=Float32Array;vn.prototype.ValueBufferType=Float32Array;vn.prototype.DefaultInterpolation=Ys;class vs extends vn{constructor(e,t,n){super(e,t,n)}}vs.prototype.ValueTypeName="bool";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=qs;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;class tu extends vn{constructor(e,t,n,s){super(e,t,n,s)}}tu.prototype.ValueTypeName="color";class hs extends vn{constructor(e,t,n,s){super(e,t,n,s)}}hs.prototype.ValueTypeName="number";class w0 extends tr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t);let l=e*o;for(let d=l+o;l!==d;l+=4)fi.slerpFlat(r,0,a,l-o,a,l,c);return r}}class fs extends vn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new w0(this.times,this.values,this.getValueSize(),e)}}fs.prototype.ValueTypeName="quaternion";fs.prototype.InterpolantFactoryMethodSmooth=void 0;class bs extends vn{constructor(e,t,n){super(e,t,n)}}bs.prototype.ValueTypeName="string";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=qs;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;class ps extends vn{constructor(e,t,n,s){super(e,t,n,s)}}ps.prototype.ValueTypeName="vector";class A0{constructor(e="",t=-1,n=[],s=sp){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=gn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(R0(n[a]).scale(s));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){const t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(vn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){const r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);const d=M0(c);c=Cl(c,1,d),l=Cl(l,1,d),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new hs(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){const l=e[o],d=l.name.match(r);if(d&&d.length>1){const u=d[1];let h=s[u];h||(s[u]=h=[]),h.push(l)}}const a=[];for(const o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}static parseAnimation(e,t){if(ye("AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return Ge("AnimationClip: No animation in JSONLoader data."),null;const n=function(u,h,f,x,g){if(f.length!==0){const m=[],p=[];eu(f,m,p,x),m.length!==0&&g.push(new u(h,m,p))}},s=[],r=e.name||"default",a=e.fps||30,o=e.blendMode;let c=e.length||-1;const l=e.hierarchy||[];for(let u=0;u<l.length;u++){const h=l[u].keys;if(!(!h||h.length===0))if(h[0].morphTargets){const f={};let x;for(x=0;x<h.length;x++)if(h[x].morphTargets)for(let g=0;g<h[x].morphTargets.length;g++)f[h[x].morphTargets[g]]=-1;for(const g in f){const m=[],p=[];for(let S=0;S!==h[x].morphTargets.length;++S){const v=h[x];m.push(v.time),p.push(v.morphTarget===g?1:0)}s.push(new hs(".morphTargetInfluence["+g+"]",m,p))}c=f.length*a}else{const f=".bones["+t[u].name+"]";n(ps,f+".position",h,"pos",s),n(fs,f+".quaternion",h,"rot",s),n(ps,f+".scale",h,"scl",s)}}return s.length===0?null:new this(r,c,s,o)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,s=e.length;n!==s;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function C0(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return hs;case"vector":case"vector2":case"vector3":case"vector4":return ps;case"color":return tu;case"quaternion":return fs;case"bool":case"boolean":return vs;case"string":return bs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function R0(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=C0(i.type);if(i.times===void 0){const t=[],n=[];eu(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}const Yn={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class I0{constructor(e,t,n){const s=this;let r=!1,a=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(d){o++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,u){return l.push(d,u),this},this.removeHandler=function(d){const u=l.indexOf(d);return u!==-1&&l.splice(u,2),this},this.getHandler=function(d){for(let u=0,h=l.length;u<h;u+=2){const f=l[u],x=l[u+1];if(f.global&&(f.lastIndex=0),f.test(d))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const P0=new I0;class ys{constructor(e){this.manager=e!==void 0?e:P0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}ys.DEFAULT_MATERIAL_NAME="__DEFAULT";const zn={};class D0 extends Error{constructor(e,t){super(e),this.response=t}}class nu extends ys{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=Yn.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(zn[e]!==void 0){zn[e].push({onLoad:t,onProgress:n,onError:s});return}zn[e]=[],zn[e].push({onLoad:t,onProgress:n,onError:s});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&ye("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const d=zn[e],u=l.body.getReader(),h=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=h?parseInt(h):0,x=f!==0;let g=0;const m=new ReadableStream({start(p){S();function S(){u.read().then(({done:v,value:E})=>{if(v)p.close();else{g+=E.byteLength;const A=new ProgressEvent("progress",{lengthComputable:x,loaded:g,total:f});for(let T=0,C=d.length;T<C;T++){const B=d[T];B.onProgress&&B.onProgress(A)}p.enqueue(E),S()}},v=>{p.error(v)})}}});return new Response(m)}else throw new D0(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(d=>new DOMParser().parseFromString(d,o));case"json":return l.json();default:if(o==="")return l.text();{const u=/charset="?([^;"\s]*)"?/i.exec(o),h=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(h);return l.arrayBuffer().then(x=>f.decode(x))}}}).then(l=>{Yn.add(`file:${e}`,l);const d=zn[e];delete zn[e];for(let u=0,h=d.length;u<h;u++){const f=d[u];f.onLoad&&f.onLoad(l)}}).catch(l=>{const d=zn[e];if(d===void 0)throw this.manager.itemError(e),l;delete zn[e];for(let u=0,h=d.length;u<h;u++){const f=d[u];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const $i=new WeakMap;class L0 extends ys{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Yn.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=$i.get(a);u===void 0&&(u=[],$i.set(a,u)),u.push({onLoad:t,onError:s})}return a}const o=js("img");function c(){d(),t&&t(this);const u=$i.get(this)||[];for(let h=0;h<u.length;h++){const f=u[h];f.onLoad&&f.onLoad(this)}$i.delete(this),r.manager.itemEnd(e)}function l(u){d(),s&&s(u),Yn.remove(`image:${e}`);const h=$i.get(this)||[];for(let f=0;f<h.length;f++){const x=h[f];x.onError&&x.onError(u)}$i.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function d(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Yn.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}}class F0 extends ys{constructor(e){super(e)}load(e,t,n,s){const r=new Et,a=new L0(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class ra extends gt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class N0 extends ra{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Ha=new ze,Rl=new U,Il=new U;class Mc{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Qe(512,512),this.mapType=In,this.map=null,this.mapPass=null,this.matrix=new ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vc,this._frameExtents=new Qe(1,1),this._viewportCount=1,this._viewports=[new it(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Rl.setFromMatrixPosition(e.matrixWorld),t.position.copy(Rl),Il.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Il),t.updateMatrixWorld(),Ha.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ha,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ha)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class U0 extends Mc{constructor(){super(new qt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=ds*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class B0 extends ra{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.target=new gt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new U0}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Pl=new ze,Ds=new U,Ga=new U;class O0 extends Mc{constructor(){super(new qt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Qe(4,2),this._viewportCount=6,this._viewports=[new it(2,1,1,1),new it(0,1,1,1),new it(3,1,1,1),new it(1,1,1,1),new it(3,0,1,1),new it(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ds.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ds),Ga.copy(n.position),Ga.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Ga),n.updateMatrixWorld(),s.makeTranslation(-Ds.x,-Ds.y,-Ds.z),Pl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Pl,n.coordinateSystem,n.reversedDepth)}}class k0 extends ra{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new O0}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class aa extends Yd{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=d*this.view.offsetY,c=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class V0 extends Mc{constructor(){super(new aa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Yo extends ra{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.target=new gt,this.shadow=new V0}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class ks{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const Wa=new WeakMap;class z0 extends ys{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&ye("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&ye("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Yn.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{if(Wa.has(a)===!0)s&&s(Wa.get(a)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Yn.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Wa.set(c,l),Yn.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Yn.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class H0 extends qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const Sc="\\[\\]\\.:\\/",G0=new RegExp("["+Sc+"]","g"),Ec="[^"+Sc+"]",W0="[^"+Sc.replace("\\.","")+"]",X0=/((?:WC+[\/:])*)/.source.replace("WC",Ec),q0=/(WCOD+)?/.source.replace("WCOD",W0),Y0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ec),j0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ec),K0=new RegExp("^"+X0+q0+Y0+j0+"$"),$0=["material","materials","bones","map"];class Z0{constructor(e,t,n){const s=n||rt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class rt{constructor(e,t,n){this.path=t,this.parsedPath=n||rt.parseTrackName(t),this.node=rt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new rt.Composite(e,t,n):new rt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(G0,"")}static parseTrackName(e){const t=K0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);$0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===t||o.uuid===t)return o;const c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,s=t.propertyName;let r=t.propertyIndex;if(e||(e=rt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ye("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ge("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ge("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===l){l=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ge("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ge("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Ge("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const a=e[s];if(a===void 0){const l=t.nodeName;Ge("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}rt.Composite=Z0;rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};rt.prototype.GetterByBindingType=[rt.prototype._getValue_direct,rt.prototype._getValue_array,rt.prototype._getValue_arrayElement,rt.prototype._getValue_toArray];rt.prototype.SetterByBindingTypeAndVersioning=[[rt.prototype._setValue_direct,rt.prototype._setValue_direct_setNeedsUpdate,rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_array,rt.prototype._setValue_array_setNeedsUpdate,rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_arrayElement,rt.prototype._setValue_arrayElement_setNeedsUpdate,rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_fromArray,rt.prototype._setValue_fromArray_setNeedsUpdate,rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];const Dl=new ze;class J0{constructor(e,t,n=0,s=1/0){this.ray=new Qs(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new xc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ge("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Dl.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Dl),this}intersectObject(e,t=!0,n=[]){return jo(e,this,n,t),n.sort(Ll),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)jo(e[s],this,n,t);return n.sort(Ll),n}}function Ll(i,e){return i.distance-e.distance}function jo(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)jo(r[a],e,t,!0)}}function Fl(i,e,t,n){const s=Q0(n);switch(t){case Ud:return i*e;case na:return i*e/s.components*s.byteLength;case dc:return i*e/s.components*s.byteLength;case uc:return i*e*2/s.components*s.byteLength;case hc:return i*e*2/s.components*s.byteLength;case Bd:return i*e*3/s.components*s.byteLength;case sn:return i*e*4/s.components*s.byteLength;case fc:return i*e*4/s.components*s.byteLength;case Br:case Or:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case kr:case Vr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xo:case _o:return Math.max(i,16)*Math.max(e,8)/4;case mo:case go:return Math.max(i,8)*Math.max(e,8)/2;case vo:case bo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case yo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Mo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case So:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Eo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case To:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case wo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ao:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Co:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ro:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Io:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Po:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Do:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Lo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Fo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case No:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Uo:case Bo:case Oo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ko:case Vo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case zo:case Ho:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Q0(i){switch(i){case In:case Dd:return{byteLength:1,components:1};case Hs:case Ld:case gs:return{byteLength:2,components:1};case cc:case lc:return{byteLength:2,components:4};case Li:case oc:case pn:return{byteLength:4,components:1};case Fd:case Nd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ac}}));typeof window<"u"&&(window.__THREE__?ye("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ac);function iu(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function em(i){const e=new WeakMap;function t(o,c){const l=o.array,d=o.usage,u=l.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,l,d),o.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){const d=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,d);else{u.sort((f,x)=>f.start-x.start);let h=0;for(let f=1;f<u.length;f++){const x=u[h],g=u[f];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++h,u[h]=g)}u.length=h+1;for(let f=0,x=u.length;f<x;f++){const g=u[f];i.bufferSubData(l,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var tm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,nm=`#ifdef USE_ALPHAHASH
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
#endif`,im=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,am=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,om=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,cm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lm=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,dm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,um=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,fm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,pm=`#ifdef USE_IRIDESCENCE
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
#endif`,mm=`#ifdef USE_BUMPMAP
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
#endif`,xm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,gm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_m=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ym=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Mm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Sm=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Em=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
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
} // validated`,Tm=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,wm=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Am=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Im=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Pm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Dm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Lm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Fm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Nm=`#ifdef USE_ENVMAP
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
#endif`,Um=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Bm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Om=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,km=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Gm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif`,Ym=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,jm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$m=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Qm=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 uv = vec2( roughness, dotNV );
	return texture2D( dfgLUT, uv ).rg;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNV * dotNV), 0.0, dotNV), material.roughness );
	vec2 dfgL = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNL * dotNL), 0.0, dotNL), material.roughness );
	vec3 FssEss_V = material.specularColor * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColor * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColor + ( 1.0 - material.specularColor ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,ex=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,tx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,nx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ix=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ax=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ox=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,dx=`#if defined( USE_POINTS_UV )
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
#endif`,ux=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,px=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,mx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xx=`#ifdef USE_MORPHTARGETS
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
#endif`,gx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_x=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,vx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,bx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Sx=`#ifdef USE_NORMALMAP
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
#endif`,Ex=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Tx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ax=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Rx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Ix=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Px=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Dx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Lx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Fx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Nx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ux=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Bx=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Ox=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,kx=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Vx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zx=`#ifdef USE_SKINNING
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
#endif`,Hx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gx=`#ifdef USE_SKINNING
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
#endif`,Wx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Yx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,jx=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Kx=`#ifdef USE_TRANSMISSION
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
#endif`,$x=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const eg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tg=`uniform sampler2D t2D;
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
}`,ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ig=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ag=`#include <common>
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
}`,og=`#if DEPTH_PACKING == 3200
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
}`,cg=`#define DISTANCE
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
}`,lg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,dg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ug=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hg=`uniform float scale;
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
}`,fg=`uniform vec3 diffuse;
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
}`,pg=`#include <common>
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
}`,mg=`uniform vec3 diffuse;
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
}`,xg=`#define LAMBERT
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
}`,gg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,_g=`#define MATCAP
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
}`,vg=`#define MATCAP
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
}`,bg=`#define NORMAL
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
}`,yg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Mg=`#define PHONG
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
}`,Sg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Eg=`#define STANDARD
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
}`,Tg=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,wg=`#define TOON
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
}`,Ag=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Cg=`uniform float size;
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
}`,Rg=`uniform vec3 diffuse;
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
}`,Ig=`#include <common>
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
}`,Pg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Dg=`uniform float rotation;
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
}`,Lg=`uniform vec3 diffuse;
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
}`,He={alphahash_fragment:tm,alphahash_pars_fragment:nm,alphamap_fragment:im,alphamap_pars_fragment:sm,alphatest_fragment:rm,alphatest_pars_fragment:am,aomap_fragment:om,aomap_pars_fragment:cm,batching_pars_vertex:lm,batching_vertex:dm,begin_vertex:um,beginnormal_vertex:hm,bsdfs:fm,iridescence_fragment:pm,bumpmap_pars_fragment:mm,clipping_planes_fragment:xm,clipping_planes_pars_fragment:gm,clipping_planes_pars_vertex:_m,clipping_planes_vertex:vm,color_fragment:bm,color_pars_fragment:ym,color_pars_vertex:Mm,color_vertex:Sm,common:Em,cube_uv_reflection_fragment:Tm,defaultnormal_vertex:wm,displacementmap_pars_vertex:Am,displacementmap_vertex:Cm,emissivemap_fragment:Rm,emissivemap_pars_fragment:Im,colorspace_fragment:Pm,colorspace_pars_fragment:Dm,envmap_fragment:Lm,envmap_common_pars_fragment:Fm,envmap_pars_fragment:Nm,envmap_pars_vertex:Um,envmap_physical_pars_fragment:Ym,envmap_vertex:Bm,fog_vertex:Om,fog_pars_vertex:km,fog_fragment:Vm,fog_pars_fragment:zm,gradientmap_pars_fragment:Hm,lightmap_pars_fragment:Gm,lights_lambert_fragment:Wm,lights_lambert_pars_fragment:Xm,lights_pars_begin:qm,lights_toon_fragment:jm,lights_toon_pars_fragment:Km,lights_phong_fragment:$m,lights_phong_pars_fragment:Zm,lights_physical_fragment:Jm,lights_physical_pars_fragment:Qm,lights_fragment_begin:ex,lights_fragment_maps:tx,lights_fragment_end:nx,logdepthbuf_fragment:ix,logdepthbuf_pars_fragment:sx,logdepthbuf_pars_vertex:rx,logdepthbuf_vertex:ax,map_fragment:ox,map_pars_fragment:cx,map_particle_fragment:lx,map_particle_pars_fragment:dx,metalnessmap_fragment:ux,metalnessmap_pars_fragment:hx,morphinstance_vertex:fx,morphcolor_vertex:px,morphnormal_vertex:mx,morphtarget_pars_vertex:xx,morphtarget_vertex:gx,normal_fragment_begin:_x,normal_fragment_maps:vx,normal_pars_fragment:bx,normal_pars_vertex:yx,normal_vertex:Mx,normalmap_pars_fragment:Sx,clearcoat_normal_fragment_begin:Ex,clearcoat_normal_fragment_maps:Tx,clearcoat_pars_fragment:wx,iridescence_pars_fragment:Ax,opaque_fragment:Cx,packing:Rx,premultiplied_alpha_fragment:Ix,project_vertex:Px,dithering_fragment:Dx,dithering_pars_fragment:Lx,roughnessmap_fragment:Fx,roughnessmap_pars_fragment:Nx,shadowmap_pars_fragment:Ux,shadowmap_pars_vertex:Bx,shadowmap_vertex:Ox,shadowmask_pars_fragment:kx,skinbase_vertex:Vx,skinning_pars_vertex:zx,skinning_vertex:Hx,skinnormal_vertex:Gx,specularmap_fragment:Wx,specularmap_pars_fragment:Xx,tonemapping_fragment:qx,tonemapping_pars_fragment:Yx,transmission_fragment:jx,transmission_pars_fragment:Kx,uv_pars_fragment:$x,uv_pars_vertex:Zx,uv_vertex:Jx,worldpos_vertex:Qx,background_vert:eg,background_frag:tg,backgroundCube_vert:ng,backgroundCube_frag:ig,cube_vert:sg,cube_frag:rg,depth_vert:ag,depth_frag:og,distanceRGBA_vert:cg,distanceRGBA_frag:lg,equirect_vert:dg,equirect_frag:ug,linedashed_vert:hg,linedashed_frag:fg,meshbasic_vert:pg,meshbasic_frag:mg,meshlambert_vert:xg,meshlambert_frag:gg,meshmatcap_vert:_g,meshmatcap_frag:vg,meshnormal_vert:bg,meshnormal_frag:yg,meshphong_vert:Mg,meshphong_frag:Sg,meshphysical_vert:Eg,meshphysical_frag:Tg,meshtoon_vert:wg,meshtoon_frag:Ag,points_vert:Cg,points_frag:Rg,shadow_vert:Ig,shadow_frag:Pg,sprite_vert:Dg,sprite_frag:Lg},oe={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new Qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new Qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},Mn={basic:{uniforms:Ot([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.fog]),vertexShader:He.meshbasic_vert,fragmentShader:He.meshbasic_frag},lambert:{uniforms:Ot([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new Ue(0)}}]),vertexShader:He.meshlambert_vert,fragmentShader:He.meshlambert_frag},phong:{uniforms:Ot([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30}}]),vertexShader:He.meshphong_vert,fragmentShader:He.meshphong_frag},standard:{uniforms:Ot([oe.common,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.roughnessmap,oe.metalnessmap,oe.fog,oe.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag},toon:{uniforms:Ot([oe.common,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.gradientmap,oe.fog,oe.lights,{emissive:{value:new Ue(0)}}]),vertexShader:He.meshtoon_vert,fragmentShader:He.meshtoon_frag},matcap:{uniforms:Ot([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,{matcap:{value:null}}]),vertexShader:He.meshmatcap_vert,fragmentShader:He.meshmatcap_frag},points:{uniforms:Ot([oe.points,oe.fog]),vertexShader:He.points_vert,fragmentShader:He.points_frag},dashed:{uniforms:Ot([oe.common,oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:He.linedashed_vert,fragmentShader:He.linedashed_frag},depth:{uniforms:Ot([oe.common,oe.displacementmap]),vertexShader:He.depth_vert,fragmentShader:He.depth_frag},normal:{uniforms:Ot([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,{opacity:{value:1}}]),vertexShader:He.meshnormal_vert,fragmentShader:He.meshnormal_frag},sprite:{uniforms:Ot([oe.sprite,oe.fog]),vertexShader:He.sprite_vert,fragmentShader:He.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:He.background_vert,fragmentShader:He.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:He.backgroundCube_vert,fragmentShader:He.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:He.cube_vert,fragmentShader:He.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:He.equirect_vert,fragmentShader:He.equirect_frag},distanceRGBA:{uniforms:Ot([oe.common,oe.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:He.distanceRGBA_vert,fragmentShader:He.distanceRGBA_frag},shadow:{uniforms:Ot([oe.lights,oe.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:He.shadow_vert,fragmentShader:He.shadow_frag}};Mn.physical={uniforms:Ot([Mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new Qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new Qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new Qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag};const Rr={r:0,b:0,g:0},bi=new Pn,Fg=new ze;function Ng(i,e,t,n,s,r,a){const o=new Ue(0);let c=r===!0?0:1,l,d,u=null,h=0,f=null;function x(v){let E=v.isScene===!0?v.background:null;return E&&E.isTexture&&(E=(v.backgroundBlurriness>0?t:e).get(E)),E}function g(v){let E=!1;const A=x(v);A===null?p(o,c):A&&A.isColor&&(p(A,1),E=!0);const T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||E)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(v,E){const A=x(E);A&&(A.isCubeTexture||A.mapping===ta)?(d===void 0&&(d=new on(new er(1,1,1),new Dn({name:"BackgroundCubeMaterial",uniforms:us(Mn.backgroundCube.uniforms),vertexShader:Mn.backgroundCube.vertexShader,fragmentShader:Mn.backgroundCube.fragmentShader,side:Yt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(T,C,B){this.matrixWorld.copyPosition(B.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),bi.copy(E.backgroundRotation),bi.x*=-1,bi.y*=-1,bi.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(bi.y*=-1,bi.z*=-1),d.material.uniforms.envMap.value=A,d.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(Fg.makeRotationFromEuler(bi)),d.material.toneMapped=tt.getTransfer(A.colorSpace)!==lt,(u!==A||h!==A.version||f!==i.toneMapping)&&(d.material.needsUpdate=!0,u=A,h=A.version,f=i.toneMapping),d.layers.enableAll(),v.unshift(d,d.geometry,d.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new on(new sa(2,2),new Dn({name:"BackgroundMaterial",uniforms:us(Mn.background.uniforms),vertexShader:Mn.background.vertexShader,fragmentShader:Mn.background.fragmentShader,side:Zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=tt.getTransfer(A.colorSpace)!==lt,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||h!==A.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=A,h=A.version,f=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,E){v.getRGB(Rr,qd(i)),n.buffers.color.setClear(Rr.r,Rr.g,Rr.b,E,a)}function S(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,E=1){o.set(v),c=E,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,p(o,c)},render:g,addToRenderList:m,dispose:S}}function Ug(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null);let r=s,a=!1;function o(b,I,F,H,j){let X=!1;const K=u(H,F,I);r!==K&&(r=K,l(r.object)),X=f(b,H,F,j),X&&x(b,H,F,j),j!==null&&e.update(j,i.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,E(b,I,F,H),j!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(j).buffer))}function c(){return i.createVertexArray()}function l(b){return i.bindVertexArray(b)}function d(b){return i.deleteVertexArray(b)}function u(b,I,F){const H=F.wireframe===!0;let j=n[b.id];j===void 0&&(j={},n[b.id]=j);let X=j[I.id];X===void 0&&(X={},j[I.id]=X);let K=X[H];return K===void 0&&(K=h(c()),X[H]=K),K}function h(b){const I=[],F=[],H=[];for(let j=0;j<t;j++)I[j]=0,F[j]=0,H[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:F,attributeDivisors:H,object:b,attributes:{},index:null}}function f(b,I,F,H){const j=r.attributes,X=I.attributes;let K=0;const Q=F.getAttributes();for(const G in Q)if(Q[G].location>=0){const ae=j[G];let we=X[G];if(we===void 0&&(G==="instanceMatrix"&&b.instanceMatrix&&(we=b.instanceMatrix),G==="instanceColor"&&b.instanceColor&&(we=b.instanceColor)),ae===void 0||ae.attribute!==we||we&&ae.data!==we.data)return!0;K++}return r.attributesNum!==K||r.index!==H}function x(b,I,F,H){const j={},X=I.attributes;let K=0;const Q=F.getAttributes();for(const G in Q)if(Q[G].location>=0){let ae=X[G];ae===void 0&&(G==="instanceMatrix"&&b.instanceMatrix&&(ae=b.instanceMatrix),G==="instanceColor"&&b.instanceColor&&(ae=b.instanceColor));const we={};we.attribute=ae,ae&&ae.data&&(we.data=ae.data),j[G]=we,K++}r.attributes=j,r.attributesNum=K,r.index=H}function g(){const b=r.newAttributes;for(let I=0,F=b.length;I<F;I++)b[I]=0}function m(b){p(b,0)}function p(b,I){const F=r.newAttributes,H=r.enabledAttributes,j=r.attributeDivisors;F[b]=1,H[b]===0&&(i.enableVertexAttribArray(b),H[b]=1),j[b]!==I&&(i.vertexAttribDivisor(b,I),j[b]=I)}function S(){const b=r.newAttributes,I=r.enabledAttributes;for(let F=0,H=I.length;F<H;F++)I[F]!==b[F]&&(i.disableVertexAttribArray(F),I[F]=0)}function v(b,I,F,H,j,X,K){K===!0?i.vertexAttribIPointer(b,I,F,j,X):i.vertexAttribPointer(b,I,F,H,j,X)}function E(b,I,F,H){g();const j=H.attributes,X=F.getAttributes(),K=I.defaultAttributeValues;for(const Q in X){const G=X[Q];if(G.location>=0){let ie=j[Q];if(ie===void 0&&(Q==="instanceMatrix"&&b.instanceMatrix&&(ie=b.instanceMatrix),Q==="instanceColor"&&b.instanceColor&&(ie=b.instanceColor)),ie!==void 0){const ae=ie.normalized,we=ie.itemSize,et=e.get(ie);if(et===void 0)continue;const at=et.buffer,ut=et.type,ht=et.bytesPerElement,q=ut===i.INT||ut===i.UNSIGNED_INT||ie.gpuType===oc;if(ie.isInterleavedBufferAttribute){const Z=ie.data,me=Z.stride,ke=ie.offset;if(Z.isInstancedInterleavedBuffer){for(let Me=0;Me<G.locationSize;Me++)p(G.location+Me,Z.meshPerAttribute);b.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let Me=0;Me<G.locationSize;Me++)m(G.location+Me);i.bindBuffer(i.ARRAY_BUFFER,at);for(let Me=0;Me<G.locationSize;Me++)v(G.location+Me,we/G.locationSize,ut,ae,me*ht,(ke+we/G.locationSize*Me)*ht,q)}else{if(ie.isInstancedBufferAttribute){for(let Z=0;Z<G.locationSize;Z++)p(G.location+Z,ie.meshPerAttribute);b.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Z=0;Z<G.locationSize;Z++)m(G.location+Z);i.bindBuffer(i.ARRAY_BUFFER,at);for(let Z=0;Z<G.locationSize;Z++)v(G.location+Z,we/G.locationSize,ut,ae,we*ht,we/G.locationSize*Z*ht,q)}}else if(K!==void 0){const ae=K[Q];if(ae!==void 0)switch(ae.length){case 2:i.vertexAttrib2fv(G.location,ae);break;case 3:i.vertexAttrib3fv(G.location,ae);break;case 4:i.vertexAttrib4fv(G.location,ae);break;default:i.vertexAttrib1fv(G.location,ae)}}}}S()}function A(){B();for(const b in n){const I=n[b];for(const F in I){const H=I[F];for(const j in H)d(H[j].object),delete H[j];delete I[F]}delete n[b]}}function T(b){if(n[b.id]===void 0)return;const I=n[b.id];for(const F in I){const H=I[F];for(const j in H)d(H[j].object),delete H[j];delete I[F]}delete n[b.id]}function C(b){for(const I in n){const F=n[I];if(F[b.id]===void 0)continue;const H=F[b.id];for(const j in H)d(H[j].object),delete H[j];delete F[b.id]}}function B(){M(),a=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:B,resetDefaultState:M,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfProgram:C,initAttributes:g,enableAttribute:m,disableUnusedAttributes:S}}function Bg(i,e,t){let n;function s(l){n=l}function r(l,d){i.drawArrays(n,l,d),t.update(d,n,1)}function a(l,d,u){u!==0&&(i.drawArraysInstanced(n,l,d,u),t.update(d,n,u))}function o(l,d,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,d,0,u);let f=0;for(let x=0;x<u;x++)f+=d[x];t.update(f,n,1)}function c(l,d,u,h){if(u===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let x=0;x<l.length;x++)a(l[x],d[x],h[x]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,d,0,h,0,u);let x=0;for(let g=0;g<u;g++)x+=d[g]*h[g];t.update(x,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Og(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const C=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==sn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){const B=C===gs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==In&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==pn&&!B)}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const d=c(l);d!==l&&(ye("WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);const u=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=x>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:x,maxTextureSize:g,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:v,maxFragmentUniforms:E,vertexTextures:A,maxSamples:T}}function kg(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new Si,o=new Ve,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){const f=u.length!==0||h||n!==0||s;return s=h,n=u.length,f},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,h){t=d(u,h,0)},this.setState=function(u,h,f){const x=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||x===null||x.length===0||r&&!m)r?d(null):l();else{const S=r?0:n,v=S*4;let E=p.clippingState||null;c.value=E,E=d(x,h,v,f);for(let A=0;A!==v;++A)E[A]=t[A];p.clippingState=E,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(u,h,f,x){const g=u!==null?u.length:0;let m=null;if(g!==0){if(m=c.value,x!==!0||m===null){const p=f+g*4,S=h.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,E=f;v!==g;++v,E+=4)a.copy(u[v]).applyMatrix4(S,o),a.normal.toArray(m,E),m[E+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}function Vg(i){let e=new WeakMap;function t(a,o){return o===fo?a.mapping=os:o===po&&(a.mapping=cs),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===fo||o===po)if(e.has(a)){const c=e.get(a).texture;return t(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new i0(c.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const ci=4,Nl=[.125,.215,.35,.446,.526,.582],wi=20,zg=256,Ls=new aa,Ul=new Ue;let Xa=null,qa=0,Ya=0,ja=!1;const Hg=new U;class Bl{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=Hg}=r;Xa=this._renderer.getRenderTarget(),qa=this._renderer.getActiveCubeFace(),Ya=this._renderer.getActiveMipmapLevel(),ja=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=kl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Xa,qa,Ya),this._renderer.xr.enabled=ja,e.scissorTest=!1,Zi(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===os||e.mapping===cs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Xa=this._renderer.getRenderTarget(),qa=this._renderer.getActiveCubeFace(),Ya=this._renderer.getActiveMipmapLevel(),ja=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Nt,minFilter:Nt,generateMipmaps:!1,type:gs,format:sn,colorSpace:Gt,depthBuffer:!1},s=Ol(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ol(e,t,n);const{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Gg(r)),this._blurMaterial=Xg(r,e,t),this._ggxMaterial=Wg(r,e,t)}return s}_compileMaterial(e){const t=new on(new _n,e);this._renderer.compile(t,Ls)}_sceneToCubeUV(e,t,n,s,r){const c=new qt(90,1,t,n),l=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(Ul),u.toneMapping=di,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new on(new er,new Ai({name:"PMREM.Background",side:Yt,depthWrite:!1,depthTest:!1})));const g=this._backgroundBox,m=g.material;let p=!1;const S=e.background;S?S.isColor&&(m.color.copy(S),e.background=null,p=!0):(m.color.copy(Ul),p=!0);for(let v=0;v<6;v++){const E=v%3;E===0?(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+d[v],r.y,r.z)):E===1?(c.up.set(0,0,l[v]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+d[v],r.z)):(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+d[v]));const A=this._cubeSize;Zi(s,E*A,v>2?A:0,A,A),u.setRenderTarget(s),p&&u.render(g,c),u.render(e,c)}u.toneMapping=f,u.autoClear=h,e.background=S}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===os||e.mapping===cs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=kl());const r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;const o=r.uniforms;o.envMap.value=e;const c=this._cubeSize;Zi(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,Ls)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){const s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;const c=a.uniforms,l=n/(this._lodMeshes.length-1),d=t/(this._lodMeshes.length-1),u=Math.sqrt(l*l-d*d),h=.05+l*.95,f=u*h,{_lodMax:x}=this,g=this._sizeLods[n],m=3*g*(n>x-ci?n-x+ci:0),p=4*(this._cubeSize-g);c.envMap.value=e.texture,c.roughness.value=f,c.mipInt.value=x-t,Zi(r,m,p,3*g,2*g),s.setRenderTarget(r),s.render(o,Ls),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=x-n,Zi(e,m,p,3*g,2*g),s.setRenderTarget(e),s.render(o,Ls)}_blur(e,t,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&Ge("blur direction must be either latitudinal or longitudinal!");const d=3,u=this._lodMeshes[s];u.material=l;const h=l.uniforms,f=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*wi-1),g=r/x,m=isFinite(r)?1+Math.floor(d*g):wi;m>wi&&ye(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${wi}`);const p=[];let S=0;for(let C=0;C<wi;++C){const B=C/g,M=Math.exp(-B*B/2);p.push(M),C===0?S+=M:C<m&&(S+=2*M)}for(let C=0;C<p.length;C++)p[C]=p[C]/S;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=p,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);const{_lodMax:v}=this;h.dTheta.value=x,h.mipInt.value=v-n;const E=this._sizeLods[s],A=3*E*(s>v-ci?s-v+ci:0),T=4*(this._cubeSize-E);Zi(t,A,T,3*E,2*E),c.setRenderTarget(t),c.render(u,Ls)}}function Gg(i){const e=[],t=[],n=[];let s=i;const r=i-ci+1+Nl.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let c=1/o;a>i-ci?c=Nl[a-i+ci-1]:a===0&&(c=0),t.push(c);const l=1/(o-2),d=-l,u=1+l,h=[d,d,u,d,u,u,d,d,u,u,d,u],f=6,x=6,g=3,m=2,p=1,S=new Float32Array(g*x*f),v=new Float32Array(m*x*f),E=new Float32Array(p*x*f);for(let T=0;T<f;T++){const C=T%3*2/3-1,B=T>2?0:-1,M=[C,B,0,C+2/3,B,0,C+2/3,B+1,0,C,B,0,C+2/3,B+1,0,C,B+1,0];S.set(M,g*x*T),v.set(h,m*x*T);const b=[T,T,T,T,T,T];E.set(b,p*x*T)}const A=new _n;A.setAttribute("position",new Ht(S,g)),A.setAttribute("uv",new Ht(v,m)),A.setAttribute("faceIndex",new Ht(E,p)),n.push(new on(A,null)),s>ci&&s--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function Ol(i,e,t){const n=new hi(i,e,t);return n.texture.mapping=ta,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Zi(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Wg(i,e,t){return new Dn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:zg,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:oa(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 3.2: Transform view direction to hemisphere configuration
				vec3 Vh = normalize(vec3(alpha * V.x, alpha * V.y, V.z));

				// Section 4.1: Orthonormal basis
				float lensq = Vh.x * Vh.x + Vh.y * Vh.y;
				vec3 T1 = lensq > 0.0 ? vec3(-Vh.y, Vh.x, 0.0) / sqrt(lensq) : vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(Vh, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + Vh.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * Vh;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:jn,depthTest:!1,depthWrite:!1})}function Xg(i,e,t){const n=new Float32Array(wi),s=new U(0,1,0);return new Dn({name:"SphericalGaussianBlur",defines:{n:wi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:oa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:jn,depthTest:!1,depthWrite:!1})}function kl(){return new Dn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:oa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:jn,depthTest:!1,depthWrite:!1})}function Vl(){return new Dn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:oa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:jn,depthTest:!1,depthWrite:!1})}function oa(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function qg(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===fo||c===po,d=c===os||c===cs;if(l||d){let u=e.get(o);const h=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return t===null&&(t=new Bl(i)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{const f=o.image;return l&&f&&f.height>0||d&&f&&s(f)?(t===null&&(t=new Bl(i)),u=l?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let c=0;const l=6;for(let d=0;d<l;d++)o[d]!==void 0&&c++;return c===l}function r(o){const c=o.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Yg(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Ks("WebGLRenderer: "+n+" extension not supported."),s}}}function jg(i,e,t,n){const s={},r=new WeakMap;function a(u){const h=u.target;h.index!==null&&e.remove(h.index);for(const x in h.attributes)e.remove(h.attributes[x]);h.removeEventListener("dispose",a),delete s[h.id];const f=r.get(h);f&&(e.remove(f),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(u,h){return s[h.id]===!0||(h.addEventListener("dispose",a),s[h.id]=!0,t.memory.geometries++),h}function c(u){const h=u.attributes;for(const f in h)e.update(h[f],i.ARRAY_BUFFER)}function l(u){const h=[],f=u.index,x=u.attributes.position;let g=0;if(f!==null){const S=f.array;g=f.version;for(let v=0,E=S.length;v<E;v+=3){const A=S[v+0],T=S[v+1],C=S[v+2];h.push(A,T,T,C,C,A)}}else if(x!==void 0){const S=x.array;g=x.version;for(let v=0,E=S.length/3-1;v<E;v+=3){const A=v+0,T=v+1,C=v+2;h.push(A,T,T,C,C,A)}}else return;const m=new(zd(h)?Xd:Wd)(h,1);m.version=g;const p=r.get(u);p&&e.remove(p),r.set(u,m)}function d(u){const h=r.get(u);if(h){const f=u.index;f!==null&&h.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:d}}function Kg(i,e,t){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function c(h,f){i.drawElements(n,f,r,h*a),t.update(f,n,1)}function l(h,f,x){x!==0&&(i.drawElementsInstanced(n,f,r,h*a,x),t.update(f,n,x))}function d(h,f,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,x);let m=0;for(let p=0;p<x;p++)m+=f[p];t.update(m,n,1)}function u(h,f,x,g){if(x===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<h.length;p++)l(h[p]/a,f[p],g[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,h,0,g,0,x);let p=0;for(let S=0;S<x;S++)p+=f[S]*g[S];t.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=d,this.renderMultiDrawInstances=u}function $g(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Ge("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Zg(i,e,t){const n=new WeakMap,s=new it;function r(a,o,c){const l=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=d!==void 0?d.length:0;let h=n.get(o);if(h===void 0||h.count!==u){let b=function(){B.dispose(),n.delete(o),o.removeEventListener("dispose",b)};var f=b;h!==void 0&&h.texture.dispose();const x=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],S=o.morphAttributes.normal||[],v=o.morphAttributes.color||[];let E=0;x===!0&&(E=1),g===!0&&(E=2),m===!0&&(E=3);let A=o.attributes.position.count*E,T=1;A>e.maxTextureSize&&(T=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);const C=new Float32Array(A*T*4*u),B=new Hd(C,A,T,u);B.type=pn,B.needsUpdate=!0;const M=E*4;for(let I=0;I<u;I++){const F=p[I],H=S[I],j=v[I],X=A*T*4*I;for(let K=0;K<F.count;K++){const Q=K*M;x===!0&&(s.fromBufferAttribute(F,K),C[X+Q+0]=s.x,C[X+Q+1]=s.y,C[X+Q+2]=s.z,C[X+Q+3]=0),g===!0&&(s.fromBufferAttribute(H,K),C[X+Q+4]=s.x,C[X+Q+5]=s.y,C[X+Q+6]=s.z,C[X+Q+7]=0),m===!0&&(s.fromBufferAttribute(j,K),C[X+Q+8]=s.x,C[X+Q+9]=s.y,C[X+Q+10]=s.z,C[X+Q+11]=j.itemSize===4?s.w:1)}}h={count:u,texture:B,size:new Qe(A,T)},n.set(o,h),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let x=0;for(let m=0;m<l.length;m++)x+=l[m];const g=o.morphTargetsRelative?1:1-x;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function Jg(i,e,t,n){let s=new WeakMap;function r(c){const l=n.render.frame,d=c.geometry,u=e.get(c,d);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const h=c.skeleton;s.get(h)!==l&&(h.update(),s.set(h,l))}return u}function a(){s=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}const su=new Et,zl=new Jd(1,1),ru=new Hd,au=new Vp,ou=new jd,Hl=[],Gl=[],Wl=new Float32Array(16),Xl=new Float32Array(9),ql=new Float32Array(4);function Ms(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Hl[s];if(r===void 0&&(r=new Float32Array(s),Hl[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Tt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function wt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ca(i,e){let t=Gl[e];t===void 0&&(t=new Int32Array(e),Gl[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Qg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function e_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;i.uniform2fv(this.addr,e),wt(t,e)}}function t_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Tt(t,e))return;i.uniform3fv(this.addr,e),wt(t,e)}}function n_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;i.uniform4fv(this.addr,e),wt(t,e)}}function i_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Tt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),wt(t,e)}else{if(Tt(t,n))return;ql.set(n),i.uniformMatrix2fv(this.addr,!1,ql),wt(t,n)}}function s_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Tt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),wt(t,e)}else{if(Tt(t,n))return;Xl.set(n),i.uniformMatrix3fv(this.addr,!1,Xl),wt(t,n)}}function r_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Tt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),wt(t,e)}else{if(Tt(t,n))return;Wl.set(n),i.uniformMatrix4fv(this.addr,!1,Wl),wt(t,n)}}function a_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function o_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;i.uniform2iv(this.addr,e),wt(t,e)}}function c_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tt(t,e))return;i.uniform3iv(this.addr,e),wt(t,e)}}function l_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;i.uniform4iv(this.addr,e),wt(t,e)}}function d_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function u_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;i.uniform2uiv(this.addr,e),wt(t,e)}}function h_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tt(t,e))return;i.uniform3uiv(this.addr,e),wt(t,e)}}function f_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;i.uniform4uiv(this.addr,e),wt(t,e)}}function p_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(zl.compareFunction=Vd,r=zl):r=su,t.setTexture2D(e||r,s)}function m_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||au,s)}function x_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||ou,s)}function g_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||ru,s)}function __(i){switch(i){case 5126:return Qg;case 35664:return e_;case 35665:return t_;case 35666:return n_;case 35674:return i_;case 35675:return s_;case 35676:return r_;case 5124:case 35670:return a_;case 35667:case 35671:return o_;case 35668:case 35672:return c_;case 35669:case 35673:return l_;case 5125:return d_;case 36294:return u_;case 36295:return h_;case 36296:return f_;case 35678:case 36198:case 36298:case 36306:case 35682:return p_;case 35679:case 36299:case 36307:return m_;case 35680:case 36300:case 36308:case 36293:return x_;case 36289:case 36303:case 36311:case 36292:return g_}}function v_(i,e){i.uniform1fv(this.addr,e)}function b_(i,e){const t=Ms(e,this.size,2);i.uniform2fv(this.addr,t)}function y_(i,e){const t=Ms(e,this.size,3);i.uniform3fv(this.addr,t)}function M_(i,e){const t=Ms(e,this.size,4);i.uniform4fv(this.addr,t)}function S_(i,e){const t=Ms(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function E_(i,e){const t=Ms(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function T_(i,e){const t=Ms(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function w_(i,e){i.uniform1iv(this.addr,e)}function A_(i,e){i.uniform2iv(this.addr,e)}function C_(i,e){i.uniform3iv(this.addr,e)}function R_(i,e){i.uniform4iv(this.addr,e)}function I_(i,e){i.uniform1uiv(this.addr,e)}function P_(i,e){i.uniform2uiv(this.addr,e)}function D_(i,e){i.uniform3uiv(this.addr,e)}function L_(i,e){i.uniform4uiv(this.addr,e)}function F_(i,e,t){const n=this.cache,s=e.length,r=ca(t,s);Tt(n,r)||(i.uniform1iv(this.addr,r),wt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||su,r[a])}function N_(i,e,t){const n=this.cache,s=e.length,r=ca(t,s);Tt(n,r)||(i.uniform1iv(this.addr,r),wt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||au,r[a])}function U_(i,e,t){const n=this.cache,s=e.length,r=ca(t,s);Tt(n,r)||(i.uniform1iv(this.addr,r),wt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||ou,r[a])}function B_(i,e,t){const n=this.cache,s=e.length,r=ca(t,s);Tt(n,r)||(i.uniform1iv(this.addr,r),wt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||ru,r[a])}function O_(i){switch(i){case 5126:return v_;case 35664:return b_;case 35665:return y_;case 35666:return M_;case 35674:return S_;case 35675:return E_;case 35676:return T_;case 5124:case 35670:return w_;case 35667:case 35671:return A_;case 35668:case 35672:return C_;case 35669:case 35673:return R_;case 5125:return I_;case 36294:return P_;case 36295:return D_;case 36296:return L_;case 35678:case 36198:case 36298:case 36306:case 35682:return F_;case 35679:case 36299:case 36307:return N_;case 35680:case 36300:case 36308:case 36293:return U_;case 36289:case 36303:case 36311:case 36292:return B_}}class k_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=__(t.type)}}class V_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=O_(t.type)}}class z_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const Ka=/(\w+)(\])?(\[|\.)?/g;function Yl(i,e){i.seq.push(e),i.map[e.id]=e}function H_(i,e,t){const n=i.name,s=n.length;for(Ka.lastIndex=0;;){const r=Ka.exec(n),a=Ka.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Yl(t,l===void 0?new k_(o,i,e):new V_(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new z_(o),Yl(t,u)),t=u}}}class zr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);H_(r,a,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function jl(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const G_=37297;let W_=0;function X_(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Kl=new Ve;function q_(i){tt._getMatrix(Kl,tt.workingColorSpace,i);const e=`mat3( ${Kl.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(i)){case qr:return[e,"LinearTransferOETF"];case lt:return[e,"sRGBTransferOETF"];default:return ye("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function $l(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+X_(i.getShaderSource(e),o)}else return r}function Y_(i,e){const t=q_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function j_(i,e){let t;switch(e){case $f:t="Linear";break;case Zf:t="Reinhard";break;case Jf:t="Cineon";break;case Qf:t="ACESFilmic";break;case tp:t="AgX";break;case np:t="Neutral";break;case ep:t="Custom";break;default:ye("WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ir=new U;function K_(){tt.getLuminanceCoefficients(Ir);const i=Ir.x.toFixed(4),e=Ir.y.toFixed(4),t=Ir.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Us).join(`
`)}function Z_(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function J_(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Us(i){return i!==""}function Zl(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Jl(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Q_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ko(i){return i.replace(Q_,tv)}const ev=new Map;function tv(i,e){let t=He[e];if(t===void 0){const n=ev.get(e);if(n!==void 0)t=He[n],ye('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ko(t)}const nv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ql(i){return i.replace(nv,iv)}function iv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ed(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function sv(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Cd?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Rf?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Gn&&(e="SHADOWMAP_TYPE_VSM"),e}function rv(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case os:case cs:e="ENVMAP_TYPE_CUBE";break;case ta:e="ENVMAP_TYPE_CUBE_UV";break}return e}function av(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===cs&&(e="ENVMAP_MODE_REFRACTION"),e}function ov(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Rd:e="ENVMAP_BLENDING_MULTIPLY";break;case jf:e="ENVMAP_BLENDING_MIX";break;case Kf:e="ENVMAP_BLENDING_ADD";break}return e}function cv(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function lv(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=sv(t),l=rv(t),d=av(t),u=ov(t),h=cv(t),f=$_(t),x=Z_(r),g=s.createProgram();let m,p,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Us).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Us).join(`
`),p.length>0&&(p+=`
`)):(m=[ed(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Us).join(`
`),p=[ed(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+d:"",t.envMap?"#define "+u:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==di?"#define TONE_MAPPING":"",t.toneMapping!==di?He.tonemapping_pars_fragment:"",t.toneMapping!==di?j_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",He.colorspace_pars_fragment,Y_("linearToOutputTexel",t.outputColorSpace),K_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Us).join(`
`)),a=Ko(a),a=Zl(a,t),a=Jl(a,t),o=Ko(o),o=Zl(o,t),o=Jl(o,t),a=Ql(a),o=Ql(o),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Kc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Kc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const v=S+m+a,E=S+p+o,A=jl(s,s.VERTEX_SHADER,v),T=jl(s,s.FRAGMENT_SHADER,E);s.attachShader(g,A),s.attachShader(g,T),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function C(I){if(i.debug.checkShaderErrors){const F=s.getProgramInfoLog(g)||"",H=s.getShaderInfoLog(A)||"",j=s.getShaderInfoLog(T)||"",X=F.trim(),K=H.trim(),Q=j.trim();let G=!0,ie=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,A,T);else{const ae=$l(s,A,"vertex"),we=$l(s,T,"fragment");Ge("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+X+`
`+ae+`
`+we)}else X!==""?ye("WebGLProgram: Program Info Log:",X):(K===""||Q==="")&&(ie=!1);ie&&(I.diagnostics={runnable:G,programLog:X,vertexShader:{log:K,prefix:m},fragmentShader:{log:Q,prefix:p}})}s.deleteShader(A),s.deleteShader(T),B=new zr(s,g),M=J_(s,g)}let B;this.getUniforms=function(){return B===void 0&&C(this),B};let M;this.getAttributes=function(){return M===void 0&&C(this),M};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(g,G_)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=W_++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=A,this.fragmentShader=T,this}let dv=0;class uv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new hv(e),t.set(e,n)),n}}class hv{constructor(e){this.id=dv++,this.code=e,this.usedTimes=0}}function fv(i,e,t,n,s,r,a){const o=new xc,c=new uv,l=new Set,d=[],u=s.logarithmicDepthBuffer,h=s.vertexTextures;let f=s.precision;const x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,b,I,F,H){const j=F.fog,X=H.geometry,K=M.isMeshStandardMaterial?F.environment:null,Q=(M.isMeshStandardMaterial?t:e).get(M.envMap||K),G=Q&&Q.mapping===ta?Q.image.height:null,ie=x[M.type];M.precision!==null&&(f=s.getMaxPrecision(M.precision),f!==M.precision&&ye("WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));const ae=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,we=ae!==void 0?ae.length:0;let et=0;X.morphAttributes.position!==void 0&&(et=1),X.morphAttributes.normal!==void 0&&(et=2),X.morphAttributes.color!==void 0&&(et=3);let at,ut,ht,q;if(ie){const ot=Mn[ie];at=ot.vertexShader,ut=ot.fragmentShader}else at=M.vertexShader,ut=M.fragmentShader,c.update(M),ht=c.getVertexShaderID(M),q=c.getFragmentShaderID(M);const Z=i.getRenderTarget(),me=i.state.buffers.depth.getReversed(),ke=H.isInstancedMesh===!0,Me=H.isBatchedMesh===!0,Ye=!!M.map,It=!!M.matcap,We=!!Q,xt=!!M.aoMap,R=!!M.lightMap,je=!!M.bumpMap,Ke=!!M.normalMap,ft=!!M.displacementMap,_e=!!M.emissiveMap,_t=!!M.metalnessMap,Ee=!!M.roughnessMap,Be=M.anisotropy>0,w=M.clearcoat>0,_=M.dispersion>0,O=M.iridescence>0,W=M.sheen>0,$=M.transmission>0,z=Be&&!!M.anisotropyMap,be=w&&!!M.clearcoatMap,ce=w&&!!M.clearcoatNormalMap,Ae=w&&!!M.clearcoatRoughnessMap,ve=O&&!!M.iridescenceMap,J=O&&!!M.iridescenceThicknessMap,ne=W&&!!M.sheenColorMap,Pe=W&&!!M.sheenRoughnessMap,Re=!!M.specularMap,ue=!!M.specularColorMap,Le=!!M.specularIntensityMap,P=$&&!!M.transmissionMap,le=$&&!!M.thicknessMap,se=!!M.gradientMap,re=!!M.alphaMap,ee=M.alphaTest>0,Y=!!M.alphaHash,xe=!!M.extensions;let Ne=di;M.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Ne=i.toneMapping);const pt={shaderID:ie,shaderType:M.type,shaderName:M.name,vertexShader:at,fragmentShader:ut,defines:M.defines,customVertexShaderID:ht,customFragmentShaderID:q,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:Me,batchingColor:Me&&H._colorsTexture!==null,instancing:ke,instancingColor:ke&&H.instanceColor!==null,instancingMorph:ke&&H.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:Z===null?i.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Gt,alphaToCoverage:!!M.alphaToCoverage,map:Ye,matcap:It,envMap:We,envMapMode:We&&Q.mapping,envMapCubeUVHeight:G,aoMap:xt,lightMap:R,bumpMap:je,normalMap:Ke,displacementMap:h&&ft,emissiveMap:_e,normalMapObjectSpace:Ke&&M.normalMapType===cp,normalMapTangentSpace:Ke&&M.normalMapType===kd,metalnessMap:_t,roughnessMap:Ee,anisotropy:Be,anisotropyMap:z,clearcoat:w,clearcoatMap:be,clearcoatNormalMap:ce,clearcoatRoughnessMap:Ae,dispersion:_,iridescence:O,iridescenceMap:ve,iridescenceThicknessMap:J,sheen:W,sheenColorMap:ne,sheenRoughnessMap:Pe,specularMap:Re,specularColorMap:ue,specularIntensityMap:Le,transmission:$,transmissionMap:P,thicknessMap:le,gradientMap:se,opaque:M.transparent===!1&&M.blending===ts&&M.alphaToCoverage===!1,alphaMap:re,alphaTest:ee,alphaHash:Y,combine:M.combine,mapUv:Ye&&g(M.map.channel),aoMapUv:xt&&g(M.aoMap.channel),lightMapUv:R&&g(M.lightMap.channel),bumpMapUv:je&&g(M.bumpMap.channel),normalMapUv:Ke&&g(M.normalMap.channel),displacementMapUv:ft&&g(M.displacementMap.channel),emissiveMapUv:_e&&g(M.emissiveMap.channel),metalnessMapUv:_t&&g(M.metalnessMap.channel),roughnessMapUv:Ee&&g(M.roughnessMap.channel),anisotropyMapUv:z&&g(M.anisotropyMap.channel),clearcoatMapUv:be&&g(M.clearcoatMap.channel),clearcoatNormalMapUv:ce&&g(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ae&&g(M.clearcoatRoughnessMap.channel),iridescenceMapUv:ve&&g(M.iridescenceMap.channel),iridescenceThicknessMapUv:J&&g(M.iridescenceThicknessMap.channel),sheenColorMapUv:ne&&g(M.sheenColorMap.channel),sheenRoughnessMapUv:Pe&&g(M.sheenRoughnessMap.channel),specularMapUv:Re&&g(M.specularMap.channel),specularColorMapUv:ue&&g(M.specularColorMap.channel),specularIntensityMapUv:Le&&g(M.specularIntensityMap.channel),transmissionMapUv:P&&g(M.transmissionMap.channel),thicknessMapUv:le&&g(M.thicknessMap.channel),alphaMapUv:re&&g(M.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(Ke||Be),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!X.attributes.uv&&(Ye||re),fog:!!j,useFog:M.fog===!0,fogExp2:!!j&&j.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:me,skinning:H.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:we,morphTextureStride:et,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ne,decodeVideoTexture:Ye&&M.map.isVideoTexture===!0&&tt.getTransfer(M.map.colorSpace)===lt,decodeVideoTextureEmissive:_e&&M.emissiveMap.isVideoTexture===!0&&tt.getTransfer(M.emissiveMap.colorSpace)===lt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Sn,flipSided:M.side===Yt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:xe&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xe&&M.extensions.multiDraw===!0||Me)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return pt.vertexUv1s=l.has(1),pt.vertexUv2s=l.has(2),pt.vertexUv3s=l.has(3),l.clear(),pt}function p(M){const b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(const I in M.defines)b.push(I),b.push(M.defines[I]);return M.isRawShaderMaterial===!1&&(S(b,M),v(b,M),b.push(i.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function S(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function v(M,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),b.gradientMap&&o.enable(22),M.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),M.push(o.mask)}function E(M){const b=x[M.type];let I;if(b){const F=Mn[b];I=Qp.clone(F.uniforms)}else I=M.uniforms;return I}function A(M,b){let I;for(let F=0,H=d.length;F<H;F++){const j=d[F];if(j.cacheKey===b){I=j,++I.usedTimes;break}}return I===void 0&&(I=new lv(i,b,M,r),d.push(I)),I}function T(M){if(--M.usedTimes===0){const b=d.indexOf(M);d[b]=d[d.length-1],d.pop(),M.destroy()}}function C(M){c.remove(M)}function B(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:E,acquireProgram:A,releaseProgram:T,releaseShaderCache:C,programs:d,dispose:B}}function pv(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function mv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function td(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function nd(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,h,f,x,g,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:h,material:f,groupOrder:x,renderOrder:u.renderOrder,z:g,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=h,p.material=f,p.groupOrder=x,p.renderOrder=u.renderOrder,p.z=g,p.group=m),e++,p}function o(u,h,f,x,g,m){const p=a(u,h,f,x,g,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function c(u,h,f,x,g,m){const p=a(u,h,f,x,g,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function l(u,h){t.length>1&&t.sort(u||mv),n.length>1&&n.sort(h||td),s.length>1&&s.sort(h||td)}function d(){for(let u=e,h=i.length;u<h;u++){const f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:d,sort:l}}function xv(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new nd,i.set(n,[a])):s>=r.length?(a=new nd,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function gv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new Ue};break;case"SpotLight":t={position:new U,direction:new U,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function _v(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let vv=0;function bv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function yv(i){const e=new gv,t=_v(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new U);const s=new U,r=new ze,a=new ze;function o(l){let d=0,u=0,h=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,x=0,g=0,m=0,p=0,S=0,v=0,E=0,A=0,T=0,C=0;l.sort(bv);for(let M=0,b=l.length;M<b;M++){const I=l[M],F=I.color,H=I.intensity,j=I.distance,X=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)d+=F.r*H,u+=F.g*H,h+=F.b*H;else if(I.isLightProbe){for(let K=0;K<9;K++)n.probe[K].addScaledVector(I.sh.coefficients[K],H);C++}else if(I.isDirectionalLight){const K=e.get(I);if(K.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const Q=I.shadow,G=t.get(I);G.shadowIntensity=Q.intensity,G.shadowBias=Q.bias,G.shadowNormalBias=Q.normalBias,G.shadowRadius=Q.radius,G.shadowMapSize=Q.mapSize,n.directionalShadow[f]=G,n.directionalShadowMap[f]=X,n.directionalShadowMatrix[f]=I.shadow.matrix,S++}n.directional[f]=K,f++}else if(I.isSpotLight){const K=e.get(I);K.position.setFromMatrixPosition(I.matrixWorld),K.color.copy(F).multiplyScalar(H),K.distance=j,K.coneCos=Math.cos(I.angle),K.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),K.decay=I.decay,n.spot[g]=K;const Q=I.shadow;if(I.map&&(n.spotLightMap[A]=I.map,A++,Q.updateMatrices(I),I.castShadow&&T++),n.spotLightMatrix[g]=Q.matrix,I.castShadow){const G=t.get(I);G.shadowIntensity=Q.intensity,G.shadowBias=Q.bias,G.shadowNormalBias=Q.normalBias,G.shadowRadius=Q.radius,G.shadowMapSize=Q.mapSize,n.spotShadow[g]=G,n.spotShadowMap[g]=X,E++}g++}else if(I.isRectAreaLight){const K=e.get(I);K.color.copy(F).multiplyScalar(H),K.halfWidth.set(I.width*.5,0,0),K.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=K,m++}else if(I.isPointLight){const K=e.get(I);if(K.color.copy(I.color).multiplyScalar(I.intensity),K.distance=I.distance,K.decay=I.decay,I.castShadow){const Q=I.shadow,G=t.get(I);G.shadowIntensity=Q.intensity,G.shadowBias=Q.bias,G.shadowNormalBias=Q.normalBias,G.shadowRadius=Q.radius,G.shadowMapSize=Q.mapSize,G.shadowCameraNear=Q.camera.near,G.shadowCameraFar=Q.camera.far,n.pointShadow[x]=G,n.pointShadowMap[x]=X,n.pointShadowMatrix[x]=I.shadow.matrix,v++}n.point[x]=K,x++}else if(I.isHemisphereLight){const K=e.get(I);K.skyColor.copy(I.color).multiplyScalar(H),K.groundColor.copy(I.groundColor).multiplyScalar(H),n.hemi[p]=K,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=oe.LTC_FLOAT_1,n.rectAreaLTC2=oe.LTC_FLOAT_2):(n.rectAreaLTC1=oe.LTC_HALF_1,n.rectAreaLTC2=oe.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=u,n.ambient[2]=h;const B=n.hash;(B.directionalLength!==f||B.pointLength!==x||B.spotLength!==g||B.rectAreaLength!==m||B.hemiLength!==p||B.numDirectionalShadows!==S||B.numPointShadows!==v||B.numSpotShadows!==E||B.numSpotMaps!==A||B.numLightProbes!==C)&&(n.directional.length=f,n.spot.length=g,n.rectArea.length=m,n.point.length=x,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=E,n.spotShadowMap.length=E,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=E+A-T,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=C,B.directionalLength=f,B.pointLength=x,B.spotLength=g,B.rectAreaLength=m,B.hemiLength=p,B.numDirectionalShadows=S,B.numPointShadows=v,B.numSpotShadows=E,B.numSpotMaps=A,B.numLightProbes=C,n.version=vv++)}function c(l,d){let u=0,h=0,f=0,x=0,g=0;const m=d.matrixWorldInverse;for(let p=0,S=l.length;p<S;p++){const v=l[p];if(v.isDirectionalLight){const E=n.directional[u];E.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),u++}else if(v.isSpotLight){const E=n.spot[f];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),f++}else if(v.isRectAreaLight){const E=n.rectArea[x];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(m),a.identity(),r.copy(v.matrixWorld),r.premultiply(m),a.extractRotation(r),E.halfWidth.set(v.width*.5,0,0),E.halfHeight.set(0,v.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),x++}else if(v.isPointLight){const E=n.point[h];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(m),h++}else if(v.isHemisphereLight){const E=n.hemi[g];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(m),g++}}}return{setup:o,setupView:c,state:n}}function id(i){const e=new yv(i),t=[],n=[];function s(d){l.camera=d,t.length=0,n.length=0}function r(d){t.push(d)}function a(d){n.push(d)}function o(){e.setup(t)}function c(d){e.setupView(t,d)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Mv(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new id(i),e.set(s,[o])):r>=a.length?(o=new id(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const Sv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ev=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Tv(i,e,t){let n=new vc;const s=new Qe,r=new Qe,a=new it,o=new v0({depthPacking:op}),c=new b0,l={},d=t.maxTextureSize,u={[Zn]:Yt,[Yt]:Zn,[Sn]:Sn},h=new Dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Qe},radius:{value:4}},vertexShader:Sv,fragmentShader:Ev}),f=h.clone();f.defines.HORIZONTAL_PASS=1;const x=new _n;x.setAttribute("position",new Ht(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new on(x,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cd;let p=this.type;this.render=function(T,C,B){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const M=i.getRenderTarget(),b=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),F=i.state;F.setBlending(jn),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const H=p!==Gn&&this.type===Gn,j=p===Gn&&this.type!==Gn;for(let X=0,K=T.length;X<K;X++){const Q=T[X],G=Q.shadow;if(G===void 0){ye("WebGLShadowMap:",Q,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);const ie=G.getFrameExtents();if(s.multiply(ie),r.copy(G.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/ie.x),s.x=r.x*ie.x,G.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/ie.y),s.y=r.y*ie.y,G.mapSize.y=r.y)),G.map===null||H===!0||j===!0){const we=this.type!==Gn?{minFilter:zt,magFilter:zt}:{};G.map!==null&&G.map.dispose(),G.map=new hi(s.x,s.y,we),G.map.texture.name=Q.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();const ae=G.getViewportCount();for(let we=0;we<ae;we++){const et=G.getViewport(we);a.set(r.x*et.x,r.y*et.y,r.x*et.z,r.y*et.w),F.viewport(a),G.updateMatrices(Q,we),n=G.getFrustum(),E(C,B,G.camera,Q,this.type)}G.isPointLightShadow!==!0&&this.type===Gn&&S(G,B),G.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(M,b,I)};function S(T,C){const B=e.update(g);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new hi(s.x,s.y)),h.uniforms.shadow_pass.value=T.map.texture,h.uniforms.resolution.value=T.mapSize,h.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(C,null,B,h,g,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(C,null,B,f,g,null)}function v(T,C,B,M){let b=null;const I=B.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(I!==void 0)b=I;else if(b=B.isPointLight===!0?c:o,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){const F=b.uuid,H=C.uuid;let j=l[F];j===void 0&&(j={},l[F]=j);let X=j[H];X===void 0&&(X=b.clone(),j[H]=X,C.addEventListener("dispose",A)),b=X}if(b.visible=C.visible,b.wireframe=C.wireframe,M===Gn?b.side=C.shadowSide!==null?C.shadowSide:C.side:b.side=C.shadowSide!==null?C.shadowSide:u[C.side],b.alphaMap=C.alphaMap,b.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,b.map=C.map,b.clipShadows=C.clipShadows,b.clippingPlanes=C.clippingPlanes,b.clipIntersection=C.clipIntersection,b.displacementMap=C.displacementMap,b.displacementScale=C.displacementScale,b.displacementBias=C.displacementBias,b.wireframeLinewidth=C.wireframeLinewidth,b.linewidth=C.linewidth,B.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const F=i.properties.get(b);F.light=B}return b}function E(T,C,B,M,b){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&b===Gn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,T.matrixWorld);const H=e.update(T),j=T.material;if(Array.isArray(j)){const X=H.groups;for(let K=0,Q=X.length;K<Q;K++){const G=X[K],ie=j[G.materialIndex];if(ie&&ie.visible){const ae=v(T,ie,M,b);T.onBeforeShadow(i,T,C,B,H,ae,G),i.renderBufferDirect(B,null,H,ae,T,G),T.onAfterShadow(i,T,C,B,H,ae,G)}}}else if(j.visible){const X=v(T,j,M,b);T.onBeforeShadow(i,T,C,B,H,X,null),i.renderBufferDirect(B,null,H,X,T,null),T.onAfterShadow(i,T,C,B,H,X,null)}}const F=T.children;for(let H=0,j=F.length;H<j;H++)E(F[H],C,B,M,b)}function A(T){T.target.removeEventListener("dispose",A);for(const B in l){const M=l[B],b=T.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}const wv={[ro]:ao,[oo]:uo,[co]:ho,[as]:lo,[ao]:ro,[uo]:oo,[ho]:co,[lo]:as};function Av(i,e){function t(){let P=!1;const le=new it;let se=null;const re=new it(0,0,0,0);return{setMask:function(ee){se!==ee&&!P&&(i.colorMask(ee,ee,ee,ee),se=ee)},setLocked:function(ee){P=ee},setClear:function(ee,Y,xe,Ne,pt){pt===!0&&(ee*=Ne,Y*=Ne,xe*=Ne),le.set(ee,Y,xe,Ne),re.equals(le)===!1&&(i.clearColor(ee,Y,xe,Ne),re.copy(le))},reset:function(){P=!1,se=null,re.set(-1,0,0,0)}}}function n(){let P=!1,le=!1,se=null,re=null,ee=null;return{setReversed:function(Y){if(le!==Y){const xe=e.get("EXT_clip_control");Y?xe.clipControlEXT(xe.LOWER_LEFT_EXT,xe.ZERO_TO_ONE_EXT):xe.clipControlEXT(xe.LOWER_LEFT_EXT,xe.NEGATIVE_ONE_TO_ONE_EXT),le=Y;const Ne=ee;ee=null,this.setClear(Ne)}},getReversed:function(){return le},setTest:function(Y){Y?Z(i.DEPTH_TEST):me(i.DEPTH_TEST)},setMask:function(Y){se!==Y&&!P&&(i.depthMask(Y),se=Y)},setFunc:function(Y){if(le&&(Y=wv[Y]),re!==Y){switch(Y){case ro:i.depthFunc(i.NEVER);break;case ao:i.depthFunc(i.ALWAYS);break;case oo:i.depthFunc(i.LESS);break;case as:i.depthFunc(i.LEQUAL);break;case co:i.depthFunc(i.EQUAL);break;case lo:i.depthFunc(i.GEQUAL);break;case uo:i.depthFunc(i.GREATER);break;case ho:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}re=Y}},setLocked:function(Y){P=Y},setClear:function(Y){ee!==Y&&(le&&(Y=1-Y),i.clearDepth(Y),ee=Y)},reset:function(){P=!1,se=null,re=null,ee=null,le=!1}}}function s(){let P=!1,le=null,se=null,re=null,ee=null,Y=null,xe=null,Ne=null,pt=null;return{setTest:function(ot){P||(ot?Z(i.STENCIL_TEST):me(i.STENCIL_TEST))},setMask:function(ot){le!==ot&&!P&&(i.stencilMask(ot),le=ot)},setFunc:function(ot,bn,cn){(se!==ot||re!==bn||ee!==cn)&&(i.stencilFunc(ot,bn,cn),se=ot,re=bn,ee=cn)},setOp:function(ot,bn,cn){(Y!==ot||xe!==bn||Ne!==cn)&&(i.stencilOp(ot,bn,cn),Y=ot,xe=bn,Ne=cn)},setLocked:function(ot){P=ot},setClear:function(ot){pt!==ot&&(i.clearStencil(ot),pt=ot)},reset:function(){P=!1,le=null,se=null,re=null,ee=null,Y=null,xe=null,Ne=null,pt=null}}}const r=new t,a=new n,o=new s,c=new WeakMap,l=new WeakMap;let d={},u={},h=new WeakMap,f=[],x=null,g=!1,m=null,p=null,S=null,v=null,E=null,A=null,T=null,C=new Ue(0,0,0),B=0,M=!1,b=null,I=null,F=null,H=null,j=null;const X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let K=!1,Q=0;const G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(G)[1]),K=Q>=1):G.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),K=Q>=2);let ie=null,ae={};const we=i.getParameter(i.SCISSOR_BOX),et=i.getParameter(i.VIEWPORT),at=new it().fromArray(we),ut=new it().fromArray(et);function ht(P,le,se,re){const ee=new Uint8Array(4),Y=i.createTexture();i.bindTexture(P,Y),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let xe=0;xe<se;xe++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(le,0,i.RGBA,1,1,re,0,i.RGBA,i.UNSIGNED_BYTE,ee):i.texImage2D(le+xe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ee);return Y}const q={};q[i.TEXTURE_2D]=ht(i.TEXTURE_2D,i.TEXTURE_2D,1),q[i.TEXTURE_CUBE_MAP]=ht(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[i.TEXTURE_2D_ARRAY]=ht(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),q[i.TEXTURE_3D]=ht(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Z(i.DEPTH_TEST),a.setFunc(as),je(!1),Ke(Vc),Z(i.CULL_FACE),xt(jn);function Z(P){d[P]!==!0&&(i.enable(P),d[P]=!0)}function me(P){d[P]!==!1&&(i.disable(P),d[P]=!1)}function ke(P,le){return u[P]!==le?(i.bindFramebuffer(P,le),u[P]=le,P===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=le),P===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=le),!0):!1}function Me(P,le){let se=f,re=!1;if(P){se=h.get(le),se===void 0&&(se=[],h.set(le,se));const ee=P.textures;if(se.length!==ee.length||se[0]!==i.COLOR_ATTACHMENT0){for(let Y=0,xe=ee.length;Y<xe;Y++)se[Y]=i.COLOR_ATTACHMENT0+Y;se.length=ee.length,re=!0}}else se[0]!==i.BACK&&(se[0]=i.BACK,re=!0);re&&i.drawBuffers(se)}function Ye(P){return x!==P?(i.useProgram(P),x=P,!0):!1}const It={[Ti]:i.FUNC_ADD,[Pf]:i.FUNC_SUBTRACT,[Df]:i.FUNC_REVERSE_SUBTRACT};It[Lf]=i.MIN,It[Ff]=i.MAX;const We={[Nf]:i.ZERO,[Uf]:i.ONE,[Bf]:i.SRC_COLOR,[io]:i.SRC_ALPHA,[Gf]:i.SRC_ALPHA_SATURATE,[zf]:i.DST_COLOR,[kf]:i.DST_ALPHA,[Of]:i.ONE_MINUS_SRC_COLOR,[so]:i.ONE_MINUS_SRC_ALPHA,[Hf]:i.ONE_MINUS_DST_COLOR,[Vf]:i.ONE_MINUS_DST_ALPHA,[Wf]:i.CONSTANT_COLOR,[Xf]:i.ONE_MINUS_CONSTANT_COLOR,[qf]:i.CONSTANT_ALPHA,[Yf]:i.ONE_MINUS_CONSTANT_ALPHA};function xt(P,le,se,re,ee,Y,xe,Ne,pt,ot){if(P===jn){g===!0&&(me(i.BLEND),g=!1);return}if(g===!1&&(Z(i.BLEND),g=!0),P!==If){if(P!==m||ot!==M){if((p!==Ti||E!==Ti)&&(i.blendEquation(i.FUNC_ADD),p=Ti,E=Ti),ot)switch(P){case ts:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zc:i.blendFunc(i.ONE,i.ONE);break;case Hc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Gc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ge("WebGLState: Invalid blending: ",P);break}else switch(P){case ts:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Hc:Ge("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gc:Ge("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ge("WebGLState: Invalid blending: ",P);break}S=null,v=null,A=null,T=null,C.set(0,0,0),B=0,m=P,M=ot}return}ee=ee||le,Y=Y||se,xe=xe||re,(le!==p||ee!==E)&&(i.blendEquationSeparate(It[le],It[ee]),p=le,E=ee),(se!==S||re!==v||Y!==A||xe!==T)&&(i.blendFuncSeparate(We[se],We[re],We[Y],We[xe]),S=se,v=re,A=Y,T=xe),(Ne.equals(C)===!1||pt!==B)&&(i.blendColor(Ne.r,Ne.g,Ne.b,pt),C.copy(Ne),B=pt),m=P,M=!1}function R(P,le){P.side===Sn?me(i.CULL_FACE):Z(i.CULL_FACE);let se=P.side===Yt;le&&(se=!se),je(se),P.blending===ts&&P.transparent===!1?xt(jn):xt(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);const re=P.stencilWrite;o.setTest(re),re&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),_e(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?Z(i.SAMPLE_ALPHA_TO_COVERAGE):me(i.SAMPLE_ALPHA_TO_COVERAGE)}function je(P){b!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),b=P)}function Ke(P){P!==Af?(Z(i.CULL_FACE),P!==I&&(P===Vc?i.cullFace(i.BACK):P===Cf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):me(i.CULL_FACE),I=P}function ft(P){P!==F&&(K&&i.lineWidth(P),F=P)}function _e(P,le,se){P?(Z(i.POLYGON_OFFSET_FILL),(H!==le||j!==se)&&(i.polygonOffset(le,se),H=le,j=se)):me(i.POLYGON_OFFSET_FILL)}function _t(P){P?Z(i.SCISSOR_TEST):me(i.SCISSOR_TEST)}function Ee(P){P===void 0&&(P=i.TEXTURE0+X-1),ie!==P&&(i.activeTexture(P),ie=P)}function Be(P,le,se){se===void 0&&(ie===null?se=i.TEXTURE0+X-1:se=ie);let re=ae[se];re===void 0&&(re={type:void 0,texture:void 0},ae[se]=re),(re.type!==P||re.texture!==le)&&(ie!==se&&(i.activeTexture(se),ie=se),i.bindTexture(P,le||q[P]),re.type=P,re.texture=le)}function w(){const P=ae[ie];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function _(){try{i.compressedTexImage2D(...arguments)}catch(P){P("WebGLState:",P)}}function O(){try{i.compressedTexImage3D(...arguments)}catch(P){P("WebGLState:",P)}}function W(){try{i.texSubImage2D(...arguments)}catch(P){P("WebGLState:",P)}}function $(){try{i.texSubImage3D(...arguments)}catch(P){P("WebGLState:",P)}}function z(){try{i.compressedTexSubImage2D(...arguments)}catch(P){P("WebGLState:",P)}}function be(){try{i.compressedTexSubImage3D(...arguments)}catch(P){P("WebGLState:",P)}}function ce(){try{i.texStorage2D(...arguments)}catch(P){P("WebGLState:",P)}}function Ae(){try{i.texStorage3D(...arguments)}catch(P){P("WebGLState:",P)}}function ve(){try{i.texImage2D(...arguments)}catch(P){P("WebGLState:",P)}}function J(){try{i.texImage3D(...arguments)}catch(P){P("WebGLState:",P)}}function ne(P){at.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),at.copy(P))}function Pe(P){ut.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),ut.copy(P))}function Re(P,le){let se=l.get(le);se===void 0&&(se=new WeakMap,l.set(le,se));let re=se.get(P);re===void 0&&(re=i.getUniformBlockIndex(le,P.name),se.set(P,re))}function ue(P,le){const re=l.get(le).get(P);c.get(le)!==re&&(i.uniformBlockBinding(le,re,P.__bindingPointIndex),c.set(le,re))}function Le(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},ie=null,ae={},u={},h=new WeakMap,f=[],x=null,g=!1,m=null,p=null,S=null,v=null,E=null,A=null,T=null,C=new Ue(0,0,0),B=0,M=!1,b=null,I=null,F=null,H=null,j=null,at.set(0,0,i.canvas.width,i.canvas.height),ut.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Z,disable:me,bindFramebuffer:ke,drawBuffers:Me,useProgram:Ye,setBlending:xt,setMaterial:R,setFlipSided:je,setCullFace:Ke,setLineWidth:ft,setPolygonOffset:_e,setScissorTest:_t,activeTexture:Ee,bindTexture:Be,unbindTexture:w,compressedTexImage2D:_,compressedTexImage3D:O,texImage2D:ve,texImage3D:J,updateUBOMapping:Re,uniformBlockBinding:ue,texStorage2D:ce,texStorage3D:Ae,texSubImage2D:W,texSubImage3D:$,compressedTexSubImage2D:z,compressedTexSubImage3D:be,scissor:ne,viewport:Pe,reset:Le}}function Cv(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Qe,d=new WeakMap;let u;const h=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(w,_){return f?new OffscreenCanvas(w,_):js("canvas")}function g(w,_,O){let W=1;const $=Be(w);if(($.width>O||$.height>O)&&(W=O/Math.max($.width,$.height)),W<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const z=Math.floor(W*$.width),be=Math.floor(W*$.height);u===void 0&&(u=x(z,be));const ce=_?x(z,be):u;return ce.width=z,ce.height=be,ce.getContext("2d").drawImage(w,0,0,z,be),ye("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+z+"x"+be+")."),ce}else return"data"in w&&ye("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),w;return w}function m(w){return w.generateMipmaps}function p(w){i.generateMipmap(w)}function S(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(w,_,O,W,$=!1){if(w!==null){if(i[w]!==void 0)return i[w];ye("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let z=_;if(_===i.RED&&(O===i.FLOAT&&(z=i.R32F),O===i.HALF_FLOAT&&(z=i.R16F),O===i.UNSIGNED_BYTE&&(z=i.R8)),_===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(z=i.R8UI),O===i.UNSIGNED_SHORT&&(z=i.R16UI),O===i.UNSIGNED_INT&&(z=i.R32UI),O===i.BYTE&&(z=i.R8I),O===i.SHORT&&(z=i.R16I),O===i.INT&&(z=i.R32I)),_===i.RG&&(O===i.FLOAT&&(z=i.RG32F),O===i.HALF_FLOAT&&(z=i.RG16F),O===i.UNSIGNED_BYTE&&(z=i.RG8)),_===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(z=i.RG8UI),O===i.UNSIGNED_SHORT&&(z=i.RG16UI),O===i.UNSIGNED_INT&&(z=i.RG32UI),O===i.BYTE&&(z=i.RG8I),O===i.SHORT&&(z=i.RG16I),O===i.INT&&(z=i.RG32I)),_===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(z=i.RGB8UI),O===i.UNSIGNED_SHORT&&(z=i.RGB16UI),O===i.UNSIGNED_INT&&(z=i.RGB32UI),O===i.BYTE&&(z=i.RGB8I),O===i.SHORT&&(z=i.RGB16I),O===i.INT&&(z=i.RGB32I)),_===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(z=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(z=i.RGBA16UI),O===i.UNSIGNED_INT&&(z=i.RGBA32UI),O===i.BYTE&&(z=i.RGBA8I),O===i.SHORT&&(z=i.RGBA16I),O===i.INT&&(z=i.RGBA32I)),_===i.RGB&&(O===i.UNSIGNED_INT_5_9_9_9_REV&&(z=i.RGB9_E5),O===i.UNSIGNED_INT_10F_11F_11F_REV&&(z=i.R11F_G11F_B10F)),_===i.RGBA){const be=$?qr:tt.getTransfer(W);O===i.FLOAT&&(z=i.RGBA32F),O===i.HALF_FLOAT&&(z=i.RGBA16F),O===i.UNSIGNED_BYTE&&(z=be===lt?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT_4_4_4_4&&(z=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(z=i.RGB5_A1)}return(z===i.R16F||z===i.R32F||z===i.RG16F||z===i.RG32F||z===i.RGBA16F||z===i.RGBA32F)&&e.get("EXT_color_buffer_float"),z}function E(w,_){let O;return w?_===null||_===Li||_===Gs?O=i.DEPTH24_STENCIL8:_===pn?O=i.DEPTH32F_STENCIL8:_===Hs&&(O=i.DEPTH24_STENCIL8,ye("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Li||_===Gs?O=i.DEPTH_COMPONENT24:_===pn?O=i.DEPTH_COMPONENT32F:_===Hs&&(O=i.DEPTH_COMPONENT16),O}function A(w,_){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==zt&&w.minFilter!==Nt?Math.log2(Math.max(_.width,_.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?_.mipmaps.length:1}function T(w){const _=w.target;_.removeEventListener("dispose",T),B(_),_.isVideoTexture&&d.delete(_)}function C(w){const _=w.target;_.removeEventListener("dispose",C),b(_)}function B(w){const _=n.get(w);if(_.__webglInit===void 0)return;const O=w.source,W=h.get(O);if(W){const $=W[_.__cacheKey];$.usedTimes--,$.usedTimes===0&&M(w),Object.keys(W).length===0&&h.delete(O)}n.remove(w)}function M(w){const _=n.get(w);i.deleteTexture(_.__webglTexture);const O=w.source,W=h.get(O);delete W[_.__cacheKey],a.memory.textures--}function b(w){const _=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(_.__webglFramebuffer[W]))for(let $=0;$<_.__webglFramebuffer[W].length;$++)i.deleteFramebuffer(_.__webglFramebuffer[W][$]);else i.deleteFramebuffer(_.__webglFramebuffer[W]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[W])}else{if(Array.isArray(_.__webglFramebuffer))for(let W=0;W<_.__webglFramebuffer.length;W++)i.deleteFramebuffer(_.__webglFramebuffer[W]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let W=0;W<_.__webglColorRenderbuffer.length;W++)_.__webglColorRenderbuffer[W]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[W]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}const O=w.textures;for(let W=0,$=O.length;W<$;W++){const z=n.get(O[W]);z.__webglTexture&&(i.deleteTexture(z.__webglTexture),a.memory.textures--),n.remove(O[W])}n.remove(w)}let I=0;function F(){I=0}function H(){const w=I;return w>=s.maxTextures&&ye("WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),I+=1,w}function j(w){const _=[];return _.push(w.wrapS),_.push(w.wrapT),_.push(w.wrapR||0),_.push(w.magFilter),_.push(w.minFilter),_.push(w.anisotropy),_.push(w.internalFormat),_.push(w.format),_.push(w.type),_.push(w.generateMipmaps),_.push(w.premultiplyAlpha),_.push(w.flipY),_.push(w.unpackAlignment),_.push(w.colorSpace),_.join()}function X(w,_){const O=n.get(w);if(w.isVideoTexture&&_t(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&O.__version!==w.version){const W=w.image;if(W===null)ye("WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)ye("WebGLRenderer: Texture marked for update but image is incomplete");else{q(O,w,_);return}}else w.isExternalTexture&&(O.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+_)}function K(w,_){const O=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&O.__version!==w.version){q(O,w,_);return}else w.isExternalTexture&&(O.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+_)}function Q(w,_){const O=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&O.__version!==w.version){q(O,w,_);return}t.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+_)}function G(w,_){const O=n.get(w);if(w.version>0&&O.__version!==w.version){Z(O,w,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+_)}const ie={[ls]:i.REPEAT,[wn]:i.CLAMP_TO_EDGE,[Xr]:i.MIRRORED_REPEAT},ae={[zt]:i.NEAREST,[Pd]:i.NEAREST_MIPMAP_NEAREST,[Ns]:i.NEAREST_MIPMAP_LINEAR,[Nt]:i.LINEAR,[Ur]:i.LINEAR_MIPMAP_NEAREST,[qn]:i.LINEAR_MIPMAP_LINEAR},we={[lp]:i.NEVER,[mp]:i.ALWAYS,[dp]:i.LESS,[Vd]:i.LEQUAL,[up]:i.EQUAL,[pp]:i.GEQUAL,[hp]:i.GREATER,[fp]:i.NOTEQUAL};function et(w,_){if(_.type===pn&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===Nt||_.magFilter===Ur||_.magFilter===Ns||_.magFilter===qn||_.minFilter===Nt||_.minFilter===Ur||_.minFilter===Ns||_.minFilter===qn)&&ye("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,ie[_.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,ie[_.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,ie[_.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,ae[_.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,ae[_.minFilter]),_.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,we[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===zt||_.minFilter!==Ns&&_.minFilter!==qn||_.type===pn&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){const O=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function at(w,_){let O=!1;w.__webglInit===void 0&&(w.__webglInit=!0,_.addEventListener("dispose",T));const W=_.source;let $=h.get(W);$===void 0&&($={},h.set(W,$));const z=j(_);if(z!==w.__cacheKey){$[z]===void 0&&($[z]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,O=!0),$[z].usedTimes++;const be=$[w.__cacheKey];be!==void 0&&($[w.__cacheKey].usedTimes--,be.usedTimes===0&&M(_)),w.__cacheKey=z,w.__webglTexture=$[z].texture}return O}function ut(w,_,O){return Math.floor(Math.floor(w/O)/_)}function ht(w,_,O,W){const z=w.updateRanges;if(z.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,O,W,_.data);else{z.sort((J,ne)=>J.start-ne.start);let be=0;for(let J=1;J<z.length;J++){const ne=z[be],Pe=z[J],Re=ne.start+ne.count,ue=ut(Pe.start,_.width,4),Le=ut(ne.start,_.width,4);Pe.start<=Re+1&&ue===Le&&ut(Pe.start+Pe.count-1,_.width,4)===ue?ne.count=Math.max(ne.count,Pe.start+Pe.count-ne.start):(++be,z[be]=Pe)}z.length=be+1;const ce=i.getParameter(i.UNPACK_ROW_LENGTH),Ae=i.getParameter(i.UNPACK_SKIP_PIXELS),ve=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let J=0,ne=z.length;J<ne;J++){const Pe=z[J],Re=Math.floor(Pe.start/4),ue=Math.ceil(Pe.count/4),Le=Re%_.width,P=Math.floor(Re/_.width),le=ue,se=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Le),i.pixelStorei(i.UNPACK_SKIP_ROWS,P),t.texSubImage2D(i.TEXTURE_2D,0,Le,P,le,se,O,W,_.data)}w.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ce),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ae),i.pixelStorei(i.UNPACK_SKIP_ROWS,ve)}}function q(w,_,O){let W=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(W=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(W=i.TEXTURE_3D);const $=at(w,_),z=_.source;t.bindTexture(W,w.__webglTexture,i.TEXTURE0+O);const be=n.get(z);if(z.version!==be.__version||$===!0){t.activeTexture(i.TEXTURE0+O);const ce=tt.getPrimaries(tt.workingColorSpace),Ae=_.colorSpace===ai?null:tt.getPrimaries(_.colorSpace),ve=_.colorSpace===ai||ce===Ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);let J=g(_.image,!1,s.maxTextureSize);J=Ee(_,J);const ne=r.convert(_.format,_.colorSpace),Pe=r.convert(_.type);let Re=v(_.internalFormat,ne,Pe,_.colorSpace,_.isVideoTexture);et(W,_);let ue;const Le=_.mipmaps,P=_.isVideoTexture!==!0,le=be.__version===void 0||$===!0,se=z.dataReady,re=A(_,J);if(_.isDepthTexture)Re=E(_.format===Xs,_.type),le&&(P?t.texStorage2D(i.TEXTURE_2D,1,Re,J.width,J.height):t.texImage2D(i.TEXTURE_2D,0,Re,J.width,J.height,0,ne,Pe,null));else if(_.isDataTexture)if(Le.length>0){P&&le&&t.texStorage2D(i.TEXTURE_2D,re,Re,Le[0].width,Le[0].height);for(let ee=0,Y=Le.length;ee<Y;ee++)ue=Le[ee],P?se&&t.texSubImage2D(i.TEXTURE_2D,ee,0,0,ue.width,ue.height,ne,Pe,ue.data):t.texImage2D(i.TEXTURE_2D,ee,Re,ue.width,ue.height,0,ne,Pe,ue.data);_.generateMipmaps=!1}else P?(le&&t.texStorage2D(i.TEXTURE_2D,re,Re,J.width,J.height),se&&ht(_,J,ne,Pe)):t.texImage2D(i.TEXTURE_2D,0,Re,J.width,J.height,0,ne,Pe,J.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){P&&le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,re,Re,Le[0].width,Le[0].height,J.depth);for(let ee=0,Y=Le.length;ee<Y;ee++)if(ue=Le[ee],_.format!==sn)if(ne!==null)if(P){if(se)if(_.layerUpdates.size>0){const xe=Fl(ue.width,ue.height,_.format,_.type);for(const Ne of _.layerUpdates){const pt=ue.data.subarray(Ne*xe/ue.data.BYTES_PER_ELEMENT,(Ne+1)*xe/ue.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ee,0,0,Ne,ue.width,ue.height,1,ne,pt)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ee,0,0,0,ue.width,ue.height,J.depth,ne,ue.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ee,Re,ue.width,ue.height,J.depth,0,ue.data,0,0);else ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else P?se&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ee,0,0,0,ue.width,ue.height,J.depth,ne,Pe,ue.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ee,Re,ue.width,ue.height,J.depth,0,ne,Pe,ue.data)}else{P&&le&&t.texStorage2D(i.TEXTURE_2D,re,Re,Le[0].width,Le[0].height);for(let ee=0,Y=Le.length;ee<Y;ee++)ue=Le[ee],_.format!==sn?ne!==null?P?se&&t.compressedTexSubImage2D(i.TEXTURE_2D,ee,0,0,ue.width,ue.height,ne,ue.data):t.compressedTexImage2D(i.TEXTURE_2D,ee,Re,ue.width,ue.height,0,ue.data):ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):P?se&&t.texSubImage2D(i.TEXTURE_2D,ee,0,0,ue.width,ue.height,ne,Pe,ue.data):t.texImage2D(i.TEXTURE_2D,ee,Re,ue.width,ue.height,0,ne,Pe,ue.data)}else if(_.isDataArrayTexture)if(P){if(le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,re,Re,J.width,J.height,J.depth),se)if(_.layerUpdates.size>0){const ee=Fl(J.width,J.height,_.format,_.type);for(const Y of _.layerUpdates){const xe=J.data.subarray(Y*ee/J.data.BYTES_PER_ELEMENT,(Y+1)*ee/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Y,J.width,J.height,1,ne,Pe,xe)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ne,Pe,J.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Re,J.width,J.height,J.depth,0,ne,Pe,J.data);else if(_.isData3DTexture)P?(le&&t.texStorage3D(i.TEXTURE_3D,re,Re,J.width,J.height,J.depth),se&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ne,Pe,J.data)):t.texImage3D(i.TEXTURE_3D,0,Re,J.width,J.height,J.depth,0,ne,Pe,J.data);else if(_.isFramebufferTexture){if(le)if(P)t.texStorage2D(i.TEXTURE_2D,re,Re,J.width,J.height);else{let ee=J.width,Y=J.height;for(let xe=0;xe<re;xe++)t.texImage2D(i.TEXTURE_2D,xe,Re,ee,Y,0,ne,Pe,null),ee>>=1,Y>>=1}}else if(Le.length>0){if(P&&le){const ee=Be(Le[0]);t.texStorage2D(i.TEXTURE_2D,re,Re,ee.width,ee.height)}for(let ee=0,Y=Le.length;ee<Y;ee++)ue=Le[ee],P?se&&t.texSubImage2D(i.TEXTURE_2D,ee,0,0,ne,Pe,ue):t.texImage2D(i.TEXTURE_2D,ee,Re,ne,Pe,ue);_.generateMipmaps=!1}else if(P){if(le){const ee=Be(J);t.texStorage2D(i.TEXTURE_2D,re,Re,ee.width,ee.height)}se&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ne,Pe,J)}else t.texImage2D(i.TEXTURE_2D,0,Re,ne,Pe,J);m(_)&&p(W),be.__version=z.version,_.onUpdate&&_.onUpdate(_)}w.__version=_.version}function Z(w,_,O){if(_.image.length!==6)return;const W=at(w,_),$=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+O);const z=n.get($);if($.version!==z.__version||W===!0){t.activeTexture(i.TEXTURE0+O);const be=tt.getPrimaries(tt.workingColorSpace),ce=_.colorSpace===ai?null:tt.getPrimaries(_.colorSpace),Ae=_.colorSpace===ai||be===ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);const ve=_.isCompressedTexture||_.image[0].isCompressedTexture,J=_.image[0]&&_.image[0].isDataTexture,ne=[];for(let Y=0;Y<6;Y++)!ve&&!J?ne[Y]=g(_.image[Y],!0,s.maxCubemapSize):ne[Y]=J?_.image[Y].image:_.image[Y],ne[Y]=Ee(_,ne[Y]);const Pe=ne[0],Re=r.convert(_.format,_.colorSpace),ue=r.convert(_.type),Le=v(_.internalFormat,Re,ue,_.colorSpace),P=_.isVideoTexture!==!0,le=z.__version===void 0||W===!0,se=$.dataReady;let re=A(_,Pe);et(i.TEXTURE_CUBE_MAP,_);let ee;if(ve){P&&le&&t.texStorage2D(i.TEXTURE_CUBE_MAP,re,Le,Pe.width,Pe.height);for(let Y=0;Y<6;Y++){ee=ne[Y].mipmaps;for(let xe=0;xe<ee.length;xe++){const Ne=ee[xe];_.format!==sn?Re!==null?P?se&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,xe,0,0,Ne.width,Ne.height,Re,Ne.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,xe,Le,Ne.width,Ne.height,0,Ne.data):ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):P?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,xe,0,0,Ne.width,Ne.height,Re,ue,Ne.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,xe,Le,Ne.width,Ne.height,0,Re,ue,Ne.data)}}}else{if(ee=_.mipmaps,P&&le){ee.length>0&&re++;const Y=Be(ne[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,re,Le,Y.width,Y.height)}for(let Y=0;Y<6;Y++)if(J){P?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,ne[Y].width,ne[Y].height,Re,ue,ne[Y].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,Le,ne[Y].width,ne[Y].height,0,Re,ue,ne[Y].data);for(let xe=0;xe<ee.length;xe++){const pt=ee[xe].image[Y].image;P?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,xe+1,0,0,pt.width,pt.height,Re,ue,pt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,xe+1,Le,pt.width,pt.height,0,Re,ue,pt.data)}}else{P?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,Re,ue,ne[Y]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,Le,Re,ue,ne[Y]);for(let xe=0;xe<ee.length;xe++){const Ne=ee[xe];P?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,xe+1,0,0,Re,ue,Ne.image[Y]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,xe+1,Le,Re,ue,Ne.image[Y])}}}m(_)&&p(i.TEXTURE_CUBE_MAP),z.__version=$.version,_.onUpdate&&_.onUpdate(_)}w.__version=_.version}function me(w,_,O,W,$,z){const be=r.convert(O.format,O.colorSpace),ce=r.convert(O.type),Ae=v(O.internalFormat,be,ce,O.colorSpace),ve=n.get(_),J=n.get(O);if(J.__renderTarget=_,!ve.__hasExternalTextures){const ne=Math.max(1,_.width>>z),Pe=Math.max(1,_.height>>z);$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?t.texImage3D($,z,Ae,ne,Pe,_.depth,0,be,ce,null):t.texImage2D($,z,Ae,ne,Pe,0,be,ce,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),_e(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,W,$,J.__webglTexture,0,ft(_)):($===i.TEXTURE_2D||$>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,W,$,J.__webglTexture,z),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ke(w,_,O){if(i.bindRenderbuffer(i.RENDERBUFFER,w),_.depthBuffer){const W=_.depthTexture,$=W&&W.isDepthTexture?W.type:null,z=E(_.stencilBuffer,$),be=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=ft(_);_e(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ce,z,_.width,_.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,ce,z,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,z,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,be,i.RENDERBUFFER,w)}else{const W=_.textures;for(let $=0;$<W.length;$++){const z=W[$],be=r.convert(z.format,z.colorSpace),ce=r.convert(z.type),Ae=v(z.internalFormat,be,ce,z.colorSpace),ve=ft(_);O&&_e(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ve,Ae,_.width,_.height):_e(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ve,Ae,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,Ae,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Me(w,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,w),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const W=n.get(_.depthTexture);W.__renderTarget=_,(!W.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),X(_.depthTexture,0);const $=W.__webglTexture,z=ft(_);if(_.depthTexture.format===Ws)_e(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,$,0,z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,$,0);else if(_.depthTexture.format===Xs)_e(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,$,0,z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,$,0);else throw new Error("Unknown depthTexture format")}function Ye(w){const _=n.get(w),O=w.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==w.depthTexture){const W=w.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),W){const $=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,W.removeEventListener("dispose",$)};W.addEventListener("dispose",$),_.__depthDisposeCallback=$}_.__boundDepthTexture=W}if(w.depthTexture&&!_.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");const W=w.texture.mipmaps;W&&W.length>0?Me(_.__webglFramebuffer[0],w):Me(_.__webglFramebuffer,w)}else if(O){_.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[W]),_.__webglDepthbuffer[W]===void 0)_.__webglDepthbuffer[W]=i.createRenderbuffer(),ke(_.__webglDepthbuffer[W],w,!1);else{const $=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,z=_.__webglDepthbuffer[W];i.bindRenderbuffer(i.RENDERBUFFER,z),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,z)}}else{const W=w.texture.mipmaps;if(W&&W.length>0?t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),ke(_.__webglDepthbuffer,w,!1);else{const $=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,z=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,z),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,z)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function It(w,_,O){const W=n.get(w);_!==void 0&&me(W.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&Ye(w)}function We(w){const _=w.texture,O=n.get(w),W=n.get(_);w.addEventListener("dispose",C);const $=w.textures,z=w.isWebGLCubeRenderTarget===!0,be=$.length>1;if(be||(W.__webglTexture===void 0&&(W.__webglTexture=i.createTexture()),W.__version=_.version,a.memory.textures++),z){O.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(_.mipmaps&&_.mipmaps.length>0){O.__webglFramebuffer[ce]=[];for(let Ae=0;Ae<_.mipmaps.length;Ae++)O.__webglFramebuffer[ce][Ae]=i.createFramebuffer()}else O.__webglFramebuffer[ce]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){O.__webglFramebuffer=[];for(let ce=0;ce<_.mipmaps.length;ce++)O.__webglFramebuffer[ce]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(be)for(let ce=0,Ae=$.length;ce<Ae;ce++){const ve=n.get($[ce]);ve.__webglTexture===void 0&&(ve.__webglTexture=i.createTexture(),a.memory.textures++)}if(w.samples>0&&_e(w)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let ce=0;ce<$.length;ce++){const Ae=$[ce];O.__webglColorRenderbuffer[ce]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[ce]);const ve=r.convert(Ae.format,Ae.colorSpace),J=r.convert(Ae.type),ne=v(Ae.internalFormat,ve,J,Ae.colorSpace,w.isXRRenderTarget===!0),Pe=ft(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,Pe,ne,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,O.__webglColorRenderbuffer[ce])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),ke(O.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(z){t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture),et(i.TEXTURE_CUBE_MAP,_);for(let ce=0;ce<6;ce++)if(_.mipmaps&&_.mipmaps.length>0)for(let Ae=0;Ae<_.mipmaps.length;Ae++)me(O.__webglFramebuffer[ce][Ae],w,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ae);else me(O.__webglFramebuffer[ce],w,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);m(_)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(be){for(let ce=0,Ae=$.length;ce<Ae;ce++){const ve=$[ce],J=n.get(ve);let ne=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(ne=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ne,J.__webglTexture),et(ne,ve),me(O.__webglFramebuffer,w,ve,i.COLOR_ATTACHMENT0+ce,ne,0),m(ve)&&p(ne)}t.unbindTexture()}else{let ce=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(ce=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ce,W.__webglTexture),et(ce,_),_.mipmaps&&_.mipmaps.length>0)for(let Ae=0;Ae<_.mipmaps.length;Ae++)me(O.__webglFramebuffer[Ae],w,_,i.COLOR_ATTACHMENT0,ce,Ae);else me(O.__webglFramebuffer,w,_,i.COLOR_ATTACHMENT0,ce,0);m(_)&&p(ce),t.unbindTexture()}w.depthBuffer&&Ye(w)}function xt(w){const _=w.textures;for(let O=0,W=_.length;O<W;O++){const $=_[O];if(m($)){const z=S(w),be=n.get($).__webglTexture;t.bindTexture(z,be),p(z),t.unbindTexture()}}}const R=[],je=[];function Ke(w){if(w.samples>0){if(_e(w)===!1){const _=w.textures,O=w.width,W=w.height;let $=i.COLOR_BUFFER_BIT;const z=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=n.get(w),ce=_.length>1;if(ce)for(let ve=0;ve<_.length;ve++)t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer);const Ae=w.texture.mipmaps;Ae&&Ae.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let ve=0;ve<_.length;ve++){if(w.resolveDepthBuffer&&(w.depthBuffer&&($|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&($|=i.STENCIL_BUFFER_BIT)),ce){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,be.__webglColorRenderbuffer[ve]);const J=n.get(_[ve]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,J,0)}i.blitFramebuffer(0,0,O,W,0,0,O,W,$,i.NEAREST),c===!0&&(R.length=0,je.length=0,R.push(i.COLOR_ATTACHMENT0+ve),w.depthBuffer&&w.resolveDepthBuffer===!1&&(R.push(z),je.push(z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,je)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,R))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ce)for(let ve=0;ve<_.length;ve++){t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,be.__webglColorRenderbuffer[ve]);const J=n.get(_[ve]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,J,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&c){const _=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function ft(w){return Math.min(s.maxSamples,w.samples)}function _e(w){const _=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function _t(w){const _=a.render.frame;d.get(w)!==_&&(d.set(w,_),w.update())}function Ee(w,_){const O=w.colorSpace,W=w.format,$=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||O!==Gt&&O!==ai&&(tt.getTransfer(O)===lt?(W!==sn||$!==In)&&ye("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ge("WebGLTextures: Unsupported texture color space:",O)),_}function Be(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(l.width=w.naturalWidth||w.width,l.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(l.width=w.displayWidth,l.height=w.displayHeight):(l.width=w.width,l.height=w.height),l}this.allocateTextureUnit=H,this.resetTextureUnits=F,this.setTexture2D=X,this.setTexture2DArray=K,this.setTexture3D=Q,this.setTextureCube=G,this.rebindTextures=It,this.setupRenderTarget=We,this.updateRenderTargetMipmap=xt,this.updateMultisampleRenderTarget=Ke,this.setupDepthRenderbuffer=Ye,this.setupFrameBufferTexture=me,this.useMultisampledRTT=_e}function Rv(i,e){function t(n,s=ai){let r;const a=tt.getTransfer(s);if(n===In)return i.UNSIGNED_BYTE;if(n===cc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===lc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Fd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Nd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Dd)return i.BYTE;if(n===Ld)return i.SHORT;if(n===Hs)return i.UNSIGNED_SHORT;if(n===oc)return i.INT;if(n===Li)return i.UNSIGNED_INT;if(n===pn)return i.FLOAT;if(n===gs)return i.HALF_FLOAT;if(n===Ud)return i.ALPHA;if(n===Bd)return i.RGB;if(n===sn)return i.RGBA;if(n===Ws)return i.DEPTH_COMPONENT;if(n===Xs)return i.DEPTH_STENCIL;if(n===na)return i.RED;if(n===dc)return i.RED_INTEGER;if(n===uc)return i.RG;if(n===hc)return i.RG_INTEGER;if(n===fc)return i.RGBA_INTEGER;if(n===Br||n===Or||n===kr||n===Vr)if(a===lt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Br)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Br)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Or)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===kr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Vr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===mo||n===xo||n===go||n===_o)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===mo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===go)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===_o)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===vo||n===bo||n===yo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===vo||n===bo)return a===lt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===yo)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Mo||n===So||n===Eo||n===To||n===wo||n===Ao||n===Co||n===Ro||n===Io||n===Po||n===Do||n===Lo||n===Fo||n===No)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Mo)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===So)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Eo)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===To)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===wo)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ao)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Co)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ro)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Io)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Po)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Do)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Lo)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Fo)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===No)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Uo||n===Bo||n===Oo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Uo)return a===lt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Bo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Oo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ko||n===Vo||n===zo||n===Ho)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ko)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Vo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===zo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ho)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Gs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const Iv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Pv=`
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

}`;class Dv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Qd(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Dn({vertexShader:Iv,fragmentShader:Pv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new on(new sa(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Lv extends _s{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",c=1,l=null,d=null,u=null,h=null,f=null,x=null;const g=typeof XRWebGLBinding<"u",m=new Dv,p={},S=t.getContextAttributes();let v=null,E=null;const A=[],T=[],C=new Qe;let B=null;const M=new qt;M.viewport=new it;const b=new qt;b.viewport=new it;const I=[M,b],F=new H0;let H=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let Z=A[q];return Z===void 0&&(Z=new Ba,A[q]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(q){let Z=A[q];return Z===void 0&&(Z=new Ba,A[q]=Z),Z.getGripSpace()},this.getHand=function(q){let Z=A[q];return Z===void 0&&(Z=new Ba,A[q]=Z),Z.getHandSpace()};function X(q){const Z=T.indexOf(q.inputSource);if(Z===-1)return;const me=A[Z];me!==void 0&&(me.update(q.inputSource,q.frame,l||a),me.dispatchEvent({type:q.type,data:q.inputSource}))}function K(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",K),s.removeEventListener("inputsourceschange",Q);for(let q=0;q<A.length;q++){const Z=T[q];Z!==null&&(T[q]=null,A[q].disconnect(Z))}H=null,j=null,m.reset();for(const q in p)delete p[q];e.setRenderTarget(v),f=null,h=null,u=null,s=null,E=null,ht.stop(),n.isPresenting=!1,e.setPixelRatio(B),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&ye("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&ye("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",K),s.addEventListener("inputsourceschange",Q),S.xrCompatible!==!0&&await t.makeXRCompatible(),B=e.getPixelRatio(),e.getSize(C),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let me=null,ke=null,Me=null;S.depth&&(Me=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=S.stencil?Xs:Ws,ke=S.stencil?Gs:Li);const Ye={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:r};u=this.getBinding(),h=u.createProjectionLayer(Ye),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),E=new hi(h.textureWidth,h.textureHeight,{format:sn,type:In,depthTexture:new Jd(h.textureWidth,h.textureHeight,ke,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{const me={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,me),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),E=new hi(f.framebufferWidth,f.framebufferHeight,{format:sn,type:In,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),ht.setContext(s),ht.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Q(q){for(let Z=0;Z<q.removed.length;Z++){const me=q.removed[Z],ke=T.indexOf(me);ke>=0&&(T[ke]=null,A[ke].disconnect(me))}for(let Z=0;Z<q.added.length;Z++){const me=q.added[Z];let ke=T.indexOf(me);if(ke===-1){for(let Ye=0;Ye<A.length;Ye++)if(Ye>=T.length){T.push(me),ke=Ye;break}else if(T[Ye]===null){T[Ye]=me,ke=Ye;break}if(ke===-1)break}const Me=A[ke];Me&&Me.connect(me)}}const G=new U,ie=new U;function ae(q,Z,me){G.setFromMatrixPosition(Z.matrixWorld),ie.setFromMatrixPosition(me.matrixWorld);const ke=G.distanceTo(ie),Me=Z.projectionMatrix.elements,Ye=me.projectionMatrix.elements,It=Me[14]/(Me[10]-1),We=Me[14]/(Me[10]+1),xt=(Me[9]+1)/Me[5],R=(Me[9]-1)/Me[5],je=(Me[8]-1)/Me[0],Ke=(Ye[8]+1)/Ye[0],ft=It*je,_e=It*Ke,_t=ke/(-je+Ke),Ee=_t*-je;if(Z.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Ee),q.translateZ(_t),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Me[10]===-1)q.projectionMatrix.copy(Z.projectionMatrix),q.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{const Be=It+_t,w=We+_t,_=ft-Ee,O=_e+(ke-Ee),W=xt*We/w*Be,$=R*We/w*Be;q.projectionMatrix.makePerspective(_,O,W,$,Be,w),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function we(q,Z){Z===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(Z.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let Z=q.near,me=q.far;m.texture!==null&&(m.depthNear>0&&(Z=m.depthNear),m.depthFar>0&&(me=m.depthFar)),F.near=b.near=M.near=Z,F.far=b.far=M.far=me,(H!==F.near||j!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),H=F.near,j=F.far),F.layers.mask=q.layers.mask|6,M.layers.mask=F.layers.mask&3,b.layers.mask=F.layers.mask&5;const ke=q.parent,Me=F.cameras;we(F,ke);for(let Ye=0;Ye<Me.length;Ye++)we(Me[Ye],ke);Me.length===2?ae(F,M,b):F.projectionMatrix.copy(M.projectionMatrix),et(q,F,ke)};function et(q,Z,me){me===null?q.matrix.copy(Z.matrixWorld):(q.matrix.copy(me.matrixWorld),q.matrix.invert(),q.matrix.multiply(Z.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(Z.projectionMatrix),q.projectionMatrixInverse.copy(Z.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=ds*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(h===null&&f===null))return c},this.setFoveation=function(q){c=q,h!==null&&(h.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(q){return p[q]};let at=null;function ut(q,Z){if(d=Z.getViewerPose(l||a),x=Z,d!==null){const me=d.views;f!==null&&(e.setRenderTargetFramebuffer(E,f.framebuffer),e.setRenderTarget(E));let ke=!1;me.length!==F.cameras.length&&(F.cameras.length=0,ke=!0);for(let We=0;We<me.length;We++){const xt=me[We];let R=null;if(f!==null)R=f.getViewport(xt);else{const Ke=u.getViewSubImage(h,xt);R=Ke.viewport,We===0&&(e.setRenderTargetTextures(E,Ke.colorTexture,Ke.depthStencilTexture),e.setRenderTarget(E))}let je=I[We];je===void 0&&(je=new qt,je.layers.enable(We),je.viewport=new it,I[We]=je),je.matrix.fromArray(xt.transform.matrix),je.matrix.decompose(je.position,je.quaternion,je.scale),je.projectionMatrix.fromArray(xt.projectionMatrix),je.projectionMatrixInverse.copy(je.projectionMatrix).invert(),je.viewport.set(R.x,R.y,R.width,R.height),We===0&&(F.matrix.copy(je.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),ke===!0&&F.cameras.push(je)}const Me=s.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){u=n.getBinding();const We=u.getDepthInformation(me[0]);We&&We.isValid&&We.texture&&m.init(We,s.renderState)}if(Me&&Me.includes("camera-access")&&g){e.state.unbindTexture(),u=n.getBinding();for(let We=0;We<me.length;We++){const xt=me[We].camera;if(xt){let R=p[xt];R||(R=new Qd,p[xt]=R);const je=u.getCameraImage(xt);R.sourceTexture=je}}}}for(let me=0;me<A.length;me++){const ke=T[me],Me=A[me];ke!==null&&Me!==void 0&&Me.update(ke,Z,l||a)}at&&at(q,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),x=null}const ht=new iu;ht.setAnimationLoop(ut),this.setAnimationLoop=function(q){at=q},this.dispose=function(){}}}const yi=new Pn,Fv=new ze;function Nv(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,qd(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,S,v,E){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),d(m,p)):p.isMeshStandardMaterial?(r(m,p),h(m,p),p.isMeshPhysicalMaterial&&f(m,p,E)):p.isMeshMatcapMaterial?(r(m,p),x(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),g(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,S,v):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Yt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Yt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const S=e.get(p),v=S.envMap,E=S.envMapRotation;v&&(m.envMap.value=v,yi.copy(E),yi.x*=-1,yi.y*=-1,yi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(yi.y*=-1,yi.z*=-1),m.envMapRotation.value.setFromMatrix4(Fv.makeRotationFromEuler(yi)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,S,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=v*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function d(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,S){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Yt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){const S=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Uv(i,e,t,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,v){const E=v.program;n.uniformBlockBinding(S,E)}function l(S,v){let E=s[S.id];E===void 0&&(x(S),E=d(S),s[S.id]=E,S.addEventListener("dispose",m));const A=v.program;n.updateUBOMapping(S,A);const T=e.render.frame;r[S.id]!==T&&(h(S),r[S.id]=T)}function d(S){const v=u();S.__bindingPointIndex=v;const E=i.createBuffer(),A=S.__size,T=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,A,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,E),E}function u(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return Ge("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(S){const v=s[S.id],E=S.uniforms,A=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let T=0,C=E.length;T<C;T++){const B=Array.isArray(E[T])?E[T]:[E[T]];for(let M=0,b=B.length;M<b;M++){const I=B[M];if(f(I,T,M,A)===!0){const F=I.__offset,H=Array.isArray(I.value)?I.value:[I.value];let j=0;for(let X=0;X<H.length;X++){const K=H[X],Q=g(K);typeof K=="number"||typeof K=="boolean"?(I.__data[0]=K,i.bufferSubData(i.UNIFORM_BUFFER,F+j,I.__data)):K.isMatrix3?(I.__data[0]=K.elements[0],I.__data[1]=K.elements[1],I.__data[2]=K.elements[2],I.__data[3]=0,I.__data[4]=K.elements[3],I.__data[5]=K.elements[4],I.__data[6]=K.elements[5],I.__data[7]=0,I.__data[8]=K.elements[6],I.__data[9]=K.elements[7],I.__data[10]=K.elements[8],I.__data[11]=0):(K.toArray(I.__data,j),j+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(S,v,E,A){const T=S.value,C=v+"_"+E;if(A[C]===void 0)return typeof T=="number"||typeof T=="boolean"?A[C]=T:A[C]=T.clone(),!0;{const B=A[C];if(typeof T=="number"||typeof T=="boolean"){if(B!==T)return A[C]=T,!0}else if(B.equals(T)===!1)return B.copy(T),!0}return!1}function x(S){const v=S.uniforms;let E=0;const A=16;for(let C=0,B=v.length;C<B;C++){const M=Array.isArray(v[C])?v[C]:[v[C]];for(let b=0,I=M.length;b<I;b++){const F=M[b],H=Array.isArray(F.value)?F.value:[F.value];for(let j=0,X=H.length;j<X;j++){const K=H[j],Q=g(K),G=E%A,ie=G%Q.boundary,ae=G+ie;E+=ie,ae!==0&&A-ae<Q.storage&&(E+=A-ae),F.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=E,E+=Q.storage}}}const T=E%A;return T>0&&(E+=A-T),S.__size=E,S.__cache={},this}function g(S){const v={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(v.boundary=4,v.storage=4):S.isVector2?(v.boundary=8,v.storage=8):S.isVector3||S.isColor?(v.boundary=16,v.storage=12):S.isVector4?(v.boundary=16,v.storage=16):S.isMatrix3?(v.boundary=48,v.storage=48):S.isMatrix4?(v.boundary=64,v.storage=64):S.isTexture?ye("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ye("WebGLRenderer: Unsupported uniform value type.",S),v}function m(S){const v=S.target;v.removeEventListener("dispose",m);const E=a.indexOf(v.__bindingPointIndex);a.splice(E,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(const S in s)i.deleteBuffer(s[S]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}const Bv=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]);let Hn=null;function Ov(){return Hn===null&&(Hn=new ia(Bv,32,32,uc,gs),Hn.minFilter=Nt,Hn.magFilter=Nt,Hn.wrapS=wn,Hn.wrapT=wn,Hn.generateMipmaps=!1,Hn.needsUpdate=!0),Hn}class kv{constructor(e={}){const{canvas:t=xp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const x=new Set([fc,hc,dc]),g=new Set([In,Li,Hs,Gs,cc,lc]),m=new Uint32Array(4),p=new Int32Array(4);let S=null,v=null;const E=[],A=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const T=this;let C=!1;this._outputColorSpace=Ct;let B=0,M=0,b=null,I=-1,F=null;const H=new it,j=new it;let X=null;const K=new Ue(0);let Q=0,G=t.width,ie=t.height,ae=1,we=null,et=null;const at=new it(0,0,G,ie),ut=new it(0,0,G,ie);let ht=!1;const q=new vc;let Z=!1,me=!1;const ke=new ze,Me=new U,Ye=new it,It={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let We=!1;function xt(){return b===null?ae:1}let R=n;function je(y,L){return t.getContext(y,L)}try{const y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ac}`),t.addEventListener("webglcontextlost",ee,!1),t.addEventListener("webglcontextrestored",Y,!1),t.addEventListener("webglcontextcreationerror",xe,!1),R===null){const L="webgl2";if(R=je(L,y),R===null)throw je(L)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(y){throw y("WebGLRenderer: "+y.message),y}let Ke,ft,_e,_t,Ee,Be,w,_,O,W,$,z,be,ce,Ae,ve,J,ne,Pe,Re,ue,Le,P,le;function se(){Ke=new Yg(R),Ke.init(),Le=new Rv(R,Ke),ft=new Og(R,Ke,e,Le),_e=new Av(R,Ke),ft.reversedDepthBuffer&&h&&_e.buffers.depth.setReversed(!0),_t=new $g(R),Ee=new pv,Be=new Cv(R,Ke,_e,Ee,ft,Le,_t),w=new Vg(T),_=new qg(T),O=new em(R),P=new Ug(R,O),W=new jg(R,O,_t,P),$=new Jg(R,W,O,_t),Pe=new Zg(R,ft,Be),ve=new kg(Ee),z=new fv(T,w,_,Ke,ft,P,ve),be=new Nv(T,Ee),ce=new xv,Ae=new Mv(Ke),ne=new Ng(T,w,_,_e,$,f,c),J=new Tv(T,$,ft),le=new Uv(R,_t,ft,_e),Re=new Bg(R,Ke,_t),ue=new Kg(R,Ke,_t),_t.programs=z.programs,T.capabilities=ft,T.extensions=Ke,T.properties=Ee,T.renderLists=ce,T.shadowMap=J,T.state=_e,T.info=_t}se();const re=new Lv(T,R);this.xr=re,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){const y=Ke.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){const y=Ke.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return ae},this.setPixelRatio=function(y){y!==void 0&&(ae=y,this.setSize(G,ie,!1))},this.getSize=function(y){return y.set(G,ie)},this.setSize=function(y,L,k=!0){if(re.isPresenting){ye("WebGLRenderer: Can't change size while VR device is presenting.");return}G=y,ie=L,t.width=Math.floor(y*ae),t.height=Math.floor(L*ae),k===!0&&(t.style.width=y+"px",t.style.height=L+"px"),this.setViewport(0,0,y,L)},this.getDrawingBufferSize=function(y){return y.set(G*ae,ie*ae).floor()},this.setDrawingBufferSize=function(y,L,k){G=y,ie=L,ae=k,t.width=Math.floor(y*k),t.height=Math.floor(L*k),this.setViewport(0,0,y,L)},this.getCurrentViewport=function(y){return y.copy(H)},this.getViewport=function(y){return y.copy(at)},this.setViewport=function(y,L,k,V){y.isVector4?at.set(y.x,y.y,y.z,y.w):at.set(y,L,k,V),_e.viewport(H.copy(at).multiplyScalar(ae).round())},this.getScissor=function(y){return y.copy(ut)},this.setScissor=function(y,L,k,V){y.isVector4?ut.set(y.x,y.y,y.z,y.w):ut.set(y,L,k,V),_e.scissor(j.copy(ut).multiplyScalar(ae).round())},this.getScissorTest=function(){return ht},this.setScissorTest=function(y){_e.setScissorTest(ht=y)},this.setOpaqueSort=function(y){we=y},this.setTransparentSort=function(y){et=y},this.getClearColor=function(y){return y.copy(ne.getClearColor())},this.setClearColor=function(){ne.setClearColor(...arguments)},this.getClearAlpha=function(){return ne.getClearAlpha()},this.setClearAlpha=function(){ne.setClearAlpha(...arguments)},this.clear=function(y=!0,L=!0,k=!0){let V=0;if(y){let N=!1;if(b!==null){const te=b.texture.format;N=x.has(te)}if(N){const te=b.texture.type,de=g.has(te),ge=ne.getClearColor(),fe=ne.getClearAlpha(),Ie=ge.r,De=ge.g,Se=ge.b;de?(m[0]=Ie,m[1]=De,m[2]=Se,m[3]=fe,R.clearBufferuiv(R.COLOR,0,m)):(p[0]=Ie,p[1]=De,p[2]=Se,p[3]=fe,R.clearBufferiv(R.COLOR,0,p))}else V|=R.COLOR_BUFFER_BIT}L&&(V|=R.DEPTH_BUFFER_BIT),k&&(V|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ee,!1),t.removeEventListener("webglcontextrestored",Y,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),ne.dispose(),ce.dispose(),Ae.dispose(),Ee.dispose(),w.dispose(),_.dispose(),$.dispose(),P.dispose(),le.dispose(),z.dispose(),re.dispose(),re.removeEventListener("sessionstart",Rc),re.removeEventListener("sessionend",Ic),pi.stop()};function ee(y){y.preventDefault(),jr("WebGLRenderer: Context Lost."),C=!0}function Y(){jr("WebGLRenderer: Context Restored."),C=!1;const y=_t.autoReset,L=J.enabled,k=J.autoUpdate,V=J.needsUpdate,N=J.type;se(),_t.autoReset=y,J.enabled=L,J.autoUpdate=k,J.needsUpdate=V,J.type=N}function xe(y){Ge("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Ne(y){const L=y.target;L.removeEventListener("dispose",Ne),pt(L)}function pt(y){ot(y),Ee.remove(y)}function ot(y){const L=Ee.get(y).programs;L!==void 0&&(L.forEach(function(k){z.releaseProgram(k)}),y.isShaderMaterial&&z.releaseShaderCache(y))}this.renderBufferDirect=function(y,L,k,V,N,te){L===null&&(L=It);const de=N.isMesh&&N.matrixWorld.determinant()<0,ge=mu(y,L,k,V,N);_e.setMaterial(V,de);let fe=k.index,Ie=1;if(V.wireframe===!0){if(fe=W.getWireframeAttribute(k),fe===void 0)return;Ie=2}const De=k.drawRange,Se=k.attributes.position;let $e=De.start*Ie,ct=(De.start+De.count)*Ie;te!==null&&($e=Math.max($e,te.start*Ie),ct=Math.min(ct,(te.start+te.count)*Ie)),fe!==null?($e=Math.max($e,0),ct=Math.min(ct,fe.count)):Se!=null&&($e=Math.max($e,0),ct=Math.min(ct,Se.count));const yt=ct-$e;if(yt<0||yt===1/0)return;P.setup(N,V,ge,k,fe);let Mt,dt=Re;if(fe!==null&&(Mt=O.get(fe),dt=ue,dt.setIndex(Mt)),N.isMesh)V.wireframe===!0?(_e.setLineWidth(V.wireframeLinewidth*xt()),dt.setMode(R.LINES)):dt.setMode(R.TRIANGLES);else if(N.isLine){let Ce=V.linewidth;Ce===void 0&&(Ce=1),_e.setLineWidth(Ce*xt()),N.isLineSegments?dt.setMode(R.LINES):N.isLineLoop?dt.setMode(R.LINE_LOOP):dt.setMode(R.LINE_STRIP)}else N.isPoints?dt.setMode(R.POINTS):N.isSprite&&dt.setMode(R.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)Ks("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),dt.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Ke.get("WEBGL_multi_draw"))dt.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const Ce=N._multiDrawStarts,vt=N._multiDrawCounts,nt=N._multiDrawCount,jt=fe?O.get(fe).bytesPerElement:1,Fi=Ee.get(V).currentProgram.getUniforms();for(let Kt=0;Kt<nt;Kt++)Fi.setValue(R,"_gl_DrawID",Kt),dt.render(Ce[Kt]/jt,vt[Kt])}else if(N.isInstancedMesh)dt.renderInstances($e,yt,N.count);else if(k.isInstancedBufferGeometry){const Ce=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,vt=Math.min(k.instanceCount,Ce);dt.renderInstances($e,yt,vt)}else dt.render($e,yt)};function bn(y,L,k){y.transparent===!0&&y.side===Sn&&y.forceSinglePass===!1?(y.side=Yt,y.needsUpdate=!0,ir(y,L,k),y.side=Zn,y.needsUpdate=!0,ir(y,L,k),y.side=Sn):ir(y,L,k)}this.compile=function(y,L,k=null){k===null&&(k=y),v=Ae.get(k),v.init(L),A.push(v),k.traverseVisible(function(N){N.isLight&&N.layers.test(L.layers)&&(v.pushLight(N),N.castShadow&&v.pushShadow(N))}),y!==k&&y.traverseVisible(function(N){N.isLight&&N.layers.test(L.layers)&&(v.pushLight(N),N.castShadow&&v.pushShadow(N))}),v.setupLights();const V=new Set;return y.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const te=N.material;if(te)if(Array.isArray(te))for(let de=0;de<te.length;de++){const ge=te[de];bn(ge,k,N),V.add(ge)}else bn(te,k,N),V.add(te)}),v=A.pop(),V},this.compileAsync=function(y,L,k=null){const V=this.compile(y,L,k);return new Promise(N=>{function te(){if(V.forEach(function(de){Ee.get(de).currentProgram.isReady()&&V.delete(de)}),V.size===0){N(y);return}setTimeout(te,10)}Ke.get("KHR_parallel_shader_compile")!==null?te():setTimeout(te,10)})};let cn=null;function pu(y){cn&&cn(y)}function Rc(){pi.stop()}function Ic(){pi.start()}const pi=new iu;pi.setAnimationLoop(pu),typeof self<"u"&&pi.setContext(self),this.setAnimationLoop=function(y){cn=y,re.setAnimationLoop(y),y===null?pi.stop():pi.start()},re.addEventListener("sessionstart",Rc),re.addEventListener("sessionend",Ic),this.render=function(y,L){if(L!==void 0&&L.isCamera!==!0){Ge("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(re.cameraAutoUpdate===!0&&re.updateCamera(L),L=re.getCamera()),y.isScene===!0&&y.onBeforeRender(T,y,L,b),v=Ae.get(y,A.length),v.init(L),A.push(v),ke.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),q.setFromProjectionMatrix(ke,An,L.reversedDepth),me=this.localClippingEnabled,Z=ve.init(this.clippingPlanes,me),S=ce.get(y,E.length),S.init(),E.push(S),re.enabled===!0&&re.isPresenting===!0){const te=T.xr.getDepthSensingMesh();te!==null&&da(te,L,-1/0,T.sortObjects)}da(y,L,0,T.sortObjects),S.finish(),T.sortObjects===!0&&S.sort(we,et),We=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,We&&ne.addToRenderList(S,y),this.info.render.frame++,Z===!0&&ve.beginShadows();const k=v.state.shadowsArray;J.render(k,y,L),Z===!0&&ve.endShadows(),this.info.autoReset===!0&&this.info.reset();const V=S.opaque,N=S.transmissive;if(v.setupLights(),L.isArrayCamera){const te=L.cameras;if(N.length>0)for(let de=0,ge=te.length;de<ge;de++){const fe=te[de];Dc(V,N,y,fe)}We&&ne.render(y);for(let de=0,ge=te.length;de<ge;de++){const fe=te[de];Pc(S,y,fe,fe.viewport)}}else N.length>0&&Dc(V,N,y,L),We&&ne.render(y),Pc(S,y,L);b!==null&&M===0&&(Be.updateMultisampleRenderTarget(b),Be.updateRenderTargetMipmap(b)),y.isScene===!0&&y.onAfterRender(T,y,L),P.resetDefaultState(),I=-1,F=null,A.pop(),A.length>0?(v=A[A.length-1],Z===!0&&ve.setGlobalState(T.clippingPlanes,v.state.camera)):v=null,E.pop(),E.length>0?S=E[E.length-1]:S=null};function da(y,L,k,V){if(y.visible===!1)return;if(y.layers.test(L.layers)){if(y.isGroup)k=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(L);else if(y.isLight)v.pushLight(y),y.castShadow&&v.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||q.intersectsSprite(y)){V&&Ye.setFromMatrixPosition(y.matrixWorld).applyMatrix4(ke);const de=$.update(y),ge=y.material;ge.visible&&S.push(y,de,ge,k,Ye.z,null)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||q.intersectsObject(y))){const de=$.update(y),ge=y.material;if(V&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Ye.copy(y.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),Ye.copy(de.boundingSphere.center)),Ye.applyMatrix4(y.matrixWorld).applyMatrix4(ke)),Array.isArray(ge)){const fe=de.groups;for(let Ie=0,De=fe.length;Ie<De;Ie++){const Se=fe[Ie],$e=ge[Se.materialIndex];$e&&$e.visible&&S.push(y,de,$e,k,Ye.z,Se)}}else ge.visible&&S.push(y,de,ge,k,Ye.z,null)}}const te=y.children;for(let de=0,ge=te.length;de<ge;de++)da(te[de],L,k,V)}function Pc(y,L,k,V){const{opaque:N,transmissive:te,transparent:de}=y;v.setupLightsView(k),Z===!0&&ve.setGlobalState(T.clippingPlanes,k),V&&_e.viewport(H.copy(V)),N.length>0&&nr(N,L,k),te.length>0&&nr(te,L,k),de.length>0&&nr(de,L,k),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function Dc(y,L,k,V){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[V.id]===void 0&&(v.state.transmissionRenderTarget[V.id]=new hi(1,1,{generateMipmaps:!0,type:Ke.has("EXT_color_buffer_half_float")||Ke.has("EXT_color_buffer_float")?gs:In,minFilter:qn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:tt.workingColorSpace}));const te=v.state.transmissionRenderTarget[V.id],de=V.viewport||H;te.setSize(de.z*T.transmissionResolutionScale,de.w*T.transmissionResolutionScale);const ge=T.getRenderTarget(),fe=T.getActiveCubeFace(),Ie=T.getActiveMipmapLevel();T.setRenderTarget(te),T.getClearColor(K),Q=T.getClearAlpha(),Q<1&&T.setClearColor(16777215,.5),T.clear(),We&&ne.render(k);const De=T.toneMapping;T.toneMapping=di;const Se=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),v.setupLightsView(V),Z===!0&&ve.setGlobalState(T.clippingPlanes,V),nr(y,k,V),Be.updateMultisampleRenderTarget(te),Be.updateRenderTargetMipmap(te),Ke.has("WEBGL_multisampled_render_to_texture")===!1){let $e=!1;for(let ct=0,yt=L.length;ct<yt;ct++){const Mt=L[ct],{object:dt,geometry:Ce,material:vt,group:nt}=Mt;if(vt.side===Sn&&dt.layers.test(V.layers)){const jt=vt.side;vt.side=Yt,vt.needsUpdate=!0,Lc(dt,k,V,Ce,vt,nt),vt.side=jt,vt.needsUpdate=!0,$e=!0}}$e===!0&&(Be.updateMultisampleRenderTarget(te),Be.updateRenderTargetMipmap(te))}T.setRenderTarget(ge,fe,Ie),T.setClearColor(K,Q),Se!==void 0&&(V.viewport=Se),T.toneMapping=De}function nr(y,L,k){const V=L.isScene===!0?L.overrideMaterial:null;for(let N=0,te=y.length;N<te;N++){const de=y[N],{object:ge,geometry:fe,group:Ie}=de;let De=de.material;De.allowOverride===!0&&V!==null&&(De=V),ge.layers.test(k.layers)&&Lc(ge,L,k,fe,De,Ie)}}function Lc(y,L,k,V,N,te){y.onBeforeRender(T,L,k,V,N,te),y.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),N.onBeforeRender(T,L,k,V,y,te),N.transparent===!0&&N.side===Sn&&N.forceSinglePass===!1?(N.side=Yt,N.needsUpdate=!0,T.renderBufferDirect(k,L,V,N,y,te),N.side=Zn,N.needsUpdate=!0,T.renderBufferDirect(k,L,V,N,y,te),N.side=Sn):T.renderBufferDirect(k,L,V,N,y,te),y.onAfterRender(T,L,k,V,N,te)}function ir(y,L,k){L.isScene!==!0&&(L=It);const V=Ee.get(y),N=v.state.lights,te=v.state.shadowsArray,de=N.state.version,ge=z.getParameters(y,N.state,te,L,k),fe=z.getProgramCacheKey(ge);let Ie=V.programs;V.environment=y.isMeshStandardMaterial?L.environment:null,V.fog=L.fog,V.envMap=(y.isMeshStandardMaterial?_:w).get(y.envMap||V.environment),V.envMapRotation=V.environment!==null&&y.envMap===null?L.environmentRotation:y.envMapRotation,Ie===void 0&&(y.addEventListener("dispose",Ne),Ie=new Map,V.programs=Ie);let De=Ie.get(fe);if(De!==void 0){if(V.currentProgram===De&&V.lightsStateVersion===de)return Nc(y,ge),De}else ge.uniforms=z.getUniforms(y),y.onBeforeCompile(ge,T),De=z.acquireProgram(ge,fe),Ie.set(fe,De),V.uniforms=ge.uniforms;const Se=V.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Se.clippingPlanes=ve.uniform),Nc(y,ge),V.needsLights=gu(y),V.lightsStateVersion=de,V.needsLights&&(Se.ambientLightColor.value=N.state.ambient,Se.lightProbe.value=N.state.probe,Se.directionalLights.value=N.state.directional,Se.directionalLightShadows.value=N.state.directionalShadow,Se.spotLights.value=N.state.spot,Se.spotLightShadows.value=N.state.spotShadow,Se.rectAreaLights.value=N.state.rectArea,Se.ltc_1.value=N.state.rectAreaLTC1,Se.ltc_2.value=N.state.rectAreaLTC2,Se.pointLights.value=N.state.point,Se.pointLightShadows.value=N.state.pointShadow,Se.hemisphereLights.value=N.state.hemi,Se.directionalShadowMap.value=N.state.directionalShadowMap,Se.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Se.spotShadowMap.value=N.state.spotShadowMap,Se.spotLightMatrix.value=N.state.spotLightMatrix,Se.spotLightMap.value=N.state.spotLightMap,Se.pointShadowMap.value=N.state.pointShadowMap,Se.pointShadowMatrix.value=N.state.pointShadowMatrix),V.currentProgram=De,V.uniformsList=null,De}function Fc(y){if(y.uniformsList===null){const L=y.currentProgram.getUniforms();y.uniformsList=zr.seqWithValue(L.seq,y.uniforms)}return y.uniformsList}function Nc(y,L){const k=Ee.get(y);k.outputColorSpace=L.outputColorSpace,k.batching=L.batching,k.batchingColor=L.batchingColor,k.instancing=L.instancing,k.instancingColor=L.instancingColor,k.instancingMorph=L.instancingMorph,k.skinning=L.skinning,k.morphTargets=L.morphTargets,k.morphNormals=L.morphNormals,k.morphColors=L.morphColors,k.morphTargetsCount=L.morphTargetsCount,k.numClippingPlanes=L.numClippingPlanes,k.numIntersection=L.numClipIntersection,k.vertexAlphas=L.vertexAlphas,k.vertexTangents=L.vertexTangents,k.toneMapping=L.toneMapping}function mu(y,L,k,V,N){L.isScene!==!0&&(L=It),Be.resetTextureUnits();const te=L.fog,de=V.isMeshStandardMaterial?L.environment:null,ge=b===null?T.outputColorSpace:b.isXRRenderTarget===!0?b.texture.colorSpace:Gt,fe=(V.isMeshStandardMaterial?_:w).get(V.envMap||de),Ie=V.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,De=!!k.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Se=!!k.morphAttributes.position,$e=!!k.morphAttributes.normal,ct=!!k.morphAttributes.color;let yt=di;V.toneMapped&&(b===null||b.isXRRenderTarget===!0)&&(yt=T.toneMapping);const Mt=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,dt=Mt!==void 0?Mt.length:0,Ce=Ee.get(V),vt=v.state.lights;if(Z===!0&&(me===!0||y!==F)){const Ut=y===F&&V.id===I;ve.setState(V,y,Ut)}let nt=!1;V.version===Ce.__version?(Ce.needsLights&&Ce.lightsStateVersion!==vt.state.version||Ce.outputColorSpace!==ge||N.isBatchedMesh&&Ce.batching===!1||!N.isBatchedMesh&&Ce.batching===!0||N.isBatchedMesh&&Ce.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Ce.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Ce.instancing===!1||!N.isInstancedMesh&&Ce.instancing===!0||N.isSkinnedMesh&&Ce.skinning===!1||!N.isSkinnedMesh&&Ce.skinning===!0||N.isInstancedMesh&&Ce.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Ce.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Ce.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Ce.instancingMorph===!1&&N.morphTexture!==null||Ce.envMap!==fe||V.fog===!0&&Ce.fog!==te||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==ve.numPlanes||Ce.numIntersection!==ve.numIntersection)||Ce.vertexAlphas!==Ie||Ce.vertexTangents!==De||Ce.morphTargets!==Se||Ce.morphNormals!==$e||Ce.morphColors!==ct||Ce.toneMapping!==yt||Ce.morphTargetsCount!==dt)&&(nt=!0):(nt=!0,Ce.__version=V.version);let jt=Ce.currentProgram;nt===!0&&(jt=ir(V,L,N));let Fi=!1,Kt=!1,Ss=!1;const bt=jt.getUniforms(),Wt=Ce.uniforms;if(_e.useProgram(jt.program)&&(Fi=!0,Kt=!0,Ss=!0),V.id!==I&&(I=V.id,Kt=!0),Fi||F!==y){_e.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),bt.setValue(R,"projectionMatrix",y.projectionMatrix),bt.setValue(R,"viewMatrix",y.matrixWorldInverse);const Xt=bt.map.cameraPosition;Xt!==void 0&&Xt.setValue(R,Me.setFromMatrixPosition(y.matrixWorld)),ft.logarithmicDepthBuffer&&bt.setValue(R,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&bt.setValue(R,"isOrthographic",y.isOrthographicCamera===!0),F!==y&&(F=y,Kt=!0,Ss=!0)}if(N.isSkinnedMesh){bt.setOptional(R,N,"bindMatrix"),bt.setOptional(R,N,"bindMatrixInverse");const Ut=N.skeleton;Ut&&(Ut.boneTexture===null&&Ut.computeBoneTexture(),bt.setValue(R,"boneTexture",Ut.boneTexture,Be))}N.isBatchedMesh&&(bt.setOptional(R,N,"batchingTexture"),bt.setValue(R,"batchingTexture",N._matricesTexture,Be),bt.setOptional(R,N,"batchingIdTexture"),bt.setValue(R,"batchingIdTexture",N._indirectTexture,Be),bt.setOptional(R,N,"batchingColorTexture"),N._colorsTexture!==null&&bt.setValue(R,"batchingColorTexture",N._colorsTexture,Be));const Jt=k.morphAttributes;if((Jt.position!==void 0||Jt.normal!==void 0||Jt.color!==void 0)&&Pe.update(N,k,jt),(Kt||Ce.receiveShadow!==N.receiveShadow)&&(Ce.receiveShadow=N.receiveShadow,bt.setValue(R,"receiveShadow",N.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(Wt.envMap.value=fe,Wt.flipEnvMap.value=fe.isCubeTexture&&fe.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&L.environment!==null&&(Wt.envMapIntensity.value=L.environmentIntensity),Wt.dfgLUT!==void 0&&(Wt.dfgLUT.value=Ov()),Kt&&(bt.setValue(R,"toneMappingExposure",T.toneMappingExposure),Ce.needsLights&&xu(Wt,Ss),te&&V.fog===!0&&be.refreshFogUniforms(Wt,te),be.refreshMaterialUniforms(Wt,V,ae,ie,v.state.transmissionRenderTarget[y.id]),zr.upload(R,Fc(Ce),Wt,Be)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(zr.upload(R,Fc(Ce),Wt,Be),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&bt.setValue(R,"center",N.center),bt.setValue(R,"modelViewMatrix",N.modelViewMatrix),bt.setValue(R,"normalMatrix",N.normalMatrix),bt.setValue(R,"modelMatrix",N.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){const Ut=V.uniformsGroups;for(let Xt=0,ua=Ut.length;Xt<ua;Xt++){const mi=Ut[Xt];le.update(mi,jt),le.bind(mi,jt)}}return jt}function xu(y,L){y.ambientLightColor.needsUpdate=L,y.lightProbe.needsUpdate=L,y.directionalLights.needsUpdate=L,y.directionalLightShadows.needsUpdate=L,y.pointLights.needsUpdate=L,y.pointLightShadows.needsUpdate=L,y.spotLights.needsUpdate=L,y.spotLightShadows.needsUpdate=L,y.rectAreaLights.needsUpdate=L,y.hemisphereLights.needsUpdate=L}function gu(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return b},this.setRenderTargetTextures=function(y,L,k){const V=Ee.get(y);V.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Ee.get(y.texture).__webglTexture=L,Ee.get(y.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:k,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,L){const k=Ee.get(y);k.__webglFramebuffer=L,k.__useDefaultFramebuffer=L===void 0};const _u=R.createFramebuffer();this.setRenderTarget=function(y,L=0,k=0){b=y,B=L,M=k;let V=!0,N=null,te=!1,de=!1;if(y){const fe=Ee.get(y);if(fe.__useDefaultFramebuffer!==void 0)_e.bindFramebuffer(R.FRAMEBUFFER,null),V=!1;else if(fe.__webglFramebuffer===void 0)Be.setupRenderTarget(y);else if(fe.__hasExternalTextures)Be.rebindTextures(y,Ee.get(y.texture).__webglTexture,Ee.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){const Se=y.depthTexture;if(fe.__boundDepthTexture!==Se){if(Se!==null&&Ee.has(Se)&&(y.width!==Se.image.width||y.height!==Se.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Be.setupDepthRenderbuffer(y)}}const Ie=y.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(de=!0);const De=Ee.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(De[L])?N=De[L][k]:N=De[L],te=!0):y.samples>0&&Be.useMultisampledRTT(y)===!1?N=Ee.get(y).__webglMultisampledFramebuffer:Array.isArray(De)?N=De[k]:N=De,H.copy(y.viewport),j.copy(y.scissor),X=y.scissorTest}else H.copy(at).multiplyScalar(ae).floor(),j.copy(ut).multiplyScalar(ae).floor(),X=ht;if(k!==0&&(N=_u),_e.bindFramebuffer(R.FRAMEBUFFER,N)&&V&&_e.drawBuffers(y,N),_e.viewport(H),_e.scissor(j),_e.setScissorTest(X),te){const fe=Ee.get(y.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+L,fe.__webglTexture,k)}else if(de){const fe=L;for(let Ie=0;Ie<y.textures.length;Ie++){const De=Ee.get(y.textures[Ie]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+Ie,De.__webglTexture,k,fe)}}else if(y!==null&&k!==0){const fe=Ee.get(y.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,fe.__webglTexture,k)}I=-1},this.readRenderTargetPixels=function(y,L,k,V,N,te,de,ge=0){if(!(y&&y.isWebGLRenderTarget)){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let fe=Ee.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&de!==void 0&&(fe=fe[de]),fe){_e.bindFramebuffer(R.FRAMEBUFFER,fe);try{const Ie=y.textures[ge],De=Ie.format,Se=Ie.type;if(!ft.textureFormatReadable(De)){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ft.textureTypeReadable(Se)){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=y.width-V&&k>=0&&k<=y.height-N&&(y.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+ge),R.readPixels(L,k,V,N,Le.convert(De),Le.convert(Se),te))}finally{const Ie=b!==null?Ee.get(b).__webglFramebuffer:null;_e.bindFramebuffer(R.FRAMEBUFFER,Ie)}}},this.readRenderTargetPixelsAsync=async function(y,L,k,V,N,te,de,ge=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let fe=Ee.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&de!==void 0&&(fe=fe[de]),fe)if(L>=0&&L<=y.width-V&&k>=0&&k<=y.height-N){_e.bindFramebuffer(R.FRAMEBUFFER,fe);const Ie=y.textures[ge],De=Ie.format,Se=Ie.type;if(!ft.textureFormatReadable(De))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ft.textureTypeReadable(Se))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const $e=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,$e),R.bufferData(R.PIXEL_PACK_BUFFER,te.byteLength,R.STREAM_READ),y.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+ge),R.readPixels(L,k,V,N,Le.convert(De),Le.convert(Se),0);const ct=b!==null?Ee.get(b).__webglFramebuffer:null;_e.bindFramebuffer(R.FRAMEBUFFER,ct);const yt=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await gp(R,yt,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,$e),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,te),R.deleteBuffer($e),R.deleteSync(yt),te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,L=null,k=0){const V=Math.pow(2,-k),N=Math.floor(y.image.width*V),te=Math.floor(y.image.height*V),de=L!==null?L.x:0,ge=L!==null?L.y:0;Be.setTexture2D(y,0),R.copyTexSubImage2D(R.TEXTURE_2D,k,0,0,de,ge,N,te),_e.unbindTexture()};const vu=R.createFramebuffer(),bu=R.createFramebuffer();this.copyTextureToTexture=function(y,L,k=null,V=null,N=0,te=null){te===null&&(N!==0?(Ks("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),te=N,N=0):te=0);let de,ge,fe,Ie,De,Se,$e,ct,yt;const Mt=y.isCompressedTexture?y.mipmaps[te]:y.image;if(k!==null)de=k.max.x-k.min.x,ge=k.max.y-k.min.y,fe=k.isBox3?k.max.z-k.min.z:1,Ie=k.min.x,De=k.min.y,Se=k.isBox3?k.min.z:0;else{const Jt=Math.pow(2,-N);de=Math.floor(Mt.width*Jt),ge=Math.floor(Mt.height*Jt),y.isDataArrayTexture?fe=Mt.depth:y.isData3DTexture?fe=Math.floor(Mt.depth*Jt):fe=1,Ie=0,De=0,Se=0}V!==null?($e=V.x,ct=V.y,yt=V.z):($e=0,ct=0,yt=0);const dt=Le.convert(L.format),Ce=Le.convert(L.type);let vt;L.isData3DTexture?(Be.setTexture3D(L,0),vt=R.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(Be.setTexture2DArray(L,0),vt=R.TEXTURE_2D_ARRAY):(Be.setTexture2D(L,0),vt=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,L.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,L.unpackAlignment);const nt=R.getParameter(R.UNPACK_ROW_LENGTH),jt=R.getParameter(R.UNPACK_IMAGE_HEIGHT),Fi=R.getParameter(R.UNPACK_SKIP_PIXELS),Kt=R.getParameter(R.UNPACK_SKIP_ROWS),Ss=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,Mt.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Mt.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Ie),R.pixelStorei(R.UNPACK_SKIP_ROWS,De),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Se);const bt=y.isDataArrayTexture||y.isData3DTexture,Wt=L.isDataArrayTexture||L.isData3DTexture;if(y.isDepthTexture){const Jt=Ee.get(y),Ut=Ee.get(L),Xt=Ee.get(Jt.__renderTarget),ua=Ee.get(Ut.__renderTarget);_e.bindFramebuffer(R.READ_FRAMEBUFFER,Xt.__webglFramebuffer),_e.bindFramebuffer(R.DRAW_FRAMEBUFFER,ua.__webglFramebuffer);for(let mi=0;mi<fe;mi++)bt&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Ee.get(y).__webglTexture,N,Se+mi),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Ee.get(L).__webglTexture,te,yt+mi)),R.blitFramebuffer(Ie,De,de,ge,$e,ct,de,ge,R.DEPTH_BUFFER_BIT,R.NEAREST);_e.bindFramebuffer(R.READ_FRAMEBUFFER,null),_e.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(N!==0||y.isRenderTargetTexture||Ee.has(y)){const Jt=Ee.get(y),Ut=Ee.get(L);_e.bindFramebuffer(R.READ_FRAMEBUFFER,vu),_e.bindFramebuffer(R.DRAW_FRAMEBUFFER,bu);for(let Xt=0;Xt<fe;Xt++)bt?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Jt.__webglTexture,N,Se+Xt):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Jt.__webglTexture,N),Wt?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Ut.__webglTexture,te,yt+Xt):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Ut.__webglTexture,te),N!==0?R.blitFramebuffer(Ie,De,de,ge,$e,ct,de,ge,R.COLOR_BUFFER_BIT,R.NEAREST):Wt?R.copyTexSubImage3D(vt,te,$e,ct,yt+Xt,Ie,De,de,ge):R.copyTexSubImage2D(vt,te,$e,ct,Ie,De,de,ge);_e.bindFramebuffer(R.READ_FRAMEBUFFER,null),_e.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else Wt?y.isDataTexture||y.isData3DTexture?R.texSubImage3D(vt,te,$e,ct,yt,de,ge,fe,dt,Ce,Mt.data):L.isCompressedArrayTexture?R.compressedTexSubImage3D(vt,te,$e,ct,yt,de,ge,fe,dt,Mt.data):R.texSubImage3D(vt,te,$e,ct,yt,de,ge,fe,dt,Ce,Mt):y.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,te,$e,ct,de,ge,dt,Ce,Mt.data):y.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,te,$e,ct,Mt.width,Mt.height,dt,Mt.data):R.texSubImage2D(R.TEXTURE_2D,te,$e,ct,de,ge,dt,Ce,Mt);R.pixelStorei(R.UNPACK_ROW_LENGTH,nt),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,jt),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Fi),R.pixelStorei(R.UNPACK_SKIP_ROWS,Kt),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Ss),te===0&&L.generateMipmaps&&R.generateMipmap(vt),_e.unbindTexture()},this.initRenderTarget=function(y){Ee.get(y).__webglFramebuffer===void 0&&Be.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Be.setTextureCube(y,0):y.isData3DTexture?Be.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Be.setTexture2DArray(y,0):Be.setTexture2D(y,0),_e.unbindTexture()},this.resetState=function(){B=0,M=0,b=null,_e.reset(),P.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return An}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}}function sd(i,e){if(e===rp)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Go||e===Od){let t=i.getIndex();if(t===null){const a=[],o=i.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)a.push(c);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,s=[];if(e===Go)for(let a=1;a<=n;a++)s.push(t.getX(0)),s.push(t.getX(a)),s.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(s.push(t.getX(a)),s.push(t.getX(a+1)),s.push(t.getX(a+2))):(s.push(t.getX(a+2)),s.push(t.getX(a+1)),s.push(t.getX(a)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}class Vv extends ys{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Xv(t)}),this.register(function(t){return new qv(t)}),this.register(function(t){return new tb(t)}),this.register(function(t){return new nb(t)}),this.register(function(t){return new ib(t)}),this.register(function(t){return new jv(t)}),this.register(function(t){return new Kv(t)}),this.register(function(t){return new $v(t)}),this.register(function(t){return new Zv(t)}),this.register(function(t){return new Wv(t)}),this.register(function(t){return new Jv(t)}),this.register(function(t){return new Yv(t)}),this.register(function(t){return new eb(t)}),this.register(function(t){return new Qv(t)}),this.register(function(t){return new Hv(t)}),this.register(function(t){return new sb(t)}),this.register(function(t){return new rb(t)})}load(e,t,n,s){const r=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const l=ks.extractUrlBase(e);a=ks.resolveURL(l,this.path)}else a=ks.extractUrlBase(e);this.manager.itemStart(e);const o=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new nu(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(d){t(d),r.manager.itemEnd(e)},o)}catch(d){o(d)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r;const a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===cu){try{a[qe.KHR_BINARY_GLTF]=new ab(e)}catch(u){s&&s(u);return}r=JSON.parse(a[qe.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new vb(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let d=0;d<this.pluginCallbacks.length;d++){const u=this.pluginCallbacks[d](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let d=0;d<r.extensionsUsed.length;++d){const u=r.extensionsUsed[d],h=r.extensionsRequired||[];switch(u){case qe.KHR_MATERIALS_UNLIT:a[u]=new Gv;break;case qe.KHR_DRACO_MESH_COMPRESSION:a[u]=new ob(r,this.dracoLoader);break;case qe.KHR_TEXTURE_TRANSFORM:a[u]=new cb;break;case qe.KHR_MESH_QUANTIZATION:a[u]=new lb;break;default:h.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,s)}parseAsync(e,t){const n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}}function zv(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}const qe={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Hv{constructor(e){this.parser=e,this.name=qe.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let s=t.cache.get(n);if(s)return s;const r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let l;const d=new Ue(16777215);c.color!==void 0&&d.setRGB(c.color[0],c.color[1],c.color[2],Gt);const u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Yo(d),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new k0(d),l.distance=u;break;case"spot":l=new B0(d),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),yn(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}}class Gv{constructor(){this.name=qe.KHR_MATERIALS_UNLIT}getMaterialType(){return Ai}extendParams(e,t,n){const s=[];e.color=new Ue(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Gt),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Ct))}return Promise.all(s)}}class Wv{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class Xv{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Nn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){const o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Qe(o,o)}return Promise.all(r)}}class qv{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Nn}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class Yv{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Nn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}}class jv{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Nn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new Ue(0,0,0),t.sheenRoughness=0,t.sheen=1;const a=s.extensions[this.name];if(a.sheenColorFactor!==void 0){const o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],Gt)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,Ct)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}}class Kv{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Nn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}}class $v{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Nn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;const o=a.attenuationColor||[1,1,1];return t.attenuationColor=new Ue().setRGB(o[0],o[1],o[2],Gt),Promise.all(r)}}class Zv{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Nn}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class Jv{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Nn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));const o=a.specularColorFactor||[1,1,1];return t.specularColor=new Ue().setRGB(o[0],o[1],o[2],Gt),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,Ct)),Promise.all(r)}}class Qv{constructor(e){this.parser=e,this.name=qe.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Nn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}}class eb{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Nn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}}class tb{constructor(e){this.parser=e,this.name=qe.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}}class nb{constructor(e){this.parser=e,this.name=qe.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let c=n.textureLoader;if(o.uri){const l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}}class ib{constructor(e){this.parser=e,this.name=qe.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let c=n.textureLoader;if(o.uri){const l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}}class sb{constructor(e){this.name=qe.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){const c=s.byteOffset||0,l=s.byteLength||0,d=s.count,u=s.byteStride,h=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(d,u,h,s.mode,s.filter).then(function(f){return f.buffer}):a.ready.then(function(){const f=new ArrayBuffer(d*u);return a.decodeGltfBuffer(new Uint8Array(f),d,u,h,s.mode,s.filter),f})})}else return null}}class rb{constructor(e){this.name=qe.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const s=t.meshes[n.mesh];for(const l of s.primitives)if(l.mode!==en.TRIANGLES&&l.mode!==en.TRIANGLE_STRIP&&l.mode!==en.TRIANGLE_FAN&&l.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],c={};for(const l in a)o.push(this.parser.getDependency("accessor",a[l]).then(d=>(c[l]=d,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{const d=l.pop(),u=d.isGroup?d.children:[d],h=l[0].count,f=[];for(const x of u){const g=new ze,m=new U,p=new fi,S=new U(1,1,1),v=new u0(x.geometry,x.material,h);for(let E=0;E<h;E++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,E),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,E),c.SCALE&&S.fromBufferAttribute(c.SCALE,E),v.setMatrixAt(E,g.compose(m,p,S));for(const E in c)if(E==="_COLOR_0"){const A=c[E];v.instanceColor=new Xo(A.array,A.itemSize,A.normalized)}else E!=="TRANSLATION"&&E!=="ROTATION"&&E!=="SCALE"&&x.geometry.setAttribute(E,c[E]);gt.prototype.copy.call(v,x),this.parser.assignFinalMaterial(v),f.push(v)}return d.isGroup?(d.clear(),d.add(...f),d):f[0]}))}}const cu="glTF",Fs=12,rd={JSON:1313821514,BIN:5130562};class ab{constructor(e){this.name=qe.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Fs),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==cu)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-Fs,r=new DataView(e,Fs);let a=0;for(;a<s;){const o=r.getUint32(a,!0);a+=4;const c=r.getUint32(a,!0);if(a+=4,c===rd.JSON){const l=new Uint8Array(e,Fs+a,o);this.content=n.decode(l)}else if(c===rd.BIN){const l=Fs+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class ob{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=qe.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(const d in a){const u=$o[d]||d.toLowerCase();o[u]=a[d]}for(const d in e.attributes){const u=$o[d]||d.toLowerCase();if(a[d]!==void 0){const h=n.accessors[e.attributes[d]],f=is[h.componentType];l[u]=f.name,c[u]=h.normalized===!0}}return t.getDependency("bufferView",r).then(function(d){return new Promise(function(u,h){s.decodeDracoFile(d,function(f){for(const x in f.attributes){const g=f.attributes[x],m=c[x];m!==void 0&&(g.normalized=m)}u(f)},o,l,Gt,h)})})}}class cb{constructor(){this.name=qe.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class lb{constructor(){this.name=qe.KHR_MESH_QUANTIZATION}}class lu extends tr{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,d=s-t,u=(n-t)/d,h=u*u,f=h*u,x=e*l,g=x-l,m=-2*f+3*h,p=f-h,S=1-m,v=p-h+u;for(let E=0;E!==o;E++){const A=a[g+E+o],T=a[g+E+c]*d,C=a[x+E+o],B=a[x+E]*d;r[E]=S*A+v*T+m*C+p*B}return r}}const db=new fi;class ub extends lu{interpolate_(e,t,n,s){const r=super.interpolate_(e,t,n,s);return db.fromArray(r).normalize().toArray(r),r}}const en={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},is={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},ad={9728:zt,9729:Nt,9984:Pd,9985:Ur,9986:Ns,9987:qn},od={33071:wn,33648:Xr,10497:ls},$a={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},$o={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},si={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},hb={CUBICSPLINE:void 0,LINEAR:Ys,STEP:qs},Za={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function fb(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new yc({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Zn})),i.DefaultMaterial}function Mi(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function yn(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function pb(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,d=e.length;l<d;l++){const u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);const a=[],o=[],c=[];for(let l=0,d=e.length;l<d;l++){const u=e[l];if(n){const h=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;a.push(h)}if(s){const h=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(h)}if(r){const h=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(h)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){const d=l[0],u=l[1],h=l[2];return n&&(i.morphAttributes.position=d),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=h),i.morphTargetsRelative=!0,i})}function mb(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function xb(i){let e;const t=i.extensions&&i.extensions[qe.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Ja(t.attributes):e=i.indices+":"+Ja(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Ja(i.targets[n]);return e}function Ja(i){let e="";const t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Zo(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function gb(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const _b=new ze;class vb{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new zv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const c=o.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?this.textureLoader=new F0(this.options.manager):this.textureLoader=new z0(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new nu(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return Mi(r,o,s),yn(o,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(const c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){const a=t[s].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){const a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const s=n.clone(),r=(a,o)=>{const c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(const[l,d]of a.children.entries())r(d,o.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const s=e(t[n]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let s=0;s<t.length;s++){const r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[qe.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(r,a){n.load(ks.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){const t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const a=$a[s.type],o=is[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new Ht(l,a,c))}const r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){const o=a[0],c=$a[s.type],l=is[s.componentType],d=l.BYTES_PER_ELEMENT,u=d*c,h=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,x=s.normalized===!0;let g,m;if(f&&f!==u){const p=Math.floor(h/f),S="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count;let v=t.cache.get(S);v||(g=new l(o,p*f,s.count*f/d),v=new a0(g,f/d),t.cache.add(S,v)),m=new gc(v,c,h%f/d,x)}else o===null?g=new l(s.count*c):g=new l(o,h,s.count*c),m=new Ht(g,c,x);if(s.sparse!==void 0){const p=$a.SCALAR,S=is[s.sparse.indices.componentType],v=s.sparse.indices.byteOffset||0,E=s.sparse.values.byteOffset||0,A=new S(a[1],v,s.sparse.count*p),T=new l(a[2],E,s.sparse.count*c);o!==null&&(m=new Ht(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let C=0,B=A.length;C<B;C++){const M=A[C];if(m.setX(M,T[C*c]),c>=2&&m.setY(M,T[C*c+1]),c>=3&&m.setZ(M,T[C*c+2]),c>=4&&m.setW(M,T[C*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=x}return m})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r];let o=this.textureLoader;if(a.uri){const c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){const s=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(d){d.flipY=!1,d.name=a.name||o.name||"",d.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(d.name=o.uri);const h=(r.samplers||{})[a.sampler]||{};return d.magFilter=ad[h.magFilter]||Nt,d.minFilter=ad[h.minFilter]||qn,d.wrapS=od[h.wrapS]||ls,d.wrapT=od[h.wrapT]||ls,d.generateMipmaps=!d.isCompressedTexture&&d.minFilter!==zt&&d.minFilter!==Nt,s.associations.set(d,{textures:e}),d}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());const a=s.images[e],o=self.URL||self.webkitURL;let c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(u){l=!0;const h=new Blob([u],{type:a.mimeType});return c=o.createObjectURL(h),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const d=Promise.resolve(c).then(function(u){return new Promise(function(h,f){let x=h;t.isImageBitmapLoader===!0&&(x=function(g){const m=new Et(g);m.needsUpdate=!0,h(m)}),t.load(ks.resolveURL(u,r.path),x,void 0,f)})}).then(function(u){return l===!0&&o.revokeObjectURL(c),yn(u,a),u.userData.mimeType=a.mimeType||gb(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=d,d}assignTexture(e,t,n,s){const r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[qe.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[qe.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const c=r.associations.get(a);a=r.extensions[qe.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let c=this.cache.get(o);c||(c=new Zd,Cn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let c=this.cache.get(o);c||(c=new $d,Cn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return yc}loadMaterial(e){const t=this,n=this.json,s=this.extensions,r=n.materials[e];let a;const o={},c=r.extensions||{},l=[];if(c[qe.KHR_MATERIALS_UNLIT]){const u=s[qe.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),l.push(u.extendParams(o,r,t))}else{const u=r.pbrMetallicRoughness||{};if(o.color=new Ue(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){const h=u.baseColorFactor;o.color.setRGB(h[0],h[1],h[2],Gt),o.opacity=h[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",u.baseColorTexture,Ct)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Sn);const d=r.alphaMode||Za.OPAQUE;if(d===Za.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,d===Za.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Ai&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Qe(1,1),r.normalTexture.scale!==void 0)){const u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==Ai&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Ai){const u=r.emissiveFactor;o.emissive=new Ue().setRGB(u[0],u[1],u[2],Gt)}return r.emissiveTexture!==void 0&&a!==Ai&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Ct)),Promise.all(l).then(function(){const u=new a(o);return r.name&&(u.name=r.name),yn(u,r),t.associations.set(u,{materials:e}),r.extensions&&Mi(s,u,r),u})}createUniqueName(e){const t=rt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[qe.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return cd(c,o,t)})}const a=[];for(let o=0,c=e.length;o<c;o++){const l=e[o],d=xb(l),u=s[d];if(u)a.push(u.promise);else{let h;l.extensions&&l.extensions[qe.KHR_DRACO_MESH_COMPRESSION]?h=r(l):h=cd(new _n,l,t),s[d]={primitive:l,promise:h},a.push(h)}}return Promise.all(a)}loadMesh(e){const t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){const d=a[c].material===void 0?fb(this.cache):this.getDependency("material",a[c].material);o.push(d)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(c){const l=c.slice(0,c.length-1),d=c[c.length-1],u=[];for(let f=0,x=d.length;f<x;f++){const g=d[f],m=a[f];let p;const S=l[f];if(m.mode===en.TRIANGLES||m.mode===en.TRIANGLE_STRIP||m.mode===en.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new c0(g,S):new on(g,S),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===en.TRIANGLE_STRIP?p.geometry=sd(p.geometry,Od):m.mode===en.TRIANGLE_FAN&&(p.geometry=sd(p.geometry,Go));else if(m.mode===en.LINES)p=new m0(g,S);else if(m.mode===en.LINE_STRIP)p=new bc(g,S);else if(m.mode===en.LINE_LOOP)p=new x0(g,S);else if(m.mode===en.POINTS)p=new g0(g,S);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&mb(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),yn(p,r),m.extensions&&Mi(s,p,m),t.assignFinalMaterial(p),u.push(p)}for(let f=0,x=u.length;f<x;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&Mi(s,u[0],r),u[0];const h=new oi;r.extensions&&Mi(s,h,r),t.associations.set(h,{meshes:e});for(let f=0,x=u.length;f<x;f++)h.add(u[f]);return h})}loadCamera(e){let t;const n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new qt(Fp.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new aa(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),yn(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){const r=s.pop(),a=s,o=[],c=[];for(let l=0,d=a.length;l<d;l++){const u=a[l];if(u){o.push(u);const h=new ze;r!==null&&h.fromArray(r.array,l*16),c.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new _c(o,c)})}loadAnimation(e){const t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],c=[],l=[],d=[];for(let u=0,h=s.channels.length;u<h;u++){const f=s.channels[u],x=s.samplers[f.sampler],g=f.target,m=g.node,p=s.parameters!==void 0?s.parameters[x.input]:x.input,S=s.parameters!==void 0?s.parameters[x.output]:x.output;g.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",S)),l.push(x),d.push(g))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(d)]).then(function(u){const h=u[0],f=u[1],x=u[2],g=u[3],m=u[4],p=[];for(let v=0,E=h.length;v<E;v++){const A=h[v],T=f[v],C=x[v],B=g[v],M=m[v];if(A===void 0)continue;A.updateMatrix&&A.updateMatrix();const b=n._createAnimationTracks(A,T,C,B,M);if(b)for(let I=0;I<b.length;I++)p.push(b[I])}const S=new A0(r,void 0,p);return yn(S,s),S})}createNodeMesh(e){const t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){const a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(e){const t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let l=0,d=o.length;l<d;l++)a.push(n.getDependency("node",o[l]));const c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){const d=l[0],u=l[1],h=l[2];h!==null&&d.traverse(function(f){f.isSkinnedMesh&&f.bind(h,_b)});for(let f=0,x=u.length;f<x;f++)d.add(u[f]);return d})}_loadNodeShallow(e){const t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let d;if(r.isBone===!0?d=new Kd:l.length>1?d=new oi:l.length===1?d=l[0]:d=new gt,d!==l[0])for(let u=0,h=l.length;u<h;u++)d.add(l[u]);if(r.name&&(d.userData.name=r.name,d.name=a),yn(d,r),r.extensions&&Mi(n,d,r),r.matrix!==void 0){const u=new ze;u.fromArray(r.matrix),d.applyMatrix4(u)}else r.translation!==void 0&&d.position.fromArray(r.translation),r.rotation!==void 0&&d.quaternion.fromArray(r.rotation),r.scale!==void 0&&d.scale.fromArray(r.scale);if(!s.associations.has(d))s.associations.set(d,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){const u=s.associations.get(d);s.associations.set(d,{...u})}return s.associations.get(d).nodes=e,d}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],s=this,r=new oi;n.name&&(r.name=s.createUniqueName(n.name)),yn(r,n),n.extensions&&Mi(t,r,n);const a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let d=0,u=c.length;d<u;d++)r.add(c[d]);const l=d=>{const u=new Map;for(const[h,f]of s.associations)(h instanceof Cn||h instanceof Et)&&u.set(h,f);return d.traverse(h=>{const f=s.associations.get(h);f!=null&&u.set(h,f)}),u};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){const a=[],o=e.name?e.name:e.uuid,c=[];si[r.path]===si.weights?e.traverse(function(h){h.morphTargetInfluences&&c.push(h.name?h.name:h.uuid)}):c.push(o);let l;switch(si[r.path]){case si.weights:l=hs;break;case si.rotation:l=fs;break;case si.translation:case si.scale:l=ps;break;default:n.itemSize===1?l=hs:l=ps;break}const d=s.interpolation!==void 0?hb[s.interpolation]:Ys,u=this._getArrayFromAccessor(n);for(let h=0,f=c.length;h<f;h++){const x=new l(c[h]+"."+si[r.path],t.array,u,d);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),a.push(x)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Zo(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const s=this instanceof fs?ub:lu;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function bb(i,e,t){const n=e.attributes,s=new Ln;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new U(c[0],c[1],c[2]),new U(l[0],l[1],l[2])),o.normalized){const d=Zo(is[o.componentType]);s.min.multiplyScalar(d),s.max.multiplyScalar(d)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const o=new U,c=new U;for(let l=0,d=r.length;l<d;l++){const u=r[l];if(u.POSITION!==void 0){const h=t.json.accessors[u.POSITION],f=h.min,x=h.max;if(f!==void 0&&x!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(x[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(x[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(x[2]))),h.normalized){const g=Zo(is[h.componentType]);c.multiplyScalar(g)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;const a=new Fn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function cd(i,e,t){const n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){i.setAttribute(o,c)})}for(const a in n){const o=$o[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){const a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return tt.workingColorSpace!==Gt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${tt.workingColorSpace}" not supported.`),yn(i,e),bb(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?pb(i,e.targets,t):i})}const yb=new Vv,Pr=new Map;function Mb(i){const e=new Int16Array(4096).fill(-1),t=new Map;let n=[];for(let s=0;s<i.length;s++)i[s]&&(e[s]=s,n.push(s));for(let s=0;s<2;s++){const r=[];for(const a of n){const o=a%64,c=a>>6;for(let l=-1;l<=1;l++)for(let d=-1;d<=1;d++){const u=o+d,h=c+l;if(u<0||u>=64||h<0||h>=64)continue;const f=h*64+u;if(e[f]>=0)continue;e[f]=e[a],r.push(f);const x=t.get(e[f])??[];x.push(f),t.set(e[f],x)}}n=r}return{owner:e,fringe:t}}class Tc{constructor(e,t=!1){this.canvas=e,document.addEventListener("visibilitychange",this.hidden),window.addEventListener("blur",this.cancelContact),this.renderer=new kv({canvas:e,alpha:!0,antialias:!t,preserveDrawingBuffer:!0}),this.renderer.setPixelRatio(Math.min(devicePixelRatio,t?1:2)),this.scene.add(new N0(16776439,12627119,1.75));const n=new Yo(16774375,2.2);n.position.set(-2,4,3),this.scene.add(n);const s=new Yo(16769244,1.25);s.position.set(3,2,-2),this.scene.add(s,this.pivot),this.camera.position.z=1,this.observer=new ResizeObserver(()=>this.draw()),this.observer.observe(e),e.onpointerdown=r=>{e.setPointerCapture(r.pointerId),this.pointers.set(r.pointerId,[r.clientX,r.clientY]),this.drag=[r.clientX,r.clientY],this.pointers.size>1?(this.gesture=!0,this.contact=null,this.onStroke(!1)):this.mode==="paint"&&(this.contact=[r.clientX,r.clientY],this.motifCarry=0,this.onStroke(!0)),this.cursor(r)},e.onpointermove=r=>{if(this.cursor(r),!this.pointers.has(r.pointerId))return;const[a,o]=this.pointers.get(r.pointerId),c=[...this.pointers].find(([l])=>l!==r.pointerId)?.[1];if(this.pointers.set(r.pointerId,[r.clientX,r.clientY]),this.mode==="rotate"||c){if(this.angle+=(r.clientX-a)*.012,this.pitch=Math.max(-1.55,Math.min(1.55,this.pitch+(r.clientY-o)*.012)),c){let l=Math.hypot(a-c[0],o-c[1]);l>5&&(this.zoom=Math.max(.65,Math.min(1.7,this.zoom*Math.hypot(r.clientX-c[0],r.clientY-c[1])/l)))}}else if(!this.gesture&&["dot","heart","star"].includes(this.tool)){this.contact&&(this.stamp(this.contact[0],this.contact[1],!1),this.contact=null);const l=r.clientX-a,d=r.clientY-o,u=Math.hypot(l,d),h=this.brushRadius()*2.4;for(let f=h-this.motifCarry;f<=u;f+=h)this.stamp(a+l*f/u,o+d*f/u,!1);this.motifCarry=(this.motifCarry+u)%h}else if(!this.gesture&&["fine","normal","wide","stripe","check","diamond","wave","edge"].includes(this.tool)){this.contact&&(this.stamp(this.contact[0],this.contact[1],!1),this.contact=null);const l=Math.ceil(Math.hypot(r.clientX-a,r.clientY-o)/Math.max(2,this.brushRadius()*.45));for(let d=1;d<=l;d++)this.stamp(a+(r.clientX-a)*d/l,o+(r.clientY-o)*d/l,!1)}this.requestDraw()},e.onpointerup=e.onpointercancel=r=>{r.type==="pointerup"&&this.contact&&!this.gesture&&this.mode==="paint"&&this.stamp(r.clientX,r.clientY),this.contact=null,this.onStroke(!1),this.pointers.delete(r.pointerId),this.pointers.size||(this.gesture=!1);const a=this.canvas.parentElement?.querySelector(".brushCircle");a&&(a.hidden=!0),this.onChange()}}canvas;renderer;scene=new r0;camera=new aa(-1,1,1,-1,.01,10);pivot=new oi;ray=new J0;layers=new Map;angle=-.24;pitch=.14;zoom=1;observer;scheduled=0;dead=!1;pointers=new Map;drag=null;model;onChange=()=>{};mode="rotate";tool="wide";finish=0;offset=!1;gesture=!1;motifCarry=0;wideScale=1;contact=null;pickTarget;pickPixels;pickKey="";onStroke=e=>{};brushRadius(){const e=Math.min(this.canvas.clientWidth,this.canvas.clientHeight);return this.tool==="wide"?Math.max(25,Math.min(49,e*.16))*this.wideScale:this.tool==="normal"?17:this.tool==="fine"?6:this.tool==="star"?28:this.tool==="heart"?26:["flower","snow","moon","ribbon"].includes(this.tool)?27:17}cursor(e){const t=this.canvas.parentElement?.querySelector(".brushCircle");if(!t)return;const n=this.canvas.getBoundingClientRect(),s=this.brushRadius();t.hidden=this.mode!=="paint"||this.gesture,t.style.cssText="width:"+2*s+"px;height:"+2*s+"px;left:"+(e.clientX-n.left-s)+"px;top:"+(e.clientY-n.top-s-(this.offset?26:0))+"px"}region="";ink=0;inks=[];cancelContact=()=>{if(!this.pointers.size)return;this.contact=null,this.pointers.clear(),this.gesture=!1,this.onStroke(!1);const e=this.canvas.parentElement?.querySelector(".brushCircle");e&&(e.hidden=!0),this.onChange()};hidden=()=>{document.hidden&&this.cancelContact()};async load(e,t,n,s={},r=[]){this.wideScale=e.wideScale??1,Pr.has(e.assetPath)||Pr.set(e.assetPath,yb.loadAsync("./"+e.assetPath).catch(l=>{throw Pr.delete(e.assetPath),l}));let a=await Pr.get(e.assetPath);if(this.dead)return;const o=n?await fetch("./"+e.assetPath.replace("model.glb","surface.json")).then(l=>l.json()):{};if(this.dead)return;this.model=a.scene.clone(!0),this.pivot.add(this.model);const c=new Ln().setFromObject(this.model).getCenter(new U);this.model.position.sub(c),this.model.traverse(l=>{if(!l.isMesh)return;const d=l.name.replace("REGION_",""),u=e.regions.findIndex(M=>M.id===d),h=t[u]||"#f3e8dc";l.material=l.material.clone();const f=document.createElement("canvas");f.width=f.height=n?64:256;const x=f.getContext("2d",{willReadFrequently:!0});x.fillStyle=n?"#ffffff":h,x.fillRect(0,0,256,256);const g=new _0(f);g.colorSpace=Ct,l.material.color.set(16777215),l.material.map=g;const m=o[d]?Uint8Array.from(atob(o[d]),M=>M.charCodeAt(0)):new Uint8Array(4096).fill(1);n&&(g.generateMipmaps=!1,g.minFilter=Nt);const p=n?Mb(m):null,S=m.reduce((M,b)=>M+b,0),v=s[d]||[],E=new Uint8Array(4096),A=new ia(E,64,64,na);A.flipY=!0,A.needsUpdate=!0,n&&(l.material.onBeforeCompile=M=>{M.uniforms.finishMap={value:A},M.fragmentShader=`uniform sampler2D finishMap;
`+M.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
            float finishCode=floor(texture2D(finishMap,vMapUv).r*255.+.5);
            vec2 grain=vMapUv*(finishCode==3.?85.:310.); vec2 loc=fract(grain)-.5;
            float rnd=fract(sin(dot(floor(grain),vec2(17.71,41.39)))*437.5);
            float glint=(1.-smoothstep(.08,.30,length(loc)))*smoothstep(.77,.95,rnd);
            float sheen=.5+.5*sin(vMapUv.x*10.+vMapUv.y*7.+normalize(vViewPosition).x*6.);
            if(finishCode==7.)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.90,.77),.08+.18*pow(.5+.5*sin(vMapUv.y*42.+normalize(vViewPosition).x*3.),4.));
            if(finishCode==8.)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.90,.97,1.),.10+.17*rnd);
            if(finishCode==9.)diffuseColor.rgb=mix(diffuseColor.rgb,.70+.30*cos(vec3(0.,2.1,4.2)+vMapUv.y*20.+normalize(vViewPosition).x*8.),.24+.20*sheen);
            if(finishCode==4.)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.69,.89,1.),.20*sheen);
            if(finishCode==5.||finishCode==6.)diffuseColor.rgb=mix(diffuseColor.rgb,finishCode==5.?vec3(1.,.80,.38):vec3(.84,.92,.98),.46*smoothstep(.93,.99,rnd));
            if(finishCode==1.||finishCode==3.)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.95,.80),glint*(.34+.42*sheen));
            if(finishCode==2.)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.96,.91,1.),.04+.14*sheen*sheen);
          `).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 if(finishCode>0.)roughnessFactor=min(roughnessFactor,finishCode==2.?0.24:0.46); if(finishCode==8.)roughnessFactor=.92;`)});const T=new Dn({side:l.material.side,vertexShader:"varying vec2 cellUv;void main(){cellUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 cellUv;void main(){gl_FragColor=vec4(floor(clamp(vec2(cellUv.x,1.-cellUv.y),0.,.99999)*64.)/255.,"+((u+1)/255).toFixed(9)+",1.);}"});this.layers.set(d,{mesh:l,pick:T,index:u+1,finishes:E,finishTex:A,ctx:x,tex:g,color:h,gutter:p,valid:m,total:S,done:!n,grid:new Uint8Array(4096),covered:0});const C=this.layers.get(d),B=r[u]??0;if(v===!0)this.fillGaps(d,B);else if(v.raster){const M=atob(v.raster),b=v.finish?atob(v.finish):"";for(let I=0;I<m.length;I++){const F=M.charCodeAt(I)-1;F>=0&&this.inks[F]&&(m[I]||(m[I]=1,C.total++),this.cell(C,I,F,b.charCodeAt(I)||0))}}else for(const[M,b]of v)this.mark(d,M,b,B,.115);C.tex.needsUpdate=!0}),this.draw()}cell(e,t,n,s=this.finish){if(!(!e.valid[t]||e.grid[t]===n+1&&e.finishes[t]===s)){e.grid[t]||e.covered++,e.grid[t]=n+1,e.finishes[t]=s,e.finishTex.needsUpdate=!0,e.ctx.fillStyle=this.inks[n]||e.color,e.ctx.fillRect(t%64,Math.floor(t/64),1,1);for(const r of e.gutter?.fringe.get(t)??[])e.valid[r]||(e.ctx.fillRect(r%64,r>>6,1,1),e.finishes[r]=s);e.done=e.covered===e.total,e.tex.needsUpdate=!0}}fillGaps(e,t=this.ink){const n=this.layers.get(e);for(let s=0;s<n.valid.length;s++)n.grid[s]||this.cell(n,s,t)}mark(e,t,n,s=this.ink,r=.022,a="circle"){const o=this.layers.get(e);for(let c=Math.max(0,Math.floor((n-r)*64));c<Math.min(64,(n+r)*64);c++)for(let l=Math.max(0,Math.floor((t-r)*64));l<Math.min(64,(t+r)*64);l++){const d=((l+.5)/64-t)/r,u=((c+.5)/64-n)/r,h=Math.PI/5,f=Math.atan2(d,-u),x=Math.abs((f+Math.PI*2+h)%(2*h)-h);(a==="heart"?(d*d+u*u-.74)**3+d*d*u**3<=0:a==="star"?Math.hypot(d,u)<=.45*Math.sin(h)/(.45*Math.sin(h-x)+Math.sin(x)):d*d+u*u<=1)&&this.cell(o,c*64+l,s)}}areas(e){const t=this.inks.map(()=>0);for(const n of e.regions){const s=this.layers.get(n.id);for(const r of s.grid)r&&(t[r-1]+=n.area/s.total)}return t}fillPart(){const e=this.layers.get(this.region);for(let t=0;t<4096;t++)this.cell(e,t,this.ink);this.draw()}focused=!1;focusOrigin;focusZoom=1;focusPart(e){this.focused||(this.focusOrigin=this.model.position.clone(),this.focusZoom=this.zoom),this.model.position.copy(this.focusOrigin),this.zoom=this.focusZoom;for(const[t,n]of this.layers)n.mesh.visible=!e||t===e;if(this.focused=!!e,e){this.pivot.updateWorldMatrix(!0,!0);const t=this.layers.get(e).mesh,n=t.geometry;n.computeBoundingBox();const s=n.boundingBox.clone().applyMatrix4(this.pivot.matrixWorld.clone().invert().multiply(t.matrixWorld));this.model.position.sub(s.getCenter(new U));const r=s.getSize(new U).length();this.zoom=Math.min(12,.225/Math.max(r,.001))}this.pickKey="",this.draw()}project(){const e=Math.min(640,this.canvas.clientWidth),t=Math.max(1,Math.round(e*this.canvas.clientHeight/this.canvas.clientWidth)),n=[e,t,this.angle,this.pitch,this.zoom].join("/");if(this.pickKey!==n){this.pickKey=n,this.draw(),(!this.pickTarget||this.pickTarget.width!==e||this.pickTarget.height!==t)&&(this.pickTarget?.dispose(),this.pickTarget=new hi(e,t),this.pickPixels=new Uint8Array(e*t*4));for(const s of this.layers.values())s.original=s.mesh.material,s.mesh.material=s.pick;try{this.renderer.setRenderTarget(this.pickTarget),this.renderer.render(this.scene,this.camera),this.renderer.readRenderTargetPixels(this.pickTarget,0,0,e,t,this.pickPixels)}finally{this.renderer.setRenderTarget(null);for(const s of this.layers.values())s.mesh.material=s.original}}}stamp(e,t,n=!0){if(!this.model||!this.region)return;this.project();const s=this.canvas.getBoundingClientRect(),r=this.pickTarget.width,a=this.pickTarget.height,o=r/s.width,c=(e-s.left)*o,l=(t-s.top-(this.offset?26:0))*o,d=this.brushRadius()*o,u=this.layers.get(this.region);for(let h=Math.max(0,Math.floor(l-d));h<Math.min(a,l+d);h++)for(let f=Math.max(0,Math.floor(c-d));f<Math.min(r,c+d);f++){const x=((a-1-h)*r+f)*4;if(this.pickPixels[x+2]!==u.index)continue;const g=(f+.5-c)/d,m=(h+.5-l)/d;let p=g*g+m*m<=1;if(this.tool==="heart"&&(p=(g*g+m*m-.74)**3+g*g*m**3<=0),this.tool==="star"){const E=Math.PI/5,A=Math.abs((Math.atan2(g,-m)+2*Math.PI+E)%(2*E)-E);p=Math.hypot(g,m)<=.45*Math.sin(E)/(.45*Math.sin(E-A)+Math.sin(A))}const S=Math.hypot(g,m),v=Math.atan2(m,g);if(this.tool==="stripe"&&(p=p&&(this.pickPixels[x]+this.pickPixels[x+1])%7<3),this.tool==="check"&&(p=p&&(Math.floor(this.pickPixels[x]/3)+Math.floor(this.pickPixels[x+1]/3))%2===0),this.tool==="flower"&&(p=S<.55+.29*Math.cos(5*v)),this.tool==="snow"&&(p=S<.95&&(S<.18||Math.abs(Math.sin(3*v))*S<.13)),this.tool==="ribbon"&&(p=S<.2||Math.abs(g)<.92&&Math.abs(m)<.73*Math.abs(g)),this.tool==="moon"&&(p=S<.94&&Math.hypot(g-.43,m+.15)>.7),this.tool==="diamond"&&(p=p&&Math.abs(this.pickPixels[x]%12-6)+Math.abs(this.pickPixels[x+1]%12-6)<5),this.tool==="wave"&&(p=p&&(this.pickPixels[x+1]+Math.round(2*Math.sin(this.pickPixels[x]*.65))+64)%7<3),p){let E=this.pickPixels[x+1]*64+this.pickPixels[x];if(!u.valid[E]){const A=u.gutter?.owner[E]??-1;A>=0?E=A:(u.valid[E]=1,u.total++)}(this.tool!=="edge"||!u.grid[E])&&this.cell(u,E,this.ink)}}n&&this.requestDraw()}state(){return Object.fromEntries([...this.layers].map(([e,t])=>[e,{raster:btoa(String.fromCharCode(...t.grid)),...t.finishes.some(Boolean)?{finish:btoa(String.fromCharCode(...t.finishes))}:{}}]))}requestDraw(){this.scheduled||(this.scheduled=requestAnimationFrame(()=>{this.scheduled=0,this.draw()}))}draw(){if(this.dead)return;let e=this.canvas.clientWidth||400,t=this.canvas.clientHeight||300;const n=.133/this.zoom*Math.max(1,t/e);this.camera.left=-n*e/t,this.camera.right=-this.camera.left,this.camera.top=n,this.camera.bottom=-n,this.camera.updateProjectionMatrix(),this.pivot.rotation.set(this.pitch,this.angle,0,"YXZ");const s=this.renderer.getPixelRatio();(this.canvas.width!==Math.floor(e*s)||this.canvas.height!==Math.floor(t*s))&&this.renderer.setSize(e,t,!1),this.renderer.render(this.scene,this.camera)}dispose(){document.removeEventListener("visibilitychange",this.hidden),window.removeEventListener("blur",this.cancelContact),this.onStroke(!1),this.dead=!0,cancelAnimationFrame(this.scheduled),this.observer.disconnect(),this.layers.forEach(e=>{e.tex.dispose(),e.finishTex.dispose(),e.pick.dispose()}),this.pickTarget?.dispose(),this.model?.traverse(e=>{e.isMesh&&e.material.dispose()}),this.renderer.dispose(),this.renderer.forceContextLoss()}}function Sb(i){const e=i.events.filter(o=>o.actual===0||o.actual===1),t=[0,0],n=[0,0],s=[];let r=.95;const a=Math.max(1,Math.ceil(e.length/6));for(const[o,c]of e.entries()){const l=c.actual;t[l]++;const d=t[l]===1,u=t[l]===i.n;if(!d&&!u&&o%a!==a-1&&o<e.length-1)continue;const h=t.map((f,x)=>f-n[x]);r+=u?2.1:d&&l===0?1.85:1.22,s.push({index:o,shop:l,look:c.look??0,count:[...t],added:h,amount:h[l]*i.prices[l],first:d,soldOut:u,end:r,time:c.time}),n.splice(0,2,...t)}return s}const ri=(i,e,t)=>i+(e-i)*Math.max(0,Math.min(1,t));async function Eb(i,e){const t=i.getContext("2d"),n=await Promise.all([e.image,e.rivalImage,"./assets/market/street.webp","./assets/v07/pilot.webp","./assets/v07/town.webp"].map((o,c)=>new Promise((l,d)=>{const u=new Image;u.onerror=()=>{if(c>1){d(Error("売り場画像を読み込めません。"));return}const h=document.createElement("canvas");h.width=160,h.height=100;const f=h.getContext("2d");f.fillStyle="#faf3e4",f.fillRect(0,0,160,100),f.fillStyle="#6c6059",f.textAlign="center",f.font="20px sans-serif",f.fillText("作品画像なし",80,56),l(h)},u.onload=()=>l(u),u.src=o})));function s(o,c,l,d,u){t.fillStyle=u,t.fillRect(o,c,l,d)}function r(o,c,l,d,u,h){t.fillStyle=h,t.beginPath(),t.roundRect(o,c,l,d,u),t.fill()}function a(o,c,l,d,u){t.textAlign="center",t.fillStyle=u,t.font="bold "+d+"px sans-serif",t.fillText(o,c,l)}return i.width=800,i.height=330,o=>{const c=[0,0];for(const d of e.events)d.time<=o&&d.actual<2&&c[d.actual]++;if(t.drawImage(n[2],0,0),e.shopTier>=1)for(const d of[38,270]){r(d,174,18,15,3,"#aa6b4e");for(const[u,h]of[[4,0],[11,-4],[15,1]])t.fillStyle="#557854",t.beginPath(),t.ellipse(d+u,173+h,5,8,0,0,7),t.fill(),t.fillStyle="#e5aaaf",t.beginPath(),t.arc(d+u,166+h,4,0,7),t.fill()}if(e.shopTier>=2){t.strokeStyle="#81694c",t.beginPath(),t.moveTo(41,73),t.quadraticCurveTo(167,101,280,73),t.stroke();for(let d=0;d<8;d++){const u=d/7;t.fillStyle=d%2?"#f6da91":"#f5baad",t.beginPath(),t.arc(41+239*u,74+47*u*(1-u),4,0,7),t.fill()}}for(let d=0;d<2;d++){const u=36+d*392,h=e.n-c[d],f=Math.min(10,Math.ceil(e.n/2)),x=Math.ceil(e.n/f),g=192/f,m=78/x;for(let p=1;p<=x;p++)s(u+24,97+p*m-3,195,3,"#806950");for(let p=0;p<h;p++){const S=u+26+p%f*g,v=96+Math.floor(p/f)*m;t.drawImage(n[d],S,v,g,m)}h||(r(u+73,121,100,30,4,"#9a594c"),a("本日完売",u+123,143,17,"#fff8e7")),a(c[d]+" / "+e.n+" 個　"+(c[d]*e.prices[d]).toLocaleString()+" G",u+168,240,16,"#4e544b")}let l=0;return e.events.forEach((d,u)=>{let h=o-d.time;if(h<-3.2||h>2.1||l>=18)return;l++;const f=d.actual<2?d.actual:d.preferred,x=f===0?315:707,g=e.events.slice(0,u).filter(F=>F.actual===f&&F.time>o).length;let m,p=285,S=o*9+u;h<-2.3?m=ri(-20,366,(h+3.2)/.9):h<-1.85?(m=366+Math.sin((h+2.3)*13)*5,S=0):d.preferred!==d.actual&&h<-1.05?(m=ri(366,d.preferred===0?315:707,(h+1.85)/.65),p=ri(285,211,(h+1.85)/.65)):f===2?m=ri(366,842,(h+1.85)/2.8):h<0?(m=ri(d.preferred!==d.actual?d.preferred===0?315:707:366,x+g*12,(h+(d.preferred!==d.actual?1.05:1.85))/(d.preferred!==d.actual?1.05:1.85)),p=ri(285,198+g*7,(h+1.5)/1.5)):(m=ri(x,840,h/2),p=ri(198,297,h/.7));const v=c[d.preferred]===e.n&&d.preferred!==d.actual&&h<-.8&&h>-1.65,E=v?9:h>=0&&d.actual<2?6+Math.floor(S*1.6)%3:h<-1.85&&h>-2.4?h<-2.12?4:5:Math.abs(Math.floor(S*1.6))%4;t.save(),h>-.23&&h<.18&&d.actual<2&&(t.globalAlpha=.15+.85*Math.min(1,Math.abs(h)/.18));const A=d.look??u%6,T=E<4,C=Math.abs(Math.floor(S*1.6))%4,B=v?4:h>=0&&d.actual<2?3:T?Math.floor(C/2):2,M=A===0?240:200,b=A===0?400:300,I=76+(T&&C%2?2:0);t.drawImage(n[A===0?3:4],B*M,(A===0?1:A-1)*b,M,b,m-26,p+17-I,52,I),h>=0&&d.actual<2&&(r(m+9,p-9,24,22,4,d.actual===0?"#d8e5cf":"#e2d7e8"),t.drawImage(n[d.actual],m+9,p-9,24,21),h<.9&&a("♥",m+18,p-51,15,"#b45769")),t.restore()}),c}}const ld=["あなたの工房","すみれ商会"],Tb=["これ、たいせつにするね！","わあ、この形が好き！","手にのせるとかわいいね。","この子を連れて帰ります。","いいものを見つけたよ。","うちの棚に飾りたいわ。"],wb=i=>i.toLocaleString("ja-JP")+" G";async function Ab(i){const e=new Image;e.src=i,await e.decode();const t=document.createElement("canvas");t.width=e.naturalWidth,t.height=e.naturalHeight;const n=t.getContext("2d");n.drawImage(e,0,0);const s=n.getImageData(0,0,t.width,t.height).data;let r=t.width,a=t.height,o=-1,c=-1;for(let d=0;d<t.height;d++)for(let u=0;u<t.width;u++)s[(d*t.width+u)*4+3]>24&&(r=Math.min(u,r),o=Math.max(u,o),a=Math.min(d,a),c=Math.max(d,c));if(o<r)return i;const l=document.createElement("canvas");return l.width=o-r+1,l.height=c-a+1,l.getContext("2d").drawImage(e,-r,-a),l.toDataURL("image/png")}async function Cb(i,e,t,n){i.innerHTML='<section class="saleShow"><div class="saleTop"><strong></strong><button id="salePause">一時停止</button></div><div class="saleArt"><canvas class="street"></canvas><div class="portraitPlate" hidden><img class="faceArt" alt="作品を選んで喜ぶお客"><img class="heldArt" alt="購入された実作品"></div><b class="saleTag">色彩通りの朝市</b></div><div class="saleWords"><h1>ふたつの工房が開店</h1><p>今日は、どんな出会いがあるかな。</p></div><div class="saleLedger"></div><div class="saleControls">'+[1,2,4].map(M=>'<button data-act="speed/'+M+'">'+M+"倍</button>").join("")+'<button data-act="skip">スキップ</button></div></section>';const s=M=>i.querySelector(M);s(".saleTop strong").textContent=t;const r=s(".saleLedger");r.innerHTML=ld.map((M,b)=>"<div><small>"+M+'</small><strong id="sold'+b+'"></strong><span></span></div>').join("");const a=[e.image,e.rivalImage],[o,c]=await Promise.all([Eb(s(".street"),e),Promise.all(a.map(M=>Ab(M).catch(()=>M)))]);if(!n.active())return;const l=Sb(e),d=(l.at(-1)?.end??1.5)+.8,u=s("#salePause"),h=s(".street"),f=s(".portraitPlate"),x=s(".heldArt");let g=0,m=performance.now(),p=-2,S=!1;const v="atelier-sale-audio-"+e.saleId;let E=-1;try{E=Number(sessionStorage.getItem(v)??-1)}catch{}function A(M,b){[...r.children].forEach((I,F)=>{I.querySelector("strong").textContent=M[F]+" 個　"+wb(M[F]*e.prices[F]),I.querySelector("span").textContent=(M[F]===e.n?"完売":"残り "+(e.n-M[F])+" 個")+(b[F]?"　＋"+b[F]+"個":"")})}A([0,0],[0,0]),u.onclick=()=>{S=!S,u.textContent=S?"再開":"一時停止",m=performance.now()};const T=()=>{m=performance.now()};document.addEventListener("visibilitychange",T);const C=()=>document.removeEventListener("visibilitychange",T),B=M=>{if(!n.active()){C();return}if(n.skip()){C(),n.end();return}if(!S&&!document.hidden&&(g+=Math.min(.15,Math.max(0,M-m)/1e3)*n.speed()),m=M,g>=d){C(),n.end();return}const b=g<.95?-1:l.findIndex(F=>g<F.end),I=g>=.95&&b===-1?l.length:b;if(I!==p){p=I;const F=l[p];if(i.dataset.saleMoment=F?String(F.index):I<0?"opening":"closing",h.hidden=!!F,f.hidden=!F,F){const H=F.look%6;if(s(".faceArt").src="./assets/v091/guest"+H+".webp",x.src=c[F.shop],x.dataset.product=e.product,x.style.width=(n.holdWidth??35)+"%",f.dataset.shop=String(F.shop),s(".saleTag").textContent=ld[F.shop]+"で購入",s("h1").textContent=F.soldOut?F.shop?"すみれ商会が完売！":"あなたの作品が完売！":F.shop?"すみれ商会でお買い物":F.first?"はじめの一つが売れた！":"あなたの作品が売れた！",s(".saleWords p").textContent="「"+Tb[H]+"」",A(F.count,F.added),F.index>E){n.sound(F.soldOut?"soldout":"purchase"),E=F.index;try{sessionStorage.setItem(v,String(E))}catch{}}}else I>=0&&(s(".saleTag").textContent="閉店",s("h1").textContent=e.sold[0]?"今日の販売会が終了":"今日は工房に持ち帰ろう",s(".saleWords p").textContent=e.sold[0]?"お客さまを見送って、作品の記録へ。":"次は、どんな色にしてみよう。",A(e.sold,[0,0]))}h.hidden||o(I<0?g-1:e.events.at(-1)?.time+3||0),requestAnimationFrame(B)};for(const M of i.querySelectorAll('[data-act^="speed/"]'))M.classList.toggle("chosen",M.dataset.act==="speed/"+n.speed());requestAnimationFrame(B)}const nn=new vf,Dt=i=>document.querySelector(i),Te=Dt("#app");let wc=null,D,Fe="home",pe,Zr=0,Rn=0,tn=0,Ci="paint",Ac=1,Qi="商品型",Cc=!1,Qa=!1;const dd={spring:["春","SPRING"],summer:["夏","SUMMER"],autumn:["秋","AUTUMN"],winter:["冬","WINTER"]},mn=()=>D.draft?.workingPalette??D.draft?.legacyPalette??(Vt(D)&&Js(D)?Qh(D):D.draft?Pi(D.freeRound??D.round):Tn[((D.freeRound??D.round)*37+(D.seriesSeed??0))%Tn.length]),Je=()=>Fe==="practice"?wc:D.draft,ss=()=>Rt(Je().id),kt=i=>Number(i).toLocaleString("ja-JP"),Jo=i=>"./assets/products/"+i+"/thumb.webp",he=(i,e,t="",n=!1)=>'<button data-act="'+i+'" class="'+t+'" '+(n?"disabled":"")+">"+e+"</button>",ms=i=>'<span class="swatches">'+i.map(e=>'<i style="--c:'+e+'"></i>').join("")+"</span>",Ri=(i,e)=>'<div class="sectionHead"><div class="eyebrow">'+i+"</div><h1>"+e+"</h1></div>",En=i=>'<section class="panel">'+i+"</section>";function la(i){Cc=!0,Te.innerHTML='<p class="alert"></p>',Te.firstChild.textContent=i.message||String(i),console.error(i)}async function Ze(){try{await $h(D)}catch(i){throw la(i),i}}function rn(i){nn.play({brush:"mix",register:"purchase",finish:"done"}[i]??i)}function Oe(i){i!=="practice"&&(wc=null),Fe=i,window.scrollTo(0,0),Nb().then(()=>wf(!0)).catch(la)}function Rb(i){const e=dd[i.season]??dd.spring,t=i.colors.map(s=>({hex:s.hex,name:ic(s.hex)})),n=Vt(D);return'<article class="issue fashionIssue" aria-label="色彩通信 今季のスタイル"><div class="issueMast"><span>季刊</span><b>色彩通信</b><span>'+(Math.floor(D.round/4)+1)+"年目 "+e[0]+'号</span></div><div class="issueSpread"><div class="issuePhoto"><canvas id="lookbook" role="img" aria-label="今号の3色で仕立てた服とバッグ"></canvas><span>'+e[1]+' COLLECTION</span></div><div class="issueStory"><small>今季の着こなし'+(n?"　作品 "+(n.receipts.length+1)+" / 5":"")+"</small><h1>今季は、<br>"+t[0].name+"が気分。</h1><p>「"+i.name+"」特集。"+(t[1]?.name??t[0].name)+"を重ね、"+(t[2]?.name??t[0].name)+'を小物にひとさじ。</p><div class="printChips">'+t.map(s=>'<div><i style="background:'+s.hex+'"></i><span>'+s.name+"</span></div>").join("")+'</div><div class="issueLinks">'+he(Je()?"resume":"choose",Je()?"制作を再開":"この色で型を選ぶ","primary")+he("lesson","授業 · "+(n?xn(D).lesson??"配色":"配色"),"link")+"</div></div></div></article>"}const Ib=[["今日の授業は、色の面積。","先生「同じ3色でも、どこにどれだけ置くかで、印象が変わります。試してみましょう」"],["いちばん広い面を決めよう。","生徒「今日は桜色のマグにしたい！」　まずはカップの胴を好きな色で塗ります。"],["小さな色にも、見せ場がある。","先生「取っ手に青磁、最後に星をひとつ。小さな黄色に、すっと目が行くね」"],["あなたなら、どちらを作る？","生徒「青磁を広くしたら、同じ色でもすっきり！」　面積を入れ替えたり、模様を足したり。自分の見せたい色を選びましょう。"]];let Vs=0,Pt=0,ud="title",hd,Wn=!1;function Pb(){const[i,e]=Ib[Pt],t=Hr[Vs];return'<article class="school"><div class="schoolHead"><strong>色彩デザイン学校</strong>'+('<select aria-label="授業のテーマ" id="lessonTopic">'+Hr.map((s,r)=>'<option value="'+r+'" '+(Vs===r?"selected":"")+">"+s[0]+"</option>").join("")+"</select>")+"<span>"+(Pt+1)+' / 4</span></div><div class="schoolFrame" role="img" aria-label="'+i+'" style="background-image:url(./assets/v083/school.webp);background-position:'+(Pt%2?100:0)+"% "+(Pt>=2?100:0)+'%"></div><section>'+eh(Vs)+"<h1>"+i+"</h1><p>"+(Pt===3?t[2]:e)+'</p></section><div class="schoolNav">'+he("lessonPrev","前へ","",Pt===0)+he(Pt===3?"lessonEnd":"lessonNext",Pt===3?"授業を終える":"次のコマ","primary")+he("lessonAuto",Wn?"自動送りを止める":"自動でめくる","",Pt===3)+(Pt<3?he("lessonEnd","閉じる","link"):"")+"</div></article>"}function Jr(i){return'<div class="album" style="background-image:url(./assets/v09/'+(xs.find(e=>e.stageId===i.stageId)?.backgroundId??"st01")+'.webp)">'+Array.from({length:5},(e,t)=>{const n=i.receipts[t],s=n&&D.gallery[n.galleryIndex];return'<figure class="'+(n&&t===i.receipts.length-1?"newPiece":"")+'" style="--slot:'+t+'">'+(s?'<img src="'+s.image+'" alt="'+Rt(s.product).name+'"><figcaption>'+(n.sold[0]===i.n?"完売":n.sold[0]+"個")+"</figcaption>":"<span>"+(t+1)+"</span>")+"</figure>"}).join("")+"</div>"}function fd(i){return i.rewardIds.map(e=>Rt(e)?Rt(e).name+"の型":wd[e]).join("・")}function Db(){const i=D.stageRun;return Ri("COLLECTION ATLAS",D.tools?.includes("trophy")?"🏆 デザイナー展・コレクション":"コレクションを作ろう")+'<img class="mapStreet" src="./assets/v08/shops.webp" alt="木立の中に並ぶ二つの工房">'+(i&&!i.complete?En("<h2>"+xn(D).title+"</h2>"+Jr(i)+he("continue","作品 "+(i.receipts.length+1)+" から再開","primary")+he("abandon","この挑戦を終了","link")):i?.complete?he("continue","直前の展示結果を見る"):"")+'<div class="grid">'+xs.map(e=>{const t=D.stageRecords?.[e.stageId],n=Td(D,e);return'<article class="card stageCard"><img class="collectionImage" src="./assets/collections/'+e.stageId+'.jpg" alt="'+e.title+'のイメージ"><div class="cardBody"><small>STAGE '+String(e.order).padStart(2,"0")+"　·　5作品</small><h2>"+e.title+"</h2><p>"+(t?"★".repeat(t.bestStars)+"☆".repeat(3-t.bestStars)+"　"+kt(t.bestScore)+" pt":"完成記念　"+fd(e))+"</p>"+(t?"<small>完成記念　"+fd(e)+"</small>":"")+he("stage/"+e.stageId,n?t?"もう一度作る":"コレクションを始める":"前のコレクションで解放","primary",!n||!!(i&&!i.complete))+"</div></article>"}).join("")+"</div>"+he("free","フリーアトリエへ")}function Qo(){const i=[...Te.querySelectorAll("[data-total]")],e=performance.now(),t=Rn,n=s=>{if(Rn!==t)return;let r=!0;for(const a of i){const o=D.reduced||Te.classList.contains("instant")?1:Math.max(0,Math.min(1,(s-e-Number(a.dataset.delay||0))/850));a.textContent=kt(Math.round(Number(a.dataset.total)*o)),o<1&&(r=!1)}r||(Zr=requestAnimationFrame(n))};n(e)}function Lb(i){const e=xn(D),t=xs[e.order],n=i.n*5,s=i.points===1e4?"PERFECT COLLECTION!":["コレクション完成！","素敵なコレクション！","人気コレクション！","大人気コレクション！"][i.stars];return'<section class="finale storyPages tier'+i.stars+'"><div class="shelfLeaf"><small>'+e.title+"、完成！</small>"+Jr(i)+'</div><div class="resultLeaf"><div class="total">'+kt(i.sold[0])+" / "+n+" 個　"+kt(i.points)+' pt</div><div class="stageStars">'+Array.from({length:3},(r,a)=>a<i.stars?'<i style="--slot:'+a+'">★</i>':"☆").join("")+"</div><h1>"+s+"</h1><p>あなたの手で仕上げた、五つの作品です。</p>"+(i.record?"<b>NEW RECORD</b>":"")+"<p><b>"+(i.sold[0]>i.sold[1]?"あなたの工房の勝ち！":i.sold[0]===i.sold[1]?"両店引き分け":i.sold[0]===i.sold[1]?"両店引き分け！":"今回はすみれ商会がリード")+"</b><br>すみれ商会　"+i.sold[1]+" 個・"+kt(Fr(i.sold[1],i.n))+" pt<br>あなたの完売作品　"+i.receipts.filter(r=>r.sold[0]===i.n).length+" 点　／　売上 "+kt(i.sold[0]*1200)+" G</p></div>"+i.reward.map(r=>'<div class="prize"><img alt="" src="'+(Rt(r.id)?Jo(r.id):["wide","dot","stencil"].includes(r.id)?"./assets/tools/"+r.id+".webp":"./assets/collections/"+e.stageId+".jpg")+'"><b>'+(Rt(r.id)?.name??wd[r.id])+"</b>　"+{catalog:"仕入れに追加",tool:"獲得",gift:"型を獲得",refund:"所有済み・"+kt(r.refund)+" G 受領"}[r.kind]+"</div>").join("")+'<div class="actions">'+(t?he("stage/"+t.stageId,"次のステージ","primary"):"")+he("repeat/"+e.stageId,"同じ条件でもう一度")+he("gallery","作品集を開く")+he("map","ステージマップ")+"</div>"+he("instant","演出をスキップ","link")+"</section>"}let rs=!1,du=-1,Xn=!0;function uu(i){const e=Rt(i.id);return{path:e.id==="mug"&&i.meshVersion!==8&&!i.workingPalette?.evaluation?"assets/compat/mug/model.glb":e.assetPath,inks:i.colors.map(Ii),progress:i.progress??{},assign:i.assign??[],view:i.view?.slice(0,2)??[-.24,.14]}}async function Fb(i,e,t){if(!e)return;const n=Te.querySelector(".finishedPiece"),s=document.createElement("canvas");s.className="turntable",s.setAttribute("aria-label","完成作品。なぞって回転"),n.after(s);let r;try{if(r=pe=new Tc(s,D.lowQuality),r.inks=e.inks,await r.load({...Rt(i.product),assetPath:e.path},[],!0,e.progress,e.assign),t!==Rn)return;[r.angle,r.pitch]=e.view,r.mode="rotate",r.draw(),n.hidden=!0;const a=Te.querySelector('[data-act="spin"]');Xn=!D.reduced&&!Te.classList.contains("instant"),a.hidden=!1,a.textContent=Xn?"回転を止める":"自動で回す",a.setAttribute("aria-pressed",String(Xn));let c=0;const l=d=>{t!==Rn||r.dead||(Xn&&!document.hidden&&!r.pointers.size&&c&&(r.angle+=Math.min(80,d-c)*38e-5,r.draw()),c=d,Zr=requestAnimationFrame(l))};Zr=requestAnimationFrame(l)}catch{r?.dispose(),s.remove(),pe===r&&(pe=null)}}async function Nb(){if(clearTimeout(hd),Cc)return;Te.dataset.screen=Fe,Te.classList.toggle("instant",!!D.reduced);const i=Vt(D),e=Dt("#stageStrip");e.hidden=!i||i.complete||!["mix","paint","sell","result"].includes(Fe),e.hidden||(e.textContent=xn(D).title+"　"+Array.from({length:5},(n,s)=>s<i.receipts.length?"●":s===i.receipts.length?"◉":"○").join(" ")),Fe==="home"&&i?.complete&&(Fe="finale"),Te.dataset.screen=Fe;const t=++Rn;if(pe?.dispose(),pe=null,cancelAnimationFrame(Zr),Dt("#wallet").textContent=kt(D.wallet)+" G",Dt("#nav").innerHTML=[["map","マップ"],["home","工房"],["shop","仕入れ"],["gallery","作品集"]].map(([n,s])=>he(n,s,Fe===n?"active":"")).join(""),D.pending&&!(Fe==="settings"&&D.pending.awaitingOpening)&&(Fe=D.pending.awaitingOpening?"reveal":"sell"),Te.dataset.screen=Fe,Te.dataset.exhibit=i?.stageId??"",Te.style.setProperty("--shelf",i?"url(./assets/v09/"+i.stageId+".webp)":"none"),nn.endStroke(),nn.configure(D),nn.scene(Fe==="sell"?"market":["mix","practice","paint","reveal"].includes(Fe)?"studio":"home"),Fe==="reveal"||Fe==="display"){const n=Fe==="display",s=n?D.gallery[du]:D.pending;Te.innerHTML='<section class="made"><div class="madeScene" style="background-image:linear-gradient(#fff9eb99,#fff9eb77),url(./assets/v08/bench.webp);background-size:cover"><div class="maker pose2"></div><div class="plinth"></div><img class="finishedPiece" alt="あなたが制作した作品" src="'+s.image+'"><h1>できた！</h1><span class="dust">✧　✦　✧</span></div><div class="madeCaption"><small>'+s.theme+"</small><h2>"+Rt(s.product).name+"</h2>"+(n?he("gallery","作品集へ戻る","primary"):he("openSale","販売を始める","primary"))+'<button data-act="spin" hidden>回転を止める</button>'+he("still","演出をスキップ","link")+"</div></section>",await Fb(s,s.artwork??(!n&&D.draft?uu(D.draft):null),t);return}if(document.querySelector("header").toggleAttribute("hidden",Fe==="title"),Fe==="school"){Te.innerHTML=Pb(),Te.querySelector("#lessonTopic").onchange=n=>{Vs=Number(n.target.value),Wn=!1,Pt=3,Oe("school")},Wn&&Pt<3&&(hd=setTimeout(()=>{Fe==="school"&&(Pt++,Pt===3&&(Wn=!1),Oe("school"))},4800));return}if(Fe==="title"){Te.innerHTML='<article class="opening"><img src="./assets/v08/bench.webp" alt="朝の光が差す工房の作業台"><section><small>色彩職人の街</small><h1>COLOR<br>ATELIER</h1><p>引っ越した朝、古い工房の郵便受けに『色彩通信』が届いた。隣のすみれ商会は、もう店先に新作を並べている。</p><p>「きみの一作目、どんな色になる？」</p>'+he("begin",D.round||D.draft?"つづきから　→":"ゲームスタート　→","primary")+he("lesson","デザイン学校の授業を見る","link")+"</section></article>";return}if(Fe==="map"){Te.innerHTML=Db();return}if(Fe==="finale"&&i?.complete){if(Te.innerHTML=Lb(i),rn("stage"),!D.reduced){for(let n=0;n<i.stars;n++)setTimeout(()=>{Rn===t&&!Te.classList.contains("instant")&&rn("star")},850+n*340);i.reward.length&&setTimeout(()=>{Rn===t&&!Te.classList.contains("instant")&&rn("unlock")},2300)}Qo();return}if(Fe==="home"||Fe==="catalog"){const n=mn(),s=an.filter(c=>D.owned.includes(c.id)),r=i?ef(D):n.evaluation?sc(s,(D.seriesSeed??0)+(D.freeRound??D.round)).slice(0,3).map(c=>c.id):vd(n,D.owned).map(c=>c.productId).filter(c=>D.owned.includes(c)).slice(0,3),a=[...new Set([...r,...s.map(c=>c.id)])].map(c=>({productId:c}));Te.innerHTML=(Fe==="catalog"?"":(i?"":'<section class="collectionLead"><img src="./assets/v08/shops.webp" alt=""><div><small>COLLECTION ATELIER</small><h2>五つの作品で、ひとつの展示会。</h2></div>'+he("map",D.stageRun&&!D.stageRun.complete?"コレクションを再開":"コレクションを始める","primary")+"</section>")+Rb(n)+(i?'<section class="exhibitTicket"><h2>'+xn(D).title+(i.receipts.length?"":"を開こう！")+"</h2>"+Jr(i)+"</section>":"")+(n.evaluation?'<section class="lookIdea"><img src="./assets/v09/looks/'+n.id+'.webp" alt="今号の流行色を使った型の作例"><div><b>工房のスタイル見本</b><p>'+(i?xn(D).decorationIdea??n.hint:n.hint)+"</p></div></section>":""))+'<div id="products" class="sectionTitle"><div><div class="eyebrow">PRODUCT CATALOG</div><h2>今季の商品型</h2></div><span class="badge">制作能力　'+(i?.n??ui(D))+' 個</span></div><div class="moldPicker"><label>仕入れ済みの型（'+s.length+'種）<select id="ownedMold">'+a.map(c=>'<option value="'+c.productId+'">'+Rt(c.productId).name+"</option>").join("")+"</select></label>"+he("startSelected","この型で制作","primary",!!Je())+'</div><div class="grid">'+a.map((c,l)=>{const d=Rt(c.productId),u=D.owned.includes(d.id);return'<article class="card"><div class="photo" style="--tint:'+["#efdfd7","#eee5cf","#dfe7df","#e5dddc","#e4e4d4"][l%5]+'"><img alt="'+d.name+'" src="'+Jo(d.id)+'"></div><div class="cardBody"><small>'+(r.includes(d.id)?"今季のおすすめ":"仕入れ済み")+"　·　"+n.colors.length+" 色</small><h3>"+d.name+'</h3><div class="row"><b>'+kt(d.price)+" G<small> / 個</small></b>"+he(u?"start/"+d.id:"molds",u?"制作する":"型を仕入れる","",u&&!!Je())+"</div></div></article>"}).join("")+"</div>";const o=Dt("#lookbook");o&&fh(o,n.colors.map(c=>c.hex),n.season);return}if(Fe==="mix"||Fe==="practice"){Ub();return}if(["assign","paint","ready"].includes(Fe)){await Bb(t);return}if(Fe==="sell"){await kb(t);return}if(Fe==="result"){const n=D.gallery.at(-1);Te.innerHTML=Ri("MARKET REPORT","販売の記録")+(i?En(Jr(i)+"<h2>"+kt(n.sold[0])+" / "+i.n+" 個　"+kt(i.receipts.at(-1).points)+" pt</h2><p>今回の売上　"+kt(n.revenue[0])+" G</p>"+(n.reaction?'<p class="buyerNote">お客さんの声　「'+n.comment+"」</p>":"")+he("nextWork",i.complete?"展示会の成果発表へ":"あと"+(5-i.receipts.length)+"作品　次へ","primary")):"")+'<div class="layout">'+En('<img class="productImg" src="'+n.image+'"><h2>'+Rt(n.product).name+"</h2><p>"+n.theme+" · 第 "+n.round+" 回</p>")+En((n.discovery?'<div class="discovery">'+ms([n.discovery.hex])+"<b> 隠れ流行を発見！</b><p>"+n.discovery.name+"の差し色と「"+n.discovery.harmony+"」の面積バランスが評判に。購入希望が大きく増えました。</p></div>":"")+"<h2>本日の売れ行き</h2><p>片付けの時間、すみれ商会の店主が声をかけてきた。<br>「"+(n.sold[0]>n.sold[1]?"今日はきみの店に先を越されたね。次の号でまた会おう。":n.sold[0]<n.sold[1]?"今度は裏側まで見せておくれ。次の作品も楽しみだ。":"今日は互角だね。次の季節は何色でくる？")+"」</p>"+[0,1].map(s=>'<div class="receipt"><b>'+(s?"すみれ商会":"あなたの工房")+"</b><p>"+n.sold[s]+" / "+n.n+" 個　"+kt(n.revenue[s])+" G"+(n.soldOut[s]?"　"+n.soldOut[s]+"秒で完売":"")+"</p></div>").join("")+(i&&n.reaction?"":"<p>「"+n.comment+"」</p>")+'<div class="actions">'+he("shop","仕入れへ","primary")+he("home","次の制作へ")+"</div>")+"</div>",i&&Qo();return}if(Fe==="gallery"){Te.innerHTML=Ri("COLLECTION","作品集")+(D.gallery.length?he("favoritesOnly",rs?"すべての作品を見る":"♥ お気に入りを見る"):"")+(rs&&!D.gallery.some(n=>n.favorite)?"<p>作品のハートを押すと、ここに並びます。</p>":"")+(D.gallery.length?'<div class="grid gallery">'+D.gallery.slice().reverse().map((n,s)=>rs&&!n.favorite?"":'<article class="card frame-'+(n.frame??"plain")+'"><img src="'+n.image+'"><div class="cardBody"><small>第 '+n.round+" 回　"+n.theme+"</small><h3>"+Rt(n.product).name+"</h3>"+(n.discovery?"隠れ流行発見 · "+n.discovery.name+"<br>":"")+n.sold[0]+" 個販売　"+kt(n.revenue[0])+" G"+he("favorite/"+(D.gallery.length-1-s),n.favorite?"♥ お気に入り":"♡ お気に入り")+(n.artwork?he("display/"+(D.gallery.length-1-s),"3Dで見る"):"")+"</div></article>").join("")+"</div>":En("<p>販売を終えた作品が、ここに並びます。</p>"+he("home","工房へ戻る","link")));return}if(Fe==="shop"){const n=Qi==="商品型"?an:Qi==="設備"?ea:Wr.filter(s=>s.groupName===Qi);Te.innerHTML=Ri("SUPPLY ROOM","工房の仕入れ")+'<div class="tray">'+["商品型","模様・スタンプ","質感・ラメ","設備"].map(s=>he("filter/"+s,s,s===Qi?"chosen":"")).join("")+'</div><div class="tiles">'+n.map(s=>{const r=D.owned.includes(s.id),a=s.unlockCost??s.price;let o=s.groupName??(s.group?"調合に使える顔料":s.category?"新しい商品の型":s.capacity?"固定生産数 "+s.capacity+" 個":"筆の投入量を細かく調整");const c=xs.find(d=>d.rewardIds.includes(s.id)),l=!Md(D,s.id);return l&&c&&(o="ST"+String(c.order).padStart(2,"0")+"の初回完成で獲得"),'<article class="item">'+(s.groupName?'<img alt="加工見本" src="./assets/decor/'+(s.toolId??s.id)+'.webp">':s.group?ms([Ii(Qr({[s.id]:1}))]):s.category?'<img src="'+Jo(s.id)+'">':"")+"<h3>"+(s.name||(s.capacity?"生産設備 "+s.id.slice(-1):"精密筆"))+"</h3><small>"+o+"</small><br>"+he("buy/"+s.id,r?"仕入れ済み":l?"未解放":kt(a)+" G で仕入れる","",r||l||D.wallet<a||s.requires?.some(d=>!D.owned.includes(d)))+"</article>"}).join("")+'</div><div class="actions">'+he("home","工房へ戻る")+"</div>";return}Fe==="settings"&&(Te.innerHTML=Ri("PREFERENCES","設定")+En('<label>BGMの音量　<input id="bgm" type="range" min="0" max="1" step=".05" value="'+(D.bgmVolume??.5)+'"></label>'+he("mute",D.mute?"音をオンにする":"ミュート")+'<label>効果音の音量　<input id="volume" type="range" min="0" max="1" step=".05" value="'+(D.seVolume??D.sound??.65)+'"></label><div class="actions">'+he("motion",D.reduced?"演出軽減：オン":"演出軽減：オフ")+he("quality",D.lowQuality?"3D画質：軽量":"3D画質：標準")+he("practice","筆を練習する")+he("redoWork","この作品を作り直す","",!D.draft)+he("redoStage","ステージ開始時に戻す","",!Vt(D)?.checkpoint||D.stageRun.complete)+he("reset","ゲーム全体を最初から","danger")+(D.pending?.awaitingOpening?he("backReveal","完成作品へ戻る"):he("home","工房へ戻る"))+"</div>"),Dt("#bgm").oninput=async n=>{D.bgmVolume=Number(n.target.value),nn.configure(D),await Ze()},Dt("#volume").onchange=async n=>{D.seVolume=Number(n.target.value),nn.configure(D),rn("finish"),await Ze()})}function hu(i){if(!i.wells){const e=i.extra?1:mn().colors.length;i.wells=Array.from({length:e},(t,n)=>({amounts:{},fixed:i.extra?null:i.colors[n]??null})),i.well=i.extra?0:Math.min(i.edit??i.colors.length,e-1),i.wells[i.well].amounts=i.amounts||{},delete i.amounts,delete i.edit}return i.wells}function Ei(i){const e=Object.values(i.amounts).reduce((s,r)=>s+r,0);if(!e)return i.fixed;const t=Qr(i.amounts,Je()?.mixVersion!==81);if(!i.fixed)return t;const n=s=>(1-s)**2/(2*Math.max(.001,s));return t.map((s,r)=>{const a=(20*n(i.fixed[r])+e*n(s))/(20+e);return 1/(1+a+Math.sqrt(a*a+2*a))})}function Ub(){const i=Je(),e=mn(),t=Fe==="practice",n=hu(i),s=i.well,r=n[s],a=i.extra||i.editInk!=null||t?1:Math.min(2,n.length),o=()=>Ei(r)?Ii(Ei(r)):"#f7f3e8",c=()=>n.filter(v=>Ei(v)).length>=a,l=!!Ei(r),d=v=>i.editInk!=null?i.inkLabels?.[i.editInk]??i.editInk+1:i.extra?Math.max(0,...i.inkLabels??i.colors.map((E,A)=>A+1))+1:v+1;Te.innerHTML=Ri("PIGMENT STUDIO",t?"筆の練習":e.name+"を調合")+'<div class="layout">'+En('<h2>調合台</h2><div class="tray wells">'+n.map((v,E)=>he("well/"+E,ms([Ei(v)?Ii(Ei(v)):"#f7f3e8"])+"パレット "+d(E),s===E?"chosen":"")).join("")+'</div><div class="mixDesk"><aside class="swatchRail" aria-label="今季の流行色"><b>流行色</b>'+e.colors.map(v=>'<div><i style="background:'+v.hex+'"></i><span>'+ic(v.hex)+"</span></div>").join("")+'</aside><div class="paper"><canvas id="paper"></canvas><span '+(l?"hidden":"")+">紙をなぞって顔料をのせる</span></div></div>")+En('<div class="eyebrow">PIGMENT TRAY</div><h2>顔料を選ぶ</h2><p class="hint">'+(r.fixed?"前の作品データに残っている色に顔料を足せます。":"紙をなぞると、選択中のパレットに顔料が加わります。")+'</p><div class="tray">'+$s.filter(v=>D.owned.includes(v.id)).map(v=>he("pig/"+v.id,ms([Ii(Qr({[v.id]:1},i.mixVersion!==81))])+v.name,i.pig===v.id?"chosen":"")).join("")+"</div>"+(D.owned.includes("precision_1")?he("fine",i.fine?"精密筆 · 少量ずつ":"通常筆 · 精密筆に切替"):"")+'<div class="actions">'+he("discard","パレット "+d(s)+" だけ破棄","",!l)+he("confirmColor",t?"練習を終える":i.extra?"この色を追加して塗装へ":i.editInk!=null?"色を更新して塗装へ":"調合した色で塗装へ","primary",!t&&!c())+"</div>"+(i.editInk!=null?he("cancelMix","変更せず戻る"):"")+(!t&&!i.extra&&a===2?'<p class="hint">2色から塗装できます。塗装中も選んだ色を調整できます。</p>':""))+"</div>",Ef(),i.editInk!=null&&(Te.querySelector(".workBar strong").textContent="再調色 · この色の塗装も更新"),r.fixed&&(Te.querySelector(".workBar strong").textContent="保存色に顔料を追加");const u=Dt("#paper"),h=u.getContext("2d");u.width=800,u.height=510,l&&(h.fillStyle=o(),h.beginPath(),h.ellipse(400,255,140,78,-.15,0,2*Math.PI),h.fill());let f=null,x,g=0;function m(v){const E=Object.values(r.amounts).reduce((A,T)=>A+T,0);r.amounts[i.pig]=(r.amounts[i.pig]||0)+Math.min(v,mt.brush.maxTick-E)}function p(v,E,A){const T=u.getBoundingClientRect(),C=[(v-T.left)*800/T.width,(E-T.top)*510/T.height],B=A?[(A[0]-T.left)*800/T.width,(A[1]-T.top)*510/T.height]:C,M=o();h.save(),h.globalCompositeOperation="source-atop",h.globalAlpha=.11,h.fillStyle=M,h.fillRect(0,0,u.width,u.height),h.restore(),h.lineCap="round",h.strokeStyle=M,h.lineWidth=42,h.beginPath(),h.moveTo(...B),h.lineTo(C[0]+.01,C[1]),h.stroke();for(let b=-3;b<=3;b++)h.strokeStyle=b%2?"#ffffff16":"#392b1910",h.lineWidth=1.4,h.beginPath(),h.moveTo(B[0],B[1]+b*5),h.lineTo(C[0],C[1]+b*5),h.stroke();Te.querySelector('[data-act="well/'+s+'"] i').style.setProperty("--c",M),Te.querySelector('[data-act="discard"]').disabled=!1,Dt(".paper span").hidden=!0,Dt('[data-act="confirmColor"]').disabled=!t&&!c()}const S=D.owned.includes("precision_1")&&i.fine?1:mt.brush.baseTick;u.onpointerdown=v=>{f===null&&(f=v.pointerId,u.setPointerCapture(f),x=[v.clientX,v.clientY],g=0,m(S),p(x[0],x[1],null),nn.startStroke("mix"))},u.onpointermove=v=>{if(f!==v.pointerId)return;const E=u.getBoundingClientRect();for(const A of v.getCoalescedEvents?.().length?v.getCoalescedEvents():[v]){const T=A.clientX,C=A.clientY;if(T<E.left||T>E.right||C<E.top||C>E.bottom){x=null;continue}if(x){g+=Math.hypot(T-x[0],C-x[1])*mt.brush.baseWidth/Math.min(E.width,E.height);const B=Math.floor(g/mt.brush.pixelsPerDose);B&&(m(B*S),g-=B*mt.brush.pixelsPerDose),p(T,C,x)}x=[T,C]}},u.onpointerup=u.onpointercancel=v=>{v.pointerId===f&&(f=null,nn.endStroke(),Ze())}}function ec(){const i=Je(),e=ss(),t=e.regions[tn],n=Sd(i.n??ui(D)),s=["未塗装","塗装中","仕上げ済み"];for(const[l,d]of e.regions.entries()){const u=pe.layers.get(d.id),h=Te.querySelector('[data-act="region/'+l+'"]');h.classList.toggle("chosen",l===tn),h.setAttribute("aria-pressed",String(l===tn)),h.querySelector("small").textContent=s[u.done?2:u.covered?1:0]}const r=Te.querySelector(".paintPicker select");r&&(r.value="region/"+tn),Dt("#selectedPart").textContent=t.name+"に使う色",Te.querySelectorAll('[data-act^="ink/"]').forEach((l,d)=>{l.classList.toggle("chosen",(i.ink??0)===d),l.setAttribute("aria-pressed",String((i.ink??0)===d))});const a=l=>{const d=pe.layers.get(l);return d.done?1:d.covered/Math.max(1,d.total)},o=Te.querySelector('[data-act="touchup"]'),c=a(t.id);if(o.hidden=c<=0||c>=1,n>=2){const d=e.regions.every(u=>pe.layers.get(u.id).done)?100:Math.min(99,Math.round(e.regions.reduce((u,h)=>u+h.area*a(h.id),0)*100));Dt("#coverage").textContent="全体の塗装率 "+d+"％"+(n>=3?"　／　"+t.name+" "+Math.round(100*a(t.id))+"％":"")}}async function Bb(i){const e=Je(),t=ss(),n=e.colors.map(Ii),s=Sd(e.n??ui(D));tn=Math.min(e.region??0,t.regions.length-1),Te.innerHTML=Ri("SPRAY STUDIO",t.name)+'<div class="studioBrief"><span>'+mn().name+"</span>"+ms(mn().colors.map(r=>r.hex))+'</div><div class="layout">'+En('<div class="stage"><canvas id="model"></canvas><i class="brushCircle" hidden></i></div><div class="tray">'+he("mode/paint","スプレー",Ci==="paint"?"chosen":"")+he("mode/rotate","回転",Ci==="rotate"?"chosen":"")+he("offset",D.cursorOffset?"指の上に照準":"指の位置に照準")+'</div><div class="brushRow"><b>筆幅</b>'+Object.entries({wide:"ワイド",normal:"通常",fine:"細口",edge:"塗り残し筆"}).map(([r,a])=>he("tool/"+r,a,(e.tool??"wide")===r?"chosen":"")).join("")+'</div><div class="brushRow"><b>仕上げ</b>'+Object.entries({0:"普通",1:"✧ 細粒ラメ",2:"パール",3:"大粒ラメ",7:"サテン",...Object.fromEntries(Wr.filter(r=>r.finish&&D.owned.includes(r.id)).map(r=>[r.finish,r.name])),...D.tools?.includes("pearl")?{2:"◯ パール"}:{}}).map(([r,a])=>he("finish/"+r,a,(e.finish??0)===Number(r)?"chosen":"")).join("")+('</div><div class="brushRow"><b>模様</b>'+Object.entries({dot:"● ドット",heart:"♥ ハート",star:"★ 星",stripe:"縞",ribbon:"リボン",...Object.fromEntries(Wr.filter(r=>!r.finish&&D.owned.includes(r.id)).map(r=>[r.toolId??r.id,r.name]))}).map(([r,a])=>he("tool/"+r,a,e.tool===r?"chosen":"")).join(""))+'</div><p class="hint">場所と色を選び、その場所の表面をなぞります。色を替えると、同じ場所に模様を重ねられます。2本指で回して裏側も確認。</p>')+En('<div class="eyebrow">'+mn().name+"　·　工房 Lv."+s+'</div><div class="partList" aria-label="塗る場所">'+t.regions.map((r,a)=>he("region/"+a,"<span>"+r.name+"<small></small></span>")).join("")+'</div><b id="selectedPart"></b><div class="tray">'+n.map((r,a)=>he("ink/"+a,ms([r])+"パレット "+(e.inkLabels?.[a]??a+1))).join("")+"</div>"+he("samples","仕上げ・模様の見本帳")+he("bucket","パーツ一括")+he("touchup","未塗装だけ埋める")+(s>=2?'<p id="coverage"></p>':'<p class="hint">工房Lv.2で全体の塗装率を表示</p>')+'<p class="hint">白い部分もそのまま販売します。制作数 '+(e.n??ui(D))+" 個</p>"+he("launch","作品を完成する","primary",!0)+he("remix","選んだ色を再調色")+he("focusPart","パーツを拡大")+(n.length<8?he("extra","もう1色調合する","link"):""))+"</div>";try{const r=Te.querySelector(".stage"),a=Te.querySelector(".partList"),o=Dt("#selectedPart"),c=o.nextElementSibling,l=document.createElement("div");l.className="paintChooser",l.append(a,o,c),r.after(l),Tf();const d=pe=new Tc(Dt("#model"),D.lowQuality);d.inks=n,d.ink=e.ink??0,e.view&&([d.angle,d.pitch,d.zoom]=e.view);const u=t.id==="mug"&&e.meshVersion!==8&&!e.workingPalette?.evaluation?{...t,assetPath:"assets/compat/mug/model.glb"}:t;if(await d.load(u,e.assign.map(h=>n[h]),!0,e.progress,e.assign),i!==Rn)return;d.region=t.regions[tn].id,d.mode=Ci,d.tool=e.tool??"wide",d.finish=e.finish??0,d.offset=!!D.cursorOffset,ec(),d.onChange=async()=>{e.progress=d.state(),e.view=[d.angle,d.pitch,d.focused?d.focusZoom:d.zoom],ec(),await Ze()},d.onStroke=h=>{if(!h){nn.endStroke();return}if(["dot","heart","star","flower","snow","ribbon","moon"].includes(d.tool)){rn("stamp");return}nn.startStroke("spray"),d.finish===1&&rn("glitter")},Te.querySelector('[data-act="launch"]').disabled=!1}catch{if(i!==Rn)return;Dt(".stage").innerHTML="<p>3Dを読み込めませんでした。</p>"+he("retry","再試行")}}function pd(i){const e=document.createElement("canvas");e.width=300,e.height=225;const t=e.getContext("2d"),n=Math.min(300/i.width,225/i.height);return t.drawImage(i,(300-i.width*n)/2,(225-i.height*n)/2,i.width*n,i.height*n),e.toDataURL("image/webp",.82)}async function Ob(){const i=Je(),e=ss(),t=mn(),n=i.n??ui(D),s=i.rival;pe.focused&&pe.focusPart(null);const r=pe.areas(e),a=i.legacyPalette?{...Gh(i.colors,i.assign,e,t),discovered:!1}:t.evaluation?_d(i.colors,r,t):bd(i.colors,r,e,t),o=[mt.saleUnitPrice,mt.saleUnitPrice],c=Wh(((Vt(D)?Js(D).seed:D.freeRound??D.round)+7)*104729,n,a.weight,s.weight,o),l=pe.zoom;pe.zoom=1,pe.draw();const d=pd(pe.canvas);pe.zoom=l,pe.draw();const u=document.createElement("canvas");u.style.cssText="width:400px;height:300px;position:fixed;left:-2000px",document.body.append(u);const h=new Tc(u,D.lowQuality);let f;try{await h.load(Rt(s.id),s.assign.map(g=>Ii(s.colors[g])),!1),f=pd(u)}finally{h.dispose(),u.remove()}const x=gh(a,r,t.colors.map(g=>ic(g.hex)));D.pending={...c,shopTier:D.stageRecords?.st06?2:D.stageRecords?.st03?1:0,reaction:x,evaluationVersion:t.evaluation??0,artwork:uu({...i,progress:pe.state()}),awaitingOpening:!0,runId:Vt(D)?.runId,roundIndex:Vt(D)?.receipts.length,theme:t.name,discovery:a.discovered?{name:t.hidden.name,hex:t.hidden.hex,harmony:t.harmony,ratio:t.featureRatio}:null,saleId:i.saleId,n,product:e.id,image:d,rivalImage:f,prices:o,comment:x?.text??(r.every(g=>g===0)?"白いままの一作だね。次はひと吹き、君の色を見せて。":a.c>.8?"表紙で見た色だ！　でも、その色をそこに置くのはきみらしいね。":"その模様、手で塗ったんだね。来季はどんな配色にするの？"),soldOut:[0,1].map(g=>c.sold[g]===n?c.events.filter(m=>m.actual===g).at(-1).time.toFixed(1):null)},await Ze(),Ac=1,Oe("reveal")}let tc=!1;async function kb(i){tc=!1;const e=D.pending,t=Vt(D);await Cb(Te,e,t?xn(D).title+"　作品 "+(t.receipts.length+1)+"/5":"色彩通りの販売会",{active:()=>i===Rn,skip:()=>tc,speed:()=>Ac,sound:rn,holdWidth:Qu[e.product]??34,end:async()=>{tf(D,e.saleId)&&(await Ze(),Oe("result"))}})}function Dr(i){const e=document.createElement("dialog");return e.className="resetDialog",e.innerHTML='<form method="dialog"><h2>やり直しの確認</h2><p></p><button autofocus value="cancel">キャンセル</button> <button value="ok">やり直す</button></form>',e.querySelector("p").textContent=i,document.body.append(e),e.showModal(),e.querySelector("button").focus(),new Promise(t=>e.addEventListener("close",()=>{const n=e.returnValue==="ok";e.remove(),t(n)},{once:!0}))}async function fu(i){const[e,t]=i.split("/");if(e==="samples"&&Fe==="paint"){th(Te);return}if(e==="favoritesOnly"){rs=!rs,Oe("gallery");return}if(e==="favorite"&&Fe==="gallery"&&D.gallery[Number(t)]){const n=D.gallery[Number(t)];if(n.favorite=!n.favorite,await Ze(),rs){Oe("gallery");return}const s=Te.querySelector('[data-act="favorite/'+t+'"]');s.textContent=n.favorite?"♥ お気に入り":"♡ お気に入り",s.setAttribute("aria-pressed",String(n.favorite));return}if(e==="display"&&D.gallery[Number(t)]?.artwork&&!D.pending){du=Number(t),Oe("display");return}if(e==="spin"){Xn=!Xn;const n=Te.querySelector('[data-act="spin"]');n.textContent=Xn?"回転を止める":"自動で回す",n.setAttribute("aria-pressed",String(Xn));return}if(e==="still"){Xn=!1;const n=Te.querySelector('[data-act="spin"]');n&&(n.textContent="自動で回す",n.setAttribute("aria-pressed","false")),Te.classList.add("instant");return}if(e==="openSale"&&D.pending?.awaitingOpening){D.pending.awaitingOpening=!1,await Ze(),Oe("sell");return}if(e==="mute"){D.mute=!D.mute,nn.configure(D),await Ze(),Oe("settings");return}if(e==="bucket"&&Fe==="paint"&&pe?.model){if(pe.layers.get(pe.region).covered&&!confirm(ss().regions[tn].name+"の塗装をすべて上書きしますか？"))return;pe.fillPart(),rn("fill"),await pe.onChange();return}if(e==="offset"&&pe){D.cursorOffset=!D.cursorOffset,pe.offset=D.cursorOffset,Te.querySelector('[data-act="offset"]').textContent=D.cursorOffset?"指の上に照準":"指の位置に照準",await Ze();return}if(e==="finish"&&pe){Je().finish=Number(t),pe.finish=Je().finish,Te.querySelectorAll('[data-act^="finish/"]').forEach(n=>n.classList.toggle("chosen",n.dataset.act===i)),await Ze();return}if(e==="instant"){Te.classList.add("instant"),Qo();return}if(e==="map"){D.pending||Oe("map");return}if(e==="repeat"&&D.stageRun?.complete){kc(D,t,D.stageRun.seed,D.stageRun.rounds,D.stageRun.n,D.stageRun.balanceVersion)&&(await Ze(),Oe("home"));return}if(e==="stage"){kc(D,t)&&(await Ze(),Oe("home"));return}if(e==="free"||e==="continue"){no(D,e==="free"?"free":"collection")&&(await Ze(),Oe("home"));return}if(e==="abandon"){!D.pending&&confirm("この5作品の挑戦を終了しますか？ 確定した売上と作品は残ります。")&&(Vt(D)&&(D.draft=null),D.parked&&delete D.parked.collection,D.stageRun=null,no(D,"free"),await Ze(),Oe("map"));return}if(e==="nextWork"){Oe(Vt(D)?.complete?"finale":"home");return}if(["home","shop","gallery","settings"].includes(e)){(!D.pending||e==="settings"&&D.pending.awaitingOpening)&&Oe(e);return}if(e==="begin"){D.started=!0,await Ze(),Oe("home");return}if(e==="focusPart"&&pe?.model){pe.focusPart(pe.focused?null:pe.region),Te.querySelector('[data-act="focusPart"]').textContent=pe.focused?"全体を見る":"パーツを拡大";return}if(e==="cancelMix"&&Je()?.editInk!=null){delete Je().editInk,delete Je().wells,delete Je().well,Je().step="paint",await Ze(),Oe("paint");return}if(e==="remix"&&pe?.model){const n=Je(),s=n.ink??0;n.progress=pe.state(),n.view=[pe.angle,pe.pitch,pe.focused?pe.focusZoom:pe.zoom],n.editInk=s;const r=n.recipes?.[s];n.wells=[{amounts:{...r},fixed:n.recipeBases?.[s]??(r?null:n.colors[s])}],n.well=0,n.step="mix",await Ze(),Oe("mix");return}if(e==="extra"){pe&&(Je().view=[pe.angle,pe.pitch,pe.focused?pe.focusZoom:pe.zoom],Je().progress=pe.state()),Je().step="mix",Je().extra=!0,Je().amounts={},await Ze(),Oe("mix");return}if(e==="touchup"){const n=ss().regions[tn].id,s=pe.layers.get(n);s.covered>0&&s.covered<s.total&&(pe.fillGaps(n),pe.draw(),await pe.onChange());return}if(e==="retry"){Oe(Fe);return}if(e==="lesson"){Vs=Math.max(0,Hr.findIndex(n=>n[0]===(Vt(D)?xn(D).lesson:""))),ud=Fe,Pt=0,Wn=!1,Oe("school");return}if(Fe==="school"&&e.startsWith("lesson")){if(e==="lessonEnd"){Wn=!1,Oe(ud);return}e==="lessonAuto"&&(Wn=!Wn),(e==="lessonNext"||e==="lessonPrev")&&(Wn=!1,Pt=Math.max(0,Math.min(3,Pt+(e==="lessonNext"?1:-1)))),Oe("school");return}if(e==="startSelected"&&Dt("#ownedMold")){await fu("start/"+Dt("#ownedMold").value);return}if(e==="choose"){Oe("catalog");return}if(e==="molds"){Qi="商品型",Oe("shop");return}if(e==="redoWork"&&D.draft&&(!D.pending||D.pending.awaitingOpening)&&await Dr("この未販売作品の色と塗装を消して、同じ型で混色から始めますか？")){const n=D.draft;D.pending=null,D.draft={id:n.id,n:n.n,rival:n.rival,mixVersion:81,meshVersion:8,workingPalette:mn(),saleId:n.saleId,editionVersion:3,paintVersion:2,step:"mix",pig:"white",colors:[],assign:[],amounts:{},progress:{}},await Ze(),Oe("mix");return}if(e==="redoStage"&&Vt(D)?.checkpoint&&!D.pending&&!D.stageRun.complete&&await Dr("今回の展示での作品・売上と、展示開始後の仕入れを取り消します。フリー制作の販売記録は残ります。戻しますか？")){const n=D.stageRun,s=n.checkpoint,r=new Set(n.receipts.map(c=>c.galleryIndex)),a=new Set(n.receipts.map(c=>c.saleId)),o=D.gallery.slice(s.galleryCount??s.round).filter((c,l)=>!r.has((s.galleryCount??s.round)+l));D.wallet=s.wallet+o.reduce((c,l)=>c+l.revenue[0],0),D.owned=s.owned.slice(),D.tools=s.tools.slice(),D.catalog=s.catalog.slice(),D.gallery=D.gallery.filter((c,l)=>!r.has(l)),D.receipts=D.receipts.filter(c=>!a.has(c)),D.round-=r.size,n.receipts=[],D.draft=null,await Ze(),Oe("home");return}if(e==="backReveal"&&D.pending?.awaitingOpening){Oe("reveal");return}if(e==="resume"){Oe(Je().step);return}if(e==="start"){const n=Vt(D);if(Je()||!an.some(s=>s.id===t)||!D.owned.includes(t)||n?.complete)return;D.draft={mixVersion:81,meshVersion:8,workingPalette:mn(),editionVersion:3,paintVersion:2,saleId:xd(),n:n?.n??ui(D),id:t,step:"mix",colors:[],amounts:{},pig:"white",assign:[],progress:{},rival:n?Oc(Js(D).seed,n.n,[],mn(),[t]):Oc(D.freeRound??D.round,ui(D),D.owned,mn(),[t])},tn=0,Ci="paint",await Ze(),Oe("mix");return}if(e==="fine"){Je().fine=!Je().fine,await Ze(),Oe(Fe==="practice"?"practice":"mix");return}if(e==="well"){const n=Je();n.well=Number(t),await Ze(),Oe(Fe);return}if(e==="pig"){Je().pig=t,rn("pigment"),document.querySelectorAll('[data-act^="pig/"]').forEach(n=>n.classList.toggle("chosen",n.dataset.act===i)),await Ze();return}if(e==="discard"){const n=Je(),s=n.well;if(!confirm("選択中のパレットだけを空にしますか？"))return;n.wells[s]={amounts:{},fixed:null},await Ze(),Oe(Fe);return}if(e==="practice"){wc={mixVersion:81,colors:[],amounts:{},pig:"white"},Oe("practice");return}if(e==="quality"){D.lowQuality=!D.lowQuality,await Ze(),Oe("settings");return}if(e==="confirmColor"){if(Fe==="practice"){Oe("settings");return}const n=Je(),s=hu(n),r=s.map((a,o)=>({color:Ei(a),label:o+1})).filter(a=>a.color);if(r.length<(n.extra?1:Math.min(2,s.length)))return;n.recipes??=n.colors.map(()=>null),n.editInk!=null?(n.colors[n.editInk]=r[0].color,n.recipes[n.editInk]={...s[0].amounts},n.recipeBases??={},n.recipeBases[n.editInk]=s[0].fixed??null,delete n.editInk):n.extra?(n.recipes.push({...s[0].amounts}),n.inkLabels??=n.colors.map((a,o)=>o+1),n.inkLabels.push(Math.max(...n.inkLabels)+1),n.ink=n.colors.length,n.colors.push(r[0].color)):(n.recipes=r.map(a=>({...s[a.label-1].amounts})),n.recipeBases=r.map(a=>s[a.label-1].fixed??null),n.colors=r.map(a=>a.color),n.inkLabels=r.map(a=>a.label)),delete n.wells,delete n.well,delete n.extra,n.step="paint",await Ze(),Oe("paint");return}if(e==="region"||e==="ink"){if(!pe?.model)return;e==="region"?(tn=Number(t),pe.region=ss().regions[tn].id,pe.focused&&pe.focusPart(pe.region),Je().region=tn,await Ze()):(Je().ink=Number(t),pe.ink=Je().ink,await Ze()),ec();return}if(e==="tool"&&pe?.model){Je().tool=t,pe.tool=t,pe.mode=Ci="paint",await Ze();for(const n of Te.querySelectorAll('[data-act^="tool/"],[data-act^="mode/"]'))n.classList.toggle("chosen",n.dataset.act===i||n.dataset.act==="mode/paint");return}if(e==="mode"){Ci=t,pe.mode=Ci,Te.querySelectorAll('[data-act^="mode/"]').forEach(n=>n.classList.toggle("chosen",n.dataset.act===i));return}if(e==="launch"){Fe==="paint"&&pe?.model&&(Je().progress=pe.state(),pe.draw(),rn("finish"),await Ob());return}if(e==="speed"){Ac=Number(t),Te.querySelectorAll('[data-act^="speed/"]').forEach(n=>n.classList.toggle("chosen",n.dataset.act===i));return}if(e==="skip"){tc=!0;return}if(e==="filter"){Qi=t,Oe("shop");return}if(e==="buy"){confirm("この品を仕入れますか？")&&Xh(D,t)&&(await Ze(),rn("register"),Oe("shop"));return}if(e==="motion"){D.reduced=!D.reduced,await Ze(),Oe("settings");return}if(e==="reset"&&await Dr("作品集と工房の記録を消去しますか？")&&await Dr("すべての記録を消去して最初から始めますか？")){const n=Object.fromEntries(["sound","bgmVolume","seVolume","mute","cursorOffset","reduced","lowQuality"].filter(s=>s in D).map(s=>[s,D[s]]));D=Object.assign(eo(),n,{seriesSeed:crypto.getRandomValues(new Uint32Array(1))[0]}),await Ze(),Oe("title")}}document.addEventListener("click",async i=>{const e=i.target.closest("button");if(!e||!D||Qa||Cc)return;const t=e.dataset.act||(e.id==="brand"?"home":e.id==="settings"?"settings":"");if(t){nn.unlock(),["launch","pig","skip","tool","bucket"].includes(t.split("/")[0])||rn("tap"),Qa=!0;try{await fu(t)}catch(n){la(n)}finally{Qa=!1}}});Kh().then(async i=>{if(D=i,Yh(D),D.seriesSeed===void 0){for(const e of[D.draft,D.parked?.free])e&&!e.workingPalette&&!e.legacyPalette&&(e===D.parked?.free||!Vt(D))&&(e.workingPalette=Pi(D.freeRound??D.round));D.seriesSeed=crypto.getRandomValues(new Uint32Array(1))[0],D.basicGrants=an.filter(e=>e.starter&&!D.owned.includes(e.id)).map(e=>e.id),D.owned=[...new Set([...D.owned,...an.filter(e=>e.starter).map(e=>e.id)])],await Ze()}D.stageRecords?.st01&&!D.tools?.includes("pearl")&&(D.tools??=[],D.tools.push("pearl"),await Ze()),D.reduced??=matchMedia("(prefers-reduced-motion:reduce)").matches,Oe(D.pending?"sell":D.started?"home":"title")}).catch(la);"serviceWorker"in navigator&&navigator.serviceWorker.register("./sw.js").catch(console.error);
