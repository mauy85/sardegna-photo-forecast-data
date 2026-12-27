const solar=require('./sole.cjs')
const rad=Math.PI/180,H=3600000
function position(t,z){
 const d=t/86400000-10957.5,p=z[1]*rad
 const ha=(280.46061837+360.98564736629*d+z[2]-266.4051)*rad,dec=-28.936175*rad
 return {alt:Math.asin(Math.sin(p)*Math.sin(dec)+Math.cos(p)*Math.cos(dec)*Math.cos(ha))/rad,azimuth:(180+Math.atan2(Math.sin(ha),Math.cos(ha)*Math.sin(p)-Math.tan(dec)*Math.cos(p))/rad+360)%360}
}
function selectEvent(z,k,now,day,moon){
 if(k==='Alba'||k==='Tramonto'){
 const sun=solar(day,z[1],z[2],k==='Alba'?'rise':'set',-.833)
 return sun.time>now?sun:null
 }
 const windows=[]
 for(const n of [-1,0]){
 const start=Math.max(now,solar(day+n*24*H,z[1],z[2],'set',-18).time)
 const end=solar(day+(n+1)*24*H,z[1],z[2],'rise',-18).time
 for(let time=Math.ceil(start/60000)*60000;time<end;time+=10*60000){
 const gc=position(time,z),l=moon(time,z)
 if(k==='Via Lattea'&&gc.alt<5)continue
 const merit=(k==='Via Lattea'?gc.alt:0)-(l.alt>0?l.lit*15:0)
 windows.push({time,start,end,merit,alt:gc.alt,azimuth:k==='Via Lattea'?gc.azimuth:null})
 }
 if(windows.length)break
 }
 return windows.sort((a,b)=>b.merit-a.merit)[0]||null
}
module.exports={position,selectEvent}
