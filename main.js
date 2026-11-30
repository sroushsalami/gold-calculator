const {app,BrowserWindow}=require('electron');const path=require('path');
function create(){const w=new BrowserWindow({width:470,height:900,autoHideMenuBar:true,title:'ماشین حساب عیار طلا',icon:path.join(__dirname,'www','icon-512.png')});w.setMenu(null);w.loadFile(path.join(__dirname,'www','index.html'))}
app.whenReady().then(create);app.on('window-all-closed',()=>app.quit());
