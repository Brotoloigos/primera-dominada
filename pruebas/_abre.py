"""Las pruebas de contenido trabajan con todo desplegado: el plan antes de empezar, los días plegados y los grupos de ajustes.
Si la prueba guarda r.tab, la app abre en esa pestaña (TDHPestana).
Los pliegues en sí se prueban en p21_simple.py, que no importa este módulo."""
from playwright.sync_api import Browser,BrowserContext
JS="""(()=>{Object.defineProperty(window,'TDHPestana',{get(){try{return (JSON.parse(localStorage.getItem('tdh-templo-v1')||'{}')).tab}catch(e){}}});
const f=()=>document.querySelectorAll('details.dia-p:not([open]),details.aj-g:not([open]),#planver:not([open])').forEach(d=>{d.open=true});
new MutationObserver(f).observe(document,{subtree:true,childList:true});document.addEventListener('DOMContentLoaded',f)})()"""
_c,_p=Browser.new_context,Browser.new_page
def ctx(s,**k): c=_c(s,**k);c.add_init_script(JS);return c
def pag(s,**k): g=_p(s,**k);g.add_init_script(JS);return g
Browser.new_context,Browser.new_page=ctx,pag
