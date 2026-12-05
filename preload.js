const {contextBridge,ipcRenderer}=require('electron');
contextBridge.exposeInMainWorld('native',{savePdf:(name,b64)=>ipcRenderer.invoke('save-pdf',name,b64)});
