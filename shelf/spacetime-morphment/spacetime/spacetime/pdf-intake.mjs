// PDF.js loaded lazily; page text only, no scripts, OCR, external fetch or PDF rendering.
export async function extractPDF(pdfjs,data,options={}){
 if(!(data instanceof Uint8Array)||data.byteLength>64*1024*1024)throw Error('PDF intake limited to 64 MB');
 const task=pdfjs.getDocument({data,disableFontFace:true,isEvalSupported:false,useWasm:false,disableAutoFetch:true,useSystemFonts:false,stopAtErrors:true,...options});
 let doc;
 try{
  doc=await task.promise;if(doc.numPages>600)throw Error('PDF page limit 600; split this file');
  let text='';
  for(let page=1;page<=doc.numPages;page++){
   const p=await doc.getPage(page),content=await p.getTextContent();
   text+=content.items.map(x=>x.str??'').join(' ')+'\n';p.cleanup();
   if(text.length>2000000)throw Error('PDF text exceeds intake budget; split file');
  }
  if(!text.trim())throw Error('No selectable text found; OCR is not installed');
  return text;
 }finally{if(doc)await doc.destroy();else await task.destroy();}
}
