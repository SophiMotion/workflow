const exteriorManifests={};
async function selectAssembly(name){
 if(!['track','formula','rally','retro','cybertruck','kart'].includes(name))name='track';
 document.querySelectorAll('[data-assembly]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.assembly===name)));
 const manifest=exteriorManifests[name]||(exteriorManifests[name]=await fetch(`./assets/${name}-exterior-only.json?v=parts-list-24`).then(r=>{if(!r.ok)throw Error('Exterior file list unavailable');return r.json();}));
 window.setDownloadModel?.(name);
 const title=manifest.title==='Retro'?'Retro GT':manifest.title;
 document.querySelector('#assembly-name').textContent=title;
 document.querySelector('#assembly-description').textContent=name==='kart'?'Join the body halves, then glue the cockpit tray from underneath with the shallow end toward the windshield. Use the full-size SVG in the Clear folder to cut the 1 mm windshield insert.':name==='track'?'Two body halves, four headlight pieces, two rear-light inserts and four window inserts. Exterior only; no mounting blocks.':'Exterior shell modules and visible lamp pieces only. Chassis and mounting parts are omitted.';
 document.querySelector('#assembly-part-count').textContent=manifest.parts.length;
 document.querySelector('#assembly-span').textContent=Math.max(...manifest.parts.flatMap(p=>p.size_mm)).toFixed(1)+' mm';
 document.querySelector('#assembly-kit').href=`./assets/${name[0].toUpperCase()+name.slice(1)}_Exterior_Only.zip?v=organized-20`;
 document.querySelector('#assembly-full-kit').href=`./assets/${name[0].toUpperCase()+name.slice(1)}_Shell_Chassis.zip?v=organized-20`;
 document.querySelector('#assembly-parts').innerHTML=manifest.parts.map(p=>`<tr><th scope="row">${p.name.replace(/^[^_]+_/, '').replaceAll('_',' ')}</th><td class="part-dimensions">${p.size_mm.map(n=>n.toFixed(1)).join(' &times; ')}</td><td><div class="part-files">${['step','stl'].map(format=>`<a class="part-file" href="./assets/${p.name.startsWith('Kart_')&&p.name.includes('_Lamp_')&&format==='stl'?p.name.slice(0,-2)+'_Print_Flat.stl':p.name==='Kart_Logo_Badge'&&format==='stl'?'Kart_Logo_Badge_Print_Flat.stl':'parts/'+name+'/'+encodeURIComponent(p[format].split('/').pop())}?v=step-import-21" download title="${p[format]}" aria-label="${p.name.replaceAll('_',' ')} ${format.toUpperCase()}">${format.toUpperCase()} <svg aria-hidden="true"><use href="#download"/></svg></a>`).join('')}</div></td></tr>`).join('');
}
document.querySelectorAll('[data-assembly]').forEach(b=>b.addEventListener('click',()=>selectAssembly(b.dataset.assembly).catch(()=>{document.querySelector('#assembly-description').textContent='The exterior file list could not load. Reload the page or use the ZIP download.';})));
