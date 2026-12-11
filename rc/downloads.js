// Download scope is independent of the displayed preview mode.
const designDownloads={
 original:{shell:'Original_Shell.zip',full:'Original_Shell_Chassis.zip'},
 track:{shell:'Track_Exterior_Only.zip',full:'Track_Shell_Chassis.zip'},
 formula:{shell:'Formula_Exterior_Only.zip',full:'Formula_Shell_Chassis.zip'},
 rally:{shell:'Rally_Exterior_Only.zip',full:'Rally_Shell_Chassis.zip'},
 retro:{shell:'Retro_Exterior_Only.zip',full:'Retro_Shell_Chassis.zip'},
 cybertruck:{shell:'Cybertruck_Exterior_Only.zip',full:'Cybertruck_Shell_Chassis.zip'}
};
window.setDownloadModel=function(name){
 if(!designDownloads[name])return;
 document.querySelector('#model-shell-download').href='./assets/'+designDownloads[name].shell+'?v=downloads-1';
 document.querySelector('#model-full-download').href='./assets/'+designDownloads[name].full+'?v=downloads-1';
};
window.setDownloadModel(document.body.dataset.design||'track');
