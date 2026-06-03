var e={default:`subtle`,subtle:`subtle`,colorful:`colorful`},t={unknown:{official_name:``,official_color‿hex:`#2f4f4f`,official_color_to_be_used_as:`bg`,icongram:{pack_id:`material`,icon_id:`share-circle`},get_url:(e,t)=>`https://www.google.com/search?q=${t}+${e}`},website:{official_name:`Web`,official_color‿hex:`#f3b100`,official_color_to_be_used_as:`bg`,icongram:{pack_id:`fontawesome`,icon_id:`home`},get_url:(e,t)=>{throw Error(`No url generation possible for website!`)}},email:{official_name:`e-mail`,official_color‿hex:`#34A853`,official_color_to_be_used_as:`bg`,icongram:{pack_id:`fontawesome`,icon_id:`envelope`},get_url:(e,t)=>`mailto:${e.replace(`(at)`,`@`).replace(`(dot)`,`.`).replace(`⋅`,`.`).replace(`∙`,`.`)}`},artstation:{official_name:`ArtStation`,official_color‿hex:`#13AFF0`,official_color_to_be_used_as:`fg`,icongram:{pack_id:`simple`,icon_id:`artstation`},get_url:(e,t)=>`https://www.artstation.com/${e.toLowerCase()}`},dev:{official_name:`DEV`,official_color‿hex:`#0A0A0A`,official_color_to_be_used_as:`bg`,icongram:{pack_id:`simple`,icon_id:`devto`},get_url:(e,t)=>`https://dev.to/${e}`},facebook:{official_name:`Facebook`,official_color‿hex:`#1877F2`,official_color_to_be_used_as:`bg`,is_official_color_dark:void 0,icongram:{pack_id:`fontawesome`,icon_id:`facebook-f`},icongram_alt:{pack_id:`fontawesome`,icon_id:`facebook-official`},get_url:(e,t)=>`https://www.facebook.com/${e}`},github:{official_name:`GitHub`,official_color‿hex:`#181717`,official_color_to_be_used_as:`bg`,icongram:{pack_id:`simple`,icon_id:`github`},get_url:(e,t)=>`https://github.com/${e}`},"g.dev":{official_name:`Google Developer Platform`,official_color‿hex:`#4285F4`,official_color_to_be_used_as:`bg`,icongram:{pack_id:`simple`,icon_id:`google`},get_url:(e,t)=>`https://g.dev/${e}`},gumroad:{official_name:`Gumroad`,official_color‿hex:`#ff90e8`,official_color_to_be_used_as:`bg`,icongram:{pack_id:`simple`,icon_id:`gumroad`},get_url:(e,t)=>`https://${e}.gumroad.com/`},instagram:{official_name:`Instagram`,official_color‿hex:`#E4405F`,official_color_to_be_used_as:`bg`,icongram:{pack_id:`simple`,icon_id:`instagram`},get_url:(e,t)=>`https://www.instagram.com/${e}`},"itch.io":{official_name:`itch.io`,official_color‿hex:`#FA5C5C`,official_color_to_be_used_as:`bg`,icongram:{pack_id:`simple`,icon_id:`itchio`},get_url:(e,t)=>`https://${e.toLowerCase()}.itch.io/`},linkedin:{official_name:`LinkedIn`,official_color‿hex:`#1e66c2`,official_color_to_be_used_as:`bg`,icongram:{pack_id:`simple`,icon_id:`linkedin`},get_url:(e,t)=>`https://www.linkedin.com/in/${e.toLowerCase()}/`},"product hunt":{official_name:`Product Hunt`,official_color‿hex:`#DA552F`,official_color_to_be_used_as:`bg`,icongram:{pack_id:`simple`,icon_id:`producthunt`},get_url:(e,t)=>`https://www.producthunt.com/@${e}`},reddit:{official_name:`Reddit`,official_color‿hex:`#FF4500`,official_color_to_be_used_as:`bg`,icongram:{pack_id:`simple`,icon_id:`reddit`},get_url:(e,t)=>`https://www.reddit.com/user/${e}`},twitter:{official_name:`Twitter`,official_color‿hex:`#1DA1F2`,official_color_to_be_used_as:`bg`,icongram:{pack_id:`simple`,icon_id:`twitter`},get_url:(e,t)=>`https://twitter.com/${e}`},patreon:{official_name:`Patreon`,official_color‿hex:`#FF424D`,official_color_to_be_used_as:`bg`,icongram:{pack_id:`simple`,icon_id:`patreon`},get_url:(e,t)=>`https://www.patreon.com/${e.toLowerCase()}`}};globalThis.customElements&&globalThis.customElements.define(`offirmoⳆsocial-links`,class extends HTMLElement{static get observedAttributes(){return[`data-handle`,`data-theme`]}get_debug_id(){return`${this.tagName}ⵧ${this.getAttribute(`is`)}ⵧ${this.getAttribute(`data-handle`)}`}constructor(){super(),this.innerHTML=`
<style>
	/* micro reset */
	.offirmoⳆsocial-links   { box-sizing: border-box; }
	.offirmoⳆsocial-links * { box-sizing: inherit; }

	.offirmoⳆsocial-links {
		/* FYI those vars will be programmatically set:
		--offirmoⳆsocial-links∙handle: // from the "handle" property
		--offirmoⳆsocial-links∙theme: '${e.default}'; // from the "theme" property
		--offirmoⳆsocial-links∙color--fg // from current color
		*/
	}

	.offirmoⳆsocial-links ol, .offirmoⳆsocial-links ul {
		margin: 0;
		list-style-type: none;
		padding-inline-start: 0;
		display: inline-flex;
		flex-direction: row;
		vertical-align: middle;
		gap: .5em;
	}

	.offirmoⳆsocial-link {
		display: inline-flex;
		flex-direction: row;
	}

	.offirmoⳆsocial-link∙icon-container {
		aspect-ratio: 1 / 1;
		display: grid;
		place-items: center center;
		padding: .2em;

		/* customized border-radius could go here */

		background-color: var(--offirmoⳆsocial-link∙color--bg, transparent);
	}

	.offirmoⳆsocial-link∙icon {
		align-content: center;
	}
</style>
`+this.innerHTML,this._schedule_and_debounce_render()}_schedule_and_debounce_render(){let e=this;l({getter(){return e._SADPromise},setter(t){e._SADPromise=t},callback(){e._render()}})}_render(){this.classList.add(`offirmoⳆsocial-links`);let t=this.getAttribute(`data-handle`);t&&this.style.setProperty(`--offirmoⳆsocial-links∙handle`,t);let n=this.getAttribute(`data-theme`)||e.default;this.style.setProperty(`--offirmoⳆsocial-links∙theme`,n);let r=getComputedStyle(this).getPropertyValue(`color`);this.style.setProperty(`--offirmoⳆsocial-links∙color--fg`,r),this.querySelectorAll(`[is="offirmoⳆsocial-link"]`).forEach(e=>e._schedule_and_debounce_render?.())}attributeChangedCallback(e,t,n){this._schedule_and_debounce_render()}},{extends:`nav`}),globalThis.customElements&&globalThis.customElements.define(`offirmoⳆsocial-link`,class extends HTMLAnchorElement{static get observedAttributes(){return[`href`,`data-network`,`data-handle`]}get_debug_id(){return`${this.tagName}ⵧ${this.getAttribute(`is`)}ⵧ${this.getAttribute(`data-network`)||this.getAttribute(`href`)?.slice(7,28)}`}constructor(){super(),this._schedule_and_debounce_render()}_schedule_and_debounce_render(){let e=this;l({getter(){return e._SADPromise},setter(t){e._SADPromise=t},callback(){e._render()}})}get_theme(){return getComputedStyle(this).getPropertyValue(`--offirmoⳆsocial-links∙theme`)||e.default}get_icon_color‿hex(){let e=getComputedStyle(this);return c(e.getPropertyValue(`--offirmoⳆsocial-links∙color--fg`)||e.getPropertyValue(`color`))}get_font_size‿px(){return parseInt(getComputedStyle(this).getPropertyValue(`font-size`),10)}get_network_id(){let e=r(this.getAttribute(`data-network`)),n=this.getAttribute(`href`);if(n)try{let r=new URL(n);e=Object.keys(t).filter(e=>e!==`website`).find(e=>{let n=new URL(t[e].get_url(`foo`,e));return r.protocol===n.protocol?!!(r.hostname===n.hostname||[r.hostname,n.hostname].every(e=>e.endsWith(`.gumroad.com`))||[r.hostname,n.hostname].every(e=>e.endsWith(`.itch.io`))):!1})||`website`}catch(e){console.error(`[${this.get_debug_id()}]: "href" recognition error!`,e)}if(!e){let n=r(this.innerText);t[n]&&(e=n)}return e?t[e]||console.error(`[${this.get_debug_id()}]: unknown social network "${e}", will default to google search!`,this):console.error(`[${this.get_debug_id()}]: "network" is missing and couldn't be inferred!`,this,{attribute:this.getAttribute(`data-network`)}),e}get_generic_handle(){let e=s(this.getAttribute(`data-handle`));if(e||this.href&&this.href.toLowerCase().trim().startsWith(`mailto:`)&&(e=s(this.href.toLowerCase().trim().slice(7))),e||=s(getComputedStyle(this).getPropertyValue(`--offirmoⳆsocial-links∙handle`)),e)return e}get_expected_href(e=this.get_network_id()){let t=this.getAttribute(`href`);if(e===`website`)return t;try{let t=this.get_generic_handle();if(t)return i(e).get_url(t,e)}catch(e){console.warn(`[${this.get_debug_id()}]: get_expected_href() error!`,e)}}_render(){let t=this.get_network_id(),n=this.get_expected_href(t);if((()=>{let e=new URL(window.location.href),t=new URL(this.href||n||`example.local`);return!(e.origin!==t.origin||e.pathname!==t.pathname)})()){this.outerHTML=``;return}let r=i(t),s=this.get_theme(),c=a({size‿px:this.get_font_size‿px()*3,color‿hex:this.get_icon_color‿hex(),network_infos:r,theme:s});this.classList.add(`offirmoⳆsocial-link`,`own-indicator`),this.target=this.target||`_blank`,this.rel=this.rel||`noopener,external`,this.href?this.href===n||n&&(this.href.startsWith(`mailto:`)?this.href=n:console.warn(` href conflict!`,{existing:this.getAttribute(`href`),expected:n})):n?this.href=n:console.error(`[${this.get_debug_id()}]: no href could be found nor generated!`,this),s===e.colorful?this.style.setProperty(`--offirmoⳆsocial-link∙color--bg`,r.official_color_to_be_used_as===`bg`?r.official_color‿hex:`black`):this.style.setProperty(`--offirmoⳆsocial-link∙color--bg`,`transparent`),this.innerHTML=`
<div class="offirmoⳆsocial-link∙icon-container" style="${Object.entries(r.special_styles||{}).map(([e,t])=>`${e}: ${t}`).join(`; `)}">
	<img class="offirmoⳆsocial-link∙icon o⋄inline" src="${o(c)}"
	     alt="Logo of ${r.official_name||t}"
	     width="${this.get_font_size‿px()}" height="${this.get_font_size‿px()}"
	     style="background-color: var(--offirmoⳆsocial-link∙color--bg);  width: ${this.get_font_size‿px()}px;height: ${this.get_font_size‿px()}px;"
	/></div><!-- ${r.official_name||t} -->`}attributeChangedCallback(e,t,n){this._schedule_and_debounce_render()}},{extends:`a`});function n(t,{theme:n=e.default}={}){let r=`
<nav is="offirmoⳆsocial-links" data-theme="${n}">
	<ol>`;return t.urlⵧcanonical&&(r+=`
		<li>
			<a is="offirmoⳆsocial-link" target="_blank" href="${t.urlⵧcanonical}">
				website
			</a>
		</li>`),t.email&&(r+=`
		<li>
			<a is="offirmoⳆsocial-link" target="_blank" href="mailto:${t.email}">
				email
			</a>
		</li>`),t.urlsⵧsocial&&t.urlsⵧsocial.forEach(e=>{r+=`
		<li>
			<a is="offirmoⳆsocial-link" data-network="${e.network}" target="_blank" href="${e.url}">
				${e.network}
			</a>
		</li>`}),r+=`
	</ol>
</nav>`,r}function r(e){let t=e||``;switch(t=t.toLowerCase().trim(),t){case`dev.to`:t=`dev`;break;case`e-mail`:t=`email`;break;default:break}return t}function i(e){return t[e]??t.unknown}function a({network_infos:t,theme:n,size‿px:r,color‿hex:i}){let a={size‿px:r,color‿hex:i,...t.icongram};return n===e.colorful&&(a={...a,color‿hex:t.official_color_to_be_used_as===`fg`?c(t.official_color‿hex):`FFFFFF`}),n===e.subtle&&t.official_name===`Facebook`&&(a={...a,...t.icongram_alt}),a}function o({pack_id:e=`fontawesome`,icon_id:t=`question-circle`,size‿px:n=128,color‿hex:r=`currentColor`}={}){return`https://icongr.am/${e}/${t}.svg?size=${n}&color=${r}`}function s(e){e??=``;let t=e.trim();return t.startsWith(`@`)&&(t=t.slice(1)),t}function c(e){if(e=e.trim().toLowerCase(),e){if(e.startsWith(`#`))switch(e.length){case 7:return e.slice(1);case 4:throw Error(`_get_normalized_hex_representation(): unhandled format: short hex!`);default:throw Error(`_get_normalized_hex_representation(): unhandled hex format "${e}"!`)}if(e.startsWith(`rgb(`))return e.split(`(`)[1].split(`)`)[0].split(`,`).map(e=>parseInt(e,10)).map(e=>e.toString(16)).map(e=>e.padStart(2,`0`)).join(``);throw Error(`_get_normalized_hex_representation(): unhandled format "${e}"!`)}}function l({callback:e,getter:t,setter:n}){let r=t();r||(r=new Promise((e,t)=>{setTimeout(e)}),r.then(()=>{n(null),e()}),n(r))}export{t as SOCIAL_NETWORKS_INFO,e as THEMES,n as renderꓽAuthor};