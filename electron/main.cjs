"use strict";
const {app,BrowserWindow,session}=require("electron");
const path=require("path");
function create(){
  const win=new BrowserWindow({
    width:1360,height:940,minWidth:360,minHeight:600,
    title:"Chessvan",backgroundColor:"#171a20",autoHideMenuBar:true,
    webPreferences:{contextIsolation:true,nodeIntegration:false,sandbox:true,webSecurity:true}
  });
  win.webContents.setWindowOpenHandler(()=>({action:"deny"}));
  win.webContents.on("will-navigate",(event,url)=>{if(!url.startsWith("file://"))event.preventDefault()});
  win.loadFile(path.join(__dirname,"../www/index.html"));
}
app.whenReady().then(()=>{
  session.defaultSession.webRequest.onBeforeRequest({urls:["http://*/*","https://*/*","ws://*/*","wss://*/*","ftp://*/*"]},(details,callback)=>callback({cancel:true}));
  session.defaultSession.setPermissionRequestHandler((_wc,_permission,callback)=>callback(false));
  create();
  app.on("activate",()=>{if(BrowserWindow.getAllWindows().length===0)create()});
});
app.on("window-all-closed",()=>{if(process.platform!=="darwin")app.quit()});
