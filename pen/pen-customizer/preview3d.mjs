import {parseBinaryStl} from './stl-preview.mjs';
const copy = {
 en: {modes:['Complete pen','Body only','Exploded parts'],parts:'Separate parts',nose:'Download threaded nose STL',tip:'Download metal tip reference STL',note:'The nose uses the original threaded CAD. The metal tip is a refill reference; use a compatible refill. Test printed thread fit before assembly.',detail:'Engraving detail',reset:'Reset view',help:'Drag to rotate · Scroll to zoom · Arrow keys to rotate',loading:'Loading actual STL geometry…',ready:'Actual body STL with detachable nose and refill tip reference',stale:'Text changed — generate STL to update the 3D engraving.',error:'3D preview could not load. You can still generate and download the STL.'},
 'zh-Hans':{modes:['完整装配','仅笔身','拆分零件'],parts:'拆分零件下载',nose:'下载带螺纹笔头 STL',tip:'下载金属笔尖参考 STL',note:'笔头复用原始螺纹 CAD。金属笔尖仅为笔芯外观参考，请使用适配笔芯；打印螺纹需试装校核。',detail:'刻字特写',reset:'复位视角',help:'拖动旋转 · 滚轮缩放 · 方向键旋转',loading:'正在加载真实 STL 模型…',ready:'真实笔身 STL · 可拆卸笔头 · 笔芯尖端参考模型',stale:'刻字已修改，点击生成 STL 更新三维刻字。',error:'三维预览加载失败，仍可生成并下载 STL。'},
 ko:{detail:'각인 상세',reset:'뷰 초기화',help:'드래그하여 회전 · 스크롤하여 확대/축소',loading:'STL 모델 로딩 중…',ready:'다운로드할 STL의 3D 미리보기',stale:'STL을 생성하여 3D 각인을 업데이트하세요.',error:'3D 로딩 실패. STL 생성 및 다운로드는 가능합니다.'},
 ja:{detail:'刻印の詳細',reset:'視点をリセット',help:'ドラッグで回転 · スクロールで拡大縮小',loading:'STL モデルを読み込み中…',ready:'ダウンロードする STL の 3D プレビュー',stale:'STL を生成して 3D 刻印を更新してください。',error:'3D 読み込み失敗。STL の生成とダウンロードは可能です。'}
};
export function createPenViewer(){
 const host=document.querySelector('#pen-viewer'),status=document.querySelector('#preview-status');
 let locale='en',text='2027 Bob',shownText,loading=false,failed=false,sequence=0,mesh,worker;
 function label(){const c={...copy.en,...copy[locale]};document.querySelectorAll('#assembly-mode option').forEach((o,i)=>o.textContent=c.modes[i]);for(const [id,key] of [['parts-title','parts'],['nose-download','nose'],['tip-download','tip'],['parts-note','note']])document.getElementById(id).textContent=c[key];document.querySelector('#reset-view').textContent=c.reset;document.querySelector('#engraving-view').textContent=c.detail;document.querySelector('#preview-help').textContent=c.help;status.textContent=failed?c.error:loading?c.loading:text!==shownText?c.stale:c.ready;status.toggleAttribute('data-error',failed);}
 let renderer,scene,camera,controls;const attachments=[];let mode='assembled';
 const setText=(value,lang)=>{text=value;locale=lang;label();};
 try {
  const T=window.THREE;
  renderer=new T.WebGLRenderer({antialias:true,alpha:true});renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));renderer.outputEncoding=T.sRGBEncoding;renderer.setClearColor(0,0);
  host.append(renderer.domElement);renderer.domElement.tabIndex=0;renderer.domElement.setAttribute('aria-label','3D pen: drag to rotate, scroll to zoom');
  scene=new T.Scene();camera=new T.PerspectiveCamera(35,1,.1,2000);camera.up.set(0,.5,-.866);
  scene.add(new T.HemisphereLight(0xffffff,0x526079,.3));
  for(const [x,y,z,intensity] of [[20,-20,-100,1],[-40,100,40,.2],[120,10,-20,.2]]){const light=new T.DirectionalLight(0xffffff,intensity);light.position.set(x,y,z);scene.add(light);}
  controls=new T.OrbitControls(camera,renderer.domElement);controls.enablePan=true;controls.minDistance=12;controls.maxDistance=500;
  const draw=()=>renderer.render(scene,camera);controls.addEventListener('change',draw);
  let modelSize=new T.Vector3(119,14,14),modelCenter=new T.Vector3(59.5,6.595,6.594);
  function arrange(){
   const onlyBody=mode==='body',exploded=mode==='exploded';
   attachments.forEach((m,i)=>{m.visible=!onlyBody;m.position.copy(modelCenter).multiplyScalar(-1);if(exploded)m.position.x+=i===0?18:30;});
   modelSize.x=onlyBody?119:exploded?174:144;
  }
  function reset(){arrange();const dist=Math.max(modelSize.x/(2*Math.tan(camera.fov*Math.PI/360)*camera.aspect),modelSize.y/(2*Math.tan(camera.fov*Math.PI/360)))*1.25;controls.target.set(mode==='body'?0:mode==='exploded'?27.5:12.5,0,0);camera.position.copy(new T.Vector3(.08,-.866,-.5).normalize().multiplyScalar(dist)).add(controls.target);controls.update();draw();}
  function resize(){const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();reset();}
  document.querySelector('#assembly-mode').addEventListener('change',e=>{mode=e.target.value;reset();});
  new ResizeObserver(resize).observe(host);document.querySelector('#reset-view').addEventListener('click',reset);
  document.querySelector('#engraving-view').addEventListener('click',()=>{controls.target.set(29.2,3.25,4.65).sub(modelCenter);const dist=Math.max(42/(2*Math.tan(camera.fov*Math.PI/360)*camera.aspect),25);camera.position.copy(controls.target).addScaledVector(new T.Vector3(-.0266,-.8657,-.4998).normalize(),dist);controls.update();draw();});
  renderer.domElement.addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return;e.preventDefault();const axis=e.key.includes('Left')||e.key.includes('Right')?camera.up.clone().normalize():new T.Vector3().crossVectors(camera.position,camera.up).normalize();camera.position.sub(controls.target).applyAxisAngle(axis,(e.key==='ArrowLeft'||e.key==='ArrowUp'?1:-1)*.12).add(controls.target);controls.update();});
  Promise.all(['pen-nose.stl','metal-tip-reference.stl'].map(async(name,i)=>{
   const response=await fetch(new URL('./parts/'+name,import.meta.url));if(!response.ok)throw Error('Part unavailable');
   const parsed=parseBinaryStl(await response.arrayBuffer());const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(parsed.positions,3));g.setAttribute('normal',new T.BufferAttribute(parsed.normals,3));
   const m=new T.Mesh(g,new T.MeshStandardMaterial({color:i===0?0xa4adbb:0xc2c9d0,metalness:i===0?.35:.85,roughness:i===0?.38:.2,side:T.DoubleSide}));attachments[i]=m;scene.add(m);
  })).then(()=>reset()).catch(()=>{document.querySelector('#parts-note').textContent=locale==='zh-Hans'?'笔头预览加载失败，请刷新重试。':'Nose preview could not load. Please reload.';});
  worker=new Worker(new URL('./preview-worker.mjs',import.meta.url),{type:'module'});
  worker.onmessage=({data})=>{
   if(data.id!==sequence)return;
   loading=false;failed=!!data.error;
   if(!failed){const geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(data.positions,3));geo.setAttribute('normal',new T.BufferAttribute(data.normals,3));geo.computeBoundingBox();geo.boundingBox.getSize(modelSize);geo.boundingBox.getCenter(modelCenter);geo.center();geo.computeBoundingSphere();
    if(mesh){scene.remove(mesh);mesh.geometry.dispose();mesh.material.dispose();}
    mesh=new T.Mesh(geo,new T.MeshStandardMaterial({color:0xa4adbb,metalness:.35,roughness:.38,side:T.DoubleSide}));scene.add(mesh);shownText=data.text;reset();
   }
   label();
  };
  worker.onerror=()=>{loading=false;failed=true;label();};resize();
 } catch {failed=true;label();}
 return {setText,load(url,value,gzip=false){if(!worker){failed=true;label();return;}loading=true;failed=false;label();worker.postMessage({id:++sequence,url,text:value,gzip});}};
}
