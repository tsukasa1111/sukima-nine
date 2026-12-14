'use strict';
const $=selector=>document.querySelector(selector);
const canvas=$('#collage');
const ctx=canvas.getContext('2d');
const heading=$('#heading');
heading.value = new Date().getFullYear()+'　わたしの9枚';
const colors=[
 ['アイボリー','#fffdf6','#25473a'],['深緑','#245941','#fff6de'],['桜','#ffe0dd','#763148'],
 ['空色','#bdd9ed','#164970'],['黒','#25272a','#fff9f0']
];
const samples=['富士山','コーヒー','花','夕日','猫','タワー','オレンジ','草原','花火']
  .map((name,i)=>({sample:true,name,image:illustration(i)}));
let images=[...samples];
let previous=null;
let frame=0;
let selected=-1;
let busy=false;
let timer;
function notify(message) {
  $('#status').textContent=message;
  clearTimeout(timer);
  timer=setTimeout(()=>$('#status').textContent='',2400);
}
function render() {
  const [,bg,fg]=colors[frame];
  ctx.fillStyle=bg;
  ctx.fillRect(0,0,1440,1584);
  const text=heading.value.trim();
  canvas.setAttribute('aria-label',text||'9枚のコラージュ');
  ctx.textAlign='center';
  ctx.fillStyle=fg;
  ctx.font='700 66px "Hiragino Mincho ProN","Yu Mincho",serif';
  ctx.fillText(text,720,127,1290);
  images.forEach(({image,name},i)=>{
    const x=42+458*(i%3);
    const y=(text?186:114)+458*Math.floor(i/3);
    ctx.drawImage(image,x,y,440,440);
    const button=$('#cells').children[i];
    Object.assign(button.style,{
      left:100*x/1440+'%',top:100*y/1584+'%',
      width:100*440/1440+'%',height:100*440/1584+'%'
    });
    button.setAttribute('aria-label',(i+1)+'枚目、'+name);
    button.setAttribute('aria-pressed',String(selected===i));
    button.disabled=busy;
  });
  for(const [i,button] of Array.from($('#frames').children).entries())button.setAttribute('aria-pressed',String(frame===i));
  $('#tip').textContent=selected===-1 ? '2枚を順に選ぶと、位置が入れ替わります。' : (selected+1)+'枚目を選択中。もう一度押すと解除できます。';
  const count=images.filter(item=>!item.sample).length;
  $('#pick span').textContent=busy?'写真を読み込み中…':selected!==-1?(selected+1)+'枚目を変更':
    count===9?'写真を選び直す':count?'写真を追加（あと'+(9-count)+'枚）':'写真を選ぶ（最大9枚）';
  $('#restore').hidden=!count;
  $('#undo').disabled=busy||!previous;
  for(const el of ['#pick','#save','#share','#restore','#shuffle']) $(el).disabled=busy;
}
for(let i=0;i<9;i++){
  const button=document.createElement('button');
  button.onclick=()=>{
    if(selected===i) selected=-1;
    else if(selected===-1) selected=i;
    else {
      previous=[...images];
      [images[selected],images[i]]=[images[i],images[selected]];
      selected=-1;
    }
    render();
  };
  $('#cells').append(button);
}
colors.forEach(([label,bg,fg],i)=>{
  const button=document.createElement('button');
  button.setAttribute('aria-label',label);
  button.style.background=bg;
  button.style.color=fg;
  button.onclick=()=>{frame=i;render();};
  $('#frames').append(button);
});

$('#shuffle').onclick=()=>{
  previous=[...images];
  for(let i=8;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    [images[i],images[j]]=[images[j],images[i]];
  }
  selected=-1;
  render();
};
$('#restore').onclick=()=>{
  previous=[...images];
  images=[...samples];
  selected=-1;
  $('#error').textContent='';
  render();
};
$('#undo').onclick=()=>{
  images=previous;
  previous=null;
  selected=-1;
  $('#error').textContent='';
  render();
};
heading.oninput=render;
$('#pick').onclick=()=>{
  $('#upload').multiple=selected===-1;
  $('#upload').click();
};
async function readPhoto(file) {
  if(!/^image\/(png|jpeg|webp|avif|gif|hei[cf])$/i.test(file.type))throw Error();
  const image=new Image();
  const url=URL.createObjectURL(file);
  try {
    image.src=url;
    await image.decode();
    const w=image.naturalWidth,h=image.naturalHeight,s=Math.min(w,h);
    if(!s)throw Error();
    const tile=document.createElement('canvas');
    tile.width=tile.height=440;
    const context=tile.getContext('2d');
    context.imageSmoothingQuality='high';
    context.drawImage(image,(w-s)/2,(h-s)/2,s,s,0,0,440,440);
    return {sample:false,name:'選んだ写真',image:tile};
  } finally { URL.revokeObjectURL(url); }
}
$('#upload').onchange=async event=>{
  const files=Array.from(event.target.files);
  if(!files.length)return;
  event.target.value='';
  busy=true;
  render();
  const available=images.map((tile,i)=>tile.sample?i:-1).filter(i=>i>=0);
  const targets=selected!==-1 ? [selected] : available.length ? available : images.map((_,i)=>i);
  const incoming=[];
  let failed=0;
  for (const file of files.slice(0,targets.length)) {
    try { incoming.push(await readPhoto(file)); }
    catch { failed++; }
  }
  if(incoming.length) {
    previous=[...images];
    incoming.forEach((item,i)=>images[targets[i]]=item);
    selected=-1;
  }
  const notices=[];
  if(failed) notices.push(failed+'枚を読み込めませんでした。JPEGやPNGなど別の写真をお試しください。');
  if(files.length>targets.length)notices.push('空き枠に合わせて先頭の'+targets.length+'枚を選びました。');
  $('#error').textContent=notices.join(' ');
  busy=false;
  render();
};
attachExport(()=>canvas,'my-nine.png',notify);
render();
