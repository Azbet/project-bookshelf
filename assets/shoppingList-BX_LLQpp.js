import"./modulepreload-polyfill-P2Xu9kJm.js";import{n as e,r as t,t as n}from"./main-CFTqpU2E.js";var r=`shoppingList`,i=4,a=1;function o(){try{let e=localStorage.getItem(r),t=e?JSON.parse(e):[];return Array.isArray(t)?t:[]}catch{return[]}}function s(e){localStorage.setItem(r,JSON.stringify(e)),c()}function c(){let e=String(o().length),t=document.querySelector(`#shopping-list-count`);t&&(t.textContent=e)}function l(e){return String(e).replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`).replaceAll(`"`,`&quot;`).replaceAll(`'`,`&#039;`)}function u(e,t=`#`){if(!e)return t;try{let n=new URL(e,window.location.href);return[`http:`,`https:`].includes(n.protocol)?n.href:t}catch{return t}}function d(){let t=document.querySelector(`#shopping-cart-cards`),r=document.querySelector(`#shopping-pagination`),s=document.querySelector(`#shopping-empty-state`);if(!t)return;let c=o();if(c.length===0){t.innerHTML=``,r.hidden=!0,s.hidden=!1;return}s.hidden=!0,r.hidden=!1;let d=Math.ceil(c.length/i);a>d&&(a=d),a<1&&(a=1);let p=(a-1)*i;t.innerHTML=c.slice(p,p+i).map(t=>{let r=t._id||t.id||``,i=t.title||`No Title`,a=t.list_name||`General`,o=t.description||`No description available for this book.`,s=t.author||`Unknown Author`,c=t.book_image||`https://placehold.co/100x142?text=No+Cover`,d=u(t.buy_links?.find(e=>e.name?.toLowerCase()===`amazon`)?.url,`#`);return`
        <article class="shopping-card" data-id="${l(r)}">
          <button type="button" class="shopping-card-delete-btn" data-action="delete" aria-label="Remove book">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="3 6 5 6 21 6"></polyline>
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
            </svg>
          </button>
          
          <img src="${u(c,`https://placehold.co/100x142?text=No+Cover`)}" alt="${l(i)}" class="shopping-card-cover" />
          
          <div class="shopping-card-info">
            <h2 class="shopping-card-title">${l(i)}</h2>
            <p class="shopping-card-category">${l(a)}</p>
            <p class="shopping-card-desc">${l(o)}</p>
            
            <div class="shopping-card-footer">
              <span class="shopping-card-author">${l(s)}</span>
              <div class="shopping-card-links">
                <a href="${d}" target="_blank" rel="noopener noreferrer" class="modal-store-link"><img src="${n}" alt="Amazon"/></a>
                <a href="${d}" target="_blank" rel="noopener noreferrer" class="modal-store-link"><img src="${e}" alt="Another Store"/></a>
              </div>
            </div>
          </div>
        </article>
      `}).join(``),f(d,c.length)}function f(e,t){let n=document.querySelector(`#shopping-pagination`);if(!n)return;if(t<=i||e<=1){n.hidden=!0,n.innerHTML=``;return}n.hidden=!1;let r=`
    <button type="button" class="pag-btn nav-btn-icon" data-page="first" ${a===1?`disabled`:``}>&laquo;</button>
    <button type="button" class="pag-btn nav-btn-icon" data-page="prev" ${a===1?`disabled`:``}>&lt;</button>
  `;for(let t=1;t<=e;t++)r+=`
      <button type="button" class="pag-btn ${t===a?`active`:``}" data-page="${t}">${t}</button>
    `;r+=`
    <button type="button" class="pag-btn nav-btn-icon" data-page="next" ${a===e?`disabled`:``}>&gt;</button>
    <button type="button" class="pag-btn nav-btn-icon" data-page="last" ${a===e?`disabled`:``}>&raquo;</button>
  `,n.innerHTML=r}document.querySelector(`#shopping-cart-cards`)?.addEventListener(`click`,e=>{let t=e.target.closest(`[data-action="delete"]`);if(!t)return;let n=t.closest(`.shopping-card`)?.dataset.id;if(!n)return;let r=o();r=r.filter(e=>String(e._id||e.id||``)!==String(n)),s(r),d()}),document.querySelector(`#shopping-pagination`)?.addEventListener(`click`,e=>{let t=e.target.closest(`.pag-btn`);if(!t||t.disabled)return;let n=o(),r=Math.ceil(n.length/i),s=t.dataset.page;a=s===`first`?1:s===`prev`?Math.max(1,a-1):s===`next`?Math.min(r,a+1):s===`last`?r:Number(s),d()});function p(){let e=null;try{let t=localStorage.getItem(`bookshelfAuthUser`),n=t?JSON.parse(t):null;n?.loggedIn&&(e=n)}catch{e=null}[document.querySelector(`#desktop-user-avatar`),document.querySelector(`#menu-user-avatar`)].forEach(n=>{n&&(e?(n.src=(e.avatar&&/^https?:\/\//i.test(e.avatar)?e.avatar:``)||t,n.hidden=!1):(n.removeAttribute(`src`),n.hidden=!0))})}window.addEventListener(`DOMContentLoaded`,()=>{c(),p(),d()});