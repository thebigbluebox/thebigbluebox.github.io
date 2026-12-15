var Ld=Object.defineProperty;var Dd=(i,e,t)=>e in i?Ld(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var H=(i,e,t)=>Dd(i,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const $e={width:160,height:144,scale:4},Id=24,Dr=1e3/Id,ca=[5,10,20,50,100],ha=[{small:1,big:2},{small:2,big:5},{small:5,big:10},{small:10,big:20},{small:25,big:50}],yi=[5,10,25,50,100],Ni=13,Ui=18,Oi=15,Fi=20,cr=3,Ma=5,gs=10,Va={speed:.35,gap:10,y:116},ii={screens:[{id:"loading",durationFrames:90},{id:"menu",durationFrames:0}],loadingLines:["BOOTING CASINO OS","CHECKING CARDS","READY"]},Nd=typeof document<"u"?document.getElementById("gameCanvas"):null,Ir=Nd;let Wa=null;Ir&&(Ir.width=$e.width*$e.scale,Ir.height=$e.height*$e.scale,Wa=Ir.getContext("2d"),Wa&&(Wa.imageSmoothingEnabled=!1));class Ud{constructor(){H(this,"width",$e.width);H(this,"height",$e.height);H(this,"pixels",new Uint8Array($e.width*$e.height))}clear(e=0){this.pixels.fill(e)}setPixel(e,t,n=1){const s=Math.floor(e),r=Math.floor(t);s>=0&&s<this.width&&r>=0&&r<this.height&&(this.pixels[r*this.width+s]=n)}getPixel(e,t){const n=Math.floor(e),s=Math.floor(t);return n>=0&&n<this.width&&s>=0&&s<this.height?this.pixels[s*this.width+n]:0}fillRect(e,t,n,s,r=1){const a=Math.floor(e),o=Math.floor(t),l=Math.floor(n),c=Math.floor(s),u=Math.max(0,a),d=Math.max(0,o),f=Math.min(this.width,a+l),p=Math.min(this.height,o+c);for(let g=d;g<p;g++){const v=g*this.width;for(let m=u;m<f;m++)this.pixels[v+m]=r}}fillRectDither(e,t,n,s,r=2,a=0){const o=Math.floor(e),l=Math.floor(t),c=Math.floor(n),u=Math.floor(s),d=Math.max(0,o),f=Math.max(0,l),p=Math.min(this.width,o+c),g=Math.min(this.height,l+u);for(let v=f;v<g;v++){const m=v*this.width;for(let _=d;_<p;_++)this.pixels[m+_]=_+v&1?a:r}}strokeRect(e,t,n,s,r=1){const a=Math.floor(e),o=Math.floor(t),l=Math.floor(n),c=Math.floor(s);for(let u=a;u<a+l;u++)this.setPixel(u,o,r),this.setPixel(u,o+c-1,r);for(let u=o;u<o+c;u++)this.setPixel(a,u,r),this.setPixel(a+l-1,u,r)}hLine(e,t,n,s=1){for(let r=0;r<n;r++)this.setPixel(e+r,t,s)}vLine(e,t,n,s=1){for(let r=0;r<n;r++)this.setPixel(e,t+r,s)}writeDMGShades(e){const t=this.pixels,n=t.length;for(let s=0;s<n;s++){const r=t[s];r===0?e[s]=0:r===1?e[s]=3:r===2?e[s]=1:e[s]=2}}}const ne=new Ud;function Od(...i){}let _s=[],Fo=0;const Bo=["I love building playful user experiences.","I enjoy turning complex systems into clean visuals.","I am a software developer who ships fast.","I care about craft and performance.","I like mixing design with engineering."];async function Fd(){try{const i=await fetch("/facts.json");if(!i.ok)throw new Error("Failed to load facts");const e=await i.json();_s=Array.isArray(e.facts)&&e.facts.length>0?e.facts:Bo}catch{_s=Bo}Fo=0}function Gl(){_s.length===0&&(_s=Bo);const i=_s[Fo%_s.length];return Fo+=1,i}const rn={betAmount:20,smallBlind:5,bigBlind:10,startingMoney:200},h={phase:"title",player:{name:"YOU",money:200,cards:[],bet:0,folded:!1,allIn:!1,lastAction:""},opponents:[{name:"MAX",style:"tight",money:200,cards:[],bet:0,folded:!1,allIn:!1,lastAction:""},{name:"VEX",style:"aggro",money:200,cards:[],bet:0,folded:!1,allIn:!1,lastAction:""},{name:"KAI",style:"loose",money:200,cards:[],bet:0,folded:!1,allIn:!1,lastAction:""}],communityCards:[],pot:0,currentBet:0,deck:[],selectedAction:0,message:"",messageTimer:0,animationFrame:0,configSelection:0,betOptionIndex:2,blindOptionIndex:2,showdownComplete:!1,showdownWinnerIndices:[],showdownHandName:"",dealerPosition:0,smallBlindPlayer:1,bigBlindPlayer:2,handNumber:1,raiseAmount:20,minRaise:20,maxRaise:200,hintMode:!1,pokerStreak:0,pokerTableChampion:!1,actionLog:[],gameSelectIndex:0,titleFlowIndex:0,titleFlowTimer:0,factMessage:"",factTimer:0,factNext:"none",pokerWins:0,blackjackWins:0,casinoWins:0,currentGame:"none",bjPlayerMoney:500,bjCurrentBet:0,bjBetOptionIndex:1,bjPlayerCards:[],bjHands:[],bjActiveHandIndex:0,bjDealerCards:[],bjDeck:[],bjShoeTotalCards:208,bjRunningCount:0,bjSelectedAction:0,bjInsuranceChoice:1,bjInsuranceBet:0,bjDealerRevealed:!1,bjRoundResult:"",bjHandsPlayed:0,bjHandsWon:0,bjStreak:0,bjBestStreak:0,bjCoachMode:!1,snakeBody:[],snakeDir:{x:1,y:0},snakeNextDir:{x:1,y:0},snakeFood:{x:0,y:0},snakeScore:0,snakeHighScore:0,snakeTick:0,snakeSpeed:6};window.__gameState=h;const Qh=[];let ko=!1;function Bd(i){Qh.push(i)}function Pa(i,e){if(!(i===ko&&!e)){ko=i;for(const t of Qh)t(i,e)}}function yr(){const i=document.getElementById("experience");if(!i)return;const e=i.querySelector(".experience-status"),t=h.casinoWins>=cr,n=h.casinoWins>=Ma,s=h.casinoWins>=gs,r=t&&n&&s;i.classList.toggle("unlocked",t),i.classList.toggle("locked",!t),i.classList.toggle("both-unlocked",r),i.querySelectorAll(".experience-block").forEach(l=>{const c=l.getAttribute("data-unlock");c==="linkedin"?(l.classList.toggle("unlocked",t),l.classList.toggle("locked",!t)):c==="resume"?(l.classList.toggle("unlocked",n),l.classList.toggle("locked",!n)):c==="photo"&&(l.classList.toggle("unlocked",s),l.classList.toggle("locked",!s))}),e&&(e.textContent=`Win ${cr} rounds to unlock LinkedIn, ${Ma} rounds to unlock the resume, and ${gs} rounds for the photo. (${h.casinoWins}/${gs})`);const o=document.getElementById("rewardsBadge");o&&(o.textContent=`${h.casinoWins}/${gs}`)}function zl(){sessionStorage.setItem("casinoWins",String(h.casinoWins||0)),sessionStorage.setItem("pokerWins",String(h.pokerWins||0)),sessionStorage.setItem("blackjackWins",String(h.blackjackWins||0))}function kd(){const i=Number.parseInt(sessionStorage.getItem("casinoWins")||"",10),e=Number.parseInt(sessionStorage.getItem("pokerWins")||"",10),t=Number.parseInt(sessionStorage.getItem("blackjackWins")||"",10);h.casinoWins=Number.isFinite(i)?i:0,h.pokerWins=Number.isFinite(e)?e:0,h.blackjackWins=Number.isFinite(t)?t:0,yr(),h.casinoWins>=Ma?Pa(!0,!0):ko=!1}function Hd(){h.casinoWins=0,h.pokerWins=0,h.blackjackWins=0,sessionStorage.removeItem("casinoWins"),sessionStorage.removeItem("pokerWins"),sessionStorage.removeItem("blackjackWins"),yr(),Pa(!1,!1)}function La(i){return i==="poker"?h.pokerWins+=1:h.blackjackWins+=1,h.casinoWins+=1,zl(),Od("Win recorded",{source:i,casinoWins:h.casinoWins}),yr(),h.casinoWins>=Ma?(Pa(!0,!1),"resume"):h.casinoWins>=cr?"linkedin":"none"}function Gd(){const i=document.getElementById("resetProgress");i&&i.addEventListener("click",()=>{Hd()})}function zd(){const i=document.getElementById("skipUnlocks");i&&i.addEventListener("click",()=>{h.casinoWins=gs,h.pokerWins=cr,h.blackjackWins=Math.max(gs-cr,0),zl(),yr(),Pa(!0,!1)})}let Ji=null,eu=!1;function Vd(i){eu=i}function Wd(){if(eu||typeof window>"u")return null;const i=window.AudioContext||window.webkitAudioContext;if(!i)return null;if(!Ji)try{Ji=new i}catch{return null}return Ji.state==="suspended"&&Ji.resume().catch(()=>{}),Ji.state==="running"?Ji:null}function Dn(i,e,t="square",n=.055,s=0,r){const a=Wd();if(!a)return;const o=a.currentTime+s,l=a.createOscillator(),c=a.createGain();l.type=t,l.frequency.setValueAtTime(i,o),r!==void 0&&l.frequency.exponentialRampToValueAtTime(r,o+e),c.gain.setValueAtTime(5e-4,o),c.gain.linearRampToValueAtTime(n,o+.008),c.gain.exponentialRampToValueAtTime(5e-4,o+e),l.connect(c),c.connect(a.destination),l.start(o),l.stop(o+e+.01)}function oi(){Dn(540,.045,"triangle",.06,0,190)}function Xi(){Dn(1320,.04,"square",.035,0,1760)}function ws(){Dn(523.25,.08,"square",.05,0),Dn(659.25,.08,"square",.05,.08),Dn(783.99,.08,"square",.05,.16),Dn(1046.5,.22,"square",.055,.24)}function Pi(){Dn(260,.11,"square",.05,0,210),Dn(185,.18,"square",.05,.11,130)}function Wt(){Dn(880,.03,"square",.03)}function Xd(){Dn(320,.055,"triangle",.09,0,95),Dn(480,.04,"triangle",.06,.05,160)}const Yd=["♠","♥","♦","♣"],qd=["2","3","4","5","6","7","8","9","10","J","Q","K","A"],tu=1e6;function nu(){const i=[];for(const e of Yd)for(const t of qd)i.push({suit:e,value:t});return iu(i)}function iu(i){const e=[...i];for(let t=e.length-1;t>0;t--){const n=Math.floor(Math.random()*(t+1));[e[t],e[n]]=[e[n],e[t]]}return e}function hr(i){return{2:2,3:3,4:4,5:5,6:6,7:7,8:8,9:9,10:10,J:11,Q:12,K:13,A:14}[i]}function Zn(i,e){const t=e[0]??0,n=e[1]??0,s=e[2]??0,r=e[3]??0,a=e[4]??0;return i*tu+t*50625+n*3375+s*225+r*15+a}function Ec(i){if(i.length<5)return 0;for(let e=0;e<=i.length-5;e++)if(i[e]-i[e+4]===4)return i[e];return i.includes(14)&&i.includes(5)&&i.includes(4)&&i.includes(3)&&i.includes(2)?5:0}function Da(i,e){if(i.length<2)return 0;const t=h.communityCards,n=[...i,...t],s=n.map(g=>hr(g.value)).sort((g,v)=>v-g),r=[...new Set(s)],a=new Map;for(const g of s)a.set(g,(a.get(g)??0)+1);const o=[],l=[],c=[];for(const[g,v]of a.entries())v===4?o.push(g):v===3?l.push(g):v===2&&c.push(g);o.sort((g,v)=>v-g),l.sort((g,v)=>v-g),c.sort((g,v)=>v-g);const u=new Map;for(const g of n){const v=u.get(g.suit)??[];v.push(hr(g.value)),u.set(g.suit,v)}let d=null,f=0;for(const g of u.values())if(g.length>=5){g.sort((m,_)=>_-m);const v=Ec([...new Set(g)]);v>f&&(f=v),(!d||g[0]>d[0])&&(d=g)}if(f>0)return Zn(f===14?9:8,[f]);if(o.length>0){const g=o[0],v=s.find(m=>m!==g)??0;return Zn(7,[g,v])}if(l.length>0&&(c.length>0||l.length>=2)){const g=l[0],v=l.length>=2?l[1]:c[0];return Zn(6,[g,v])}if(d)return Zn(5,d.slice(0,5));const p=Ec(r);if(p>0)return Zn(4,[p]);if(l.length>0){const g=l[0],v=s.filter(m=>m!==g).slice(0,2);return Zn(3,[g,...v])}if(c.length>=2){const[g,v]=c,m=s.find(_=>_!==g&&_!==v)??0;return Zn(2,[g,v,m])}if(c.length===1){const g=c[0],v=s.filter(m=>m!==g).slice(0,3);return Zn(1,[g,...v])}return Zn(0,s.slice(0,5))}function Ia(i){return Math.floor(i/tu)}function Kd(i){switch(Ia(i)){case 9:return"ROYAL FLUSH";case 8:return"STRT FLUSH";case 7:return"FOUR OF KIND";case 6:return"FULL HOUSE";case 5:return"FLUSH";case 4:return"STRAIGHT";case 3:return"THREE OF KND";case 2:return"TWO PAIR";case 1:return"ONE PAIR";default:return"HIGH CARD"}}function jd(i){switch(Ia(i)){case 9:return"ROYAL!";case 8:return"STR FLSH";case 7:return"QUADS!";case 6:return"FULL HS";case 5:return"FLUSH";case 4:return"STRAIGHT";case 3:return"TRIPS";case 2:return"2 PAIR";case 1:return"PAIR";default:return"HIGH"}}function Vl(i,e){if(e.length<3||e.length>=5)return{flushDraw:!1,straightDraw:!1,outs:0};const t=[...i,...e],n=new Map;for(const l of t)n.set(l.suit,(n.get(l.suit)??0)+1);const s=[...n.values()].some(l=>l===4),r=[...new Set(t.map(l=>hr(l.value)))].sort((l,c)=>l-c);let a=!1;for(let l=0;l<=r.length-4;l++)if(r[l+3]-r[l]===3&&r[l]>=2&&r[l+3]<=13){a=!0;break}const o=(s?9:0)+(a?8:0)-(s&&a?2:0);return{flushDraw:s,straightDraw:a,outs:o}}function su(i){if(i.length<2)return 0;const e=hr(i[0].value),t=hr(i[1].value),n=Math.max(e,t),s=Math.min(e,t),r=e===t,a=i[0].suit===i[1].suit,o=n-s;if(r)return Math.min(1,.56+(n-2)/12*.44);let l=n/14*.42+s/14*.24;return a&&(l+=.08),o===1?l+=.07:o===2&&(l+=.04),n===14&&s>=10&&(l+=.14),Math.max(.1,Math.min(.92,l))}function Wl(){return[h.player,...h.opponents]}function ru(){return Wl().filter(i=>!i.folded&&i.cards.length===2)}function Zd(){if(h.deck=nu(),h.communityCards=[],h.pot=0,h.showdownWinnerIndices=[],h.showdownHandName="",h.showdownComplete=!1,h.pokerTableChampion=!1,h.actionLog=[],h.opponents.filter(l=>l.money>0).length===0)for(const l of h.opponents)l.money=rn.startingMoney;h.player.cards=[h.deck.pop(),h.deck.pop()],h.player.folded=!1,h.player.allIn=!1,h.player.bet=0,h.player.lastAction="";for(const l of h.opponents)l.bet=0,l.allIn=!1,l.money>0?(l.cards=[h.deck.pop(),h.deck.pop()],l.folded=!1,l.lastAction=""):(l.cards=[],l.folded=!0,l.lastAction="OUT");const e=Wl(),t=l=>{for(let c=1;c<=4;c++){const u=(l+c)%4;if(e[u].money>0)return u}return l},n=t(h.dealerPosition),s=t(n);h.smallBlindPlayer=n,h.bigBlindPlayer=s;const r=(l,c,u)=>{const d=e[l],f=Math.min(c,d.money);d.money-=f,d.bet=f,d.money===0&&(d.allIn=!0),d.lastAction=u,h.pot+=f;const p=l===0?"YOU":d.name??"CPU";return h.actionLog.push({player:p,action:u,detail:"$"+f}),f},a=r(n,rn.smallBlind,"SB"),o=r(s,rn.bigBlind,"BB");h.currentBet=Math.max(a,o),oi()}function $d(){const i=h.player.cards;if(i.length<2)return{action:"CHECK",reason:"NO CARDS",potOddsPct:0};const e=Math.max(0,h.currentBet-h.player.bet),t=e>0?Math.round(e/Math.max(1,h.pot+e)*100):0;if(h.communityCards.length===0){const a=su(i);return a>=.72?{action:"RAISE",reason:"TOP HAND!",potOddsPct:t}:a>=.54?{action:e>0?"CALL":"RAISE",reason:"SOLID HAND",potOddsPct:t}:e===0?{action:"CHECK",reason:"FREE FLOP",potOddsPct:t}:a>=.4&&t<=28?{action:"CALL",reason:`ODDS ${t}%`,potOddsPct:t}:{action:"FOLD",reason:"WEAK HAND",potOddsPct:t}}const n=Da(i),s=Ia(n),r=Vl(i,h.communityCards);if(s>=4)return{action:"RAISE",reason:"MONSTER!",potOddsPct:t};if(s>=2)return{action:"RAISE",reason:"VALUE BET",potOddsPct:t};if(s===1)return e===0?{action:"RAISE",reason:"BET PAIR",potOddsPct:t}:t<=35?{action:"CALL",reason:`PAIR ${t}%`,potOddsPct:t}:{action:"FOLD",reason:"HEAVY BET",potOddsPct:t};if(r.outs>=8){const a=r.flushDraw?"FLSH DRW":"STRT DRW";return e===0?{action:"CHECK",reason:a,potOddsPct:t}:t<=34?{action:"CALL",reason:`${a} OK`,potOddsPct:t}:{action:"FOLD",reason:"BAD ODDS",potOddsPct:t}}return e===0?{action:"CHECK",reason:"FREE CARD",potOddsPct:t}:{action:"FOLD",reason:`ODDS ${t}%`,potOddsPct:t}}function Jd(i){if(i.folded||i.allIn||i.money<=0||i.cards.length<2)return;const e=i.style??"tight",t=Math.max(0,h.currentBet-i.bet),n=t>0?t/Math.max(1,h.pot+t):0,s=h.communityCards.length===0;let r,a=!1;if(s)r=su(i.cards);else{const g=Da(i.cards),v=Ia(g);a=Vl(i.cards,h.communityCards).outs>=8,r=Math.min(.99,.14+v*.16+(a?.18:0))}const o=e==="tight"?.44:e==="aggro"?.34:.25,l=e==="tight"?.68:e==="aggro"?.56:.72,c=e==="aggro"?.24:e==="loose"?.08:.04,u=Math.random()<c&&t<=rn.betAmount,d=(r>=l||u)&&i.money>t+rn.smallBlind,f=t===0;if(d&&h.currentBet<rn.betAmount*3){const g=e==="aggro"?Math.max(rn.betAmount,Math.floor(h.pot*.5)):rn.betAmount,v=Math.min(g,i.money-t),m=t+v;i.money-=m,i.bet+=m,h.pot+=m,h.currentBet=Math.max(h.currentBet,i.bet),i.money===0&&(i.allIn=!0),i.lastAction=i.allIn?"ALL!":`+$${v}`,h.actionLog.push({player:i.name||"CPU",action:i.allIn?"ALL IN":"RAISE",detail:"$"+v});return}if(f){i.lastAction="CHK",h.actionLog.push({player:i.name||"CPU",action:"CHECK",detail:""});return}if(r+(a?.12:0)+(Math.random()-.5)*.1>=Math.max(o,n*1.15)){const g=Math.min(t,i.money);i.money-=g,i.bet+=g,h.pot+=g,i.money===0&&(i.allIn=!0),i.lastAction=i.allIn?"ALL!":"CAL",h.actionLog.push({player:i.name||"CPU",action:i.allIn?"ALL IN":"CALL",detail:"$"+g})}else i.folded=!0,i.lastAction="FOLD",h.actionLog.push({player:i.name||"CPU",action:"FOLD",detail:""})}function fs(){const i=Math.max(0,h.currentBet-h.player.bet),e=["FOLD"];return i>0?e.push(h.player.money<=i?"ALL IN":"CALL"):e.push("CHECK"),h.player.money>i&&e.push("RAISE"),e}function Qd(){const e=ru()[0];if(h.phase="showdown",h.showdownComplete=!0,e===h.player){h.player.money+=h.pot,h.showdownWinnerIndices=[0],h.showdownHandName="OPPS FOLDED",h.pokerStreak++;const t=La("poker");t==="resume"?h.message="RESUME UNLOCKED":t==="linkedin"?h.message="LINKEDIN UNLOCKED":h.message=`YOU WIN $${h.pot}!`,ws()}else if(e){const t=h.opponents.indexOf(e);e.money+=h.pot,h.showdownWinnerIndices=[t+1],h.showdownHandName="YOU FOLDED",h.pokerStreak=0,h.message=`${e.name} WINS $${h.pot}`,Pi()}h.messageTimer=140}function ef(i){if(h.phase!=="betting"||h.player.folded)return;const e=Math.max(0,h.currentBet-h.player.bet);switch(i){case"FOLD":h.player.folded=!0,h.player.lastAction="FOLD",h.message="YOU FOLD",h.actionLog.push({player:"YOU",action:"FOLD",detail:""}),tf();return;case"ALL IN":case"CALL":{const t=Math.min(e,h.player.money);h.player.money-=t,h.player.bet+=t,h.pot+=t,h.player.money===0&&(h.player.allIn=!0),h.player.lastAction=h.player.allIn?"ALL!":"CAL",h.actionLog.push({player:"YOU",action:h.player.allIn?"ALL IN":"CALL",detail:"$"+t}),Xi(),Xa();break}case"RAISE":{Yi();const t=Math.min(h.raiseAmount,Math.max(0,h.player.money-e)),n=e+t;if(n<=0)return;h.player.money-=n,h.player.bet+=n,h.pot+=n,h.currentBet=Math.max(h.currentBet,h.player.bet),h.player.money===0&&(h.player.allIn=!0),h.player.lastAction=h.player.allIn?"ALL!":`+$${t}`,h.actionLog.push({player:"YOU",action:h.player.allIn?"ALL IN":"RAISE",detail:"$"+t}),Xi(),Xa();break}case"CHECK":e===0&&(h.player.lastAction="CHK",h.actionLog.push({player:"YOU",action:"CHECK",detail:""}),Xa());break}}function Xa(){for(const n of h.opponents)!n.folded&&!n.allIn&&n.money>0&&Jd(n);if(ru().length<=1){Qd();return}if(!h.player.folded&&!h.player.allIn&&h.currentBet>h.player.bet){h.phase="betting",Yi(),h.selectedAction=1;return}const e=!h.player.allIn&&h.opponents.some(n=>!n.folded&&!n.allIn&&n.money>0),t=()=>h.communityCards.length===0?(h.communityCards.push(h.deck.pop(),h.deck.pop(),h.deck.pop()),h.actionLog.push({player:"---",action:"FLOP",detail:""}),oi(),!0):h.communityCards.length===3?(h.communityCards.push(h.deck.pop()),h.actionLog.push({player:"---",action:"TURN",detail:""}),oi(),!0):h.communityCards.length===4?(h.communityCards.push(h.deck.pop()),h.actionLog.push({player:"---",action:"RIVER",detail:""}),oi(),!0):!1;h.player.bet=0;for(const n of h.opponents)n.bet=0,!n.folded&&!n.allIn&&n.money>0&&(n.lastAction="");if(h.currentBet=0,!e){for(;t(););Tc();return}t()?(h.phase="betting",h.selectedAction=1,Yi()):Tc()}function Tc(){h.phase="showdown";const i=Wl();let e=-1,t=[];for(let n=0;n<i.length;n++){const s=i[n];if(!s.folded&&s.cards.length===2){const r=Da(s.cards);r>e?(e=r,t=[n]):r===e&&t.push(n)}}if(h.showdownWinnerIndices=t,h.showdownHandName=e>=0?Kd(e):"",t.length>0){const n=Math.floor(h.pot/t.length),s=h.pot-n*t.length;t.forEach((a,o)=>{i[a].money+=n+(o===0?s:0)});const r=t.includes(0);if(r&&t.length>1)h.message=`SPLIT POT +$${n}`,ws();else if(r){h.pokerStreak++;const a=h.opponents.every(l=>l.money<=0);h.pokerTableChampion=a;const o=La("poker");a?h.message="TABLE CHAMPION!":o==="resume"?h.message="RESUME UNLOCKED":o==="linkedin"?h.message="LINKEDIN UNLOCKED":h.message=`YOU WIN $${h.pot}!`,ws()}else{h.pokerStreak=0;const a=t.map(o=>i[o].name??"CPU").join("/");h.message=`${a} WINS`,Pi()}}h.messageTimer=140,h.showdownComplete=!0}function au(){h.showdownComplete&&(h.showdownComplete=!1,h.player.money<=0?h.phase="gameover":ou())}function tf(){const i=h.opponents.filter(e=>!e.folded&&e.cards.length===2);if(h.phase="showdown",h.showdownComplete=!0,h.pokerStreak=0,i.length>0){const e=i[0],t=h.opponents.indexOf(e);e.money+=h.pot,h.showdownWinnerIndices=[t+1],h.showdownHandName="YOU FOLDED",h.message=`${e.name} WINS $${h.pot}`}Pi(),h.messageTimer=140}function Yi(){const i=Math.max(0,h.currentBet-h.player.bet);h.maxRaise=Math.max(0,h.player.money-i),h.minRaise=Math.min(rn.betAmount,h.maxRaise),h.raiseAmount<h.minRaise&&(h.raiseAmount=h.minRaise),h.raiseAmount>h.maxRaise&&(h.raiseAmount=h.maxRaise)}function ou(){h.dealerPosition=(h.dealerPosition+1)%4,h.handNumber++,Zd(),h.phase="betting",h.selectedAction=1,Yi()}function wc(){h.player.money=rn.startingMoney,h.handNumber=0,h.pokerStreak=0,h.pokerTableChampion=!1;for(const i of h.opponents)i.money=rn.startingMoney,i.folded=!1,i.allIn=!1,i.lastAction=""}function Ac(i){h.betOptionIndex=(h.betOptionIndex+i+ca.length)%ca.length,rn.betAmount=ca[h.betOptionIndex]}function Rc(i){h.blindOptionIndex=(h.blindOptionIndex+i+ha.length)%ha.length;const e=ha[h.blindOptionIndex];rn.smallBlind=e.small,rn.bigBlind=e.big}const nf=4,sf=48;function hi(i){return["J","Q","K"].includes(i.value)?10:i.value==="A"?11:Number.parseInt(i.value,10)}function lu(i){const e=hi(i);return e>=2&&e<=6?1:e>=10?-1:0}function xn(i){let e=0,t=0;for(const n of i)e+=hi(n),n.value==="A"&&t++;for(;e>21&&t>0;)e-=10,t--;return e}function Xl(i){let e=0,t=0;for(const n of i)e+=hi(n),n.value==="A"&&t++;for(;e>21&&t>0;)e-=10,t--;return t>0&&e<=21}function ua(i){return i.length===2&&xn(i)===21}function Na(i=!1){if(!i&&h.bjDeck.length>=sf)return!1;const e=[];for(let t=0;t<nf;t++)e.push(...nu());return h.bjDeck=iu(e),h.bjShoeTotalCards=e.length,h.bjRunningCount=0,!0}function si(i=!0){h.bjDeck.length===0&&Na(!0);const e=h.bjDeck.pop();return i&&(h.bjRunningCount+=lu(e)),e}function ui(){return h.bjHands[h.bjActiveHandIndex]??null}function br(){const i=ui();h.bjPlayerCards=i?i.cards:[],h.bjCurrentBet=i?i.bet:0}function Ss(){const i=ui();if(!i||h.phase!=="bjPlayerTurn")return[];const e=["HIT","STAND"],t=i.cards.length===2;return t&&h.bjPlayerMoney>=i.bet&&e.push("DBL"),t&&h.bjHands.length===1&&hi(i.cards[0])===hi(i.cards[1])&&h.bjPlayerMoney>=i.bet&&e.push("SPLIT"),t&&h.bjHands.length===1&&e.push("SURR"),e}function rf(){const i=ui(),e=h.bjDealerCards[0];if(!i||!e)return{action:"HIT",reason:"DEAL"};const t=xn(i.cards),n=Xl(i.cards),s=hi(e),r=Ss(),a=r.includes("SPLIT"),o=r.includes("DBL"),l=r.includes("SURR");if(a){const c=hi(i.cards[0]);if(c===11||c===8)return{action:"SPLIT",reason:"ALWAYS SPLIT"};if(c===9&&s!==7&&s<=9)return{action:"SPLIT",reason:"SPLIT 9S"};if((c===2||c===3||c===7)&&s<=7)return{action:"SPLIT",reason:"VS WEAK DLR"};if(c===6&&s<=6)return{action:"SPLIT",reason:"SPLIT 6S"}}return n?t>=19?{action:"STAND",reason:"STRONG SOFT"}:t===18?o&&s>=3&&s<=6?{action:"DBL",reason:"SOFT 18 DBL"}:s>=9?{action:"HIT",reason:"VS STRONG UP"}:{action:"STAND",reason:"HOLD S18"}:o&&t>=15&&t<=17&&s>=4&&s<=6?{action:"DBL",reason:"SOFT DOUBLE"}:{action:"HIT",reason:"FREE DRAW"}:l&&(t===16&&s>=9||t===15&&s===10)?{action:"SURR",reason:"SAVE HALF"}:t>=17?{action:"STAND",reason:"PAT HAND"}:t>=13&&s<=6?{action:"STAND",reason:"DLR BUST UP"}:t===12&&s>=4&&s<=6?{action:"STAND",reason:"DLR WEAK"}:o&&(t===11||t===10&&s<=9||t===9&&s>=3&&s<=6)?{action:"DBL",reason:"MAX EV DBL"}:{action:"HIT",reason:"IMPROVE HAND"}}function af(){const i=Na(!1),e=h.bjCurrentBet,t=si(!0),n=si(!0),s=si(!0),r=si(!1);h.bjHands=[{cards:[t,s],bet:e,doubled:!1,stood:!1,surrendered:!1,busted:!1,result:""}],h.bjActiveHandIndex=0,h.bjDealerCards=[n,r],h.bjDealerRevealed=!1,h.bjInsuranceBet=0,h.bjInsuranceChoice=1,h.bjRoundResult="",br(),oi(),i&&(h.message="NEW 4-DECK SHOE",h.messageTimer=42)}function As(){h.bjDealerRevealed||(h.bjDealerRevealed=!0,h.bjDealerCards[1]&&(h.bjRunningCount+=lu(h.bjDealerCards[1])))}function of(){var r;const i=yi[h.bjBetOptionIndex];if(h.bjPlayerMoney<i)return;h.bjCurrentBet=i,h.bjPlayerMoney-=i,h.bjSelectedAction=0,Xi(),af();const e=h.bjHands[0],t=ua(e.cards),n=((r=h.bjDealerCards[0])==null?void 0:r.value)==="A";if(t){if(As(),ua(h.bjDealerCards))h.bjPlayerMoney+=e.bet,e.result="push",h.bjRoundResult="push",h.message="BOTH 21! PUSH";else{const a=Math.floor(e.bet*1.5);h.bjPlayerMoney+=e.bet+a,e.result="blackjack",h.bjRoundResult="blackjack",h.bjHandsWon++,h.bjStreak++,h.bjBestStreak=Math.max(h.bjBestStreak,h.bjStreak);const o=La("blackjack");o==="resume"?h.message="RESUME UNLOCKED":o==="linkedin"?h.message="LINKEDIN UNLOCKED":h.message=`BLACKJACK! +$${a}`,ws()}h.bjHandsPlayed++,h.phase="bjResult",h.messageTimer=110;return}const s=Math.floor(i/2);if(n&&s>0&&h.bjPlayerMoney>=s){h.phase="bjInsurance",h.bjInsuranceChoice=1,h.message=`INSURE $${s}?`,h.messageTimer=60;return}if(ua(h.bjDealerCards)){As(),e.result="lose",h.bjRoundResult="lose",h.bjHandsPlayed++,h.bjStreak=0,h.message="DEALER BLACKJACK!",h.phase="bjResult",h.messageTimer=110,Pi();return}h.phase="bjPlayerTurn",h.messageTimer===0&&(h.message="YOUR MOVE",h.messageTimer=36)}function lf(i){if(h.phase!=="bjInsurance")return;const e=h.bjHands[0],t=Math.floor(e.bet/2);if(i&&h.bjPlayerMoney>=t&&(h.bjPlayerMoney-=t,h.bjInsuranceBet=t,Xi()),ua(h.bjDealerCards)){As(),h.bjInsuranceBet>0?(h.bjPlayerMoney+=h.bjInsuranceBet*3,e.result="push",h.bjRoundResult="push",h.message="INSURANCE SAVED!",ws()):(e.result="lose",h.bjRoundResult="lose",h.bjStreak=0,h.message="DEALER BLACKJACK!",Pi()),h.bjHandsPlayed++,h.phase="bjResult",h.messageTimer=110;return}h.phase="bjPlayerTurn",h.bjSelectedAction=0,h.message=i?"NO BJ · INS LOST":"NO DEALER BJ",h.messageTimer=48}function Ms(){if(h.bjActiveHandIndex+1<h.bjHands.length){h.bjActiveHandIndex++,h.bjSelectedAction=0,br();const e=ui();xn(e.cards)===21?(e.stood=!0,Cc()):(h.message=`HAND ${h.bjActiveHandIndex+1}`,h.messageTimer=42);return}if(!h.bjHands.some(e=>!e.busted&&!e.surrendered)){As(),cu();return}Cc()}function cf(){const i=ui();if(!i||h.phase!=="bjPlayerTurn")return;i.cards.push(si(!0)),br(),oi();const e=xn(i.cards);e>21?(i.busted=!0,i.result="bust",h.message=h.bjHands.length>1?`H${h.bjActiveHandIndex+1} BUST!`:"BUST!",h.messageTimer=54,Pi(),Ms()):i.cards.length>=5?(i.stood=!0,i.result="charlie",h.message="5-CARD CHARLIE!",h.messageTimer=64,Ms()):e===21?(i.stood=!0,h.message="21!",h.messageTimer=42,Ms()):(h.bjSelectedAction=Math.min(h.bjSelectedAction,Ss().length-1),h.message=(Xl(i.cards)?"SOFT ":"TOTAL ")+e,h.messageTimer=36)}function hf(){const i=ui();!i||h.phase!=="bjPlayerTurn"||(i.stood=!0,h.message="STAND",h.messageTimer=30,Ms())}function uf(){const i=ui();if(!i||h.phase!=="bjPlayerTurn"||i.cards.length!==2||h.bjPlayerMoney<i.bet)return;h.bjPlayerMoney-=i.bet,i.bet*=2,i.doubled=!0,i.cards.push(si(!0)),br(),Xi(),oi();const e=xn(i.cards);e>21?(i.busted=!0,i.result="bust",h.message="DOUBLE BUST!",h.messageTimer=54,Pi()):(i.stood=!0,h.message=`DBL: ${e}`,h.messageTimer=42),Ms()}function df(){const i=ui();if(!i||h.phase!=="bjPlayerTurn"||h.bjHands.length!==1||i.cards.length!==2||hi(i.cards[0])!==hi(i.cards[1])||h.bjPlayerMoney<i.bet)return;h.bjPlayerMoney-=i.bet;const t={cards:[i.cards.pop(),si(!0)],bet:i.bet,doubled:!1,stood:!1,surrendered:!1,busted:!1,result:""};i.cards.push(si(!0)),h.bjHands.push(t),h.bjActiveHandIndex=0,h.bjSelectedAction=0,br(),Xi(),oi(),h.message="SPLIT! PLAY H1",h.messageTimer=48,xn(i.cards)===21&&(i.stood=!0,Ms())}function ff(){const i=ui();if(!i||h.phase!=="bjPlayerTurn"||h.bjHands.length!==1||i.cards.length!==2)return;const e=Math.floor(i.bet/2);h.bjPlayerMoney+=e,i.surrendered=!0,i.result="surrender",h.bjRoundResult="surrender",h.bjStreak=0,h.message=`SURRENDER +$${e}`,h.messageTimer=96,As(),h.bjHandsPlayed++,h.phase="bjResult"}function Cc(){for(h.phase="bjDealerTurn",As();xn(h.bjDealerCards)<17;)h.bjDealerCards.push(si(!0));oi(),cu()}function cu(){const i=xn(h.bjDealerCards);let e=0,t=0,n=0;for(const s of h.bjHands){if(h.bjHandsPlayed++,s.surrendered){n++,e-=Math.ceil(s.bet/2);continue}if(s.busted){s.result="bust",n++,e-=s.bet;continue}const r=xn(s.cards);s.result==="charlie"||i>21||r>i?(h.bjPlayerMoney+=s.bet*2,s.result!=="charlie"&&(s.result="win"),t++,e+=s.bet,h.bjHandsWon++):r===i?(h.bjPlayerMoney+=s.bet,s.result="push"):(s.result="lose",n++,e-=s.bet)}if(t>0&&e>0){h.bjRoundResult="win",h.bjStreak++,h.bjBestStreak=Math.max(h.bjBestStreak,h.bjStreak);const s=La("blackjack");s==="resume"?h.message="RESUME UNLOCKED":s==="linkedin"?h.message="LINKEDIN UNLOCKED":h.bjHands.some(r=>r.result==="charlie")?h.message=`5-CARD WIN +$${e}`:i>21?h.message=`DLR BUST! +$${e}`:h.message=`YOU WIN +$${e}!`,ws()}else e===0&&n===0?(h.bjRoundResult="push",h.message="PUSH! BET BACK"):e===0?(h.bjRoundResult="push",h.message="SPLIT EVEN $0"):(h.bjRoundResult="lose",h.bjStreak=0,h.message=`DEALER WINS -$${Math.abs(e)}`,Pi());h.phase="bjResult",h.messageTimer=140}function hu(){if(h.bjPlayerMoney<=0)h.phase="bjGameover";else{for(;h.bjBetOptionIndex>0&&yi[h.bjBetOptionIndex]>h.bjPlayerMoney;)h.bjBetOptionIndex--;h.phase="bjBetting",h.bjSelectedAction=0}}function Ho(){h.bjPlayerMoney=500,h.bjCurrentBet=0,h.bjBetOptionIndex=1,h.bjPlayerCards=[],h.bjHands=[],h.bjActiveHandIndex=0,h.bjDealerCards=[],h.bjDeck=[],h.bjRunningCount=0,h.bjSelectedAction=0,h.bjInsuranceBet=0,h.bjInsuranceChoice=1,h.bjDealerRevealed=!1,h.bjRoundResult="",h.bjHandsPlayed=0,h.bjHandsWon=0,h.bjStreak=0,Na(!0)}function Pc(i){h.bjBetOptionIndex=(h.bjBetOptionIndex+i+yi.length)%yi.length,Xi()}function uu(){const i=h.factNext;h.factNext="none",i==="pokerProceed"?au():i==="bjProceed"&&hu()}const pf={A:[62,9,9,62],B:[63,37,37,26],C:[30,33,33,18],D:[63,33,33,30],E:[63,37,37,33],F:[63,5,5,1],G:[30,33,41,58],H:[63,4,4,63],I:[33,63,33,0],J:[16,32,33,31],K:[63,4,10,49],L:[63,32,32,32],M:[63,2,2,63],N:[63,2,4,63],O:[30,33,33,30],P:[63,9,9,6],Q:[30,33,17,46],R:[63,9,25,38],S:[34,37,37,25],T:[1,63,1,1],U:[31,32,32,31],V:[15,48,48,15],W:[63,16,16,63],X:[51,12,12,51],Y:[3,60,60,3],Z:[49,41,37,35],0:[30,41,37,30],1:[34,63,32,0],2:[50,41,41,38],3:[18,33,37,26],4:[12,10,63,8],5:[39,37,37,25],6:[30,37,37,24],7:[1,57,5,3],8:[26,37,37,26],9:[6,41,41,30]," ":[0,0,0,0],":":[0,20,0,0],$:[36,42,127,42],"-":[4,4,4,4],".":[0,32,0,0],"/":[48,8,4,3],"<":[4,10,17,0],">":[0,17,10,4],"!":[0,47,0,0],"?":[2,41,5,2],"'":[0,3,0,0],"+":[4,14,4,0]},du={A:[124,18,17,18,124],B:[127,73,73,73,54],C:[62,65,65,65,34],D:[127,65,65,34,28],E:[127,73,73,73,65],F:[127,9,9,9,1],G:[62,65,73,73,122],H:[127,8,8,8,127],I:[0,65,127,65,0],J:[32,64,65,63,1],K:[127,8,20,34,65],L:[127,64,64,64,64],M:[127,2,12,2,127],N:[127,4,8,16,127],O:[62,65,65,65,62],P:[127,9,9,9,6],Q:[62,65,81,33,94],R:[127,9,25,41,70],S:[70,73,73,73,49],T:[1,1,127,1,1],U:[63,64,64,64,63],V:[31,32,64,32,31],W:[63,64,56,64,63],X:[99,20,8,20,99],Y:[7,8,112,8,7],Z:[97,81,73,69,67],0:[62,81,73,69,62],1:[0,66,127,64,0],2:[66,97,81,73,70],3:[33,65,69,75,49],4:[24,20,18,127,16],5:[39,69,69,69,57],6:[60,74,73,73,48],7:[1,113,9,5,3],8:[54,73,73,73,54],9:[6,73,73,41,30]," ":[0,0,0,0,0],":":[0,54,54,0,0],$:[36,42,127,42,18],"-":[8,8,8,8,8],"!":[0,0,95,0,0],"?":[2,1,81,9,6],".":[0,96,96,0,0],"/":[32,16,8,4,2],"<":[8,20,34,65,0],">":[0,65,34,20,8],"'":[0,0,7,0,0],"+":[8,8,62,8,8]},fu={"♠":[[0,0,0,1,0,0,0],[0,0,1,1,1,0,0],[0,1,1,1,1,1,0],[1,1,1,1,1,1,1],[1,1,1,1,1,1,1],[0,0,0,1,0,0,0],[0,0,1,1,1,0,0]],"♥":[[0,1,1,0,1,1,0],[1,1,1,1,1,1,1],[1,1,1,1,1,1,1],[1,1,1,1,1,1,1],[0,1,1,1,1,1,0],[0,0,1,1,1,0,0],[0,0,0,1,0,0,0]],"♦":[[0,0,0,1,0,0,0],[0,0,1,1,1,0,0],[0,1,1,1,1,1,0],[1,1,1,1,1,1,1],[0,1,1,1,1,1,0],[0,0,1,1,1,0,0],[0,0,0,1,0,0,0]],"♣":[[0,0,1,1,1,0,0],[0,0,1,1,1,0,0],[1,1,1,1,1,1,1],[1,1,1,1,1,1,1],[0,0,1,1,1,0,0],[0,0,0,1,0,0,0],[0,0,1,1,1,0,0]]};function De(i,e,t,n=1){const s=String(i).toUpperCase();let r=0;for(const a of s){const o=pf[a];if(o)for(let l=0;l<4;l++)for(let c=0;c<6;c++)o[l]&1<<c&&ne.setPixel(e+r+l,t+c,n);r+=5}return r}function mf(i,e,t,n=1){const s=String(i).toUpperCase();let r=0;for(const a of s){const o=du[a];if(o)for(let l=0;l<5;l++)for(let c=0;c<7;c++)o[l]&1<<c&&ne.setPixel(e+r+l,t+c,n);r+=6}return r}function pu(i,e,t,n=1){for(let s=0;s<i.length;s++)for(let r=0;r<i[s].length;r++)i[s][r]&&ne.setPixel(e+r,t+s,n)}function ya(i,e=!0){const t=e?5:6;return i.length*t-1}function Be(i,e,t=!0,n=1){const s=ya(i,t),r=Math.floor((ne.width-s)/2);t?De(i,r,e,n):mf(i,r,e,n)}function Hn(i,e,t,n=!1){const s=Math.floor(i),r=Math.floor(e);if(ne.hLine(s+1,r+Ui,Ni,2),ne.vLine(s+Ni,r+1,Ui,2),n){ne.fillRect(s,r,Ni,Ui,3),ne.strokeRect(s,r,Ni,Ui,1);for(let a=2;a<Ui-2;a+=2)for(let o=2;o<Ni-2;o+=2)(o+a)%4===0&&(ne.setPixel(s+o,r+a,2),ne.setPixel(s+o+1,r+a,0),ne.setPixel(s+o,r+a+1,0))}else{ne.fillRect(s,r,Ni,Ui,0),ne.strokeRect(s,r,Ni,Ui,1),De(t.value,s+2,r+2,1);const a=fu[t.suit];a&&pu(a,s+3,r+9,1)}}function gf(i,e,t,n){ne.fillRect(i,e,t,n,1),ne.hLine(i,e,t,0),ne.vLine(i,e,n,0)}const hn=4,Ya=2,qa=10,Ua=Math.floor(($e.width-4)/hn),Oa=Math.floor(($e.height-22)/hn);function Go(){const i=Math.floor(Ua/2),e=Math.floor(Oa/2);h.snakeBody=[{x:i,y:e},{x:i-1,y:e},{x:i-2,y:e}],h.snakeDir={x:1,y:0},h.snakeNextDir={x:1,y:0},h.snakeScore=0,h.snakeTick=0,h.snakeSpeed=6,mu(),h.phase="snakePlay"}function mu(){let i;do i={x:Math.floor(Math.random()*Ua),y:Math.floor(Math.random()*Oa)};while(h.snakeBody.some(e=>e.x===i.x&&e.y===i.y));h.snakeFood=i}function _f(){if(h.phase!=="snakePlay"||(h.snakeTick++,h.snakeTick<h.snakeSpeed))return;h.snakeTick=0,h.snakeDir={...h.snakeNextDir};const i=h.snakeBody[0],e={x:i.x+h.snakeDir.x,y:i.y+h.snakeDir.y};if(e.x<0||e.x>=Ua||e.y<0||e.y>=Oa){Lc();return}if(h.snakeBody.some(t=>t.x===e.x&&t.y===e.y)){Lc();return}h.snakeBody.unshift(e),e.x===h.snakeFood.x&&e.y===h.snakeFood.y?(h.snakeScore++,h.casinoWins++,zl(),yr(),h.snakeScore%5===0&&h.snakeSpeed>2&&h.snakeSpeed--,mu()):h.snakeBody.pop()}function Lc(){h.snakeScore>h.snakeHighScore&&(h.snakeHighScore=h.snakeScore),h.phase="snakeGameOver"}function Xs(i){if(h.phase==="snakePlay"){const e=h.snakeDir;switch(i){case"ArrowUp":case"KeyW":e.y!==1&&(h.snakeNextDir={x:0,y:-1});break;case"ArrowDown":case"KeyS":e.y!==-1&&(h.snakeNextDir={x:0,y:1});break;case"ArrowLeft":case"KeyA":e.x!==1&&(h.snakeNextDir={x:-1,y:0});break;case"ArrowRight":case"KeyD":e.x!==-1&&(h.snakeNextDir={x:1,y:0});break}}}function xf(){ne.fillRect(0,0,$e.width,9,1),De("SNAKE",2,2,0),De("SCORE:"+h.snakeScore,60,2,0),De("HI:"+h.snakeHighScore,120,2,0);const i=Ya-1,e=qa-1,t=Ua*hn+2,n=Oa*hn+2;ne.strokeRect(i,e,t,n,1);const s=Ya+h.snakeFood.x*hn,r=qa+h.snakeFood.y*hn;ne.fillRect(s,r,hn,hn,1);for(let a=0;a<h.snakeBody.length;a++){const o=h.snakeBody[a],l=Ya+o.x*hn,c=qa+o.y*hn;a===0?ne.fillRect(l,c,hn,hn,1):ne.strokeRect(l,c,hn,hn,1)}Be("ARROWS:MOVE ESC:QUIT",137,!0)}function vf(){Be("GAME OVER",25,!1),Be("SNAKE",40,!1),ne.fillRect(65,55,30,30,1),ne.fillRect(72,63,4,4,0),ne.fillRect(84,63,4,4,0),ne.hLine(72,78,16,0),Be("SCORE: "+h.snakeScore,92,!0),Be("BEST: "+h.snakeHighScore,100,!0),Math.floor(h.animationFrame/12)%2===0&&(Be("PRESS SPACE",120,!0),Be("ESC:MENU",130,!0))}function zo(i){switch(i){case"Space":if(h.phase==="fact"){uu();break}if(h.phase==="title"){const e=ii.screens[h.titleFlowIndex];if(e&&e.id==="loading")break;h.gameSelectIndex===0?(h.currentGame="poker",h.phase="config",h.configSelection=2):h.gameSelectIndex===1?(h.currentGame="blackjack",h.bjPlayerMoney<=0&&Ho(),h.phase="bjBetting"):(h.currentGame="snake",Go())}else if(h.currentGame==="poker")if(h.phase==="config")h.configSelection===2?(wc(),ou()):(h.configSelection=2,Wt());else if(h.phase==="showdown")au();else if(h.phase==="betting"&&!h.player.folded){const e=fs(),t=e[Math.min(h.selectedAction,e.length-1)];t&&ef(t)}else h.phase==="gameover"&&(wc(),h.phase="config",h.configSelection=2);else if(h.currentGame==="snake")h.phase==="snakeGameOver"&&Go();else if(h.currentGame==="blackjack")if(h.phase==="bjBetting")of();else if(h.phase==="bjInsurance")lf(h.bjInsuranceChoice===0);else if(h.phase==="bjPlayerTurn"){const e=Ss(),t=e[Math.min(h.bjSelectedAction,e.length-1)];t==="HIT"?cf():t==="STAND"?hf():t==="DBL"?uf():t==="SPLIT"?df():t==="SURR"&&ff()}else h.phase==="bjResult"?hu():h.phase==="bjGameover"&&(Ho(),h.phase="bjBetting");break;case"ArrowUp":if(h.currentGame==="snake"&&h.phase==="snakePlay"){Xs(i);break}if(h.phase==="fact")break;if(h.phase==="title"){const e=ii.screens[h.titleFlowIndex];if(e&&e.id==="loading")break;h.gameSelectIndex=(h.gameSelectIndex-1+3)%3,Wt()}else if(h.phase==="config")h.configSelection=(h.configSelection-1+3)%3,Wt();else if(h.phase==="betting"){const e=fs();h.selectedAction=(h.selectedAction-1+e.length)%e.length,Wt()}break;case"ArrowDown":if(h.currentGame==="snake"&&h.phase==="snakePlay"){Xs(i);break}if(h.phase==="fact")break;if(h.phase==="title"){const e=ii.screens[h.titleFlowIndex];if(e&&e.id==="loading")break;h.gameSelectIndex=(h.gameSelectIndex+1)%3,Wt()}else if(h.phase==="config")h.configSelection=(h.configSelection+1)%3,Wt();else if(h.phase==="betting"){const e=fs();h.selectedAction=(h.selectedAction+1)%e.length,Wt()}break;case"ArrowLeft":if(h.currentGame==="snake"&&h.phase==="snakePlay"){Xs(i);break}if(h.phase==="fact")break;if(h.phase==="bjBetting")Pc(-1);else if(h.phase==="bjInsurance")h.bjInsuranceChoice=(h.bjInsuranceChoice+1)%2,Wt();else if(h.phase==="bjPlayerTurn"){const e=Ss();e.length>0&&(h.bjSelectedAction=(h.bjSelectedAction-1+e.length)%e.length,Wt())}else h.phase==="betting"?fs()[h.selectedAction]==="RAISE"&&(Yi(),h.raiseAmount=Math.max(h.minRaise,h.raiseAmount-rn.betAmount),Wt()):h.phase==="config"&&(h.configSelection===0?Ac(-1):h.configSelection===1&&Rc(-1),Wt());break;case"ArrowRight":if(h.currentGame==="snake"&&h.phase==="snakePlay"){Xs(i);break}if(h.phase==="fact")break;if(h.phase==="bjBetting")Pc(1);else if(h.phase==="bjInsurance")h.bjInsuranceChoice=(h.bjInsuranceChoice+1)%2,Wt();else if(h.phase==="bjPlayerTurn"){const e=Ss();e.length>0&&(h.bjSelectedAction=(h.bjSelectedAction+1)%e.length,Wt())}else h.phase==="betting"?fs()[h.selectedAction]==="RAISE"&&(Yi(),h.raiseAmount=Math.min(h.maxRaise,h.raiseAmount+rn.betAmount),Wt()):h.phase==="config"&&(h.configSelection===0?Ac(1):h.configSelection===1&&Rc(1),Wt());break;case"KeyW":case"KeyA":case"KeyS":case"KeyD":h.currentGame==="snake"&&h.phase==="snakePlay"&&Xs(i);break;case"KeyH":h.currentGame==="poker"&&h.phase==="betting"?(h.hintMode=!h.hintMode,Wt()):h.currentGame==="blackjack"&&(h.bjCoachMode=!h.bjCoachMode,Wt());break;case"Escape":h.currentGame==="poker"&&h.phase!=="config"?(h.phase="config",h.configSelection=2,Wt()):h.currentGame==="blackjack"&&h.phase!=="bjBetting"?(h.phase="bjBetting",Wt()):h.currentGame!=="none"&&(h.currentGame="none",h.phase="title",h.titleFlowIndex=Math.max(ii.screens.length-1,0),h.titleFlowTimer=0);break}}class Sf{constructor(e,t,n=1,s=.35,r=10){H(this,"message");H(this,"speed");H(this,"gap");H(this,"y");H(this,"color");H(this,"offset");this.message=e,this.speed=s,this.gap=r,this.y=t,this.color=n,this.offset=$e.width}setMessage(e){this.message=e}reset(){this.offset=$e.width}update(){this.offset-=this.speed;const e=ya(this.message,!0);return this.offset<-e-this.gap?(this.offset=$e.width,!0):!1}draw(){const e=ya(this.message,!0);let t=this.offset;for(;t<$e.width;)De(this.message,Math.floor(t),this.y,this.color),t+=e+this.gap}}const ur=new Sf(Gl(),Va.y,0,Va.speed,Va.gap);function Nr(i,e,t,n=!1){const s=Math.floor(i),r=Math.floor(e);if(ne.hLine(s+1,r+Fi,Oi,2),ne.vLine(s+Oi,r+1,Fi,2),n){ne.fillRect(s,r,Oi,Fi,3),ne.strokeRect(s,r,Oi,Fi,1);for(let a=2;a<Fi-2;a+=2)for(let o=2;o<Oi-2;o+=2)(o+a)%4===0&&(ne.setPixel(s+o,r+a,2),ne.setPixel(s+o+1,r+a,0),ne.setPixel(s+o,r+a+1,0))}else{ne.fillRect(s,r,Oi,Fi,0),ne.strokeRect(s,r,Oi,Fi,1),De(t.value,s+2,r+2,1);const a=fu[t.suit];a&&pu(a,s+4,r+10,1)}}function Mf(i,e){const t=i.split(" "),n=[];let s="";for(const r of t){const a=s?`${s} ${r}`:r;ya(a,!0)<=e?s=a:(s&&n.push(s),s=r)}return s&&n.push(s),n}function yf(){Be("LOADING",20,!1);const i=ii.loadingLines,e=60;i.forEach((t,n)=>{Be(t,e+n*12,!0)}),Math.floor(h.animationFrame/12)%2===0&&Be("PLEASE WAIT",120,!0)}function Dc(){Be("GAME SELECT",8,!1),ne.fillRectDither(12,18,136,2,3,2);const i=Math.floor(Math.sin(h.animationFrame*.15)*2);Hn(50,26+i,{suit:"♠",value:"A"}),Hn(73,30-i,{suit:"♥",value:"K"}),Hn(96,26+i,{suit:"♦",value:"Q"});const e=["HOLD'EM POKER","21 BLACKJACK","SNAKE DX"],t=56;for(let n=0;n<e.length;n++){const s=t+n*14;n===h.gameSelectIndex?(ne.fillRect(24,s-2,$e.width-48,12,1),Be(`> ${e[n]}`,s,!0,0)):Be(e[n],s,!0,1)}gf(8,112,$e.width-16,16),ur.draw(),Math.floor(h.animationFrame/12)%2===0&&Be("UP/DN:SEL  A:PLAY",135,!0)}function bf(){const i=ii.screens[h.titleFlowIndex];!i||i.durationFrames<=0||(h.titleFlowTimer+=1,h.titleFlowTimer>=i.durationFrames&&(h.titleFlowIndex=Math.min(h.titleFlowIndex+1,ii.screens.length-1),h.titleFlowTimer=0))}function Ef(){ur.update()&&ur.setMessage(Gl())}function Tf(i){ur.setMessage(i),ur.reset()}function wf(){const i=ii.screens[h.titleFlowIndex];if(!i){Dc();return}i.id==="loading"?yf():Dc()}function Af(){if(Be("FACT",20,!1),h.factMessage){const i=Mf(h.factMessage,$e.width-12),e=54;i.forEach((t,n)=>{Be(t,e+n*9,!0)})}Math.floor(h.animationFrame/12)%2===0&&Be("PRESS A / SPACE",120,!0)}function Rf(){ne.fillRect(0,0,$e.width,13,1),Be("HOLD'EM SHOWDOWN",3,!0,0),ne.fillRectDither(0,13,$e.width,3,3,2);const i=22;h.configSelection===0&&ne.fillRect(6,i-2,$e.width-12,13,1),De("RAISE STEP",10,i+1,h.configSelection===0?0:1),De("<$"+ca[h.betOptionIndex]+">",106,i+1,h.configSelection===0?0:1);const e=39;h.configSelection===1&&ne.fillRect(6,e-2,$e.width-12,13,1);const t=ha[h.blindOptionIndex];De("BLINDS",10,e+1,h.configSelection===1?0:1),De("<"+t.small+"/"+t.big+">",106,e+1,h.configSelection===1?0:1),ne.fillRectDither(6,56,$e.width-12,42,2,0),ne.strokeRect(6,56,$e.width-12,42,1),Be("TABLE RIVALS ($200)",60,!0,1),ne.hLine(12,68,$e.width-24,3),De("MAX - TIGHT ROCK",14,72,1),De("VEX - AGGRO BLUFF",14,80,1),De("KAI - LOOSE SHARK",14,88,1);const n=106;h.configSelection===2?(ne.fillRect(24,n-3,112,14,1),Be("> DEAL TABLE <",n+1,!0,0)):(ne.strokeRect(24,n-3,112,14,1),Be("DEAL TABLE",n+1,!0,1)),Be("UP/DN:OPT  A:START",126,!0,3),Be("SELECT/H: ODDS COACH",135,!0,3)}function Cf(){ne.fillRect(0,0,$e.width,10,1);const i=h.communityCards.length===0?"PRE":h.communityCards.length===3?"FLOP":h.communityCards.length===4?"TURN":"RIV";De("POT:$"+h.pot,2,2,0),Be(i,2,!0,0),De("$"+h.player.money,126,2,0),ne.fillRectDither(0,10,$e.width,26,2,0),ne.hLine(0,36,$e.width,3);for(let r=0;r<5;r++){const a=17+r*26;r<h.communityCards.length?Hn(a,14,h.communityCards[r]):(ne.fillRect(a,14,13,18,0),ne.strokeRect(a,14,13,18,3))}for(let r=0;r<h.opponents.length;r++){const a=h.opponents[r],o=2+r*53,l=r+1,c=h.phase==="showdown"&&h.showdownWinnerIndices.includes(l);let u="";l===h.dealerPosition?u=" D":l===h.smallBlindPlayer?u=" S":l===h.bigBlindPlayer&&(u=" B"),c?(ne.fillRect(o,38,49,8,1),De((a.name??"CPU")+" WIN",o+2,39,0)):De((a.name??"CPU")+u,o,39,a.money<=0?3:1),a.lastAction?a.lastAction:""+a.money,De("$"+a.money,o,46,3),a.lastAction&&De(a.lastAction.slice(0,4),o+26,46,a.folded?3:1),a.money<=0&&a.cards.length===0?(ne.strokeRect(o+2,55,26,14,3),De("OUT",o+7,59,3)):a.folded?(ne.fillRectDither(o+2,55,28,14,2,0),ne.strokeRect(o+2,55,28,14,3),De("FOLD",o+6,59,3)):h.phase==="showdown"&&a.cards.length>0?(Hn(o,54,a.cards[0]),Hn(o+16,54,a.cards[1])):(Hn(o,54,{suit:"♠",value:"A"},!0),Hn(o+16,54,{suit:"♠",value:"A"},!0))}ne.hLine(0,76,$e.width,3);const e=h.phase==="showdown"&&h.showdownWinnerIndices.includes(0);let t="";if(h.dealerPosition===0?t=" D":h.smallBlindPlayer===0?t=" SB":h.bigBlindPlayer===0&&(t=" BB"),e?(ne.fillRect(2,79,44,8,1),De("YOU WIN!",4,80,0)):De("YOU"+t,2,80,1),h.player.cards.length===2){Hn(2,89,h.player.cards[0]),Hn(18,89,h.player.cards[1]);const r=Da(h.player.cards),a=jd(r);De(a,2,111,3),h.pokerStreak>=2&&De("W"+h.pokerStreak,2,118,1)}if(h.phase==="betting"&&!h.player.folded){if(h.hintMode){const d=$d(),f=Vl(h.player.cards,h.communityCards);ne.strokeRect(36,80,58,42,1),ne.fillRect(37,81,56,8,1),De("EV COACH",44,82,0),De(">"+d.action,39,92,1),De(d.reason.slice(0,10),39,100,3),d.potOddsPct>0?De("ODD:"+d.potOddsPct+"%",39,108,3):f.outs>0?De("OUTS:"+f.outs,39,108,3):De("FREE CHK",39,108,3)}else De("HAND #"+h.handNumber,38,84,3),h.currentBet>h.player.bet?(De("TO CALL:",38,94,3),De("$"+(h.currentBet-h.player.bet),38,102,1)):De("FREE CHK",38,94,3),De("H:COACH",38,113,2);const r=fs(),a=Math.max(0,h.currentBet-h.player.bet);h.selectedAction>=r.length&&(h.selectedAction=r.length-1);const o=97,l=79,c=61,u=12+r.length*9+2;ne.fillRect(o,l,c,u,1),De("ACTION",o+15,l+2,0);for(let d=0;d<r.length;d++){const f=l+12+d*9,p=d===h.selectedAction;p&&ne.fillRect(o+2,f-1,c-4,8,0);let g=r[d];r[d]==="CALL"?g="CAL $"+a:r[d]==="RAISE"&&(Yi(),h.raiseAmount>=h.maxRaise?g="ALL IN!":p?g="<+$"+h.raiseAmount+">":g="BET $"+h.raiseAmount),De((p?">":" ")+g,o+3,f,p?1:0)}}else if(h.phase==="showdown"){ne.fillRect(38,80,118,42,1),ne.strokeRect(40,82,114,38,0);const r=(h.message||"SHOWDOWN").slice(0,19);De(r,45,86,0),h.showdownHandName&&De(h.showdownHandName.slice(0,19),45,96,0),Math.floor(h.animationFrame/10)%2===0&&De("> A: NEXT HAND",45,108,0)}const n=126;ne.fillRect(0,n,$e.width,18,1),ne.hLine(0,n,$e.width,0);const s=h.actionLog.slice(-2);for(let r=0;r<s.length;r++){const a=s[r],o=a.player==="---"?"-- "+a.action+" --":a.player+" "+a.action+(a.detail?" "+a.detail:"");De(o.slice(0,30),3,n+3+r*7,0)}}function Pf(){ne.fillRect(0,0,$e.width,14,1),Be("BUSTED OUT",4,!0,0),Be("GAME OVER",28,!1),ne.fillRect(65,48,30,30,1),ne.fillRect(72,56,4,4,0),ne.fillRect(84,56,4,4,0),ne.hLine(72,70,16,0),Be("HANDS PLAYED: "+h.handNumber,92,!0,3),Be("WINS: "+h.pokerWins,102,!0,3),Math.floor(h.animationFrame/12)%2===0&&Be("PRESS A TO REBUY",124,!0,1)}function Lf(){ne.fillRect(0,0,$e.width,12,1),Be("21 BLACKJACK DX",3,!0,0),ne.fillRectDither(0,12,$e.width,3,3,2),De("BANK:$"+h.bjPlayerMoney,6,20,1),h.bjStreak>=2?(ne.fillRect(104,18,50,9,1),De("HOT x"+h.bjStreak,108,20,0)):De("W:"+h.bjHandsWon+"/"+h.bjHandsPlayed,104,20,3);const i=Math.round(Math.max(0,h.bjDeck.length)/Math.max(1,h.bjShoeTotalCards)*100);De("SHOE",6,32,3),ne.strokeRect(32,32,82,6,1);const e=Math.round(80*i/100);if(ne.fillRect(33,33,e,4,3),De(i+"%",118,32,3),h.bjCoachMode){const s=h.bjRunningCount>0?"+":"";Be("HI-LO COUNT: "+s+h.bjRunningCount,43,!0,1)}else Be("SELECT WAGER CHIP",43,!0,1);const t=56;for(let s=0;s<yi.length;s++){const r=6+s*30,a=s===h.bjBetOptionIndex,o=yi[s],l=h.bjPlayerMoney>=o;a?(ne.fillRect(r,t-3,28,15,1),De("$"+o,r+3,t+1,0)):(ne.strokeRect(r,t-3,28,15,l?1:3),De("$"+o,r+3,t+1,l?1:3))}const n=6+h.bjBetOptionIndex*30+12;De("^",n,t+15,1),ne.fillRectDither(6,84,$e.width-12,22,2,0),ne.strokeRect(6,84,$e.width-12,22,1),Be("BJ 3:2 - SPLIT - SURR",89,!0,1),Be("5-CARD CHARLIE WINS!",97,!0,3),h.bjPlayerMoney<yi[h.bjBetOptionIndex]?(ne.fillRect(24,112,112,11,1),Be("NOT ENOUGH CHIPS!",115,!0,0)):Be("BET: $"+yi[h.bjBetOptionIndex],112,!1,1),Be("</>:CHIP A:DEAL H:CNT",129,!0,3)}function Df(){var s;ne.fillRect(0,0,$e.width,10,1);const i=h.bjHands.reduce((r,a)=>r+a.bet,0)||h.bjCurrentBet;if(De("BET:$"+i,2,2,0),h.bjCoachMode){const r=h.bjRunningCount>0?"+":"";Be("CNT:"+r+h.bjRunningCount,2,!0,0)}else h.bjStreak>=2&&Be("HOTx"+h.bjStreak,2,!0,0);De("$"+h.bjPlayerMoney,122,2,0),ne.fillRectDither(0,10,$e.width,33,2,0),De("DEALER",4,12,1);const e=h.bjDealerRevealed?String(xn(h.bjDealerCards)):h.bjDealerCards[0]?String(xn([h.bjDealerCards[0]]))+"+?":"?";De(e,132,12,1);const t=h.bjDealerCards.length>5?15:18;for(let r=0;r<h.bjDealerCards.length;r++){const a=6+r*t;r===1&&!h.bjDealerRevealed?Nr(a,20,{suit:"♠",value:"A"},!0):Nr(a,20,h.bjDealerCards[r])}ne.hLine(0,43,$e.width,1);const n=h.bjHands.length>0?h.bjHands:[{cards:h.bjPlayerCards,bet:h.bjCurrentBet,doubled:!1,stood:!1,surrendered:!1,busted:!1,result:""}];if(n.length===1){const r=n[0],a=xn(r.cards),o=Xl(r.cards);De("YOU"+(r.doubled?" (2X)":""),4,47,1),De((o?"S":"")+a,134,47,1);const l=r.cards.length>5?16:19;for(let c=0;c<r.cards.length;c++)Nr(6+c*l,56,r.cards[c])}else ne.vLine(79,44,38,3),n.forEach((r,a)=>{const o=a===0?3:83,l=h.phase==="bjPlayerTurn"&&a===h.bjActiveHandIndex,c=xn(r.cards),u=l?">":" ",d=r.result?r.result.slice(0,3).toUpperCase():String(c);l?(ne.fillRect(o,46,73,8,1),De(`${u}H${a+1} ${d}`,o+2,47,0)):De(`${u}H${a+1} ${d}`,o+2,47,1);const f=r.cards.length>3?12:16;for(let p=0;p<r.cards.length;p++)Nr(o+2+p*f,56,r.cards[p])});if(ne.hLine(0,82,$e.width,1),h.phase==="bjInsurance"){const r=Math.floor((((s=n[0])==null?void 0:s.bet)??0)/2);ne.fillRectDither(6,85,148,38,2,0),ne.strokeRect(6,85,148,38,1),Be("DEALER SHOWS ACE!",89,!0,1),Be(`INSURANCE ($${r}) 2:1?`,97,!0,1);const a=["YES","NO"];for(let o=0;o<2;o++){const l=34+o*52;h.bjInsuranceChoice===o?(ne.fillRect(l,108,40,11,1),De("> "+a[o],l+5,111,0)):(ne.fillRect(l,108,40,11,0),ne.strokeRect(l,108,40,11,1),De("  "+a[o],l+5,111,1))}}else if(h.phase==="bjPlayerTurn"){const r=Ss();h.bjSelectedAction>=r.length&&(h.bjSelectedAction=0);const a=r.length,o=a>=5?30:a===4?37:48,l=2,c=a*o+(a-1)*l,u=Math.floor(($e.width-c)/2);for(let d=0;d<a;d++){const f=u+d*(o+l);d===h.bjSelectedAction?(ne.fillRect(f,86,o,12,1),De(r[d].slice(0,5),f+2,89,0)):(ne.strokeRect(f,86,o,12,1),De(r[d].slice(0,5),f+2,89,1))}if(h.bjCoachMode){const d=rf();ne.fillRect(4,102,152,19,1),De("COACH: >"+d.action,8,105,0),De(d.reason,8,113,0)}else Be("</>:MOVE  A:ACT  H:COACH",107,!0,3)}else h.phase==="bjResult"&&(ne.fillRect(8,86,144,34,1),ne.strokeRect(10,88,140,30,0),Be((h.message||"ROUND OVER").slice(0,24),94,!0,0),Math.floor(h.animationFrame/10)%2===0&&Be("> PRESS A: NEXT HAND <",107,!0,0));ne.fillRect(0,127,$e.width,17,1),ne.hLine(0,127,$e.width,0),h.messageTimer>0&&h.message&&h.phase!=="bjResult"?Be(h.message.slice(0,28),133,!0,0):Be("B:CHIPS  SELECT/H:COACH",133,!0,0)}function If(){ne.fillRect(0,0,$e.width,14,1),Be("BANKRUPT",4,!0,0),Be("OUT OF CHIPS",26,!1),ne.fillRect(65,46,30,30,1),ne.fillRect(72,54,4,4,0),ne.fillRect(84,54,4,4,0),ne.hLine(72,68,16,0),Be("HANDS: "+h.bjHandsPlayed+"  WINS: "+h.bjHandsWon,88,!0,3),Be("BEST STREAK: "+h.bjBestStreak,98,!0,3),Math.floor(h.animationFrame/12)%2===0&&Be("PRESS A TO REBUY $500",124,!0,1)}function Nf(i,e){const t=i.toUpperCase(),n=2,s=6*n,r=t.length*s-n,a=Math.floor((160-r)/2)-4,o=Math.round(e);for(let d=0;d<t.length;d++){const f=t[d],p=du[f];if(p){const g=a+d*s;for(let v=0;v<5;v++)for(let m=0;m<7;m++)p[v]&1<<m&&ne.fillRect(g+v*n,o+m*n,n,n,1)}}const l=a+r+3,c=o+1,u=[".###.","#...#","#.##.","#.#.#",".###."];for(let d=0;d<u.length;d++)for(let f=0;f<u[d].length;f++)u[d][f]==="#"&&ne.setPixel(l+f,c+d,1)}function Uf(i,e,t="DMG-ROM"){if(ne.clear(0),e<.08){const a=e/.08,o=Math.max(1,Math.round((1-a)*10)),l=72;ne.fillRect(0,l-o,160,o*2,a<.45?1:3),a<.35&&(ne.fillRectDither(0,l-o-4,160,4,2,0),ne.fillRectDither(0,l+o,160,4,2,0));return}if(e>=.92)return;const n=.58,s=60;let r=s;if(e<n){const a=(e-.08)/(n-.08);r=Math.round(-16+a*(s+16))}if(Nf("GAME BOY",r),e>=.64){ne.hLine(24,82,112,2);const a=(i||"CARTRIDGE").slice(0,20);Be(a,90,!0,3)}e>=.74&&Be(`${t} - CHK OK`,102,!0,2)}function Of(i,e,t){ne.clear(0),ne.fillRect(0,0,160,18,1),Be("EVER-CART FLASH",5,!1,0),ne.fillRectDither(0,18,160,3,3,2),Be("LOCAL .GB / .GBC",28,!0,1),Be("SM83 EMULATOR",38,!0,3),ne.strokeRect(12,52,136,46,1),ne.fillRectDither(13,53,134,44,2,0);const n=["LOAD LOCAL ROM","RUN SM83 DEMO"];for(let s=0;s<n.length;s++){const r=61+s*18;s===i?(ne.fillRect(18,r-3,124,13,1),Be(`> ${n[s]}`,r,!0,0)):(ne.fillRect(18,r-3,124,13,0),Be(n[s],r,!0,1))}t?(ne.fillRect(6,105,148,12,1),Be(t.slice(0,28),108,!0,0)):Math.floor(e/15)%2===0&&Be("OR DROP .GB FILE",107,!0,1),ne.hLine(8,124,144,3),De("A:SELECT   ESC:CART",14,130,1)}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Yl="187",ys={ROTATE:0,DOLLY:1,PAN:2},xs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Ff=0,Ic=1,Bf=2,da=1,gu=2,Qs=3,qi=0,fn=1,zn=2,bs=0,ir=1,Nc=2,Uc=3,Oc=4,kf=5,ps=100,Hf=101,Gf=102,zf=103,Vf=104,Wf=200,Xf=201,Yf=202,qf=203,_u=204,xu=205,Kf=206,jf=207,Zf=208,$f=209,Jf=210,Qf=211,ep=212,tp=213,np=214,Vo=0,Wo=1,Xo=2,dr=3,Yo=4,qo=5,Ko=6,jo=7,vu=0,ip=1,sp=2,li=0,Su=1,Mu=2,yu=3,ql=4,bu=5,Eu=6,Tu=7,wu=300,Rs=301,fr=302,Ka=303,ja=304,On=1e3,In=1001,Zo=1002,qt=1003,rp=1004,Ur=1005,dn=1006,Za=1007,bi=1008,un=1009,Au=1010,Ru=1011,pr=1012,Kl=1013,Yn=1014,Vn=1015,qn=1016,jl=1017,Zl=1018,Cs=1020,Cu=35902,Pu=35899,Lu=1021,Du=1022,Wn=1023,Ai=1026,Ei=1027,$l=1028,Jl=1029,Ki=1030,Ql=1031,ec=1033,fa=33776,pa=33777,ma=33778,ga=33779,$o=35840,Jo=35841,Qo=35842,el=35843,tl=36196,nl=37492,il=37496,sl=37488,rl=37489,ba=37490,al=37491,ol=37808,ll=37809,cl=37810,hl=37811,ul=37812,dl=37813,fl=37814,pl=37815,ml=37816,gl=37817,_l=37818,xl=37819,vl=37820,Sl=37821,Ml=36492,yl=36494,bl=36495,El=36283,Tl=36284,Ea=36285,wl=36286,ap=3200,Al=0,op=1,Mi="",Gt="srgb",Ta="srgb-linear",wa="linear",At="srgb",$a=7680,lp=519,cp=512,hp=513,up=514,Iu=515,dp=516,fp=517,Nu=518,Uu=519,pp=35044,Fc="300 es",Nn=2e3,mr=2001;function mp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Aa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function gp(){const i=Aa("canvas");return i.style.display="block",i}const Bc={};function kc(...i){const e="THREE."+i.shift();console.log(e,...i)}function Ou(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ke(...i){i=Ou(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function _t(...i){i=Ou(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Es(...i){const e=i.join(" ");e in Bc||(Bc[e]=!0,Ke(...i))}function _p(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const xp={[Vo]:Vo,[Xo]:Ko,[Yo]:Yo,[dr]:qo,[Wo]:Wo,[Ko]:Xo,[jo]:jo,[qo]:dr};class Li{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],_a=Math.PI/180,Rl=180/Math.PI;function Ns(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]+"-"+tn[e&255]+tn[e>>8&255]+"-"+tn[e>>16&15|64]+tn[e>>24&255]+"-"+tn[t&63|128]+tn[t>>8&255]+"-"+tn[t>>16&255]+tn[t>>24&255]+tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]).toLowerCase()}function rt(i,e,t){return Math.max(e,Math.min(t,i))}function vp(i,e){return(i%e+e)%e}function Ja(i,e,t){return(1-t)*i+t*e}function Sp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function tc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Mp(i,e){if(e.constructor===Float32Array)return i;const t=tc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function yp(i,e){if(e.constructor===Float32Array)return i;const t=tc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const bp={DEG2RAD:_a},Sc=class Sc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Sc.prototype.isVector2=!0;let re=Sc;class gn{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],d=n[s+3],f=r[a+0],p=r[a+1],g=r[a+2],v=r[a+3];if(d!==v||l!==f||c!==p||u!==g){let m=l*f+c*p+u*g+d*v;m<0&&(f=-f,p=-p,g=-g,v=-v,m=-m);let _=1-o;if(m<.9995){const y=Math.acos(m),T=Math.sin(y);_=Math.sin(_*y)/T,o=Math.sin(o*y)/T,l=l*_+f*o,c=c*_+p*o,u=u*_+g*o,d=d*_+v*o}else{l=l*_+f*o,c=c*_+p*o,u=u*_+g*o,d=d*_+v*o;const y=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=y,c*=y,u*=y,d*=y}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],d=r[a],f=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+u*d+l*p-c*f,e[t+1]=l*g+u*f+c*d-o*p,e[t+2]=c*g+u*p+o*f-l*d,e[t+3]=u*g-o*d-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),d=o(r/2),f=l(n/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*u*d+c*p*g,this._y=c*p*d-f*u*g,this._z=c*u*g+f*p*d,this._w=c*u*d-f*p*g;break;case"YXZ":this._x=f*u*d+c*p*g,this._y=c*p*d-f*u*g,this._z=c*u*g-f*p*d,this._w=c*u*d+f*p*g;break;case"ZXY":this._x=f*u*d-c*p*g,this._y=c*p*d+f*u*g,this._z=c*u*g+f*p*d,this._w=c*u*d-f*p*g;break;case"ZYX":this._x=f*u*d-c*p*g,this._y=c*p*d+f*u*g,this._z=c*u*g-f*p*d,this._w=c*u*d+f*p*g;break;case"YZX":this._x=f*u*d+c*p*g,this._y=c*p*d+f*u*g,this._z=c*u*g-f*p*d,this._w=c*u*d-f*p*g;break;case"XZY":this._x=f*u*d-c*p*g,this._y=c*p*d-f*u*g,this._z=c*u*g+f*p*d,this._w=c*u*d+f*p*g;break;default:Ke("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],f=n+o+d;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>d){const p=2*Math.sqrt(1+n-o-d);this._w=(u-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>d){const p=2*Math.sqrt(1+o-n-d);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+u)/p}else{const p=2*Math.sqrt(1+d-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Mc=class Mc{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Hc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Hc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*u,this.y=n+l*u+o*c-r*d,this.z=s+l*d+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Qa.copy(this).projectOnVector(e),this.sub(Qa)}reflect(e){return this.sub(Qa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Mc.prototype.isVector3=!0;let U=Mc;const Qa=new U,Hc=new gn,yc=class yc{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],d=n[7],f=n[2],p=n[5],g=n[8],v=s[0],m=s[3],_=s[6],y=s[1],T=s[4],M=s[7],w=s[2],A=s[5],x=s[8];return r[0]=a*v+o*y+l*w,r[3]=a*m+o*T+l*A,r[6]=a*_+o*M+l*x,r[1]=c*v+u*y+d*w,r[4]=c*m+u*T+d*A,r[7]=c*_+u*M+d*x,r[2]=f*v+p*y+g*w,r[5]=f*m+p*T+g*A,r[8]=f*_+p*M+g*x,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,f=o*l-u*r,p=c*r-a*l,g=t*d+n*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=d*v,e[1]=(s*c-u*n)*v,e[2]=(o*n-s*a)*v,e[3]=f*v,e[4]=(u*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=p*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Es("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(eo.makeScale(e,t)),this}rotate(e){return Es("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(eo.makeRotation(-e)),this}translate(e,t){return Es("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(eo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};yc.prototype.isMatrix3=!0;let je=yc;const eo=new je,Gc=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zc=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ep(){const i={enabled:!0,workingColorSpace:Ta,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===At&&(s.r=ci(s.r),s.g=ci(s.g),s.b=ci(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===At&&(s.r=Ts(s.r),s.g=Ts(s.g),s.b=Ts(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Mi?wa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ta]:{primaries:e,whitePoint:n,transfer:wa,toXYZ:Gc,fromXYZ:zc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Gt},outputColorSpaceConfig:{drawingBufferColorSpace:Gt}},[Gt]:{primaries:e,whitePoint:n,transfer:At,toXYZ:Gc,fromXYZ:zc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Gt}}}),i}const ft=Ep();function ci(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ts(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Qi;class Tp{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Qi===void 0&&(Qi=Aa("canvas")),Qi.width=e.width,Qi.height=e.height;const s=Qi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Qi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Aa("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ci(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ci(t[n]/255)*255):t[n]=ci(t[n]);return{data:t,width:e.width,height:e.height}}else return Ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let wp=0;class nc{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=Ns(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(to(s[a].image)):r.push(to(s[a]))}else r=to(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function to(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Tp.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ke("Texture: Unable to serialize Texture."),{})}let Ap=0;const no=new U;class an extends Li{constructor(e=an.DEFAULT_IMAGE,t=an.DEFAULT_MAPPING,n=In,s=In,r=dn,a=bi,o=Wn,l=un,c=an.DEFAULT_ANISOTROPY,u=Mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=Ns(),this.name="",this.source=new nc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new re(0,0),this.repeat=new re(1,1),this.center=new re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(no).x}get height(){return this.source.getSize(no).y}get depth(){return this.source.getSize(no).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ke(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==wu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case On:e.x=e.x-Math.floor(e.x);break;case In:e.x=e.x<0?0:1;break;case Zo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case On:e.y=e.y-Math.floor(e.y);break;case In:e.y=e.y<0?0:1;break;case Zo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=wu;an.DEFAULT_ANISOTROPY=1;const bc=class bc{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],u=l[4],d=l[8],f=l[1],p=l[5],g=l[9],v=l[2],m=l[6],_=l[10];if(Math.abs(u-f)<.01&&Math.abs(d-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const T=(c+1)/2,M=(p+1)/2,w=(_+1)/2,A=(u+f)/4,x=(d+v)/4,E=(g+m)/4;return T>M&&T>w?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=A/n,r=x/n):M>w?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=A/s,r=E/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=x/r,s=E/r),this.set(n,s,r,t),this}let y=Math.sqrt((m-g)*(m-g)+(d-v)*(d-v)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(d-v)/y,this.z=(f-u)/y,this.w=Math.acos((c+p+_-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this.w=rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this.w=rt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};bc.prototype.isVector4=!0;let Ft=bc;class Rp extends Li{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ft(0,0,e,t),this.scissorTest=!1,this.viewport=new Ft(0,0,e,t),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new an({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:dn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new nc(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Xn extends Rp{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Fu extends an{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=qt,this.minFilter=qt,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Cp extends an{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=qt,this.minFilter=qt,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Ca=class Ca{constructor(e,t,n,s,r,a,o,l,c,u,d,f,p,g,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,d,f,p,g,v,m)}set(e,t,n,s,r,a,o,l,c,u,d,f,p,g,v,m){const _=this.elements;return _[0]=e,_[4]=t,_[8]=n,_[12]=s,_[1]=r,_[5]=a,_[9]=o,_[13]=l,_[2]=c,_[6]=u,_[10]=d,_[14]=f,_[3]=p,_[7]=g,_[11]=v,_[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ca().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/es.setFromMatrixColumn(e,0).length(),r=1/es.setFromMatrixColumn(e,1).length(),a=1/es.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const f=a*u,p=a*d,g=o*u,v=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=p+g*c,t[5]=f-v*c,t[9]=-o*l,t[2]=v-f*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){const f=l*u,p=l*d,g=c*u,v=c*d;t[0]=f+v*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=p*o-g,t[6]=v+f*o,t[10]=a*l}else if(e.order==="ZXY"){const f=l*u,p=l*d,g=c*u,v=c*d;t[0]=f-v*o,t[4]=-a*d,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*u,t[9]=v-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const f=a*u,p=a*d,g=o*u,v=o*d;t[0]=l*u,t[4]=g*c-p,t[8]=f*c+v,t[1]=l*d,t[5]=v*c+f,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const f=a*l,p=a*c,g=o*l,v=o*c;t[0]=l*u,t[4]=v-f*d,t[8]=g*d+p,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=p*d+g,t[10]=f-v*d}else if(e.order==="XZY"){const f=a*l,p=a*c,g=o*l,v=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=f*d+v,t[5]=a*u,t[9]=p*d-g,t[2]=g*d-p,t[6]=o*u,t[10]=v*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Pp,e,Lp)}lookAt(e,t,n){const s=this.elements;return pn.subVectors(e,t),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),pi.crossVectors(n,pn),pi.lengthSq()===0&&(Math.abs(n.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),pi.crossVectors(n,pn)),pi.normalize(),Or.crossVectors(pn,pi),s[0]=pi.x,s[4]=Or.x,s[8]=pn.x,s[1]=pi.y,s[5]=Or.y,s[9]=pn.y,s[2]=pi.z,s[6]=Or.z,s[10]=pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],d=n[5],f=n[9],p=n[13],g=n[2],v=n[6],m=n[10],_=n[14],y=n[3],T=n[7],M=n[11],w=n[15],A=s[0],x=s[4],E=s[8],D=s[12],P=s[1],I=s[5],F=s[9],W=s[13],C=s[2],k=s[6],X=s[10],B=s[14],se=s[3],q=s[7],J=s[11],ee=s[15];return r[0]=a*A+o*P+l*C+c*se,r[4]=a*x+o*I+l*k+c*q,r[8]=a*E+o*F+l*X+c*J,r[12]=a*D+o*W+l*B+c*ee,r[1]=u*A+d*P+f*C+p*se,r[5]=u*x+d*I+f*k+p*q,r[9]=u*E+d*F+f*X+p*J,r[13]=u*D+d*W+f*B+p*ee,r[2]=g*A+v*P+m*C+_*se,r[6]=g*x+v*I+m*k+_*q,r[10]=g*E+v*F+m*X+_*J,r[14]=g*D+v*W+m*B+_*ee,r[3]=y*A+T*P+M*C+w*se,r[7]=y*x+T*I+M*k+w*q,r[11]=y*E+T*F+M*X+w*J,r[15]=y*D+T*W+M*B+w*ee,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],f=e[10],p=e[14],g=e[3],v=e[7],m=e[11],_=e[15],y=l*p-c*f,T=o*p-c*d,M=o*f-l*d,w=a*p-c*u,A=a*f-l*u,x=a*d-o*u;return t*(v*y-m*T+_*M)-n*(g*y-m*w+_*A)+s*(g*T-v*w+_*x)-r*(g*M-v*A+m*x)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],f=e[10],p=e[11],g=e[12],v=e[13],m=e[14],_=e[15],y=t*o-n*a,T=t*l-s*a,M=t*c-r*a,w=n*l-s*o,A=n*c-r*o,x=s*c-r*l,E=u*v-d*g,D=u*m-f*g,P=u*_-p*g,I=d*m-f*v,F=d*_-p*v,W=f*_-p*m,C=y*W-T*F+M*I+w*P-A*D+x*E;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const k=1/C;return e[0]=(o*W-l*F+c*I)*k,e[1]=(s*F-n*W-r*I)*k,e[2]=(v*x-m*A+_*w)*k,e[3]=(f*A-d*x-p*w)*k,e[4]=(l*P-a*W-c*D)*k,e[5]=(t*W-s*P+r*D)*k,e[6]=(m*M-g*x-_*T)*k,e[7]=(u*x-f*M+p*T)*k,e[8]=(a*F-o*P+c*E)*k,e[9]=(n*P-t*F-r*E)*k,e[10]=(g*A-v*M+_*y)*k,e[11]=(d*M-u*A-p*y)*k,e[12]=(o*D-a*I-l*E)*k,e[13]=(t*I-n*D+s*E)*k,e[14]=(v*T-g*w-m*y)*k,e[15]=(u*w-d*T+f*y)*k,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,d=o+o,f=r*c,p=r*u,g=r*d,v=a*u,m=a*d,_=o*d,y=l*c,T=l*u,M=l*d,w=n.x,A=n.y,x=n.z;return s[0]=(1-(v+_))*w,s[1]=(p+M)*w,s[2]=(g-T)*w,s[3]=0,s[4]=(p-M)*A,s[5]=(1-(f+_))*A,s[6]=(m+y)*A,s[7]=0,s[8]=(g+T)*x,s[9]=(m-y)*x,s[10]=(1-(f+v))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=es.set(s[0],s[1],s[2]).length();const o=es.set(s[4],s[5],s[6]).length(),l=es.set(s[8],s[9],s[10]).length();r<0&&(a=-a),wn.copy(this);const c=1/a,u=1/o,d=1/l;return wn.elements[0]*=c,wn.elements[1]*=c,wn.elements[2]*=c,wn.elements[4]*=u,wn.elements[5]*=u,wn.elements[6]*=u,wn.elements[8]*=d,wn.elements[9]*=d,wn.elements[10]*=d,t.setFromRotationMatrix(wn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Nn,l=!1){const c=this.elements,u=2*r/(t-e),d=2*r/(n-s),f=(t+e)/(t-e),p=(n+s)/(n-s);let g,v;if(l)g=r/(a-r),v=a*r/(a-r);else if(o===Nn)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===mr)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Nn,l=!1){const c=this.elements,u=2/(t-e),d=2/(n-s),f=-(t+e)/(t-e),p=-(n+s)/(n-s);let g,v;if(l)g=1/(a-r),v=a/(a-r);else if(o===Nn)g=-2/(a-r),v=-(a+r)/(a-r);else if(o===mr)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Ca.prototype.isMatrix4=!0;let It=Ca;const es=new U,wn=new It,Pp=new U(0,0,0),Lp=new U(1,1,1),pi=new U,Or=new U,pn=new U,Vc=new It,Wc=new gn;class Ri{constructor(e=0,t=0,n=0,s=Ri.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],d=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(rt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-rt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(rt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Vc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Vc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Wc.setFromEuler(this),this.setFromQuaternion(Wc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ri.DEFAULT_ORDER="XYZ";class ic{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Dp=0;const Xc=new U,ts=new gn,$n=new It,Fr=new U,Ys=new U,Ip=new U,Np=new gn,Yc=new U(1,0,0),qc=new U(0,1,0),Kc=new U(0,0,1),jc={type:"added"},Up={type:"removed"},ns={type:"childadded",child:null},io={type:"childremoved",child:null};class Jt extends Li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Dp++}),this.uuid=Ns(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Jt.DEFAULT_UP.clone();const e=new U,t=new Ri,n=new gn,s=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new It},normalMatrix:{value:new je}}),this.matrix=new It,this.matrixWorld=new It,this.matrixAutoUpdate=Jt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ic,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ts.setFromAxisAngle(e,t),this.quaternion.multiply(ts),this}rotateOnWorldAxis(e,t){return ts.setFromAxisAngle(e,t),this.quaternion.premultiply(ts),this}rotateX(e){return this.rotateOnAxis(Yc,e)}rotateY(e){return this.rotateOnAxis(qc,e)}rotateZ(e){return this.rotateOnAxis(Kc,e)}translateOnAxis(e,t){return Xc.copy(e).applyQuaternion(this.quaternion),this.position.add(Xc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Yc,e)}translateY(e){return this.translateOnAxis(qc,e)}translateZ(e){return this.translateOnAxis(Kc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4($n.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Fr.copy(e):Fr.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$n.lookAt(Ys,Fr,this.up):$n.lookAt(Fr,Ys,this.up),this.quaternion.setFromRotationMatrix($n),s&&($n.extractRotation(s.matrixWorld),ts.setFromRotationMatrix($n),this.quaternion.premultiply(ts.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(_t("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(jc),ns.child=e,this.dispatchEvent(ns),ns.child=null):_t("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Up),io.child=e,this.dispatchEvent(io),io.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),$n.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),$n.multiply(e.parent.matrixWorld)),e.applyMatrix4($n),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(jc),ns.child=e,this.dispatchEvent(ns),ns.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,e,Ip),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,Np,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),f=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Jt.DEFAULT_UP=new U(0,1,0);Jt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class sn extends Jt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Op={type:"move"};class so{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new sn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new sn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new sn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,n),_=this._getHandJoint(c,v);m!==null&&(_.matrix.fromArray(m.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=m.radius),_.visible=m!==null}const u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=u.position.distanceTo(d.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Op)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new sn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Bu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mi={h:0,s:0,l:0},Br={h:0,s:0,l:0};function ro(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class at{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ft.workingColorSpace){return this.r=e,this.g=t,this.b=n,ft.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ft.workingColorSpace){if(e=vp(e,1),t=rt(t,0,1),n=rt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=ro(a,r,e+1/3),this.g=ro(a,r,e),this.b=ro(a,r,e-1/3)}return ft.colorSpaceToWorking(this,s),this}setStyle(e,t=Gt){function n(r){r!==void 0&&parseFloat(r)<1&&Ke("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ke("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Gt){const n=Bu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ci(e.r),this.g=ci(e.g),this.b=ci(e.b),this}copyLinearToSRGB(e){return this.r=Ts(e.r),this.g=Ts(e.g),this.b=Ts(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Gt){return ft.workingToColorSpace(nn.copy(this),e),Math.round(rt(nn.r*255,0,255))*65536+Math.round(rt(nn.g*255,0,255))*256+Math.round(rt(nn.b*255,0,255))}getHexString(e=Gt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.workingToColorSpace(nn.copy(this),t);const n=nn.r,s=nn.g,r=nn.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ft.workingColorSpace){return ft.workingToColorSpace(nn.copy(this),t),e.r=nn.r,e.g=nn.g,e.b=nn.b,e}getStyle(e=Gt){ft.workingToColorSpace(nn.copy(this),e);const t=nn.r,n=nn.g,s=nn.b;return e!==Gt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(mi),this.setHSL(mi.h+e,mi.s+t,mi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(mi),e.getHSL(Br);const n=Ja(mi.h,Br.h,t),s=Ja(mi.s,Br.s,t),r=Ja(mi.l,Br.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const nn=new at;at.NAMES=Bu;class sc{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new at(e),this.near=t,this.far=n}clone(){return new sc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class ku extends Jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ri,this.environmentIntensity=1,this.environmentRotation=new Ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const An=new U,Jn=new U,ao=new U,Qn=new U,is=new U,ss=new U,Zc=new U,oo=new U,lo=new U,co=new U,ho=new Ft,uo=new Ft,fo=new Ft;class Ln{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),An.subVectors(e,t),s.cross(An);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){An.subVectors(s,t),Jn.subVectors(n,t),ao.subVectors(e,t);const a=An.dot(An),o=An.dot(Jn),l=An.dot(ao),c=Jn.dot(Jn),u=Jn.dot(ao),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;const f=1/d,p=(c*l-o*u)*f,g=(a*u-o*l)*f;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Qn)===null?!1:Qn.x>=0&&Qn.y>=0&&Qn.x+Qn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Qn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Qn.x),l.addScaledVector(a,Qn.y),l.addScaledVector(o,Qn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return ho.setScalar(0),uo.setScalar(0),fo.setScalar(0),ho.fromBufferAttribute(e,t),uo.fromBufferAttribute(e,n),fo.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(ho,r.x),a.addScaledVector(uo,r.y),a.addScaledVector(fo,r.z),a}static isFrontFacing(e,t,n,s){return An.subVectors(n,t),Jn.subVectors(e,t),An.cross(Jn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return An.subVectors(this.c,this.b),Jn.subVectors(this.a,this.b),An.cross(Jn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ln.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Ln.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return Ln.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return Ln.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ln.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;is.subVectors(s,n),ss.subVectors(r,n),oo.subVectors(e,n);const l=is.dot(oo),c=ss.dot(oo);if(l<=0&&c<=0)return t.copy(n);lo.subVectors(e,s);const u=is.dot(lo),d=ss.dot(lo);if(u>=0&&d<=u)return t.copy(s);const f=l*d-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(is,a);co.subVectors(e,r);const p=is.dot(co),g=ss.dot(co);if(g>=0&&p<=g)return t.copy(r);const v=p*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(ss,o);const m=u*g-p*d;if(m<=0&&d-u>=0&&p-g>=0)return Zc.subVectors(r,s),o=(d-u)/(d-u+(p-g)),t.copy(s).addScaledVector(Zc,o);const _=1/(m+v+f);return a=v*_,o=f*_,t.copy(n).addScaledVector(is,a).addScaledVector(ss,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Er{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Rn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Rn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Rn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Rn):Rn.fromBufferAttribute(r,a),Rn.applyMatrix4(e.matrixWorld),this.expandByPoint(Rn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),kr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),kr.copy(n.boundingBox)),kr.applyMatrix4(e.matrixWorld),this.union(kr)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Rn),Rn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(qs),Hr.subVectors(this.max,qs),rs.subVectors(e.a,qs),as.subVectors(e.b,qs),os.subVectors(e.c,qs),gi.subVectors(as,rs),_i.subVectors(os,as),Bi.subVectors(rs,os);let t=[0,-gi.z,gi.y,0,-_i.z,_i.y,0,-Bi.z,Bi.y,gi.z,0,-gi.x,_i.z,0,-_i.x,Bi.z,0,-Bi.x,-gi.y,gi.x,0,-_i.y,_i.x,0,-Bi.y,Bi.x,0];return!po(t,rs,as,os,Hr)||(t=[1,0,0,0,1,0,0,0,1],!po(t,rs,as,os,Hr))?!1:(Gr.crossVectors(gi,_i),t=[Gr.x,Gr.y,Gr.z],po(t,rs,as,os,Hr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Rn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Rn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ei),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ei=[new U,new U,new U,new U,new U,new U,new U,new U],Rn=new U,kr=new Er,rs=new U,as=new U,os=new U,gi=new U,_i=new U,Bi=new U,qs=new U,Hr=new U,Gr=new U,ki=new U;function po(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ki.fromArray(i,r);const o=s.x*Math.abs(ki.x)+s.y*Math.abs(ki.y)+s.z*Math.abs(ki.z),l=e.dot(ki),c=t.dot(ki),u=n.dot(ki);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const zt=new U,zr=new re;let Fp=0;class wi extends Li{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Fp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=pp,this.updateRanges=[],this.gpuType=Vn,this.version=0,this._normalizationScale=e!==void 0?tc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)zr.fromBufferAttribute(this,t),zr.applyMatrix3(e),this.setXY(t,zr.x,zr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix3(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Mp(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):yp(e,this.array)}}class Hu extends wi{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Gu extends wi{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Pt extends wi{constructor(e,t,n){super(new Float32Array(e),t,n)}}const Bp=new Er,Ks=new U,mo=new U;class rc{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Bp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ks.subVectors(e,this.center);const t=Ks.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ks,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(mo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ks.copy(e.center).add(mo)),this.expandByPoint(Ks.copy(e.center).sub(mo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let kp=0;const Mn=new It,go=new Jt,ls=new U,mn=new Er,js=new Er,$t=new U;class Sn extends Li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=Ns(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(mp(e)?Gu:Hu)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Mn.makeRotationFromQuaternion(e),this.applyMatrix4(Mn),this}rotateX(e){return Mn.makeRotationX(e),this.applyMatrix4(Mn),this}rotateY(e){return Mn.makeRotationY(e),this.applyMatrix4(Mn),this}rotateZ(e){return Mn.makeRotationZ(e),this.applyMatrix4(Mn),this}translate(e,t,n){return Mn.makeTranslation(e,t,n),this.applyMatrix4(Mn),this}scale(e,t,n){return Mn.makeScale(e,t,n),this.applyMatrix4(Mn),this}lookAt(e){return go.lookAt(e),go.updateMatrix(),this.applyMatrix4(go.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ls).negate(),this.translate(ls.x,ls.y,ls.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Pt(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Er);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){_t("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];mn.setFromBufferAttribute(r),this.morphTargetsRelative?($t.addVectors(this.boundingBox.min,mn.min),this.boundingBox.expandByPoint($t),$t.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint($t)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&_t('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rc);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){_t("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){const n=this.boundingSphere.center;if(mn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];js.setFromBufferAttribute(o),this.morphTargetsRelative?($t.addVectors(mn.min,js.min),mn.expandByPoint($t),$t.addVectors(mn.max,js.max),mn.expandByPoint($t)):(mn.expandByPoint(js.min),mn.expandByPoint(js.max))}mn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)$t.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared($t));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)$t.fromBufferAttribute(o,c),l&&(ls.fromBufferAttribute(e,c),$t.add(ls)),s=Math.max(s,n.distanceToSquared($t))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&_t('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){_t("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new wi(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)o[D]=new U,l[D]=new U;const u=new U,d=new U,f=new U,p=new re,g=new re,v=new re,m=new U,_=new U;function y(D,P,I){c[D]=c[P]=c[I]=1,u.fromBufferAttribute(n,D),d.fromBufferAttribute(n,P),f.fromBufferAttribute(n,I),p.fromBufferAttribute(r,D),g.fromBufferAttribute(r,P),v.fromBufferAttribute(r,I),d.sub(u),f.sub(u),g.sub(p),v.sub(p);const F=1/(g.x*v.y-v.x*g.y);isFinite(F)&&(m.copy(d).multiplyScalar(v.y).addScaledVector(f,-g.y).multiplyScalar(F),_.copy(f).multiplyScalar(g.x).addScaledVector(d,-v.x).multiplyScalar(F),o[D].add(m),o[P].add(m),o[I].add(m),l[D].add(_),l[P].add(_),l[I].add(_))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let D=0,P=T.length;D<P;++D){const I=T[D],F=I.start,W=I.count;for(let C=F,k=F+W;C<k;C+=3)y(e.getX(C+0),e.getX(C+1),e.getX(C+2))}const M=new U,w=new U,A=new U,x=new U;function E(D){A.fromBufferAttribute(s,D),x.copy(A);const P=o[D];M.copy(P),M.sub(A.multiplyScalar(A.dot(P))).normalize(),w.crossVectors(x,P);const F=w.dot(l[D])<0?-1:1;a.setXYZW(D,M.x,M.y,M.z,F)}for(let D=0,P=n.count;D<P;++D)c[D]&&E(D);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new wi(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);const s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,u=new U,d=new U;if(e)for(let f=0,p=e.count;f<p;f+=3){const g=e.getX(f+0),v=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)$t.fromBufferAttribute(e,t),$t.normalize(),e.setXYZ(t,$t.x,$t.y,$t.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,d=o.normalized,f=new c.constructor(l.length*u);let p=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*u;for(let _=0;_<u;_++)f[g++]=c[p++]}return new wi(f,u,d)}if(this.index===null)return Ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Sn,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){const f=c[u],p=e(f,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let d=0,f=c.length;d<f;d++){const p=c[d];u.push(p.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(t))}const r=e.morphAttributes;for(const c in r){const u=[],d=r[c];for(let f=0,p=d.length;f<p;f++)u.push(d[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const _o=new U,Hp=new U,Gp=new je;class ni{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=_o.subVectors(n,t).cross(Hp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(_o),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Gp.getNormalMatrix(e),s=this.coplanarPoint(_o).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let zp=0;class Tr extends Li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=Ns(),this.name="",this.type="Material",this.blending=ir,this.side=qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_u,this.blendDst=xu,this.blendEquation=ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new at(0,0,0),this.blendAlpha=0,this.depthFunc=dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=lp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$a,this.stencilZFail=$a,this.stencilZPass=$a,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Ke(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new at().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ni().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new re().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new re().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const ti=new U,xo=new U,Vr=new U,Wr=new U;class ac{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ti)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ti.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ti.copy(this.origin).addScaledVector(this.direction,t),ti.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){xo.copy(e).add(t).multiplyScalar(.5),Vr.copy(t).sub(e).normalize(),Wr.copy(this.origin).sub(xo);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Vr),o=Wr.dot(this.direction),l=-Wr.dot(Vr),c=Wr.lengthSq(),u=Math.abs(1-a*a);let d,f,p,g;if(u>0)if(d=a*l-o,f=a*o-l,g=r*u,d>=0)if(f>=-g)if(f<=g){const v=1/u;d*=v,f*=v,p=d*(d+a*f+2*o)+f*(a*d+f+2*l)+c}else f=r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+c;else f<=-g?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+f*(f+2*l)+c):f<=g?(d=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+f*(f+2*l)+c);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(xo).addScaledVector(Vr,f),p}intersectSphere(e,t){if(e.radius<0)return null;ti.subVectors(e.center,this.origin);const n=ti.dot(this.direction),s=ti.dot(ti)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(o=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ti)!==null}intersectTriangle(e,t,n,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=e.x-a.x,f=e.y-a.y,p=e.z-a.z,g=t.x-a.x,v=t.y-a.y,m=t.z-a.z,_=n.x-a.x,y=n.y-a.y,T=n.z-a.z,M=Math.abs(l),w=Math.abs(c),A=Math.abs(u);let x,E,D,P,I,F,W,C,k,X,B,se;if(M>=w&&M>=A?(D=l,F=d,k=g,se=_,l>=0?(x=c,E=u,P=f,I=p,W=v,C=m,X=y,B=T):(x=u,E=c,P=p,I=f,W=m,C=v,X=T,B=y)):w>=A?(D=c,F=f,k=v,se=y,c>=0?(x=u,E=l,P=p,I=d,W=m,C=g,X=T,B=_):(x=l,E=u,P=d,I=p,W=g,C=m,X=_,B=T)):(D=u,F=p,k=m,se=T,u>=0?(x=l,E=c,P=d,I=f,W=g,C=v,X=_,B=y):(x=c,E=l,P=f,I=d,W=v,C=g,X=y,B=_)),D===0)return null;const q=x/D,J=E/D,ee=1/D,Ee=P-q*F,Ue=I-J*F,j=W-q*k,ve=C-J*k,we=X-q*se,ke=B-J*se,Me=we*ve-ke*j,Ge=Ee*ke-Ue*we,Rt=j*Ue-ve*Ee;if(s){if(Me<0||Ge<0||Rt<0)return null}else if((Me<0||Ge<0||Rt<0)&&(Me>0||Ge>0||Rt>0))return null;const Ve=Me+Ge+Rt;if(Ve===0)return null;const Qe=ee*(Me*F+Ge*k+Rt*se);return(Ve>0?Qe<0:Qe>0)?null:this.at(Qe/Ve,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Wi extends Tr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new at(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.combine=vu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const $c=new It,Hi=new ac,Xr=new rc,Jc=new U,Yr=new U,qr=new U,Kr=new U,vo=new U,jr=new U,Qc=new U,Zr=new U;class Re extends Jt{constructor(e=new Sn,t=new Wi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){jr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=o[l],d=r[l];u!==0&&(vo.fromBufferAttribute(d,e),a?jr.addScaledVector(vo,u):jr.addScaledVector(vo.sub(t),u))}t.add(jr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Xr.copy(n.boundingSphere),Xr.applyMatrix4(r),Hi.copy(e.ray).recast(e.near),!(Xr.containsPoint(Hi.origin)===!1&&(Hi.intersectSphere(Xr,Jc)===null||Hi.origin.distanceToSquared(Jc)>(e.far-e.near)**2))&&($c.copy(r).invert(),Hi.copy(e.ray).applyMatrix4($c),!(n.boundingBox!==null&&Hi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Hi)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){const m=f[g],_=a[m.materialIndex],y=Math.max(m.start,p.start),T=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let M=y,w=T;M<w;M+=3){const A=o.getX(M),x=o.getX(M+1),E=o.getX(M+2);s=$r(this,_,e,n,c,u,d,A,x,E),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let m=g,_=v;m<_;m+=3){const y=o.getX(m),T=o.getX(m+1),M=o.getX(m+2);s=$r(this,a,e,n,c,u,d,y,T,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){const m=f[g],_=a[m.materialIndex],y=Math.max(m.start,p.start),T=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let M=y,w=T;M<w;M+=3){const A=M,x=M+1,E=M+2;s=$r(this,_,e,n,c,u,d,A,x,E),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=g,_=v;m<_;m+=3){const y=m,T=m+1,M=m+2;s=$r(this,a,e,n,c,u,d,y,T,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function Vp(i,e,t,n,s,r,a,o){let l;if(e.side===fn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===qi,o),l===null)return null;Zr.copy(o),Zr.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Zr);return c<t.near||c>t.far?null:{distance:c,point:Zr.clone(),object:i}}function $r(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Yr),i.getVertexPosition(l,qr),i.getVertexPosition(c,Kr);const u=Vp(i,e,t,n,Yr,qr,Kr,Qc);if(u){const d=new U;Ln.getBarycoord(Qc,Yr,qr,Kr,d),s&&(u.uv=Ln.getInterpolatedAttribute(s,o,l,c,d,new re)),r&&(u.uv1=Ln.getInterpolatedAttribute(r,o,l,c,d,new re)),a&&(u.normal=Ln.getInterpolatedAttribute(a,o,l,c,d,new U),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new U,materialIndex:0};Ln.getNormal(Yr,qr,Kr,f.normal),u.face=f,u.barycoord=d}return u}class zu extends an{constructor(e=null,t=1,n=1,s,r,a,o,l,c=qt,u=qt,d,f){super(null,a,o,l,c,u,s,r,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Gi=new rc,Wp=new re(.5,.5),Jr=new U;class gr{constructor(e=new ni,t=new ni,n=new ni,s=new ni,r=new ni,a=new ni){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Nn,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],f=r[6],p=r[7],g=r[8],v=r[9],m=r[10],_=r[11],y=r[12],T=r[13],M=r[14],w=r[15];if(s[0].setComponents(c-a,p-u,_-g,w-y).normalize(),s[1].setComponents(c+a,p+u,_+g,w+y).normalize(),s[2].setComponents(c+o,p+d,_+v,w+T).normalize(),s[3].setComponents(c-o,p-d,_-v,w-T).normalize(),n)s[4].setComponents(l,f,m,M).normalize(),s[5].setComponents(c-l,p-f,_-m,w-M).normalize();else if(s[4].setComponents(c-l,p-f,_-m,w-M).normalize(),t===Nn)s[5].setComponents(c+l,p+f,_+m,w+M).normalize();else if(t===mr)s[5].setComponents(l,f,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Gi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gi)}intersectsSprite(e){Gi.center.set(0,0,0);const t=Wp.distanceTo(e.center);return Gi.radius=.7071067811865476+t,Gi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gi)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Jr.x=s.normal.x>0?e.max.x:e.min.x,Jr.y=s.normal.y>0?e.max.y:e.min.y,Jr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Jr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const eh=new It;class oc{constructor(){this.coordinateSystem=Nn,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];eh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new gr),n[s].setFromProjectionMatrix(eh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new gr),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new oc().copy(this)}}class Vu extends an{constructor(e=[],t=Rs,n,s,r,a,o,l,c,u){super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Un extends an{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ps extends an{constructor(e,t,n=Yn,s,r,a,o=qt,l=qt,c,u=Ai,d=1){if(u!==Ai&&u!==Ei)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:d};super(f,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new nc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Wu extends Ps{constructor(e,t=Yn,n=Rs,s,r,a=qt,o=qt,l,c=Ai){const u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Xu extends an{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class kt extends Sn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],u=[],d=[];let f=0,p=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Pt(c,3)),this.setAttribute("normal",new Pt(u,3)),this.setAttribute("uv",new Pt(d,2));function g(v,m,_,y,T,M,w,A,x,E,D){const P=M/x,I=w/E,F=M/2,W=w/2,C=A/2,k=x+1,X=E+1;let B=0,se=0;const q=new U;for(let J=0;J<X;J++){const ee=J*I-W;for(let Ee=0;Ee<k;Ee++){const Ue=Ee*P-F;q[v]=Ue*y,q[m]=ee*T,q[_]=C,c.push(q.x,q.y,q.z),q[v]=0,q[m]=0,q[_]=A>0?1:-1,u.push(q.x,q.y,q.z),d.push(Ee/x),d.push(1-J/E),B+=1}}for(let J=0;J<E;J++)for(let ee=0;ee<x;ee++){const Ee=f+ee+k*J,Ue=f+ee+k*(J+1),j=f+(ee+1)+k*(J+1),ve=f+(ee+1)+k*J;l.push(Ee,Ue,ve),l.push(Ue,j,ve),se+=6}o.addGroup(p,se,D),p+=se,f+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new kt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class bn extends Sn{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],d=[],f=[],p=[];let g=0;const v=[],m=n/2;let _=0;y(),a===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new Pt(d,3)),this.setAttribute("normal",new Pt(f,3)),this.setAttribute("uv",new Pt(p,2));function y(){const M=new U,w=new U;let A=0;const x=(t-e)/n;for(let E=0;E<=r;E++){const D=[],P=E/r,I=P*(t-e)+e;for(let F=0;F<=s;F++){const W=F/s,C=W*l+o,k=Math.sin(C),X=Math.cos(C);w.x=I*k,w.y=-P*n+m,w.z=I*X,d.push(w.x,w.y,w.z),M.set(k,x,X).normalize(),f.push(M.x,M.y,M.z),p.push(W,1-P),D.push(g++)}v.push(D)}for(let E=0;E<s;E++)for(let D=0;D<r;D++){const P=v[D][E],I=v[D+1][E],F=v[D+1][E+1],W=v[D][E+1];(e>0||D!==0)&&(u.push(P,I,W),A+=3),(t>0||D!==r-1)&&(u.push(I,F,W),A+=3)}c.addGroup(_,A,0),_+=A}function T(M){const w=g,A=new re,x=new U;let E=0;const D=M===!0?e:t,P=M===!0?1:-1;for(let F=1;F<=s;F++)d.push(0,m*P,0),f.push(0,P,0),p.push(.5,.5),g++;const I=g;for(let F=0;F<=s;F++){const C=F/s*l+o,k=Math.cos(C),X=Math.sin(C);x.x=D*X,x.y=m*P,x.z=D*k,d.push(x.x,x.y,x.z),f.push(0,P,0),A.x=k*.5+.5,A.y=X*.5*P+.5,p.push(A.x,A.y),g++}for(let F=0;F<s;F++){const W=w+F,C=I+F;M===!0?u.push(C,C+1,W):u.push(C+1,C,W),E+=3}c.addGroup(_,E,M===!0?1:2),_+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class lc extends bn{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new lc(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Kn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ke("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const u=n[s],f=n[s+1]-u,p=(a-u)/f;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new re:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new U,s=[],r=[],a=[],o=new U,l=new It;for(let p=0;p<=e;p++){const g=p/e;s[p]=this.getTangentAt(g,new U)}r[0]=new U,a[0]=new U;let c=Number.MAX_VALUE;const u=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(rt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(rt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class cc extends Kn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new re){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*u-p*d+this.aX,c=f*d+p*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Xp extends cc{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function hc(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,d){let f=(a-r)/c-(o-r)/(c+u)+(o-a)/u,p=(o-a)/u-(l-a)/(u+d)+(l-o)/d;f*=u,p*=u,s(a,o,f,p)},calc:function(r){const a=r*r,o=a*r;return i+e*r+t*a+n*o}}}const th=new U,nh=new U,So=new hc,Mo=new hc,yo=new hc;class Yp extends Kn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new U){const n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(nh.subVectors(s[0],s[1]).add(s[0]),c=nh);const d=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(th.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=th),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(d),p),v=Math.pow(d.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(u),p);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),So.initNonuniformCatmullRom(c.x,d.x,f.x,u.x,g,v,m),Mo.initNonuniformCatmullRom(c.y,d.y,f.y,u.y,g,v,m),yo.initNonuniformCatmullRom(c.z,d.z,f.z,u.z,g,v,m)}else this.curveType==="catmullrom"&&(So.initCatmullRom(c.x,d.x,f.x,u.x,this.tension),Mo.initCatmullRom(c.y,d.y,f.y,u.y,this.tension),yo.initCatmullRom(c.z,d.z,f.z,u.z,this.tension));return n.set(So.calc(l),Mo.calc(l),yo.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new U().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function ih(i,e,t,n,s){const r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function qp(i,e){const t=1-i;return t*t*e}function Kp(i,e){return 2*(1-i)*i*e}function jp(i,e){return i*i*e}function sr(i,e,t,n){return qp(i,e)+Kp(i,t)+jp(i,n)}function Zp(i,e){const t=1-i;return t*t*t*e}function $p(i,e){const t=1-i;return 3*t*t*i*e}function Jp(i,e){return 3*(1-i)*i*i*e}function Qp(i,e){return i*i*i*e}function rr(i,e,t,n,s){return Zp(i,e)+$p(i,t)+Jp(i,n)+Qp(i,s)}class Yu extends Kn{constructor(e=new re,t=new re,n=new re,s=new re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new re){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(rr(e,s.x,r.x,a.x,o.x),rr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class em extends Kn{constructor(e=new U,t=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new U){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(rr(e,s.x,r.x,a.x,o.x),rr(e,s.y,r.y,a.y,o.y),rr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class qu extends Kn{constructor(e=new re,t=new re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new re){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class tm extends Kn{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ku extends Kn{constructor(e=new re,t=new re,n=new re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new re){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(sr(e,s.x,r.x,a.x),sr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class nm extends Kn{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(sr(e,s.x,r.x,a.x),sr(e,s.y,r.y,a.y),sr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ju extends Kn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new re){const n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(ih(o,l.x,c.x,u.x,d.x),ih(o,l.y,c.y,u.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new re().fromArray(s))}return this}}var Cl=Object.freeze({__proto__:null,ArcCurve:Xp,CatmullRomCurve3:Yp,CubicBezierCurve:Yu,CubicBezierCurve3:em,EllipseCurve:cc,LineCurve:qu,LineCurve3:tm,QuadraticBezierCurve:Ku,QuadraticBezierCurve3:nm,SplineCurve:ju});class im extends Kn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Cl[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new Cl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}class sh extends im{constructor(e){super(),this.type="Path",this.currentPoint=new re,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new qu(this.currentPoint.clone(),new re(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new Ku(this.currentPoint.clone(),new re(e,t),new re(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){const o=new Yu(this.currentPoint.clone(),new re(e,t),new re(n,s),new re(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new ju(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){const c=new cc(e,t,n,s,r,a,o,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Us extends sh{constructor(e){super(e),this.uuid=Ns(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new sh().fromJSON(s))}return this}}function sm(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=Zu(i,0,s,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=cm(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let u=o,d=l;for(let f=t;f<s;f+=t){const p=i[f],g=i[f+1];p<o&&(o=p),g<l&&(l=g),p>u&&(u=p),g>d&&(d=g)}c=Math.max(u-o,d-l),c=c!==0?32767/c:0}return _r(r,a,t,o,l,c,0),a}function Zu(i,e,t,n,s){let r;if(s===Sm(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=rh(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=rh(a/n|0,i[a],i[a+1],r);return r&&Ls(r,r.next)&&(vr(r),r=r.next),r}function ji(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ls(t,t.next)||Bt(t.prev,t,t.next)===0)){if(vr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function _r(i,e,t,n,s,r,a){if(!i)return;!a&&r&&pm(i,n,s,r);let o=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(r?am(i,n,s,r):rm(i)){e.push(l.i,i.i,c.i),vr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=om(ji(i),e),_r(i,e,t,n,s,r,2)):a===2&&lm(i,e,t,n,s,r):_r(ji(i),e,t,n,s,r,1);break}}}function rm(i){const e=i.prev,t=i,n=i.next;if(Bt(e,t,n)>=0)return!1;const s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,u=Math.min(s,r,a),d=Math.min(o,l,c),f=Math.max(s,r,a),p=Math.max(o,l,c);let g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=f&&g.y>=d&&g.y<=p&&er(s,o,r,l,a,c,g.x,g.y)&&Bt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function am(i,e,t,n){const s=i.prev,r=i,a=i.next;if(Bt(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,u=s.y,d=r.y,f=a.y,p=Math.min(o,l,c),g=Math.min(u,d,f),v=Math.max(o,l,c),m=Math.max(u,d,f),_=Pl(p,g,e,t,n),y=Pl(v,m,e,t,n);let T=i.prevZ,M=i.nextZ;for(;T&&T.z>=_&&M&&M.z<=y;){if(T.x>=p&&T.x<=v&&T.y>=g&&T.y<=m&&T!==s&&T!==a&&er(o,u,l,d,c,f,T.x,T.y)&&Bt(T.prev,T,T.next)>=0||(T=T.prevZ,M.x>=p&&M.x<=v&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&er(o,u,l,d,c,f,M.x,M.y)&&Bt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;T&&T.z>=_;){if(T.x>=p&&T.x<=v&&T.y>=g&&T.y<=m&&T!==s&&T!==a&&er(o,u,l,d,c,f,T.x,T.y)&&Bt(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;M&&M.z<=y;){if(M.x>=p&&M.x<=v&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&er(o,u,l,d,c,f,M.x,M.y)&&Bt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function om(i,e){let t=i;do{const n=t.prev,s=t.next.next;!Ls(n,s)&&Ju(n,t,t.next,s)&&xr(n,s)&&xr(s,n)&&(e.push(n.i,t.i,s.i),vr(t),vr(t.next),t=i=s),t=t.next}while(t!==i);return ji(t)}function lm(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&_m(a,o)){let l=Qu(a,o);a=ji(a,a.next),l=ji(l,l.next),_r(a,e,t,n,s,r,0),_r(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function cm(i,e,t,n){const s=[];for(let r=0,a=e.length;r<a;r++){const o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Zu(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(gm(c))}s.sort(hm);for(let r=0;r<s.length;r++)t=um(s[r],t);return t}function hm(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function um(i,e){const t=dm(i,e);if(!t)return e;const n=Qu(t,i);return ji(n,n.next),ji(t,t.next)}function dm(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,a;if(Ls(i,t))return t;do{if(Ls(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===n))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,l=a.x,c=a.y;let u=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&$u(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){const d=Math.abs(s-t.y)/(n-t.x);xr(t,i)&&(d<u||d===u&&(t.x>a.x||t.x===a.x&&fm(a,t)))&&(a=t,u=d)}t=t.next}while(t!==o);return a}function fm(i,e){return Bt(i.prev,i,e.prev)<0&&Bt(e.next,i,i.next)<0}function pm(i,e,t,n){let s=i;do s.z===0&&(s.z=Pl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,mm(s)}function mm(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Pl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function gm(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function $u(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function er(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&$u(i,e,t,n,s,r,a,o)}function _m(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!xm(i,e)&&(xr(i,e)&&xr(e,i)&&vm(i,e)&&(Bt(i.prev,i,e.prev)||Bt(i,e.prev,e))||Ls(i,e)&&Bt(i.prev,i,i.next)>0&&Bt(e.prev,e,e.next)>0)}function Bt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ls(i,e){return i.x===e.x&&i.y===e.y}function Ju(i,e,t,n){const s=ea(Bt(i,e,t)),r=ea(Bt(i,e,n)),a=ea(Bt(t,n,i)),o=ea(Bt(t,n,e));return!!(s!==r&&a!==o||s===0&&Qr(i,t,e)||r===0&&Qr(i,n,e)||a===0&&Qr(t,i,n)||o===0&&Qr(t,e,n))}function Qr(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ea(i){return i>0?1:i<0?-1:0}function xm(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Ju(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function xr(i,e){return Bt(i.prev,i,i.next)<0?Bt(i,e,i.next)>=0&&Bt(i,i.prev,e)>=0:Bt(i,e,i.prev)<0||Bt(i,i.next,e)<0}function vm(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Qu(i,e){const t=Ll(i.i,i.x,i.y),n=Ll(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function rh(i,e,t,n){const s=Ll(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function vr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ll(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Sm(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class Mm{static triangulate(e,t,n=2){return sm(e,t,n)}}class ri{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return ri.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];ah(e),oh(n,e);let a=e.length;t.forEach(ah);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,oh(n,t[l]);const o=Mm.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function ah(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function oh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class en extends Sn{constructor(e=new Us([new re(.5,.5),new re(-.5,.5),new re(-.5,-.5),new re(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];a(c)}this.setAttribute("position",new Pt(s,3)),this.setAttribute("uv",new Pt(r,2)),this.computeVertexNormals();function a(o){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const _=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:ym;let T,M=!1,w,A,x,E;if(_){T=_.getSpacedPoints(u),M=!0,f=!1;const ie=_.isCatmullRomCurve3?_.closed:!1;w=_.computeFrenetFrames(u,ie),A=new U,x=new U,E=new U}f||(m=0,p=0,g=0,v=0);const D=o.extractPoints(c);let P=D.shape;const I=D.holes;if(!ri.isClockWise(P)){P=P.reverse();for(let ie=0,ce=I.length;ie<ce;ie++){const he=I[ie];ri.isClockWise(he)&&(I[ie]=he.reverse())}}function W(ie){const he=10000000000000001e-36;let Ae=ie[0];for(let Se=1;Se<=ie.length;Se++){const Ye=Se%ie.length,Oe=ie[Ye],nt=Oe.x-Ae.x,et=Oe.y-Ae.y,ut=nt*nt+et*et,O=Math.max(Math.abs(Oe.x),Math.abs(Oe.y),Math.abs(Ae.x),Math.abs(Ae.y)),pt=he*O*O;if(ut<=pt){ie.splice(Ye,1),Se--;continue}Ae=Oe}}W(P),I.forEach(W);const C=I.length,k=P;for(let ie=0;ie<C;ie++){const ce=I[ie];P=P.concat(ce)}function X(ie,ce,he){return ce||_t("ExtrudeGeometry: vec does not exist"),ie.clone().addScaledVector(ce,he)}const B=P.length;function se(ie,ce,he){let Ae,Se,Ye;const Oe=ie.x-ce.x,nt=ie.y-ce.y,et=he.x-ie.x,ut=he.y-ie.y,O=Oe*Oe+nt*nt,pt=Oe*ut-nt*et;if(Math.abs(pt)>Number.EPSILON){const it=Math.sqrt(O),Et=Math.sqrt(et*et+ut*ut),_e=ce.x-nt/it,bt=ce.y+Oe/it,ze=he.x-ut/Et,We=he.y+et/Et,R=((ze-_e)*ut-(We-bt)*et)/(Oe*ut-nt*et);Ae=_e+Oe*R-ie.x,Se=bt+nt*R-ie.y;const S=Ae*Ae+Se*Se;if(S<=2)return new re(Ae,Se);Ye=Math.sqrt(S/2)}else{let it=!1;Oe>Number.EPSILON?et>Number.EPSILON&&(it=!0):Oe<-Number.EPSILON?et<-Number.EPSILON&&(it=!0):Math.sign(nt)===Math.sign(ut)&&(it=!0),it?(Ae=-nt,Se=Oe,Ye=Math.sqrt(O)):(Ae=Oe,Se=nt,Ye=Math.sqrt(O/2))}return new re(Ae/Ye,Se/Ye)}const q=[];for(let ie=0,ce=k.length,he=ce-1,Ae=ie+1;ie<ce;ie++,he++,Ae++)he===ce&&(he=0),Ae===ce&&(Ae=0),q[ie]=se(k[ie],k[he],k[Ae]);const J=[];let ee,Ee=q.concat();for(let ie=0,ce=C;ie<ce;ie++){const he=I[ie];ee=[];for(let Ae=0,Se=he.length,Ye=Se-1,Oe=Ae+1;Ae<Se;Ae++,Ye++,Oe++)Ye===Se&&(Ye=0),Oe===Se&&(Oe=0),ee[Ae]=se(he[Ae],he[Ye],he[Oe]);J.push(ee),Ee=Ee.concat(ee)}let Ue;if(m===0)Ue=ri.triangulateShape(k,I);else{const ie=[],ce=[];for(let he=0;he<m;he++){const Ae=he/m,Se=p*Math.cos(Ae*Math.PI/2),Ye=g*Math.sin(Ae*Math.PI/2)+v;for(let Oe=0,nt=k.length;Oe<nt;Oe++){const et=X(k[Oe],q[Oe],Ye);Ge(et.x,et.y,-Se),Ae===0&&ie.push(et)}for(let Oe=0,nt=C;Oe<nt;Oe++){const et=I[Oe];ee=J[Oe];const ut=[];for(let O=0,pt=et.length;O<pt;O++){const it=X(et[O],ee[O],Ye);Ge(it.x,it.y,-Se),Ae===0&&ut.push(it)}Ae===0&&ce.push(ut)}}Ue=ri.triangulateShape(ie,ce)}const j=Ue.length,ve=g+v;for(let ie=0;ie<B;ie++){const ce=f?X(P[ie],Ee[ie],ve):P[ie];M?(x.copy(w.normals[0]).multiplyScalar(ce.x),A.copy(w.binormals[0]).multiplyScalar(ce.y),E.copy(T[0]).add(x).add(A),Ge(E.x,E.y,E.z)):Ge(ce.x,ce.y,0)}for(let ie=1;ie<=u;ie++)for(let ce=0;ce<B;ce++){const he=f?X(P[ce],Ee[ce],ve):P[ce];M?(x.copy(w.normals[ie]).multiplyScalar(he.x),A.copy(w.binormals[ie]).multiplyScalar(he.y),E.copy(T[ie]).add(x).add(A),Ge(E.x,E.y,E.z)):Ge(he.x,he.y,d/u*ie)}for(let ie=m-1;ie>=0;ie--){const ce=ie/m,he=p*Math.cos(ce*Math.PI/2),Ae=g*Math.sin(ce*Math.PI/2)+v;for(let Se=0,Ye=k.length;Se<Ye;Se++){const Oe=X(k[Se],q[Se],Ae);Ge(Oe.x,Oe.y,d+he)}for(let Se=0,Ye=I.length;Se<Ye;Se++){const Oe=I[Se];ee=J[Se];for(let nt=0,et=Oe.length;nt<et;nt++){const ut=X(Oe[nt],ee[nt],Ae);M?Ge(ut.x,ut.y+T[u-1].y,T[u-1].x+he):Ge(ut.x,ut.y,d+he)}}}we(),ke();function we(){const ie=s.length/3;if(f){let ce=0,he=B*ce;for(let Ae=0;Ae<j;Ae++){const Se=Ue[Ae];Rt(Se[2]+he,Se[1]+he,Se[0]+he)}ce=u+m*2,he=B*ce;for(let Ae=0;Ae<j;Ae++){const Se=Ue[Ae];Rt(Se[0]+he,Se[1]+he,Se[2]+he)}}else{for(let ce=0;ce<j;ce++){const he=Ue[ce];Rt(he[2],he[1],he[0])}for(let ce=0;ce<j;ce++){const he=Ue[ce];Rt(he[0]+B*u,he[1]+B*u,he[2]+B*u)}}n.addGroup(ie,s.length/3-ie,0)}function ke(){const ie=s.length/3;let ce=0;Me(k,ce),ce+=k.length;for(let he=0,Ae=I.length;he<Ae;he++){const Se=I[he];Me(Se,ce),ce+=Se.length}n.addGroup(ie,s.length/3-ie,1)}function Me(ie,ce){let he=ie.length;for(;--he>=0;){const Ae=he;let Se=he-1;Se<0&&(Se=ie.length-1);for(let Ye=0,Oe=u+m*2;Ye<Oe;Ye++){const nt=B*Ye,et=B*(Ye+1),ut=ce+Ae+nt,O=ce+Se+nt,pt=ce+Se+et,it=ce+Ae+et;Ve(ut,O,pt,it)}}}function Ge(ie,ce,he){l.push(ie),l.push(ce),l.push(he)}function Rt(ie,ce,he){Qe(ie),Qe(ce),Qe(he);const Ae=s.length/3,Se=y.generateTopUV(n,s,Ae-3,Ae-2,Ae-1);tt(Se[0]),tt(Se[1]),tt(Se[2])}function Ve(ie,ce,he,Ae){Qe(ie),Qe(ce),Qe(Ae),Qe(ce),Qe(he),Qe(Ae);const Se=s.length/3,Ye=y.generateSideWallUV(n,s,Se-6,Se-3,Se-2,Se-1);tt(Ye[0]),tt(Ye[1]),tt(Ye[3]),tt(Ye[1]),tt(Ye[2]),tt(Ye[3])}function Qe(ie){s.push(l[ie*3+0]),s.push(l[ie*3+1]),s.push(l[ie*3+2])}function tt(ie){r.push(ie.x),r.push(ie.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return bm(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,a=e.shapes.length;r<a;r++){const o=t[e.shapes[r]];n.push(o)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Cl[s.type]().fromJSON(s)),new en(n,e.options)}}const ym={generateTopUV:function(i,e,t,n,s){const r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],u=e[s*3+1];return[new re(r,a),new re(o,l),new re(c,u)]},generateSideWallUV:function(i,e,t,n,s,r){const a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],d=e[n*3+2],f=e[s*3],p=e[s*3+1],g=e[s*3+2],v=e[r*3],m=e[r*3+1],_=e[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new re(a,1-l),new re(c,1-d),new re(f,1-g),new re(v,1-_)]:[new re(o,1-l),new re(u,1-d),new re(p,1-g),new re(m,1-_)]}};function bm(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class vn extends Sn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,d=e/o,f=t/l,p=[],g=[],v=[],m=[];for(let _=0;_<u;_++){const y=_*f-a;for(let T=0;T<c;T++){const M=T*d-r;g.push(M,-y,0),v.push(0,0,1),m.push(T/o),m.push(1-_/l)}}for(let _=0;_<l;_++)for(let y=0;y<o;y++){const T=y+c*_,M=y+c*(_+1),w=y+1+c*(_+1),A=y+1+c*_;p.push(T,M,A),p.push(M,w,A)}this.setIndex(p),this.setAttribute("position",new Pt(g,3)),this.setAttribute("normal",new Pt(v,3)),this.setAttribute("uv",new Pt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vn(e.width,e.height,e.widthSegments,e.heightSegments)}}class uc extends Sn{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],l=[],c=[],u=[];let d=e;const f=(t-e)/s,p=new U,g=new re;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){const _=r+m/n*a;p.x=d*Math.cos(_),p.y=d*Math.sin(_),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,u.push(g.x,g.y)}d+=f}for(let v=0;v<s;v++){const m=v*(n+1);for(let _=0;_<n;_++){const y=_+m,T=y,M=y+n+1,w=y+n+2,A=y+1;o.push(T,M,A),o.push(M,w,A)}}this.setIndex(o),this.setAttribute("position",new Pt(l,3)),this.setAttribute("normal",new Pt(c,3)),this.setAttribute("uv",new Pt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new uc(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class ar extends Sn{constructor(e=new Us([new re(0,.5),new re(-.5,-.5),new re(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],s=[],r=[],a=[];let o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Pt(s,3)),this.setAttribute("normal",new Pt(r,3)),this.setAttribute("uv",new Pt(a,2));function c(u){const d=s.length/3,f=u.extractPoints(t);let p=f.shape;const g=f.holes;ri.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,_=g.length;m<_;m++){const y=g[m];ri.isClockWise(y)===!0&&(g[m]=y.reverse())}const v=ri.triangulateShape(p,g);for(let m=0,_=g.length;m<_;m++){const y=g[m];p=p.concat(y)}for(let m=0,_=p.length;m<_;m++){const y=p[m];s.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let m=0,_=v.length;m<_;m++){const y=v[m],T=y[0]+d,M=y[1]+d,w=y[2]+d;n.push(T,M,w),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return Em(t,e)}static fromJSON(e,t){const n=[];for(let s=0,r=e.shapes.length;s<r;s++){const a=t[e.shapes[s]];n.push(a)}return new ar(n,e.curveSegments)}}function Em(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){const s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}class Ra extends Sn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const u=[],d=new U,f=new U,p=[],g=[],v=[],m=[];for(let _=0;_<=n;_++){const y=[],T=_/n,M=a+T*o,w=e*Math.cos(M),A=Math.sqrt(e*e-w*w);let x=0;_===0&&a===0?x=.5/t:_===n&&l===Math.PI&&(x=-.5/t);for(let E=0;E<=t;E++){const D=E/t,P=s+D*r;d.x=-A*Math.cos(P),d.y=w,d.z=A*Math.sin(P),g.push(d.x,d.y,d.z),f.copy(d).normalize(),v.push(f.x,f.y,f.z),m.push(D+x,1-T),y.push(c++)}u.push(y)}for(let _=0;_<n;_++)for(let y=0;y<t;y++){const T=u[_][y+1],M=u[_][y],w=u[_+1][y],A=u[_+1][y+1];(_!==0||a>0)&&p.push(T,M,A),(_!==n-1||l<Math.PI)&&p.push(M,w,A)}this.setIndex(p),this.setAttribute("position",new Pt(g,3)),this.setAttribute("normal",new Pt(v,3)),this.setAttribute("uv",new Pt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ra(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Fa extends Sn{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);const l=[],c=[],u=[],d=[],f=new U,p=new U,g=new U;for(let v=0;v<=n;v++){const m=a+v/n*o;for(let _=0;_<=s;_++){const y=_/s*r;p.x=(e+t*Math.cos(m))*Math.cos(y),p.y=(e+t*Math.cos(m))*Math.sin(y),p.z=t*Math.sin(m),c.push(p.x,p.y,p.z),f.x=e*Math.cos(y),f.y=e*Math.sin(y),g.subVectors(p,f).normalize(),u.push(g.x,g.y,g.z),d.push(_/s),d.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=s;m++){const _=(s+1)*v+m-1,y=(s+1)*(v-1)+m-1,T=(s+1)*(v-1)+m,M=(s+1)*v+m;l.push(_,y,M),l.push(y,T,M)}this.setIndex(l),this.setAttribute("position",new Pt(c,3)),this.setAttribute("normal",new Pt(u,3)),this.setAttribute("uv",new Pt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fa(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function Ds(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(lh(s))s.isRenderTargetTexture?(Ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(lh(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function on(i){const e={};for(let t=0;t<i.length;t++){const n=Ds(i[t]);for(const s in n)e[s]=n[s]}return e}function lh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Tm(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ed(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}const wm={clone:Ds,merge:on};var Am=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ci extends Tr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Am,this.fragmentShader=Rm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ds(e.uniforms),this.uniformsGroups=Tm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new at().setHex(s.value);break;case"v2":this.uniforms[n].value=new re().fromArray(s.value);break;case"v3":this.uniforms[n].value=new U().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ft().fromArray(s.value);break;case"m3":this.uniforms[n].value=new je().fromArray(s.value);break;case"m4":this.uniforms[n].value=new It().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Cm extends Ci{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Lt extends Tr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new at(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new at(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Al,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Pm extends Lt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new re(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return rt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new at(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new at(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new at(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Es('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Es('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Lm extends Tr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ap,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Dm extends Tr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class td extends Jt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new at(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Im extends td{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new at(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const bo=new It,ch=new U,hh=new U;class Nm{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new re(512,512),this.mapType=un,this.map=null,this.mapPass=null,this.matrix=new It,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new gr,this._frameExtents=new re(1,1),this._viewportCount=1,this._viewports=[new Ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;ch.setFromMatrixPosition(e.matrixWorld),t.position.copy(ch),hh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(hh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){bo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(bo,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===mr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(bo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const ta=new U,na=new gn,Bn=new U;class nd extends Jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new It,this.projectionMatrix=new It,this.projectionMatrixInverse=new It,this.coordinateSystem=Nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ta,na,Bn),Bn.x===1&&Bn.y===1&&Bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ta,na,Bn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ta,na,Bn),Bn.x===1&&Bn.y===1&&Bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ta,na,Bn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const xi=new U,uh=new re,dh=new re;class Cn extends nd{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Rl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(_a*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Rl*2*Math.atan(Math.tan(_a*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(xi.x,xi.y).multiplyScalar(-e/xi.z),xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xi.x,xi.y).multiplyScalar(-e/xi.z)}getViewSize(e,t){return this.getViewBounds(e,uh,dh),t.subVectors(dh,uh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(_a*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class id extends nd{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Um extends Nm{constructor(){super(new id(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Eo extends td{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.target=new Jt,this.shadow=new Um}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const cs=-90,hs=1;class Dl extends Jt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Cn(cs,hs,e,t);s.layers=this.layers,this.add(s);const r=new Cn(cs,hs,e,t);r.layers=this.layers,this.add(r);const a=new Cn(cs,hs,e,t);a.layers=this.layers,this.add(a);const o=new Cn(cs,hs,e,t);o.layers=this.layers,this.add(o);const l=new Cn(cs,hs,e,t);l.layers=this.layers,this.add(l);const c=new Cn(cs,hs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===Nn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===mr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,f,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Om extends Cn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const fh=new It;class Fm{constructor(e,t,n=0,s=1/0){this.ray=new ac(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new ic,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):_t("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return fh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(fh),this}intersectObject(e,t=!0,n=[]){return Il(e,this,n,t),n.sort(ph),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Il(e[s],this,n,t);return n.sort(ph),n}}function ph(i,e){return i.distance-e.distance}function Il(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)Il(r[a],e,t,!0)}}class mh{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=rt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(rt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Bm extends Li{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function gh(i,e,t,n){const s=km(n);switch(t){case Lu:return i*e;case $l:return i*e/s.components*s.byteLength;case Jl:return i*e/s.components*s.byteLength;case Ki:return i*e*2/s.components*s.byteLength;case Ql:return i*e*2/s.components*s.byteLength;case Du:return i*e*3/s.components*s.byteLength;case Wn:return i*e*4/s.components*s.byteLength;case ec:return i*e*4/s.components*s.byteLength;case fa:case pa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ma:case ga:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Jo:case el:return Math.max(i,16)*Math.max(e,8)/4;case $o:case Qo:return Math.max(i,8)*Math.max(e,8)/2;case tl:case nl:case sl:case rl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case il:case ba:case al:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ol:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ll:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case cl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case hl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ul:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case dl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case fl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case pl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ml:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case gl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case _l:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case xl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case vl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Sl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ml:case yl:case bl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case El:case Tl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ea:case wl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function km(i){switch(i){case un:case Au:return{byteLength:1,components:1};case pr:case Ru:case qn:return{byteLength:2,components:1};case jl:case Zl:return{byteLength:2,components:4};case Yn:case Kl:case Vn:return{byteLength:4,components:1};case Cu:case Pu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Yl}}));typeof window<"u"&&(window.__THREE__?Ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Yl);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function sd(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Hm(i){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,d=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){const u=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,u);else{d.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<d.length;p++){const g=d[f],v=d[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,d[f]=v)}d.length=f+1;for(let p=0,g=d.length;p<g;p++){const v=d[p];i.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Gm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zm=`#ifdef USE_ALPHAHASH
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
#endif`,Vm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ym=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qm=`#ifdef USE_AOMAP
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
#endif`,Km=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jm=`#ifdef USE_BATCHING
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
#endif`,Zm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$m=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,e0=`#ifdef USE_IRIDESCENCE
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
#endif`,t0=`#ifdef USE_BUMPMAP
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
#endif`,n0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,i0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,s0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,r0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,a0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,o0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,l0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,c0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,h0=`#define PI 3.141592653589793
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
} // validated`,u0=`vec3 transformedNormal = objectNormal;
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
#endif`,d0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,f0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,p0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,m0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,g0="gl_FragColor = linearToOutputTexel( gl_FragColor );",_0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,x0=`#ifdef USE_ENVMAP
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
#endif`,v0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,S0=`#ifdef USE_ENVMAP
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
#endif`,M0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,y0=`#ifdef USE_ENVMAP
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
#endif`,b0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,E0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,T0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,w0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,A0=`#ifdef USE_GRADIENTMAP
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
}`,R0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,C0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,P0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,L0=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,D0=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,I0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,N0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,U0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,O0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,F0=`PhysicalMaterial material;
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
#endif`,B0=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,k0=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,H0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,G0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,z0=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,V0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,W0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,X0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Y0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,q0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,K0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,j0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Z0=`#if defined( USE_POINTS_UV )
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
#endif`,$0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,J0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Q0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,eg=`#if defined( USE_MORPHCOLORS )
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
#endif`,tg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ng=`#ifdef USE_MORPHTARGETS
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
#endif`,ig=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,rg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ag=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,og=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,cg=`#ifdef USE_NORMALMAP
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
#endif`,hg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ug=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,dg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,pg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,gg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_g=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Sg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,bg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Eg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Tg=`float getShadowMask() {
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
}`,wg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ag=`#ifdef USE_SKINNING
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
#endif`,Rg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cg=`#ifdef USE_SKINNING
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
#endif`,Pg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Lg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Dg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ig=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ng=`#ifdef USE_TRANSMISSION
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
#endif`,Ug=`#ifdef USE_TRANSMISSION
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
#endif`,Og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Hg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gg=`uniform sampler2D t2D;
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
}`,zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vg=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yg=`#include <common>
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
}`,qg=`#if DEPTH_PACKING == 3200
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
}`,Kg=`#define DISTANCE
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
}`,jg=`#define DISTANCE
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
}`,Zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$g=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jg=`uniform float scale;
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
}`,Qg=`uniform vec3 diffuse;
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
}`,e_=`#include <common>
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
}`,t_=`uniform vec3 diffuse;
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
}`,n_=`#define LAMBERT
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
}`,i_=`#define LAMBERT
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
}`,s_=`#define MATCAP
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
}`,r_=`#define MATCAP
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
}`,a_=`#define NORMAL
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
}`,o_=`#define NORMAL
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
}`,l_=`#define PHONG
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
}`,c_=`#define PHONG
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
}`,h_=`#define STANDARD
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
}`,u_=`#define STANDARD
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
}`,d_=`#define TOON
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
}`,f_=`#define TOON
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
}`,p_=`uniform float size;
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
}`,m_=`uniform vec3 diffuse;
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
}`,g_=`#include <common>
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
}`,__=`uniform vec3 color;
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
}`,x_=`uniform float rotation;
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
}`,v_=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:Gm,alphahash_pars_fragment:zm,alphamap_fragment:Vm,alphamap_pars_fragment:Wm,alphatest_fragment:Xm,alphatest_pars_fragment:Ym,aomap_fragment:qm,aomap_pars_fragment:Km,batching_pars_vertex:jm,batching_vertex:Zm,begin_vertex:$m,beginnormal_vertex:Jm,bsdfs:Qm,iridescence_fragment:e0,bumpmap_pars_fragment:t0,clipping_planes_fragment:n0,clipping_planes_pars_fragment:i0,clipping_planes_pars_vertex:s0,clipping_planes_vertex:r0,color_fragment:a0,color_pars_fragment:o0,color_pars_vertex:l0,color_vertex:c0,common:h0,defaultnormal_vertex:u0,displacementmap_pars_vertex:d0,displacementmap_vertex:f0,emissivemap_fragment:p0,emissivemap_pars_fragment:m0,colorspace_fragment:g0,colorspace_pars_fragment:_0,envmap_fragment:x0,envmap_common_pars_fragment:v0,envmap_pars_fragment:S0,envmap_pars_vertex:M0,envmap_physical_pars_fragment:D0,envmap_vertex:y0,fog_vertex:b0,fog_pars_vertex:E0,fog_fragment:T0,fog_pars_fragment:w0,gradientmap_pars_fragment:A0,lightmap_pars_fragment:R0,lights_lambert_fragment:C0,lights_lambert_pars_fragment:P0,lights_pars_begin:L0,lights_toon_fragment:I0,lights_toon_pars_fragment:N0,lights_phong_fragment:U0,lights_phong_pars_fragment:O0,lights_physical_fragment:F0,lights_physical_pars_fragment:B0,lights_fragment_begin:k0,lights_fragment_maps:H0,lights_fragment_end:G0,lightprobes_pars_fragment:z0,logdepthbuf_fragment:V0,logdepthbuf_pars_fragment:W0,logdepthbuf_pars_vertex:X0,logdepthbuf_vertex:Y0,map_fragment:q0,map_pars_fragment:K0,map_particle_fragment:j0,map_particle_pars_fragment:Z0,metalnessmap_fragment:$0,metalnessmap_pars_fragment:J0,morphinstance_vertex:Q0,morphcolor_vertex:eg,morphnormal_vertex:tg,morphtarget_pars_vertex:ng,morphtarget_vertex:ig,normal_fragment_begin:sg,normal_fragment_maps:rg,normal_pars_fragment:ag,normal_pars_vertex:og,normal_vertex:lg,normalmap_pars_fragment:cg,clearcoat_normal_fragment_begin:hg,clearcoat_normal_fragment_maps:ug,clearcoat_pars_fragment:dg,iridescence_pars_fragment:fg,opaque_fragment:pg,packing:mg,premultiplied_alpha_fragment:gg,project_vertex:_g,dithering_fragment:xg,dithering_pars_fragment:vg,roughnessmap_fragment:Sg,roughnessmap_pars_fragment:Mg,shadowmap_pars_fragment:yg,shadowmap_pars_vertex:bg,shadowmap_vertex:Eg,shadowmask_pars_fragment:Tg,skinbase_vertex:wg,skinning_pars_vertex:Ag,skinning_vertex:Rg,skinnormal_vertex:Cg,specularmap_fragment:Pg,specularmap_pars_fragment:Lg,tonemapping_fragment:Dg,tonemapping_pars_fragment:Ig,transmission_fragment:Ng,transmission_pars_fragment:Ug,uv_pars_fragment:Og,uv_pars_vertex:Fg,uv_vertex:Bg,worldpos_vertex:kg,background_vert:Hg,background_frag:Gg,backgroundCube_vert:zg,backgroundCube_frag:Vg,cube_vert:Wg,cube_frag:Xg,depth_vert:Yg,depth_frag:qg,distance_vert:Kg,distance_frag:jg,equirect_vert:Zg,equirect_frag:$g,linedashed_vert:Jg,linedashed_frag:Qg,meshbasic_vert:e_,meshbasic_frag:t_,meshlambert_vert:n_,meshlambert_frag:i_,meshmatcap_vert:s_,meshmatcap_frag:r_,meshnormal_vert:a_,meshnormal_frag:o_,meshphong_vert:l_,meshphong_frag:c_,meshphysical_vert:h_,meshphysical_frag:u_,meshtoon_vert:d_,meshtoon_frag:f_,points_vert:p_,points_frag:m_,shadow_vert:g_,shadow_frag:__,sprite_vert:x_,sprite_frag:v_},Te={common:{diffuse:{value:new at(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new at(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new at(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new at(16777215)},opacity:{value:1},center:{value:new re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},Gn={basic:{uniforms:on([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:on([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new at(0)},envMapIntensity:{value:1}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:on([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new at(0)},specular:{value:new at(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:on([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new at(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:on([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new at(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:on([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:on([Te.points,Te.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:on([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:on([Te.common,Te.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:on([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:on([Te.sprite,Te.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distance:{uniforms:on([Te.common,Te.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distance_vert,fragmentShader:st.distance_frag},shadow:{uniforms:on([Te.lights,Te.fog,{color:{value:new at(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};Gn.physical={uniforms:on([Gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new at(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new at(0)},specularColor:{value:new at(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};const ia={r:0,b:0,g:0},S_=new It,rd=new je;rd.set(-1,0,0,0,1,0,0,0,1);function M_(i,e,t,n,s,r){const a=new at(0);let o=s===!0?0:1,l,c,u=null,d=0,f=null;function p(y){let T=y.isScene===!0?y.background:null;if(T&&T.isTexture){const M=y.backgroundBlurriness>0;T=e.get(T,M)}return T}function g(y){let T=!1;const M=p(y);M===null?m(a,o):M&&M.isColor&&(m(M,1),T=!0);const w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(y,T){const M=p(T);M&&M.isCubeTexture?(c===void 0&&(c=new Re(new kt(1,1,1),new Ci({name:"BackgroundCubeMaterial",uniforms:Ds(Gn.backgroundCube.uniforms),vertexShader:Gn.backgroundCube.vertexShader,fragmentShader:Gn.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,A,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(S_.makeRotationFromEuler(T.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(rd),c.material.toneMapped=ft.getTransfer(M.colorSpace)!==At,(u!==M||d!==M.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=M,d=M.version,f=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Re(new vn(2,2),new Ci({name:"BackgroundMaterial",uniforms:Ds(Gn.background.uniforms),vertexShader:Gn.background.vertexShader,fragmentShader:Gn.background.fragmentShader,side:qi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=ft.getTransfer(M.colorSpace)!==At,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||d!==M.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=M,d=M.version,f=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,T){y.getRGB(ia,ed(i)),t.buffers.color.setClear(ia.r,ia.g,ia.b,T,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,T=1){a.set(y),o=T,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,m(a,o)},render:g,addToRenderList:v,dispose:_}}function y_(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,a=!1;function o(I,F,W,C,k){let X=!1;const B=d(I,C,W,F);r!==B&&(r=B,c(r.object)),X=p(I,C,W,k),X&&g(I,C,W,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,M(I,F,W,C),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function u(I){return i.deleteVertexArray(I)}function d(I,F,W,C){const k=C.wireframe===!0;let X=n[F.id];X===void 0&&(X={},n[F.id]=X);const B=I.isInstancedMesh===!0?I.id:0;let se=X[B];se===void 0&&(se={},X[B]=se);let q=se[W.id];q===void 0&&(q={},se[W.id]=q);let J=q[k];return J===void 0&&(J=f(l()),q[k]=J),J}function f(I){const F=[],W=[],C=[];for(let k=0;k<t;k++)F[k]=0,W[k]=0,C[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:W,attributeDivisors:C,object:I,attributes:{},index:null}}function p(I,F,W,C){const k=r.attributes,X=F.attributes;let B=0;const se=W.getAttributes();for(const q in se)if(se[q].location>=0){const ee=k[q];let Ee=X[q];if(Ee===void 0&&(q==="instanceMatrix"&&I.instanceMatrix&&(Ee=I.instanceMatrix),q==="instanceColor"&&I.instanceColor&&(Ee=I.instanceColor)),ee===void 0||ee.attribute!==Ee||Ee&&ee.data!==Ee.data)return!0;B++}return r.attributesNum!==B||r.index!==C}function g(I,F,W,C){const k={},X=F.attributes;let B=0;const se=W.getAttributes();for(const q in se)if(se[q].location>=0){let ee=X[q];ee===void 0&&(q==="instanceMatrix"&&I.instanceMatrix&&(ee=I.instanceMatrix),q==="instanceColor"&&I.instanceColor&&(ee=I.instanceColor));const Ee={};Ee.attribute=ee,ee&&ee.data&&(Ee.data=ee.data),k[q]=Ee,B++}r.attributes=k,r.attributesNum=B,r.index=C}function v(){const I=r.newAttributes;for(let F=0,W=I.length;F<W;F++)I[F]=0}function m(I){_(I,0)}function _(I,F){const W=r.newAttributes,C=r.enabledAttributes,k=r.attributeDivisors;W[I]=1,C[I]===0&&(i.enableVertexAttribArray(I),C[I]=1),k[I]!==F&&(i.vertexAttribDivisor(I,F),k[I]=F)}function y(){const I=r.newAttributes,F=r.enabledAttributes;for(let W=0,C=F.length;W<C;W++)F[W]!==I[W]&&(i.disableVertexAttribArray(W),F[W]=0)}function T(I,F,W,C,k,X,B){B===!0?i.vertexAttribIPointer(I,F,W,k,X):i.vertexAttribPointer(I,F,W,C,k,X)}function M(I,F,W,C){v();const k=C.attributes,X=W.getAttributes(),B=F.defaultAttributeValues;for(const se in X){const q=X[se];if(q.location>=0){let J=k[se];if(J===void 0&&(se==="instanceMatrix"&&I.instanceMatrix&&(J=I.instanceMatrix),se==="instanceColor"&&I.instanceColor&&(J=I.instanceColor)),J!==void 0){const ee=J.normalized,Ee=J.itemSize,Ue=e.get(J);if(Ue===void 0)continue;const j=Ue.buffer,ve=Ue.type,we=Ue.bytesPerElement,ke=ve===i.INT||ve===i.UNSIGNED_INT||J.gpuType===Kl;if(J.isInterleavedBufferAttribute){const Me=J.data,Ge=Me.isInterleavedBuffer===!0?Me.stride:Me.itemSize,Rt=J.offset;if(Me.isInstancedInterleavedBuffer||Me.isInstancedBufferAttribute){for(let Ve=0;Ve<q.locationSize;Ve++)_(q.location+Ve,Me.meshPerAttribute);I.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let Ve=0;Ve<q.locationSize;Ve++)m(q.location+Ve);i.bindBuffer(i.ARRAY_BUFFER,j);for(let Ve=0;Ve<q.locationSize;Ve++)T(q.location+Ve,Ee/q.locationSize,ve,ee,Ge*we,(Rt+Ee/q.locationSize*Ve)*we,ke)}else{if(J.isInstancedBufferAttribute){for(let Me=0;Me<q.locationSize;Me++)_(q.location+Me,J.meshPerAttribute);I.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Me=0;Me<q.locationSize;Me++)m(q.location+Me);i.bindBuffer(i.ARRAY_BUFFER,j);for(let Me=0;Me<q.locationSize;Me++)T(q.location+Me,Ee/q.locationSize,ve,ee,Ee*we,Ee/q.locationSize*Me*we,ke)}}else if(B!==void 0){const ee=B[se];if(ee!==void 0)switch(ee.length){case 2:i.vertexAttrib2fv(q.location,ee);break;case 3:i.vertexAttrib3fv(q.location,ee);break;case 4:i.vertexAttrib4fv(q.location,ee);break;default:i.vertexAttrib1fv(q.location,ee)}}}}y()}function w(){D();for(const I in n){const F=n[I];for(const W in F){const C=F[W];for(const k in C){const X=C[k];for(const B in X)u(X[B].object),delete X[B];delete C[k]}}delete n[I]}}function A(I){if(n[I.id]===void 0)return;const F=n[I.id];for(const W in F){const C=F[W];for(const k in C){const X=C[k];for(const B in X)u(X[B].object),delete X[B];delete C[k]}}delete n[I.id]}function x(I){for(const F in n){const W=n[F];for(const C in W){const k=W[C];if(k[I.id]===void 0)continue;const X=k[I.id];for(const B in X)u(X[B].object),delete X[B];delete k[I.id]}}}function E(I){for(const F in n){const W=n[F],C=I.isInstancedMesh===!0?I.id:0,k=W[C];if(k!==void 0){for(const X in k){const B=k[X];for(const se in B)u(B[se].object),delete B[se];delete k[X]}delete W[C],Object.keys(W).length===0&&delete n[F]}}}function D(){P(),a=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:P,dispose:w,releaseStatesOfGeometry:A,releaseStatesOfObject:E,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function b_(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let f=0;for(let p=0;p<u;p++)f+=c[p];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function E_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Wn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){const E=x===qn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==un&&x!==Vn&&!E&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(Ke("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:_,maxVertexUniforms:y,maxVaryings:T,maxFragmentUniforms:M,maxSamples:w,samples:A}}function T_(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new ni,o=new je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const p=d.length!==0||f||n!==0||s;return s=f,n=d.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=u(d,f,0)},this.setState=function(d,f,p){const g=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,_=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{const y=r?0:n,T=y*4;let M=_.clippingState||null;l.value=M,M=u(g,f,T,p);for(let w=0;w!==T;++w)M[w]=t[w];_.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,f,p,g){const v=d!==null?d.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const _=p+v*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<_)&&(m=new Float32Array(_));for(let T=0,M=p;T!==v;++T,M+=4)a.copy(d[T]).applyMatrix4(y,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}class dc extends Xn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Vu(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new kt(5,5,5),r=new Ci({name:"CubemapFromEquirect",uniforms:Ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:fn,blending:bs});r.uniforms.tEquirect.value=t;const a=new Re(s,r),o=t.minFilter;return t.minFilter===bi&&(t.minFilter=dn),new Dl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}const _h=256,w_=3,A_=20,ad=256,od=16,R_=3,C_=new U,P_=new at;class Sr{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Dl(1,10,null),this._boxMesh=new Re(new kt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=C_}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const d=l.autoClear,f=l.autoClearColor,p=l.autoClearDepth,g=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(P_));const m=new Dl(n,s,u);return m.position.copy(o),m.update(l,e),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=p,l.autoClearStencil=g,e.background=v,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(_h,Sp(e))}_fromTexture(e,t){e.mapping===Rs||e.mapping===fr?this._setSize(e.image.length===0?_h:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=xh(e,!1,!1),n=Math.log2(e)-w_;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=xh(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Rs||e.mapping===fr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sh()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=vh()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=L_(),this._integrationMaterial=D_());const t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/od);for(let a=0;a<=n;a++){const o=Sr.lodToRoughness(a,n);if(a>n-R_)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(ad*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=I_());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}}function xh(i,e,t){return new dc(i,{minFilter:bi,generateMipmaps:e,type:qn,colorSpace:Ta,depthBuffer:t})}function wr(i,e,t){return new Ci({name:i,uniforms:e,vertexShader:st.cube_vert,fragmentShader:t,side:fn,blending:bs,depthTest:!1,depthWrite:!1})}function L_(){return wr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ad}u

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
	`)}function D_(){return wr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:od}},`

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
	`)}function I_(){return wr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${A_}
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
	`)}function vh(){return wr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Sh(){return wr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function N_(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,p=!1){return f==null?null:p?a(f):r(f)}function r(f){if(f&&f.isTexture){const p=f.mapping;if(p===Ka||p===ja)if(e.has(f)){const g=e.get(f).texture;return o(g,f.mapping)}else{const g=f.image;if(g&&g.height>0){const v=new dc(g.height);return v.fromEquirectangularTexture(i,f),e.set(f,v),f.addEventListener("dispose",c),o(v.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const p=f.mapping,g=p===Ka||p===ja,v=p===Rs||p===fr;if(g||v){let m=t.get(f);const _=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==_)return n===null&&(n=new Sr(i)),m=g?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{const y=f.image;return g&&y&&y.height>0||v&&y&&l(y)?(n===null&&(n=new Sr(i)),m=g?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",u),m.texture):null}}}return f}function o(f,p){return p===Ka?f.mapping=Rs:p===ja&&(f.mapping=fr),f}function l(f){let p=0;const g=6;for(let v=0;v<g;v++)f[v]!==void 0&&p++;return p===g}function c(f){const p=f.target;p.removeEventListener("dispose",c);const g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function u(f){const p=f.target;p.removeEventListener("dispose",u);const g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function U_(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Es("WebGLRenderer: "+n+" extension not supported."),s}}}function O_(i,e,t,n){const s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(const m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);const v=r.get(g);v&&(e.remove(v),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function u(g){const v=g.attributes;for(const m in v)e.update(v[m],i.ARRAY_BUFFER)}function d(g){const v=g.index,m=g.attributes.position;let _=0;if(m===void 0)return;const y=v!==null?v.array.length:m.array.length/3-1,T=m.count>=65535?Gu:Hu,M=new T(Math.ceil(y/3)*6,1),w=M.array;if(v!==null){const x=v.array;_=v.version;for(let E=0,D=0;E<y;E+=3){const P=x[E+0],I=x[E+1],F=x[E+2];w[D++]=P,w[D++]=I,w[D++]=I,w[D++]=F,w[D++]=F,w[D++]=P}}else{_=m.version;for(let x=0,E=0;x<y;x+=3){const D=x+0,P=x+1,I=x+2;w[E++]=D,w[E++]=P,w[E++]=P,w[E++]=I,w[E++]=I,w[E++]=D}}M.version=_;const A=r.get(g);A&&e.remove(A),r.set(g,M)}function f(g){const v=r.get(g);if(v){const m=g.index;m!==null&&v.version<m.version&&d(g)}else d(g);return r.get(g)}function p(){for(const g in s){const v=s[g].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:f,dispose:p}}function F_(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*a),t.update(f,n,1)}function c(d,f,p){p!==0&&(i.drawElementsInstanced(n,f,r,d*a,p),t.update(f,n,p))}function u(d,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,p);let v=0;for(let m=0;m<p;m++)v+=f[m];t.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function B_(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:_t("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function k_(i,e,t){const n=new WeakMap,s=new Ft;function r(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0;let f=n.get(o);if(f===void 0||f.count!==d){let P=function(){E.dispose(),n.delete(o),o.removeEventListener("dispose",P)};var p=P;f!==void 0&&f.texture.dispose();const g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,_=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],T=o.morphAttributes.color||[];let M=0;g===!0&&(M=1),v===!0&&(M=2),m===!0&&(M=3);let w=o.attributes.position.count*M,A=1;w>e.maxTextureSize&&(A=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const x=new Float32Array(w*A*4*d),E=new Fu(x,w,A,d);E.type=Vn,E.needsUpdate=!0;const D=M*4;for(let I=0;I<d;I++){const F=_[I],W=y[I],C=T[I],k=w*A*4*I;for(let X=0;X<F.count;X++){const B=X*D;g===!0&&(s.fromBufferAttribute(F,X),x[k+B+0]=s.x,x[k+B+1]=s.y,x[k+B+2]=s.z,x[k+B+3]=0),v===!0&&(s.fromBufferAttribute(W,X),x[k+B+4]=s.x,x[k+B+5]=s.y,x[k+B+6]=s.z,x[k+B+7]=0),m===!0&&(s.fromBufferAttribute(C,X),x[k+B+8]=s.x,x[k+B+9]=s.y,x[k+B+10]=s.z,x[k+B+11]=C.itemSize===4?s.w:1)}}f={count:d,texture:E,size:new re(w,A)},n.set(o,f),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const v=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function H_(i,e,t,n,s){let r=new WeakMap;function a(c){const u=s.render.frame,d=c.geometry,f=e.get(c,d);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){const p=c.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return f}function o(){r=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}const G_={[Su]:"LINEAR_TONE_MAPPING",[Mu]:"REINHARD_TONE_MAPPING",[yu]:"CINEON_TONE_MAPPING",[ql]:"ACES_FILMIC_TONE_MAPPING",[Eu]:"AGX_TONE_MAPPING",[Tu]:"NEUTRAL_TONE_MAPPING",[bu]:"CUSTOM_TONE_MAPPING"};function z_(i,e,t,n,s,r){const a=new Xn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const u=new Sn;u.setAttribute("position",new Pt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Pt([0,2,0,0,2,0],2));const d=new Cm({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Re(u,d),p=new id(-1,1,1,-1,0,1);let g=null,v=null,m=!1,_,y=null,T=[],M=!1;this.setSize=function(w,A){a.setSize(w,A),o!==null&&o.setSize(w,A),l!==null&&l.setSize(w,A);for(let x=0;x<T.length;x++){const E=T[x];E.setSize&&E.setSize(w,A)}},this.setEffects=function(w){T=w,M=T.length>0&&T[0].isRenderPass===!0;const A=a.width,x=a.height;T.length>0&&o===null&&(o=new Xn(A,x,{type:qn,depthBuffer:!1,stencilBuffer:!1}),l=new Xn(A,x,{type:qn,depthBuffer:!1,stencilBuffer:!1}));const E=s===!0&&T.some(D=>D.needsDepthTexture===!0);E!==(a.depthTexture!==null)&&(E===!0&&c===null&&(c=new Ps(A,x),r===!0&&(c.format=Ei,c.type=Cs)),a.dispose(),a.depthTexture=E?c:null,a.resolveDepthBuffer=E,a.storeMultisampledDepthBuffer=E);for(let D=0;D<T.length;D++){const P=T[D];P.setSize&&P.setSize(A,x),E&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(w,A){if(m||w.toneMapping===li&&T.length===0)return!1;if(y=A,A!==null){const x=A.width,E=A.height;(a.width!==x||a.height!==E)&&this.setSize(x,E)}return M===!1&&w.setRenderTarget(a),_=w.toneMapping,w.toneMapping=li,!0},this.hasRenderPass=function(){return M},this.end=function(w,A){w.toneMapping=_,m=!0;let x=a,E=o;for(let D=0;D<T.length;D++){const P=T[D];P.enabled!==!1&&(P.render(w,E,x,A),P.needsSwap!==!1&&(x=E,E=E===o?l:o))}if(g!==w.outputColorSpace||v!==w.toneMapping){g=w.outputColorSpace,v=w.toneMapping,d.defines={},ft.getTransfer(g)===At&&(d.defines.SRGB_TRANSFER="");const D=G_[v];D&&(d.defines[D]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=x.texture,w.setRenderTarget(y),w.render(f,p),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}const ld=new an,cd=new Ps(1,1),hd=new Wu(1),ud=new Fu,dd=new Cp,fd=new Vu,Mh=[],yh=[],bh=new Float32Array(16),Eh=new Float32Array(9),Th=new Float32Array(4);function Os(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Mh[s];if(r===void 0&&(r=new Float32Array(s),Mh[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Kt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function jt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ba(i,e){let t=yh[e];t===void 0&&(t=new Int32Array(e),yh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function V_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function W_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;i.uniform2fv(this.addr,e),jt(t,e)}}function X_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Kt(t,e))return;i.uniform3fv(this.addr,e),jt(t,e)}}function Y_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;i.uniform4fv(this.addr,e),jt(t,e)}}function q_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),jt(t,e)}else{if(Kt(t,n))return;Th.set(n),i.uniformMatrix2fv(this.addr,!1,Th),jt(t,n)}}function K_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),jt(t,e)}else{if(Kt(t,n))return;Eh.set(n),i.uniformMatrix3fv(this.addr,!1,Eh),jt(t,n)}}function j_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),jt(t,e)}else{if(Kt(t,n))return;bh.set(n),i.uniformMatrix4fv(this.addr,!1,bh),jt(t,n)}}function Z_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function $_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;i.uniform2iv(this.addr,e),jt(t,e)}}function J_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;i.uniform3iv(this.addr,e),jt(t,e)}}function Q_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;i.uniform4iv(this.addr,e),jt(t,e)}}function ex(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function tx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;i.uniform2uiv(this.addr,e),jt(t,e)}}function nx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;i.uniform3uiv(this.addr,e),jt(t,e)}}function ix(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;i.uniform4uiv(this.addr,e),jt(t,e)}}function ka(i){return i.version===0&&(i.compareFunction=Uu,i.needsUpdate=!0),i}function sx(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ka(cd):r=ld,t.setTexture2D(e||r,s)}function rx(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||dd,s)}function ax(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ka(hd):r=fd,t.setTextureCube(e||r,s)}function ox(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||ud,s)}function lx(i){switch(i){case 5126:return V_;case 35664:return W_;case 35665:return X_;case 35666:return Y_;case 35674:return q_;case 35675:return K_;case 35676:return j_;case 5124:case 35670:return Z_;case 35667:case 35671:return $_;case 35668:case 35672:return J_;case 35669:case 35673:return Q_;case 5125:return ex;case 36294:return tx;case 36295:return nx;case 36296:return ix;case 35678:case 36198:case 36298:case 36306:case 35682:return sx;case 35679:case 36299:case 36307:return rx;case 35680:case 36300:case 36308:case 36293:return ax;case 36289:case 36303:case 36311:case 36292:return ox}}function cx(i,e){i.uniform1fv(this.addr,e)}function hx(i,e){const t=Os(e,this.size,2);i.uniform2fv(this.addr,t)}function ux(i,e){const t=Os(e,this.size,3);i.uniform3fv(this.addr,t)}function dx(i,e){const t=Os(e,this.size,4);i.uniform4fv(this.addr,t)}function fx(i,e){const t=Os(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function px(i,e){const t=Os(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function mx(i,e){const t=Os(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function gx(i,e){i.uniform1iv(this.addr,e)}function _x(i,e){i.uniform2iv(this.addr,e)}function xx(i,e){i.uniform3iv(this.addr,e)}function vx(i,e){i.uniform4iv(this.addr,e)}function Sx(i,e){i.uniform1uiv(this.addr,e)}function Mx(i,e){i.uniform2uiv(this.addr,e)}function yx(i,e){i.uniform3uiv(this.addr,e)}function bx(i,e){i.uniform4uiv(this.addr,e)}function Ex(i,e,t){const n=this.cache,s=e.length,r=Ba(t,s);Kt(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=ka(cd):a=ld;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Tx(i,e,t){const n=this.cache,s=e.length,r=Ba(t,s);Kt(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||dd,r[a])}function wx(i,e,t){const n=this.cache,s=e.length,r=Ba(t,s);Kt(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=ka(hd):a=fd;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Ax(i,e,t){const n=this.cache,s=e.length,r=Ba(t,s);Kt(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||ud,r[a])}function Rx(i){switch(i){case 5126:return cx;case 35664:return hx;case 35665:return ux;case 35666:return dx;case 35674:return fx;case 35675:return px;case 35676:return mx;case 5124:case 35670:return gx;case 35667:case 35671:return _x;case 35668:case 35672:return xx;case 35669:case 35673:return vx;case 5125:return Sx;case 36294:return Mx;case 36295:return yx;case 36296:return bx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ex;case 35679:case 36299:case 36307:return Tx;case 35680:case 36300:case 36308:case 36293:return wx;case 36289:case 36303:case 36311:case 36292:return Ax}}class Cx{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=lx(t.type)}}class Px{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Rx(t.type)}}class Lx{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const To=/(\w+)(\])?(\[|\.)?/g;function wh(i,e){i.seq.push(e),i.map[e.id]=e}function Dx(i,e,t){const n=i.name,s=n.length;for(To.lastIndex=0;;){const r=To.exec(n),a=To.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){wh(t,c===void 0?new Cx(o,i,e):new Px(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new Lx(o),wh(t,d)),t=d}}}class xa{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Dx(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function Ah(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Ix=37297;let Nx=0;function Ux(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Rh=new je;function Ox(i){ft._getMatrix(Rh,ft.workingColorSpace,i);const e=`mat3( ${Rh.elements.map(t=>t.toFixed(4))} )`;switch(ft.getTransfer(i)){case wa:return[e,"LinearTransferOETF"];case At:return[e,"sRGBTransferOETF"];default:return Ke("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Ch(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Ux(i.getShaderSource(e),o)}else return r}function Fx(i,e){const t=Ox(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Bx={[Su]:"Linear",[Mu]:"Reinhard",[yu]:"Cineon",[ql]:"ACESFilmic",[Eu]:"AgX",[Tu]:"Neutral",[bu]:"Custom"};function kx(i,e){const t=Bx[e];return t===void 0?(Ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const sa=new U;function Hx(){ft.getLuminanceCoefficients(sa);const i=sa.x.toFixed(4),e=sa.y.toFixed(4),t=sa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Gx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(tr).join(`
`)}function zx(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Vx(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function tr(i){return i!==""}function Ph(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Lh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Wx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nl(i){return i.replace(Wx,Xx)}function Xx(i,e){const t=st[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Nl(t)}const Yx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dh(i){return i.replace(Yx,qx)}function qx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ih(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const Kx={[da]:"SHADOWMAP_TYPE_PCF",[Qs]:"SHADOWMAP_TYPE_VSM"};function jx(i){return Kx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Zx={[fr]:"ENVMAP_MODE_REFRACTION"};function $x(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Zx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Jx={[vu]:"ENVMAP_BLENDING_MULTIPLY",[ip]:"ENVMAP_BLENDING_MIX",[sp]:"ENVMAP_BLENDING_ADD"};function Qx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Jx[i.combine]||"ENVMAP_BLENDING_NONE"}function ev(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=jx(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=$x(t),d=Qx(t),f=Gx(t),p=zx(r),g=s.createProgram();let v,m,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(tr).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(tr).join(`
`),m.length>0&&(m+=`
`)):(v=[Ih(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(tr).join(`
`),m=[Ih(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==li?"#define TONE_MAPPING":"",t.toneMapping!==li?st.tonemapping_pars_fragment:"",t.toneMapping!==li?kx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,Fx("linearToOutputTexel",t.outputColorSpace),Hx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(tr).join(`
`)),a=Nl(a),a=Ph(a,t),a=Lh(a,t),o=Nl(o),o=Ph(o,t),o=Lh(o,t),a=Dh(a),o=Dh(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===Fc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Fc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const y=_+v+a,T=_+m+o,M=Ah(s,s.VERTEX_SHADER,y),w=Ah(s,s.FRAGMENT_SHADER,T);s.attachShader(g,M),s.attachShader(g,w),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function A(P){if(i.debug.checkShaderErrors){const I=s.getProgramInfoLog(g)||"",F=s.getShaderInfoLog(M)||"",W=s.getShaderInfoLog(w)||"",C=I.trim(),k=F.trim(),X=W.trim();let B=!0,se=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,M,w);else{const q=Ch(s,M,"vertex"),J=Ch(s,w,"fragment");_t("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+C+`
`+q+`
`+J)}else C!==""?Ke("WebGLProgram: Program Info Log:",C):(k===""||X==="")&&(se=!1);se&&(P.diagnostics={runnable:B,programLog:C,vertexShader:{log:k,prefix:v},fragmentShader:{log:X,prefix:m}})}s.deleteShader(M),s.deleteShader(w),x=new xa(s,g),E=Vx(s,g)}let x;this.getUniforms=function(){return x===void 0&&A(this),x};let E;this.getAttributes=function(){return E===void 0&&A(this),E};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(g,Ix)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Nx++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=w,this}let tv=0;class nv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new iv(e),t.set(e,n)),n}}class iv{constructor(e){this.id=tv++,this.code=e,this.usedTimes=0}}function sv(i){return i===Ki||i===ba||i===Ea}function rv(i,e,t,n,s,r){const a=new ic,o=new nv,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,E,D,P,I,F){const W=P.fog,C=I.geometry,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?P.environment:null,X=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,B=e.get(x.envMap||k,X),se=f[x.type];let q=n.precision;x.precision!==null&&(q=n.getMaxPrecision(x.precision),q!==x.precision&&Ke("WebGLProgram.getParameters:",x.precision,"not supported, using",q,"instead."));const J=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,ee=J!==void 0?J.length:0;let Ee=0;C.morphAttributes.position!==void 0&&(Ee=1),C.morphAttributes.normal!==void 0&&(Ee=2),C.morphAttributes.color!==void 0&&(Ee=3);let Ue,j,ve,we;if(se){const ye=Gn[se];Ue=ye.vertexShader,j=ye.fragmentShader}else{Ue=x.vertexShader,j=x.fragmentShader;const ye=o.getVertexShaderStage(x),vt=o.getFragmentShaderStage(x);o.update(x,ye,vt),ve=ye.id,we=vt.id}const ke=i.getRenderTarget(),Me=i.state.buffers.depth.getReversed(),Ge=I.isInstancedMesh===!0,Rt=I.isBatchedMesh===!0,Ve=!!x.map,Qe=!!x.matcap,tt=!!B,ie=tt&&B.isPMREMTexture===!0,ce=!!x.aoMap,he=!!x.lightMap,Ae=!!x.bumpMap&&x.wireframe===!1,Se=!!x.normalMap,Ye=!!x.displacementMap,Oe=!!x.emissiveMap,nt=!!x.metalnessMap,et=!!x.roughnessMap,ut=x.anisotropy>0,O=x.clearcoat>0,pt=x.diffuseRoughness>0,it=x.dispersion>0,Et=x.retroreflectivity>0,_e=x.iridescence>0,bt=x.sheen>0,ze=x.transmission>0,We=ut&&!!x.anisotropyMap,R=O&&!!x.clearcoatMap,S=O&&!!x.clearcoatNormalMap,z=O&&!!x.clearcoatRoughnessMap,ae=pt&&!!x.diffuseRoughnessMap,te=_e&&!!x.iridescenceMap,ue=_e&&!!x.iridescenceThicknessMap,me=bt&&!!x.sheenColorMap,Z=bt&&!!x.sheenRoughnessMap,$=!!x.specularMap,pe=!!x.specularColorMap,L=!!x.specularIntensityMap,Q=ze&&!!x.transmissionMap,K=ze&&!!x.thicknessMap,de=!!x.gradientMap,le=!!x.alphaMap,fe=x.alphaTest>0,Fe=!!x.alphaHash,Je=!!x.extensions;let oe=li;x.toneMapped&&(ke===null||ke.isXRRenderTarget===!0)&&(oe=i.toneMapping);const He=ie?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Ze={shaderID:se,shaderType:x.type,shaderName:x.name,vertexShader:Ue,fragmentShader:j,defines:x.defines,customVertexShaderID:ve,customFragmentShaderID:we,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:q,batching:Rt,batchingColor:Rt&&I._colorsTexture!==null,instancing:Ge,instancingColor:Ge&&I.instanceColor!==null,instancingMorph:Ge&&I.morphTexture!==null,outputColorSpace:ke===null?i.outputColorSpace:ke.isXRRenderTarget===!0?ke.texture.colorSpace:ft.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ve,matcap:Qe,envMap:tt,envMapMode:tt&&B.mapping,envMapPMREM:ie,envMapMaxLod:ie?He.length-1:null,envMapSize:ie?He[0].width:null,aoMap:ce,lightMap:he,bumpMap:Ae,normalMap:Se,displacementMap:Ye,emissiveMap:Oe,normalMapObjectSpace:Se&&x.normalMapType===op,normalMapTangentSpace:Se&&x.normalMapType===Al,packedNormalMap:Se&&x.normalMapType===Al&&sv(x.normalMap.format),metalnessMap:nt,roughnessMap:et,anisotropy:ut,anisotropyMap:We,clearcoat:O,clearcoatMap:R,clearcoatNormalMap:S,clearcoatRoughnessMap:z,diffuseRoughness:pt,diffuseRoughnessMap:ae,dispersion:it,retroreflection:Et,iridescence:_e,iridescenceMap:te,iridescenceThicknessMap:ue,sheen:bt,sheenColorMap:me,sheenRoughnessMap:Z,specularMap:$,specularColorMap:pe,specularIntensityMap:L,transmission:ze,transmissionMap:Q,thicknessMap:K,gradientMap:de,opaque:x.transparent===!1&&x.blending===ir&&x.alphaToCoverage===!1,alphaMap:le,alphaTest:fe,alphaHash:Fe,combine:x.combine,mapUv:Ve&&p(x.map.channel),aoMapUv:ce&&p(x.aoMap.channel),lightMapUv:he&&p(x.lightMap.channel),bumpMapUv:Ae&&p(x.bumpMap.channel),normalMapUv:Se&&p(x.normalMap.channel),displacementMapUv:Ye&&p(x.displacementMap.channel),emissiveMapUv:Oe&&p(x.emissiveMap.channel),metalnessMapUv:nt&&p(x.metalnessMap.channel),roughnessMapUv:et&&p(x.roughnessMap.channel),anisotropyMapUv:We&&p(x.anisotropyMap.channel),clearcoatMapUv:R&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:S&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ae&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:te&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:me&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:Z&&p(x.sheenRoughnessMap.channel),specularMapUv:$&&p(x.specularMap.channel),specularColorMapUv:pe&&p(x.specularColorMap.channel),specularIntensityMapUv:L&&p(x.specularIntensityMap.channel),transmissionMapUv:Q&&p(x.transmissionMap.channel),thicknessMapUv:K&&p(x.thicknessMap.channel),alphaMapUv:le&&p(x.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(Se||ut),vertexNormals:!!C.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!C.attributes.uv&&(Ve||le),fog:!!W,useFog:x.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||C.attributes.normal===void 0&&Se===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Me,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:Ee,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:F.filter(ye=>ye.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:oe,decodeVideoTexture:Ve&&x.map.isVideoTexture===!0&&ft.getTransfer(x.map.colorSpace)===At,decodeVideoTextureEmissive:Oe&&x.emissiveMap.isVideoTexture===!0&&ft.getTransfer(x.emissiveMap.colorSpace)===At,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===zn,flipSided:x.side===fn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Je&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Je&&x.extensions.multiDraw===!0||Rt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ze.vertexUv1s=l.has(1),Ze.vertexUv2s=l.has(2),Ze.vertexUv3s=l.has(3),l.clear(),Ze}function v(x){const E=[];if(x.shaderID?E.push(x.shaderID):(E.push(x.customVertexShaderID),E.push(x.customFragmentShaderID)),x.defines!==void 0)for(const D in x.defines)E.push(D),E.push(x.defines[D]);return x.isRawShaderMaterial===!1&&(m(E,x),_(E,x),E.push(i.outputColorSpace)),E.push(x.customProgramCacheKey),E.join()}function m(x,E){x.push(E.precision),x.push(E.outputColorSpace),x.push(E.envMapMode),x.push(E.envMapPMREM),x.push(E.envMapMaxLod),x.push(E.envMapSize),x.push(E.mapUv),x.push(E.alphaMapUv),x.push(E.lightMapUv),x.push(E.aoMapUv),x.push(E.bumpMapUv),x.push(E.normalMapUv),x.push(E.displacementMapUv),x.push(E.emissiveMapUv),x.push(E.metalnessMapUv),x.push(E.roughnessMapUv),x.push(E.anisotropyMapUv),x.push(E.clearcoatMapUv),x.push(E.clearcoatNormalMapUv),x.push(E.clearcoatRoughnessMapUv),x.push(E.diffuseRoughnessMapUv),x.push(E.iridescenceMapUv),x.push(E.iridescenceThicknessMapUv),x.push(E.sheenColorMapUv),x.push(E.sheenRoughnessMapUv),x.push(E.specularMapUv),x.push(E.specularColorMapUv),x.push(E.specularIntensityMapUv),x.push(E.transmissionMapUv),x.push(E.thicknessMapUv),x.push(E.combine),x.push(E.fogExp2),x.push(E.sizeAttenuation),x.push(E.morphTargetsCount),x.push(E.numSunLights),x.push(E.numDirLights),x.push(E.numPointLights),x.push(E.numSpotLights),x.push(E.numSpotLightMaps),x.push(E.numHemiLights),x.push(E.numRectAreaLights),x.push(E.numSunLightShadows),x.push(E.numDirLightShadows),x.push(E.numPointLightShadows),x.push(E.numSpotLightShadows),x.push(E.numSpotLightShadowsWithMaps),x.push(E.numLightProbes),x.push(E.numLightProbeGrids),x.push(E.shadowMapType),x.push(E.toneMapping),x.push(E.numClippingPlanes),x.push(E.numClipIntersection),x.push(E.depthPacking)}function _(x,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function y(x){const E=f[x.type];let D;if(E){const P=Gn[E];D=wm.clone(P.uniforms)}else D=x.uniforms;return D}function T(x,E){let D=u.get(E);return D!==void 0?++D.usedTimes:(D=new ev(i,E,x,s),c.push(D),u.set(E,D)),D}function M(x){if(--x.usedTimes===0){const E=c.indexOf(x);c[E]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function w(x){o.remove(x)}function A(){o.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:y,acquireProgram:T,releaseProgram:M,releaseShaderCache:w,programs:c,dispose:A}}function av(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function ov(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Nh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Uh(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function o(f,p,g,v,m,_){let y=i[e];return y===void 0?(y={id:f.id,object:f,geometry:p,material:g,materialVariant:a(f),groupOrder:v,renderOrder:f.renderOrder,z:m,group:_},i[e]=y):(y.id=f.id,y.object=f,y.geometry=p,y.material=g,y.materialVariant=a(f),y.groupOrder=v,y.renderOrder=f.renderOrder,y.z=m,y.group=_),e++,y}function l(f,p,g,v,m,_,y){y.reversedDepth===!0&&(m=-m);const T=o(f,p,g,v,m,_);g.transmission>0?n.push(T):g.transparent===!0?s.push(T):t.push(T)}function c(f,p,g,v,m,_){const y=o(f,p,g,v,m,_);g.transmission>0?n.unshift(y):g.transparent===!0?s.unshift(y):t.unshift(y)}function u(f,p){t.length>1&&t.sort(f||ov),n.length>1&&n.sort(p||Nh),s.length>1&&s.sort(p||Nh)}function d(){for(let f=e,p=i.length;f<p;f++){const g=i[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function lv(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new Uh,i.set(n,[a])):s>=r.length?(a=new Uh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function cv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new at};break;case"SpotLight":t={position:new U,direction:new U,color:new at,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new at,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new at,groundColor:new at};break;case"RectAreaLight":t={color:new at,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function hv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let uv=0;function dv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function fv(i){const e=new cv,t=hv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);const s=new U,r=new It,a=new It;function o(c){let u=0,d=0,f=0;for(let F=0;F<9;F++)n.probe[F].set(0,0,0);let p=0,g=0,v=0,m=0,_=0,y=0,T=0,M=0,w=0,A=0,x=0,E=0,D=0,P=0;c.sort(dv);for(let F=0,W=c.length;F<W;F++){const C=c[F],k=C.color,X=C.intensity,B=C.distance;let se=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Ki?se=C.shadow.map.texture:se=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)u+=k.r*X,d+=k.g*X,f+=k.b*X;else if(C.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(C.sh.coefficients[q],X);P++}else if(C.isSunLight){const q=e.get(C);if(q.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const J=C.shadow,ee=t.get(C);ee.shadowIntensity=J.intensity,ee.shadowBias=J.bias,ee.shadowNormalBias=J.normalBias,ee.shadowRadius=J.radius,ee.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),n.sunShadow[g]=ee,n.sunShadowMap[g]=se;const Ee=J.getViewportCount();for(let Ue=0;Ue<Ee;Ue++)n.sunShadowMatrix[v+Ue]=J.getMatrix(Ue),n.sunShadowCascade[v+Ue]=J._cascadeData[Ue];v+=Ee,g++}n.sun[p]=q,p++}else if(C.isDirectionalLight){const q=e.get(C);if(q.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const J=C.shadow,ee=t.get(C);ee.shadowIntensity=J.intensity,ee.shadowBias=J.bias,ee.shadowNormalBias=J.normalBias,ee.shadowRadius=J.radius,ee.shadowMapSize=J.mapSize,n.directionalShadow[m]=ee,n.directionalShadowMap[m]=se,n.directionalShadowMatrix[m]=C.shadow.matrix,w++}n.directional[m]=q,m++}else if(C.isSpotLight){const q=e.get(C);q.position.setFromMatrixPosition(C.matrixWorld),q.color.copy(k).multiplyScalar(X),q.distance=B,q.coneCos=Math.cos(C.angle),q.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),q.decay=C.decay,n.spot[y]=q;const J=C.shadow;if(C.map&&(n.spotLightMap[E]=C.map,E++,J.updateMatrices(C),C.castShadow&&D++),n.spotLightMatrix[y]=J.matrix,C.castShadow){const ee=t.get(C);ee.shadowIntensity=J.intensity,ee.shadowBias=J.bias,ee.shadowNormalBias=J.normalBias,ee.shadowRadius=J.radius,ee.shadowMapSize=J.mapSize,n.spotShadow[y]=ee,n.spotShadowMap[y]=se,x++}y++}else if(C.isRectAreaLight){const q=e.get(C);q.color.copy(k).multiplyScalar(X),q.halfWidth.set(C.width*.5,0,0),q.halfHeight.set(0,C.height*.5,0),n.rectArea[T]=q,T++}else if(C.isPointLight){const q=e.get(C);if(q.color.copy(C.color).multiplyScalar(C.intensity),q.distance=C.distance,q.decay=C.decay,C.castShadow){const J=C.shadow,ee=t.get(C);ee.shadowIntensity=J.intensity,ee.shadowBias=J.bias,ee.shadowNormalBias=J.normalBias,ee.shadowRadius=J.radius,ee.shadowMapSize=J.mapSize,ee.shadowCameraNear=J.camera.near,ee.shadowCameraFar=J.camera.far,n.pointShadow[_]=ee,n.pointShadowMap[_]=se,n.pointShadowMatrix[_]=C.shadow.matrix,A++}n.point[_]=q,_++}else if(C.isHemisphereLight){const q=e.get(C);q.skyColor.copy(C.color).multiplyScalar(X),q.groundColor.copy(C.groundColor).multiplyScalar(X),n.hemi[M]=q,M++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Te.LTC_FLOAT_1,n.rectAreaLTC2=Te.LTC_FLOAT_2):(n.rectAreaLTC1=Te.LTC_HALF_1,n.rectAreaLTC2=Te.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=f;const I=n.hash;(I.sunLength!==p||I.directionalLength!==m||I.pointLength!==_||I.spotLength!==y||I.rectAreaLength!==T||I.hemiLength!==M||I.numSunShadows!==g||I.numDirectionalShadows!==w||I.numPointShadows!==A||I.numSpotShadows!==x||I.numSpotMaps!==E||I.numLightProbes!==P)&&(n.sun.length=p,n.directional.length=m,n.spot.length=y,n.rectArea.length=T,n.point.length=_,n.hemi.length=M,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+E-D,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=D,n.numLightProbes=P,I.sunLength=p,I.directionalLength=m,I.pointLength=_,I.spotLength=y,I.rectAreaLength=T,I.hemiLength=M,I.numSunShadows=g,I.numDirectionalShadows=w,I.numPointShadows=A,I.numSpotShadows=x,I.numSpotMaps=E,I.numLightProbes=P,n.version=uv++)}function l(c,u){let d=0,f=0,p=0,g=0,v=0,m=0;const _=u.matrixWorldInverse;for(let y=0,T=c.length;y<T;y++){const M=c[y];if(M.isSunLight){const w=n.sun[d];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(_),d++}else if(M.isDirectionalLight){const w=n.directional[f];w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(_),f++}else if(M.isSpotLight){const w=n.spot[g];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(_),w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(_),g++}else if(M.isRectAreaLight){const w=n.rectArea[v];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(_),a.identity(),r.copy(M.matrixWorld),r.premultiply(_),a.extractRotation(r),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),v++}else if(M.isPointLight){const w=n.point[p];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(_),p++}else if(M.isHemisphereLight){const w=n.hemi[m];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(_),m++}}}return{setup:o,setupView:l,state:n}}function Oh(i){const e=new fv(i),t=[],n=[],s=[];function r(d){u.camera=d,t.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){n.push(d)}function l(){e.setup(t),s.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){e.setupView(t,d)}const u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function pv(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new Oh(i),e.set(s,[o])):r>=a.length?(o=new Oh(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const mv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gv=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,_v=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],xv=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Fh=new It,Zs=new U,wo=new U;function vv(i,e,t){let n=new gr;const s=new re,r=new re,a=new Ft,o=new Lm,l=new Dm,c={},u=t.maxTextureSize,d={[qi]:fn,[fn]:qi,[zn]:zn},f=new Ci({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new re},radius:{value:4}},vertexShader:mv,fragmentShader:gv}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const g=new Sn;g.setAttribute("position",new wi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Re(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=da;let _=this.type;this.render=function(A,x,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;this.type===gu&&(Ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=da);const D=i.getRenderTarget(),P=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),F=i.state;F.setBlending(bs),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const W=_!==this.type;W&&x.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(k=>k.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,k=A.length;C<k;C++){const X=A[C],B=X.shadow;if(B===void 0){Ke("WebGLShadowMap:",X,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);const se=B.getFrameExtents();s.multiply(se),r.copy(B.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/se.x),s.x=r.x*se.x,B.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/se.y),s.y=r.y*se.y,B.mapSize.y=r.y));const q=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=q,B.map===null||W===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Qs){if(X.isPointLight){Ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Xn(s.x,s.y,{format:Ki,type:qn,minFilter:dn,magFilter:dn,generateMipmaps:!1}),B.map.texture.name=X.name+".shadowMap",B.map.depthTexture=new Ps(s.x,s.y,Vn),B.map.depthTexture.name=X.name+".shadowMapDepth",B.map.depthTexture.format=Ai,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=qt,B.map.depthTexture.magFilter=qt}else X.isPointLight?(B.map=new dc(s.x),B.map.depthTexture=new Wu(s.x,Yn)):(B.map=new Xn(s.x,s.y),B.map.depthTexture=new Ps(s.x,s.y,Yn)),B.map.depthTexture.name=X.name+".shadowMap",B.map.depthTexture.format=Ai,this.type===da?(B.map.depthTexture.compareFunction=q?Nu:Iu,B.map.depthTexture.minFilter=dn,B.map.depthTexture.magFilter=dn):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=qt,B.map.depthTexture.magFilter=qt);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);const J=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();X.isPointLight!==!0&&B.updateMatrices(X,E);const ee=B.camera.layers.mask&4294967294?B.camera.layers:E.layers;for(let Ee=0;Ee<J;Ee++){const Ue=B.getCamera(Ee);if(X.isPointLight){const j=B.camera,ve=B.matrix,we=X.distance||j.far;we!==j.far&&(j.far=we,j.updateProjectionMatrix()),Zs.setFromMatrixPosition(X.matrixWorld),j.position.copy(Zs),wo.copy(j.position),wo.add(_v[Ee]),j.up.copy(xv[Ee]),j.lookAt(wo),j.updateMatrixWorld(),ve.makeTranslation(-Zs.x,-Zs.y,-Zs.z),Fh.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Fh,j.coordinateSystem,j.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,Ee),i.clear();else{Ee===0&&(i.setRenderTarget(B.map),i.clear());const j=B.getViewport(Ee);a.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),F.viewport(a)}n=B.getFrustum(Ee),M(x,E,Ue,X,ee,this.type)}B.isPointLightShadow!==!0&&this.type===Qs&&y(B,E),B.needsUpdate=!1}_=this.type,m.needsUpdate=!1,i.setRenderTarget(D,P,I)};function y(A,x){const E=e.update(v);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null?A.mapPass=new Xn(s.x,s.y,{format:Ki,type:qn}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),f.uniforms.shadow_pass.value=A.map.depthTexture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(x,null,E,f,v,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value.set(A.map.width,A.map.height),p.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(x,null,E,p,v,null)}function T(A,x,E,D){let P=null;const I=E.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(I!==void 0)P=I;else if(P=E.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const F=P.uuid,W=x.uuid;let C=c[F];C===void 0&&(C={},c[F]=C);let k=C[W];k===void 0&&(k=P.clone(),C[W]=k,x.addEventListener("dispose",w)),P=k}if(P.visible=x.visible,P.wireframe=x.wireframe,D===Qs?P.side=x.shadowSide!==null?x.shadowSide:x.side:P.side=x.shadowSide!==null?x.shadowSide:d[x.side],P.alphaMap=x.alphaMap,P.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,P.map=x.map,P.clipShadows=x.clipShadows,P.clippingPlanes=x.clippingPlanes,P.clipIntersection=x.clipIntersection,P.displacementMap=x.displacementMap,P.displacementScale=x.displacementScale,P.displacementBias=x.displacementBias,P.wireframeLinewidth=x.wireframeLinewidth,P.linewidth=x.linewidth,E.isPointLight===!0&&P.isMeshDistanceMaterial===!0){const F=i.properties.get(P);F.light=E}return P}function M(A,x,E,D,P,I){if(A.visible===!1)return;if(A.layers.test(P)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&I===Qs)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,A.matrixWorld);const C=e.update(A),k=A.material;if(Array.isArray(k)){const X=C.groups;for(let B=0,se=X.length;B<se;B++){const q=X[B],J=k[q.materialIndex];if(J&&J.visible){const ee=T(A,J,D,I);A.onBeforeShadow(i,A,x,E,C,ee,q),i.renderBufferDirect(E,null,C,ee,A,q),A.onAfterShadow(i,A,x,E,C,ee,q)}}}else if(k.visible){const X=T(A,k,D,I);A.onBeforeShadow(i,A,x,E,C,X,null),i.renderBufferDirect(E,null,C,X,A,null),A.onAfterShadow(i,A,x,E,C,X,null)}}const W=A.children;for(let C=0,k=W.length;C<k;C++)M(W[C],x,E,D,P,I)}function w(A){A.target.removeEventListener("dispose",w);for(const E in c){const D=c[E],P=A.target.uuid;P in D&&(D[P].dispose(),delete D[P])}}}function Sv(i,e){function t(){let L=!1;const Q=new Ft;let K=null;const de=new Ft(0,0,0,0);return{setMask:function(le){K!==le&&!L&&(i.colorMask(le,le,le,le),K=le)},setLocked:function(le){L=le},setClear:function(le,fe,Fe,Je,oe){oe===!0&&(le*=Je,fe*=Je,Fe*=Je),Q.set(le,fe,Fe,Je),de.equals(Q)===!1&&(i.clearColor(le,fe,Fe,Je),de.copy(Q))},reset:function(){L=!1,K=null,de.set(-1,0,0,0)}}}function n(){let L=!1,Q=!1,K=null,de=null,le=null;return{setReversed:function(fe){if(Q!==fe){const Fe=e.get("EXT_clip_control");fe?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT),Q=fe;const Je=le;le=null,this.setClear(Je)}},getReversed:function(){return Q},setTest:function(fe){fe?Me(i.DEPTH_TEST):Ge(i.DEPTH_TEST)},setMask:function(fe){K!==fe&&!L&&(i.depthMask(fe),K=fe)},setFunc:function(fe){if(Q&&(fe=xp[fe]),de!==fe){switch(fe){case Vo:i.depthFunc(i.NEVER);break;case Wo:i.depthFunc(i.ALWAYS);break;case Xo:i.depthFunc(i.LESS);break;case dr:i.depthFunc(i.LEQUAL);break;case Yo:i.depthFunc(i.EQUAL);break;case qo:i.depthFunc(i.GEQUAL);break;case Ko:i.depthFunc(i.GREATER);break;case jo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}de=fe}},setLocked:function(fe){L=fe},setClear:function(fe){le!==fe&&(le=fe,Q&&(fe=1-fe),i.clearDepth(fe))},reset:function(){L=!1,K=null,de=null,le=null,Q=!1}}}function s(){let L=!1,Q=null,K=null,de=null,le=null,fe=null,Fe=null,Je=null,oe=null;return{setTest:function(He){L||(He?Me(i.STENCIL_TEST):Ge(i.STENCIL_TEST))},setMask:function(He){Q!==He&&!L&&(i.stencilMask(He),Q=He)},setFunc:function(He,Ze,ye){(K!==He||de!==Ze||le!==ye)&&(i.stencilFunc(He,Ze,ye),K=He,de=Ze,le=ye)},setOp:function(He,Ze,ye){(fe!==He||Fe!==Ze||Je!==ye)&&(i.stencilOp(He,Ze,ye),fe=He,Fe=Ze,Je=ye)},setLocked:function(He){L=He},setClear:function(He){oe!==He&&(i.clearStencil(He),oe=He)},reset:function(){L=!1,Q=null,K=null,de=null,le=null,fe=null,Fe=null,Je=null,oe=null}}}const r=new t,a=new n,o=new s;let l={};const c=new WeakMap;let u={},d={},f={},p=new WeakMap,g=[],v=null,m=!1,_=null,y=null,T=null,M=null,w=null,A=null,x=null,E=new at(0,0,0),D=0,P=!1,I=null,F=null,W=null,C=null,k=null;const X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,se=0;const q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(q)[1]),B=se>=1):q.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),B=se>=2);let J=null,ee={};const Ee=i.getParameter(i.SCISSOR_BOX),Ue=i.getParameter(i.VIEWPORT),j=new Ft().fromArray(Ee),ve=new Ft().fromArray(Ue);function we(L,Q,K,de){const le=new Uint8Array(4),fe=i.createTexture();i.bindTexture(L,fe),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Fe=0;Fe<K;Fe++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(Q,0,i.RGBA,1,1,de,0,i.RGBA,i.UNSIGNED_BYTE,le):i.texImage2D(Q+Fe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,le);return fe}const ke={};ke[i.TEXTURE_2D]=we(i.TEXTURE_2D,i.TEXTURE_2D,1),ke[i.TEXTURE_CUBE_MAP]=we(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ke[i.TEXTURE_2D_ARRAY]=we(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ke[i.TEXTURE_3D]=we(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Me(i.DEPTH_TEST),a.setFunc(dr),Ae(!1),Se(Ic),Me(i.CULL_FACE),ce(bs);function Me(L){u[L]!==!0&&(i.enable(L),u[L]=!0)}function Ge(L){u[L]!==!1&&(i.disable(L),u[L]=!1)}function Rt(L,Q){return f[L]!==Q?(i.bindFramebuffer(L,Q),f[L]=Q,L===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=Q),L===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=Q),!0):!1}function Ve(L,Q){let K=g,de=!1;if(L){K=p.get(Q),K===void 0&&(K=[],p.set(Q,K));const le=L.textures;if(K.length!==le.length||K[0]!==i.COLOR_ATTACHMENT0){for(let fe=0,Fe=le.length;fe<Fe;fe++)K[fe]=i.COLOR_ATTACHMENT0+fe;K.length=le.length,de=!0}}else K[0]!==i.BACK&&(K[0]=i.BACK,de=!0);de&&i.drawBuffers(K)}function Qe(L){return v!==L?(i.useProgram(L),v=L,!0):!1}const tt={[ps]:i.FUNC_ADD,[Hf]:i.FUNC_SUBTRACT,[Gf]:i.FUNC_REVERSE_SUBTRACT};tt[zf]=i.MIN,tt[Vf]=i.MAX;const ie={[Wf]:i.ZERO,[Xf]:i.ONE,[Yf]:i.SRC_COLOR,[_u]:i.SRC_ALPHA,[Jf]:i.SRC_ALPHA_SATURATE,[Zf]:i.DST_COLOR,[Kf]:i.DST_ALPHA,[qf]:i.ONE_MINUS_SRC_COLOR,[xu]:i.ONE_MINUS_SRC_ALPHA,[$f]:i.ONE_MINUS_DST_COLOR,[jf]:i.ONE_MINUS_DST_ALPHA,[Qf]:i.CONSTANT_COLOR,[ep]:i.ONE_MINUS_CONSTANT_COLOR,[tp]:i.CONSTANT_ALPHA,[np]:i.ONE_MINUS_CONSTANT_ALPHA};function ce(L,Q,K,de,le,fe,Fe,Je,oe,He){if(L===bs){m===!0&&(Ge(i.BLEND),m=!1);return}if(m===!1&&(Me(i.BLEND),m=!0),L!==kf){if(L!==_||He!==P){if((y!==ps||w!==ps)&&(i.blendEquation(i.FUNC_ADD),y=ps,w=ps),He)switch(L){case ir:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Nc:i.blendFunc(i.ONE,i.ONE);break;case Uc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Oc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:_t("WebGLState: Invalid blending: ",L);break}else switch(L){case ir:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Nc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Uc:_t("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Oc:_t("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:_t("WebGLState: Invalid blending: ",L);break}T=null,M=null,A=null,x=null,E.set(0,0,0),D=0,_=L,P=He}return}le=le||Q,fe=fe||K,Fe=Fe||de,(Q!==y||le!==w)&&(i.blendEquationSeparate(tt[Q],tt[le]),y=Q,w=le),(K!==T||de!==M||fe!==A||Fe!==x)&&(i.blendFuncSeparate(ie[K],ie[de],ie[fe],ie[Fe]),T=K,M=de,A=fe,x=Fe),(Je.equals(E)===!1||oe!==D)&&(i.blendColor(Je.r,Je.g,Je.b,oe),E.copy(Je),D=oe),_=L,P=!1}function he(L,Q){L.side===zn?Ge(i.CULL_FACE):Me(i.CULL_FACE);let K=L.side===fn;Q&&(K=!K),Ae(K),L.blending===ir&&L.transparent===!1?ce(bs):ce(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);const de=L.stencilWrite;o.setTest(de),de&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Oe(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?Me(i.SAMPLE_ALPHA_TO_COVERAGE):Ge(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ae(L){I!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),I=L)}function Se(L){L!==Ff?(Me(i.CULL_FACE),L!==F&&(L===Ic?i.cullFace(i.BACK):L===Bf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ge(i.CULL_FACE),F=L}function Ye(L){L!==W&&(B&&i.lineWidth(L),W=L)}function Oe(L,Q,K){L?(Me(i.POLYGON_OFFSET_FILL),(C!==Q||k!==K)&&(C=Q,k=K,a.getReversed()&&(Q=-Q,K=-K),i.polygonOffset(Q,K))):Ge(i.POLYGON_OFFSET_FILL)}function nt(L){L?Me(i.SCISSOR_TEST):Ge(i.SCISSOR_TEST)}function et(L){L===void 0&&(L=i.TEXTURE0+X-1),J!==L&&(i.activeTexture(L),J=L)}function ut(L,Q,K){K===void 0&&(J===null?K=i.TEXTURE0+X-1:K=J);let de=ee[K];de===void 0&&(de={type:void 0,texture:void 0},ee[K]=de),(de.type!==L||de.texture!==Q)&&(J!==K&&(i.activeTexture(K),J=K),i.bindTexture(L,Q||ke[L]),de.type=L,de.texture=Q)}function O(){const L=ee[J];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function pt(){try{i.compressedTexImage2D(...arguments)}catch(L){_t("WebGLState:",L)}}function it(){try{i.compressedTexImage3D(...arguments)}catch(L){_t("WebGLState:",L)}}function Et(){try{i.texSubImage2D(...arguments)}catch(L){_t("WebGLState:",L)}}function _e(){try{i.texSubImage3D(...arguments)}catch(L){_t("WebGLState:",L)}}function bt(){try{i.compressedTexSubImage2D(...arguments)}catch(L){_t("WebGLState:",L)}}function ze(){try{i.compressedTexSubImage3D(...arguments)}catch(L){_t("WebGLState:",L)}}function We(){try{i.texStorage2D(...arguments)}catch(L){_t("WebGLState:",L)}}function R(){try{i.texStorage3D(...arguments)}catch(L){_t("WebGLState:",L)}}function S(){try{i.texImage2D(...arguments)}catch(L){_t("WebGLState:",L)}}function z(){try{i.texImage3D(...arguments)}catch(L){_t("WebGLState:",L)}}function ae(L){return d[L]!==void 0?d[L]:i.getParameter(L)}function te(L,Q){d[L]!==Q&&(i.pixelStorei(L,Q),d[L]=Q)}function ue(L){j.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),j.copy(L))}function me(L){ve.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),ve.copy(L))}function Z(L,Q){let K=c.get(Q);K===void 0&&(K=new WeakMap,c.set(Q,K));let de=K.get(L);de===void 0&&(de=i.getUniformBlockIndex(Q,L.name),i.uniformBlockBinding(Q,de,de),K.set(L,de))}function $(L,Q,K){const le=c.get(Q).get(L);l[le]!==K&&(i.bindBufferBase(i.UNIFORM_BUFFER,le,K),l[le]=K)}function pe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},J=null,ee={},f={},l={},p=new WeakMap,g=[],v=null,m=!1,_=null,y=null,T=null,M=null,w=null,A=null,x=null,E=new at(0,0,0),D=0,P=!1,I=null,F=null,W=null,C=null,k=null,j.set(0,0,i.canvas.width,i.canvas.height),ve.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Me,disable:Ge,bindFramebuffer:Rt,drawBuffers:Ve,useProgram:Qe,setBlending:ce,setMaterial:he,setFlipSided:Ae,setCullFace:Se,setLineWidth:Ye,setPolygonOffset:Oe,setScissorTest:nt,activeTexture:et,bindTexture:ut,unbindTexture:O,compressedTexImage2D:pt,compressedTexImage3D:it,texImage2D:S,texImage3D:z,pixelStorei:te,getParameter:ae,updateUBOMapping:Z,uniformBlockBinding:$,texStorage2D:We,texStorage3D:R,texSubImage2D:Et,texSubImage3D:_e,compressedTexSubImage2D:bt,compressedTexSubImage3D:ze,scissor:ue,viewport:me,reset:pe}}function Mv(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new re,u=new WeakMap,d=new Set;let f;const p=new WeakMap,g=new Set,v=new FinalizationRegistry(R=>g.delete(R));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(R,S){return m?new OffscreenCanvas(R,S):Aa("canvas")}function y(R,S,z){let ae=1;const te=We(R);if((te.width>z||te.height>z)&&(ae=z/Math.max(te.width,te.height)),ae<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const ue=Math.floor(ae*te.width),me=Math.floor(ae*te.height);f===void 0&&(f=_(ue,me));const Z=S?_(ue,me):f;return Z.width=ue,Z.height=me,Z.getContext("2d").drawImage(R,0,0,ue,me),Ke("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+ue+"x"+me+")."),Z}else return"data"in R&&Ke("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),R;return R}function T(R){return R.generateMipmaps}function M(R){i.generateMipmap(R)}function w(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(R,S,z,ae,te,ue=!1){if(R!==null){if(i[R]!==void 0)return i[R];Ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let me;ae&&(me=e.get("EXT_texture_norm16"),me||Ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=S;if(S===i.RED&&(z===i.FLOAT&&(Z=i.R32F),z===i.HALF_FLOAT&&(Z=i.R16F),z===i.UNSIGNED_BYTE&&(Z=i.R8),z===i.UNSIGNED_SHORT&&me&&(Z=me.R16_EXT),z===i.SHORT&&me&&(Z=me.R16_SNORM_EXT)),S===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(Z=i.R8UI),z===i.UNSIGNED_SHORT&&(Z=i.R16UI),z===i.UNSIGNED_INT&&(Z=i.R32UI),z===i.BYTE&&(Z=i.R8I),z===i.SHORT&&(Z=i.R16I),z===i.INT&&(Z=i.R32I)),S===i.RG&&(z===i.FLOAT&&(Z=i.RG32F),z===i.HALF_FLOAT&&(Z=i.RG16F),z===i.UNSIGNED_BYTE&&(Z=i.RG8),z===i.UNSIGNED_SHORT&&me&&(Z=me.RG16_EXT),z===i.SHORT&&me&&(Z=me.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(Z=i.RG8UI),z===i.UNSIGNED_SHORT&&(Z=i.RG16UI),z===i.UNSIGNED_INT&&(Z=i.RG32UI),z===i.BYTE&&(Z=i.RG8I),z===i.SHORT&&(Z=i.RG16I),z===i.INT&&(Z=i.RG32I)),S===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),z===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),z===i.UNSIGNED_INT&&(Z=i.RGB32UI),z===i.BYTE&&(Z=i.RGB8I),z===i.SHORT&&(Z=i.RGB16I),z===i.INT&&(Z=i.RGB32I)),S===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),z===i.UNSIGNED_INT&&(Z=i.RGBA32UI),z===i.BYTE&&(Z=i.RGBA8I),z===i.SHORT&&(Z=i.RGBA16I),z===i.INT&&(Z=i.RGBA32I)),S===i.RGB&&(z===i.UNSIGNED_SHORT&&me&&(Z=me.RGB16_EXT),z===i.SHORT&&me&&(Z=me.RGB16_SNORM_EXT),z===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),S===i.RGBA){const $=ue?wa:ft.getTransfer(te);z===i.FLOAT&&(Z=i.RGBA32F),z===i.HALF_FLOAT&&(Z=i.RGBA16F),z===i.UNSIGNED_BYTE&&(Z=$===At?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT&&me&&(Z=me.RGBA16_EXT),z===i.SHORT&&me&&(Z=me.RGBA16_SNORM_EXT),z===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function x(R,S){let z;return R?S===null||S===Yn||S===Cs?z=i.DEPTH24_STENCIL8:S===Vn?z=i.DEPTH32F_STENCIL8:S===pr&&(z=i.DEPTH24_STENCIL8,Ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Yn||S===Cs?z=i.DEPTH_COMPONENT24:S===Vn?z=i.DEPTH_COMPONENT32F:S===pr&&(z=i.DEPTH_COMPONENT16),z}function E(R,S){return T(R)===!0||R.isFramebufferTexture&&R.minFilter!==qt&&R.minFilter!==dn?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function D(R){const S=new WeakRef(R);n.get(R).__ref=S,g.add(S),v.register(R,S,S)}function P(R){const S=n.get(R).__ref;S!==void 0&&(g.delete(S),v.unregister(S))}function I(R){W(R.target)}function F(R){C(R.target)}function W(R){R.removeEventListener("dispose",I),P(R),X(R),R.isVideoTexture&&u.delete(R),R.isHTMLTexture&&d.delete(R)}function C(R){R.removeEventListener("dispose",F),P(R),se(R)}function k(){for(const R of g){const S=R.deref();S!==void 0&&(S.isRenderTarget===!0?C(S):W(S))}g.clear(),d.clear()}function X(R){const S=n.get(R);if(S.__webglInit===void 0)return;const z=R.source,ae=p.get(z);if(ae){const te=ae[S.__cacheKey];te.usedTimes--,te.usedTimes===0&&B(R),Object.keys(ae).length===0&&p.delete(z)}n.remove(R)}function B(R){const S=n.get(R);i.deleteTexture(S.__webglTexture);const z=R.source,ae=p.get(z);delete ae[S.__cacheKey],a.memory.textures--}function se(R){const S=n.get(R);S.__depthDisposeCallback&&S.__depthDisposeCallback();const z=R.depthTexture;if(z&&z.renderTarget===R&&W(z),R.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(S.__webglFramebuffer[te]))for(let ue=0;ue<S.__webglFramebuffer[te].length;ue++)i.deleteFramebuffer(S.__webglFramebuffer[te][ue]);else i.deleteFramebuffer(S.__webglFramebuffer[te]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[te])}else{if(Array.isArray(S.__webglFramebuffer))for(let te=0;te<S.__webglFramebuffer.length;te++)i.deleteFramebuffer(S.__webglFramebuffer[te]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let te=0;te<S.__webglColorRenderbuffer.length;te++)S.__webglColorRenderbuffer[te]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[te]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const ae=R.textures;for(let te=0,ue=ae.length;te<ue;te++){const me=n.get(ae[te]);me.__webglTexture&&(i.deleteTexture(me.__webglTexture),a.memory.textures--),n.remove(ae[te])}n.remove(R)}let q=0;function J(){q=0}function ee(){return q}function Ee(R){q=R}function Ue(){const R=q;return R>=s.maxTextures&&Ke("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,R}function j(R){const S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.mipmapsAutoUpdate),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function ve(R,S){const z=n.get(R);if(R.isVideoTexture&&bt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&z.__version!==R.version){const ae=R.image;if(ae===null)Ke("WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)Ke("WebGLRenderer: Texture marked for update but image is incomplete");else{he(z,R,S);return}}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+S)}function we(R,S){const z=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){he(z,R,S);return}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+S)}function ke(R,S){const z=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){he(z,R,S);return}t.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+S)}function Me(R,S){const z=n.get(R);if(R.version>0&&z.__version!==R.version){Ae(z,R,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+S)}const Ge={[On]:i.REPEAT,[In]:i.CLAMP_TO_EDGE,[Zo]:i.MIRRORED_REPEAT},Rt={[qt]:i.NEAREST,[rp]:i.NEAREST_MIPMAP_NEAREST,[Ur]:i.NEAREST_MIPMAP_LINEAR,[dn]:i.LINEAR,[Za]:i.LINEAR_MIPMAP_NEAREST,[bi]:i.LINEAR_MIPMAP_LINEAR},Ve={[cp]:i.NEVER,[Uu]:i.ALWAYS,[hp]:i.LESS,[Iu]:i.LEQUAL,[up]:i.EQUAL,[Nu]:i.GEQUAL,[dp]:i.GREATER,[fp]:i.NOTEQUAL};function Qe(R,S){if(S.type===Vn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===dn||S.magFilter===Za||S.magFilter===Ur||S.magFilter===bi||S.minFilter===dn||S.minFilter===Za||S.minFilter===Ur||S.minFilter===bi)&&Ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,Ge[S.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Ge[S.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Ge[S.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Rt[S.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Rt[S.minFilter]),S.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Ve[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===qt||S.minFilter!==Ur&&S.minFilter!==bi||S.type===Vn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function tt(R,S){let z=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",I),D(S));const ae=S.source;let te=p.get(ae);te===void 0&&(te={},p.set(ae,te));const ue=j(S);if(ue!==R.__cacheKey){te[ue]===void 0&&(te[ue]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),te[ue].usedTimes++;const me=te[R.__cacheKey];me!==void 0&&(te[R.__cacheKey].usedTimes--,me.usedTimes===0&&B(S)),R.__cacheKey=ue,R.__webglTexture=te[ue].texture}return z}function ie(R,S,z){return Math.floor(Math.floor(R/z)/S)}function ce(R,S,z,ae){const ue=R.updateRanges;if(ue.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,z,ae,S.data);else{ue.sort((L,Q)=>L.start-Q.start);let me=0;for(let L=1;L<ue.length;L++){const Q=ue[me],K=ue[L],de=Q.start+Q.count,le=ie(K.start,S.width,4),fe=ie(Q.start,S.width,4);K.start<=de+1&&le===fe&&ie(K.start+K.count-1,S.width,4)===le?Q.count=Math.max(Q.count,K.start+K.count-Q.start):(++me,ue[me]=K)}ue.length=me+1;const Z=t.getParameter(i.UNPACK_ROW_LENGTH),$=t.getParameter(i.UNPACK_SKIP_PIXELS),pe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let L=0,Q=ue.length;L<Q;L++){const K=ue[L],de=Math.floor(K.start/4),le=Math.ceil(K.count/4),fe=de%S.width,Fe=Math.floor(de/S.width),Je=le,oe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,fe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Fe),t.texSubImage2D(i.TEXTURE_2D,0,fe,Fe,Je,oe,z,ae,S.data)}R.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Z),t.pixelStorei(i.UNPACK_SKIP_PIXELS,$),t.pixelStorei(i.UNPACK_SKIP_ROWS,pe)}}function he(R,S,z){let ae=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ae=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ae=i.TEXTURE_3D);const te=tt(R,S),ue=S.source;t.bindTexture(ae,R.__webglTexture,i.TEXTURE0+z);const me=n.get(ue);if(ue.version!==me.__version||te===!0){if(t.activeTexture(i.TEXTURE0+z),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){const oe=ft.getPrimaries(ft.workingColorSpace),He=S.colorSpace===Mi?null:ft.getPrimaries(S.colorSpace),Ze=S.colorSpace===Mi||oe===He?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ze)}t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let $=y(S.image,!1,s.maxTextureSize);$=ze(S,$);const pe=r.convert(S.format,S.colorSpace),L=r.convert(S.type);let Q=A(S.internalFormat,pe,L,S.normalized,S.colorSpace,S.isVideoTexture);Qe(ae,S);let K;const de=S.mipmaps,le=S.isVideoTexture!==!0,fe=me.__version===void 0||te===!0,Fe=ue.dataReady,Je=E(S,$);if(S.isDepthTexture)Q=x(S.format===Ei,S.type),fe&&(le?t.texStorage2D(i.TEXTURE_2D,1,Q,$.width,$.height):t.texImage2D(i.TEXTURE_2D,0,Q,$.width,$.height,0,pe,L,null));else if(S.isDataTexture)if(de.length>0){le&&fe&&t.texStorage2D(i.TEXTURE_2D,Je,Q,de[0].width,de[0].height);for(let oe=0,He=de.length;oe<He;oe++)K=de[oe],le?Fe&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,K.width,K.height,pe,L,K.data):t.texImage2D(i.TEXTURE_2D,oe,Q,K.width,K.height,0,pe,L,K.data);S.generateMipmaps=!1}else le?(fe&&t.texStorage2D(i.TEXTURE_2D,Je,Q,$.width,$.height),Fe&&ce(S,$,pe,L)):t.texImage2D(i.TEXTURE_2D,0,Q,$.width,$.height,0,pe,L,$.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){le&&fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Je,Q,de[0].width,de[0].height,$.depth);for(let oe=0,He=de.length;oe<He;oe++)if(K=de[oe],S.format!==Wn)if(pe!==null)if(le){if(Fe)if(S.layerUpdates.size>0){const Ze=gh(K.width,K.height,S.format,S.type);for(const ye of S.layerUpdates){const vt=K.data.subarray(ye*Ze/K.data.BYTES_PER_ELEMENT,(ye+1)*Ze/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,ye,K.width,K.height,1,pe,vt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,K.width,K.height,$.depth,pe,K.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,oe,Q,K.width,K.height,$.depth,0,K.data,0,0);else Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?Fe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,K.width,K.height,$.depth,pe,L,K.data):t.texImage3D(i.TEXTURE_2D_ARRAY,oe,Q,K.width,K.height,$.depth,0,pe,L,K.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{le&&fe&&t.texStorage2D(i.TEXTURE_2D,Je,Q,de[0].width,de[0].height);for(let oe=0,He=de.length;oe<He;oe++)K=de[oe],S.format!==Wn?pe!==null?le?Fe&&t.compressedTexSubImage2D(i.TEXTURE_2D,oe,0,0,K.width,K.height,pe,K.data):t.compressedTexImage2D(i.TEXTURE_2D,oe,Q,K.width,K.height,0,K.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?Fe&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,K.width,K.height,pe,L,K.data):t.texImage2D(i.TEXTURE_2D,oe,Q,K.width,K.height,0,pe,L,K.data)}else if(S.isDataArrayTexture)if(le){if(fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Je,Q,$.width,$.height,$.depth),Fe)if(S.layerUpdates.size>0){const oe=gh($.width,$.height,S.format,S.type);for(const He of S.layerUpdates){const Ze=$.data.subarray(He*oe/$.data.BYTES_PER_ELEMENT,(He+1)*oe/$.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,He,$.width,$.height,1,pe,L,Ze)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,pe,L,$.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Q,$.width,$.height,$.depth,0,pe,L,$.data);else if(S.isData3DTexture)le?(fe&&t.texStorage3D(i.TEXTURE_3D,Je,Q,$.width,$.height,$.depth),Fe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,pe,L,$.data)):t.texImage3D(i.TEXTURE_3D,0,Q,$.width,$.height,$.depth,0,pe,L,$.data);else if(S.isFramebufferTexture){if(fe)if(le)t.texStorage2D(i.TEXTURE_2D,Je,Q,$.width,$.height);else{let oe=$.width,He=$.height;for(let Ze=0;Ze<Je;Ze++)t.texImage2D(i.TEXTURE_2D,Ze,Q,oe,He,0,pe,L,null),oe>>=1,He>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in i){const oe=i.canvas;if(oe.hasAttribute("layoutsubtree")||oe.setAttribute("layoutsubtree","true"),$.parentNode!==oe){oe.appendChild($),d.add(S),oe.onpaint=He=>{const Ze=He.changedElements;for(const ye of d)Ze.includes(ye.image)&&(ye.needsUpdate=!0)},oe.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,$);else{const Ze=i.RGBA,ye=i.RGBA,vt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ze,ye,vt,$)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(de.length>0){if(le&&fe){const oe=We(de[0]);t.texStorage2D(i.TEXTURE_2D,Je,Q,oe.width,oe.height)}for(let oe=0,He=de.length;oe<He;oe++)K=de[oe],le?Fe&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,pe,L,K):t.texImage2D(i.TEXTURE_2D,oe,Q,pe,L,K);S.generateMipmaps=!1}else if(le){if(fe){const oe=We($);t.texStorage2D(i.TEXTURE_2D,Je,Q,oe.width,oe.height)}Fe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,pe,L,$)}else t.texImage2D(i.TEXTURE_2D,0,Q,pe,L,$);T(S)&&S.mipmapsAutoUpdate===!0&&M(ae),me.__version=ue.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function Ae(R,S,z){if(S.image.length!==6)return;const ae=tt(R,S),te=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+z);const ue=n.get(te);if(te.version!==ue.__version||ae===!0){t.activeTexture(i.TEXTURE0+z);const me=ft.getPrimaries(ft.workingColorSpace),Z=S.colorSpace===Mi?null:ft.getPrimaries(S.colorSpace),$=S.colorSpace===Mi||me===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);const pe=S.isCompressedTexture||S.image[0].isCompressedTexture,L=S.image[0]&&S.image[0].isDataTexture,Q=[];for(let ye=0;ye<6;ye++)!pe&&!L?Q[ye]=y(S.image[ye],!0,s.maxCubemapSize):Q[ye]=L?S.image[ye].image:S.image[ye],Q[ye]=ze(S,Q[ye]);const K=Q[0],de=r.convert(S.format,S.colorSpace),le=r.convert(S.type);let fe=A(S.internalFormat,de,le,S.normalized,S.colorSpace);const Fe=S.isVideoTexture!==!0,Je=ue.__version===void 0||ae===!0,oe=te.dataReady;let He=E(S,K);Qe(i.TEXTURE_CUBE_MAP,S);let Ze;if(S.isDepthTexture){if(fe=x(S.format===Ei,S.type),Je)if(Fe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,fe,K.width,K.height);else for(let ye=0;ye<6;ye++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,fe,K.width,K.height,0,de,le,null)}else if(pe){Fe&&Je&&t.texStorage2D(i.TEXTURE_CUBE_MAP,He,fe,K.width,K.height);for(let ye=0;ye<6;ye++){Ze=Q[ye].mipmaps;for(let vt=0;vt<Ze.length;vt++){const Ht=Ze[vt];S.format!==Wn?de!==null?Fe?oe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,vt,0,0,Ht.width,Ht.height,de,Ht.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,vt,fe,Ht.width,Ht.height,0,Ht.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Fe?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,vt,0,0,Ht.width,Ht.height,de,le,Ht.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,vt,fe,Ht.width,Ht.height,0,de,le,Ht.data)}}}else{if(Ze=S.mipmaps,Fe&&Je){Ze.length>0&&He++;const ye=We(Q[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,He,fe,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(L){Fe?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,Q[ye].width,Q[ye].height,de,le,Q[ye].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,fe,Q[ye].width,Q[ye].height,0,de,le,Q[ye].data);for(let vt=0;vt<Ze.length;vt++){const En=Ze[vt].image[ye].image;Fe?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,vt+1,0,0,En.width,En.height,de,le,En.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,vt+1,fe,En.width,En.height,0,de,le,En.data)}}else{Fe?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,de,le,Q[ye]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,fe,de,le,Q[ye]);for(let vt=0;vt<Ze.length;vt++){const Ht=Ze[vt];Fe?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,vt+1,0,0,de,le,Ht.image[ye]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,vt+1,fe,de,le,Ht.image[ye])}}}T(S)&&S.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),ue.__version=te.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function Se(R,S,z,ae,te,ue){const me=r.convert(z.format,z.colorSpace),Z=r.convert(z.type),$=A(z.internalFormat,me,Z,z.normalized,z.colorSpace),pe=n.get(S),L=n.get(z);if(L.__renderTarget=S,!pe.__hasExternalTextures){const Q=Math.max(1,S.width>>ue),K=Math.max(1,S.height>>ue);te===i.TEXTURE_3D||te===i.TEXTURE_2D_ARRAY?t.texImage3D(te,ue,$,Q,K,S.depth,0,me,Z,null):t.texImage2D(te,ue,$,Q,K,0,me,Z,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),_e(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,te,L.__webglTexture,0,Et(S)):(te===i.TEXTURE_2D||te>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ae,te,L.__webglTexture,ue),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ye(R,S,z){if(i.bindRenderbuffer(i.RENDERBUFFER,R),S.depthBuffer){const ae=S.depthTexture,te=ae&&ae.isDepthTexture?ae.type:null,ue=x(S.stencilBuffer,te),me=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;_e(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Et(S),ue,S.width,S.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Et(S),ue,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ue,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,R)}else{const ae=S.textures;for(let te=0;te<ae.length;te++){const ue=ae[te],me=r.convert(ue.format,ue.colorSpace),Z=r.convert(ue.type),$=A(ue.internalFormat,me,Z,ue.normalized,ue.colorSpace);_e(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Et(S),$,S.width,S.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Et(S),$,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,$,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Oe(R,S,z){const ae=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const te=n.get(S.depthTexture);te.__renderTarget=S;const ue=ae?S.depthTexture.image[0]:S.depthTexture.image;(!te.__webglTexture||ue.width!==S.width||ue.height!==S.height)&&(ue.width=S.width,ue.height=S.height,S.depthTexture.needsUpdate=!0),ae?Me(S.depthTexture,0):ve(S.depthTexture,0);const me=te.__webglTexture,Z=Et(S),$=ae?i.TEXTURE_CUBE_MAP_POSITIVE_X+z:i.TEXTURE_2D,pe=S.depthTexture.format===Ei?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===Ai)_e(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,$,me,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,pe,$,me,0);else if(S.depthTexture.format===Ei)_e(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,$,me,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,pe,$,me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function nt(R){const S=n.get(R),z=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){const ae=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ae){const te=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ae.removeEventListener("dispose",te)};ae.addEventListener("dispose",te),S.__depthDisposeCallback=te}S.__boundDepthTexture=ae}if(R.depthTexture&&!S.__autoAllocateDepthBuffer)if(z)for(let ae=0;ae<6;ae++)Oe(S.__webglFramebuffer[ae],R,ae);else R.texture.mipmaps.length>0?Oe(S.__webglFramebuffer[0],R,0):Oe(S.__webglFramebuffer,R,0);else if(z){S.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[ae]),S.__webglDepthbuffer[ae]===void 0)S.__webglDepthbuffer[ae]=i.createRenderbuffer(),Ye(S.__webglDepthbuffer[ae],R,!1);else{const te=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=S.__webglDepthbuffer[ae];i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,ue)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Ye(S.__webglDepthbuffer,R,!1);else{const te=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,ue)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function et(R,S,z){const ae=n.get(R);S!==void 0&&Se(ae.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&nt(R)}function ut(R){const S=R.texture,z=n.get(R),ae=n.get(S);R.addEventListener("dispose",F),D(R);const te=R.textures,ue=R.isWebGLCubeRenderTarget===!0,me=te.length>1;if(me||(ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture()),ae.__version=S.version,a.memory.textures++),ue){z.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(S.mipmaps.length>0){z.__webglFramebuffer[Z]=[];for(let $=0;$<S.mipmaps.length;$++)z.__webglFramebuffer[Z][$]=i.createFramebuffer()}else z.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(S.mipmaps.length>0){z.__webglFramebuffer=[];for(let Z=0;Z<S.mipmaps.length;Z++)z.__webglFramebuffer[Z]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(me)for(let Z=0,$=te.length;Z<$;Z++){const pe=n.get(te[Z]);pe.__webglTexture===void 0&&(pe.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&_e(R)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let Z=0;Z<te.length;Z++){const $=te[Z];z.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[Z]);const pe=r.convert($.format,$.colorSpace),L=r.convert($.type),Q=A($.internalFormat,pe,L,$.normalized,$.colorSpace,R.isXRRenderTarget===!0),K=Et(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,Q,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,z.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),Ye(z.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ue){t.bindTexture(i.TEXTURE_CUBE_MAP,ae.__webglTexture),Qe(i.TEXTURE_CUBE_MAP,S);for(let Z=0;Z<6;Z++)if(S.mipmaps.length>0)for(let $=0;$<S.mipmaps.length;$++)Se(z.__webglFramebuffer[Z][$],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,$);else Se(z.__webglFramebuffer[Z],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);T(S)?M(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(me){for(let Z=0,$=te.length;Z<$;Z++){const pe=te[Z],L=n.get(pe);let Q=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Q=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Q,L.__webglTexture),Qe(Q,pe),Se(z.__webglFramebuffer,R,pe,i.COLOR_ATTACHMENT0+Z,Q,0),T(pe)&&M(Q)}t.unbindTexture()}else{let Z=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Z=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Z,ae.__webglTexture),Qe(Z,S),S.mipmaps.length>0)for(let $=0;$<S.mipmaps.length;$++)Se(z.__webglFramebuffer[$],R,S,i.COLOR_ATTACHMENT0,Z,$);else Se(z.__webglFramebuffer,R,S,i.COLOR_ATTACHMENT0,Z,0);T(S)?M(Z):S.mipmaps.length>0&&i.texParameteri(Z,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&nt(R)}function O(R){const S=R.textures;for(let z=0,ae=S.length;z<ae;z++){const te=S[z];if(T(te)&&te.mipmapsAutoUpdate===!0){const ue=w(R),me=n.get(te).__webglTexture;t.bindTexture(ue,me),M(ue),t.unbindTexture()}}}const pt=[];function it(R){if(R.samples>0){if(_e(R)===!1){const S=R.textures,z=R.width,ae=R.height;let te=i.COLOR_BUFFER_BIT;const ue=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=n.get(R),Z=S.length>1;if(Z)for(let pe=0;pe<S.length;pe++)t.bindFramebuffer(i.FRAMEBUFFER,me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let pe=0;pe<S.length;pe++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(te|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(te|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,me.__webglColorRenderbuffer[pe]);const L=n.get(S[pe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,L,0)}i.blitFramebuffer(0,0,z,ae,0,0,z,ae,te,i.NEAREST),l===!0&&(pt.length=0,pt.push(i.COLOR_ATTACHMENT0+pe),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&pt.push(ue),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,pt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let pe=0;pe<S.length;pe++){t.bindFramebuffer(i.FRAMEBUFFER,me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,me.__webglColorRenderbuffer[pe]);const L=n.get(S[pe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,L,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){const S=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Et(R){return Math.min(s.maxSamples,R.samples)}function _e(R){const S=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function bt(R){const S=a.render.frame;u.get(R)!==S&&(u.set(R,S),R.update())}function ze(R,S){const z=R.colorSpace,ae=R.format,te=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||z!==Ta&&z!==Mi&&(ft.getTransfer(z)===At?(ae!==Wn||te!==un)&&Ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):_t("WebGLTextures: Unsupported texture color space:",z)),S}function We(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Ue,this.resetTextureUnits=J,this.getTextureUnits=ee,this.setTextureUnits=Ee,this.setTexture2D=ve,this.setTexture2DArray=we,this.setTexture3D=ke,this.setTextureCube=Me,this.rebindTextures=et,this.setupRenderTarget=ut,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=it,this.setupDepthRenderbuffer=nt,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=_e,this.dispose=k}function yv(i,e){function t(n,s=Mi){let r;const a=ft.getTransfer(s);if(n===un)return i.UNSIGNED_BYTE;if(n===jl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Zl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Cu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Pu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Au)return i.BYTE;if(n===Ru)return i.SHORT;if(n===pr)return i.UNSIGNED_SHORT;if(n===Kl)return i.INT;if(n===Yn)return i.UNSIGNED_INT;if(n===Vn)return i.FLOAT;if(n===qn)return i.HALF_FLOAT;if(n===Lu)return i.ALPHA;if(n===Du)return i.RGB;if(n===Wn)return i.RGBA;if(n===Ai)return i.DEPTH_COMPONENT;if(n===Ei)return i.DEPTH_STENCIL;if(n===$l)return i.RED;if(n===Jl)return i.RED_INTEGER;if(n===Ki)return i.RG;if(n===Ql)return i.RG_INTEGER;if(n===ec)return i.RGBA_INTEGER;if(n===fa||n===pa||n===ma||n===ga)if(a===At)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===fa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===fa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===pa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ma)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ga)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===$o||n===Jo||n===Qo||n===el)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===$o)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Jo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Qo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===el)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===tl||n===nl||n===il||n===sl||n===rl||n===ba||n===al)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===tl||n===nl)return a===At?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===il)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===sl)return r.COMPRESSED_R11_EAC;if(n===rl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ba)return r.COMPRESSED_RG11_EAC;if(n===al)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ol||n===ll||n===cl||n===hl||n===ul||n===dl||n===fl||n===pl||n===ml||n===gl||n===_l||n===xl||n===vl||n===Sl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ol)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ll)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===cl)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===hl)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ul)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===dl)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===fl)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===pl)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ml)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===gl)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===_l)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===xl)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===vl)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Sl)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ml||n===yl||n===bl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ml)return a===At?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===yl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===bl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===El||n===Tl||n===Ea||n===wl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===El)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Tl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ea)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===wl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Cs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const bv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ev=`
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

}`;class Tv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Xu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Ci({vertexShader:bv,fragmentShader:Ev,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Re(new vn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class wv extends Li{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,f=null,p=null,g=null;const v=typeof XRWebGLBinding<"u",m=new Tv,_={},y=t.getContextAttributes();let T=null,M=null;const w=[],A=[],x=new re;let E=null,D=null;const P=new Cn;P.viewport=new Ft;const I=new Cn;I.viewport=new Ft;const F=[P,I],W=new Om;let C=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ve=w[j];return ve===void 0&&(ve=new so,w[j]=ve),ve.getTargetRaySpace()},this.getControllerGrip=function(j){let ve=w[j];return ve===void 0&&(ve=new so,w[j]=ve),ve.getGripSpace()},this.getHand=function(j){let ve=w[j];return ve===void 0&&(ve=new so,w[j]=ve),ve.getHandSpace()};function X(j){const ve=A.indexOf(j.inputSource);if(ve===-1)return;const we=w[ve];we!==void 0&&(we.update(j.inputSource,j.frame,c||a),we.dispatchEvent({type:j.type,data:j.inputSource}))}function B(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",se);for(let j=0;j<w.length;j++){const ve=A[j];ve!==null&&(A[j]=null,w[j].disconnect(ve))}C=null,k=null,m.reset();for(const j in _)delete _[j];if(e.setRenderTarget(T),p=null,f=null,d=null,s=null,M=null,Ue.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(x.width,x.height,!1),D!==null){const j=D.camera;j.fov=D.fov,j.zoom=D.zoom,j.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&Ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&Ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",B),s.addEventListener("inputsourceschange",se),y.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let we=null,ke=null,Me=null;y.depth&&(Me=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,we=y.stencil?Ei:Ai,ke=y.stencil?Cs:Yn);const Ge={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(Ge),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new Xn(f.textureWidth,f.textureHeight,{format:Wn,type:un,depthTexture:new Ps(f.textureWidth,f.textureHeight,ke,void 0,void 0,void 0,void 0,void 0,void 0,we),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const we={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,we),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new Xn(p.framebufferWidth,p.framebufferHeight,{format:Wn,type:un,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ue.setContext(s),Ue.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function se(j){for(let ve=0;ve<j.removed.length;ve++){const we=j.removed[ve],ke=A.indexOf(we);ke>=0&&(A[ke]=null,w[ke].disconnect(we))}for(let ve=0;ve<j.added.length;ve++){const we=j.added[ve];let ke=A.indexOf(we);if(ke===-1){for(let Ge=0;Ge<w.length;Ge++)if(Ge>=A.length){A.push(we),ke=Ge;break}else if(A[Ge]===null){A[Ge]=we,ke=Ge;break}if(ke===-1)break}const Me=w[ke];Me&&Me.connect(we)}}function q(j,ve){ve===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ve.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let ve=j.near,we=j.far;m.texture!==null&&(m.depthNear>0&&(ve=m.depthNear),m.depthFar>0&&(we=m.depthFar)),W.near=I.near=P.near=ve,W.far=I.far=P.far=we,(C!==W.near||k!==W.far)&&(s.updateRenderState({depthNear:W.near,depthFar:W.far}),C=W.near,k=W.far),W.layers.mask=j.layers.mask|6,P.layers.mask=W.layers.mask&-5,I.layers.mask=W.layers.mask&-3;const ke=j.parent,Me=W.cameras;q(W,ke);for(let Ge=0;Ge<Me.length;Ge++)q(Me[Ge],ke);W.projectionMatrix.copy(P.projectionMatrix),W.projectionMatrixInverse.copy(P.projectionMatrixInverse),D===null&&j.isPerspectiveCamera&&(D={camera:j,fov:j.fov,zoom:j.zoom}),J(j,W,ke)};function J(j,ve,we){we===null?j.matrix.copy(ve.matrixWorld):(j.matrix.copy(we.matrixWorld),j.matrix.invert(),j.matrix.multiply(ve.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ve.projectionMatrix),j.projectionMatrixInverse.copy(ve.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Rl*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(j){l=j,f!==null&&(f.fixedFoveation=j),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(W)},this.getCameraTexture=function(j){return _[j]};let ee=null;function Ee(j,ve){if(u=ve.getViewerPose(c||a),g=ve,u!==null){const we=u.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let ke=!1;we.length!==W.cameras.length&&(W.cameras.length=0,ke=!0);for(let Ve=0;Ve<we.length;Ve++){const Qe=we[Ve];let tt=null;if(p!==null)tt=p.getViewport(Qe);else{const ce=d.getViewSubImage(f,Qe);tt=ce.viewport,Ve===0&&(e.setRenderTargetTextures(M,ce.colorTexture,ce.depthStencilTexture),e.setRenderTarget(M))}let ie=F[Ve];ie===void 0&&(ie=new Cn,ie.layers.enable(Ve),ie.viewport=new Ft,F[Ve]=ie),ie.matrix.fromArray(Qe.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(Qe.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(tt.x,tt.y,tt.width,tt.height),Ve===0&&(W.matrix.copy(ie.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),ke===!0&&W.cameras.push(ie)}const Me=s.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){d=n.getBinding();const Ve=d.getDepthInformation(we[0]);Ve&&Ve.isValid&&Ve.texture&&m.init(Ve,s.renderState)}if(Me&&Me.includes("camera-access")&&v){e.state.unbindTexture(),d=n.getBinding();for(let Ve=0;Ve<we.length;Ve++){const Qe=we[Ve].camera;if(Qe){let tt=_[Qe];tt||(tt=new Xu,_[Qe]=tt);const ie=d.getCameraImage(Qe);tt.sourceTexture=ie}}}}for(let we=0;we<w.length;we++){const ke=A[we],Me=w[we];ke!==null&&Me!==void 0&&Me.update(ke,ve,c||a)}ee&&ee(j,ve),ve.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ve}),g=null}const Ue=new sd;Ue.setAnimationLoop(Ee),this.setAnimationLoop=function(j){ee=j},this.dispose=function(){}}}const Av=new It,pd=new je;pd.set(-1,0,0,0,1,0,0,0,1);function Rv(i,e){function t(m,_){m.matrixAutoUpdate===!0&&m.updateMatrix(),_.value.copy(m.matrix)}function n(m,_){_.color.getRGB(m.fogColor.value,ed(i)),_.isFog?(m.fogNear.value=_.near,m.fogFar.value=_.far):_.isFogExp2&&(m.fogDensity.value=_.density)}function s(m,_,y,T,M){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(m,_):_.isMeshLambertMaterial?(r(m,_),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(m,_),d(m,_)):_.isMeshPhongMaterial?(r(m,_),u(m,_),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(m,_),f(m,_),_.isMeshPhysicalMaterial&&p(m,_,M)):_.isMeshMatcapMaterial?(r(m,_),g(m,_)):_.isMeshDepthMaterial?r(m,_):_.isMeshDistanceMaterial?(r(m,_),v(m,_)):_.isMeshNormalMaterial?r(m,_):_.isLineBasicMaterial?(a(m,_),_.isLineDashedMaterial&&o(m,_)):_.isPointsMaterial?l(m,_,y,T):_.isSpriteMaterial?c(m,_):_.isShadowMaterial?(m.color.value.copy(_.color),m.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(m,_){m.opacity.value=_.opacity,_.color&&m.diffuse.value.copy(_.color),_.emissive&&m.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(m.map.value=_.map,t(_.map,m.mapTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,t(_.alphaMap,m.alphaMapTransform)),_.bumpMap&&(m.bumpMap.value=_.bumpMap,t(_.bumpMap,m.bumpMapTransform),m.bumpScale.value=_.bumpScale,_.side===fn&&(m.bumpScale.value*=-1)),_.normalMap&&(m.normalMap.value=_.normalMap,t(_.normalMap,m.normalMapTransform),m.normalScale.value.copy(_.normalScale),_.side===fn&&m.normalScale.value.negate()),_.displacementMap&&(m.displacementMap.value=_.displacementMap,t(_.displacementMap,m.displacementMapTransform),m.displacementScale.value=_.displacementScale,m.displacementBias.value=_.displacementBias),_.emissiveMap&&(m.emissiveMap.value=_.emissiveMap,t(_.emissiveMap,m.emissiveMapTransform)),_.specularMap&&(m.specularMap.value=_.specularMap,t(_.specularMap,m.specularMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest);const y=e.get(_),T=y.envMap,M=y.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(Av.makeRotationFromEuler(M)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(pd),m.reflectivity.value=_.reflectivity,m.ior.value=_.ior,m.refractionRatio.value=_.refractionRatio),_.lightMap&&(m.lightMap.value=_.lightMap,m.lightMapIntensity.value=_.lightMapIntensity,t(_.lightMap,m.lightMapTransform)),_.aoMap&&(m.aoMap.value=_.aoMap,m.aoMapIntensity.value=_.aoMapIntensity,t(_.aoMap,m.aoMapTransform))}function a(m,_){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,_.map&&(m.map.value=_.map,t(_.map,m.mapTransform))}function o(m,_){m.dashSize.value=_.dashSize,m.totalSize.value=_.dashSize+_.gapSize,m.scale.value=_.scale}function l(m,_,y,T){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.size.value=_.size*y,m.scale.value=T*.5,_.map&&(m.map.value=_.map,t(_.map,m.uvTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,t(_.alphaMap,m.alphaMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest)}function c(m,_){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.rotation.value=_.rotation,_.map&&(m.map.value=_.map,t(_.map,m.mapTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,t(_.alphaMap,m.alphaMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest)}function u(m,_){m.specular.value.copy(_.specular),m.shininess.value=Math.max(_.shininess,1e-4)}function d(m,_){_.gradientMap&&(m.gradientMap.value=_.gradientMap)}function f(m,_){m.metalness.value=_.metalness,_.metalnessMap&&(m.metalnessMap.value=_.metalnessMap,t(_.metalnessMap,m.metalnessMapTransform)),m.roughness.value=_.roughness,_.roughnessMap&&(m.roughnessMap.value=_.roughnessMap,t(_.roughnessMap,m.roughnessMapTransform)),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)}function p(m,_,y){m.ior.value=_.ior,_.diffuseRoughness>0&&(m.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=_.diffuseRoughnessMap,t(_.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),_.sheen>0&&(m.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),m.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(m.sheenColorMap.value=_.sheenColorMap,t(_.sheenColorMap,m.sheenColorMapTransform)),_.sheenRoughnessMap&&(m.sheenRoughnessMap.value=_.sheenRoughnessMap,t(_.sheenRoughnessMap,m.sheenRoughnessMapTransform))),_.clearcoat>0&&(m.clearcoat.value=_.clearcoat,m.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(m.clearcoatMap.value=_.clearcoatMap,t(_.clearcoatMap,m.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,t(_.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(m.clearcoatNormalMap.value=_.clearcoatNormalMap,t(_.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===fn&&m.clearcoatNormalScale.value.negate())),_.dispersion>0&&(m.dispersion.value=_.dispersion),_.retroreflectivity>0&&(m.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(m.iridescence.value=_.iridescence,m.iridescenceIOR.value=_.iridescenceIOR,m.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(m.iridescenceMap.value=_.iridescenceMap,t(_.iridescenceMap,m.iridescenceMapTransform)),_.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=_.iridescenceThicknessMap,t(_.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),_.transmission>0&&(m.transmission.value=_.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),_.transmissionMap&&(m.transmissionMap.value=_.transmissionMap,t(_.transmissionMap,m.transmissionMapTransform)),m.thickness.value=_.thickness,_.thicknessMap&&(m.thicknessMap.value=_.thicknessMap,t(_.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=_.attenuationDistance,m.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(m.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(m.anisotropyMap.value=_.anisotropyMap,t(_.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=_.specularIntensity,m.specularColor.value.copy(_.specularColor),_.specularColorMap&&(m.specularColorMap.value=_.specularColorMap,t(_.specularColorMap,m.specularColorMapTransform)),_.specularIntensityMap&&(m.specularIntensityMap.value=_.specularIntensityMap,t(_.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,_){_.matcap&&(m.matcap.value=_.matcap)}function v(m,_){const y=e.get(_).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Cv(i,e,t,n){let s={},r={};function a(y,T){const M=T.program;n.uniformBlockBinding(y,M,s[y.id])}function o(y,T){let M=s[y.id];M===void 0&&(g(y),M=l(y),s[y.id]=M,y.addEventListener("dispose",m));const w=T.program;n.updateUBOMapping(y,w);const A=e.render.frame;r[y.id]!==A&&(c(y),r[y.id]=A)}function l(y){const T=i.createBuffer(),M=y.__size,w=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,M,w),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(y){const T=s[y.id],M=y.uniforms,w=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let A=0,x=M.length;A<x;A++){const E=M[A];if(Array.isArray(E))for(let D=0,P=E.length;D<P;D++)u(E[D],A,D,w);else u(E,A,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(y,T,M,w){if(f(y,T,M,w)===!0){const A=y.__offset,x=y.value;if(Array.isArray(x)){let E=0;for(let D=0;D<x.length;D++){const P=x[D],I=v(P,!0);d(P,y.__data,E),E+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,A,y.__data)}}function d(y,T,M){typeof y=="number"||typeof y=="boolean"?T[M]=y:y.isMatrix3?(T[M]=y.elements[0],T[M+1]=y.elements[1],T[M+2]=y.elements[2],T[M+3]=0,T[M+4]=y.elements[3],T[M+5]=y.elements[4],T[M+6]=y.elements[5],T[M+7]=0,T[M+8]=y.elements[6],T[M+9]=y.elements[7],T[M+10]=y.elements[8],T[M+11]=0):ArrayBuffer.isView(y)?T.set(y.subarray(0,T.length-M),M):y.toArray(T,M)}function f(y,T,M,w){const A=y.value,x=T+"_"+M;if(Array.isArray(A)){w[x]===void 0&&(w[x]=[]);const E=w[x];let D=!1;for(let P=0;P<A.length;P++)p(A[P],E,P)===!0&&(D=!0);return D}return p(A,w,x)}function p(y,T,M){if(T[M]===void 0)return typeof y=="number"||typeof y=="boolean"?T[M]=y:ArrayBuffer.isView(y)?T[M]=y.slice():T[M]=y.clone(),!0;{const w=T[M];if(typeof y=="number"||typeof y=="boolean"){if(w!==y)return T[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(w.equals(y)===!1)return w.copy(y),!0}}return!1}function g(y){const T=y.uniforms;let M=0;const w=16;for(let x=0,E=T.length;x<E;x++){const D=Array.isArray(T[x])?T[x]:[T[x]];for(let P=0,I=D.length;P<I;P++){const F=D[P],W=Array.isArray(F.value)?F.value:[F.value],C=Array.isArray(T[x])||Array.isArray(F.value);let k=M;for(let B=0,se=W.length;B<se;B++){const q=W[B],J=v(q,C),ee=M%w,Ee=ee%J.boundary,Ue=ee+Ee;M+=Ee,Ue!==0&&w-Ue<J.storage&&(M+=w-Ue),B===0&&(k=M),M+=J.storage}const X=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new X((M-k)/Float32Array.BYTES_PER_ELEMENT),F.__offset=k}}const A=M%w;return A>0&&(M+=w-A),y.__size=M,y.__cache={},this}function v(y,T){const M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?Ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):Ke("WebGLRenderer: Unsupported uniform value type.",y),T===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(y){const T=y.target;T.removeEventListener("dispose",m),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function _(){for(const y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:_}}const Pv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let kn=null;function Lv(){return kn===null&&(kn=new zu(Pv,16,16,Ki,qn),kn.name="DFG_LUT",kn.minFilter=dn,kn.magFilter=dn,kn.wrapS=In,kn.wrapT=In,kn.generateMipmaps=!1,kn.needsUpdate=!0),kn}class Dv{constructor(e={}){const{canvas:t=gp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:p=un}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;const v=p,m=new Set([ec,Ql,Jl]),_=new Set([un,Yn,pr,Cs,jl,Zl]),y=new Uint32Array(4),T=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let w=null,A=null;const x=[],E=[];let D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const P=this;let I=!1,F=null,W=null,C=null,k=null;this._outputColorSpace=Gt;let X=0,B=0,se=null,q=-1,J=null;const ee=new Ft,Ee=new Ft;let Ue=null;const j=new at(0);let ve=0,we=t.width,ke=t.height,Me=1,Ge=null,Rt=null;const Ve=new Ft(0,0,we,ke),Qe=new Ft(0,0,we,ke);let tt=!1;const ie=new gr,ce=new oc;let he=!1,Ae=!1;const Se=new It,Ye=new U,Oe=new Ft,nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let et=!1;function ut(){return se===null?Me:1}let O=n;function pt(b,N){return t.getContext(b,N)}let it,Et,_e,bt,ze,We,R,S,z,ae,te,ue,me,Z,$,pe,L,Q,K,de,le,fe,Fe;try{const b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Yl}`),t.addEventListener("webglcontextlost",He,!1),t.addEventListener("webglcontextrestored",Ze,!1),t.addEventListener("webglcontextcreationerror",ye,!1),O===null){const N="webgl2";if(O=pt(N,b),O===null)throw pt(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Je()}catch(b){throw t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",Ze,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),_t("WebGLRenderer: "+b.message),b}function Je(){it=new U_(O),it.init(),le=new yv(O,it),Et=new E_(O,it,e,le),_e=new Sv(O,it),Et.reversedDepthBuffer&&f&&_e.buffers.depth.setReversed(!0),W=O.createFramebuffer(),C=O.createFramebuffer(),k=O.createFramebuffer(),bt=new B_(O),ze=new av,We=new Mv(O,it,_e,ze,Et,le,bt),R=new N_(P),S=new Hm(O),fe=new y_(O,S),z=new O_(O,S,bt,fe),ae=new H_(O,z,S,fe,bt),Q=new k_(O,Et,We),$=new T_(ze),te=new rv(P,R,it,Et,fe,$),ue=new Rv(P,ze),me=new lv,Z=new pv(it),L=new M_(P,R,_e,ae,g,l),pe=new vv(P,ae,Et),Fe=new Cv(O,bt,Et,_e),K=new b_(O,it,bt),de=new F_(O,it,bt),bt.programs=te.programs,P.capabilities=Et,P.extensions=it,P.properties=ze,P.renderLists=me,P.shadowMap=pe,P.state=_e,P.info=bt}v!==un&&(D=new z_(v,t.width,t.height,o,s,r));const oe=new wv(P,O);this.xr=oe,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const b=it.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=it.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return Me},this.setPixelRatio=function(b){b!==void 0&&(Me=b,this.setSize(we,ke,!1))},this.getSize=function(b){return b.set(we,ke)},this.setSize=function(b,N,Y=!0){if(oe.isPresenting){Ke("WebGLRenderer: Can't change size while VR device is presenting.");return}we=b,ke=N,t.width=Math.floor(b*Me),t.height=Math.floor(N*Me),Y===!0&&(t.style.width=b+"px",t.style.height=N+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,b,N)},this.getDrawingBufferSize=function(b){return b.set(we*Me,ke*Me).floor()},this.setDrawingBufferSize=function(b,N,Y){we=b,ke=N,Me=Y,t.width=Math.floor(b*Y),t.height=Math.floor(N*Y),this.setViewport(0,0,b,N)},this.setEffects=function(b){if(v===un){_t("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let N=0;N<b.length;N++)if(b[N].isOutputPass===!0){Ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(ee)},this.getViewport=function(b){return b.copy(Ve)},this.setViewport=function(b,N,Y,G){b.isVector4?Ve.set(b.x,b.y,b.z,b.w):Ve.set(b,N,Y,G),_e.viewport(ee.copy(Ve).multiplyScalar(ut()).round())},this.getScissor=function(b){return b.copy(Qe)},this.setScissor=function(b,N,Y,G){b.isVector4?Qe.set(b.x,b.y,b.z,b.w):Qe.set(b,N,Y,G),_e.scissor(Ee.copy(Qe).multiplyScalar(ut()).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(b){_e.setScissorTest(tt=b)},this.setOpaqueSort=function(b){Ge=b},this.setTransparentSort=function(b){Rt=b},this.getClearColor=function(b){return b.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(b=!0,N=!0,Y=!0){let G=0;if(b){let V=!1;if(se!==null){const xe=se.texture.format;V=m.has(xe)}if(V){const xe=se.texture.type,Ce=_.has(xe),ge=L.getClearColor(),be=L.getClearAlpha(),Ie=ge.r,qe=ge.g,ot=ge.b;Ce?(y[0]=Ie,y[1]=qe,y[2]=ot,y[3]=be,O.clearBufferuiv(O.COLOR,0,y)):(T[0]=Ie,T[1]=qe,T[2]=ot,T[3]=be,O.clearBufferiv(O.COLOR,0,T))}else G|=O.COLOR_BUFFER_BIT}N&&(G|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(G|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&O.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),F=b},this.dispose=function(){t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",Ze,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),L.dispose(),me.dispose(),Z.dispose(),We.dispose(),ze.dispose(),R.dispose(),ae.dispose(),z.dispose(),fe.dispose(),Fe.dispose(),te.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",ks),oe.removeEventListener("sessionend",Rr),Tn.stop()};function He(b){b.preventDefault(),kc("WebGLRenderer: Context Lost."),I=!0}function Ze(){kc("WebGLRenderer: Context Restored."),I=!1;const b=bt.autoReset,N=pe.enabled,Y=pe.autoUpdate,G=pe.needsUpdate,V=pe.type;Je(),bt.autoReset=b,pe.enabled=N,pe.autoUpdate=Y,pe.needsUpdate=G,pe.type=V}function ye(b){_t("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function vt(b){const N=b.target;N.removeEventListener("dispose",vt),Ht(N)}function Ht(b){En(b),ze.remove(b)}function En(b){const N=ze.get(b).programs;N!==void 0&&(N.forEach(function(Y){te.releaseProgram(Y)}),b.isShaderMaterial&&te.releaseShaderCache(b))}this.renderBufferDirect=function(b,N,Y,G,V,xe){N===null&&(N=nt);const Ce=V.isMesh&&V.matrixWorld.determinantAffine()<0,ge=za(b,N,Y,G,V);_e.setMaterial(G,Ce);let be=Y.index,Ie=1;if(G.wireframe===!0){if(be=z.getWireframeAttribute(Y),be===void 0)return;Ie=2}const qe=Y.drawRange,ot=Y.attributes.position;let Le=qe.start*Ie,lt=(qe.start+qe.count)*Ie;xe!==null&&(Le=Math.max(Le,xe.start*Ie),lt=Math.min(lt,(xe.start+xe.count)*Ie)),be!==null?(Le=Math.max(Le,0),lt=Math.min(lt,be.count)):ot!=null&&(Le=Math.max(Le,0),lt=Math.min(lt,ot.count));const Ot=lt-Le;if(Ot<0||Ot===1/0)return;fe.setup(V,G,ge,Y,be);let Tt,St=K;if(be!==null&&(Tt=S.get(be),St=de,St.setIndex(Tt)),V.isMesh)G.wireframe===!0?(_e.setLineWidth(G.wireframeLinewidth*ut()),St.setMode(O.LINES)):St.setMode(O.TRIANGLES);else if(V.isLine){let Vt=G.linewidth;Vt===void 0&&(Vt=1),_e.setLineWidth(Vt*ut()),V.isLineSegments?St.setMode(O.LINES):V.isLineLoop?St.setMode(O.LINE_LOOP):St.setMode(O.LINE_STRIP)}else V.isPoints?St.setMode(O.POINTS):V.isSprite&&St.setMode(O.TRIANGLES);if(V.isBatchedMesh)if(it.get("WEBGL_multi_draw"))St.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const Vt=V._multiDrawStarts,Pe=V._multiDrawCounts,Qt=V._multiDrawCount,mt=be?S.get(be).bytesPerElement:1,jn=ze.get(G).currentProgram.getUniforms();for(let Ne=0;Ne<Qt;Ne++)jn.setValue(O,"_gl_DrawID",Ne),St.render(Vt[Ne]/mt,Pe[Ne])}else if(V.isInstancedMesh)St.renderInstances(Le,Ot,V.count);else if(Y.isInstancedBufferGeometry){const Vt=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Pe=Math.min(Y.instanceCount,Vt);St.renderInstances(Le,Ot,Pe)}else St.render(Le,Ot)};function Ar(b,N,Y,G){F!==null&&b.isNodeMaterial&&F.setObject(G,b),he===!0&&$.setState(b,Y,!1),b.transparent===!0&&b.side===zn&&b.forceSinglePass===!1?(b.side=fn,b.needsUpdate=!0,fi(b,N,G),b.side=qi,b.needsUpdate=!0,fi(b,N,G),b.side=zn):fi(b,N,G)}this.compile=function(b,N,Y=null){Y===null&&(Y=b),F!==null&&F.renderStart(b,N,Y),A=Z.get(Y),A.init(N),E.push(A),Y.traverseVisible(function(V){V.isLight&&V.layers.test(N.layers)&&(A.pushLight(V),V.castShadow&&A.pushShadow(V))}),b!==Y&&b.traverseVisible(function(V){V.isLight&&V.layers.test(N.layers)&&(A.pushLight(V),V.castShadow&&A.pushShadow(V))}),A.setupLights(),F!==null&&F.updateLights(A.state.lightsArray),Ae=this.localClippingEnabled,he=$.init(this.clippingPlanes,Ae),he===!0&&$.setGlobalState(this.clippingPlanes,N),F!==null&&pe.render(A.state.shadowsArray,Y,N);const G=new Set;return b.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const xe=V.material;if(xe)if(Array.isArray(xe))for(let Ce=0;Ce<xe.length;Ce++){const ge=xe[Ce];Ar(ge,Y,N,V),G.add(ge)}else Ar(xe,Y,N,V),G.add(xe)}),A=E.pop(),F!==null&&F.renderEnd(),G},this.compileAsync=function(b,N,Y=null){const G=this.compile(b,N,Y);return new Promise(V=>{function xe(){if(G.forEach(function(Ce){const be=ze.get(Ce).currentProgram;(be===void 0||be.isReady())&&G.delete(Ce)}),G.size===0){V(b);return}setTimeout(xe,10)}it.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let Di=null;function Ga(b){Di&&Di(b)}function ks(){Tn.stop()}function Rr(){Tn.start()}const Tn=new sd;Tn.setAnimationLoop(Ga),typeof self<"u"&&Tn.setContext(self),this.setAnimationLoop=function(b){Di=b,oe.setAnimationLoop(b),b===null?Tn.stop():Tn.start()},oe.addEventListener("sessionstart",ks),oe.addEventListener("sessionend",Rr),this.render=function(b,N){if(N!==void 0&&N.isCamera!==!0){_t("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;F!==null&&F.renderStart(b,N);const Y=oe.enabled===!0&&oe.isPresenting===!0,G=D!==null&&(se===null||Y)&&D.begin(P,se);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(N),N=oe.getCamera()),b.isScene===!0&&b.onBeforeRender(P,b,N,se),A=Z.get(b,E.length),A.init(N),A.state.textureUnits=We.getTextureUnits(),E.push(A),Se.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?ce.setFromArrayCamera(N):ie.setFromProjectionMatrix(Se,Nn,N.reversedDepth),Ae=this.localClippingEnabled,he=$.init(this.clippingPlanes,Ae),w=me.get(b,x.length),w.init(),x.push(w),this.info.render.frame++,oe.enabled===!0&&oe.isPresenting===!0){const Ce=P.xr.getDepthSensingMesh();Ce!==null&&Zi(Ce,N,-1/0,P.sortObjects)}Zi(b,N,0,P.sortObjects),w.finish(),F!==null&&F.updateLights(A.state.lightsArray),P.sortObjects===!0&&w.sort(Ge,Rt),et=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,et&&L.addToRenderList(w,b),this.info.autoReset===!0&&this.info.reset(),he===!0&&$.beginShadows();const V=A.state.shadowsArray;if(pe.render(V,b,N),he===!0&&$.endShadows(),(G&&D.hasRenderPass())===!1){const Ce=w.opaque,ge=w.transmissive;if(A.setupLights(),N.isArrayCamera){const be=N.cameras;if(ge.length>0)for(let Ie=0,qe=be.length;Ie<qe;Ie++){const ot=be[Ie];Cr(Ce,ge,b,ot)}et&&L.render(b);for(let Ie=0,qe=be.length;Ie<qe;Ie++){const ot=be[Ie];Hs(w,b,ot,ot.viewport)}}else ge.length>0&&Cr(Ce,ge,b,N),et&&L.render(b),Hs(w,b,N)}se!==null&&B===0&&(We.updateMultisampleRenderTarget(se),We.updateRenderTargetMipmap(se)),G&&D.end(P),b.isScene===!0&&b.onAfterRender(P,b,N),fe.resetDefaultState(),q=-1,J=null,E.pop(),E.length>0?(A=E[E.length-1],We.setTextureUnits(A.state.textureUnits),he===!0&&$.setGlobalState(P.clippingPlanes,A.state.camera)):A=null,x.pop(),x.length>0?w=x[x.length-1]:w=null,F!==null&&F.renderEnd()};function Zi(b,N,Y,G){if(b.visible===!1)return;if(b.layers.test(N.layers)){if(b.isGroup)Y=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(N);else if(b.isLight)A.pushLight(b),b.castShadow&&A.pushShadow(b);else if(b.isSprite){const Ce=N.isArrayCamera?ce:ie;if(!b.frustumCulled||b.intersectsFrustum(Ce)){G&&Oe.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Se);const ge=ae.update(b),be=b.material;be.visible&&w.push(b,ge,be,Y,Oe.z,null,N)}}else if(b.isMesh||b.isLine||b.isPoints){const Ce=N.isArrayCamera?ce:ie;if(!b.frustumCulled||b.intersectsFrustum(Ce)){const ge=ae.update(b),be=b.material;if(G&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Oe.copy(b.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),Oe.copy(ge.boundingSphere.center)),Oe.applyMatrix4(b.matrixWorld).applyMatrix4(Se)),Array.isArray(be)){const Ie=ge.groups;for(let qe=0,ot=Ie.length;qe<ot;qe++){const Le=Ie[qe],lt=be[Le.materialIndex];lt&&lt.visible&&w.push(b,ge,lt,Y,Oe.z,Le,N)}}else be.visible&&w.push(b,ge,be,Y,Oe.z,null,N)}}}const xe=b.children;for(let Ce=0,ge=xe.length;Ce<ge;Ce++)Zi(xe[Ce],N,Y,G)}function Hs(b,N,Y,G){const{opaque:V,transmissive:xe,transparent:Ce}=b;A.setupLightsView(Y),he===!0&&$.setGlobalState(P.clippingPlanes,Y),G&&_e.viewport(ee.copy(G)),V.length>0&&di(V,N,Y),xe.length>0&&di(xe,N,Y),Ce.length>0&&di(Ce,N,Y),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function Cr(b,N,Y,G){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[G.id]===void 0){const Le=it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[G.id]=new Xn(1,1,{generateMipmaps:!0,type:Le?qn:un,minFilter:bi,samples:Math.max(4,Et.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ft.workingColorSpace})}const xe=A.state.transmissionRenderTarget[G.id],Ce=G.viewport||ee;xe.setSize(Ce.z*P.transmissionResolutionScale,Ce.w*P.transmissionResolutionScale);const ge=P.getRenderTarget(),be=P.getActiveCubeFace(),Ie=P.getActiveMipmapLevel();P.setRenderTarget(xe),P.getClearColor(j),ve=P.getClearAlpha(),ve<1&&P.setClearColor(16777215,.5),P.clear(),et&&L.render(Y);const qe=P.toneMapping;P.toneMapping=li;const ot=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),A.setupLightsView(G),he===!0&&$.setGlobalState(P.clippingPlanes,G),di(b,Y,G),We.updateMultisampleRenderTarget(xe),We.updateRenderTargetMipmap(xe),it.has("WEBGL_multisampled_render_to_texture")===!1){let Le=!1;for(let lt=0,Ot=N.length;lt<Ot;lt++){const Tt=N[lt],{object:St,geometry:Vt,material:Pe,group:Qt}=Tt;if(Pe.side===zn&&St.layers.test(G.layers)){const mt=Pe.side;Pe.side=fn,Pe.needsUpdate=!0,Gs(St,Y,G,Vt,Pe,Qt),Pe.side=mt,Pe.needsUpdate=!0,Le=!0}}Le===!0&&(We.updateMultisampleRenderTarget(xe),We.updateRenderTargetMipmap(xe))}P.setRenderTarget(ge,be,Ie),P.setClearColor(j,ve),ot!==void 0&&(G.viewport=ot),P.toneMapping=qe}function di(b,N,Y){const G=N.isScene===!0?N.overrideMaterial:null;for(let V=0,xe=b.length;V<xe;V++){const Ce=b[V],{object:ge,geometry:be,group:Ie}=Ce;let qe=Ce.material;qe.allowOverride===!0&&G!==null&&(qe=G),ge.layers.test(Y.layers)&&Gs(ge,N,Y,be,qe,Ie)}}function Gs(b,N,Y,G,V,xe){F!==null&&V.isNodeMaterial&&F.setObject(b,V),b.onBeforeRender(P,N,Y,G,V,xe),b.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),V.onBeforeRender(P,N,Y,G,b,xe),V.transparent===!0&&V.side===zn&&V.forceSinglePass===!1?(V.side=fn,V.needsUpdate=!0,P.renderBufferDirect(Y,N,G,V,b,xe),V.side=qi,V.needsUpdate=!0,P.renderBufferDirect(Y,N,G,V,b,xe),V.side=zn):P.renderBufferDirect(Y,N,G,V,b,xe),b.onAfterRender(P,N,Y,G,V,xe)}function zs(b){let N=0;for(const Y of b)Y.texture!==null&&N++;return N}function fi(b,N,Y){N.isScene!==!0&&(N=nt);const G=ze.get(b),V=A.state.lights,xe=A.state.shadowsArray,Ce=V.state.version,ge=te.getParameters(b,V.state,xe,N,Y,A.state.lightProbeGridArray),be=te.getProgramCacheKey(ge);let Ie=G.programs;G.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?N.environment:null,G.fog=N.fog;const qe=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;G.envMap=R.get(b.envMap||G.environment,qe),G.envMapRotation=G.environment!==null&&b.envMap===null?N.environmentRotation:b.envMapRotation,Ie===void 0&&(b.addEventListener("dispose",vt),Ie=new Map,G.programs=Ie,G.programVariants=new Map);let ot=Ie.get(be);if(ot!==void 0){if(G.currentProgram===ot&&G.lightsStateVersion===Ce)return Fn(b,ge),ot}else ge.uniforms=te.getUniforms(b),F!==null&&b.isNodeMaterial&&F.build(b,Y,ge),b.onBeforeCompile(ge,P),ot=te.acquireProgram(ge,be),Ie.set(be,ot),G.uniforms=ge.uniforms;const Le=G.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Le.clippingPlanes=$.uniform),Fn(b,ge),G.needsLights=Ii(b),G.lightsStateVersion=Ce,G.needsLights&&(Le.ambientLightColor.value=V.state.ambient,Le.lightProbe.value=V.state.probe,Le.sunLights.value=V.state.sun,Le.sunLightShadows.value=V.state.sunShadow,Le.directionalLights.value=V.state.directional,Le.directionalLightShadows.value=V.state.directionalShadow,Le.spotLights.value=V.state.spot,Le.spotLightShadows.value=V.state.spotShadow,Le.rectAreaLights.value=V.state.rectArea,Le.ltc_1.value=V.state.rectAreaLTC1,Le.ltc_2.value=V.state.rectAreaLTC2,Le.pointLights.value=V.state.point,Le.pointLightShadows.value=V.state.pointShadow,Le.hemisphereLights.value=V.state.hemi,Le.sunShadowMatrix.value=V.state.sunShadowMatrix,Le.sunShadowCascade.value=V.state.sunShadowCascade,Le.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Le.spotLightMatrix.value=V.state.spotLightMatrix,Le.spotLightMap.value=V.state.spotLightMap,Le.pointShadowMatrix.value=V.state.pointShadowMatrix),G.numLightProbeGrids=zs(A.state.lightProbeGridArray),G.currentProgram=ot,G.uniformsList=null,ot}function Pr(b,N,Y,G,V){const xe=ze.get(b),Ce=xe.currentProgram.id+","+G+","+V;let ge=xe.programVariants.get(Ce);return ge===void 0?(ge=fi(b,N,Y),xe.programVariants.set(Ce,ge)):(xe.currentProgram=ge,xe.uniformsList=null,xe.outputColorSpace=G,xe.toneMapping=V),ge}function Vs(b){if(b.uniformsList===null){const N=b.currentProgram.getUniforms();b.uniformsList=xa.seqWithValue(N.seq,b.uniforms)}return b.uniformsList}function Fn(b,N){const Y=ze.get(b);Y.outputColorSpace=N.outputColorSpace,Y.batching=N.batching,Y.batchingColor=N.batchingColor,Y.instancing=N.instancing,Y.instancingColor=N.instancingColor,Y.instancingMorph=N.instancingMorph,Y.skinning=N.skinning,Y.morphTargets=N.morphTargets,Y.morphNormals=N.morphNormals,Y.morphColors=N.morphColors,Y.morphTargetsCount=N.morphTargetsCount,Y.numClippingPlanes=N.numClippingPlanes,Y.numIntersection=N.numClipIntersection,Y.vertexAlphas=N.vertexAlphas,Y.vertexTangents=N.vertexTangents,Y.toneMapping=N.toneMapping}function za(b,N,Y,G,V){N.isScene!==!0&&(N=nt),We.resetTextureUnits();const xe=N.fog,Ce=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?N.environment:null,ge=se===null?P.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:ft.workingColorSpace,be=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Ie=R.get(G.envMap||Ce,be),qe=G.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,ot=!!Y.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Le=!!Y.morphAttributes.position,lt=!!Y.morphAttributes.normal,Ot=!!Y.morphAttributes.color;let Tt=li;G.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(Tt=P.toneMapping);const St=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Vt=St!==void 0?St.length:0,Pe=ze.get(G),Qt=A.state.lights;if(he===!0&&(Ae===!0||b!==J)){const dt=b===J&&G.id===q;$.setState(G,b,dt)}let mt=!1,jn=!1;G.version===Pe.__version?Pe.needsLights&&Pe.lightsStateVersion!==Qt.state.version||V.isBatchedMesh&&Pe.batching===!1||!V.isBatchedMesh&&Pe.batching===!0||V.isBatchedMesh&&Pe.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Pe.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Pe.instancing===!1||!V.isInstancedMesh&&Pe.instancing===!0||V.isSkinnedMesh&&Pe.skinning===!1||!V.isSkinnedMesh&&Pe.skinning===!0||V.isInstancedMesh&&Pe.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Pe.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Pe.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Pe.instancingMorph===!1&&V.morphTexture!==null||Pe.envMap!==Ie||G.fog===!0&&Pe.fog!==xe||Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==$.numPlanes||Pe.numIntersection!==$.numIntersection)||Pe.vertexAlphas!==qe||Pe.vertexTangents!==ot||Pe.morphTargets!==Le||Pe.morphNormals!==lt||Pe.morphColors!==Ot||Pe.morphTargetsCount!==Vt||Pe.numLightProbeGrids!==zs(A.state.lightProbeGridArray)?mt=!0:(Pe.outputColorSpace!==ge||Pe.toneMapping!==Tt)&&(jn=!0):(mt=!0,Pe.__version=G.version);let Ne=Pe.currentProgram;(mt===!0||jn===!0)&&(Ne=jn===!0?Pr(G,N,V,ge,Tt):fi(G,N,V),F&&G.isNodeMaterial&&F.onUpdateProgram(G,Ne,Pe));let Mt=!1,gt=!1,Ct=!1;const Xe=Ne.getUniforms(),ct=Pe.uniforms;if(_e.useProgram(Ne.program)&&(Mt=!0,gt=!0,Ct=!0),G.id!==q&&(q=G.id,gt=!0),Mt||J!==b){_e.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),Xe.setValue(O,"projectionMatrix",b.projectionMatrix),Xe.setValue(O,"viewMatrix",b.matrixWorldInverse);const Ut=Xe.map.cameraPosition;Ut!==void 0&&Ut.setValue(O,Ye.setFromMatrixPosition(b.matrixWorld)),Et.logarithmicDepthBuffer&&Xe.setValue(O,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&Xe.setValue(O,"isOrthographic",b.isOrthographicCamera===!0),J!==b&&(J=b,gt=!0,Ct=!0)}if(Pe.needsLights&&(Qt.state.sunShadowMap.length>0&&Xe.setValue(O,"sunShadowMap",Qt.state.sunShadowMap,We),Qt.state.directionalShadowMap.length>0&&Xe.setValue(O,"directionalShadowMap",Qt.state.directionalShadowMap,We),Qt.state.spotShadowMap.length>0&&Xe.setValue(O,"spotShadowMap",Qt.state.spotShadowMap,We),Qt.state.pointShadowMap.length>0&&Xe.setValue(O,"pointShadowMap",Qt.state.pointShadowMap,We)),V.isSkinnedMesh){Xe.setOptional(O,V,"bindMatrix"),Xe.setOptional(O,V,"bindMatrixInverse");const dt=V.skeleton;dt&&(dt.boneTexture===null&&dt.computeBoneTexture(),Xe.setValue(O,"boneTexture",dt.boneTexture,We))}V.isBatchedMesh&&(Xe.setOptional(O,V,"batchingTexture"),Xe.setValue(O,"batchingTexture",V._matricesTexture,We),Xe.setOptional(O,V,"batchingIdTexture"),Xe.setValue(O,"batchingIdTexture",V._indirectTexture,We),Xe.setOptional(O,V,"batchingColorTexture"),V._colorsTexture!==null&&Xe.setValue(O,"batchingColorTexture",V._colorsTexture,We));const Nt=Y.morphAttributes;if((Nt.position!==void 0||Nt.normal!==void 0||Nt.color!==void 0)&&Q.update(V,Y,Ne),(gt||Pe.receiveShadow!==V.receiveShadow)&&(Pe.receiveShadow=V.receiveShadow,Xe.setValue(O,"receiveShadow",V.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&N.environment!==null&&(ct.envMapIntensity.value=N.environmentIntensity),ct.dfgLUT!==void 0&&(ct.dfgLUT.value=Lv()),gt){if(Xe.setValue(O,"toneMappingExposure",P.toneMappingExposure),Pe.needsLights&&$i(ct,Ct),xe&&G.fog===!0&&ue.refreshFogUniforms(ct,xe),ue.refreshMaterialUniforms(ct,G,Me,ke,A.state.transmissionRenderTarget[b.id]),Pe.needsLights&&Pe.numLightProbeGrids>0){const dt=M;let Ut=0;for(const Zt of A.state.lightProbeGridArray)Zt.texture!==null&&(dt.textures[Ut]=Zt.texture,dt.min[Ut]=Zt.boundingBox.min,dt.max[Ut]=Zt.boundingBox.max,dt.resolution[Ut]=Zt.resolution,Ut++);for(const Zt in dt)dt[Zt].length=Ut;ct.probesSH.value=dt.textures,ct.probesMin.value=dt.min,ct.probesMax.value=dt.max,ct.probesResolution.value=dt.resolution}xa.upload(O,Vs(Pe),ct,We)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(xa.upload(O,Vs(Pe),ct,We),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&Xe.setValue(O,"center",V.center),Xe.setValue(O,"modelViewMatrix",V.modelViewMatrix),Xe.setValue(O,"normalMatrix",V.normalMatrix),Xe.setValue(O,"modelMatrix",V.matrixWorld),G.uniformsGroups!==void 0){const dt=G.uniformsGroups;for(let Ut=0,Zt=dt.length;Ut<Zt;Ut++){const Lr=dt[Ut];Fe.update(Lr,Ne),Fe.bind(Lr,Ne)}}return Ne}function $i(b,N){b.ambientLightColor.needsUpdate=N,b.lightProbe.needsUpdate=N,b.sunLights.needsUpdate=N,b.sunLightShadows.needsUpdate=N,b.directionalLights.needsUpdate=N,b.directionalLightShadows.needsUpdate=N,b.pointLights.needsUpdate=N,b.pointLightShadows.needsUpdate=N,b.spotLights.needsUpdate=N,b.spotLightShadows.needsUpdate=N,b.rectAreaLights.needsUpdate=N,b.hemisphereLights.needsUpdate=N}function Ii(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return se},this.setRenderTargetTextures=function(b,N,Y){const G=ze.get(b);G.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),ze.get(b.texture).__webglTexture=N,ze.get(b.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:Y,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,N){const Y=ze.get(b);Y.__webglFramebuffer=N,Y.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(b,N=0,Y=0){se=b,X=N,B=Y;let G=null,V=!1,xe=!1;if(b){const ge=ze.get(b);if(ge.__useDefaultFramebuffer!==void 0){_e.bindFramebuffer(O.FRAMEBUFFER,ge.__webglFramebuffer),ee.copy(b.viewport),Ee.copy(b.scissor),Ue=b.scissorTest,_e.viewport(ee),_e.scissor(Ee),_e.setScissorTest(Ue),q=-1;return}else if(ge.__webglFramebuffer===void 0)We.setupRenderTarget(b);else if(ge.__hasExternalTextures)We.rebindTextures(b,ze.get(b.texture).__webglTexture,ze.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const qe=b.depthTexture;if(ge.__boundDepthTexture!==qe){if(qe!==null&&ze.has(qe)&&(b.width!==qe.image.width||b.height!==qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");We.setupDepthRenderbuffer(b)}}const be=b.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(xe=!0);const Ie=ze.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ie[N])?G=Ie[N][Y]:G=Ie[N],V=!0):b.samples>0&&We.useMultisampledRTT(b)===!1?G=ze.get(b).__webglMultisampledFramebuffer:Array.isArray(Ie)?G=Ie[Y]:G=Ie,ee.copy(b.viewport),Ee.copy(b.scissor),Ue=b.scissorTest}else ee.copy(Ve).multiplyScalar(Me).floor(),Ee.copy(Qe).multiplyScalar(Me).floor(),Ue=tt;if(Y!==0&&(G=W),_e.bindFramebuffer(O.FRAMEBUFFER,G)&&_e.drawBuffers(b,G),_e.viewport(ee),_e.scissor(Ee),_e.setScissorTest(Ue),V){const ge=ze.get(b.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+N,ge.__webglTexture,Y)}else if(xe){const ge=N;for(let be=0;be<b.textures.length;be++){const Ie=ze.get(b.textures[be]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+be,Ie.__webglTexture,Y,ge)}}else if(b!==null&&Y!==0){const ge=ze.get(b.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ge.__webglTexture,Y)}q=-1};function Ws(b){const N=ze.get(b);return(N.__readFormat!==b.format||N.__readType!==b.type)&&(N.__readFormat=b.format,N.__readType=b.type,N.__formatReadable=Et.textureFormatReadable(b.format),N.__typeReadable=Et.textureTypeReadable(b.type)),N}this.readRenderTargetPixels=function(b,N,Y,G,V,xe,Ce,ge=0){if(!(b&&b.isWebGLRenderTarget)){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=ze.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ce!==void 0&&(be=be[Ce],Array.isArray(be)&&(be=be[0])),be){_e.bindFramebuffer(O.FRAMEBUFFER,be);try{const Ie=b.textures[ge],qe=Ie.format,ot=Ie.type;b.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ge);const Le=Ws(Ie);if(Le.__formatReadable===!1){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Le.__typeReadable===!1){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=b.width-G&&Y>=0&&Y<=b.height-V&&O.readPixels(N,Y,G,V,le.convert(qe),le.convert(ot),xe)}finally{const Ie=se!==null?ze.get(se).__webglFramebuffer:null;_e.bindFramebuffer(O.FRAMEBUFFER,Ie)}}},this.readRenderTargetPixelsAsync=async function(b,N,Y,G,V,xe,Ce,ge=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=ze.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ce!==void 0&&(be=be[Ce],Array.isArray(be)&&(be=be[0])),be)if(N>=0&&N<=b.width-G&&Y>=0&&Y<=b.height-V){_e.bindFramebuffer(O.FRAMEBUFFER,be);const Ie=b.textures[ge],qe=Ie.format,ot=Ie.type;b.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ge);const Le=Ws(Ie);if(Le.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Le.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const lt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,lt),O.bufferData(O.PIXEL_PACK_BUFFER,xe.byteLength,O.STREAM_READ),O.readPixels(N,Y,G,V,le.convert(qe),le.convert(ot),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);const Ot=se!==null?ze.get(se).__webglFramebuffer:null;_e.bindFramebuffer(O.FRAMEBUFFER,Ot);const Tt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await _p(O,Tt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,lt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,xe),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(lt),O.deleteSync(Tt),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,N=null,Y=0){const G=Math.pow(2,-Y),V=Math.floor(b.image.width*G),xe=Math.floor(b.image.height*G),Ce=N!==null?N.x:0,ge=N!==null?N.y:0;We.setTexture2D(b,0),O.copyTexSubImage2D(O.TEXTURE_2D,Y,0,0,Ce,ge,V,xe),_e.unbindTexture()},this.copyTextureToTexture=function(b,N,Y=null,G=null,V=0,xe=0){let Ce,ge,be,Ie,qe,ot,Le,lt,Ot;const Tt=b.isCompressedTexture?b.mipmaps[xe]:b.image;if(Y!==null)Ce=Y.max.x-Y.min.x,ge=Y.max.y-Y.min.y,be=Y.isBox3?Y.max.z-Y.min.z:1,Ie=Y.min.x,qe=Y.min.y,ot=Y.isBox3?Y.min.z:0;else{const Xe=Math.pow(2,-V);Ce=Math.floor(Tt.width*Xe),ge=Math.floor(Tt.height*Xe),b.isDataArrayTexture?be=Tt.depth:b.isData3DTexture?be=Math.floor(Tt.depth*Xe):be=1,Ie=0,qe=0,ot=0}G!==null?(Le=G.x,lt=G.y,Ot=G.z):(Le=0,lt=0,Ot=0);const St=le.convert(N.format),Vt=le.convert(N.type);let Pe;N.isData3DTexture?(We.setTexture3D(N,0),Pe=O.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(We.setTexture2DArray(N,0),Pe=O.TEXTURE_2D_ARRAY):(We.setTexture2D(N,0),Pe=O.TEXTURE_2D),_e.activeTexture(O.TEXTURE0),_e.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,N.flipY),_e.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),_e.pixelStorei(O.UNPACK_ALIGNMENT,N.unpackAlignment);const Qt=_e.getParameter(O.UNPACK_ROW_LENGTH),mt=_e.getParameter(O.UNPACK_IMAGE_HEIGHT),jn=_e.getParameter(O.UNPACK_SKIP_PIXELS),Ne=_e.getParameter(O.UNPACK_SKIP_ROWS),Mt=_e.getParameter(O.UNPACK_SKIP_IMAGES);_e.pixelStorei(O.UNPACK_ROW_LENGTH,Tt.width),_e.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Tt.height),_e.pixelStorei(O.UNPACK_SKIP_PIXELS,Ie),_e.pixelStorei(O.UNPACK_SKIP_ROWS,qe),_e.pixelStorei(O.UNPACK_SKIP_IMAGES,ot);const gt=b.isDataArrayTexture||b.isData3DTexture,Ct=N.isDataArrayTexture||N.isData3DTexture;if(b.isDepthTexture){const Xe=ze.get(b),ct=ze.get(N),Nt=ze.get(Xe.__renderTarget),dt=ze.get(ct.__renderTarget);_e.bindFramebuffer(O.READ_FRAMEBUFFER,Nt.__webglFramebuffer),_e.bindFramebuffer(O.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let Ut=0;Ut<be;Ut++)gt&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ze.get(b).__webglTexture,V,ot+Ut),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ze.get(N).__webglTexture,xe,Ot+Ut)),O.blitFramebuffer(Ie,qe,Ie+Ce,qe+ge,Le,lt,Le+Ce,lt+ge,O.DEPTH_BUFFER_BIT,O.NEAREST);_e.bindFramebuffer(O.READ_FRAMEBUFFER,null),_e.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(V!==0||b.isRenderTargetTexture||ze.has(b)){const Xe=ze.get(b),ct=ze.get(N);_e.bindFramebuffer(O.READ_FRAMEBUFFER,C),_e.bindFramebuffer(O.DRAW_FRAMEBUFFER,k);for(let Nt=0;Nt<be;Nt++)gt?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Xe.__webglTexture,V,ot+Nt):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Xe.__webglTexture,V),Ct?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ct.__webglTexture,xe,Ot+Nt):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ct.__webglTexture,xe),V!==0?O.blitFramebuffer(Ie,qe,Ie+Ce,qe+ge,Le,lt,Le+Ce,lt+ge,O.COLOR_BUFFER_BIT,O.NEAREST):Ct?O.copyTexSubImage3D(Pe,xe,Le,lt,Ot+Nt,Ie,qe,Ce,ge):O.copyTexSubImage2D(Pe,xe,Le,lt,Ie,qe,Ce,ge);_e.bindFramebuffer(O.READ_FRAMEBUFFER,null),_e.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Ct?b.isDataTexture||b.isData3DTexture?O.texSubImage3D(Pe,xe,Le,lt,Ot,Ce,ge,be,St,Vt,Tt.data):N.isCompressedArrayTexture?O.compressedTexSubImage3D(Pe,xe,Le,lt,Ot,Ce,ge,be,St,Tt.data):O.texSubImage3D(Pe,xe,Le,lt,Ot,Ce,ge,be,St,Vt,Tt):b.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,xe,Le,lt,Ce,ge,St,Vt,Tt.data):b.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,xe,Le,lt,Tt.width,Tt.height,St,Tt.data):O.texSubImage2D(O.TEXTURE_2D,xe,Le,lt,Ce,ge,St,Vt,Tt);_e.pixelStorei(O.UNPACK_ROW_LENGTH,Qt),_e.pixelStorei(O.UNPACK_IMAGE_HEIGHT,mt),_e.pixelStorei(O.UNPACK_SKIP_PIXELS,jn),_e.pixelStorei(O.UNPACK_SKIP_ROWS,Ne),_e.pixelStorei(O.UNPACK_SKIP_IMAGES,Mt),xe===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&O.generateMipmap(Pe),_e.unbindTexture()},this.initRenderTarget=function(b){ze.get(b).__webglFramebuffer===void 0&&We.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?We.setTextureCube(b,0):b.isData3DTexture?We.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?We.setTexture2DArray(b,0):We.setTexture2D(b,0),_e.unbindTexture()},this.resetState=function(){X=0,B=0,se=null,_e.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=ft._getUnpackColorSpace()}}const Bh={type:"change"},fc={type:"start"},md={type:"end"},ra=new ac,kh=new ni,Iv=Math.cos(70*bp.DEG2RAD),Xt=new U,ln=2*Math.PI,yt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ao=1e-6;class Nv extends Bm{constructor(e,t=null){super(e,t),this.state=yt.NONE,this.target=new U,this.cursor=new U,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ys.ROTATE,MIDDLE:ys.DOLLY,RIGHT:ys.PAN},this.touches={ONE:xs.ROTATE,TWO:xs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new U,this._lastQuaternion=new gn,this._lastTargetPosition=new U,this._quat=new gn().setFromUnitVectors(e.up,new U(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new mh,this._sphericalDelta=new mh,this._scale=1,this._panOffset=new U,this._rotateStart=new re,this._rotateEnd=new re,this._rotateDelta=new re,this._panStart=new re,this._panEnd=new re,this._panDelta=new re,this._dollyStart=new re,this._dollyEnd=new re,this._dollyDelta=new re,this._dollyDirection=new U,this._mouse=new re,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Ov.bind(this),this._onPointerDown=Uv.bind(this),this._onPointerUp=Fv.bind(this),this._onContextMenu=Wv.bind(this),this._onMouseWheel=Hv.bind(this),this._onKeyDown=Gv.bind(this),this._onTouchStart=zv.bind(this),this._onTouchMove=Vv.bind(this),this._onMouseDown=Bv.bind(this),this._onMouseMove=kv.bind(this),this._interceptControlDown=Xv.bind(this),this._interceptControlUp=Yv.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=yt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Bh),this.update(),this.state=yt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){const t=this.object.position;Xt.copy(t).sub(this.target),Xt.applyQuaternion(this._quat),this._spherical.setFromVector3(Xt),this.autoRotate&&this.state===yt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=ln:n>Math.PI&&(n-=ln),s<-Math.PI?s+=ln:s>Math.PI&&(s-=ln),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Xt.setFromSpherical(this._spherical),Xt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Xt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=Xt.length();a=this._clampDistance(o*this._scale);const l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const o=new U(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new U(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Xt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(ra.origin.copy(this.object.position),ra.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ra.direction))<Iv?this.object.lookAt(this.target):(kh.setFromNormalAndCoplanarPoint(this.object.up,this.target),ra.intersectPlane(kh,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Ao||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ao||this._lastTargetPosition.distanceToSquared(this.target)>Ao?(this.dispatchEvent(Bh),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?ln/60*this.autoRotateSpeed*e:ln/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Xt.setFromMatrixColumn(t,0),Xt.multiplyScalar(-e),this._panOffset.add(Xt)}_panUp(e,t){this.screenSpacePanning===!0?Xt.setFromMatrixColumn(t,1):(Xt.setFromMatrixColumn(t,0),Xt.crossVectors(this.object.up,Xt)),Xt.multiplyScalar(e),this._panOffset.add(Xt)}_pan(e,t){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Xt.copy(s).sub(this.target);let r=Xt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(ln*this._rotateDelta.x/t.clientHeight),this._rotateUp(ln*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(ln*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-ln*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(ln*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-ln*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(ln*this._rotateDelta.x/t.clientHeight),this._rotateUp(ln*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new re,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function Uv(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Ov(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Fv(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(md),this.state=yt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Bv(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ys.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=yt.DOLLY;break;case ys.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=yt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=yt.ROTATE}break;case ys.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=yt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=yt.PAN}break;default:this.state=yt.NONE}this.state!==yt.NONE&&this.dispatchEvent(fc)}function kv(i){switch(this.state){case yt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case yt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case yt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Hv(i){this.enabled===!1||this.enableZoom===!1||this.state!==yt.NONE||(i.preventDefault(),this.dispatchEvent(fc),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(md))}function Gv(i){this.enabled!==!1&&this._handleKeyDown(i)}function zv(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case xs.ROTATE:if(this.enableRotate===!1){this.state=yt.NONE;break}this._handleTouchStartRotate(i),this.state=yt.TOUCH_ROTATE;break;case xs.PAN:if(this.enablePan===!1){this.state=yt.NONE;break}this._handleTouchStartPan(i),this.state=yt.TOUCH_PAN;break;default:this.state=yt.NONE}break;case 2:switch(this.touches.TWO){case xs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=yt.TOUCH_DOLLY_PAN;break;case xs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=yt.TOUCH_DOLLY_ROTATE;break;default:this.state=yt.NONE}break;default:this.state=yt.NONE}this.state!==yt.NONE&&this.dispatchEvent(fc)}function Vv(i){switch(this._trackPointer(i),this.state){case yt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case yt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case yt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case yt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=yt.NONE}}function Wv(i){this.enabled!==!1&&i.preventDefault()}function Xv(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Yv(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const Hh=160,Gh=144,qv=`
  varying vec2 vUv;
  varying vec3 vNormalWorld;
  varying vec3 vViewDirWorld;
  varying vec3 vViewDirLocal;

  void main() {
    vUv = uv;
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vNormalWorld = normalize(mat3(modelMatrix) * normal);
    vec3 viewWorld = normalize(cameraPosition - worldPos.xyz);
    vViewDirWorld = viewWorld;
    // Transform view direction into LCD plane local space (+X right, +Y up, +Z out of screen)
    vec3 tangentWorld = normalize(mat3(modelMatrix) * vec3(1.0, 0.0, 0.0));
    vec3 bitangentWorld = normalize(mat3(modelMatrix) * vec3(0.0, 1.0, 0.0));
    vViewDirLocal = normalize(vec3(
      dot(viewWorld, tangentWorld),
      dot(viewWorld, bitangentWorld),
      dot(viewWorld, vNormalWorld)
    ));
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`,Kv=`
  precision highp float;

  uniform sampler2D uFrame;
  uniform float uContrast;
  uniform float uPower;
  uniform float uGridStrength;
  uniform float uDitherStrength;
  uniform float uPaletteMode; // 0.0 = Classic DMG Olive, 1.0 = Game Boy Pocket
  uniform float uTime;

  varying vec2 vUv;
  varying vec3 vNormalWorld;
  varying vec3 vViewDirWorld;
  varying vec3 vViewDirLocal;

  // Classic 4x4 ordered Bayer dithering matrix normalized to [0, 1)
  float bayer4x4(vec2 pos) {
    vec2 p = mod(floor(pos), 4.0);
    int x = int(p.x);
    int y = int(p.y);
    int idx = y * 4 + x;
    if (idx == 0)  return 0.0 / 16.0;
    if (idx == 1)  return 8.0 / 16.0;
    if (idx == 2)  return 2.0 / 16.0;
    if (idx == 3)  return 10.0 / 16.0;
    if (idx == 4)  return 12.0 / 16.0;
    if (idx == 5)  return 4.0 / 16.0;
    if (idx == 6)  return 14.0 / 16.0;
    if (idx == 7)  return 6.0 / 16.0;
    if (idx == 8)  return 3.0 / 16.0;
    if (idx == 9)  return 11.0 / 16.0;
    if (idx == 10) return 1.0 / 16.0;
    if (idx == 11) return 9.0 / 16.0;
    if (idx == 12) return 15.0 / 16.0;
    if (idx == 13) return 7.0 / 16.0;
    if (idx == 14) return 13.0 / 16.0;
    return 5.0 / 16.0;
  }

  // Authentic DMG-01 reflective olive-green liquid crystal palette
  vec3 dmgPalette(float shade) {
    // 0 = lightest (reflective backing), 3 = darkest (fully energized crystal)
    vec3 dmg0 = vec3(0.675, 0.745, 0.255); // Warm sunlit DMG reflective olive
    vec3 dmg1 = vec3(0.515, 0.605, 0.215); // Mid-light olive
    vec3 dmg2 = vec3(0.245, 0.365, 0.165); // Mid-dark pine
    vec3 dmg3 = vec3(0.082, 0.165, 0.090); // Deep DMG dark green-black

    // Game Boy Pocket monochrome warm-grey reflective LCD
    vec3 pkt0 = vec3(0.755, 0.770, 0.715);
    vec3 pkt1 = vec3(0.575, 0.592, 0.545);
    vec3 pkt2 = vec3(0.320, 0.335, 0.305);
    vec3 pkt3 = vec3(0.115, 0.125, 0.112);

    vec3 c0 = mix(dmg0, pkt0, uPaletteMode);
    vec3 c1 = mix(dmg1, pkt1, uPaletteMode);
    vec3 c2 = mix(dmg2, pkt2, uPaletteMode);
    vec3 c3 = mix(dmg3, pkt3, uPaletteMode);

    float s = clamp(shade, 0.0, 3.0);
    if (s < 1.0) return mix(c0, c1, s);
    if (s < 2.0) return mix(c1, c2, s - 1.0);
    return mix(c2, c3, s - 2.0);
  }

  // Sample exact Game Boy pixel texel at integer pixel coordinate
  float samplePixel(vec2 pixelCoord) {
    vec2 clamped = clamp(floor(pixelCoord), vec2(0.0), vec2(159.0, 143.0));
    vec2 uv = (clamped + 0.5) / vec2(160.0, 144.0);
    // Flip Y because DataTexture row 0 is top scanline
    uv.y = 1.0 - uv.y;
    return texture2D(uFrame, uv).r; // 0.0 (lightest) .. 1.0 (darkest)
  }

  void main() {
    vec2 lcdSize = vec2(160.0, 144.0);
    vec2 pixelPos = vUv * lcdSize;
    vec2 cellFrac = fract(pixelPos);
    vec2 cellCoord = floor(pixelPos);

    // Base pixel activation [0..1] from Game Boy framebuffer (with temporal persistence)
    float rawActivation = samplePixel(cellCoord) * uPower;

    // Authentic DMG-01 passive-matrix STN LCD narrow viewing cone:
    // Optimal polarizer axis is slightly tilted toward the player (front-bottom, -Y/+Z).
    // Steep side angles, low grazing angles, or viewing from behind/above washes out contrast!
    vec3 vLocal = normalize(vViewDirLocal);
    float ndotv = clamp(vLocal.z, 0.0, 1.0);
    vec3 sweetSpotDir = normalize(vec3(0.0, -0.24, 0.97));
    float sweetDot = clamp(dot(vLocal, sweetSpotDir), 0.0, 1.0);
    // Viewing from above/behind (+Y) degrades STN contrast even faster than from the front
    float topPenalty = smoothstep(0.05, 0.55, vLocal.y) * 0.42;
    float sidePenalty = smoothstep(0.32, 0.78, abs(vLocal.x)) * 0.48;
    float angleVisibility = clamp(smoothstep(0.46, 0.86, sweetDot) - topPenalty - sidePenalty, 0.0, 1.0);

    // Contrast wheel adjustment modulated by STN viewing-angle contrast collapse
    float contrastCurve = clamp((rawActivation - 0.5) * (0.65 + uContrast * 0.75) + 0.5 + (uContrast - 0.5) * 0.25, 0.0, 1.0);
    float pixelActivation = rawActivation * (0.45 + 0.55 * contrastCurve) * mix(0.06, 1.0, angleVisibility);

    // Ordered 4x4 Bayer dithering for authentic DMG tonal & persistence transitions
    float bayer = bayer4x4(cellCoord);
    float ditherOffset = (bayer - 0.5) * 0.22 * uDitherStrength;
    float ditheredShade = clamp(pixelActivation * 3.0 + ditherOffset, 0.0, 3.0);

    // Subtle per-row / per-column scanline / layer-line micro variation
    // Real STN matrix LCDs show slight horizontal row-driver & vertical column-driver shading
    float rowLine = sin(pixelPos.y * 3.14159265) * 0.5 + 0.5;
    float colLine = sin(pixelPos.x * 3.14159265) * 0.5 + 0.5;

    // Anti-aliased dot matrix grid (inter-pixel gaps / "layer lines")
    // Uses fwidth to keep grid crisp up close and completely moire-free from table view
    vec2 fw = max(fwidth(pixelPos), vec2(0.0005));
    float gapX = 0.11; // Vertical column separator gap
    float gapY = 0.13; // Horizontal row separator gap (slightly stronger layer lines)

    float maskX = smoothstep(gapX - fw.x, gapX + fw.x, cellFrac.x) *
                  (1.0 - smoothstep(1.0 - gapX - fw.x, 1.0 - gapX + fw.x, cellFrac.x));
    float maskY = smoothstep(gapY - fw.y, gapY + fw.y, cellFrac.y) *
                  (1.0 - smoothstep(1.0 - gapY - fw.y, 1.0 - gapY + fw.y, cellFrac.y));

    // Fade grid softly if zoomed extremely far away so pixels never shimmer
    float gridFade = clamp(1.0 - max(fw.x, fw.y) * 1.15, 0.25, 1.0);
    float cellMask = mix(1.0, maskX * maskY, uGridStrength * gridFade);

    // Physical LCD glass-over-reflector layer depth:
    // Active dark liquid crystal sits ~0.6mm above the reflective backing, casting a tiny offset shadow!
    vec2 shadowOffset = vec2(-0.32, 0.36); // Light coming from top-left studio softbox
    float shadowSample = samplePixel(cellCoord + shadowOffset) * uPower;
    float pixelShadow = shadowSample * (1.0 - pixelActivation * 0.55) * 0.20;

    // Subtle reflective backing background (visible through inter-pixel gaps!)
    vec3 backingColor = dmgPalette(0.18 + pixelShadow * 1.15);

    // Active pixel cell color with slight subtle horizontal layer-line shading
    float layerMod = (1.0 - rowLine) * 0.09 + (1.0 - colLine) * 0.04;
    vec3 pixelColor = dmgPalette(ditheredShade + layerMod);

    // Combine reflective backing (visible in grid lines) with active LCD pixel cell
    // Inter-pixel grid lines slightly darken on active areas and show olive reflector gaps
    vec3 lcdColor = mix(backingColor * 0.90, pixelColor, cellMask);

    // Subtle horizontal LCD scan-layer banding (very subtle authentic STN sheen)
    float subtleScan = 1.0 - 0.025 * smoothstep(0.0, 1.0, 1.0 - rowLine) * uGridStrength;
    lcdColor *= subtleScan;

    // Apply pixel drop shadow onto lighter background areas
    lcdColor *= (1.0 - pixelShadow);

    // Subtle warm-olive reflective backing vignette & recessed bezel inner shadow
    float edgeLeft = smoothstep(0.0, 0.055, vUv.x);
    float edgeRight = smoothstep(0.0, 0.04, 1.0 - vUv.x);
    float edgeTop = smoothstep(0.0, 0.065, 1.0 - vUv.y);
    float edgeBottom = smoothstep(0.0, 0.035, vUv.y);
    float bezelShadow = mix(0.76, 1.0, edgeLeft * edgeTop) * mix(0.90, 1.0, edgeRight * edgeBottom);
    lcdColor *= bezelShadow;

    // Subtle reflective paper/foil micro-texture across the olive backing
    float foilGrain = fract(sin(dot(floor(vUv * vec2(320.0, 288.0)), vec2(12.9898, 78.233))) * 43758.5453);
    lcdColor += (foilGrain - 0.5) * 0.012;

    // Authentic STN off-axis polarizer haze & color shift:
    // At steep or side/rear angles the olive crystal washes into a pale silvery-sage reflective surface
    vec3 offAxisHaze = mix(vec3(0.64, 0.68, 0.46), vec3(0.73, 0.75, 0.72), uPaletteMode);
    float washout = 1.0 - angleVisibility;
    lcdColor = mix(lcdColor, offAxisHaze * bezelShadow, washout * 0.82);

    // Bright white room overhead softbox reflection across protective acrylic glass lens
    // Grazing angles catch strong bright-white studio glare that further obscures the recessed LCD
    float fresnel = pow(1.0 - ndotv, 2.4);
    float streak = smoothstep(0.50, 1.0, 1.0 - abs((vUv.x * 0.72 + vUv.y * 0.68) - (0.86 + vLocal.x * 0.22)));
    float glareStrength = fresnel * 0.58 + streak * (0.045 + washout * 0.14);
    vec3 studioReflection = vec3(0.96, 0.97, 0.98) * clamp(glareStrength, 0.0, 0.78);

    vec3 finalColor = mix(lcdColor, vec3(0.95, 0.96, 0.97), fresnel * 0.45) + studioReflection * 0.45;

    // When powered off, settle smoothly to reflective olive off-state
    vec3 offState = mix(backingColor, offAxisHaze, washout * 0.7) * bezelShadow + studioReflection * 0.45;
    finalColor = mix(offState, finalColor, clamp(uPower * 1.15, 0.0, 1.0));

    gl_FragColor = vec4(finalColor, 1.0);
  }
`;function jv(){const i=Hh*Gh,e=new Uint8Array(i),t=new Float32Array(i),n=new zu(e,Hh,Gh,$l,un);n.minFilter=qt,n.magFilter=qt,n.generateMipmaps=!1,n.wrapS=In,n.wrapT=In,n.needsUpdate=!0;const s=new Ci({vertexShader:qv,fragmentShader:Kv,uniforms:{uFrame:{value:n},uContrast:{value:.56},uPower:{value:1},uGridStrength:{value:.92},uDitherStrength:{value:.85},uPaletteMode:{value:0},uTime:{value:0}}});function r(o,l=.24){const c=1-l,u=Math.min(o.length,i);for(let d=0;d<u;d++){const f=(o[d]&3)*.3333333333333333,p=t[d],g=f>p?Math.min(1,c*1.15):c*.88,v=p+(f-p)*g;t[d]=v,e[d]=Math.max(0,Math.min(255,v*255+.5|0))}n.needsUpdate=!0}function a(){t.fill(0),e.fill(0),n.needsUpdate=!0}return{material:s,texture:n,uploadShades:r,setPower(o){s.uniforms.uPower.value=Math.max(0,Math.min(1,o))},setContrast(o){s.uniforms.uContrast.value=Math.max(0,Math.min(1,o))},setPaletteMode(o){s.uniforms.uPaletteMode.value=Math.max(0,Math.min(1,o))},clearBuffer:a,dispose(){n.dispose(),s.dispose()}}}function gd(i=512){const e=new Float32Array(i*i),t=(y,T,M)=>{const w=Math.imul(y*374761393+T*668265263+M*1442695041,1274126177);return((w^w>>>16)>>>0)/4294967296},n=(y,T,M,w)=>{const A=y*M,x=T*M,E=Math.floor(A),D=Math.floor(x),P=A-E,I=x-D,F=P*P*(3-2*P),W=I*I*(3-2*I),C=(E%M+M)%M,k=(D%M+M)%M,X=(C+1)%M,B=(k+1)%M,se=t(C,k,w),q=t(X,k,w),J=t(C,B,w),ee=t(X,B,w),Ee=se+(q-se)*F,Ue=J+(ee-J)*F;return Ee+(Ue-Ee)*W};for(let y=0;y<i;y++){const T=y/i;for(let M=0;M<i;M++){const w=M/i,A=n(w,T,8,11),x=n(w,T,32,23),E=n(w,T,128,47),D=t(M,y,91);e[y*i+M]=A*.18+x*.2+E*.34+D*.28}}const s=document.createElement("canvas");s.width=i,s.height=i;const r=s.getContext("2d"),a=r.createImageData(i,i),o=document.createElement("canvas");o.width=i,o.height=i;const l=o.getContext("2d"),c=l.createImageData(i,i),u=document.createElement("canvas");u.width=i,u.height=i;const d=u.getContext("2d"),f=d.createImageData(i,i),p=2.4;for(let y=0;y<i;y++){const T=(y-1+i)%i,M=(y+1)%i;for(let w=0;w<i;w++){const A=(w-1+i)%i,x=(w+1)%i,E=y*i+w,D=E*4,P=e[E],I=(P-.5)*14;a.data[D]=Math.max(0,Math.min(255,Math.round(215+I))),a.data[D+1]=Math.max(0,Math.min(255,Math.round(213+I))),a.data[D+2]=Math.max(0,Math.min(255,Math.round(202+I*.95))),a.data[D+3]=255;const F=e[T*i+x]+2*e[y*i+x]+e[M*i+x]-(e[T*i+A]+2*e[y*i+A]+e[M*i+A]),W=e[M*i+A]+2*e[M*i+w]+e[M*i+x]-(e[T*i+A]+2*e[T*i+w]+e[T*i+x]);let C=-F*p,k=-W*p,X=1;const B=1/Math.sqrt(C*C+k*k+X*X);C*=B,k*=B,X*=B,c.data[D]=Math.round((C*.5+.5)*255),c.data[D+1]=Math.round((k*.5+.5)*255),c.data[D+2]=Math.round((X*.5+.5)*255),c.data[D+3]=255;const se=Math.round((.68-(P-.5)*.22)*255);f.data[D]=se,f.data[D+1]=se,f.data[D+2]=se,f.data[D+3]=255}}r.putImageData(a,0,0),l.putImageData(c,0,0),d.putImageData(f,0,0);const g=(y,T)=>(y.wrapS=On,y.wrapT=On,y.repeat.set(3.2,3.2),y.anisotropy=8,T&&(y.colorSpace=Gt),y.needsUpdate=!0,y),v=g(new Un(s),!0),m=g(new Un(o),!1),_=g(new Un(u),!1);return{map:v,normalMap:m,roughnessMap:_,dispose(){v.dispose(),m.dispose(),_.dispose()}}}function Zv(i=256,e=16){const t=document.createElement("canvas");t.width=i,t.height=i;const n=t.getContext("2d"),s=n.createImageData(i,i),r=s.data;let a=1337;const o=()=>(a=a*1664525+1013904223>>>0,a/4294967296);for(let c=0;c<r.length;c+=4){const u=128+Math.floor((o()-.5)*e*2);r[c]=u,r[c+1]=u,r[c+2]=u,r[c+3]=255}n.putImageData(s,0,0);const l=new Un(t);return l.wrapS=On,l.wrapT=On,l.repeat.set(6,6),l.needsUpdate=!0,l}function $v(){const e=document.createElement("canvas");e.width=512,e.height=512;const t=e.getContext("2d");t.fillStyle="#f6f7f8",t.fillRect(0,0,512,512);const n=t.getImageData(0,0,512,512),s=n.data;let r=4201;const a=()=>(r=r*1664525+1013904223>>>0,r/4294967296);for(let l=0;l<s.length;l+=4){const c=Math.floor((a()-.5)*5);s[l]=Math.min(255,Math.max(0,246+c)),s[l+1]=Math.min(255,Math.max(0,247+c)),s[l+2]=Math.min(255,Math.max(0,248+c)),s[l+3]=255}t.putImageData(n,0,0);const o=new Un(e);return o.wrapS=On,o.wrapT=On,o.repeat.set(8,8),o.colorSpace=Gt,o.needsUpdate=!0,o}function Jv(){const t=document.createElement("canvas");t.width=1024,t.height=768;const n=t.getContext("2d"),s=n.createLinearGradient(0,0,0,768);s.addColorStop(0,"#6c6f7a"),s.addColorStop(.5,"#646772"),s.addColorStop(1,"#5a5d68"),n.fillStyle=s,n.fillRect(0,0,1024,768);let r=7711;const a=()=>(r=r*1664525+1013904223>>>0,r/4294967296);for(let y=0;y<768;y+=2){const T=.012+a()*.018;n.fillStyle=a()>.5?`rgba(255,255,255,${T})`:`rgba(0,0,0,${T})`,n.fillRect(0,y,1024,1)}n.strokeStyle="rgba(20, 22, 28, 0.32)",n.lineWidth=6,n.strokeRect(3,3,1018,762);const o=44,l=57,c=38,u=278,d=768,f=986;n.fillStyle="#8b2957",n.fillRect(c,o,u-c,5),n.fillRect(d,o,f-d,5),n.fillStyle="#252b63",n.fillRect(c,l,u-c,5),n.fillRect(d,l,f-d,5),n.fillStyle="#d8dae2",n.font='600 22px "Helvetica Neue", Arial, sans-serif',n.textAlign="center",n.textBaseline="middle",n.fillText("DOT MATRIX WITH STEREO SOUND",523,52),n.fillStyle="#cdd0d9",n.font='700 18px "Helvetica Neue", Arial, sans-serif',n.textAlign="center",n.fillText("BATTERY",88,344);const p=178,g=96,v=668,m=602;n.strokeStyle="#25272d",n.lineWidth=10,n.strokeRect(p-2,g-2,v+4,m+4),n.strokeStyle="rgba(255, 255, 255, 0.08)",n.lineWidth=2,n.strokeRect(p-8,g-8,v+16,m+16);const _=new Un(t);return _.colorSpace=Gt,_.anisotropy=8,_.needsUpdate=!0,_}function Qv(){const t=document.createElement("canvas");t.width=1024,t.height=1680;const n=t.getContext("2d");n.clearRect(0,0,1024,1680);const s="#232c68",r=n.createLinearGradient(0,68,0,98);r.addColorStop(0,"rgba(30, 30, 26, 0.0)"),r.addColorStop(.5,"rgba(30, 30, 26, 0.14)"),r.addColorStop(1,"rgba(30, 30, 26, 0.0)"),n.fillStyle=r,n.fillRect(0,68,1024,30);const a=n.createRadialGradient(250,1101,40,250,1101,178);a.addColorStop(0,"rgba(28, 28, 24, 0.10)"),a.addColorStop(.75,"rgba(28, 28, 24, 0.06)"),a.addColorStop(1,"rgba(28, 28, 24, 0.0)"),n.fillStyle=a,n.beginPath(),n.arc(250,1101,178,0,Math.PI*2),n.fill(),n.fillStyle="rgba(72, 72, 66, 0.42)";const o=(c,u,d)=>{n.save(),n.translate(c,u),n.rotate(d),n.beginPath(),n.moveTo(0,-10),n.lineTo(9,7),n.lineTo(-9,7),n.closePath(),n.fill(),n.restore()};o(250,948,0),o(250,1254,Math.PI),o(98,1101,-Math.PI/2),o(402,1101,Math.PI/2),n.fillStyle=s,n.font='italic 900 54px "Helvetica Neue", Arial, sans-serif',n.textAlign="left",n.fillText("GAME BOY",94,872),n.font='700 17px "Helvetica Neue", Arial, sans-serif',n.fillText("TM",392,870),n.save(),n.translate(658,1304),n.rotate(-.44),n.fillStyle=s,n.font='800 36px "Helvetica Neue", Arial, sans-serif',n.textAlign="center",n.fillText("B",0,0),n.restore(),n.save(),n.translate(838,1216),n.rotate(-.44),n.fillStyle=s,n.font='800 36px "Helvetica Neue", Arial, sans-serif',n.textAlign="center",n.fillText("A",0,0),n.restore(),n.save(),n.translate(418,1506),n.rotate(-.44),n.fillStyle=s,n.font='800 22px "Helvetica Neue", Arial, sans-serif',n.textAlign="center",n.fillText("SELECT",0,0),n.restore(),n.save(),n.translate(594,1506),n.rotate(-.44),n.fillStyle=s,n.font='800 22px "Helvetica Neue", Arial, sans-serif',n.textAlign="center",n.fillText("START",0,0),n.restore(),n.strokeStyle="rgba(92, 92, 84, 0.22)",n.lineWidth=2,n.beginPath(),n.roundRect(102,24,152,32,16),n.stroke(),n.fillStyle="rgba(82, 82, 74, 0.56)",n.font='700 16px "Helvetica Neue", Arial, sans-serif',n.textAlign="center",n.fillText("◄ OFF · ON ►",178,46),n.fillStyle="rgba(72, 72, 66, 0.13)",n.beginPath(),n.roundRect(422,1604,180,36,18),n.fill(),n.strokeStyle="rgba(75, 76, 70, 0.62)",n.lineWidth=3,n.beginPath(),n.arc(452,1624,9,Math.PI,0),n.stroke(),n.fillStyle="rgba(75, 76, 70, 0.62)",n.fillRect(441,1622,4,8),n.fillRect(459,1622,4,8),n.font='700 18px "Helvetica Neue", Arial, sans-serif',n.textAlign="left",n.fillText("PHONES",474,1628);const l=new Un(t);return l.colorSpace=Gt,l.anisotropy=8,l.needsUpdate=!0,l}function zh(i,e){const s=document.createElement("canvas");s.width=512,s.height=440;const r=s.getContext("2d");r.fillStyle="#f3f1ea",r.fillRect(0,0,512,440);const a=(l,c,u)=>{r.fillStyle="#d8d7d0",r.fillRect(l,0,c,440),r.fillStyle=u,r.fillRect(l+(l===0?c-6:0),0,6,440)};if(i==="poker"){const l=r.createLinearGradient(0,0,0,440);l.addColorStop(0,"#8d1b2d"),l.addColorStop(.55,"#59111f"),l.addColorStop(1,"#26080f"),r.fillStyle=l,r.fillRect(42,0,428,440),a(0,42,"#d4af37"),a(470,42,"#d4af37"),r.fillStyle="rgba(212, 175, 55, 0.08)";for(let u=16;u<440;u+=22)for(let d=52;d<460;d+=22)r.fillRect(d,u,5,5);const c=(u,d,f,p,g,v)=>{r.save(),r.translate(u,d),r.rotate(f),r.fillStyle="rgba(0,0,0,0.35)",r.fillRect(-44,-60,92,128),r.fillStyle="#faf6ec",r.fillRect(-46,-64,92,128),r.strokeStyle="#1b1b1e",r.lineWidth=4,r.strokeRect(-46,-64,92,128),r.fillStyle=v?"#c62828":"#181920",r.font="900 28px monospace",r.textAlign="left",r.fillText(p,-36,-32),r.font="48px serif",r.textAlign="center",r.fillText(g,0,26),r.restore()};c(190,210,-.24,"K","♦",!0),c(322,210,.24,"Q","♥",!0),c(256,196,0,"A","♠",!1),r.fillStyle="#d4af37",r.fillRect(58,22,396,78),r.fillStyle="#1f0b0e",r.fillRect(63,27,386,68),r.fillStyle="#f5dc82",r.font='900 38px "Helvetica Neue", Arial, sans-serif',r.textAlign="center",r.fillText("HOLD'EM",256,67),r.fillStyle="#f3d2b3",r.font="700 16px monospace",r.fillText("CASINO POKER · DMG-PK",256,88),r.fillStyle="#d4af37",r.font="700 17px monospace",r.fillText("★ OFFICIAL TABLE EDITION ★",256,398)}else if(i==="blackjack"){const l=r.createLinearGradient(0,0,0,440);l.addColorStop(0,"#0f5c41"),l.addColorStop(.6,"#0a3d2c"),l.addColorStop(1,"#062118"),r.fillStyle=l,r.fillRect(42,0,428,440),a(0,42,"#e2be53"),a(470,42,"#e2be53"),r.strokeStyle="rgba(226, 190, 83, 0.35)",r.lineWidth=4,r.beginPath(),r.arc(256,110,210,.2,Math.PI-.2),r.stroke(),r.fillStyle="rgba(0,0,0,0.35)",r.font='900 144px "Helvetica Neue", Arial, sans-serif',r.textAlign="center",r.fillText("21",260,266),r.fillStyle="#f5dc82",r.fillText("21",254,260),r.strokeStyle="#10251c",r.lineWidth=5,r.strokeText("21",254,260);const c=(u,d,f)=>{r.beginPath(),r.arc(u,d,26,0,Math.PI*2),r.fillStyle=f,r.fill(),r.lineWidth=5,r.strokeStyle="#faf6ec",r.setLineDash([7,7]),r.stroke(),r.setLineDash([])};c(128,326,"#c62828"),c(384,326,"#1565c0"),r.fillStyle="#faf6ec",r.font='900 40px "Helvetica Neue", Arial, sans-serif',r.fillText("BLACKJACK",256,76),r.fillStyle="#b4e3cb",r.font="700 16px monospace",r.fillText("DEALER STANDS ON 17 · DMG-BJ",256,102),r.fillStyle="#e2be53",r.font="700 17px monospace",r.fillText("♠ ♥ HIGH STAKES 21 ♦ ♣",256,398)}else if(i==="snake"){const l=r.createLinearGradient(0,0,0,440);l.addColorStop(0,"#1e4a52"),l.addColorStop(.55,"#133036"),l.addColorStop(1,"#0b1d21"),r.fillStyle=l,r.fillRect(42,0,428,440),a(0,42,"#9bbc0f"),a(470,42,"#9bbc0f"),r.strokeStyle="rgba(155, 188, 15, 0.14)",r.lineWidth=2;for(let u=56;u<456;u+=24)r.beginPath(),r.moveTo(u,120),r.lineTo(u,356),r.stroke();for(let u=120;u<356;u+=24)r.beginPath(),r.moveTo(56,u),r.lineTo(456,u),r.stroke();const c=[[104,288],[128,288],[152,288],[176,288],[176,264],[176,240],[200,240],[224,240],[248,240],[248,216],[248,192],[272,192],[296,192]];c.forEach(([u,d],f)=>{r.fillStyle=f===c.length-1?"#d4f24b":"#9bbc0f",r.fillRect(u+2,d+2,20,20),r.strokeStyle="#0f380f",r.lineWidth=2,r.strokeRect(u+2,d+2,20,20)}),r.fillStyle="#0f380f",r.fillRect(310,196,4,4),r.fillRect(310,204,4,4),r.fillStyle="#ef5350",r.fillRect(350,194,18,18),r.fillStyle="#9bbc0f",r.fillRect(357,187,5,7),r.fillStyle="#d4f24b",r.font='900 44px "Helvetica Neue", Arial, sans-serif',r.textAlign="center",r.fillText("SNAKE DX",256,76),r.fillStyle="#9cd1d9",r.font="700 16px monospace",r.fillText("DOT MATRIX ARCADE · DMG-SN",256,102),r.fillStyle="#9bbc0f",r.font="700 17px monospace",r.fillText("EAT · GROW · SURVIVE",256,398)}else{const l=r.createLinearGradient(0,0,512,440);l.addColorStop(0,"#23262d"),l.addColorStop(.55,"#191b20"),l.addColorStop(1,"#121318"),r.fillStyle=l,r.fillRect(42,0,428,440),a(0,42,"#ff6b35"),a(470,42,"#ff6b35"),r.strokeStyle="rgba(255, 107, 53, 0.22)",r.lineWidth=3,r.beginPath(),r.moveTo(76,160),r.lineTo(136,160),r.lineTo(160,184),r.lineTo(160,260),r.moveTo(436,160),r.lineTo(376,160),r.lineTo(352,184),r.lineTo(352,260),r.stroke(),r.fillStyle="#2d313a",r.fillRect(192,162,128,106),r.strokeStyle="#ff6b35",r.lineWidth=3,r.strokeRect(192,162,128,106),r.fillStyle="#ff6b35",r.font="800 22px monospace",r.textAlign="center",r.fillText("SM83",256,208),r.fillStyle="#a8b0be",r.font="700 15px monospace",r.fillText("FLASH ROM",256,236),r.fillStyle="#ffffff",r.font='900 36px "Helvetica Neue", Arial, sans-serif',r.fillText("EVER-CART",256,74),r.fillStyle="#ff8c5a",r.font="700 16px monospace",r.fillText("LOCAL .GB / .GBC LOADER",256,102),r.fillStyle="#0e1014",r.fillRect(66,298,380,62),r.strokeStyle="#3d424e",r.lineWidth=2,r.strokeRect(66,298,380,62);const c=e?e.slice(0,18).toUpperCase():"CLICK OR DROP .GB";r.fillStyle=e?"#9bbc0f":"#d2d6df",r.font="700 21px monospace",r.fillText(c,256,336),r.fillStyle="#8b92a1",r.font="700 15px monospace",r.fillText("MBC1 · MBC2 · MBC3 · MBC5",256,398)}r.save(),r.translate(21,440/2),r.rotate(-Math.PI/2),r.fillStyle="#4a4c52",r.font='800 18px "Helvetica Neue", Arial, sans-serif',r.textAlign="center",r.fillText("GAME BOY  TM",0,6),r.restore();const o=new Un(s);return o.colorSpace=Gt,o.anisotropy=8,o.needsUpdate=!0,o}const _d={width:1.8,height:2.96,depth:.54};function yn(i,e,t,n,s,r){const a=i/2,o=e/2,l=new Us;return l.moveTo(-a+t,o),l.lineTo(a-n,o),l.quadraticCurveTo(a,o,a,o-n),l.lineTo(a,-o+s),l.quadraticCurveTo(a,-o,a-s,-o),l.lineTo(-a+r,-o),l.quadraticCurveTo(-a,-o,-a,-o+r),l.lineTo(-a,o-t),l.quadraticCurveTo(-a,o,-a+t,o),l}function eS(i,e,t,n){const s=new Us;return s.moveTo(-e+t,i),s.lineTo(e-t,i),s.quadraticCurveTo(e,i,e,i-t),s.lineTo(e,e+n),s.quadraticCurveTo(e,e,e+n,e),s.lineTo(i-t,e),s.quadraticCurveTo(i,e,i,e-t),s.lineTo(i,-e+t),s.quadraticCurveTo(i,-e,i-t,-e),s.lineTo(e+n,-e),s.quadraticCurveTo(e,-e,e,-e-n),s.lineTo(e,-i+t),s.quadraticCurveTo(e,-i,e-t,-i),s.lineTo(-e+t,-i),s.quadraticCurveTo(-e,-i,-e,-i+t),s.lineTo(-e,-e-n),s.quadraticCurveTo(-e,-e,-e-n,-e),s.lineTo(-i+t,-e),s.quadraticCurveTo(-i,-e,-i,-e+t),s.lineTo(-i,e-t),s.quadraticCurveTo(-i,e,-i+t,e),s.lineTo(-e-n,e),s.quadraticCurveTo(-e,e,-e,e+n),s.lineTo(-e,i-t),s.quadraticCurveTo(-e,i,-e+t,i),s}function tS(){const e=document.createElement("canvas");e.width=64,e.height=64;const t=e.getContext("2d");t.fillStyle="#08090b",t.fillRect(0,0,64,64),t.fillStyle="#181a1f";for(let s=0;s<64;s+=4)for(let r=0;r<64;r+=4)r+s&4||t.fillRect(r,s,2,2);const n=new Un(e);return n.wrapS=On,n.wrapT=On,n.repeat.set(2,8),n.colorSpace=Gt,n.needsUpdate=!0,n}function Vh(i,e,t){const n=i.attributes.position,s=new Float32Array(n.count*2);for(let r=0;r<n.count;r++){const a=n.getX(r),o=n.getY(r);s[r*2]=(a+e/2)/e,s[r*2+1]=(o+t/2)/t}i.setAttribute("uv",new wi(s,2))}function nS(i){const e=new sn;e.name="GameBoyDMG01";const{width:t,height:n,depth:s}=_d,r=[],a=[],o=gd(512),l=Zv(256,18),c=Jv(),u=Qv();a.push(o,l,c,u);const d=new Lt({color:16777215,map:o.map,normalMap:o.normalMap,normalScale:new re(.42,.42),roughnessMap:o.roughnessMap,roughness:1,metalness:.03}),f=new Lt({color:11842215,normalMap:o.normalMap,normalScale:new re(.32,.32),roughness:.78,metalness:.02}),p=new Lt({map:c,normalMap:o.normalMap,normalScale:new re(.08,.08),roughness:.44,metalness:.06}),g=new Lt({color:5395807,normalMap:o.normalMap,normalScale:new re(.18,.18),roughness:.54,metalness:.05}),v=new Lt({color:2237481,normalMap:o.normalMap,normalScale:new re(.28,.28),roughness:.46,metalness:.06});new Lt({color:10166100,roughness:.24,metalness:.05,clearcoat:.35}).dispose();const _=new Pm({color:10034258,roughness:.22,metalness:.04,clearcoat:.65,clearcoatRoughness:.18}),y=new Lt({color:7106166,roughness:.78,metalness:.02}),T=new Lt({color:1776672,roughness:.85,metalness:.05}),M=new Lt({color:16722731,emissive:16719390,emissiveIntensity:2.2,roughness:.2,metalness:.1});a.push(d,f,p,g,v,_,y,T,M);const w=.045,A=yn(t-w*2,n-w*2,.09,.09,.36,.09),x=new en(A,{depth:s-w*2,bevelEnabled:!0,bevelThickness:w,bevelSize:w,bevelSegments:5,curveSegments:16});x.center(),a.push(x);const E=new Re(x,d);E.castShadow=!0,E.receiveShadow=!0,e.add(E);const D=s/2,P=new kt(t-.04,.014,.018),I=new Re(P,f);I.position.set(0,n/2-.145,D-.002),e.add(I),a.push(P);const F=new kt(.016,.14,.018),W=new Re(F,f);W.position.set(-t/2+.145,n/2-.072,D-.002);const C=new Re(F,f);C.position.set(t/2-.145,n/2-.072,D-.002),e.add(W,C),a.push(F);const k=yn(t+.003,n+.003,.13,.13,.4,.13),X=new en(k,{depth:.012,bevelEnabled:!1,curveSegments:16});X.center();const B=new Re(X,f);B.position.set(0,0,.02),e.add(B),a.push(X);const se=new vn(t,n),q=new Lt({map:u,transparent:!0,roughness:.55,metalness:.02,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),J=new Re(se,q);J.position.set(0,0,D+.0025),e.add(J),a.push(se,q);const ee=1.48,Ee=1.11,Ue=.62,j=yn(ee,Ee,.06,.06,.21,.06),ve=new en(j,{depth:.022,bevelEnabled:!0,bevelThickness:.008,bevelSize:.008,bevelSegments:2,curveSegments:12}),we=new Re(ve,g);we.position.set(0,Ue,D-.004),we.castShadow=!0,we.receiveShadow=!0,e.add(we),a.push(ve);const ke=new ar(j,16);Vh(ke,ee,Ee);const Me=new Re(ke,p);Me.position.set(0,Ue,D+.027),Me.receiveShadow=!0,e.add(Me),a.push(ke);const Ge=ee*(668/1024),Rt=Ee*(602/768),Ve=Ue+(.483-.5)*Ee,Qe=new vn(Ge+.024,Rt+.024),tt=new Re(Qe,T);tt.position.set(0,Ve,D+.0285),e.add(tt),a.push(Qe);const ie=new vn(Ge,Rt),ce=new Re(ie,i.material);ce.name="DMGScreen",ce.position.set(0,Ve,D+.03),e.add(ce),a.push(ie);const he=-ee/2+ee*(88/1024),Ae=Ue+(.625-.5)*Ee,Se=new bn(.028,.03,.012,16),Ye=new Re(Se,T);Ye.rotation.x=Math.PI/2,Ye.position.set(he,Ae,D+.026),e.add(Ye);const Oe=new Ra(.022,16,12),nt=new Re(Oe,M);nt.position.set(he,Ae,D+.031),e.add(nt),a.push(Se,Oe);const et=new U(-.46,-.46,D+.008),ut=new bn(.285,.305,.014,32),O=new Re(ut,f);O.rotation.x=Math.PI/2,O.position.set(et.x,et.y,D-.001),e.add(O),a.push(ut);const pt=new sn;pt.position.copy(et),e.add(pt);const it=.43,Et=.144,_e=.056,bt=.017,ze=eS(it/2-bt,Et/2-bt,.028,.022),We=new en(ze,{depth:_e-bt,bevelEnabled:!0,bevelThickness:bt,bevelSize:bt,bevelSegments:5,curveSegments:12}),R=new Re(We,v);R.position.z=bt,R.castShadow=!0,R.receiveShadow=!0,pt.add(R),a.push(We);const S=_e+bt,z=new Fa(.044,.006,10,24),ae=new bn(.044,.036,.008,24),te=new Lt({color:1447964,roughness:.62,metalness:.06}),ue=new Re(z,v);ue.position.z=S-.002;const me=new Re(ae,te);me.rotation.x=Math.PI/2,me.position.z=S-.003,pt.add(ue,me),a.push(z,ae,te);const Z=yn(.013,.072,.006,.006,.006,.006),$=new en(Z,{depth:.005,bevelEnabled:!0,bevelSize:.003,bevelThickness:.003,bevelSegments:2,curveSegments:6});$.center();for(const Ne of[-.145,-.175,.145,.175]){const Mt=new Re($,te);Mt.position.set(Ne,0,S+.001),pt.add(Mt);const gt=new Re($,te);gt.rotation.z=Math.PI/2,gt.position.set(0,Ne,S+.001),pt.add(gt)}a.push($);const pe=new Wi({visible:!1}),L=new kt(.16,.16,.12);a.push(pe,L);const Q=[{btn:"up",x:0,y:.145},{btn:"down",x:0,y:-.145},{btn:"left",x:-.145,y:0},{btn:"right",x:.145,y:0}];for(const Ne of Q){const Mt=new Re(L,pe);Mt.position.set(Ne.x,Ne.y,.045),Mt.userData.button=Ne.btn,pt.add(Mt),r.push(Mt)}const K=yn(.66,.29,.14,.14,.14,.14),de=new en(K,{depth:.012,bevelEnabled:!1,curveSegments:16});de.center();const le=new Re(de,f);le.position.set(.42,-.48,D-.001),le.rotation.z=.44,e.add(le),a.push(de);const fe=(Ne,Mt,gt)=>{const Ct=new sn;Ct.position.set(Mt,gt,D+.005);const Xe=new bn(.112,.116,.068,28),ct=new Re(Xe,_);ct.rotation.x=Math.PI/2,ct.position.z=.034,ct.castShadow=!0,ct.userData.button=Ne;const Nt=new Ra(.112,24,14,0,Math.PI*2,0,Math.PI*.42),dt=new Re(Nt,_);return dt.rotation.x=Math.PI/2,dt.scale.set(1,.25,1),dt.position.z=.056,dt.castShadow=!0,dt.userData.button=Ne,Ct.add(ct,dt),e.add(Ct),r.push(ct,dt),a.push(Xe,Nt),Ct},Fe=fe("b",.26,-.56),Je=fe("a",.58,-.4),oe=(Ne,Mt,gt)=>{const Ct=new sn;Ct.position.set(Mt,gt,D),Ct.rotation.z=.44;const Xe=yn(.24,.088,.042,.042,.042,.042),ct=new en(Xe,{depth:.01,bevelEnabled:!1});ct.center();const Nt=new Re(ct,f);Nt.position.z=.001,Ct.add(Nt);const dt=yn(.205,.062,.03,.03,.03,.03),Ut=new en(dt,{depth:.032,bevelEnabled:!0,bevelSize:.007,bevelThickness:.008,bevelSegments:2});Ut.center();const Zt=new Re(Ut,y);return Zt.position.z=.022,Zt.castShadow=!0,Zt.userData.button=Ne,Ct.add(Zt),e.add(Ct),r.push(Zt),a.push(ct,Ut),Zt},He=oe("select",-.18,-1.03),Ze=oe("start",.13,-1.03),ye=new sn;ye.position.set(.55,-1.11,D+.001),ye.rotation.z=-.52;const vt=tS(),Ht=new Lt({map:vt,roughness:.94,metalness:.06}),En=new Lt({color:11118492,normalMap:o.normalMap,normalScale:new re(.25,.25),roughness:.72,metalness:.02});a.push(vt,Ht,En);const Ar=yn(.044,.315,.021,.021,.021,.021),Di=new en(Ar,{depth:.005,bevelEnabled:!0,bevelSize:.005,bevelThickness:.004,bevelSegments:2,curveSegments:10});Di.center();const Ga=yn(.03,.296,.014,.014,.014,.014),ks=new ar(Ga,10),Rr=yn(.021,.284,.01,.01,.01,.01),Tn=new ar(Rr,10);Vh(Tn,.021,.284);for(let Ne=0;Ne<6;Ne++){const Mt=(Ne-2.5)*.066,gt=Ne===0||Ne===5?.88:1,Ct=new Re(Di,En);Ct.position.set(Mt,0,-.002),Ct.scale.set(1,gt,1);const Xe=new Re(ks,T);Xe.position.set(Mt,0,.0032),Xe.scale.set(1,gt,1);const ct=new Re(Tn,Ht);ct.position.set(Mt,0,.0039),ct.scale.set(1,gt,1),ye.add(Ct,Xe,ct)}e.add(ye),a.push(Di,ks,Tn);const Zi=new kt(1.16,.12,.22),Hs=new Re(Zi,T);Hs.position.set(0,n/2-.03,-s/2+.14),e.add(Hs),a.push(Zi);const Cr=yn(t-.36,n*.42,.06,.06,.16,.06),di=new en(Cr,{depth:.016,bevelEnabled:!1,curveSegments:12});di.center();const Gs=new Re(di,f);Gs.position.set(-.04,-n*.22,-s/2+.002),e.add(Gs),a.push(di);const zs=new kt(.3,.018,.16),fi=new Re(zs,f);fi.position.set(-.59,n/2-.008,.03),e.add(fi);const Pr=new kt(.24,.022,.055),Vs=new Re(Pr,T);Vs.position.set(-.59,n/2-.006,.03),e.add(Vs),a.push(zs,Pr);const Fn=new sn;Fn.position.set(-.55,n/2-.002,.03);const za=yn(.125,.135,.026,.026,.026,.026),$i=new en(za,{depth:.016,bevelEnabled:!0,bevelSize:.006,bevelThickness:.006,bevelSegments:2,curveSegments:8});$i.center(),$i.rotateX(Math.PI/2);const Ii=new Re($i,d);Ii.position.set(0,.012,0),Ii.castShadow=!0,Ii.userData.control="power",Fn.add(Ii);const Ws=new kt(.009,.006,.105);for(let Ne=-1;Ne<=1;Ne++){const Mt=new Re(Ws,f);Mt.position.set(Ne*.026,.024,0),Mt.userData.control="power",Fn.add(Mt)}const b=new kt(.15,.022,.09),N=new Re(b,d);N.position.set(.105,-.002,-.14),N.userData.control="power",Fn.add(N);const Y=new kt(.24,.08,.22),G=new Wi({visible:!1}),V=new Re(Y,G);V.position.set(0,.02,0),V.userData.control="power",Fn.add(V),e.add(Fn),r.push(Ii,V),a.push($i,Ws,b,Y,G);const xe=new bn(.106,.106,.044,24),Ce=new kt(.014,.046,.018);a.push(xe,Ce);const ge=Ne=>{const Mt=new sn,gt=new Re(xe,v);gt.castShadow=!0,gt.userData.control=Ne,Mt.add(gt),r.push(gt);const Ct=16;for(let Xe=0;Xe<Ct;Xe++){const ct=Xe/Ct*Math.PI*2,Nt=new Re(Ce,T);Nt.position.set(Math.cos(ct)*.104,0,Math.sin(ct)*.104),Nt.rotation.y=-ct,Nt.userData.control=Ne,Mt.add(Nt)}return Mt.rotation.z=Math.PI/2,Mt},be=ge("contrast");be.position.set(-t/2-.008,.32,0),e.add(be);const Ie=ge("audio");Ie.position.set(t/2+.008,-.08,0),e.add(Ie);const qe=new kt(.02,.24,.14),ot=new Re(qe,T);ot.position.set(t/2-.004,.44,0),e.add(ot);const Le=new bn(.056,.056,.018,20),lt=new bn(.038,.038,.022,16),Ot=new Re(Le,f),Tt=new Re(lt,T);Ot.position.set(0,-n/2+.004,.02),Tt.position.set(0,-n/2+.002,.02),e.add(Ot,Tt),a.push(qe,Le,lt);const St=new Jt;St.name="CartridgeSlotAnchor",St.position.set(0,n/2-.62,-s/2+.11),e.add(St);let Vt=1,Pe=1;function Qt(Ne,Mt){const gt=Math.min(1,Mt*26),Ct=(Ne.has("down")?.14:0)-(Ne.has("up")?.14:0),Xe=(Ne.has("right")?.14:0)-(Ne.has("left")?.14:0),ct=Ne.has("up")||Ne.has("down")||Ne.has("left")||Ne.has("right"),Nt=et.z-(ct?.016:0);pt.rotation.x+=(Ct-pt.rotation.x)*gt,pt.rotation.y+=(Xe-pt.rotation.y)*gt,pt.position.z+=(Nt-pt.position.z)*gt;const dt=D+(Ne.has("a")?-.022:.005),Ut=D+(Ne.has("b")?-.022:.005);Je.position.z+=(dt-Je.position.z)*gt,Fe.position.z+=(Ut-Fe.position.z)*gt;const Zt=Ne.has("select")?.009:.022,Lr=Ne.has("start")?.009:.022;He.position.z+=(Zt-He.position.z)*gt,Ze.position.z+=(Lr-Ze.position.z)*gt,Pe+=(Vt-Pe)*Math.min(1,Mt*16),Fn.position.x=-.64+Pe*.105}function mt(Ne){Vt=Ne?1:0,M.emissiveIntensity=Ne?2.4:0,M.color.setHex(Ne?16722731:4526610)}function jn(Ne){be.rotation.x=Ne*Math.PI*1.4}return{group:e,cartridgeSlotAnchor:St,interactiveMeshes:r,updateButtonAnimations:Qt,setPowered:mt,setContrastWheel:jn,dispose(){a.forEach(Ne=>Ne.dispose())}}}const Pn={width:1.12,height:1.28,depth:.16},pc=[{id:"poker",title:"CASINO HOLD'EM",subtitle:"Texas Hold’em Poker",shellColor:13223870,tablePos:new U(-1.86,Pn.depth/2,-.74),tableRotY:.12},{id:"blackjack",title:"21 BLACKJACK",subtitle:"High-Stakes 21",shellColor:13223870,tablePos:new U(-1.9,Pn.depth/2,.78),tableRotY:-.08},{id:"snake",title:"SNAKE DX",subtitle:"Dot-Matrix Arcade",shellColor:13223870,tablePos:new U(1.88,Pn.depth/2,-.74),tableRotY:-.14},{id:"rom",title:"EVER-CART",subtitle:"Load Local .GB / .GBC ROM",shellColor:3290688,tablePos:new U(1.86,Pn.depth/2,.78),tableRotY:.1}];function iS(i,e){const t=i/2,n=e/2,s=.04,r=.18,a=.16,o=new Us;return o.moveTo(-t+s,n),o.lineTo(t-r,n),o.lineTo(t-r,n-a),o.lineTo(t,n-a),o.lineTo(t,-n+s),o.quadraticCurveTo(t,-n,t-s,-n),o.lineTo(-t+s,-n),o.quadraticCurveTo(-t,-n,-t,-n+s),o.lineTo(-t,n-s),o.quadraticCurveTo(-t,n,-t+s,n),o}function sS(i,e){const t=new sn;t.name=`Cartridge_${i.id}`;const{width:n,height:s,depth:r}=Pn,a=[],o=[],l=new Lt({color:i.shellColor,roughness:i.id==="rom"?.5:.64,metalness:i.id==="rom"?.12:.03,normalMap:e.normalMap,normalScale:new re(.32,.32)}),c=new Lt({color:i.id==="rom"?2369328:11908010,roughness:.65,metalness:.04}),u=new Lt({color:13937212,roughness:.28,metalness:.85}),d=zh(i.id),f=new Lt({map:d,roughness:.34,metalness:.04});a.push(l,c,u,d,f);const p=iS(n-.02,s-.02),g=new en(p,{depth:r-.02,bevelEnabled:!0,bevelThickness:.01,bevelSize:.01,bevelSegments:2});g.center();const v=new Re(g,l);v.castShadow=!0,v.receiveShadow=!0,v.userData.cartridgeId=i.id,t.add(v),o.push(v),a.push(g);const m=r/2,_=new kt(.18,.018,.016),y=new kt(n-.26,.016,.014);for(let C=0;C<4;C++){const k=s/2-.075-C*.044;if(C===0){const X=new Re(y,c);X.position.set(-.08,k,m+.002),t.add(X)}else{const X=new Re(_,c);X.position.set(-n/2+.13,k,m+.002);const B=new Re(_,c);B.position.set(n/2-.15,k,m+.002),t.add(X,B)}}a.push(_,y);const T=new kt(.58,.125,.014),M=new Re(T,c);M.position.set(-.02,s/2-.175,m+.001),t.add(M),a.push(T);const w=n-.18,A=.78,x=new vn(w,A),E=new Re(x,f);E.position.set(0,-.09,m+.004),E.userData.cartridgeId=i.id,t.add(E),o.push(E),a.push(x);const D=new lc(.055,.07,3),P=new Re(D,c);P.rotation.z=Math.PI,P.scale.set(1,1,.12),P.position.set(0,-s/2+.085,m+.002),t.add(P),a.push(D);const I=new kt(n-.22,.025,.04),F=new Re(I,u);if(F.position.set(0,-s/2+.005,0),t.add(F),a.push(I),i.id==="rom"){const C=new kt(.24,.02,.06),k=new Lt({color:16739125,emissive:16733986,emissiveIntensity:.35,roughness:.35,metalness:.5}),X=new Re(C,k);X.position.set(-.26,s/2+.002,0),t.add(X),a.push(C,k)}let W=d;return{meta:i,group:t,hitMeshes:o,labelMaterial:f,setHovered(C){i.id==="rom"?l.emissive.setHex(C?2233357:0):l.emissive.setHex(C?1447444:0)},updateRomLabel(C){if(i.id!=="rom")return;const k=zh("rom",C);f.map=k,f.needsUpdate=!0,W!==k&&(W.dispose(),W=k)},dispose(){W.dispose(),a.forEach(C=>{C!==d&&C.dispose()})}}}function $s(i){return i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2}class rS{constructor(e,t="poker"){H(this,"cartridges",new Map);H(this,"group",new sn);H(this,"hitMeshes",[]);H(this,"sharedPlastic");H(this,"activeId","poker");H(this,"hoveredId",null);H(this,"hoverLift",new Map);H(this,"bodies",new Map);H(this,"swapAnim",null);H(this,"resettingLayout",!1);H(this,"slotAnchor");H(this,"tmpPosA",new U);H(this,"tmpPosB",new U);H(this,"tmpPosC",new U);H(this,"tmpQuatA",new gn);H(this,"tmpQuatB",new gn);this.slotAnchor=e,this.activeId=t,this.group.name="CartridgeRack",this.sharedPlastic=gd(256);for(const n of pc){const s=sS(n,this.sharedPlastic);this.cartridges.set(n.id,s),this.hoverLift.set(n.id,0),this.bodies.set(n.id,{pos:n.tablePos.clone(),rotY:n.tableRotY,vx:0,vz:0,vRotY:0,hitByClipboard:!1}),this.group.add(s.group),this.hitMeshes.push(...s.hitMeshes)}this.snapAllToRest()}getActiveId(){return this.activeId}isSwapping(){return this.swapAnim!==null}setHovered(e){var t,n;this.hoveredId!==e&&(this.hoveredId&&((t=this.cartridges.get(this.hoveredId))==null||t.setHovered(!1)),this.hoveredId=e,e&&e!==this.activeId&&((n=this.cartridges.get(e))==null||n.setHovered(!0)))}updateRomLabel(e){var t;(t=this.cartridges.get("rom"))==null||t.updateRomLabel(e)}getTableTransform(e,t,n,s=0){const r=this.bodies.get(e.id);r?t.copy(r.pos):t.copy(e.tablePos),t.y+=s;const a=r?r.rotY:e.tableRotY;n.setFromAxisAngle(new U(0,1,0),a);const o=new gn().setFromAxisAngle(new U(1,0,0),-Math.PI/2);if(n.multiply(o),s>.001){const l=new gn().setFromAxisAngle(new U(1,0,0),s*1.1);n.multiply(l)}}applyClipboardImpact(e,t){this.resettingLayout=!1;const n=Pn.width*.5,s=Pn.height*.5;for(const[r,a]of this.bodies){if(r===this.activeId){a.pos.x>.9&&!a.hitByClipboard&&(a.hitByClipboard=!0,a.pos.z<0?(a.pos.set(.92,Pn.depth/2,-2.38),a.rotY=.28):(a.pos.set(.84,Pn.depth/2,2.38),a.rotY=-.34));continue}const o=a.pos.z+s>e.centerZ-e.halfH&&a.pos.z-s<e.centerZ+e.halfH;if(a.pos.x+n>e.leadingLeftX-.05&&a.pos.x-n<e.centerX+e.halfW&&o)if(a.hitByClipboard){const c=a.pos.z<.08;a.vz+=(c?-10:10)*.016,a.pos.x>1.15&&Math.abs(a.pos.z-e.centerZ)<e.halfH+s&&(a.pos.z=c?Math.min(a.pos.z,e.centerZ-e.halfH-s-.04):Math.max(a.pos.z,e.centerZ+e.halfH+s+.04))}else{a.hitByClipboard=!0,t==null||t();const c=a.pos.z<.08;a.vx=Math.min(e.velX*.36,-1.8),a.vz=c?-4.9:4.7,a.vRotY=c?3.4:-3.1}}}snapJostledForClipboard(){const e=this.bodies.get("snake");e&&(e.pos.set(.98,Pn.depth/2,-2.34),e.rotY=.36,e.vx=e.vz=e.vRotY=0,e.hitByClipboard=!0);const t=this.bodies.get("rom");t&&(t.pos.set(.88,Pn.depth/2,2.38),t.rotY=-.32,t.vx=t.vz=t.vRotY=0,t.hitByClipboard=!0),this.snapAllToRest()}resetTablePositions(){this.resettingLayout=!0;for(const e of this.bodies.values())e.vx=0,e.vz=0,e.vRotY=0,e.hitByClipboard=!1}getSlotTransform(e,t,n=0){this.slotAnchor.updateWorldMatrix(!0,!1),this.slotAnchor.getWorldPosition(e),this.slotAnchor.getWorldQuaternion(t);const s=new gn().setFromAxisAngle(new U(0,1,0),Math.PI);if(t.multiply(s),n!==0){const r=new U(0,1,0).applyQuaternion(t);e.addScaledVector(r,n)}}snapAllToRest(){for(const[e,t]of this.cartridges)e===this.activeId?this.getSlotTransform(t.group.position,t.group.quaternion,0):this.getTableTransform(t.meta,t.group.position,t.group.quaternion,0)}swapTo(e,t,n){if(this.swapAnim)return!1;if(e===this.activeId)return n==null||n(),!1;const s=this.activeId;return this.activeId=e,this.setHovered(null),this.swapAnim={fromId:s,toId:e,elapsed:0,duration:.92,onMidpoint:t,midpointFired:!1,onComplete:n},!0}update(e){var a,o;const t=Math.exp(-3.6*e);let n=!1;for(const[l,c]of this.cartridges){const u=this.bodies.get(l),d=this.swapAnim&&(l===this.swapAnim.fromId||l===this.swapAnim.toId);if(l===this.activeId||d)continue;if(this.resettingLayout){const v=Math.min(1,e*7);u.pos.lerp(c.meta.tablePos,v),u.rotY+=(c.meta.tableRotY-u.rotY)*v,u.pos.distanceToSquared(c.meta.tablePos)>2e-4&&(n=!0)}else if(Math.abs(u.vx)>.002||Math.abs(u.vz)>.002||Math.abs(u.vRotY)>.002){u.pos.x+=u.vx*e,u.pos.z+=u.vz*e,u.rotY+=u.vRotY*e,u.vx*=t,u.vz*=t,u.vRotY*=t;const v=-1.48,m=1.48,_=-2.06,y=2.18;u.pos.x>v&&u.pos.x<m&&u.pos.z>_&&u.pos.z<y&&(u.pos.z<.06?(u.pos.z=_,u.vz=Math.min(u.vz,-.5)):(u.pos.z=y,u.vz=Math.max(u.vz,.5))),u.pos.x=Math.max(-3.6,Math.min(3.8,u.pos.x)),u.pos.z=Math.max(-2.75,Math.min(2.75,u.pos.z))}const f=this.hoveredId===l?.085:0,p=this.hoverLift.get(l)??0,g=p+(f-p)*Math.min(1,e*14);this.hoverLift.set(l,g),this.getTableTransform(c.meta,c.group.position,c.group.quaternion,g)}if(this.resettingLayout&&!n&&(this.resettingLayout=!1),!this.swapAnim){const l=this.cartridges.get(this.activeId);l&&this.getSlotTransform(l.group.position,l.group.quaternion,0);return}this.swapAnim.elapsed+=e;const s=Math.min(1,this.swapAnim.elapsed/this.swapAnim.duration);if(s>=.48&&!this.swapAnim.midpointFired&&(this.swapAnim.midpointFired=!0,(o=(a=this.swapAnim).onMidpoint)==null||o.call(a)),this.swapAnim.fromId){const l=this.cartridges.get(this.swapAnim.fromId);if(l)if(s<.28){const c=$s(s/.28);this.getSlotTransform(l.group.position,l.group.quaternion,c*1.48)}else if(s<.64){const c=$s((s-.28)/.36);this.getSlotTransform(this.tmpPosA,this.tmpQuatA,1.48),this.getTableTransform(l.meta,this.tmpPosB,this.tmpQuatB,0),l.group.position.lerpVectors(this.tmpPosA,this.tmpPosB,c),l.group.position.y+=Math.sin(c*Math.PI)*1.05,l.group.position.z-=Math.sin(c*Math.PI)*.42,l.group.quaternion.slerpQuaternions(this.tmpQuatA,this.tmpQuatB,c)}else this.getTableTransform(l.meta,l.group.position,l.group.quaternion,0)}const r=this.cartridges.get(this.swapAnim.toId);if(r)if(s<.3){const l=$s(s/.3);this.getTableTransform(r.meta,r.group.position,r.group.quaternion,l*.12)}else if(s<.72){const l=$s((s-.3)/.42);this.getTableTransform(r.meta,this.tmpPosA,this.tmpQuatA,.12),this.getSlotTransform(this.tmpPosB,this.tmpQuatB,1.48),r.group.position.lerpVectors(this.tmpPosA,this.tmpPosB,l),r.group.position.y+=Math.sin(l*Math.PI)*1.12,r.group.position.z-=Math.sin(l*Math.PI)*.42,r.group.quaternion.slerpQuaternions(this.tmpQuatA,this.tmpQuatB,l)}else{const l=$s((s-.72)/.28);this.getSlotTransform(this.tmpPosC,r.group.quaternion,(1-l)*1.48),r.group.position.copy(this.tmpPosC)}if(s>=1){const l=this.swapAnim.onComplete;this.swapAnim=null,this.snapAllToRest(),l==null||l()}}dispose(){this.cartridges.forEach(e=>e.dispose()),this.sharedPlastic.dispose()}}const vi={width:2.46,height:3.34,depth:.08};function aS(){const t=document.createElement("canvas");t.width=512,t.height=512;const n=t.getContext("2d"),s=n.createLinearGradient(0,0,512,512);s.addColorStop(0,"#c8a377"),s.addColorStop(.5,"#bf986b"),s.addColorStop(1,"#b48d61"),n.fillStyle=s,n.fillRect(0,0,512,512);let r=8821;const a=()=>(r=r*1664525+1013904223>>>0,r/4294967296);for(let l=0;l<3200;l++){const c=a()*512,u=a()*512,d=6+a()*28,f=a()>.45;n.fillStyle=f?`rgba(88, 60, 32, ${.04+a()*.07})`:`rgba(240, 218, 188, ${.04+a()*.06})`,n.fillRect(c,u,1.5,d)}const o=new Un(t);return o.colorSpace=Gt,o.anisotropy=8,o.needsUpdate=!0,o}function oS(){const t=document.createElement("canvas");t.width=1280,t.height=1696;const n=t.getContext("2d");n.fillStyle="#fcfbf8",n.fillRect(0,0,1280,1696);let s=3109;const r=()=>(s=s*1664525+1013904223>>>0,s/4294967296);for(let g=0;g<4500;g++)n.fillStyle=r()>.5?"rgba(0,0,0,0.012)":"rgba(180,170,150,0.018)",n.fillRect(r()*1280,r()*1696,2,2);const a=n.createLinearGradient(0,0,0,118);a.addColorStop(0,"rgba(20, 24, 30, 0.10)"),a.addColorStop(1,"rgba(20, 24, 30, 0.0)"),n.fillStyle=a,n.fillRect(360,0,560,118);const o=96,l=1280-o*2;let c=148;n.fillStyle="#111318",n.font='800 76px "Helvetica Neue", Arial, sans-serif',n.textAlign="left",n.fillText("Tai Tong",o,c),n.fillStyle="#4b5563",n.font='500 22px "Helvetica Neue", Arial, sans-serif',n.textAlign="right",n.fillText("Toronto, Canada",1280-o,c-34),n.fillStyle="#1d4ed8",n.fillText("linkedin.com/in/tairtong/",1280-o,c-6),n.fillText("github.com/thebigbluebox",1280-o,c+22),c+=38,n.fillStyle="#181b20",n.fillRect(o,c,l,3),c+=38;const u=g=>{n.textAlign="left",n.fillStyle="#111318",n.font='800 24px "Helvetica Neue", Arial, sans-serif',n.fillText(g.toUpperCase(),o,c),n.fillStyle="#d1d5db",n.fillRect(o,c+9,l,2),c+=34},d=(g,v,m,_,y,T)=>{n.font=_,n.fillStyle=y,n.textAlign="left";const M=g.split(" ");let w="";for(const A of M){const x=w?`${w} ${A}`:A;n.measureText(x).width>m&&w?(n.fillText(w,v,c),c+=T,w=A):w=x}w&&(n.fillText(w,v,c),c+=T)},f=(g,v,m,_)=>{n.textAlign="left",n.fillStyle="#111318",n.font='700 25px "Helvetica Neue", Arial, sans-serif',n.fillText(`${g}, ${v}`,o,c),n.textAlign="right",n.fillStyle="#6b7280",n.font='500 20px "Helvetica Neue", Arial, sans-serif',n.fillText(m,1280-o,c),c+=28;for(const y of _)n.textAlign="left",n.fillStyle="#374151",n.font='700 20px "Helvetica Neue", Arial, sans-serif',n.fillText("•",o+6,c),d(y,o+26,l-26,'400 20px "Helvetica Neue", Arial, sans-serif',"#2b303a",26);c+=14};u("Summary"),d("Technical Lead and Full Stack Engineer with 8+ years building and operating production platforms. Experienced scaling teams, owning cloud infrastructure (AWS/Docker/ECS), and shipping high-impact products in fast-moving startup environments.",o,l,'400 21px "Helvetica Neue", Arial, sans-serif',"#2b303a",29),c+=16,u("Experience"),f("Team Lead","Clutch Technologies","Jan 2024 – Present",["Lead and mentor a team of 6 engineers, owning technical direction, execution, and delivery for customer-facing products and internal tooling.","Launched the Wholesale Sales Platform, enabling dealers to submit offers and close transactions directly within clutch.ca.","Architected Returns & Exchanges workflows inside the core order/receipt system across critical revenue paths.","Implemented agentic, full-cycle E2E test generation from the ground up, accelerating release velocity and deployment confidence."]),f("Senior Full Stack & DevOps","Clutch Technologies","Oct 2023 – Jan 2024",["Owned AWS cloud platform and observability strategy for clutch.ca and containerized CI/CD workflows with safe rollbacks.","Built License-to-VIN service using Lambda + S3 events with automated imports; engineered pfSense, Arista MLAG, and UniFi PoE infrastructure for 300+ employees."]),f("Web3 Founding Engineer","Staging Labs","Jan 2023 – Jun 2023",["Launched Beta 1 consumer crypto portal in TypeScript, React, and Node.js; implemented NFT support services in Go.","Architected full AWS stack (ECS, ECR, RDS, Route53, EC2) and automated CI/CD pipelines."]),f("Software Technical Lead","HelpWear","May 2021 – Dec 2022",["Led modernization of physician portal from monolith to containerized AWS services; reduced ECG storage costs 80% via Parquet + Snappy."]),f("Software Developer","Ceridian Dayforce","Sep 2018 – May 2021",["Developed core enterprise Candidate Management features and resolved complex performance bottlenecks across large datasets."]),f("Full Stack Developer","PointClickCare","May 2017 – Aug 2018",["Built full-stack features for document e-signing product and introduced Selenium automated testing."]),u("Education"),n.textAlign="left",n.fillStyle="#111318",n.font='700 22px "Helvetica Neue", Arial, sans-serif',n.fillText("McMaster University",o,c),n.fillStyle="#4b5563",n.font='400 21px "Helvetica Neue", Arial, sans-serif',n.fillText(" — Hamilton, Ontario · Computer Science BSc, 2016",o+216,c),n.fillStyle="#9ca3af",n.font='600 17px "Helvetica Neue", Arial, sans-serif',n.textAlign="center",n.fillText("CLICK CLIPBOARD TO OPEN FULL PDF RESUME",1280/2,1654);const p=new Un(t);return p.colorSpace=Gt,p.anisotropy=16,p.needsUpdate=!0,p}function Ro(i,e,t){const n=i/2,s=e/2,r=new Us;return r.moveTo(-n+t,s),r.lineTo(n-t,s),r.quadraticCurveTo(n,s,n,s-t),r.lineTo(n,-s+t),r.quadraticCurveTo(n,-s,n-t,-s),r.lineTo(-n+t,-s),r.quadraticCurveTo(-n,-s,-n,-s+t),r.lineTo(-n,s-t),r.quadraticCurveTo(-n,s,-n+t,s),r}class lS{constructor(){H(this,"group",new sn);H(this,"hitMeshes",[]);H(this,"disposables",[]);H(this,"state","hidden");H(this,"animElapsed",0);H(this,"animDuration",.95);H(this,"hiddenX",8.4);H(this,"restX",2.42);H(this,"restZ",.14);H(this,"restRotY",-.06);H(this,"startRotY",.14);H(this,"prevX",8.4);H(this,"onSlideComplete");this.group.name="ResumeClipboard";const{width:e,height:t,depth:n}=vi,s=aS(),r=oS();this.disposables.push(s,r);const a=new Lt({map:s,roughness:.78,metalness:.03}),o=new Lt({map:r,roughness:.86,metalness:0}),l=new Lt({color:16052971,roughness:.9,metalness:0}),c=new Lt({color:14278116,roughness:.24,metalness:.88}),u=new Lt({color:4936028,roughness:.42,metalness:.72});this.disposables.push(a,o,l,c,u);const d=new sn;d.rotation.x=-Math.PI/2,this.group.add(d);const f=.016,p=Ro(e-f*2,t-f*2,.14),g=new en(p,{depth:n-f*2,bevelEnabled:!0,bevelSize:f,bevelThickness:f,bevelSegments:3,curveSegments:12});g.center();const v=new Re(g,a);v.castShadow=!0,v.receiveShadow=!0,v.userData.clipboard=!0,d.add(v),this.hitMeshes.push(v),this.disposables.push(g);const m=n/2,_=new kt(2.14,2.84,.012),y=new Re(_,l);y.position.set(.018,-.1,m+.008),y.rotation.z=.016,y.castShadow=!0,y.receiveShadow=!0,d.add(y),this.disposables.push(_);const T=2.14,M=2.84,w=new vn(T,M,14,18),A=w.attributes.position;for(let J=0;J<A.count;J++){const ee=A.getX(J),Ee=A.getY(J),Ue=(ee+T/2)/T,j=(M/2-Ee)/M,ve=Math.max(0,(Ue-.55)/.45)*Math.max(0,(j-.62)/.38),we=ve*ve*.032;A.setZ(J,we)}w.computeVertexNormals();const x=new Re(w,o);x.position.set(0,-.09,m+.017),x.castShadow=!0,x.receiveShadow=!0,x.userData.clipboard=!0,d.add(x),this.hitMeshes.push(x),this.disposables.push(w);const E=new sn;E.position.set(0,t/2-.2,m+.016),d.add(E);const D=Ro(.96,.28,.04),P=new en(D,{depth:.018,bevelEnabled:!0,bevelSize:.005,bevelThickness:.005,bevelSegments:2});P.center();const I=new Re(P,c);I.position.set(0,.03,.012),I.castShadow=!0,I.userData.clipboard=!0,E.add(I);const F=new bn(.028,.028,.024,16);for(const J of[-.36,.36]){const ee=new Re(F,u);ee.rotation.x=Math.PI/2,ee.position.set(J,.03,.018),E.add(ee)}const W=new bn(.034,.034,.52,16),C=new Re(W,u);C.rotation.z=Math.PI/2,C.position.set(0,.04,.048),C.castShadow=!0,E.add(C);const k=Ro(.88,.24,.035),X=new en(k,{depth:.02,bevelEnabled:!0,bevelSize:.006,bevelThickness:.006,bevelSegments:2});X.center();const B=new Re(X,c);B.position.set(0,-.14,.028),B.rotation.x=.14,B.castShadow=!0,B.userData.clipboard=!0,E.add(B);const se=new Fa(.11,.018,10,24,Math.PI),q=new Re(se,c);q.position.set(0,.14,.045),q.rotation.x=-.25,q.castShadow=!0,E.add(q),this.disposables.push(P,F,W,X,se),this.group.position.set(this.hiddenX,n/2+.004,this.restZ),this.group.rotation.y=this.startRotY,this.group.visible=!1}isPresented(){return this.state==="presented"||this.state==="sliding_in"}slideIn(e){if(this.state==="presented"||this.state==="sliding_in"){e==null||e();return}this.group.visible=!0,this.state="sliding_in",this.animElapsed=0,this.animDuration=.88,this.prevX=this.hiddenX,this.group.position.set(this.hiddenX,vi.depth/2+.004,this.restZ),this.group.rotation.y=this.startRotY,this.onSlideComplete=e}snapPresented(){this.group.visible=!0,this.state="presented",this.group.position.set(this.restX,vi.depth/2+.004,this.restZ),this.group.rotation.y=this.restRotY,this.prevX=this.restX}retract(){this.state!=="hidden"&&(this.state="sliding_out",this.animElapsed=0,this.animDuration=.55)}update(e){if(this.state==="sliding_in"){this.animElapsed+=e;const t=Math.min(1,this.animElapsed/this.animDuration),n=1-Math.pow(1-t,4.2),s=this.hiddenX+(this.restX-this.hiddenX)*n,r=e>1e-4?(s-this.prevX)/e:0;this.prevX=s;const a=this.startRotY+(this.restRotY-this.startRotY)*n;if(this.group.position.set(s,vi.depth/2+.004,this.restZ),this.group.rotation.y=a,t>=1){this.state="presented";const o=this.onSlideComplete;this.onSlideComplete=void 0,o==null||o()}return{leadingLeftX:s-vi.width/2,centerX:s,centerZ:this.restZ,halfW:vi.width/2,halfH:vi.height/2,velX:r}}if(this.state==="sliding_out"){this.animElapsed+=e;const t=Math.min(1,this.animElapsed/this.animDuration),n=t*t*t,s=this.restX+(this.hiddenX-this.restX)*n;this.group.position.set(s,vi.depth/2+.004,this.restZ),t>=1&&(this.state="hidden",this.group.visible=!1)}return null}dispose(){this.disposables.forEach(e=>e.dispose())}}const Co={table:{pos:new U(0,5.75,4.35),target:new U(0,.14,.06)},focus:{pos:new U(0,3.55,.96),target:new U(0,.26,-.22)},inspect:{pos:new U(3.35,3.05,3.35),target:new U(0,.22,-.02)},resume:{pos:new U(2.38,6.1,1.48),target:new U(2.38,.08,.16)}};function cS(i){const e=new Sr(i),t=new ku;t.background=new at(16053752);const n=new Wi({color:16777215}),s=new Wi({color:16775406}),r=new Wi({color:15594239}),a=new Re(new vn(14,14),n);a.position.set(0,8,0),a.rotation.x=Math.PI/2,t.add(a);const o=new Re(new vn(10,8),s);o.position.set(-9,4,2),o.rotation.y=Math.PI/2,t.add(o);const l=new Re(new vn(10,8),r);l.position.set(9,4,-2),l.rotation.y=-Math.PI/2,t.add(l);const c=e.fromScene(t,.04);return e.dispose(),a.geometry.dispose(),o.geometry.dispose(),l.geometry.dispose(),n.dispose(),s.dispose(),r.dispose(),c.texture}class hS{constructor(e,t,n){H(this,"renderer");H(this,"scene");H(this,"camera");H(this,"controls");H(this,"display");H(this,"gameboy");H(this,"rack");H(this,"clipboard");H(this,"container");H(this,"callbacks");H(this,"raycaster",new Fm);H(this,"pointer",new re);H(this,"activePointerButton",null);H(this,"activePointerId",null);H(this,"cameraLerp",null);H(this,"currentPreset","table");H(this,"envTexture");H(this,"tableTex");H(this,"resizeObserver");H(this,"pressedButtonsRef",new Set);H(this,"cleanupPointer",()=>{});this.container=e,this.callbacks=n,this.renderer=new Dv({antialias:!0,powerPreference:"high-performance",alpha:!1}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(e.clientWidth||window.innerWidth,e.clientHeight||window.innerHeight),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=gu,this.renderer.toneMapping=ql,this.renderer.toneMappingExposure=1.04,this.renderer.outputColorSpace=Gt,e.appendChild(this.renderer.domElement),this.scene=new ku,this.scene.background=new at(15987958),this.scene.fog=new sc(15987958,13.5,29),this.envTexture=cS(this.renderer),this.scene.environment=this.envTexture,this.scene.environmentIntensity=.52;const s=(e.clientWidth||window.innerWidth)/Math.max(1,e.clientHeight||window.innerHeight);this.camera=new Cn(34,s,.1,60),this.camera.position.copy(Co.table.pos),this.controls=new Nv(this.camera,this.renderer.domElement),this.controls.target.copy(Co.table.target),this.controls.enableDamping=!0,this.controls.dampingFactor=.075,this.controls.minDistance=2,this.controls.maxDistance=10.5,this.controls.maxPolarAngle=Math.PI*.445,this.controls.minPolarAngle=.08,this.controls.enablePan=!1,this.controls.addEventListener("start",()=>{this.cameraLerp=null}),this.controls.update();const r=new Im(16777215,15001582,1.05);this.scene.add(r);const a=new Eo(16776697,1.38);a.position.set(-2.8,7.6,3.2),a.castShadow=!0,a.shadow.mapSize.width=2048,a.shadow.mapSize.height=2048,a.shadow.camera.near=1,a.shadow.camera.far=16;const o=5.8;a.shadow.camera.left=-o,a.shadow.camera.right=o,a.shadow.camera.top=o,a.shadow.camera.bottom=-o,a.shadow.bias=-35e-5,a.shadow.normalBias=.014,a.shadow.radius=4.2,this.scene.add(a);const l=new Eo(15922943,.48);l.position.set(4.5,4.2,-2.2),this.scene.add(l);const c=new Eo(16777215,.35);c.position.set(0,3.2,-5),this.scene.add(c),this.tableTex=$v();const u=new Lt({color:16777215,map:this.tableTex,roughness:.93,metalness:0}),d=new vn(44,44),f=new Re(d,u);f.rotation.x=-Math.PI/2,f.position.y=0,f.receiveShadow=!0,f.name="WhiteMatteTable",this.scene.add(f);const p=new uc(3.75,3.77,96),g=new Wi({color:14935788,transparent:!0,opacity:.55,side:zn}),v=new Re(p,g);v.rotation.x=-Math.PI/2,v.position.set(0,.001,.04),this.scene.add(v),this.display=jv(),this.gameboy=nS(this.display),this.gameboy.group.rotation.x=-Math.PI/2,this.gameboy.group.position.set(0,_d.depth/2+.004,.06),this.scene.add(this.gameboy.group),this.gameboy.group.updateMatrixWorld(!0),this.rack=new rS(this.gameboy.cartridgeSlotAnchor,t),this.scene.add(this.rack.group),this.clipboard=new lS,this.scene.add(this.clipboard.group),this.bindPointerEvents(),this.resizeObserver=new ResizeObserver(()=>this.handleResize()),this.resizeObserver.observe(this.container),this.setCameraPreset("table",!0)}setPressedButtonsRef(e){this.pressedButtonsRef=e}getCameraPreset(){return this.currentPreset}presentResumeClipboard(e=!0){if(!e){this.clipboard.snapPresented(),this.rack.snapJostledForClipboard();return}this.currentPreset==="focus"&&this.setCameraPreset("table"),this.clipboard.slideIn(()=>{var t,n;this.setCameraPreset("resume"),(n=(t=this.callbacks).onCameraPresetChange)==null||n.call(t,"resume")})}retractResumeClipboard(){var e,t;this.clipboard.retract(),this.rack.resetTablePositions(),this.currentPreset==="resume"&&(this.setCameraPreset("table"),(t=(e=this.callbacks).onCameraPresetChange)==null||t.call(e,"table"))}setCameraPreset(e,t=!1){this.currentPreset=e;const n=Co[e],s=this.camera.aspect,r=s<1?(1-s)*2.4:0,a=n.pos.clone();if(e==="table"?(a.y+=r*.9,a.z+=r*.65):(e==="focus"||e==="resume")&&(a.y+=r*.65),t){this.camera.position.copy(a),this.controls.target.copy(n.target),this.controls.update(),this.cameraLerp=null;return}this.cameraLerp={startPos:this.camera.position.clone(),endPos:a,startTarget:this.controls.target.clone(),endTarget:n.target.clone(),elapsed:0,duration:e==="resume"?.92:.58}}handleResize(){const e=this.container.clientWidth||window.innerWidth,t=Math.max(1,this.container.clientHeight||window.innerHeight);this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t)}updateRayFromEvent(e){const t=this.renderer.domElement.getBoundingClientRect();this.pointer.x=(e.clientX-t.left)/t.width*2-1,this.pointer.y=-((e.clientY-t.top)/t.height)*2+1,this.raycaster.setFromCamera(this.pointer,this.camera)}bindPointerEvents(){const e=this.renderer.domElement,t=r=>{var l,c,u,d,f,p,g,v;if(this.activePointerButton)return;if(this.updateRayFromEvent(r),this.raycaster.intersectObjects(this.gameboy.interactiveMeshes,!1).length>0){e.style.cursor="pointer",this.rack.setHovered(null),this.callbacks.onCartridgeHover(null,r.clientX,r.clientY),(c=(l=this.callbacks).onClipboardHover)==null||c.call(l,!1,r.clientX,r.clientY);return}if(this.clipboard.isPresented()&&this.raycaster.intersectObjects(this.clipboard.hitMeshes,!1).length>0){e.style.cursor="pointer",this.rack.setHovered(null),this.callbacks.onCartridgeHover(null,r.clientX,r.clientY),(d=(u=this.callbacks).onClipboardHover)==null||d.call(u,!0,r.clientX,r.clientY);return}const o=this.raycaster.intersectObjects(this.rack.hitMeshes,!1);if(o.length>0){const m=o[0].object.userData.cartridgeId;if(m&&m!==this.rack.getActiveId()){e.style.cursor="pointer",this.rack.setHovered(m),this.callbacks.onCartridgeHover(m,r.clientX,r.clientY),(p=(f=this.callbacks).onClipboardHover)==null||p.call(f,!1,r.clientX,r.clientY);return}}e.style.cursor="grab",this.rack.setHovered(null),this.callbacks.onCartridgeHover(null,r.clientX,r.clientY),(v=(g=this.callbacks).onClipboardHover)==null||v.call(g,!1,r.clientX,r.clientY)},n=r=>{var l,c,u;if(r.button!==0)return;this.updateRayFromEvent(r);const a=this.raycaster.intersectObjects(this.gameboy.interactiveMeshes,!1);if(a.length>0){const d=a[0].object,f=d.userData.button,p=d.userData.control;if(f){this.controls.enabled=!1,this.activePointerButton=f,this.activePointerId=r.pointerId,(l=e.setPointerCapture)==null||l.call(e,r.pointerId),this.callbacks.onButtonPress(f);return}if(p){this.callbacks.onControlClick(p);return}}if(this.clipboard.isPresented()&&this.raycaster.intersectObjects(this.clipboard.hitMeshes,!1).length>0){(u=(c=this.callbacks).onClipboardClick)==null||u.call(c);return}const o=this.raycaster.intersectObjects(this.rack.hitMeshes,!1);if(o.length>0){const d=o[0].object.userData.cartridgeId;if(d){this.callbacks.onCartridgeClick(d);return}}},s=r=>{if(this.activePointerButton&&(this.activePointerId===null||r.pointerId===this.activePointerId)){const a=this.activePointerButton;this.activePointerButton=null,this.activePointerId=null,this.controls.enabled=!0,this.callbacks.onButtonRelease(a)}};e.addEventListener("pointermove",t),e.addEventListener("pointerdown",n),window.addEventListener("pointerup",s),window.addEventListener("pointercancel",s),this.cleanupPointer=()=>{e.removeEventListener("pointermove",t),e.removeEventListener("pointerdown",n),window.removeEventListener("pointerup",s),window.removeEventListener("pointercancel",s)}}render(e,t){if(this.cameraLerp){this.cameraLerp.elapsed+=e;const s=Math.min(1,this.cameraLerp.elapsed/this.cameraLerp.duration),r=1-Math.pow(1-s,3);this.camera.position.lerpVectors(this.cameraLerp.startPos,this.cameraLerp.endPos,r),this.controls.target.lerpVectors(this.cameraLerp.startTarget,this.cameraLerp.endTarget,r),s>=1&&(this.cameraLerp=null)}this.controls.update(),this.gameboy.updateButtonAnimations(this.pressedButtonsRef,e);const n=this.clipboard.update(e);n&&this.rack.applyClipboardImpact(n,()=>{var s,r;(r=(s=this.callbacks).onCartridgeJostle)==null||r.call(s)}),this.rack.update(e),this.display.material.uniforms.uTime.value=t,this.renderer.render(this.scene,this.camera)}dispose(){this.cleanupPointer(),this.resizeObserver.disconnect(),this.controls.dispose(),this.display.dispose(),this.gameboy.dispose(),this.rack.dispose(),this.clipboard.dispose(),this.envTexture.dispose(),this.tableTex.dispose(),this.renderer.dispose(),this.renderer.domElement.remove()}}const Wh=[[0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,1],[1,0,0,0,0,1,1,1],[0,1,1,1,1,1,1,0]],uS=4194304,xd=44100,Xh=uS/xd,aa=8192;class dS{constructor(){H(this,"regs",new Uint8Array(48));H(this,"audioCtx",null);H(this,"scriptNode",null);H(this,"gainNode",null);H(this,"ringL",new Float32Array(aa));H(this,"ringR",new Float32Array(aa));H(this,"writePtr",0);H(this,"readPtr",0);H(this,"muted",!1);H(this,"frameSeqCycles",0);H(this,"frameSeqStep",0);H(this,"sampleCycleAcc",0);H(this,"ch1On",!1);H(this,"ch1Freq",0);H(this,"ch1Timer",0);H(this,"ch1DutyPos",0);H(this,"ch1Len",0);H(this,"ch1Vol",0);H(this,"ch1EnvTimer",0);H(this,"ch1SweepTimer",0);H(this,"ch1SweepShadow",0);H(this,"ch1SweepEnabled",!1);H(this,"ch2On",!1);H(this,"ch2Freq",0);H(this,"ch2Timer",0);H(this,"ch2DutyPos",0);H(this,"ch2Len",0);H(this,"ch2Vol",0);H(this,"ch2EnvTimer",0);H(this,"ch3On",!1);H(this,"ch3Timer",0);H(this,"ch3Pos",0);H(this,"ch3Len",0);H(this,"ch4On",!1);H(this,"ch4Timer",0);H(this,"ch4Lfsr",32767);H(this,"ch4Len",0);H(this,"ch4Vol",0);H(this,"ch4EnvTimer",0)}reset(){this.regs.fill(0),this.regs[22]=241,this.regs[20]=119,this.regs[21]=243,this.ch1On=!1,this.ch2On=!1,this.ch3On=!1,this.ch4On=!1,this.frameSeqCycles=0,this.frameSeqStep=0,this.sampleCycleAcc=0,this.writePtr=0,this.readPtr=0}setMuted(e){this.muted=e,this.gainNode&&(this.gainNode.gain.value=e?0:.22)}isMuted(){return this.muted}ensureAudioUnlocked(){if(typeof window>"u")return;const e=window.AudioContext||window.webkitAudioContext;if(e){if(!this.audioCtx)try{this.audioCtx=new e({sampleRate:xd}),this.gainNode=this.audioCtx.createGain(),this.gainNode.gain.value=this.muted?0:.22,this.gainNode.connect(this.audioCtx.destination),this.scriptNode=this.audioCtx.createScriptProcessor(1024,0,2),this.scriptNode.onaudioprocess=t=>{const n=t.outputBuffer.getChannelData(0),s=t.outputBuffer.getChannelData(1),r=n.length;for(let a=0;a<r;a++)this.readPtr!==this.writePtr?(n[a]=this.ringL[this.readPtr],s[a]=this.ringR[this.readPtr],this.readPtr=this.readPtr+1&aa-1):(n[a]=0,s[a]=0)},this.scriptNode.connect(this.gainNode)}catch{this.audioCtx=null}this.audioCtx&&this.audioCtx.state==="suspended"&&this.audioCtx.resume().catch(()=>{})}}playBootChime(){if(this.muted||(this.ensureAudioUnlocked(),!this.audioCtx||this.audioCtx.state!=="running"))return;const e=this.audioCtx.currentTime,t=this.audioCtx.createOscillator(),n=this.audioCtx.createGain();t.type="square",t.frequency.setValueAtTime(1046.5,e),t.frequency.setValueAtTime(2093,e+.085),n.gain.setValueAtTime(.001,e),n.gain.linearRampToValueAtTime(.09,e+.01),n.gain.exponentialRampToValueAtTime(8e-4,e+.52),t.connect(n),n.connect(this.audioCtx.destination),t.start(e),t.stop(e+.55)}playCartridgeClick(e=!0){if(this.muted||(this.ensureAudioUnlocked(),!this.audioCtx||this.audioCtx.state!=="running"))return;const t=this.audioCtx.currentTime,n=this.audioCtx.createOscillator(),s=this.audioCtx.createGain();n.type="triangle",n.frequency.setValueAtTime(e?240:170,t),n.frequency.exponentialRampToValueAtTime(e?75:55,t+.045),s.gain.setValueAtTime(.14,t),s.gain.exponentialRampToValueAtTime(.001,t+.05),n.connect(s),s.connect(this.audioCtx.destination),n.start(t),n.stop(t+.055)}readReg(e){const t=e-65296;return t<0||t>=48?255:e===65318?this.regs[22]&128|112|(this.ch1On?1:0)|(this.ch2On?2:0)|(this.ch3On?4:0)|(this.ch4On?8:0):this.regs[t]}writeReg(e,t){const n=e-65296;if(!(n<0||n>=48)){if(e===65318){const s=(this.regs[22]&128)!==0,r=(t&128)!==0;if(this.regs[22]=t&128,s&&!r){for(let a=0;a<22;a++)this.regs[a]=0;this.ch1On=this.ch2On=this.ch3On=this.ch4On=!1}return}if(e>=65328){this.regs[n]=t;return}if(this.regs[22]&128)switch(this.regs[n]=t,e){case 65297:this.ch1Len=64-(t&63);break;case 65298:t&248||(this.ch1On=!1);break;case 65300:this.ch1Freq=(t&7)<<8|this.regs[3],t&128&&this.triggerCh1();break;case 65299:this.ch1Freq=(this.regs[4]&7)<<8|t;break;case 65302:this.ch2Len=64-(t&63);break;case 65303:t&248||(this.ch2On=!1);break;case 65304:this.ch2Freq=(this.regs[9]&7)<<8|t;break;case 65305:this.ch2Freq=(t&7)<<8|this.regs[8],t&128&&this.triggerCh2();break;case 65306:t&128||(this.ch3On=!1);break;case 65307:this.ch3Len=256-t;break;case 65310:t&128&&this.triggerCh3();break;case 65312:this.ch4Len=64-(t&63);break;case 65313:t&248||(this.ch4On=!1);break;case 65315:t&128&&this.triggerCh4();break}}}triggerCh1(){this.ch1On=(this.regs[2]&248)!==0,this.ch1Len===0&&(this.ch1Len=64),this.ch1Freq=(this.regs[4]&7)<<8|this.regs[3],this.ch1Timer=(2048-this.ch1Freq)*4,this.ch1Vol=this.regs[2]>>4&15,this.ch1EnvTimer=this.regs[2]&7;const e=this.regs[0]>>4&7,t=this.regs[0]&7;this.ch1SweepShadow=this.ch1Freq,this.ch1SweepTimer=e||8,this.ch1SweepEnabled=e>0||t>0}triggerCh2(){this.ch2On=(this.regs[7]&248)!==0,this.ch2Len===0&&(this.ch2Len=64),this.ch2Freq=(this.regs[9]&7)<<8|this.regs[8],this.ch2Timer=(2048-this.ch2Freq)*4,this.ch2Vol=this.regs[7]>>4&15,this.ch2EnvTimer=this.regs[7]&7}triggerCh3(){this.ch3On=(this.regs[10]&128)!==0,this.ch3Len===0&&(this.ch3Len=256);const e=(this.regs[14]&7)<<8|this.regs[13];this.ch3Timer=(2048-e)*2,this.ch3Pos=0}triggerCh4(){this.ch4On=(this.regs[17]&248)!==0,this.ch4Len===0&&(this.ch4Len=64),this.ch4Vol=this.regs[17]>>4&15,this.ch4EnvTimer=this.regs[17]&7,this.ch4Lfsr=32767,this.ch4Timer=this.noisePeriod()}noisePeriod(){const e=this.regs[18]&7,t=this.regs[18]>>4&15;return(e===0?8:e*16)<<t}step(e){if(this.regs[22]&128){for(this.frameSeqCycles+=e;this.frameSeqCycles>=8192;)this.frameSeqCycles-=8192,this.clockFrameSequencer();if(!(!this.audioCtx||this.muted)){if(this.ch1On)for(this.ch1Timer-=e;this.ch1Timer<=0;)this.ch1Timer+=Math.max(4,(2048-this.ch1Freq)*4),this.ch1DutyPos=this.ch1DutyPos+1&7;if(this.ch2On)for(this.ch2Timer-=e;this.ch2Timer<=0;)this.ch2Timer+=Math.max(4,(2048-this.ch2Freq)*4),this.ch2DutyPos=this.ch2DutyPos+1&7;if(this.ch3On){this.ch3Timer-=e;const t=(this.regs[14]&7)<<8|this.regs[13],n=Math.max(2,(2048-t)*2);for(;this.ch3Timer<=0;)this.ch3Timer+=n,this.ch3Pos=this.ch3Pos+1&31}if(this.ch4On){this.ch4Timer-=e;const t=Math.max(8,this.noisePeriod());for(;this.ch4Timer<=0;){this.ch4Timer+=t;const n=this.ch4Lfsr&1^this.ch4Lfsr>>1&1;this.ch4Lfsr=this.ch4Lfsr>>1|n<<14,this.regs[18]&8&&(this.ch4Lfsr=this.ch4Lfsr&-65|n<<6)}}for(this.sampleCycleAcc+=e;this.sampleCycleAcc>=Xh;)this.sampleCycleAcc-=Xh,this.pushSample()}}}clockFrameSequencer(){const e=this.frameSeqStep;if(e&1||(this.regs[4]&64&&this.ch1Len>0&&--this.ch1Len===0&&(this.ch1On=!1),this.regs[9]&64&&this.ch2Len>0&&--this.ch2Len===0&&(this.ch2On=!1),this.regs[14]&64&&this.ch3Len>0&&--this.ch3Len===0&&(this.ch3On=!1),this.regs[19]&64&&this.ch4Len>0&&--this.ch4Len===0&&(this.ch4On=!1)),(e===2||e===6)&&this.ch1SweepEnabled&&--this.ch1SweepTimer<=0){const t=this.regs[0]>>4&7,n=this.regs[0]&7;if(this.ch1SweepTimer=t||8,t>0&&n>0){const s=this.ch1SweepShadow>>n,r=this.regs[0]&8?this.ch1SweepShadow-s:this.ch1SweepShadow+s;r>2047?this.ch1On=!1:r>=0&&(this.ch1SweepShadow=r,this.ch1Freq=r,this.regs[3]=r&255,this.regs[4]=this.regs[4]&248|r>>8&7)}}if(e===7){const t=this.regs[2]&7;t>0&&--this.ch1EnvTimer<=0&&(this.ch1EnvTimer=t,this.regs[2]&8?this.ch1Vol<15&&this.ch1Vol++:this.ch1Vol>0&&this.ch1Vol--);const n=this.regs[7]&7;n>0&&--this.ch2EnvTimer<=0&&(this.ch2EnvTimer=n,this.regs[7]&8?this.ch2Vol<15&&this.ch2Vol++:this.ch2Vol>0&&this.ch2Vol--);const s=this.regs[17]&7;s>0&&--this.ch4EnvTimer<=0&&(this.ch4EnvTimer=s,this.regs[17]&8?this.ch4Vol<15&&this.ch4Vol++:this.ch4Vol>0&&this.ch4Vol--)}this.frameSeqStep=e+1&7}pushSample(){let e=0;if(this.ch1On){const d=this.regs[1]>>6&3;e=(Wh[d][this.ch1DutyPos]?1:-1)*(this.ch1Vol/15)}let t=0;if(this.ch2On){const d=this.regs[6]>>6&3;t=(Wh[d][this.ch2DutyPos]?1:-1)*(this.ch2Vol/15)}let n=0;if(this.ch3On){const d=this.regs[12]>>5&3;if(d!==0){const f=this.regs[32+(this.ch3Pos>>1)];n=((this.ch3Pos&1?f&15:f>>4&15)>>d-1)/7.5-1}}let s=0;this.ch4On&&(s=((this.ch4Lfsr&1)===0?1:-1)*(this.ch4Vol/15));const r=this.regs[21];let a=0,o=0;r&16&&(a+=e),r&32&&(a+=t),r&64&&(a+=n),r&128&&(a+=s),r&1&&(o+=e),r&2&&(o+=t),r&4&&(o+=n),r&8&&(o+=s);const l=((this.regs[20]>>4&7)+1)/8,c=((this.regs[20]&7)+1)/8,u=this.writePtr+1&aa-1;u!==this.readPtr&&(this.ringL[this.writePtr]=a*.25*l,this.ringR[this.writePtr]=o*.25*c,this.writePtr=u)}}const fS={0:"ROM ONLY",1:"MBC1",2:"MBC1+RAM",3:"MBC1+RAM+BATTERY",5:"MBC2",6:"MBC2+BATTERY",8:"ROM+RAM",9:"ROM+RAM+BATTERY",15:"MBC3+TIMER+BATTERY",16:"MBC3+TIMER+RAM+BATTERY",17:"MBC3",18:"MBC3+RAM",19:"MBC3+RAM+BATTERY",25:"MBC5",26:"MBC5+RAM",27:"MBC5+RAM+BATTERY",28:"MBC5+RUMBLE",29:"MBC5+RUMBLE+RAM",30:"MBC5+RUMBLE+RAM+BATTERY"},pS=new Set([3,6,9,15,16,19,27,30]);function mS(i){let e="";for(let u=308;u<=322&&u<i.length;u++){const d=i[u];if(d===0)break;d>=32&&d<=126&&(e+=String.fromCharCode(d))}const t=e.trim()||"UNTITLED ROM",n=i[327]??0,s=i[323]??0,r=i[328]??0,a=32768<<(r<=8?r:0),o=i[329]??0;let c=[0,2048,8192,32768,131072,65536][o]??0;return(n===5||n===6)&&(c=512),{title:t,cartridgeType:n,mbcName:fS[n]??`TYPE 0x${n.toString(16).toUpperCase()}`,romSizeBytes:Math.max(i.length,a),ramSizeBytes:c,hasBattery:pS.has(n),cgbFlag:s}}class gS{constructor(e){H(this,"header");H(this,"rom");H(this,"ram");H(this,"kind","none");H(this,"romBankCount");H(this,"ramBankCount");H(this,"ramEnabled",!1);H(this,"romBankLow",1);H(this,"romBankHigh",0);H(this,"ramBank",0);H(this,"bankingMode",0);H(this,"rtcSelect",0);H(this,"ramDirty",!1);H(this,"romBank0Offset",0);H(this,"romBankNOffset",16384);H(this,"ramBankOffset",0);this.header=mS(e);const t=Math.max(32768,e.length),n=Math.max(2,Math.ceil(t/16384));this.romBankCount=n,this.rom=new Uint8Array(n*16384),this.rom.set(e);const s=this.header.cartridgeType;s>=1&&s<=3?this.kind="mbc1":s===5||s===6?this.kind="mbc2":s>=15&&s<=19?this.kind="mbc3":s>=25&&s<=30?this.kind="mbc5":this.kind="none";const r=Math.max(this.header.ramSizeBytes,this.kind==="mbc2"?512:8192);this.ram=new Uint8Array(r),this.ramBankCount=Math.max(1,Math.floor(r/8192)),this.recomputeOffsets()}reset(){this.ramEnabled=!1,this.romBankLow=1,this.romBankHigh=0,this.ramBank=0,this.bankingMode=0,this.rtcSelect=0,this.recomputeOffsets()}recomputeOffsets(){let e=0,t=1,n=0;if(this.kind==="mbc1"){let s=this.romBankLow&31;s===0&&(s=1),t=(this.romBankHigh&3)<<5|s,this.bankingMode===1&&(e=(this.romBankHigh&3)<<5,n=this.romBankHigh&3)}else this.kind==="mbc2"?(t=this.romBankLow&15,t===0&&(t=1)):this.kind==="mbc3"?(t=this.romBankLow&127,t===0&&(t=1),n=this.ramBank&3):this.kind==="mbc5"&&(t=(this.romBankHigh&1)<<8|this.romBankLow&255,n=this.ramBank&15);e%=this.romBankCount,t%=this.romBankCount,n%=this.ramBankCount,this.romBank0Offset=e*16384,this.romBankNOffset=t*16384,this.ramBankOffset=n*8192}readRom0(e){return this.rom[this.romBank0Offset+(e&16383)]}readRomN(e){return this.rom[this.romBankNOffset+(e&16383)]}writeControl(e,t){if(this.kind!=="none"){if(this.kind==="mbc1"){e<8192?this.ramEnabled=(t&15)===10:e<16384?(this.romBankLow=t&31,this.recomputeOffsets()):e<24576?(this.romBankHigh=t&3,this.recomputeOffsets()):(this.bankingMode=t&1,this.recomputeOffsets());return}if(this.kind==="mbc2"){e<16384&&(e&256?(this.romBankLow=t&15,this.recomputeOffsets()):this.ramEnabled=(t&15)===10);return}if(this.kind==="mbc3"){e<8192?this.ramEnabled=(t&15)===10:e<16384?(this.romBankLow=t&127,this.recomputeOffsets()):e<24576&&(t<=3?(this.ramBank=t,this.rtcSelect=0,this.recomputeOffsets()):t>=8&&t<=12&&(this.rtcSelect=t));return}this.kind==="mbc5"&&(e<8192?this.ramEnabled=(t&15)===10:e<12288?(this.romBankLow=t&255,this.recomputeOffsets()):e<16384?(this.romBankHigh=t&1,this.recomputeOffsets()):e<24576&&(this.ramBank=t&15,this.recomputeOffsets()))}}readRam(e){if(!this.ramEnabled)return 255;if(this.kind==="mbc2")return 240|this.ram[e&511]&15;if(this.kind==="mbc3"&&this.rtcSelect>=8){const t=new Date;switch(this.rtcSelect){case 8:return t.getSeconds();case 9:return t.getMinutes();case 10:return t.getHours();default:return 0}}return this.header.ramSizeBytes===0&&this.kind==="none"?255:this.ram[this.ramBankOffset+(e&8191)]}writeRam(e,t){if(this.ramEnabled){if(this.kind==="mbc2"){this.ram[e&511]=t&15,this.ramDirty=!0;return}this.kind==="mbc3"&&this.rtcSelect>=8||this.header.ramSizeBytes===0&&this.kind==="none"||(this.ram[this.ramBankOffset+(e&8191)]=t,this.ramDirty=!0)}}storageKey(){const e=this.rom[333]??0;return`gb3d_sram_${this.header.title}_${e.toString(16)}`}loadSavedRam(){if(!this.header.hasBattery||typeof localStorage>"u")return!1;try{const e=localStorage.getItem(this.storageKey());if(!e)return!1;const t=atob(e),n=Math.min(t.length,this.ram.length);for(let s=0;s<n;s++)this.ram[s]=t.charCodeAt(s);return this.ramDirty=!1,!0}catch{return!1}}persistRamIfDirty(){if(!this.ramDirty||!this.header.hasBattery||typeof localStorage>"u")return!1;try{let e="";for(let t=0;t<this.ram.length;t++)e+=String.fromCharCode(this.ram[t]);return localStorage.setItem(this.storageKey(),btoa(e)),this.ramDirty=!1,!0}catch{return!1}}}class _S{constructor(){H(this,"vram",new Uint8Array(8192));H(this,"oam",new Uint8Array(160));H(this,"frameShades",new Uint8Array(160*144));H(this,"bgColorIds",new Uint8Array(160));H(this,"lineSprites",new Int32Array(10));H(this,"lcdc",145);H(this,"stat",133);H(this,"scy",0);H(this,"scx",0);H(this,"ly",0);H(this,"lyc",0);H(this,"bgp",252);H(this,"obp0",255);H(this,"obp1",255);H(this,"wy",0);H(this,"wx",0);H(this,"dotCounter",0);H(this,"mode",2);H(this,"windowLine",0);H(this,"statIrqLine",!1);H(this,"pendingInterrupts",0);H(this,"frameReady",!1)}reset(){this.vram.fill(0),this.oam.fill(0),this.frameShades.fill(0),this.lcdc=145,this.stat=133,this.scy=0,this.scx=0,this.ly=0,this.lyc=0,this.bgp=252,this.obp0=255,this.obp1=255,this.wy=0,this.wx=0,this.dotCounter=0,this.mode=2,this.windowLine=0,this.statIrqLine=!1,this.pendingInterrupts=0,this.frameReady=!1}writeLcdc(e){const t=(this.lcdc&128)!==0,n=(e&128)!==0;this.lcdc=e&255,t&&!n?(this.ly=0,this.dotCounter=0,this.mode=0,this.windowLine=0,this.stat=this.stat&252,this.frameShades.fill(0)):!t&&n&&(this.ly=0,this.dotCounter=0,this.mode=2,this.windowLine=0,this.checkLycAndStatIrq())}readStat(){return 128|this.stat&120|(this.ly===this.lyc?4:0)|this.mode&3}writeStat(e){this.stat=e&120|this.stat&7,this.checkLycAndStatIrq()}writeLyc(e){this.lyc=e&255,this.checkLycAndStatIrq()}checkLycAndStatIrq(){const e=this.ly===this.lyc;e?this.stat|=4:this.stat&=-5;const t=e&&(this.stat&64)!==0||this.mode===0&&(this.stat&8)!==0||this.mode===1&&(this.stat&16)!==0||this.mode===2&&(this.stat&32)!==0;t&&!this.statIrqLine&&(this.pendingInterrupts|=2),this.statIrqLine=t}step(e){if(this.lcdc&128)for(this.dotCounter+=e;(this.dotCounter>=456||this.updateModeWithinLine())&&this.dotCounter>=456;)this.dotCounter-=456,this.ly++,this.ly===144?(this.mode=1,this.pendingInterrupts|=1,this.frameReady=!0,this.windowLine=0,this.checkLycAndStatIrq()):this.ly>153?(this.ly=0,this.mode=2,this.windowLine=0,this.checkLycAndStatIrq()):this.ly<144?(this.mode=2,this.checkLycAndStatIrq()):this.checkLycAndStatIrq()}updateModeWithinLine(){return this.ly>=144||(this.mode===2&&this.dotCounter>=80&&(this.mode=3,this.checkLycAndStatIrq()),this.mode===3&&this.dotCounter>=252&&(this.renderScanline(this.ly),this.mode=0,this.checkLycAndStatIrq())),!1}renderScanline(e){const t=e*160,n=this.vram,s=this.frameShades,r=this.bgColorIds,a=this.lcdc,o=this.bgp;if(a&1){const d=(a&16)!==0,f=a&8?7168:6144,p=a&64?7168:6144,g=(a&32)!==0&&e>=this.wy&&this.wx<=166,v=this.wx-7,m=e+this.scy&255,_=m>>3<<5,y=(m&7)<<1,T=this.windowLine>>3<<5,M=(this.windowLine&7)<<1;let w=!1;for(let A=0;A<160;A++){let x,E,D;if(g&&A>=v){w=!0;const C=A-v;x=n[p+T+(C>>3)],E=M,D=7-(C&7)}else{const C=A+this.scx&255;x=n[f+_+(C>>3)],E=y,D=7-(C&7)}let P;d?P=(x<<4)+E:P=4096+((x<128?x:x-256)<<4)+E;const I=n[P],W=(n[P+1]>>D&1)<<1|I>>D&1;r[A]=W,s[t+A]=o>>(W<<1)&3}w&&this.windowLine++}else r.fill(0),s.fill(0,t,t+160);if(!(a&2))return;const l=a&4?16:8,c=this.oam;let u=0;for(let d=0;d<40;d++){const f=d<<2,p=c[f]-16;if(e>=p&&e<p+l&&(this.lineSprites[u++]=f,u===10))break}if(u!==0){for(let d=1;d<u;d++){const f=this.lineSprites[d],p=c[f+1];let g=d-1;for(;g>=0&&c[this.lineSprites[g]+1]>p;)this.lineSprites[g+1]=this.lineSprites[g],g--;this.lineSprites[g+1]=f}for(let d=u-1;d>=0;d--){const f=this.lineSprites[d],p=c[f]-16,g=c[f+1]-8;if(g<=-8||g>=160)continue;let v=c[f+2];const m=c[f+3],_=(m&64)!==0,y=(m&32)!==0,T=(m&128)!==0,M=m&16?this.obp1:this.obp0;let w=e-p;_&&(w=l-1-w),l===16&&(v&=254);const A=(v<<4)+(w<<1),x=n[A],E=n[A+1];for(let D=0;D<8;D++){const P=g+D;if(P<0||P>=160)continue;const I=y?D:7-D,F=(E>>I&1)<<1|x>>I&1;F!==0&&(T&&r[P]!==0||(s[t+P]=M>>(F<<1)&3))}}}}}const xS=70224,vS=[1024,16,64,256],Yt=128,zi=64,cn=32,wt=16;class SS{constructor(){H(this,"ppu",new _S);H(this,"apu",new dS);H(this,"wram",new Uint8Array(8192));H(this,"hram",new Uint8Array(127));H(this,"cart",null);H(this,"a",1);H(this,"f",176);H(this,"b",0);H(this,"c",19);H(this,"d",0);H(this,"e",216);H(this,"h",1);H(this,"l",77);H(this,"sp",65534);H(this,"pc",256);H(this,"ime",!1);H(this,"imeDelay",0);H(this,"halted",!1);H(this,"ie",0);H(this,"ifReg",225);H(this,"divCounter",0);H(this,"timaCounter",0);H(this,"tima",0);H(this,"tma",0);H(this,"tac",0);H(this,"sb",0);H(this,"sc",0);H(this,"joySelect",48);H(this,"joyDirs",15);H(this,"joyBtns",15);H(this,"lastFrameCpuMs",0);H(this,"totalFrames",0);H(this,"sramFlushFrames",0)}hasRom(){return this.cart!==null}getHeader(){var e;return((e=this.cart)==null?void 0:e.header)??null}loadRom(e){return this.cart&&this.cart.persistRamIfDirty(),this.cart=new gS(e),this.cart.loadSavedRam(),this.reset(),this.cart.header}ejectRom(){this.cart&&(this.cart.persistRamIfDirty(),this.cart=null),this.reset()}reset(){var e;this.wram.fill(0),this.hram.fill(0),this.ppu.reset(),this.apu.reset(),(e=this.cart)==null||e.reset(),this.a=1,this.f=176,this.b=0,this.c=19,this.d=0,this.e=216,this.h=1,this.l=77,this.sp=65534,this.pc=256,this.ime=!1,this.imeDelay=0,this.halted=!1,this.ie=0,this.ifReg=225,this.divCounter=43776,this.timaCounter=0,this.tima=0,this.tma=0,this.tac=0,this.joySelect=48,this.joyDirs=15,this.joyBtns=15,this.totalFrames=0}setButton(e,t){let n=!1;switch(e){case"right":n=(this.joyDirs&1)===0,this.joyDirs=t?this.joyDirs&-2:this.joyDirs|1;break;case"left":n=(this.joyDirs&2)===0,this.joyDirs=t?this.joyDirs&-3:this.joyDirs|2;break;case"up":n=(this.joyDirs&4)===0,this.joyDirs=t?this.joyDirs&-5:this.joyDirs|4;break;case"down":n=(this.joyDirs&8)===0,this.joyDirs=t?this.joyDirs&-9:this.joyDirs|8;break;case"a":n=(this.joyBtns&1)===0,this.joyBtns=t?this.joyBtns&-2:this.joyBtns|1;break;case"b":n=(this.joyBtns&2)===0,this.joyBtns=t?this.joyBtns&-3:this.joyBtns|2;break;case"select":n=(this.joyBtns&4)===0,this.joyBtns=t?this.joyBtns&-5:this.joyBtns|4;break;case"start":n=(this.joyBtns&8)===0,this.joyBtns=t?this.joyBtns&-9:this.joyBtns|8;break}t&&!n&&(this.ifReg|=16,this.halted=!1)}read8(e){const t=e&65535;return t<16384?this.cart?this.cart.readRom0(t):255:t<32768?this.cart?this.cart.readRomN(t):255:t<40960?this.ppu.vram[t&8191]:t<49152?this.cart?this.cart.readRam(t):255:t<57344?this.wram[t&8191]:t<65024?this.wram[t&8191]:t<65184?this.ppu.oam[t-65024]:t<65280?255:t<65408?this.readIO(t):t<65535?this.hram[t-65408]:this.ie}write8(e,t){var r,a;const n=e&65535,s=t&255;if(n<32768){(r=this.cart)==null||r.writeControl(n,s);return}if(n<40960){this.ppu.vram[n&8191]=s;return}if(n<49152){(a=this.cart)==null||a.writeRam(n,s);return}if(n<57344){this.wram[n&8191]=s;return}if(n<65024){this.wram[n&8191]=s;return}if(n<65184){this.ppu.oam[n-65024]=s;return}if(!(n<65280)){if(n<65408){this.writeIO(n,s);return}if(n<65535){this.hram[n-65408]=s;return}this.ie=s}}readIO(e){switch(e){case 65280:{let t=15;return this.joySelect&16||(t&=this.joyDirs),this.joySelect&32||(t&=this.joyBtns),192|this.joySelect&48|t}case 65281:return this.sb;case 65282:return this.sc|126;case 65284:return this.divCounter>>8&255;case 65285:return this.tima;case 65286:return this.tma;case 65287:return this.tac|248;case 65295:return this.ifReg|224;case 65344:return this.ppu.lcdc;case 65345:return this.ppu.readStat();case 65346:return this.ppu.scy;case 65347:return this.ppu.scx;case 65348:return this.ppu.ly;case 65349:return this.ppu.lyc;case 65351:return this.ppu.bgp;case 65352:return this.ppu.obp0;case 65353:return this.ppu.obp1;case 65354:return this.ppu.wy;case 65355:return this.ppu.wx;default:return e>=65296&&e<=65343?this.apu.readReg(e):255}}writeIO(e,t){switch(e){case 65280:this.joySelect=t&48;return;case 65281:this.sb=t;return;case 65282:this.sc=t,(t&129)===129&&(this.sc&=127);return;case 65284:this.divCounter=0;return;case 65285:this.tima=t;return;case 65286:this.tma=t;return;case 65287:this.tac=t&7;return;case 65295:this.ifReg=t&31|224;return;case 65344:this.ppu.writeLcdc(t);return;case 65345:this.ppu.writeStat(t);return;case 65346:this.ppu.scy=t;return;case 65347:this.ppu.scx=t;return;case 65348:return;case 65349:this.ppu.writeLyc(t);return;case 65350:{const n=t<<8;for(let s=0;s<160;s++)this.ppu.oam[s]=this.read8(n+s);return}case 65351:this.ppu.bgp=t;return;case 65352:this.ppu.obp0=t;return;case 65353:this.ppu.obp1=t;return;case 65354:this.ppu.wy=t;return;case 65355:this.ppu.wx=t;return;default:e>=65296&&e<=65343&&this.apu.writeReg(e,t)}}fetch8(){const e=this.read8(this.pc);return this.pc=this.pc+1&65535,e}fetch16(){const e=this.fetch8();return this.fetch8()<<8|e}push16(e){this.sp=this.sp-1&65535,this.write8(this.sp,e>>8&255),this.sp=this.sp-1&65535,this.write8(this.sp,e&255)}pop16(){const e=this.read8(this.sp);this.sp=this.sp+1&65535;const t=this.read8(this.sp);return this.sp=this.sp+1&65535,t<<8|e}runFrame(){if(!this.cart)return this.ppu.frameShades;const e=typeof performance<"u"?performance.now():0;let t=0;for(;t<xS;){const n=this.stepInstruction();t+=n,this.stepPeripherals(n)}return this.totalFrames++,++this.sramFlushFrames>=120&&(this.sramFlushFrames=0,this.cart.persistRamIfDirty()),typeof performance<"u"&&(this.lastFrameCpuMs=performance.now()-e),this.ppu.frameShades}stepPeripherals(e){if(this.divCounter=this.divCounter+e&65535,this.tac&4){this.timaCounter+=e;const t=vS[this.tac&3];for(;this.timaCounter>=t;)this.timaCounter-=t,this.tima=this.tima+1&255,this.tima===0&&(this.tima=this.tma,this.ifReg|=4)}this.ppu.step(e),this.ppu.pendingInterrupts!==0&&(this.ifReg|=this.ppu.pendingInterrupts,this.ppu.pendingInterrupts=0),this.apu.step(e)}stepInstruction(){const e=this.ie&this.ifReg&31;if(e!==0&&(this.halted=!1,this.ime)){this.ime=!1;let n=0;for(;!(e>>n&1);)n++;return this.ifReg&=~(1<<n),this.push16(this.pc),this.pc=64+(n<<3),20}if(this.halted)return 4;this.imeDelay>0&&--this.imeDelay===0&&(this.ime=!0);const t=this.fetch8();return this.execOpcode(t)}readReg8(e){switch(e){case 0:return this.b;case 1:return this.c;case 2:return this.d;case 3:return this.e;case 4:return this.h;case 5:return this.l;case 6:return this.read8(this.h<<8|this.l);default:return this.a}}writeReg8(e,t){const n=t&255;switch(e){case 0:this.b=n;break;case 1:this.c=n;break;case 2:this.d=n;break;case 3:this.e=n;break;case 4:this.h=n;break;case 5:this.l=n;break;case 6:this.write8(this.h<<8|this.l,n);break;default:this.a=n;break}}aluAdd(e){const t=this.a,n=t+e,s=n&255;this.a=s,this.f=(s===0?Yt:0)|((t&15)+(e&15)>15?cn:0)|(n>255?wt:0)}aluAdc(e){const t=this.a,n=this.f&wt?1:0,s=t+e+n,r=s&255;this.a=r,this.f=(r===0?Yt:0)|((t&15)+(e&15)+n>15?cn:0)|(s>255?wt:0)}aluSub(e){const t=this.a,n=t-e,s=n&255;this.a=s,this.f=zi|(s===0?Yt:0)|((t&15)<(e&15)?cn:0)|(n<0?wt:0)}aluSbc(e){const t=this.a,n=this.f&wt?1:0,s=t-e-n,r=s&255;this.a=r,this.f=zi|(r===0?Yt:0)|((t&15)<(e&15)+n?cn:0)|(s<0?wt:0)}aluAnd(e){this.a&=e,this.f=(this.a===0?Yt:0)|cn}aluXor(e){this.a^=e,this.f=this.a===0?Yt:0}aluOr(e){this.a|=e,this.f=this.a===0?Yt:0}aluCp(e){const t=this.a,n=t-e;this.f=zi|(n&255?0:Yt)|((t&15)<(e&15)?cn:0)|(n<0?wt:0)}inc8(e){const t=e+1&255;return this.f=this.f&wt|(t===0?Yt:0)|((e&15)===15?cn:0),t}dec8(e){const t=e-1&255;return this.f=this.f&wt|zi|(t===0?Yt:0)|(e&15?0:cn),t}addHL(e){const t=this.h<<8|this.l,n=t+e;this.h=n>>8&255,this.l=n&255,this.f=this.f&Yt|((t&4095)+(e&4095)>4095?cn:0)|(n>65535?wt:0)}addSpSigned(){const e=this.fetch8(),t=e<128?e:e-256,n=this.sp;return this.f=((n&15)+(e&15)>15?cn:0)|((n&255)+e>255?wt:0),n+t&65535}cond(e){switch(e){case 0:return(this.f&Yt)===0;case 1:return(this.f&Yt)!==0;case 2:return(this.f&wt)===0;default:return(this.f&wt)!==0}}execOpcode(e){if(e>=64&&e<=127){if(e===118)return this.halted=!0,4;const t=e>>3&7,n=e&7;return this.writeReg8(t,this.readReg8(n)),t===6||n===6?8:4}if(e>=128&&e<=191){const t=e&7,n=this.readReg8(t);switch(e>>3&7){case 0:this.aluAdd(n);break;case 1:this.aluAdc(n);break;case 2:this.aluSub(n);break;case 3:this.aluSbc(n);break;case 4:this.aluAnd(n);break;case 5:this.aluXor(n);break;case 6:this.aluOr(n);break;case 7:this.aluCp(n);break}return t===6?8:4}switch(e){case 0:return 4;case 16:return this.fetch8(),4;case 1:{const t=this.fetch16();return this.b=t>>8,this.c=t&255,12}case 17:{const t=this.fetch16();return this.d=t>>8,this.e=t&255,12}case 33:{const t=this.fetch16();return this.h=t>>8,this.l=t&255,12}case 49:return this.sp=this.fetch16(),12;case 2:return this.write8(this.b<<8|this.c,this.a),8;case 18:return this.write8(this.d<<8|this.e,this.a),8;case 34:{const t=this.h<<8|this.l;this.write8(t,this.a);const n=t+1&65535;return this.h=n>>8,this.l=n&255,8}case 50:{const t=this.h<<8|this.l;this.write8(t,this.a);const n=t-1&65535;return this.h=n>>8,this.l=n&255,8}case 10:return this.a=this.read8(this.b<<8|this.c),8;case 26:return this.a=this.read8(this.d<<8|this.e),8;case 42:{const t=this.h<<8|this.l;this.a=this.read8(t);const n=t+1&65535;return this.h=n>>8,this.l=n&255,8}case 58:{const t=this.h<<8|this.l;this.a=this.read8(t);const n=t-1&65535;return this.h=n>>8,this.l=n&255,8}case 3:{const t=(this.b<<8|this.c)+1&65535;return this.b=t>>8,this.c=t&255,8}case 19:{const t=(this.d<<8|this.e)+1&65535;return this.d=t>>8,this.e=t&255,8}case 35:{const t=(this.h<<8|this.l)+1&65535;return this.h=t>>8,this.l=t&255,8}case 51:return this.sp=this.sp+1&65535,8;case 11:{const t=(this.b<<8|this.c)-1&65535;return this.b=t>>8,this.c=t&255,8}case 27:{const t=(this.d<<8|this.e)-1&65535;return this.d=t>>8,this.e=t&255,8}case 43:{const t=(this.h<<8|this.l)-1&65535;return this.h=t>>8,this.l=t&255,8}case 59:return this.sp=this.sp-1&65535,8;case 4:return this.b=this.inc8(this.b),4;case 12:return this.c=this.inc8(this.c),4;case 20:return this.d=this.inc8(this.d),4;case 28:return this.e=this.inc8(this.e),4;case 36:return this.h=this.inc8(this.h),4;case 44:return this.l=this.inc8(this.l),4;case 52:{const t=this.h<<8|this.l;return this.write8(t,this.inc8(this.read8(t))),12}case 60:return this.a=this.inc8(this.a),4;case 5:return this.b=this.dec8(this.b),4;case 13:return this.c=this.dec8(this.c),4;case 21:return this.d=this.dec8(this.d),4;case 29:return this.e=this.dec8(this.e),4;case 37:return this.h=this.dec8(this.h),4;case 45:return this.l=this.dec8(this.l),4;case 53:{const t=this.h<<8|this.l;return this.write8(t,this.dec8(this.read8(t))),12}case 61:return this.a=this.dec8(this.a),4;case 6:return this.b=this.fetch8(),8;case 14:return this.c=this.fetch8(),8;case 22:return this.d=this.fetch8(),8;case 30:return this.e=this.fetch8(),8;case 38:return this.h=this.fetch8(),8;case 46:return this.l=this.fetch8(),8;case 54:return this.write8(this.h<<8|this.l,this.fetch8()),12;case 62:return this.a=this.fetch8(),8;case 7:{const t=this.a>>7&1;return this.a=(this.a<<1|t)&255,this.f=t?wt:0,4}case 15:{const t=this.a&1;return this.a=(this.a>>1|t<<7)&255,this.f=t?wt:0,4}case 23:{const t=this.f&wt?1:0,n=this.a>>7&1;return this.a=(this.a<<1|t)&255,this.f=n?wt:0,4}case 31:{const t=this.f&wt?1:0,n=this.a&1;return this.a=(this.a>>1|t<<7)&255,this.f=n?wt:0,4}case 8:{const t=this.fetch16();return this.write8(t,this.sp&255),this.write8(t+1&65535,this.sp>>8&255),20}case 9:return this.addHL(this.b<<8|this.c),8;case 25:return this.addHL(this.d<<8|this.e),8;case 41:return this.addHL(this.h<<8|this.l),8;case 57:return this.addHL(this.sp),8;case 24:{const t=this.fetch8(),n=t<128?t:t-256;return this.pc=this.pc+n&65535,12}case 32:case 40:case 48:case 56:{const t=this.fetch8();if(this.cond(e>>3&3)){const n=t<128?t:t-256;return this.pc=this.pc+n&65535,12}return 8}case 39:{let t=this.a,n=(this.f&wt)!==0;return this.f&zi?(n&&(t-=96),this.f&cn&&(t-=6)):((n||t>153)&&(t+=96,n=!0),(this.f&cn||(t&15)>9)&&(t+=6)),t&=255,this.a=t,this.f=this.f&zi|(t===0?Yt:0)|(n?wt:0),4}case 47:return this.a^=255,this.f=this.f&(Yt|wt)|zi|cn,4;case 55:return this.f=this.f&Yt|wt,4;case 63:return this.f=this.f&Yt|(this.f&wt?0:wt),4;case 192:case 200:case 208:case 216:return this.cond(e>>3&3)?(this.pc=this.pop16(),20):8;case 201:return this.pc=this.pop16(),16;case 217:return this.pc=this.pop16(),this.ime=!0,16;case 193:{const t=this.pop16();return this.b=t>>8,this.c=t&255,12}case 209:{const t=this.pop16();return this.d=t>>8,this.e=t&255,12}case 225:{const t=this.pop16();return this.h=t>>8,this.l=t&255,12}case 241:{const t=this.pop16();return this.a=t>>8,this.f=t&240,12}case 197:return this.push16(this.b<<8|this.c),16;case 213:return this.push16(this.d<<8|this.e),16;case 229:return this.push16(this.h<<8|this.l),16;case 245:return this.push16(this.a<<8|this.f&240),16;case 194:case 202:case 210:case 218:{const t=this.fetch16();return this.cond(e>>3&3)?(this.pc=t,16):12}case 195:return this.pc=this.fetch16(),16;case 233:return this.pc=this.h<<8|this.l,4;case 196:case 204:case 212:case 220:{const t=this.fetch16();return this.cond(e>>3&3)?(this.push16(this.pc),this.pc=t,24):12}case 205:{const t=this.fetch16();return this.push16(this.pc),this.pc=t,24}case 198:return this.aluAdd(this.fetch8()),8;case 206:return this.aluAdc(this.fetch8()),8;case 214:return this.aluSub(this.fetch8()),8;case 222:return this.aluSbc(this.fetch8()),8;case 230:return this.aluAnd(this.fetch8()),8;case 238:return this.aluXor(this.fetch8()),8;case 246:return this.aluOr(this.fetch8()),8;case 254:return this.aluCp(this.fetch8()),8;case 199:case 207:case 215:case 223:case 231:case 239:case 247:case 255:return this.push16(this.pc),this.pc=e&56,16;case 203:return this.execCB(this.fetch8());case 224:return this.write8(65280|this.fetch8(),this.a),12;case 240:return this.a=this.read8(65280|this.fetch8()),12;case 226:return this.write8(65280|this.c,this.a),8;case 242:return this.a=this.read8(65280|this.c),8;case 234:return this.write8(this.fetch16(),this.a),16;case 250:return this.a=this.read8(this.fetch16()),16;case 232:return this.sp=this.addSpSigned(),16;case 248:{const t=this.addSpSigned();return this.h=t>>8,this.l=t&255,12}case 249:return this.sp=this.h<<8|this.l,8;case 243:return this.ime=!1,this.imeDelay=0,4;case 251:return this.imeDelay=2,4;default:return 4}}execCB(e){const t=e&7,n=e>>3&7,s=e>>6;let r=this.readReg8(t);if(s===0){let a=0;switch(n){case 0:a=r>>7&1,r=(r<<1|a)&255;break;case 1:a=r&1,r=(r>>1|a<<7)&255;break;case 2:a=r>>7&1,r=(r<<1|(this.f&wt?1:0))&255;break;case 3:a=r&1,r=(r>>1|(this.f&wt?128:0))&255;break;case 4:a=r>>7&1,r=r<<1&255;break;case 5:a=r&1,r=(r>>1|r&128)&255;break;case 6:r=(r&15)<<4|r>>4,a=0;break;default:a=r&1,r=r>>1;break}return this.f=(r===0?Yt:0)|(a?wt:0),this.writeReg8(t,r),t===6?16:8}return s===1?(this.f=this.f&wt|cn|(r>>n&1?0:Yt),t===6?12:8):s===2?(this.writeReg8(t,r&~(1<<n)),t===6?16:8):(this.writeReg8(t,r|1<<n),t===6?16:8)}}function MS(){const i=new Uint8Array(32768),e=[245,240,128,60,224,128,7,240,128,203,63,224,67,241,217];for(let M=0;M<e.length;M++)i[64+M]=e[M];i[256]=0,i[257]=195,i[258]=80,i[259]=1;const t="SM83 DEMO ROM";for(let M=0;M<t.length;M++)i[308+M]=t.charCodeAt(M);i[327]=0,i[328]=0,i[329]=0;let n=0;for(let M=308;M<=332;M++)n=n-i[M]-1&255;i[333]=n;const s=768,r=(M,w)=>{const A=s+M*16;for(let x=0;x<8;x++){let E=0,D=0;const P=w[x]||"........";for(let I=0;I<8;I++){const F=P[I],W=F==="#"?3:F==="+"?2:F==="-"?1:0,C=7-I;W&1&&(E|=1<<C),W&2&&(D|=1<<C)}i[A+x*2]=E,i[A+x*2+1]=D}};r(0,["........","........","........","........","........","........","........","........"]),r(1,["-.-.-.-.","........",".-.-.-.-","........","-.-.-.-.","........",".-.-.-.-","........"]),r(2,["########","+--++--+","+--++--+","########","-++--++-","-++--++-","########","+-+-+-+-"]),r(3,["...##...","..+##+..",".-+##+-.","##+##+##","##+##+##",".-+##+-.","..+##+..","...##..."]),r(4,["...##...","..####..",".##++##.","###--###","########",".##++##.",".#....#.","#......#"]);let a=336;const o=(...M)=>{for(const w of M)i[a++]=w&255};o(243),o(62,0,224,64),o(33,0,3),o(17,0,128),o(6,80);const l=a;o(42),o(18),o(19),o(5),o(32,l-(a+2)&255),o(33,0,152),o(14,0);const c=a;o(6,32),o(121),o(254,14);const u=a;o(56,0),o(62,2);const d=a;o(24,0);const f=a;i[u+1]=f-(u+2)&255,o(254,11);const p=a;o(56,0),o(62,3);const g=a;o(24,0);const v=a;i[p+1]=v-(p+2)&255,o(62,1);const m=a;i[d+1]=m-(d+2)&255,i[g+1]=m-(g+2)&255;const _=a;o(34),o(5),o(32,_-(a+2)&255),o(12),o(121),o(254,32),o(32,c-(a+2)&255),o(33,0,254),o(6,160),o(175);const y=a;o(34),o(5),o(32,y-(a+2)&255),o(62,84,224,129),o(62,76,224,130),o(62,228,224,71),o(62,228,224,72),o(62,147,224,64),o(62,1,224,255),o(251);const T=a;return o(118),o(62,32,224,0),o(240,0),o(240,0),o(71),o(203,64),o(32,5),o(240,129,60,224,129),o(203,72),o(32,5),o(240,129,61,224,129),o(203,80),o(32,5),o(240,130,61,224,130),o(203,88),o(32,5),o(240,130,60,224,130),o(33,0,254),o(240,130,34),o(240,129,34),o(62,4,34),o(175,34),o(195,T&255,T>>8&255),i}const Po=1e3/59.7275,ht=new SS,ms=new Uint8Array(160*144),Mr=new Set;let Dt="poker",_n=!0,ai=.56,Ul=1,or=!1,Ti=0;const vd=2.35;let Sd="CASINO HOLD'EM",Md="DMG-PK",Ol=!1,va=0,lr="",Yh=0,us=0,oa=0,Lo=0,Do=performance.now(),Io=60;const yS=document.getElementById("studioStage"),bS=document.getElementById("hudCartName"),No=document.getElementById("hudTelemetry"),Fl=document.getElementById("hudLed"),ES=document.getElementById("loadRomBtn"),Vi=document.getElementById("romFileInput"),Js=document.getElementById("displaySettingsBtn"),la=document.getElementById("displayPopover"),Bl=document.getElementById("contrastSlider"),yd=document.getElementById("audioToggleBtn"),nr=document.getElementById("rewardsToggleBtn"),TS=document.getElementById("closeRewardsBtn"),Sa=document.getElementById("experience"),wS=document.getElementById("runDemoRomBtn"),bd=document.getElementById("powerToggleBtn"),Uo=document.getElementById("rebootBtn"),ds=document.getElementById("resumeCamBtn"),Si=document.getElementById("cartTooltip"),qh=document.getElementById("tooltipTitle"),Kh=document.getElementById("tooltipSubtitle"),Oo=document.getElementById("dropOverlay"),mc=Array.from(document.querySelectorAll("[data-cam]")),Ed=Array.from(document.querySelectorAll("[data-cart]")),jh=Array.from(document.querySelectorAll("[data-palette]")),Zh=Array.from(document.querySelectorAll("[data-speed]")),xt=new hS(yS,Dt,{onCartridgeClick:i=>{if(ht.apu.ensureAudioUnlocked(),i==="rom"&&Dt==="rom"&&!ht.hasRom()){Vi.click();return}Ha(i)},onCartridgeHover:(i,e,t)=>{var s;if(!i){Si.classList.add("hidden");return}const n=pc.find(r=>r.id===i);n&&(qh.textContent=i==="rom"&&ht.hasRom()?`EVER-CART: ${((s=ht.getHeader())==null?void 0:s.title)??"ROM"}`:n.title,Kh.textContent=i==="rom"&&!ht.hasRom()?"Click to insert & load local .GB ROM":`${n.subtitle} · Click to swap`,Si.style.left=`${e}px`,Si.style.top=`${t}px`,Si.classList.remove("hidden"))},onClipboardClick:()=>{window.open("/TaiRuiTong-Resume.pdf","_blank","noopener,noreferrer")},onClipboardHover:(i,e,t)=>{if(!i){Si.classList.add("hidden");return}qh.textContent="TAI TONG — RESUME",Kh.textContent="Click clipboard to open PDF",Si.style.left=`${e}px`,Si.style.top=`${t}px`,Si.classList.remove("hidden")},onCartridgeJostle:()=>{Xd()},onCameraPresetChange:i=>{mc.forEach(e=>{e.classList.toggle("active",e.dataset.cam===i)})},onButtonPress:i=>{ht.apu.ensureAudioUnlocked(),wd(i)},onButtonRelease:i=>{kl(i)},onControlClick:i=>{ht.apu.ensureAudioUnlocked(),i==="power"?Cd():i==="contrast"?(ai=ai>=.85?.25:+(ai+.15).toFixed(2),Ad(ai)):i==="audio"&&Rd()}});xt.setPressedButtonsRef(Mr);xt.gameboy.setContrastWheel(ai);function gc(i){i==="poker"?(h.currentGame="poker",h.phase="config",h.configSelection=2):i==="blackjack"?(h.currentGame="blackjack",h.bjPlayerMoney<=0?Ho():Na(!1),h.phase="bjBetting"):i==="snake"&&(h.currentGame="snake",Go())}function Fs(i){var e,t;return i==="rom"&&ht.hasRom()?((e=ht.getHeader())==null?void 0:e.title)??"LOCAL ROM":((t=pc.find(n=>n.id===i))==null?void 0:t.title)??"GAME BOY"}function Is(){bS.textContent=Fs(Dt),Fl.classList.toggle("off",!_n),bd.textContent=_n?"Power: On":"Power: Off",Ed.forEach(i=>{i.classList.toggle("active",i.dataset.cart===Dt)})}function _c(i){var e;return i==="rom"&&ht.hasRom()?((e=ht.getHeader())==null?void 0:e.mbcName)??"DMG-ROM":i==="poker"?"DMG-PK":i==="blackjack"?"DMG-BJ":i==="snake"?"DMG-SN":"EVER-CART"}function Bs(i,e){Sd=i,Md=e??_c(Dt),Ti=vd,Ol=!1,xt.display.clearBuffer()}function Ha(i,e=!1){if(!xt.rack.isSwapping()){if(i===Dt){i==="rom"&&!ht.hasRom()&&Vi.click();return}ht.apu.playCartridgeClick(!1),xt.display.setPower(0),xt.gameboy.setPowered(!1),Fl.classList.add("off"),xt.rack.swapTo(i,()=>{Dt=i,lr="",i!=="rom"&&gc(i),Is()},()=>{ht.apu.playCartridgeClick(!0),_n&&(xt.gameboy.setPowered(!0),xt.display.setPower(1),Fl.classList.remove("off"),e||Bs(Fs(i))),Is()})}}function xc(i,e){if(i.length<16384){lr="INVALID ROM (<16KB)";return}try{const t=ht.loadRom(i),n=t.title!=="UNTITLED ROM"?t.title:(e==null?void 0:e.replace(/\.(gb|gbc|bin)$/i,""))||"LOCAL ROM";lr="",xt.rack.updateRomLabel(n),Dt!=="rom"?Ha("rom"):(Is(),_n&&Bs(n))}catch(t){lr=t instanceof Error?t.message.slice(0,24):"ROM LOAD ERROR"}}async function $h(i){ht.apu.ensureAudioUnlocked();const e=await i.arrayBuffer();xc(new Uint8Array(e),i.name)}function vc(){ht.apu.ensureAudioUnlocked();const i=MS();xc(i,"SM83 DEMO ROM")}function Td(i){switch(i){case"up":return"ArrowUp";case"down":return"ArrowDown";case"left":return"ArrowLeft";case"right":return"ArrowRight";case"a":return"Space";case"start":return"Space";case"b":return"Escape";case"select":return"KeyH";default:return null}}function wd(i){const e=!Mr.has(i);if(Mr.add(i),!(!_n||xt.rack.isSwapping())){if(Dt==="rom"){ht.hasRom()?ht.setButton(i,!0):e&&(i==="up"||i==="down"?va=(va+1)%2:(i==="a"||i==="start")&&(va===0?Vi.click():vc()));return}if(e){if(Ti>0&&(i==="a"||i==="start")){Ti=0;return}const t=Td(i);t&&zo(t)}}}function kl(i){Mr.delete(i),Dt==="rom"&&ht.hasRom()&&ht.setButton(i,!1)}const Jh={ArrowUp:"up",KeyW:"up",ArrowDown:"down",KeyS:"down",ArrowLeft:"left",KeyA:"left",ArrowRight:"right",KeyD:"right",KeyZ:"a",Space:"a",KeyX:"b",Escape:"b",Backspace:"b",Enter:"start",ShiftLeft:"select",ShiftRight:"select"};function AS(){window.addEventListener("keydown",i=>{if(i.target instanceof HTMLInputElement||i.target instanceof HTMLTextAreaElement)return;if(ht.apu.ensureAudioUnlocked(),i.code==="Tab"&&Dt==="rom"&&ht.hasRom()){i.preventDefault(),or=!0;return}if(i.code==="Digit1"){vs("table");return}if(i.code==="Digit2"){vs("focus");return}if(i.code==="Digit3"){vs("inspect");return}if(i.code==="Digit4"&&xt.clipboard.isPresented()){vs("resume");return}if(i.code==="KeyH"&&Dt!=="rom"){zo("KeyH");return}const e=Jh[i.code];if(e&&(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(i.code)&&i.preventDefault(),!i.repeat||Dt!=="rom"&&["up","down","left","right"].includes(e)))if(i.repeat&&Dt!=="rom"){const t=Td(e);t&&zo(t)}else wd(e)}),window.addEventListener("keyup",i=>{if(i.code==="Tab"){or=!1;return}const e=Jh[i.code];e&&kl(e)}),window.addEventListener("blur",()=>{for(const i of Array.from(Mr))kl(i);or=!1})}function RS(){if(ne.clear(0),h.phase==="fact")Af();else if(h.currentGame==="none")wf(),bf();else if(h.currentGame==="poker")switch(h.phase){case"config":Rf();break;case"betting":case"showdown":Cf();break;case"gameover":Pf();break}else if(h.currentGame==="snake")switch(_f(),h.phase){case"snakePlay":xf();break;case"snakeGameOver":vf();break}else if(h.currentGame==="blackjack")switch(h.phase){case"bjBetting":Lf();break;case"bjInsurance":case"bjPlayerTurn":case"bjDealerTurn":case"bjResult":Df();break;case"bjGameover":If();break}if(h.animationFrame++,h.phase==="title"){const i=ii.screens[h.titleFlowIndex];(!i||i.id!=="loading")&&Ef()}h.messageTimer>0&&h.messageTimer--,h.factTimer>0&&(h.factTimer--,h.factTimer===0&&h.phase==="fact"&&uu()),ne.writeDMGShades(ms)}function vs(i){xt.setCameraPreset(i),mc.forEach(e=>{e.classList.toggle("active",e.dataset.cam===i)})}function Ad(i){ai=Math.max(0,Math.min(1,i)),Bl.value=String(Math.round(ai*100)),xt.display.setContrast(ai),xt.gameboy.setContrastWheel(ai)}function Rd(){const i=!ht.apu.isMuted();ht.apu.setMuted(i),Vd(i),yd.textContent=i?"Sound: Off":"Sound: On"}function Cd(){_n=!_n,xt.gameboy.setPowered(_n),xt.display.setPower(_n?1:0),_n?Bs(Fs(Dt)):(Ti=0,xt.display.clearBuffer()),Is()}function CS(){mc.forEach(e=>{e.addEventListener("click",()=>{const t=e.dataset.cam;t&&vs(t)})}),Ed.forEach(e=>{e.addEventListener("click",()=>{ht.apu.ensureAudioUnlocked();const t=e.dataset.cart;t&&Ha(t)})}),ES.addEventListener("click",()=>{ht.apu.ensureAudioUnlocked(),Vi.click()}),Vi.addEventListener("change",()=>{var t;const e=(t=Vi.files)==null?void 0:t[0];e&&$h(e),Vi.value=""}),Js.addEventListener("click",()=>{const e=la.classList.toggle("hidden");Js.setAttribute("aria-expanded",String(!e)),e||(Sa.classList.add("drawer-closed"),nr.setAttribute("aria-expanded","false"))}),Bl.addEventListener("input",()=>{Ad(Number(Bl.value)/100)}),jh.forEach(e=>{e.addEventListener("click",()=>{const t=Number(e.dataset.palette||"0");xt.display.setPaletteMode(t),jh.forEach(n=>n.classList.toggle("active",n===e))})}),Zh.forEach(e=>{e.addEventListener("click",()=>{Ul=Number(e.dataset.speed||"1"),Zh.forEach(t=>t.classList.toggle("active",t===e))})}),wS.addEventListener("click",()=>{la.classList.add("hidden"),Js.setAttribute("aria-expanded","false"),vc()}),bd.addEventListener("click",()=>{Cd()}),Uo==null||Uo.addEventListener("click",()=>{ht.apu.ensureAudioUnlocked(),la.classList.add("hidden"),Js.setAttribute("aria-expanded","false"),_n=!0,xt.gameboy.setPowered(!0),xt.display.setPower(1),Dt==="rom"&&ht.hasRom()?ht.reset():Dt!=="rom"&&gc(Dt),Bs(Fs(Dt)),Is()}),yd.addEventListener("click",()=>{ht.apu.ensureAudioUnlocked(),Rd()}),nr.addEventListener("click",()=>{const e=Sa.classList.toggle("drawer-closed");nr.setAttribute("aria-expanded",String(!e)),e||(la.classList.add("hidden"),Js.setAttribute("aria-expanded","false"))}),TS.addEventListener("click",()=>{Sa.classList.add("drawer-closed"),nr.setAttribute("aria-expanded","false")});let i=0;window.addEventListener("dragenter",e=>{e.preventDefault(),i++,Oo.classList.remove("hidden")}),window.addEventListener("dragover",e=>{e.preventDefault()}),window.addEventListener("dragleave",()=>{i=Math.max(0,i-1),i===0&&Oo.classList.add("hidden")}),window.addEventListener("drop",e=>{var n,s;e.preventDefault(),i=0,Oo.classList.add("hidden");const t=(s=(n=e.dataTransfer)==null?void 0:n.files)==null?void 0:s[0];t&&$h(t)})}let Hl=performance.now();const PS=Hl;function Pd(i){const e=Math.min(50,Math.max(0,i-Hl)),t=e/1e3;if(Hl=i,Lo++,i-Do>=500)if(Io=Math.round(Lo*1e3/(i-Do)),Lo=0,Do=i,!_n)No.textContent="POWER OFF";else if(Dt==="rom"&&ht.hasRom()){const n=ht.lastFrameCpuMs.toFixed(2),s=or?"TURBO":`${Ul}×`;No.textContent=`${Io} FPS · ${n}ms/f · ${s}`}else No.textContent=`DMG-01 · ${Io} FPS`;if(_n&&!xt.rack.isSwapping())if(Ti>0){Ti=Math.max(0,Ti-t);const n=1-Ti/vd;n>=.58&&!Ol&&(Ol=!0,ht.apu.playBootChime()),Uf(Sd,n,Md),ne.writeDMGShades(ms),xt.display.uploadShades(ms,n<.62?.34:.22)}else if(Dt==="rom")if(ht.hasRom()){oa=Math.min(oa+e*(or?3:Ul),Po*4);let s=!1;for(;oa>=Po;)ht.runFrame(),oa-=Po,s=!0;s&&xt.display.uploadShades(ht.ppu.frameShades,.28)}else us+=e,us>=Dr&&(us%=Dr,Yh++,Of(va,Yh,lr),ne.writeDMGShades(ms),xt.display.uploadShades(ms,.16));else us+=e,us>=Dr&&(us%=Dr,RS(),xt.display.uploadShades(ms,.22));xt.render(t,(i-PS)/1e3),requestAnimationFrame(Pd)}Bd((i,e)=>{i?(ds==null||ds.classList.remove("hidden"),e?xt.presentResumeClipboard(!1):(Sa.classList.add("drawer-closed"),nr.setAttribute("aria-expanded","false"),xt.presentResumeClipboard(!0))):(ds==null||ds.classList.add("hidden"),xt.retractResumeClipboard())});gc("poker");AS();CS();Gd();zd();kd();Is();Fd().then(()=>{Tf(Gl())});xt.gameboy.setPowered(!1);requestAnimationFrame(()=>{xt.gameboy.setPowered(!0)});Bs(Fs(Dt),_c(Dt));window.__gbStudio={studio:xt,emulator:ht,swapToCartridge:Ha,setCameraPreset:vs,loadBuiltInDemoRom:vc,loadRomBytes:xc,replayPowerUp:()=>Bs(Fs(Dt),_c(Dt))};requestAnimationFrame(Pd);
