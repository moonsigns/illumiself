const API=(window.location.hostname==='localhost'?'http://localhost:5001/v1':(process.env.REACT_APP_BASE_URL||'https://illumiself-backend-1984b8bd07d5.herokuapp.com/v1')).replace(/\/+$/,'').replace(/\/le3ed-quote-system$/i,'')+'/le3ed-quote-system';
const randomHex=bytes=>Array.from(window.crypto.getRandomValues(new Uint8Array(bytes)),v=>v.toString(16).padStart(2,'0')).join('');
export function validateCustomer(customer){
 const length=field=>String(customer[field]||'').trim().length;
 const digits=String(customer.whatsapp||'').replace(/\D/g,'');
 const email=String(customer.email||'').trim();
 return {title:length('title')>=6,name:length('name')>=3,company:!length('company')||length('company')>=3,whatsapp:/^[1-9][0-9]9[0-9]{8}$/.test(digits.length===9?'51'+digits:digits),email:!email||/^[^\s@]+@[^\s@]+\.com(?:\.[a-z]{2})?$/i.test(email)};
}
export function makeRequest(customer,cart){
 const name=(customer.name||'').trim(),title=(customer.title||'').trim(),whatsapp=(customer.whatsapp||'').trim();
 if(!Object.values(validateCustomer(customer)).every(Boolean))throw new Error('Informe título, nome e WhatsApp válido.');
 const slug=name.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,48)||'cliente';
 const email=(customer.email||'').trim().toLowerCase()||`${slug}-illumiself@auto.com`;
 const body={requestId:cart.requestId||randomHex(16),editToken:cart.editToken||randomHex(32),customer:{name,title,company:(customer.company||'').trim(),email,whatsapp},items:cart.items.map(({id,quantity,room})=>({id,quantity,room:room||''}))};
 if(Number.isSafeInteger(cart.revision)){body.expectedRevision=cart.revision;body.operationId=randomHex(16);}
 return body;
}
export async function sendRequest(body,onProcessing){
 const payload=JSON.stringify(body);
 for(let attempt=0;attempt<2;attempt++){
  const controller=new AbortController();const timer=setTimeout(()=>controller.abort(),27000);
  try{
   const response=await fetch(API+'/public/quote-requests',{method:'POST',headers:{'Content-Type':'application/json'},body:payload,signal:controller.signal});
   const data=await response.json();
   if(response.status===202){if(attempt===0){onProcessing();continue;}throw new Error('O processamento está demorando mais que o esperado. Tente novamente para consultar a mesma solicitação.');}
   if(!response.ok||data.success!==true)throw Object.assign(new Error(data.error||'Não foi possível concluir a solicitação.'),{status:response.status});
   if(!Number.isSafeInteger(data.revision)||!data.quoteNumber||typeof data.pdfUrl!=='string'||!/^https:\/\//i.test(data.pdfUrl))throw new Error('Resposta incompleta. Tente recuperar a solicitação.');
   return data;
  }catch(error){if(error.name==='AbortError'){if(attempt===0){onProcessing();continue;}throw new Error('Tempo de espera excedido. Tente novamente para recuperar a solicitação.');}throw error;}finally{clearTimeout(timer);}
 }
}
