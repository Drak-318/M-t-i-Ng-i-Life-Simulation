import * as THREE from 'three';
import { loadCharacterAsset } from './three-character-pipeline.mjs';

const MODEL_URLS = {minh:'./assets/characters/generated/Minh.glb',linh:'./assets/characters/generated/Linh.glb'};
export async function attachLifeCharacterOverlay(canvas,options={}){
 if(!canvas)throw new TypeError('Character canvas is required.');
 const bridge=window.__lifeVisualBridge;
 if(!bridge?.getSnapshot)throw new Error('Visual bridge not ready.');
 const renderer=new THREE.WebGLRenderer({canvas,alpha:false,antialias:true,powerPreference:'high-performance'});
 renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.5));renderer.setSize(innerWidth,innerHeight,false);
 renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.1;
 const scene=new THREE.Scene();scene.background=new THREE.Color('#a9cce8');scene.fog=new THREE.Fog('#a9cce8',35,100);
 const ambient=new THREE.HemisphereLight(0xeaf4ff,0x7d8b65,2.0);scene.add(ambient);
 const sun=new THREE.DirectionalLight(0xffe5bd,2.5);sun.position.set(-25,38,14);scene.add(sun);scene.add(sun.target);
 const fill=new THREE.DirectionalLight(0xd3e8ff,.65);fill.position.set(14,8,-18);scene.add(fill);
 const camera=new THREE.PerspectiveCamera();camera.matrixAutoUpdate=false;camera.matrixWorldAutoUpdate=false;
 const actors=new Map(),errors=[];
 canvas.style.visibility='hidden';
 for(const id of ['minh','linh']){
   try{const actor=await loadCharacterAsset(MODEL_URLS[id],{name:id,targetHeight:1.72});
    actor.setMotion('idle');actor.actor.traverse(n=>{if(n.isMesh){n.castShadow=true;n.receiveShadow=true}});
    scene.add(actor.actor);actors.set(id,{handle:actor,motion:'idle'});
   }catch(e){errors.push({id,message:e.message})}
 }
 if(actors.size!==2){actors.forEach(({handle})=>handle.dispose());renderer.dispose();throw Error('Could not load both imported main characters: '+JSON.stringify(errors))}
 const geometries=[new THREE.BoxGeometry(2,2,2),new THREE.SphereGeometry(1,16,12)];
 const material=new THREE.MeshStandardMaterial({color:0xffffff,roughness:.87,metalness:0});
 const slots=[null,null],matrix=new THREE.Matrix4(),color=new THREE.Color();
 function syncMeshes(meshes){
   for(const kind of [0,1]){
    const group=meshes.filter(m=>m.kind===kind);
    if(!slots[kind]||slots[kind].capacity<group.length){
      if(slots[kind]){scene.remove(slots[kind].mesh);slots[kind].mesh.dispose()}
      const capacity=Math.max(32,2**Math.ceil(Math.log2(group.length||1)));
      const mesh=new THREE.InstancedMesh(geometries[kind],material,capacity);mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);mesh.frustumCulled=false;mesh.castShadow=true;mesh.receiveShadow=true;scene.add(mesh);slots[kind]={mesh,capacity};
    }
    const mesh=slots[kind].mesh;mesh.count=group.length;
    for(let i=0;i<group.length;i++){const v=group[i];if(!Array.isArray(v.m)||v.m.length!==16||!v.m.every(Number.isFinite)||!Array.isArray(v.c)||v.c.length!==3||!v.c.every(Number.isFinite))throw Error('Invalid world mesh '+i+' kind '+kind+': '+JSON.stringify(v));mesh.setMatrixAt(i,matrix.fromArray(v.m));mesh.setColorAt(i,color.setRGB(v.c[0],v.c[1],v.c[2],THREE.SRGBColorSpace))}
    mesh.instanceMatrix.needsUpdate=true;if(mesh.instanceColor)mesh.instanceColor.needsUpdate=true;
   }
 }
 let disposed=false,previous=performance.now(),first=true,stage='initial';
 function resize(){if(disposed)return;renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.5));renderer.setSize(innerWidth,innerHeight,false)}
 function dispose(){if(disposed)return;disposed=true;removeEventListener('resize',resize);canvas.style.visibility='hidden';actors.forEach(({handle})=>handle.dispose());actors.clear();slots.forEach(x=>x?.mesh.dispose());geometries.forEach(g=>g.dispose());material.dispose();renderer.dispose()}
 function frame(now){
  if(disposed)return;
  try{
   const snap=window.__lifeVisualBridge?.getSnapshot();if(!snap?.meshes||!snap.view||!snap.projection){requestAnimationFrame(frame);return}
   const delta=Math.min(Math.max((now-previous)/1000,0),.1);previous=now;
   stage='camera';camera.projectionMatrix.fromArray(snap.projection);camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();camera.matrixWorldInverse.fromArray(snap.view);camera.matrixWorld.copy(camera.matrixWorldInverse).invert();camera.matrix.copy(camera.matrixWorld);camera.position.setFromMatrixPosition(camera.matrixWorld);
   scene.background.set(snap.night?'#233b59':'#a9cce8');scene.fog.color.copy(scene.background);ambient.intensity=snap.night?.9:2;sun.intensity=snap.night?.4:2.5;
   stage='instances';syncMeshes(snap.meshes);stage='actors';
   for(const state of snap.actors){const entry=actors.get(state.id);if(!entry)continue;const {handle}=entry;handle.actor.position.set(state.x,0,state.z);handle.actor.rotation.y=state.yaw+(options.forwardOffset??0);const motion=state.walk>.12?(state.run?'run':'walk'):'idle';if(motion!==entry.motion&&handle.setMotion(motion))entry.motion=motion;handle.update(delta)}
   stage='render';renderer.render(scene,camera);
   if(first){first=false;canvas.style.visibility='visible'}
   requestAnimationFrame(frame);
  }catch(e){window.__lifeThreeOverlayError=stage+': '+(e.stack||e.message);window.__lifeThreeOverlayReady=false;window.__lifeUseImportedCharacters=false;dispose();console.warn('Unified Three.js renderer fallback:',e)}
 }
 addEventListener('resize',resize);
 // Draw one frame before the caller hides the procedural fallback.
 frame(performance.now());
 if(disposed)throw Error(window.__lifeThreeOverlayError||'First frame failed');
 return{actors,errors,scene,renderer,camera,dispose,getWorldMeshCount:()=>slots.reduce((n,s)=>n+(s?.mesh.count||0),0)};
}
