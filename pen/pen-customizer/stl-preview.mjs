// Keep every triangle, including fine engraved letters, from the exported STL.
export function parseBinaryStl(buffer){
 const view=new DataView(buffer);if(buffer.byteLength<84)throw Error('Invalid STL');
 const count=view.getUint32(80,true);if(!count||84+count*50!==buffer.byteLength)throw Error('Invalid STL length');
 const positions=new Float32Array(count*9),normals=new Float32Array(count*9);
 for(let i=0;i<count;i++){
  const start=84+i*50;
  const n=[view.getFloat32(start,true),view.getFloat32(start+4,true),view.getFloat32(start+8,true)];
  for(let j=0;j<9;j++){const value=view.getFloat32(start+12+j*4,true);if(!Number.isFinite(value))throw Error('Invalid STL coordinate');positions[i*9+j]=value;normals[i*9+j]=n[j%3];}
 }
 return {positions,normals};
}
