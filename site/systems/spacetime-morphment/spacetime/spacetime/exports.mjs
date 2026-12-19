// Offline, standard ZIP writer (stored method). Used for source bundles and editable PowerPoint.
import {escapeXML} from './media.mjs';
const encoder=new TextEncoder();
const crcTable=Uint32Array.from({length:256},(_,i)=>{let n=i;for(let j=0;j<8;j++)n=(n&1)?0xedb88320^(n>>>1):n>>>1;return n>>>0;});
const crc32=bytes=>{let c=0xffffffff;for(const b of bytes)c=crcTable[(c^b)&255]^(c>>>8);return (c^0xffffffff)>>>0;};
export function zipStore(entries){
 const files=[],central=[];let offset=0;const names=new Set();
 for(const f of entries){
  if(!f.name||names.has(f.name)||f.name.startsWith('/')||f.name.split('/').includes('..'))throw Error('unsafe or duplicate archive name');
  names.add(f.name);const name=encoder.encode(f.name),data=typeof f.content==='string'?encoder.encode(f.content):Uint8Array.from(f.bytes??f.content),crc=crc32(data);
  const h=new Uint8Array(30),v=new DataView(h.buffer);v.setUint32(0,0x04034b50,true);v.setUint16(4,20,true);v.setUint16(6,0x800,true);v.setUint32(14,crc,true);v.setUint32(18,data.length,true);v.setUint32(22,data.length,true);v.setUint16(26,name.length,true);
  const c=new Uint8Array(46),w=new DataView(c.buffer);w.setUint32(0,0x02014b50,true);w.setUint16(4,20,true);w.setUint16(6,20,true);w.setUint16(8,0x800,true);w.setUint32(16,crc,true);w.setUint32(20,data.length,true);w.setUint32(24,data.length,true);w.setUint16(28,name.length,true);w.setUint32(42,offset,true);
  files.push(h,name,data);central.push(c,name);offset+=h.length+name.length+data.length;
 }
 if(entries.length>65535)throw Error('ZIP64 not supported');
 const size=central.reduce((n,x)=>n+x.length,0),end=new Uint8Array(22),e=new DataView(end.buffer);e.setUint32(0,0x06054b50,true);e.setUint16(8,entries.length,true);e.setUint16(10,entries.length,true);e.setUint32(12,size,true);e.setUint32(16,offset,true);
 const all=new Uint8Array(offset+size+22);let i=0;for(const b of [...files,...central,end]){all.set(b,i);i+=b.length;}return all;
}
const xml='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
const rel='http://schemas.openxmlformats.org/package/2006/relationships',doc='http://schemas.openxmlformats.org/officeDocument/2006/relationships',p='http://schemas.openxmlformats.org/presentationml/2006/main',a='http://schemas.openxmlformats.org/drawingml/2006/main';
const rels=items=>xml+'<Relationships xmlns="'+rel+'">'+items.map(([id,type,target])=>'<Relationship Id="'+id+'" Type="'+doc+'/'+type+'" Target="'+target+'"/>').join('')+'</Relationships>';
const shape=(id,y,h,lines,size,color)=>'<p:sp><p:nvSpPr><p:cNvPr id="'+id+'" name="Text '+id+'"/><p:cNvSpPr txBox="1"/><p:nvPr/></p:nvSpPr><p:spPr><a:xfrm><a:off x="600000" y="'+y+'"/><a:ext cx="10900000" cy="'+h+'"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom><a:noFill/></p:spPr><p:txBody><a:bodyPr wrap="square"/><a:lstStyle/>'+lines.map(t=>'<a:p><a:r><a:rPr lang="en-US" sz="'+size+'"><a:solidFill><a:srgbClr val="'+color+'"/></a:solidFill></a:rPr><a:t>'+escapeXML(String(t).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g,''))+'</a:t></a:r></a:p>').join('')+'</p:txBody></p:sp>';
const tree='<p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr>';
const ns=' xmlns:a="'+a+'" xmlns:r="'+doc+'" xmlns:p="'+p+'"';
const clr='<p:clrMap accent1="accent1" accent2="accent2" accent3="accent3" accent4="accent4" accent5="accent5" accent6="accent6" bg1="lt1" bg2="lt2" folHlink="folHlink" hlink="hlink" tx1="dk1" tx2="dk2"/>';
const theme=xml+'<a:theme xmlns:a="'+a+'" name="Synthia"><a:themeElements><a:clrScheme name="Synthia">'+[['dk1','15252C'],['lt1','FFFFFF'],['dk2','273F47'],['lt2','E7F3EC'],['accent1','317F70'],['accent2','427FAD'],['accent3','BDA15F'],['accent4','965F93'],['accent5','7B915F'],['accent6','D97862'],['hlink','235384'],['folHlink','A04E86']].map(([k,v])=>'<a:'+k+'><a:srgbClr val="'+v+'"/></a:'+k+'>').join('')+'</a:clrScheme><a:fontScheme name="System"><a:majorFont><a:latin typeface="Arial"/><a:ea typeface=""/><a:cs typeface=""/></a:majorFont><a:minorFont><a:latin typeface="Arial"/><a:ea typeface=""/><a:cs typeface=""/></a:minorFont></a:fontScheme><a:fmtScheme name="Synthia"><a:fillStyleLst>'+('<a:solidFill><a:schemeClr val="phClr"/></a:solidFill>').repeat(3)+'</a:fillStyleLst><a:lnStyleLst>'+('<a:ln w="9525"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:ln>').repeat(3)+'</a:lnStyleLst><a:effectStyleLst>'+('<a:effectStyle><a:effectLst/></a:effectStyle>').repeat(3)+'</a:effectStyleLst><a:bgFillStyleLst>'+('<a:solidFill><a:schemeClr val="phClr"/></a:solidFill>').repeat(3)+'</a:bgFillStyleLst></a:fmtScheme></a:themeElements></a:theme>';
export function powerPoint(slides){
 if(!Array.isArray(slides)||!slides.length)throw Error('slides required');
 const manifest=[['/ppt/presentation.xml','presentation.main'],['/ppt/slideMasters/slideMaster1.xml','slideMaster'],['/ppt/slideLayouts/slideLayout1.xml','slideLayout'],['/ppt/theme/theme1.xml','theme']];
 slides.forEach((_,i)=>manifest.push(['/ppt/slides/slide'+(i+1)+'.xml','slide']));
 const entries=[{name:'[Content_Types].xml',content:xml+'<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/>'+manifest.map(([path,type])=>'<Override PartName="'+path+'" ContentType="application/vnd.openxmlformats-officedocument.'+(type==='theme'?'theme+xml':'presentationml.'+type+'+xml')+'"/>').join('')+'</Types>'},
 {name:'_rels/.rels',content:rels([['rId1','officeDocument','ppt/presentation.xml']])},
 {name:'ppt/presentation.xml',content:xml+'<p:presentation'+ns+'><p:sldMasterIdLst><p:sldMasterId id="2147483648" r:id="rId1"/></p:sldMasterIdLst><p:sldIdLst>'+slides.map((_,i)=>'<p:sldId id="'+(256+i)+'" r:id="rId'+(i+2)+'"/>').join('')+'</p:sldIdLst><p:sldSz cx="12192000" cy="6858000" type="screen16x9"/><p:notesSz cx="6858000" cy="9144000"/></p:presentation>'},
 {name:'ppt/_rels/presentation.xml.rels',content:rels([['rId1','slideMaster','slideMasters/slideMaster1.xml'],...slides.map((_,i)=>['rId'+(i+2),'slide','slides/slide'+(i+1)+'.xml'])])},
 {name:'ppt/slideMasters/slideMaster1.xml',content:xml+'<p:sldMaster'+ns+'><p:cSld><p:spTree>'+tree+'</p:spTree></p:cSld>'+clr+'<p:sldLayoutIdLst><p:sldLayoutId id="2147483649" r:id="rId1"/></p:sldLayoutIdLst></p:sldMaster>'},
 {name:'ppt/slideMasters/_rels/slideMaster1.xml.rels',content:rels([['rId1','slideLayout','../slideLayouts/slideLayout1.xml'],['rId2','theme','../theme/theme1.xml']])},
 {name:'ppt/slideLayouts/slideLayout1.xml',content:xml+'<p:sldLayout'+ns+' type="blank" preserve="1"><p:cSld name="Blank"><p:spTree>'+tree+'</p:spTree></p:cSld><p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr></p:sldLayout>'},
 {name:'ppt/slideLayouts/_rels/slideLayout1.xml.rels',content:rels([['rId1','slideMaster','../slideMasters/slideMaster1.xml']])},
 {name:'ppt/theme/theme1.xml',content:theme}];
 slides.forEach((s,i)=>{entries.push({name:'ppt/slides/slide'+(i+1)+'.xml',content:xml+'<p:sld'+ns+'><p:cSld><p:bg><p:bgPr><a:solidFill><a:srgbClr val="F3F8F5"/></a:solidFill><a:effectLst/></p:bgPr></p:bg><p:spTree>'+tree+shape(2,450000,1000000,[s.title],3200,'215C51')+shape(3,1750000,4650000,s.lines,2100,'15252C')+'</p:spTree></p:cSld><p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr></p:sld>'},{name:'ppt/slides/_rels/slide'+(i+1)+'.xml.rels',content:rels([['rId1','slideLayout','../slideLayouts/slideLayout1.xml']])});});
 return zipStore(entries);
}
export function presentationFor(world){
 const p=world.world.premise,events=world.world.events;
 return powerPoint([{title:p.title,lines:[p.genres.join(' / '),String(p.goal??'Adventure and exploration')]},...Array.from({length:Math.ceil(events.length/3)},(_,i)=>({title:'Scene '+(i+1),lines:events.slice(i*3,i*3+3).map(e=>String(e.prose??e.action).slice(0,140))})),{title:'Evaluation',lines:world.reward.checks.map(c=>String(c.id??c.name)+' — '+String(c.passed??c.valid??c.robustness))}]);
}
