/* Cart module — persisted in localStorage under "sd_cart". Item: {id,size,color,qty} */
const Cart = {
  key:'sd_cart', promoKey:'sd_promo',
  get(){ try{return JSON.parse(localStorage.getItem(this.key))||[]}catch(e){return []} },
  save(c){ localStorage.setItem(this.key,JSON.stringify(c)); this.badge(true); },
  add(id,size,color,qty=1){
    const c=this.get(), it=c.find(i=>i.id===id&&i.size===size&&i.color===color);
    it? it.qty=Math.min(10,it.qty+qty) : c.push({id,size,color,qty}); this.save(c);
  },
  remove(i){ const c=this.get(); c.splice(i,1); this.save(c); },
  setQty(i,q){ const c=this.get(); if(q<1) return this.remove(i); c[i].qty=Math.min(10,q); this.save(c); },
  setSize(i,s){ const c=this.get(); const t=c[i]; t.size=s;
    const dup=c.findIndex((x,j)=>j!==i&&x.id===t.id&&x.size===s&&x.color===t.color);
    if(dup>-1){c[dup].qty+=t.qty;c.splice(i,1)} this.save(c); },
  clear(){ localStorage.removeItem(this.key); this.badge(); },
  count(){ return this.get().reduce((a,i)=>a+i.qty,0); },
  promo(){ return localStorage.getItem(this.promoKey)||''; },
  applyPromo(code){ code=code.trim().toUpperCase(); if(code==='DISTRICT10'){localStorage.setItem(this.promoKey,code);return true} return false; },
  totals(shipMethod){
    const items=this.get().map(i=>({...i,p:getProduct(i.id)})).filter(i=>i.p);
    const original=items.reduce((a,i)=>a+(i.p.old||i.p.price)*i.qty,0);
    const subtotal=items.reduce((a,i)=>a+i.p.price*i.qty,0);
    const saleSavings=original-subtotal;
    const promoDisc=this.promo()==='DISTRICT10'?subtotal*0.10:0;
    const after=subtotal-promoDisc;
    let shipping=after===0?0:(after>=150?0:12);
    if(shipMethod==='express'&&after>0) shipping=18; if(shipMethod==='pickup') shipping=0;
    return {items,original,subtotal,saleSavings,promoDisc,shipping,total:after+shipping};
  },
  badge(bump){
    document.querySelectorAll('[data-cart-count]').forEach(e=>{e.textContent=this.count()});
    if(bump) document.querySelectorAll('.cart-btn').forEach(b=>{b.classList.remove('bump');void b.offsetWidth;b.classList.add('bump')});
  }
};
