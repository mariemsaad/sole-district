/* Wishlist module — array of product ids in localStorage "sd_wish" */
const Wish = {
  key:'sd_wish',
  get(){ try{return JSON.parse(localStorage.getItem(this.key))||[]}catch(e){return []} },
  has(id){ return this.get().includes(id); },
  toggle(id){ let w=this.get(); const on=!w.includes(id); w=on?[...w,id]:w.filter(x=>x!==id);
    localStorage.setItem(this.key,JSON.stringify(w)); this.badge(); return on; },
  badge(){ document.querySelectorAll('[data-wish-count]').forEach(e=>e.textContent=this.get().length);
    document.querySelectorAll('[data-wish]').forEach(b=>b.classList.toggle('on',this.has(+b.dataset.wish))); }
};
