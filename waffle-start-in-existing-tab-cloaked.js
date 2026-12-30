console.log("Starting...");

(()=>{
const win=document.createElement("div");
win.style.cssText="position:fixed;top:100px;left:100px;width:600px;height:400px;background:#fff;color:#222;border:1px solid #888;border-radius:8px;box-shadow:0 12px 40px #0005;z-index:2147483647;font:14px 'Segoe UI',sans-serif;overflow:hidden;resize:both;min-width:280px;min-height:180px;";

const title=document.createElement("div");
title.style.cssText="height:38px;background:#f3f3f3;display:flex;align-items:center;justify-content:space-between;padding-left:12px;cursor:move;user-select:none;";

const name=document.createElement("span");
name.textContent="Waffle Window";

const buttons=document.createElement("div");
buttons.style.cssText="display:flex;height:100%;";

const makeButton=(symbol,hover,action)=>{
const b=document.createElement("button");
b.textContent=symbol;
b.style.cssText="width:46px;border:0;background:transparent;font-size:16px;cursor:pointer;color:#222;";
b.onmouseenter=()=>b.style.background=hover;
b.onmouseleave=()=>b.style.background="transparent";
b.onclick=action;
buttons.appendChild(b);
};

const content=document.createElement("div");
content.style.cssText="padding:16px;height:calc(100% - 38px);box-sizing:border-box;overflow:auto;";
content.textContent="Hello World!";

let maximized=false,previous={};

makeButton("—","#ddd",()=>win.style.display="none");
makeButton("□","#ddd",()=>{
if(!maximized){
previous={top:win.style.top,left:win.style.left,width:win.style.width,height:win.style.height};
Object.assign(win.style,{top:"0",left:"0",width:"100vw",height:"100vh",borderRadius:"0"});
}else{
Object.assign(win.style,previous);
win.style.borderRadius="8px";
}
maximized=!maximized;
});
makeButton("×","#e81123",()=>win.remove());

title.append(name,buttons);
win.append(title,content);
document.body.appendChild(win);

let dragging=false,offsetX=0,offsetY=0;

title.addEventListener("mousedown",e=>{
if(e.target.closest("button")||maximized)return;
dragging=true;
offsetX=e.clientX-win.offsetLeft;
offsetY=e.clientY-win.offsetTop;
});

document.addEventListener("mousemove",e=>{
if(!dragging)return;
win.style.left=Math.max(0,Math.min(innerWidth-win.offsetWidth,e.clientX-offsetX))+"px";
win.style.top=Math.max(0,Math.min(innerHeight-38,e.clientY-offsetY))+"px";
});

document.addEventListener("mouseup",()=>dragging=false);

title.addEventListener("dblclick",e=>{
if(!e.target.closest("button"))buttons.children[1].click();
});
})();
