// THE RACERS: six original Naija animals and their toy cars. Models face -z. Each car has working wheels, boosters and a cannon.
MAT.toy=patch(new T.MeshStandardMaterial({vertexColors:true,roughness:.6}),{plain:1});MAT.toyb=patch(new T.MeshPhysicalMaterial({vertexColors:true,roughness:.62,metalness:0,clearcoat:.3,clearcoatRoughness:.5}),{plain:1});
const tube=(a,b,r,c)=>{const v=new T.Vector3(b[0]-a[0],b[1]-a[1],b[2]-a[2]),l=v.length();return[cyl(r,r,l,8).applyMatrix4(aim(v.normalize())),c,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2]};
// ---- cars. The models are blender/shell_danfo.py and blender/r_*.py, in this order. n driver, c car, v speed, t turning, k strength, st menu bars
const KARS=[
{n:'Oga Shell',c:'Danfo Drop-Top',col:'#f5b50f',v:-.2,t:1,k:1.25,st:[3,3,5]},
{n:'Zappa',c:'Keke Rocket',col:'#1fa04f',v:.7,t:1.12,k:.8,st:[5,4,2]},
{n:'Rodo',c:'Scrap Buggy',col:'#d6321f',v:.2,t:1.15,k:1,st:[4,5,3]},
{n:'Mama Croc',c:'Swamp Stomper',col:'#8a35b8',v:0,t:.86,k:1.5,st:[3,2,5]},
{n:'Chief Wahala',c:'Wave Rider',col:'#1aa5a8',v:.45,t:.93,k:1.3,st:[4,3,4]},
{n:'Gist',c:'Sky Taxi',col:'#e8447a',v:.55,t:1.05,k:.85,st:[4,4,2]}];
const BUB=new T.MeshStandardMaterial({color:'#7ff0c8',transparent:true,opacity:.28,roughness:.1,depthWrite:false});
