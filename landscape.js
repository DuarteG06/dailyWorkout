// A small, deterministic panorama. Draw once per theme and viewport size.
function drawScene(canvas, theme) {
  const box = canvas.getBoundingClientRect();
  const scale = Math.min(2, window.devicePixelRatio || 1);
  const w = Math.round(box.width * scale), h = Math.round(box.height * scale);
  const key = [w,h,theme].join('/');
  if (!w || !h || canvas.dataset.scene === key) return;
  canvas.dataset.scene = key;
  canvas.width = w;
  canvas.height = h;
  const g = canvas.getContext("2d");
  let seed = 8910 + theme * 698;
  const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const narrow = w/h < 2.6;
  const sx = w * (narrow ? .775 : .742), sy = h * (narrow ? .29 : .34);
  const water = h*.743;
  const colors = [
    ["#437c91","#9ac6bf","#ffda99","#fba267","#969b8e","#537f83","#2e626d","#174552","#092a3b","#041922"],
    ["#5d6596","#d1aac2","#ffcd98","#ff9066","#b98c93","#956b85","#604873","#3a3658","#222542","#101629"],
    ["#49748a","#92bdc1","#ebe5b8","#fbb478","#819497","#417d84","#2d6867","#194a50","#0e3438","#051d25"],
    ["#526699","#95aed5","#ffd6b0","#ffa787","#9f8ea8","#7676a0","#505982","#253d65","#14294a","#091932"],
    ["#6d497d","#da7f78","#ffda89","#ff9956","#ba7464","#90556a","#633859","#46294b","#271e37","#161228"]
  ][theme];
  function gradient(y, end, stops) {
    const grad = g.createLinearGradient(0,y,0,end);
    stops.forEach(([p,c])=>grad.addColorStop(p,c));
    return grad;
  }
  g.fillStyle=gradient(0,water,[[0,colors[0]],[.44,colors[1]],[.77,colors[2]],[1,colors[3]]]);
  g.fillRect(0,0,w,h);
  const halo=g.createRadialGradient(sx,sy,0,sx,sy,h*.8);
  halo.addColorStop(0,"#fff4bcf0");halo.addColorStop(.4,"#ffe7a573");halo.addColorStop(1,"#ffdf9500");
  g.fillStyle=halo;g.fillRect(0,0,w,water);
  g.fillStyle="#fff7cd";
  g.beginPath();g.arc(sx,sy,h*.123,0,Math.PI*2);g.fill();

  function pine(x,y,size) {
    g.beginPath();
    g.moveTo(x,y-size);
    for(const dir of [1,-1]) {
      g.moveTo(x,y-size);
      for(let j=1;j<=7;j++) {
        const d=size*j/7;
        g.lineTo(x+dir*d*(.1+.13*rand()),y-size+d);
        g.lineTo(x+dir*d*.06,y-size+d*.88);
      }
      g.lineTo(x,y);g.closePath();
    }
    g.fill();
  }
  // Midpoint displacement gives each ridge its own irregular rock silhouette.
  function ridge(points, color, roughness, trees, base) {
    const line=[];
    function segment(x,y,X,Y,r) {
      if(X-x<2*scale) { line.push([x,y]);return; }
      const m=(x+X)/2, n=(y+Y)/2+(rand()-.5)*r;
      segment(x,y,m,n,r*.57);segment(m,n,X,Y,r*.57);
    }
    points.slice(1).forEach(([x,y],i)=>segment(points[i][0]*w,points[i][1]*h,x*w,y*h,roughness*h));
    g.fillStyle=color;
    g.beginPath();g.moveTo(0,base);
    for(const [x,y] of line) g.lineTo(x,Math.min(y,base));
    g.lineTo(w,Math.min(points.at(-1)[1]*h,base));g.lineTo(w,base);g.closePath();g.fill();
    if(trees) for(const [x,y] of line) if(y<base)pine(x,y+scale*2,h*trees*(.15+.85*rand()));
  }
  ridge([[0,.3],[.44,.32],[.56,.54],[.62,.39],[.7,.54],[.78,.51],[.87,.34],[1,.25]],colors[4],.14,0,water);
  ridge([[0,.21],[.38,.29],[.46,.46],[.55,.33],[.63,.51],[.705,.62],[.77,.57],[.9,.45],[1,.25]],colors[5],.1,0,water);
  ridge([[0,.19],[.32,.32],[.51,.44],[.65,.67],[.725,.70],[.85,.56],[1,.39]],colors[6],.075,.02,water);
  g.fillStyle=gradient(water,h,[[0,colors[1]],[1,colors[7]]]);g.fillRect(0,water,w,h);
  const reflection=g.createRadialGradient(sx,water,0,sx,water,h*.48);
  reflection.addColorStop(0,"#ffdd9b");reflection.addColorStop(1,"#ffda9800");g.fillStyle=reflection;g.fillRect(0,water,w,h);
  for(let i=0;i<600;i++){
    const x=rand()*w,y=water+rand()*h*.27;
    g.fillStyle=rand()>.5?"#fffad94d":"#153c4f30";
    g.fillRect(x,y,h*rand()*.16,rand()*scale);
  }
  ridge([[0,.2],[.35,.39],[.5,.57],[.625,.74],[.714,.778],[.74,.81],[.84,.85],[1,.87]],colors[7],.047,.048,h*.781);
  ridge([[0,.83],[.775,.826],[.85,.72],[.93,.55],[1,.48]],colors[7],.04,.05,h*.81);
  ridge([[0,.37],[.26,.45],[.49,.72],[.57,.82],[.68,.874],[.77,.92],[1,.96]],colors[8],.044,.085,h*.881);
  ridge([[0,1.08],[.76,1.04],[.865,.9],[.955,.71],[1,.61]],colors[8],.042,.125,h);
  ridge([[0,.48],[.35,.76],[.54,.935],[.66,1.05],[1,1.1]],colors[9],.068,.15,h);
  g.fillStyle=colors[9];
  for(let i=0;i<85;i++){
    const t=rand();pine(w*(1-t*.124),h*1.03,h*(.05+(1-t)*(.16+.48*rand())));
  }
  g.strokeStyle=colors[8];g.lineWidth=Math.max(1,h*.005);g.lineCap="round";
  for(const [dx,dy,size] of [[-.31,-.085,.024],[-.405,-.13,.033],[-.49,-.048,.02]]) {
    const x=sx+dx*h,y=sy+dy*h,d=size*h;
    g.beginPath();g.moveTo(x-d,y-d*.48);g.quadraticCurveTo(x-d*.25,y-d*.43,x,y+d*.2);
    g.quadraticCurveTo(x+d*.18,y-d*.6,x+d,y-d*.83);g.stroke();
  }
  const pixels=g.getImageData(0,0,w,h);
  for(let i=0;i<pixels.data.length;i+=4){
    const noise=(rand()-.5)*11;
    for(let c=0;c<3;c++)pixels.data[i+c]+=noise;
  }
  g.putImageData(pixels,0,0);
}
