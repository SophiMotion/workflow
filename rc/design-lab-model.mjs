export const designs = {
 cybertruck: {label:'Cybertruck',prefix:'Cybertruck_',file:'sophikart-cybertruck-full.glb?v=cyber-32'},
 track: {label:'Track',prefix:'Track_',file:'sophikart-track-full.glb?v=exterior-only-20261029-r29'},
 rally: {label:'Rally',prefix:'Rally_',file:'sophikart-rally-full.glb?v=raid-42'}
};
export function readGlb(buffer) {
 const view=new DataView(buffer);
 if(view.getUint32(0,true)!==0x46546c67||view.getUint32(4,true)!==2)throw Error('Unsupported model file');
 const length=view.getUint32(12,true),offset=20+length;
 const document=JSON.parse(new TextDecoder().decode(new Uint8Array(buffer,20,length)));
 const binary=new Uint8Array(buffer,offset+8,view.getUint32(offset,true));
 return {document,binary};
}
export function measureExterior(document,prefix) {
 const low=[Infinity,Infinity,Infinity],high=[-Infinity,-Infinity,-Infinity],indices=[];
 document.nodes.forEach((node,index)=>{
  if(node.mesh===undefined||!node.name?.startsWith(prefix))return;
  if(node.matrix||node.translation||node.scale||node.rotation)throw Error('This model needs a dimension adapter');
  indices.push(index);
  document.meshes[node.mesh].primitives.forEach(p=>{
   const bounds=document.accessors[p.attributes.POSITION];
   for(let i=0;i<3;i++){low[i]=Math.min(low[i],bounds.min[i]);high[i]=Math.max(high[i],bounds.max[i]);}
  });
 });
 if(!indices.length)throw Error('No exterior geometry found');
 const base=high.map((n,i)=>n-low[i]);
 if(base.some(n=>!Number.isFinite(n)||n<=0))throw Error('Invalid exterior dimensions');
 return {low,high,base,indices};
}
export function previewDocument(source,measure,values,mode='full') {
 if(values.some((n,i)=>!Number.isFinite(n)||n<measure.base[i]*.85-1e-6||n>measure.base[i]*1.15+1e-6))throw Error('Dimensions outside preview range');
 const d=structuredClone(source);delete d.animations;
 const chosen=new Set(measure.indices),scale=values.map((n,i)=>n/measure.base[i]);
 const pivot=[(measure.low[0]+measure.high[0])/2,(measure.low[1]+measure.high[1])/2,measure.low[2]];
 // Wrap exterior children only; retain every original chassis node and transform.
 const parents=d.nodes.filter(n=>n.children?.some(i=>chosen.has(i)));
 if(parents.length!==1||parents[0].children.filter(i=>chosen.has(i)).length!==chosen.size)throw Error('Unsupported exterior hierarchy');
 const parent=parents[0],group=d.nodes.length;
 d.nodes.push({name:'Live exterior dimensions',children:[...chosen],scale,translation:pivot.map((p,i)=>p*(1-scale[i]))});
 parent.children=mode==='shell'?[group]:[...parent.children.filter(i=>!chosen.has(i)),group];
 return d;
}
export function packGlb(document,binary) {
 const json=new TextEncoder().encode(JSON.stringify(document)),jlen=(json.length+3)&~3,blen=(binary.length+3)&~3;
 const bytes=new Uint8Array(28+jlen+blen),v=new DataView(bytes.buffer);
 v.setUint32(0,0x46546c67,true);v.setUint32(4,2,true);v.setUint32(8,bytes.length,true);
 v.setUint32(12,jlen,true);v.setUint32(16,0x4e4f534a,true);bytes.fill(32,20,20+jlen);bytes.set(json,20);
 v.setUint32(20+jlen,blen,true);v.setUint32(24+jlen,0x004e4942,true);bytes.set(binary,28+jlen);
 return new Blob([bytes],{type:'model/gltf-binary'});
}
