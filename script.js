const $=i=>document.getElementById(i),fm=n=>n.toLocaleString('fr-FR')+' FCFA',q=[...document.querySelectorAll('.qty')];
let seen=false;
function up(){let t=0,c=0,l=[];q.forEach(e=>{const n=+e.querySelector('output').value;if(n){t+=n*e.dataset.p;c+=n;l.push(n+' × '+e.dataset.n+' ('+fm(n*e.dataset.p)+')')}});
$('list').innerHTML=(l.length?l:['Aucun produit pour le moment.']).map(x=>'<li>'+x+'</li>').join('');$('total').textContent=fm(t*7/10);$('plein').textContent=t?'Prix normal : '+fm(t)+', remise de 30 % déduite ci-dessous':'';
$('bar').textContent='Voir ma commande : '+fm(t);$('bar').classList.toggle('on',c>0&&!seen);
let m='Bonjour NAYA, je souhaite commander :\n'+l.join('\n')+'\nTotal normal : '+fm(t)+'\nAvec remise de 30 % (si je fais partie des 50 premiers clients) : '+fm(t*7/10)+'\nNom : '+$('nom').value+'\nAdresse : '+$('lieu').value;
$('wa').href='https://wa.me/221707390940'+(l.length?'?text='+encodeURIComponent(m):'')}
q.forEach(e=>{const o=e.querySelector('output'),[a,b]=e.querySelectorAll('button');a.onclick=()=>{o.value=Math.max(0,+o.value-1);up()};b.onclick=()=>{o.value=+o.value+1;up()}});
$('nom').oninput=$('lieu').oninput=up;
$('wa').onclick=e=>{if(!q.some(x=>+x.querySelector('output').value)){e.preventDefault();$('msg').textContent="Ajoutez d'abord au moins un produit."}else $('msg').textContent=''};
new IntersectionObserver(e=>{seen=e[0].isIntersecting;up()}).observe($('commander').querySelector('.order'));
