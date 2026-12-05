const {app,BrowserWindow,ipcMain,shell}=require('electron');const path=require('path'),fs=require('fs');
function create(){
 const w=new BrowserWindow({width:470,height:900,autoHideMenuBar:true,title:'AyarGold',icon:path.join(__dirname,'www','icon-512.png'),webPreferences:{preload:path.join(__dirname,'preload.js')}});
 w.setMenu(null);w.loadFile(path.join(__dirname,'www','index.html'));
 w.webContents.setWindowOpenHandler(({url})=>{if(/^https?:/.test(url))shell.openExternal(url);return{action:'deny'}});
 w.webContents.on('will-navigate',(e,url)=>{if(/^https?:/.test(url)){e.preventDefault();shell.openExternal(url)}});
}
ipcMain.handle('save-pdf',(e,name,b64)=>{
 const dir=path.join(app.getPath('documents'),'SAVEINFO');fs.mkdirSync(dir,{recursive:true});
 const base=String(name||'').replace(/[\\/:*?"<>|]/g,'-').trim()||'ri-giri';
 let f=path.join(dir,base+'.pdf'),i=2;while(fs.existsSync(f))f=path.join(dir,base+' ('+(i++)+').pdf');
 fs.writeFileSync(f,Buffer.from(b64,'base64'));return f;
});
app.whenReady().then(create);app.on('window-all-closed',()=>app.quit());
