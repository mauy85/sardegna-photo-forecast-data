function spfSolarScores(r,m){
 const finite=Number.isFinite,cap=x=>Math.max(0,Math.min(100,x)),rows=m.rows||[],ds=r.distances||[],local=rows[0];
 if(!local||!local.slice(0,3).every(finite)||local.length<3)return null;
 const [lo,mid,hi,rh,vis,rain]=local;
 const weights=[0,.22,.21,.19,.16,.13,.09];let total=0,w=0,peak=0;
 for(let i=1;i<ds.length;i++){const a=rows[i];if(!a||!finite(a[0])||!finite(a[1]))continue;const ww=weights[i]||0;const pathBlock=.80*a[0]+.20*a[1];total+=pathBlock*ww;w+=ww;peak=Math.max(peak,pathBlock)}
 if(w<.40)return null;
 const blocking=.75*total/w+.25*peak,upper=.35*mid+.65*hi,texture=1-Math.abs(upper-52)/65;
 const obstruct=finite(m.terrain?.[0])&&ds.some((d,i)=>d>0&&finite(m.terrain[i])&&Math.atan2(m.terrain[i]-m.terrain[0]-d*d*1000/12742,d*1000)>Math.PI/360);
 const weather=Math.min(35,(rain??0)*22)+Math.max(0,(rh??85)-90)*.4+Math.max(0,10000-(vis??10000))/1000+Math.max(0,(r.aod??0)-.2)*25+(obstruct?8:0);
 const photo=cap(82+Math.max(0,texture)*12-.34*lo-.32*blocking-.12*Math.max(0,upper-80)-weather);
 const surface=Math.min(100,upper*2)*(.72+.28*Math.max(0,texture));
 const chroma=cap(surface*(1-.0075*lo)*(1-.0075*blocking)-weather);
 return {photo:Math.round(photo),chroma:Math.round(chroma)};
}
function spfDistinguish(r){
 if(r.event!=='Alba'&&r.event!=='Tramonto')return r;
 if(r.scoreMethod==='foto-colore-1')return r;
 const valid=r.models.map(m=>({m,s:spfSolarScores(r,m)})).filter(x=>x.s&&Number.isFinite(x.m.percent)&&x.m.percent>0);
 if(valid.length<2)return {...r,score:null,chroma:null};
 const sum=valid.reduce((a,x)=>a+x.m.percent,0),models=valid.map(({m,s})=>({...m,legacyScore:m.score,score:s.photo,chroma:s.chroma,percent:m.percent*100/sum}));
 const avg=k=>Math.round(models.reduce((a,m)=>a+m[k]*m.percent/100,0)),agree=k=>100-Math.max(...models.map(m=>m[k]))+Math.min(...models.map(m=>m[k]));
 const agreement=agree('score'),colorAgreement=agree('chroma'),coverage=models.reduce((a,m)=>a+m.weight,0)/130;
 return {...r,scoreMethod:'foto-colore-1',legacyScore:r.score,score:avg('score'),chroma:avg('chroma'),agreement,colorAgreement,reliability:Math.round(100*coverage*agreement/100),models};
}
module.exports={spfSolarScores,spfDistinguish};
