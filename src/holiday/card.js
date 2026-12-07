export function wrapText(text, fits, maxLines=5) {
  const lines=[];
  let line='';
  for (const char of Array.from(text)) {
    if(char==='\n') { lines.push(line);line=''; }
    else if(line && !fits(line+char)) { lines.push(line);line=char; }
    else line+=char;
  }
  if(line || !lines.length)lines.push(line);
  if(lines.length<=maxLines)return lines;
  const result=lines.slice(0,maxLines);let last=result[maxLines-1];while(last&&!fits(last+'…'))last=last.slice(0,-1);result[maxLines-1]=last+'…';return result;
}
export async function createCardImage({recipient,message,sealed,box,ribbon}) {
  const canvas=document.createElement('canvas');canvas.width=1200;canvas.height=1500;
  const ctx=canvas.getContext('2d');if(!ctx)throw new Error('Canvas unavailable');
  ctx.fillStyle='#FAF7F2';ctx.fillRect(0,0,1200,1500);
  ctx.fillStyle=box.color;ctx.fillRect(40,40,1120,1420);
  ctx.fillStyle='#FAF7F2';ctx.fillRect(95,95,1010,1310);
  ctx.strokeStyle='#B28A42';ctx.lineWidth=2;ctx.strokeRect(118,118,964,1264);ctx.strokeRect(132,132,936,1236);
  ctx.fillStyle=ribbon.color;ctx.fillRect(40,700,80,100);ctx.fillRect(1080,700,80,100);
  ctx.fillStyle='#4A151B';ctx.textAlign='center';ctx.textBaseline='middle';
  ctx.font='36px Georgia, serif';ctx.fillText('S A B O N',600,222);
  ctx.fillStyle='#132924';ctx.font='italic 78px Georgia, serif';ctx.fillText('A little magic',600,407);ctx.fillText('for you.',600,495);
  ctx.strokeStyle='#B28A42';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(420,583);ctx.lineTo(780,583);ctx.stroke();
  ctx.font='31px "Malgun Gothic", "Apple SD Gothic Neo", sans-serif';ctx.fillStyle='#4A151B';const to=recipient.trim();
  if(to)ctx.fillText(`To. ${to}`,600,660,850);
  ctx.font='36px "Malgun Gothic", "Apple SD Gothic Neo", sans-serif';ctx.fillStyle='#132924';
  const lines=wrapText(message.trim()||'당신의 겨울이 따뜻한 순간으로 가득하기를.',line=>ctx.measureText(line).width<=820,7);
  lines.forEach((line,i)=>ctx.fillText(line,600,750+i*58));
  if(sealed){ctx.fillStyle='#D8B878';ctx.strokeStyle='#B28A42';ctx.lineWidth=4;ctx.beginPath();ctx.arc(600,1230,66,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.beginPath();ctx.arc(600,1230,53,0,Math.PI*2);ctx.stroke();ctx.fillStyle='#4A151B';ctx.font='italic 65px Georgia, serif';ctx.fillText('S',600,1234);}
  ctx.font='21px Arial, sans-serif';ctx.fillStyle='#555555';ctx.fillText('THE ENCHANTED HOLIDAY BOUTIQUE',600,1338);
  return new Promise((resolve,reject)=>canvas.toBlob(blob=>blob?resolve(blob):reject(new Error('Image unavailable')),'image/png'));
}
