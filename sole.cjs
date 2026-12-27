const rad=Math.PI/180,minute=60000;
module.exports=function solar(day, lat, lon, event, height) {
let utcMinutes = 720;
let azimuth;
for (let i = 0; i < 4; i++) {
const julian = (day + utcMinutes*minute)/86400000 + 2440587.5;
const t = (julian-2451545)/36525;
const meanLongitude = (280.46646 + t*(36000.76983 + .0003032*t))%360 * rad;
const anomaly = (357.52911 + t*(35999.05029 - .0001537*t))*rad;
const eccentricity = .016708634 - t*(.000042037 + .0000001267*t);
const center = (1.914602-t*(.004817+.000014*t))*Math.sin(anomaly)
+ (.019993-.000101*t)*Math.sin(2*anomaly) + .000289*Math.sin(3*anomaly);
const omega = (125.04-1934.136*t)*rad;
const apparentLongitude = meanLongitude + (center-.00569-.00478*Math.sin(omega))*rad;
const tilt = (23+(26+(21.448-t*(46.815+t*(.00059-t*.001813)))/60)/60+.00256*Math.cos(omega))*rad;
const decl = Math.asin(Math.sin(tilt)*Math.sin(apparentLongitude));
const y = Math.tan(tilt/2)**2;
const equation = 4/rad*(y*Math.sin(2*meanLongitude)-2*eccentricity*Math.sin(anomaly)
+4*eccentricity*y*Math.sin(anomaly)*Math.cos(2*meanLongitude)
-.5*y*y*Math.sin(4*meanLongitude)-1.25*eccentricity**2*Math.sin(2*anomaly));
const phi = lat*rad;
const angle = Math.acos((Math.sin(height*rad) - Math.sin(phi)*Math.sin(decl))/(Math.cos(phi)*Math.cos(decl))) * (event === 'rise' ? -1 : 1);
utcMinutes = 720 - 4*lon - equation + 4*angle/rad;
azimuth = (180 + Math.atan2(Math.sin(angle),Math.cos(angle)*Math.sin(phi)-Math.tan(decl)*Math.cos(phi))/rad + 360)%360;
}
return {time:day+utcMinutes*minute,azimuth};

}
