{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const wb=s=>esc(s).replace(/、/g,'、<wbr>').replace(/「/g,'<wbr>「').replace(/・/g,'・<wbr>');

/* ===== データ ===== */
const SERVICES=[
  {n:'コーポレート<wbr>サイト制作',s:'会社の信頼と「らしさ」が伝わる、名刺以上の公式サイト。',d:'事業内容・強み・会社情報・お知らせ・お問い合わせまで、名刺以上に働くサイトに。採用ページやブログ機能の追加にも対応します。',t:['企業・法人','士業','工務店','クリニック']},
  {n:'LP制作',s:'1つの商品・サービスの申し込みに絞って設計する、売るためのページ。',d:'お客様の悩みから逆算した構成で、読み進めるほど申し込みたくなる流れをつくります。広告やSNSからの受け皿にも。',t:['新サービス','講座・スクール','キャンペーン']},
  {n:'採用サイト制作',s:'働く人の声と空気感を伝え、合う人からの応募を増やす。',d:'働く人の声や一日の流れで、会社の空気感を伝えます。合う人からの応募を増やし、ミスマッチを減らします。',t:['中途採用','新卒採用']},
  {n:'店舗・<wbr>サロンサイト制作',s:'予約・来店・体験申し込みにつながる、地域で選ばれるサイト。',d:'メニュー・料金・アクセス・予約導線をわかりやすく整理し、Googleマップや予約システム、Instagramとも連携します。',t:['美容サロン','飲食店','ジム・教室']},
  {n:'ホームページ<wbr>リニューアル',s:'今のサイトの課題を分析し、活かす部分と変える部分を見極めて刷新。',d:'今のサイトを無料で診断し、活かす部分と変える部分を整理。デザインだけでなく、導線と中身から見直します。',t:['無料診断つき']},
  {n:'運用・<wbr>集客サポート',s:'更新代行、SEO、SNS連携まで。公開後の「育てる」をお任せください。',d:'更新代行、SEOの改善、SNSとの連携、アクセスのレポートまで。公開後の「育てる」をお任せください。',t:['月額1万円〜']},
  {n:'SEO / AIO対策',s:'Google検索に加え、ChatGPTやGeminiなどのAI検索にも選ばれるサイトへ。',d:'キーワード設計とサイト内部の最適化で、Google検索からの集客を強化。AI検索で紹介されやすい情報設計にも対応します。',t:['検索集客','AI検索']},
  {n:'広告運用',s:'公開直後から、見込み客をサイトへ。',d:'Google・Yahoo!のリスティング広告や、InstagramなどのSNS広告を運用。数字を見ながら費用対効果を高めます。',t:['リスティング','SNS広告']}
];
const SVC_ICON=[
'<svg viewBox="0 0 32 32"><path d="M6 27V8l10-4 10 4v19M4 27h24M11 12h2M19 12h2M11 17h2M19 17h2M14 27v-5h4v5"/></svg>',
'<svg viewBox="0 0 32 32"><rect x="8" y="3" width="16" height="26" rx="2"/><path d="M12 9h8M12 13h6M16 18v6M13 21l3 3 3-3"/></svg>',
'<svg viewBox="0 0 32 32"><circle cx="13" cy="10" r="4"/><path d="M5 26c0-4.5 3.6-8 8-8s8 3.5 8 8M22 13l2 2 4-4"/></svg>',
'<svg viewBox="0 0 32 32"><path d="M5 12l2-6h18l2 6M5 12c0 2 1.8 3 3.7 3s3.6-1 3.6-3c0 2 1.7 3 3.7 3s3.6-1 3.6-3c0 2 1.8 3 3.7 3S27 14 27 12M7 15v12h18V15M13 27v-6h6v6"/></svg>',
'<svg viewBox="0 0 32 32"><path d="M26 13a10 10 0 0 0-18-4M6 19a10 10 0 0 0 18 4M8 4v5h5M24 28v-5h-5"/></svg>',
'<svg viewBox="0 0 32 32"><path d="M5 26h22M8 21l6-6 4 4 8-9M21 10h5v5"/></svg>',
'<svg viewBox="0 0 32 32"><circle cx="14" cy="14" r="8"/><path d="M20 20l7 7M24 4l1 3 3 1-3 1-1 3-1-3-3-1 3-1z"/></svg>',
'<svg viewBox="0 0 32 32"><path d="M5 13v6h4l10 6V7L9 13H5zM9 19l2 7h3M23 11c1.5 1.2 2.5 3 2.5 5s-1 3.8-2.5 5"/></svg>'
];
const PLANS=[
  {for:'まず1つを売りたい方に',n:'LP制作プラン',y:'10',u:'万円〜',d:'新しい商品・サービスの申し込みを集めたい方に。',pages:'1ページ',term:'2週間〜',l:['構成・原稿づくりのサポート','申し込みに特化したオリジナルデザイン','お問い合わせ・申し込みフォーム','スマホ・タブレット対応']},
  {for:'いちばん選ばれています',n:'コーポレートサイトプラン',y:'30',u:'万円〜',d:'信頼感を高め、問い合わせや採用につなげたい方に。',pages:'5〜8ページ程度',term:'1ヶ月〜',l:['競合調査・サイト設計','オリジナルデザイン（複数ページ）','お知らせ・ブログの更新機能','SEOの基本設定','お問い合わせフォーム・スマホ対応'],main:1},
  {for:'公開後も育てたい方に',n:'運用サポート',y:'1',u:'万円〜／月',d:'公開後の更新や改善をまるごと任せたい方に。',pages:'—',term:'月単位でご契約',l:['文章・画像の更新代行','サーバー・ドメイン管理','サイト保守・セキュリティ対策','アクセスのレポートと改善のご提案']}
];
const INCL=['ヒアリング・構成のご提案','オリジナルデザイン','スマホ・タブレット対応','SEOの基本設定','お問い合わせフォーム','公開作業'];
const VS=[['作って終わりで、公開後は放置','公開後も数字を見て、毎月直していく'],['見た目は整っているのに、問い合わせが来ない','見せ場の直後に、必ず次の行動を置く'],['名刺代わりの会社概要で止まっている','御社にしか言えない一言から設計する'],['高いのに、効果が見えない','料金と納期を、最初に全部出す']];
const REASONS=[
  {e:'01 HEARING',t:'寄り添いの<wbr>ホームページ制作',p:'「何を載せればいいかわからない」状態で大丈夫です。事業のこと、お客様のこと、これからやりたいこと。ヒアリングで引き出し、原稿の方向性までこちらで整理します。',m:'初回は30〜60分のオンラインヒアリング。強み・お客様・競合を一緒に言葉にし、原稿の骨組みまでこちらで用意します。'},
  {e:'02 LOGIC',t:'目的から<wbr>逆算した設計',p:'制作前にサイトの目的をすり合わせ、競合サイトと検索ニーズを調べたうえで、誰に・何を・どの順番で伝えるかを決めます。',m:'競合比較と検索キーワードの調査をもとに、ワイヤーフレーム（設計図）で伝える順番と導線を先に決めてからデザインに入ります。'},
  {e:'03 SUPPORT',t:'公開後も伴走する<wbr>運用サポート',p:'ホームページは作って終わりではなく、育てていくもの。更新・修正・SNSとの連携まで、公開後も対応します。',m:'月次のアクセスレポートで問い合わせ数の変化を確認し、改善の提案と更新を同じ担当が続けます。'}
];
const LOOP=[['戦略設計','目的とターゲットを決め、誰に・何を・どの順番で伝えるかを設計します。'],['デザイン','らしさを色・写真・言葉で形に。スマホでの見え方から整えます。'],['Web制作','表示が速く、更新しやすいサイトとして組み上げます。'],['SEO','検索される言葉から見出しと構成を決め、見つけてもらえる土台をつくります。'],['集客・分析','広告やSNSで人を呼び、どこで離脱しているかを数字で確かめます。'],['運用サポート','学びを次の戦略へ返し、公開後も伸び続けるサイトに育てます。']];
const STEPS=[['当日','フォームで依頼','URLと業種を<wbr>入れるだけ'],['3営業日以内','1枚目が届く','トップページを<wbr>まるごとお届け'],['気に入ったら','打ち合わせ','1枚目を見ながら<wbr>直す所を相談'],['2週間〜','制作','残りのページを<wbr>仕上げます'],['公開後','運用','数字を見ながら<wbr>育てます']];
const ILL=[
'<svg viewBox="0 0 56 40"><rect x="8" y="5" width="30" height="30" rx="4"/><path d="M14 13h12M14 20h18M14 27h10"/><path d="M38 24l10 4-4 2-2 4z"/></svg>',
'<svg viewBox="0 0 56 40"><path d="M10 16v19h36V16"/><path d="M10 16l18 12 18-12"/><rect x="16" y="5" width="24" height="16" rx="2"/><path d="M21 11h9M21 15h14"/></svg>',
'<svg viewBox="0 0 56 40"><path d="M7 7h26v16H17l-6 5v-5H7z"/><path d="M38 15h11v15h-3v5l-6-5H23v-3"/><path d="M13 13h14M13 18h9"/></svg>',
'<svg viewBox="0 0 56 40"><rect x="6" y="6" width="32" height="26" rx="3"/><path d="M6 12h32M12 19h10M12 25h14"/><path d="M50 10L36 32l-4 3 1-5 14-22z"/></svg>',
'<svg viewBox="0 0 56 40"><path d="M8 34h40"/><path d="M14 34V26M24 34V21M34 34V16M44 34V10"/><path d="M10 20l12-6 8 3 14-10M38 7h6v6"/></svg>'
];
const FAQ=[['相談や見積もりは<wbr>無料ですか？','はい、無料です。ご相談の段階で、今のサイトの気になる点や改善の方向性もお伝えします。'],['費用は<wbr>どれくらいかかりますか？','LPは10万円から、コーポレートサイトは30万円から、運用サポートは月額1万円からです。ページ数や内容に合わせてお見積もりします。'],['制作期間はどれくらいですか？','目安はLPで2週間〜、ホームページで1ヶ月〜です。お急ぎの場合は、LP最短1週間・ホームページ最短2週間のスピードプランもあります。'],['本当に、<wbr>依頼前に1枚目を<wbr>作ってもらえるのですか？','はい。お申し込みから3営業日以内に、トップページを1枚まるごと無料でお届けします。ていねいに作るため、受付は毎月10社までです。'],['文章や写真が<wbr>用意できていなくても<wbr>大丈夫ですか？','大丈夫です。ヒアリングをもとに原稿の方向性をこちらで整理し、写真の準備もご相談に乗ります。'],['スマホ対応は含まれていますか？','はい。すべてのプランでスマートフォン・タブレット表示に対応しています。'],['遠方でも依頼できますか？','オンラインで全国対応しています。打ち合わせから納品まで、来社不要で進められます。']];

/* ===== ホームの中身 ===== */
const card=w=>`<a class="card" href="#works"><img loading="lazy" src="${w.f}" alt="${esc(w.site)}のトップ画面"><div><span class="pill${w.g==='自社サービス'?' own':''}">${w.g==='自社サービス'?'自社サービス':esc(w.cat)}</span><b>${wb(w.title)}</b><span>${esc(w.tags)}</span></div></a>`;
const FEATURED=[0, 1, 8, 24, 12, 26, 32, 3, 41, 22, 18, 10];
$('#rail').innerHTML=FEATURED.map(i=>card(WORKS[i])).join('');
const rail=$('#rail');const by=d=>rail.scrollBy({left:d*(rail.querySelector('.card').offsetWidth+18),behavior:'smooth'});
$('#prev').onclick=()=>by(-1);$('#next').onclick=()=>by(1);
rail.addEventListener('keydown',e=>{if(e.key==='ArrowRight')by(1);if(e.key==='ArrowLeft')by(-1)});

const loop=$('#loop');
LOOP.forEach(([t],i)=>{const a=-Math.PI/2+i*Math.PI*2/6,b=document.createElement('button');b.type='button';b.textContent=t;b.style.left=(50+38*Math.cos(a))+'%';b.style.top=(50+38*Math.sin(a))+'%';b.onclick=()=>pickLoop(i,true);loop.appendChild(b)});
let loopI=0,loopUser=false;
function pickLoop(i,user){loopI=i;if(user)loopUser=true;[...loop.querySelectorAll('button')].forEach((b,j)=>b.setAttribute('aria-pressed',j===i));const n=LOOP[(i+1)%6][0];$('#stepbox').innerHTML=`<b>STEP ${i+1}　${LOOP[i][0]}</b><span>${LOOP[i][1]} → 次は「${n}」へ</span>`}
pickLoop(0);setInterval(()=>{if(!loopUser&&document.visibilityState==='visible')pickLoop((loopI+1)%6)},3200);

$('#vsList').innerHTML=VS.map(([a,b])=>`<div class="vrow reveal"><div class="no"><small>よくある制作</small>${wb(a)}</div><div class="ar" aria-hidden="true">→</div><div class="yes"><small>MIRAI LAB</small>${wb(b)}</div></div>`).join('');
$('#reasons').innerHTML=REASONS.map(r=>`<div class="reason"><em>${r.e}</em><h3>${r.t}</h3><p>${r.p}</p><details><summary>具体的な進め方 ＋</summary>${r.m}</details></div>`).join('');
$('#svcList').innerHTML=SERVICES.map((s,i)=>`<a href="#service"><i class="si" aria-hidden="true">${SVC_ICON[i]}</i><strong class="bn" aria-hidden="true">${String(i+1).padStart(2,'0')}</strong><em>SERVICE ${String(i+1).padStart(2,'0')}</em><b>${s.n}</b><span>${s.s}</span><u class="more2" aria-hidden="true">詳しく見る<i>→</i></u></a>`).join('');
const planHTML=p=>`<div class="plan${p.main?' main':''}"><span class="for">${p.for}</span><h3>${p.n}</h3><div class="yen">${p.y}<small>${p.u}</small></div><p style="margin:0;font-size:14px;opacity:.85">${p.d}</p><dl><dt>ページ数</dt><dd>${p.pages}</dd><dt>期間の目安</dt><dd>${p.term}</dd></dl><ul>${p.l.map(x=>`<li>${x}</li>`).join('')}</ul><a class="btn" href="#contact" data-talk>このプランで相談する</a></div>`;
$('#plans').innerHTML=PLANS.map(planHTML).join('');$('#plans2').innerHTML=PLANS.map(planHTML).join('');
$('#incl').innerHTML='<b>すべてのプランに含まれるもの</b>'+INCL.map(x=>`<span>${x}</span>`).join('');
$('#steps').innerHTML=STEPS.map(([t,b,s],i)=>`<div class="step"><em>${t}</em><b>${b}</b><span>${s}</span><div class="ill" aria-hidden="true">${ILL[i]}</div></div>`).join('');
$('#faq').innerHTML=FAQ.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('');

/* ===== サービスページ ===== */
const GOALS=[['商品・サービスを売りたい',0],['会社の信頼を高めたい',1],['予約・来店を増やしたい',1],['今のサイトを作り直したい',1],['公開後の更新を任せたい',2]];
const RECO=['1ページで申し込みまで導くLPがおすすめです。広告やSNSからの受け皿にもなります。','5〜8ページの公式サイトで、強み・実績・会社情報を整理するのがおすすめです。','更新と改善をまるごと任せられる運用サポートがおすすめです。'];
$('#goal').innerHTML=GOALS.map(([t],i)=>`<button type="button" aria-pressed="${i===0}">${t}</button>`).join('');
function showReco(i){const p=PLANS[GOALS[i][1]];$$('#goal button').forEach((b,j)=>b.setAttribute('aria-pressed',j===i));$('#reco').innerHTML=`<div><span class="label" style="margin:0">あなたへのおすすめ</span><h3 style="font-size:20px">${p.n}</h3></div><p style="margin:0;color:var(--sub)">${RECO[GOALS[i][1]]}</p><div class="yen">${p.y}<small style="font-size:15px">${p.u}</small></div>`}
$$('#goal button').forEach((b,i)=>b.onclick=()=>showReco(i));showReco(0);
$('#sdetail').innerHTML=SERVICES.map((s,i)=>`<div class="sd"><em>SERVICE ${String(i+1).padStart(2,'0')}</em><h3>${s.n}</h3><p>${s.d}</p><div class="tags">${s.t.map(x=>`<span>${x}</span>`).join('')}</div></div>`).join('');
const CMP=[['ページ数','1ページ','5〜8ページ程度','—'],['期間の目安','2週間〜','1ヶ月〜','月単位'],['オリジナルデザイン','○','○','—'],['競合調査・サイト設計','—','○','—'],['お知らせ・ブログ更新機能','—','○','—'],['SEOの基本設定','○','○','改善を継続'],['スマホ対応','○','○','○'],['更新代行・保守','—','—','○']];
$('#cmpBody').innerHTML=CMP.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('');
$('#opts').innerHTML=[['スピードプラン LP（最短1週間）','＋5万円'],['スピードプラン HP（最短2週間）','＋10万円'],['ページの追加','別途お見積もり'],['採用ページ・ブログ機能の追加','別途お見積もり'],['原稿作成・写真撮影','別途お見積もり'],['SEO / AIO対策（継続）','別途お見積もり'],['広告運用','別途お見積もり']].map(([a,b])=>`<div><span>${a}</span><b>${b}</b></div>`).join('');
$('#estimate').innerHTML=[['1','ヒアリング（無料）','目的・ターゲット・ご予算を伺います。'],['2','構成案とお見積もり（無料）','必要なページと機能を整理し、内訳つきでお出しします。'],['3','ご納得いただいてからご契約','内容と金額にご納得いただいてから制作を始めます。']].map(([n,t,p])=>`<div><em>${n}</em><h3>${t}</h3><p>${p}</p></div>`).join('');
$('#support').innerHTML=['サイト保守・セキュリティ','サーバー・ドメイン管理','文章・画像の更新代行','SEOの改善','SNSとの連携','アクセスのレポート'].map(x=>`<span>${x}</span>`).join('');

/* ===== 実績ページ ===== */
const CATS=['すべて','自社サービス','HP','LP','店舗サイト'];
$('#filter').innerHTML=CATS.map((c,i)=>`<button type="button" aria-pressed="${i===0}">${c}<span style="opacity:.6;margin-left:6px">${i===0?WORKS.length:WORKS.filter(w=>w.g===c).length}</span></button>`).join('');
function showWorks(c){$$('#filter button').forEach((b,i)=>b.setAttribute('aria-pressed',CATS[i]===c));const list=c==='すべて'?WORKS:WORKS.filter(w=>w.g===c);$('#grid').innerHTML=list.map(w=>`<article class="card"><img loading="lazy" src="${w.f}" alt="${esc(w.site)}のトップ画面"><div><span class="pill${w.g==='自社サービス'?' own':''}">${esc(w.kind==='自社サービス'?'自社サービス':w.cat)}</span><b>${wb(w.title)}</b><p>${wb(w.desc)}</p><span>${esc(w.tags)}</span></div></article>`).join('')}
$$('#filter button').forEach((b,i)=>b.onclick=()=>showWorks(CATS[i]));showWorks('すべて');

/* ===== 会社ページ ===== */
$('#policy').innerHTML=[['01','まず、とことん聞く','デザインの前に、事業とお客様のことを深く知る。それがいちばんの近道だと考えています。'],['02','成果から逆算してつくる','「きれい」で終わらせず、問い合わせや予約など、目的が達成される導線を設計します。'],['03','公開後も、一緒に育てる','サイトは公開してからが本番。数字を見ながら改善を続け、事業の成長まで伴走します。']].map(([n,t,p])=>`<div><em>${n}</em><h3>${t}</h3><p>${p}</p></div>`).join('');
$('#outline').innerHTML=[['会社名','En合同会社'],['代表','小山 大湖'],['設立','2021年11月'],['所在地','兵庫県西宮市田代町5-8-303'],['事業内容','ホームページ・LP制作／Web運用サポート／SNS運用代行／アプリ開発／AI導入支援'],['対応エリア','全国（オンライン対応）']].map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('');
$('#news').innerHTML=[['2026.11.11','お知らせ','「MIRAI LAB」のサービスサイトを公開しました'],['2026.11.04','セミナー','短期集中プログラム「ハイスピードクラス」を開講しました'],['2026.10.29','サービス','SNS運用代行サービスの名称を「社長の右腕」に一新しました'],['2026.08.24','サービス','企業向け「次世代リーダー育成プログラム」の開発をスタートしました'],['2025.04.01','サービス','AI導入支援・業務アプリ開発の提供を開始しました']].map(([d,c,t])=>`<div><time>${d}</time><span>${c}</span><p>${t}</p></div>`).join('');
$('#hist').innerHTML=[['2021.11','En合同会社を設立','兵庫県西宮市で創業。「縁には、未来を変える力がある。」を掲げてスタート。'],['2021.12','SNS運用代行サービスを開始','企業や店舗のSNS運用を、企画から撮影・編集まで一貫してサポート。'],['2022.04','SNS副業スクール「Tim」を開校','未経験からSNS運用代行を仕事にできるオンラインスクールを開始。'],['2023.06','大阪で月例セミナーをスタート','SNSマネタイズ・アルゴリズム・動画編集をテーマに定期開催。'],['2024.04','オンラインセミナーを毎週配信','全国どこからでも学べるよう、週1回の定期配信を開始。'],['2025.04','AI導入支援・アプリ開発を開始','業務の自動化や社内ツールの開発で、中小企業のAI活用を支援。'],['2026.08','次世代リーダー育成プログラムの開発','企業向けに、次のリーダーを育てる研修プログラムの開発をスタート。'],['2026.10','SNS運用代行を「社長の右腕」に刷新','BtoB向けのショート動画・トークリール制作に特化したサービスへ。'],['2026.11','「MIRAI LAB」をスタート','未来から逆算する「ホームページの研究所」として、制作サービスを開始。']].map(([d,t,s])=>`<div><time>${d}</time><b>${t}</b><span>${s}</span></div>`).join('');

/* ===== 下層の上部：流れる作品の帯 ===== */
{
  const by=n=>WORKS.findIndex(w=>w.site===n);
  const pick=names=>names.map(by).filter(i=>i>=0);
  const SETS={
    service:pick(['熱線 NETSUSEN','KURAS HOME & LIFE','みなそこ','ソラマド税理士事務所','SHIOSAI 27','スジミチ','HARBOR SMASH','Villa Lys','そよぎ電力','汐灯不動産','鎬精工','LINKRAY']),
    works:WORKS.map((w,i)=>i).filter(i=>WORKS[i].g!=='自社サービス').slice(0,15),
    company:pick(['Tim 公式サイト','社長の右腕','ヒトフサ農園','OKIBI & Co.','こもれび動物病院','SUBERU','千代乃園','NUKITO','ITOIRO']),
    contact:pick(['Lueur facial atelier','こもれび動物病院','ゆきの牧場ジェラート','NOGIKU','畝茶 UNE CHA','Kumiki Systems','葉音ガーデンハウス','ころぼっとラボ','ミナトアルキ神戸'])
  };
  $$('.fcols').forEach(el=>{
    const ids=SETS[el.dataset.set]||[];const cols=[[],[],[]];ids.forEach((id,i)=>cols[i%3].push(id));
    el.innerHTML=cols.map(c=>{const imgs=c.map(i=>`<img src="${WORKS[i].f}" alt="" loading="lazy">`).join('');return `<div class="fcol">${imgs}${imgs}</div>`}).join('');
  });
  $$('.ph').forEach(el=>{const t=el.querySelector('.en').textContent.split(' ')[0];const b=el.querySelector('.bigt');if(b)b.textContent=(t+'  ').repeat(6)});
}
$$('[data-cta]').forEach(el=>el.replaceWith($('#ctaTpl').content.cloneNode(true)));
const BGW=WORKS.filter(w=>w.g!=='自社サービス').slice(0,20);
$$('.cta-bg').forEach(el=>el.innerHTML=BGW.map(w=>`<img loading="lazy" src="${w.f}" alt="">`).join(''));

/* ===== お問い合わせ ===== */
const TOPICS={first:['トップページを1枚見てみたい','今のサイトを作り直したい','新しくサイトを作りたい'],talk:['ホームページ制作','LP制作','リニューアル','運用・集客','料金を知りたい','その他']};
let mode='first',topic='';
function setMode(m){mode=m;topic='';$$('.tabs button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.mode===m));$('#topics').innerHTML=TOPICS[m].map(t=>`<button type="button" aria-pressed="false">${t}</button>`).join('');$$('#topics button').forEach(b=>b.onclick=()=>{topic=b.textContent;$$('#topics button').forEach(x=>x.setAttribute('aria-pressed',x===b));$('#eTopic').textContent=''});$('#sendBtn').textContent=m==='first'?'1枚目を依頼する（無料）':'この内容で相談する（無料）';$('#form2').classList.remove('sent')}
$$('.tabs button').forEach(b=>b.onclick=()=>setMode(b.dataset.mode));setMode('first');
document.addEventListener('click',e=>{const a=e.target.closest('[data-first],[data-talk]');if(a)setMode(a.hasAttribute('data-talk')?'talk':'first')});
$('#form2').addEventListener('submit',e=>{e.preventDefault();let ok=true;
  const name=$('#c-name').value.trim(),mail=$('#c-mail').value.trim();
  $('#eTopic').textContent=topic?'':'ご相談内容を1つ選んでください';if(!topic)ok=false;
  $('#eName').textContent=name?'':'お名前を入力してください';if(!name)ok=false;
  const mOk=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail);$('#eMail').textContent=mOk?'':'メールアドレスの形を確認してください';if(!mOk)ok=false;
  if(!ok)return;
  $('#doneMsg').innerHTML=mode==='first'?`${esc(name)}様、受け付けました。<br>3営業日以内に、御社のトップページ（1枚目）をメールでお届けします。`:`${esc(name)}様、ご相談を受け付けました。<br>1営業日以内に、オンライン相談の日程をメールでご連絡します。`;
  $('#form2').classList.add('sent');
});
$('#after').innerHTML=[['1','フォーム送信','1分ほどで完了します。'],['2','日程のご連絡','1営業日以内にメールでご連絡します。'],['3','オンラインで無料相談','30〜60分。目的と課題を伺います。']].map(([n,t,p])=>`<div><em>${n}</em><h3>${t}</h3><p>${p}</p></div>`).join('');

/* ===== 行末の取り残し対策：最後の行が短いときは、直前の言葉ごと次の行へ送る ===== */
function fixOrphans(){
  const els=document.querySelectorAll('.page.on p,.page.on h1,.page.on h2,.page.on h3,.page.on .card b,.page.on summary,.page.on li,.page.on .step span,.page.on .fact span,.page.on .svc span,.page.on dd,.cta p,.cta h2,footer p');
  for(const el of els){
    if(!el.offsetParent||el.dataset.of)continue;
    const r=document.createRange();r.selectNodeContents(el);const rects=[...r.getClientRects()].filter(x=>x.width>0);
    if(rects.length<2)continue;
    const tops=[...new Set(rects.map(x=>Math.round(x.top/4)))];if(tops.length<2)continue;
    const lastTop=Math.max(...tops),w=rects.filter(x=>Math.round(x.top/4)===lastTop).reduce((s,x)=>s+x.width,0);
    const fs=parseFloat(getComputedStyle(el).fontSize);if(w>=fs*2.8)continue;
    // 最後の文字列ノードの末尾を、まとめて改行させない
    const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);let last=null;while(walker.nextNode()){if(walker.currentNode.textContent.trim())last=walker.currentNode}
    if(!last)continue;const t=last.textContent.replace(/\s+$/,'');const n=Math.min(t.length,6);if(n<3)continue;
    const span=document.createElement('span');span.style.whiteSpace='nowrap';span.textContent=t.slice(-n);
    last.textContent=t.slice(0,-n);last.after(span);el.dataset.of='1';
  }
}
let ofT;const runOF=()=>{clearTimeout(ofT);ofT=setTimeout(fixOrphans,350)};
addEventListener('load',runOF);addEventListener('resize',()=>{document.querySelectorAll('[data-of]').forEach(el=>{el.querySelectorAll('span[style*="nowrap"]').forEach(s=>s.replaceWith(s.textContent));el.normalize();delete el.dataset.of});runOF()});
addEventListener('hashchange',runOF);document.fonts&&document.fonts.ready.then(runOF);setTimeout(runOF,1200);

/* ===== メニュー ===== */
const drawer=$('#drawer');
$('#menuBtn').onclick=()=>drawer.classList.add('open');$('#menuClose').onclick=()=>drawer.classList.remove('open');
drawer.addEventListener('click',e=>{if(e.target===drawer||e.target.closest('a'))drawer.classList.remove('open')});

/* ===== ふわっと出す ===== */
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.15});
$$('.reveal').forEach(el=>io.observe(el));

/* ===== ページ切替（#top #service #works #company #contact） ===== */
const PAGES=['top','service','works','company','contact'];
const hd=$('#hd');let page='top';
function route(){const h=location.hash.slice(1);page=PAGES.includes(h)?h:'top';document.body.dataset.page=page;
  $$('.page').forEach(p=>p.classList.toggle('on',p.dataset.page===page));
  $$('[data-nav]').forEach(a=>a.dataset.nav===page?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  window.scrollTo(0,0);onScroll();
  document.title=({top:'MIRAI LAB｜ホームページ制作',service:'サービス・料金｜MIRAI LAB',works:'制作実績｜MIRAI LAB',company:'会社情報｜MIRAI LAB',contact:'無料相談・お問い合わせ｜MIRAI LAB'})[page];
}
const kv=$('#kv'),copy=$('#copy'),dim=$('#dim'),hint=$('#scrollHint'),win=$('#win');
let prog=0;const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),ease=t=>t*t*(3-2*t);
const ENS=$$('[data-en]');
function drift(){for(const el of ENS){if(!el.offsetParent)continue;const r=el.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)continue;el.style.setProperty('--sx',((r.top/innerHeight)-.5)*-60+'px')}}
function onScroll(){drift();
  if(page==='top'){const r=kv.getBoundingClientRect();prog=clamp(-r.top/(r.height-innerHeight));if(prog>.42)win.classList.add('in');hd.classList.toggle('solid',scrollY>innerHeight*1.15)}
  else hd.classList.add('solid');
}
addEventListener('scroll',onScroll,{passive:true});addEventListener('hashchange',route);route();

/* ===== オープニング（3案・確認期間中は毎回再生） ===== */
let intro=1,introMode='A'; // intro 0→1 で螺旋が回り込む
let introGrow=false;
function playOpening(mode){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  document.querySelector('.op')?.remove();
  introMode=mode;introGrow=mode==='B';intro=0;window.scrollTo(0,0);
  const op=document.createElement('div');op.className='op op'+mode;op.setAttribute('aria-hidden','true');
  if(mode==='A'){
    const w='MIRAI LAB'.split('').map((c,i)=>c===' '?'<span class="gap"></span>':`<span><i style="animation-delay:${i*60}ms">${c}</i></span>`).join('');
    op.innerHTML=`<div class="word">${w}</div><p class="tag">未来から逆算する、ホームページの研究所</p>`;
  }else if(mode==='B'){
    op.innerHTML=`<div class="card"><img src="${WORKS[2].f}" alt=""></div><p class="lbl">御社の1枚目<b>No.001</b></p>`;
  }else{
    op.innerHTML=`<div class="mk"><img src="img/logo-m.png" alt=""><b>MIRAI LAB</b><small>未来から逆算する、ホームページの研究所</small></div>`;
  }
  op.insertAdjacentHTML('beforeend','<button type="button" class="op-skip">スキップ</button>');
  document.body.appendChild(op);document.documentElement.style.overflow='hidden';
  const timers=[];const at=(ms,f)=>timers.push(setTimeout(f,ms));
  let started=false;
  const startHelix=()=>{if(started)return;started=true;const s=performance.now();(function g(){intro=Math.min(1,(performance.now()-s)/1700);if(intro<1)requestAnimationFrame(g)})()};
  const finish=()=>{document.documentElement.style.overflow='';op.remove()};
  if(mode==='A'){at(1500,()=>{op.classList.add('out','clear');startHelix()});at(2700,finish)}
  if(mode==='B'){
    const imgs=[13,24,12,32].map(i=>WORKS[i].f);let k=0;
    at(900,function sw(){op.classList.remove('flip');void op.offsetWidth;op.classList.add('flip');setTimeout(()=>{op.querySelector('img').src=imgs[k++%imgs.length]},130);if(k<4)timers.push(setTimeout(sw,260))});
    at(2050,()=>{op.classList.add('out','clear');startHelix()});at(3000,finish);
  }
  if(mode==='C'){at(1500,()=>{op.classList.add('out');startHelix()});at(2600,finish)}
  op.querySelector('.op-skip').onclick=()=>{timers.forEach(clearTimeout);startHelix();finish()};
}
{let seen=false;try{seen=sessionStorage.getItem('ml-op')==='1'}catch(e){}
 if(page==='top'&&!seen){playOpening('A');try{sessionStorage.setItem('ml-op','1')}catch(e){}}}

/* ===== 螺旋（実際の制作実績を貼る） ===== */
const stage=$('#stage');
if(window.THREE){
  const renderer=new THREE.WebGLRenderer({antialias:true,alpha:true});
  renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.outputEncoding=THREE.sRGBEncoding;
  stage.prepend(renderer.domElement);
  const scene=new THREE.Scene();scene.fog=new THREE.Fog(new THREE.Color('#ffffff'),11,26);
  const camera=new THREE.PerspectiveCamera(38,1,.1,100);
  const aniso=renderer.capabilities.getMaxAnisotropy(),loader=new THREE.TextureLoader();
  const count=24,R=7.2,turns=2.2,H=6.6,step=turns*Math.PI*2/count,arc=step-0.04,ph=R*arc*0.64;
  const ORDER0=[2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31];
  const helix=new THREE.Group(),refl=new THREE.Group();
  ORDER0.slice(0,count).forEach((wi,i)=>{
    const geo=new THREE.CylinderGeometry(R,R,ph,40,1,true,i*step,arc);
    const fm=new THREE.MeshBasicMaterial({color:0xdfe8f7,side:THREE.FrontSide}),bm=new THREE.MeshBasicMaterial({color:0xdfe8f7,side:THREE.BackSide});
    const rfm=new THREE.MeshBasicMaterial({color:0xdfe8f7,side:THREE.BackSide,transparent:true,opacity:.22}),rbm=new THREE.MeshBasicMaterial({color:0xdfe8f7,side:THREE.FrontSide,transparent:true,opacity:.22});
    loader.load(WORKS[wi].f,t=>{t.encoding=THREE.sRGBEncoding;t.anisotropy=aniso;fm.map=t;fm.color.set(0xffffff);fm.needsUpdate=true;rfm.map=t;rfm.color.set(0xffffff);rfm.needsUpdate=true;
      const m=t.clone();m.wrapS=THREE.RepeatWrapping;m.repeat.x=-1;m.offset.x=1;m.needsUpdate=true;bm.map=m;bm.color.set(0xffffff);bm.needsUpdate=true;rbm.map=m;rbm.color.set(0xffffff);rbm.needsUpdate=true});
    const g=new THREE.Group();g.add(new THREE.Mesh(geo,fm),new THREE.Mesh(geo,bm));g.position.y=i/(count-1)*H-H/2;helix.add(g);
    const rg=new THREE.Group();rg.add(new THREE.Mesh(geo,rfm),new THREE.Mesh(geo,rbm));rg.position.y=g.position.y;refl.add(rg);
  });
  const floorY=-H/2-ph/2-0.35;refl.scale.y=-1;refl.position.y=2*floorY;refl.visible=false;
  const tilt=new THREE.Group();tilt.rotation.z=-0.08;tilt.add(helix,refl);scene.add(tilt);
  function resize(){const w=stage.clientWidth,h=stage.clientHeight;if(!w)return;renderer.setSize(w,h,false);camera.aspect=w/h;camera.fov=w/h<1?62:40;camera.updateProjectionMatrix()}
  const ro=new ResizeObserver(resize);ro.observe(stage);resize();
  let smooth=0,mx=0,my=0;addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,look=new THREE.Vector3(0,.1,0);
  (function tick(){
    requestAnimationFrame(tick);if(page!=='top')return;
    smooth+=(prog-smooth)*.08;const p=ease(clamp(smooth/.8));
    const ie=1-Math.pow(1-intro,3);
    if(!reduce)helix.rotation.y+=0.0016+(1-ie)*0.06;
    refl.visible=false;const sc=introGrow?0.06+0.94*ie:1;tilt.scale.set(sc,sc,sc);
    const baseZ=camera.aspect<1?14.5:(camera.aspect<1.3?17:15.5);
    camera.position.set(mx*.9,1.3+p*16-my*.5+(1-ie)*6,baseZ*(1-p*.7)+(1-ie)*14);camera.lookAt(look);
    scene.fog.near=baseZ-5+p*4;scene.fog.far=baseZ+12+p*6;
    dim.style.opacity=clamp((smooth-.35)/.4);
    copy.style.transform=`translateY(${-smooth*22}vh)`;copy.style.opacity=1-clamp(smooth*2.4);copy.style.visibility=smooth>.45?'hidden':'visible';
    hint.style.opacity=1-clamp(smooth*5);
    renderer.render(scene,camera);
  })();
}
}
