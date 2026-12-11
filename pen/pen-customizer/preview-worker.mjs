import {parseBinaryStl} from './stl-preview.mjs';
self.onmessage=async({data})=>{
 try{
  const response=await fetch(data.url);if(!response.ok)throw Error('Model unavailable');
  const buffer=await (data.gzip?new Response(response.body.pipeThrough(new DecompressionStream('gzip'))):response).arrayBuffer();
  const {positions,normals}=parseBinaryStl(buffer);
  self.postMessage({id:data.id,text:data.text,positions,normals},[positions.buffer,normals.buffer]);
 }catch(error){self.postMessage({id:data.id,error:error.message});}
};
