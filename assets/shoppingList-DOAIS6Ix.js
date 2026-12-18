import"./modulepreload-polyfill-P2Xu9kJm.js";import{n as e,t}from"./main-G2iEAaco.js";var n=`shoppingList`,r=4,i=1;function a(){try{let e=localStorage.getItem(n),t=e?JSON.parse(e):[];return Array.isArray(t)?t:[]}catch{return[]}}function o(e){localStorage.setItem(n,JSON.stringify(e)),s()}function s(){let e=String(a().length),t=document.querySelector(`#shopping-list-count`);t&&(t.textContent=e)}function c(e){return String(e).replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`).replaceAll(`"`,`&quot;`).replaceAll(`'`,`&#039;`)}function l(e,t=`#`){if(!e)return t;try{let n=new URL(e,window.location.href);return[`http:`,`https:`].includes(n.protocol)?n.href:t}catch{return t}}function u(){let n=document.querySelector(`#shopping-cart-cards`),o=document.querySelector(`#shopping-pagination`),s=document.querySelector(`#shopping-empty-state`);if(!n)return;let u=a();if(u.length===0){n.innerHTML=``,o.hidden=!0,s.hidden=!1;return}s.hidden=!0,o.hidden=!1;let f=Math.ceil(u.length/r);i>f&&(i=f),i<1&&(i=1);let p=(i-1)*r;n.innerHTML=u.slice(p,p+r).map(n=>{let r=n._id||n.id||``,i=n.title||`No Title`,a=n.list_name||`General`,o=n.description||`No description available for this book.`,s=n.author||`Unknown Author`,u=n.book_image||`https://placehold.co/100x142?text=No+Cover`,d=l(n.buy_links?.find(e=>e.name?.toLowerCase()===`amazon`)?.url,`#`);return`
        <article class="shopping-card" data-id="${c(r)}">
          <button type="button" class="shopping-card-delete-btn" data-action="delete" aria-label="Remove book">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="3 6 5 6 21 6"></polyline>
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
            </svg>
          </button>
          
          <img src="${l(u,`https://placehold.co/100x142?text=No+Cover`)}" alt="${c(i)}" class="shopping-card-cover" />
          
          <div class="shopping-card-info">
            <h2 class="shopping-card-title">${c(i)}</h2>
            <p class="shopping-card-category">${c(a)}</p>
            <p class="shopping-card-desc">${c(o)}</p>
            
            <div class="shopping-card-footer">
              <span class="shopping-card-author">${c(s)}</span>
              <div class="shopping-card-links">
                <a href="${d}" target="_blank" rel="noopener noreferrer" class="modal-store-link"><img src="${t}" alt="Amazon"/></a>
                <a href="${d}" target="_blank" rel="noopener noreferrer" class="modal-store-link"><img src="${e}" alt="Another Store"/></a>
              </div>
            </div>
          </div>
        </article>
      `}).join(``),d(f,u.length)}function d(e,t){let n=document.querySelector(`#shopping-pagination`);if(!n)return;if(t<=r||e<=1){n.hidden=!0,n.innerHTML=``;return}n.hidden=!1;let a=`
    <button type="button" class="pag-btn nav-btn-icon" data-page="first" ${i===1?`disabled`:``}>&laquo;</button>
    <button type="button" class="pag-btn nav-btn-icon" data-page="prev" ${i===1?`disabled`:``}>&lt;</button>
  `;for(let t=1;t<=e;t++)a+=`
      <button type="button" class="pag-btn ${t===i?`active`:``}" data-page="${t}">${t}</button>
    `;a+=`
    <button type="button" class="pag-btn nav-btn-icon" data-page="next" ${i===e?`disabled`:``}>&gt;</button>
    <button type="button" class="pag-btn nav-btn-icon" data-page="last" ${i===e?`disabled`:``}>&raquo;</button>
  `,n.innerHTML=a}document.querySelector(`#shopping-cart-cards`)?.addEventListener(`click`,e=>{let t=e.target.closest(`[data-action="delete"]`);if(!t)return;let n=t.closest(`.shopping-card`)?.dataset.id;if(!n)return;let r=a();r=r.filter(e=>String(e._id||e.id||``)!==String(n)),o(r),u()}),document.querySelector(`#shopping-pagination`)?.addEventListener(`click`,e=>{let t=e.target.closest(`.pag-btn`);if(!t||t.disabled)return;let n=a(),o=Math.ceil(n.length/r),s=t.dataset.page;i=s===`first`?1:s===`prev`?Math.max(1,i-1):s===`next`?Math.min(o,i+1):s===`last`?o:Number(s),u()}),window.addEventListener(`DOMContentLoaded`,()=>{s(),u()});