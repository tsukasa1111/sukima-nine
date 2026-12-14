'use strict';

// Nine original miniature prints. Coordinates are in a 100 × 100 square.
function illustration(index) {
  const art=document.createElement('canvas');
  art.width=art.height=440;
  const c=art.getContext('2d');
  c.scale(4.4,4.4);
  function rect(x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h);}
  function circle(x,y,r,color,ry=r){
    c.fillStyle=color;c.beginPath();c.ellipse(x,y,r,ry,0,0,2*Math.PI);c.fill();
  }
  function path(d,color){
    c.fillStyle=color;c.fill(new Path2D(d));
  }
  function line(d,color,width=1) {
    c.strokeStyle=color;c.lineWidth=width;c.stroke(new Path2D(d));
  }
  let seed = (index+8)*1389;
  const random=()=> (seed=seed*16807%2147483647)/2147483647;
  const ink='#173f43', paper='#fff0ce', peach='#fc9964', red='#de4f36', gold='#ffca52';
  function birds(x,y,color) {
    for(let i=0;i<3;i++) {
      const a=x+10*i,b=y+[1,-4,4][i];
      line('M'+a+' '+b+'q2-1 4 2q2-3 5-2',color,1.1);
    }
  }
  if(index===0){
    rect(0,0,100,100,'#a7d1db');
    circle(71,24,14,'#ff7852');
    path('M-10 77Q34 53 46 30H56Q66 52 115 78Z','#326285');
    path('M32 48Q40 41 46 30H56Q61 40 72 50L58 43L56 51L50 42L42 47L44 41Z','#fffae5');
    path('M0 60L12 57L28 62L45 57L77 65L100 55V100H0Z',ink);
    rect(0,69,100,31,'#5a94a8');
    for(let i=0;i<39;i++)rect(random()*100,69+random()*30,random()*15,.7,'#93c0c0');
    for(let x=-6;x<104;x+=6) {
      const h=Math.abs(x-50)*.5+random()*15;
      path('M'+x+' '+(103-h)+'l-7 '+h+'h14Z',ink);
    }
  }else if(index===1){
    rect(0,0,100,100,'#dc7249');
    for(let i=1;i<135;i+=11)line('M0 '+i+'L110 '+(i-34),'#cb603a',1.7);
    circle(50,57,39,'#933c2c',34);
    circle(52,50,37,'#f7cfa0');
    circle(52,50,31,'#ffedd4');
    circle(52,50,28,'#d8b393');
    circle(79,52,11,paper,8);
    circle(79,52,6,'#ad6a41',4);
    circle(49,48,26,paper);
    circle(49,48,22,'#512e24');
    circle(49,48,19,'#b96936');
    path('M49 61C43 54 30 46 37 40Q43 34 49 43Q56 33 61 41C68 49 53 56 49 61Z',paper);
    line('M34 44Q32 56 48 64M64 44Q65 57 51 64',paper,1.2);
    path('M0 5L37 0Q31 21 0 20Z',ink);
    path('M97 103L56 102Q76 77 97 103Z',ink);
  }else if(index===2){
    rect(0,0,100,100,'#92bdc8');
    function bloom(x,y,r) {
      for(let i=0;i<10;i++) {
        const a=i*Math.PI/5;
        circle(x+Math.cos(a)*r,y+Math.sin(a)*r,r*.48,paper);
      }
      circle(x,y,r*.62,gold);
      circle(x-1,y+1,r*.45,'#ed9634');
    }
    for (const [x,y,r] of [[48,60,22],[91,16,15],[4,23,19],[91,89,19],[10,98,17]]) {
      line('M'+x+' '+y+'q14 22 10 102',ink,2.4);
      bloom(x,y,r);
    }
  }else if(index===3){
    rect(0,0,100,100,'#fbba7a');
    circle(40,32,19,paper);
    rect(0,49,100,51,'#dc6450');
    for(let i=0;i<58;i++)rect(random()*100,50+random()*50,random()*20,random()+.2,'#fa8752');
    for(let i=0;i<24;i++)rect(24+random()*17,50+i*2,random()*22,1.35,'#ffd87f');
    path('M72 41L73 65H60ZM75 46V65H86ZM57 68H87L82 73H64Z',ink);
    birds(60,24,ink);
    path('M0 73Q13 68 27 80L56 100H0Z',ink);
  }else if(index===4){
    rect(0,0,100,100,'#254f41');
    path('M0 0H100V41Q50 74 0 31Z','#366c51');
    circle(50,95,46,'#ea9648',36);
    path('M12 41L14 7L40 26H60L86 7L88 41C109 102 -9 102 12 41Z','#efa849');
    path('M18 35L19 15L35 29ZM82 35L81 15L65 29Z','#d17854');
    path('M38 26L45 25L44 38ZM51 25L57 25L52 42ZM61 26L65 28L59 37Z','#ae532e');
    circle(50,67,29,paper,17);
    circle(33,48,6,ink,8);circle(67,48,6,ink,8);
    circle(35,45,1.7,paper);circle(69,45,1.7,paper);
    path('M44 57H56Q50 68 44 57Z',ink);
    line('M50 61V65Q45 71 39 66M50 65Q56 71 61 66M2 56L23 59M5 70L24 66M98 56L77 59M95 70L76 66',ink,1.55);
    path('M23 80Q50 92 77 80L76 88Q50 97 24 88Z',red);
    circle(50,92,6,gold);
  }else if(index===5){
    rect(0,0,100,100,'#285875');
    circle(15,14,8,paper);
    const buildings=['#133049','#19394e','#386781'];
    for(let x=0;x<100;x+=10) {
      const y=28+Math.floor(random()*28);
      rect(x,y,11,100-y,buildings[Math.floor(random()*3)]);
      for(let a=x+2;a<x+9;a+=4) for(let b=y+3;b<100;b+=6) {
        if(random()>.35)rect(a,b,2,3,random()>.35?gold:'#eb7847');
      }
    }
    path('M51 5L70 92H64Q52 64 40 92H33Z','#ef713b');
    path('M51 30L54 47H48ZM47 53L44 65H58L55 53Z',paper);
    rect(42,42,18,5,'#ef713b');rect(37,66,28,6,'#ef713b');
    rect(43,43,16,2,'#ffe998');rect(38,67,26,3,'#ffe998');
    rect(50,0,2,18,red);
    path('M0 87L48 93L100 82V100H0Z','#122736');
  }else if(index===6){
    rect(0,0,100,100,'#f6ca84');
    for(let i=0;i<5;i++){
      const x=[10,43,93,28,76][i],y=[14,14,12,68,67][i];
      circle(x+1,y+4,23,'#c77836');
      circle(x,y,23,'#ff8624');
      circle(x,y,20,paper);
      for(let j=0;j<9;j++) {
        c.beginPath();
        c.moveTo(x,y);c.arc(x,y,18,j*.698,(j+1)*.698-.065);
        c.fillStyle=j%2 ? '#ff9121':'#ffb229';c.fill();
      }
      circle(x,y,3,paper);
    }
    path('M38 48Q49 14 84 30Q76 51 38 48ZM4 79Q26 74 42 103Q13 107 4 79Z','#30764b');
    line('M39 48L72 33M10 83L42 100','#86a363');
  }else if(index===7){
    rect(0,0,100,100,'#86bfd3');
    circle(34,16,8,paper);circle(24,18,5,paper);circle(44,18,7,paper,4);
    path('M0 58L17 37L41 47L66 24L100 50V88H0Z','#4c8375');
    path('M0 42Q32 50 61 62L100 46V100H0Z','#85aa55');
    path('M0 72Q54 50 100 68V100H0Z','#508959');
    path('M45 100Q90 80 63 70Q53 64 58 60Q51 66 59 71Q74 81 10 100Z','#ffe4a3');
    rect(19,52,22,16,paper);
    path('M15 53L29 40L46 53Z',red);rect(24,59,5,9,ink);rect(34,57,4,4,'#fab646');
    for(let i=0;i<65;i++)circle(random()*100,75+random()*24,random()*1.25,random()>.5?'#ffcd39':paper);
  }else{
    rect(0,0,100,100,'#162c4c');
    for(let i=0;i<100;i++)circle(random()*100,random()*100,random()*.57,paper);
    for (const [x,y,r,color] of [[16,59,24,'#fa9d85'],[82,58,26,'#8ad8db'],[45,33,33,gold]]) {
      for(let j=0;j<34;j++) {
        const a=j*Math.PI/17,t=random()*.37+.62;
        const u=Math.cos(a)*r,v=Math.sin(a)*r;
        line('M'+(x+u*.22)+' '+(y+v*.22)+'L'+(x+u*t)+' '+(y+v*t),color,.65);
        circle(x+u,y+v,1.18,color);
      }
    }
    path('M0 92L22 77L52 88L74 81L100 85V100H0Z','#101c28');
  }
  // Fine print grain.
  const frame=c.getImageData(0,0,440,440);
  for(let i=0;i<frame.data.length;i+=4) {
    const value=(random()-.5)*33;
    for(let channel=0;channel<3;channel++) frame.data[i+channel]+=value;
  }
  c.putImageData(frame,0,0);
  return art;
}
