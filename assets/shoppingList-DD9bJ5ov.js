import"./modulepreload-polyfill-P2Xu9kJm.js";import"./main-D6t3B_gl.js";var e=`shoppingList`,t=4,n=1;function r(){try{let t=localStorage.getItem(e),n=t?JSON.parse(t):[];return Array.isArray(n)?n:[]}catch{return[]}}function i(t){localStorage.setItem(e,JSON.stringify(t)),a()}function a(){let e=String(r().length),t=document.querySelector(`#shopping-list-count`);t&&(t.textContent=e)}function o(e){return String(e).replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`).replaceAll(`"`,`&quot;`).replaceAll(`'`,`&#039;`)}function s(e,t=`#`){if(!e)return t;try{let n=new URL(e,window.location.href);return[`http:`,`https:`].includes(n.protocol)?n.href:t}catch{return t}}function c(){let e=document.querySelector(`#shopping-cart-cards`),i=document.querySelector(`#shopping-pagination`),a=document.querySelector(`#shopping-empty-state`);if(!e)return;let c=r();if(c.length===0){e.innerHTML=``,i.hidden=!0,a.hidden=!1;return}a.hidden=!0,i.hidden=!1;let u=Math.ceil(c.length/t);n>u&&(n=u),n<1&&(n=1);let d=(n-1)*t;e.innerHTML=c.slice(d,d+t).map(e=>{let t=e._id||e.id||``,n=e.title||`No Title`,r=e.list_name||`General`,i=e.description||`No description available for this book.`,a=e.author||`Unknown Author`,c=e.book_image||`https://placehold.co/100x142?text=No+Cover`,l=s(e.buy_links?.find(e=>e.name?.toLowerCase()===`amazon`)?.url,`#`);return`
        <article class="shopping-card" data-id="${o(t)}">
          <button type="button" class="shopping-card-delete-btn" data-action="delete" aria-label="Remove book">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="3 6 5 6 21 6"></polyline>
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
            </svg>
          </button>
          
          <img src="${s(c,`https://placehold.co/100x142?text=No+Cover`)}" alt="${o(n)}" class="shopping-card-cover" />
          
          <div class="shopping-card-info">
            <h2 class="shopping-card-title">${o(n)}</h2>
            <p class="shopping-card-category">${o(r)}</p>
            <p class="shopping-card-desc">${o(i)}</p>
            
            <div class="shopping-card-footer">
              <span class="shopping-card-author">${o(a)}</span>
              <div class="shopping-card-links">
                <a href="${l}" target="_blank" rel="noopener noreferrer" class="modal-store-link"><img src="./assets/amazon_logo.png" alt="Amazon"/></a>
                <a href="${l}" target="_blank" rel="noopener noreferrer" class="modal-store-link"><img src="./assets/link_book.png" alt="Another Store"/></a>
              </div>
            </div>
          </div>
        </article>
      `}).join(``),l(u,c.length)}function l(e,r){let i=document.querySelector(`#shopping-pagination`);if(!i)return;if(r<=t||e<=1){i.hidden=!0,i.innerHTML=``;return}i.hidden=!1;let a=`
    <button type="button" class="pag-btn nav-btn-icon" data-page="first" ${n===1?`disabled`:``}>&laquo;</button>
    <button type="button" class="pag-btn nav-btn-icon" data-page="prev" ${n===1?`disabled`:``}>&lt;</button>
  `;for(let t=1;t<=e;t++)a+=`
      <button type="button" class="pag-btn ${t===n?`active`:``}" data-page="${t}">${t}</button>
    `;a+=`
    <button type="button" class="pag-btn nav-btn-icon" data-page="next" ${n===e?`disabled`:``}>&gt;</button>
    <button type="button" class="pag-btn nav-btn-icon" data-page="last" ${n===e?`disabled`:``}>&raquo;</button>
  `,i.innerHTML=a}document.querySelector(`#shopping-cart-cards`)?.addEventListener(`click`,e=>{let t=e.target.closest(`[data-action="delete"]`);if(!t)return;let n=t.closest(`.shopping-card`)?.dataset.id;if(!n)return;let a=r();a=a.filter(e=>String(e._id||e.id||``)!==String(n)),i(a),c()}),document.querySelector(`#shopping-pagination`)?.addEventListener(`click`,e=>{let i=e.target.closest(`.pag-btn`);if(!i||i.disabled)return;let a=r(),o=Math.ceil(a.length/t),s=i.dataset.page;n=s===`first`?1:s===`prev`?Math.max(1,n-1):s===`next`?Math.min(o,n+1):s===`last`?o:Number(s),c()}),window.addEventListener(`DOMContentLoaded`,()=>{a(),c()});