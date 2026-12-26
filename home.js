import { ITEMS, rub } from './stones.js'; import { stage } from './stage.js';
document.querySelector('#list').innerHTML = ITEMS.map((i) => `<${i.id ? 'div' : 'a href="ring.html"'} class="it"><img src="img/j${i.id}.webp" alt="${i.kind} ${i.name}" width="1000" height="1000" loading="lazy"><h3>${i.name}</h3><p>${i.kind}, ${i.ct}</p><b>${rub(i.price)}</b></${i.id ? 'div' : 'a'}>`).join('');
stage(document.querySelector('#stage'), { ct: 1 }); document.body.dataset.ready = 1;
