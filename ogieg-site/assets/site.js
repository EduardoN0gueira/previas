(function(){
  var d=document,root=d.documentElement;
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if('IntersectionObserver' in window&&!reduce){
    root.classList.add('js');
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{rootMargin:'0px 0px -6% 0px',threshold:.05});
    d.querySelectorAll('.rv').forEach(function(el){io.observe(el);});
  }

  /* menu do telemóvel */
  var mb=d.getElementById('menuB'),mn=d.getElementById('mnav');
  if(mb&&mn){mb.addEventListener('click',function(){var o=mn.classList.toggle('open');mb.setAttribute('aria-expanded',o?'true':'false');});}

  /* galeria: filtros + ampliação com setas */
  var gal=d.getElementById('gal');
  if(gal){
    var items=[].slice.call(gal.querySelectorAll('.g'));
    var fb=d.querySelectorAll('.filters button');
    fb.forEach(function(b){b.addEventListener('click',function(){
      var f=b.getAttribute('data-f');
      fb.forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false');});
      items.forEach(function(g){g.hidden=!(f==='all'||g.getAttribute('data-cat')===f);});
    });});
    var lb=d.getElementById('lb'),li=d.getElementById('lbImg'),lc=d.getElementById('lbCap'),cur=0;
    function vis(){return items.filter(function(g){return !g.hidden;});}
    function show(i){var v=vis();if(!v.length)return;cur=(i+v.length)%v.length;var g=v[cur];li.src=g.getAttribute('data-full');li.alt=g.querySelector('img').alt;lc.textContent=g.getAttribute('data-cap');}
    gal.addEventListener('click',function(ev){var b=ev.target.closest('.g');if(!b||!lb.showModal)return;show(vis().indexOf(b));lb.showModal();});
    d.getElementById('lbX').addEventListener('click',function(){lb.close();});
    d.getElementById('lbP').addEventListener('click',function(){show(cur-1);});
    d.getElementById('lbN').addEventListener('click',function(){show(cur+1);});
    lb.addEventListener('click',function(ev){if(ev.target===lb||ev.target.classList.contains('lb-in'))lb.close();});
    lb.addEventListener('keydown',function(ev){if(ev.key==='ArrowLeft')show(cur-1);if(ev.key==='ArrowRight')show(cur+1);});
    var x0=null;
    lb.addEventListener('touchstart',function(ev){x0=ev.touches[0].clientX;},{passive:true});
    lb.addEventListener('touchend',function(ev){if(x0===null)return;var dx=ev.changedTouches[0].clientX-x0;if(Math.abs(dx)>40)show(cur+(dx<0?1:-1));x0=null;});
  }

  /* formulário: serviço vindo do link e envio por e-mail */
  var form=d.getElementById('form');
  if(form){
    var m=/[?&]servico=([^&]+)/.exec(location.search);
    if(m){var s=decodeURIComponent(m[1].replace(/\+/g,' '));var sel=form.elements.servico;[].forEach.call(sel.options,function(o){if(o.value===s)sel.value=s;});}
    form.addEventListener('submit',function(ev){
      ev.preventDefault();
      var v=function(n){return (form.elements[n].value||'').trim();};
      var body='Nome: '+v('nome')+'\nTelefone: '+v('telefone')+'\nE-mail: '+v('email')+'\nServiço: '+v('servico')+'\nLocal da obra: '+v('local')+'\n\n'+v('mensagem');
      location.href='mailto:info@ogieg-construction.com?subject='+encodeURIComponent('Pedido de orçamento: '+v('servico'))+'&body='+encodeURIComponent(body);
    });
  }
})();
