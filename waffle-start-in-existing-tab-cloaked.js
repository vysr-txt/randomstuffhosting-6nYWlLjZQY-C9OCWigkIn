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

const content=document.createElement("div");
content.style.cssText="padding:16px;height:calc(100% - 38px);box-sizing:border-box;overflow:auto;";
content.textContent="Hello World!";

let minimized=false;
let dragging=false;
let offsetX=0,offsetY=0;

const makeButton=(symbol,action)=>{
const b=document.createElement("button");
b.innerHTML=symbol;
b.style.cssText="width:46px;height:38px;border:0;background:transparent;display:flex;align-items:center;justify-content:center;cursor:pointer;color:#222;transition:background .15s ease,color .15s ease;padding:0;";
b.onclick=action;
buttons.appendChild(b);
return b;
};

const minimize=makeButton(
'<svg width="11" height="11" viewBox="0 0 12 12"><path d="M1 6h10" stroke="currentColor" stroke-width="1"/></svg>',
()=>{
if(minimized)return;
minimized=true;
win.animate([
{transform:"translateY(0) scale(1)",opacity:1},
{transform:"translateY(65vh) scale(.08)",opacity:0}
],{
duration:150,
easing:"cubic-bezier(.4,0,1,1)",
fill:"forwards"
}).onfinish=()=>win.style.display="none";
}
);

const maximize=makeButton(
'<svg width="10" height="10" viewBox="0 0 12 12"><rect x="1.5" y="1.5" width="9" height="9" fill="none" stroke="currentColor" stroke-width="1"/></svg>',
()=>{}
);
maximize.disabled=true;
maximize.style.cssText+="color:#aaa;cursor:default;";

const close=makeButton(
'<svg width="11" height="11" viewBox="0 0 12 12"><path d="M2 2l8 8M10 2L2 10" stroke="currentColor" stroke-width="1.2"/></svg>',
()=>win.remove()
);

close.addEventListener("mouseenter",()=>{
close.style.background="#e81123";
close.style.color="#fff";
});

close.addEventListener("mouseleave",()=>{
close.style.background="transparent";
close.style.color="#222";
});

title.append(name,buttons);
win.append(title,content);
document.body.appendChild(win);

document.addEventListener("keydown",e=>{
if(e.code==="ShiftRight"&&minimized){
minimized=false;
win.style.display="block";
win.animate([
{transform:"translateY(65vh) scale(.08)",opacity:0},
{transform:"translateY(0) scale(1)",opacity:1}
],{
duration:150,
easing:"cubic-bezier(0,0,.2,1)",
fill:"forwards"
});
}
});

title.addEventListener("mousedown",e=>{
if(e.target.closest("button")||minimized)return;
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

})();
