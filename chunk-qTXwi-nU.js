import{$ as OT,A as Gv,C as EM,Ct as Xv,D as FT,Dn as p0,Dt as _f,En as oo,Fn as re,Ft as bf,Gn as ut,H as K,I as IM,It as bn,J as Mf,Jn as vt,Jt as gM,K as Lv,Kn as vc,L as IT,Ln as se,M as Hi,Mn as qv,N as Hn,Nn as r0,Nt as bT,O as Fa,Ot as _w,P as I9,Pt as be,Q as Ni,Rn as sg,Rt as ce,St as Wv,Tt as Zv,Ut as dy,V as Jt,Vt as dD,Wn as ur,Wt as ec,Xt as gw,Yt as gr,Z as Nf,Zt as h,_ as DN,_t as V,a as $,at as Qe,bn as mr,ct as ST,d as Bi,dn as kT,dt as Sw,et as Oi,ft as T,g as D,gn as m0,gt as Uv,h as Cn,hn as m,in as ig,j as He,m as Cf,mt as Tf,n as s,nn as iM,nr as yr,nt as P,o as $G,on as jT,pt as TT,q as MT,qn as vg,qt as gI,r as v,rr as zo,s as $v,tr as yc,tt as Ov,un as k$,ut as Sf,v as DS,w as Ee,wn as oD,xt as Vv,yn as mc,z as If}from"./main-ZMNAEYWN.js";import{B as qt$1,E as Ye,F as jn,I as ma,K as ze,L as nt,N as ir,O as Ze,S as Tt$1,T as Xn,U as st,a as Et$1,b as Nt$1,i as De,k as _c,p as K$1,s as Gt$1,v as Mr,w as Va}from"./chunk-BV_F14s4.js";var Nt=[`track`];function Ot(i,r){i&1&&mc(0,`a`,5),i&2&&Uv(`routerLink`,r)}function Et(i,r){if(i&1){let e=OT();ec(0,`div`,3)(1,`img`,4),yc(`load`,function(){let n=ig(e).$index,a=kT();return sg(a.markLoaded(n))})(`error`,function(n){let a=ig(e).$index,o=kT();return sg(o.onError(n,a))}),If(),IT(2,Ot,1,1,`a`,5),If()}if(i&2){let e,t=r.$implicit,n=r.$index,a=kT();vc(`skeleton`,!a.loaded().has(n)),DS(),Xv(`view-transition-name`,n===a.index()&&a.transitionName()||null),vc(`ready`,a.loaded().has(n)),Uv(`alt`,a.alt()+(a.images().length>1?`, foto `+(n+1):``)),mr(`loading`,a.eager()&&n===0?`eager`:`lazy`)(`src`,n<=a.reached()+1?t:null),DS(),bT((e=a.link())?2:-1,e)}}function Rt(i,r){if(i&1){let e=OT();ec(0,`button`,10),yc(`click`,function(){let n=ig(e).$index,a=kT(2);return sg(a.go(n))}),If()}if(i&2){let e=r.$index,t=kT(2);vc(`on`,e===t.index()),mr(`aria-label`,`Ver foto `+(e+1))(`aria-current`,e===t.index())}}function At(i,r){if(i&1){let e=OT();ec(0,`button`,6),yc(`click`,function(){ig(e);let n=kT();return sg(n.go(n.index()-1))}),ec(1,`mat-icon`),iM(2,`chevron_left`),If()(),ec(3,`button`,7),yc(`click`,function(){ig(e);let n=kT();return sg(n.go(n.index()+1))}),ec(4,`mat-icon`),iM(5,`chevron_right`),If()(),ec(6,`div`,8),TT(7,Rt,1,4,`button`,9,ST),If()}if(i&2){let e=kT();Uv(`disabled`,e.index()===0),DS(3),Uv(`disabled`,e.index()===e.images().length-1),DS(4),MT(e.images())}}var ee=class i{images=Bi.required();alt=Bi.required();link=Bi(null);eager=Bi(!1);transitionName=Bi(``);index=$(0);reached=$(0);loaded=$(/* @__PURE__ */ new Set);track=k$.required(`track`);go(r){this.reached.update(t=>Math.max(t,r));let e=this.track().nativeElement;e.scrollTo({left:e.clientWidth*r,behavior:`smooth`})}onScroll(){let r=this.track().nativeElement,e=Math.round(r.scrollLeft/r.clientWidth);this.index.set(e),this.reached.update(t=>Math.max(t,e))}markLoaded(r){this.loaded.update(e=>new Set(e).add(r))}onError(r,e){let t=r.target;t.src.endsWith(`img/sin-foto.svg`)?this.markLoaded(e):t.src=_w}static ɵfac=function(e){return new(e||i)};static ɵcmp=gr({type:i,selectors:[[`app-carousel`]],viewQuery:function(e,t){e&1&&Zv(t.track,Nt,5),e&2&&FT()},inputs:{images:[1,`images`],alt:[1,`alt`],link:[1,`link`],eager:[1,`eager`],transitionName:[1,`transitionName`]},decls:5,vars:1,consts:[[`track`,``],[1,`track`,3,`scroll`],[1,`slide`,3,`skeleton`],[1,`slide`],[`referrerpolicy`,`no-referrer`,`decoding`,`async`,3,`load`,`error`,`alt`],[`tabindex`,`-1`,`aria-hidden`,`true`,1,`cover`,3,`routerLink`],[`type`,`button`,`aria-label`,`Foto anterior`,1,`arrow`,`prev`,3,`click`,`disabled`],[`type`,`button`,`aria-label`,`Foto siguiente`,1,`arrow`,`next`,3,`click`,`disabled`],[1,`dots`],[`type`,`button`,3,`on`],[`type`,`button`,3,`click`]],template:function(e,t){e&1&&(ec(0,`div`,1,0),yc(`scroll`,function(){return t.onScroll()}),TT(2,Et,3,10,`div`,2,ST),If(),IT(4,At,9,2)),e&2&&(DS(2),MT(t.images()),DS(2),bT(t.images().length>1?4:-1))},dependencies:[$G,p0,gw],styles:[`[_nghost-%COMP%]{display:block;position:relative;aspect-ratio:1;overflow:hidden;border-radius:inherit}.track[_ngcontent-%COMP%]{display:flex;height:100%;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;overscroll-behavior-x:contain}.track[_ngcontent-%COMP%]::-webkit-scrollbar{display:none}.slide[_ngcontent-%COMP%]{position:relative;flex:0 0 100%;height:100%;scroll-snap-align:start}img[_ngcontent-%COMP%]{width:100%;height:100%;object-fit:contain;background:#fff;opacity:0;transition:opacity .4s ease}img.ready[_ngcontent-%COMP%]{opacity:1}.cover[_ngcontent-%COMP%]{position:absolute;inset:0}.arrow[_ngcontent-%COMP%]{position:absolute;top:calc(50% - 18px);width:36px;height:36px;padding:0;display:grid;place-items:center;border:0;border-radius:50%;cursor:pointer;background:#ffffffeb;color:var(--%NS%ink);box-shadow:0 2px 10px #1f1b3a29;opacity:0;transition:opacity .2s}.prev[_ngcontent-%COMP%]{left:8px}.next[_ngcontent-%COMP%]{right:8px}[_nghost-%COMP%]:hover   .arrow[_ngcontent-%COMP%]:not(:disabled), .arrow[_ngcontent-%COMP%]:focus-visible{opacity:1}.arrow[_ngcontent-%COMP%]:disabled{pointer-events:none}@media(hover:none){.arrow[_ngcontent-%COMP%]{display:none}}.dots[_ngcontent-%COMP%]{position:absolute;bottom:6px;left:50%;translate:-50%;display:flex}.dots[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{width:auto;height:20px;padding:0 3px;border:0;background:none;cursor:pointer}.dots[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:after{content:"";display:block;width:7px;height:7px;border-radius:9px;background:#1f1b3a47;transition:width .25s var(--%NS%ease),background .25s}.dots[_ngcontent-%COMP%]   button.on[_ngcontent-%COMP%]:after{width:18px;background:var(--%NS%brand)}`]})};var ne=class i{discount=Bi.required();static ɵfac=function(e){return new(e||i)};static ɵcmp=gr({type:i,selectors:[[`app-deal-pin`]],inputs:{discount:[1,`discount`]},decls:3,vars:1,consts:[[`aria-hidden`,`true`]],template:function(e,t){e&1&&(ec(0,`mat-icon`,0),iM(1,`sell`),If(),iM(2)),e&2&&(DS(2),Nf(` Oferta -`,t.discount(),`%`))},dependencies:[$G,p0],styles:[`[_nghost-%COMP%]{position:absolute;top:16px;left:16px;z-index:2;pointer-events:none;display:inline-flex;align-items:center;gap:4px;padding:5px 10px;border-radius:999px;background:var(--%NS%accent);color:var(--%NS%ink);font-size:.78rem;font-weight:700}mat-icon[_ngcontent-%COMP%]{width:15px;height:15px;font-size:15px}`]})};function Ft(i,r){if(i&1&&(Cf(0,`del`)(1,`span`,0),iM(2,`Precio normal `),bf(),iM(3),EM(4,`currency`),bf()),i&2){let e=kT();DS(3),oD(IM(4,1,e.product().price,`COP`,`symbol-narrow`,`1.0-0`))}}var ie=class i{product=Bi.required();static ɵfac=function(e){return new(e||i)};static ɵcmp=gr({type:i,selectors:[[`app-price`]],inputs:{product:[1,`product`]},decls:4,vars:7,consts:[[1,`sr`]],template:function(e,t){e&1&&(Cf(0,`strong`),iM(1),EM(2,`currency`),bf(),IT(3,Ft,5,6,`del`)),e&2&&(DS(),oD(IM(2,2,t.product().finalPrice,`COP`,`symbol-narrow`,`1.0-0`)),DS(2),bT(t.product().discount?3:-1))},dependencies:[DN],styles:[`[_nghost-%COMP%]{display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 10px;font-family:var(--%NS%font-display);font-variant-numeric:tabular-nums}strong[_ngcontent-%COMP%]{font-size:1.15em}del[_ngcontent-%COMP%]{color:var(--%NS%muted);font-size:.85em}.sr[_ngcontent-%COMP%]{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}`]})};var we=new D(`MAT_MENU_PANEL`);var Y=(()=>{class i{_isAnchor;_elementRef=h(ut);_document=h(V);_focusMonitor=h(Gt$1);_parentMenu=h(we,{optional:!0});_changeDetectorRef=h(Hi);role=`menuitem`;disabled=!1;disabledInteractive=!1;disableRipple=!1;_hovered=new K;_focused=new K;_highlighted=!1;_triggersSubmenu=!1;constructor(){h(r0).load(jn),this._parentMenu?.addItem?.(this),this._isAnchor=this._elementRef.nativeElement.tagName===`A`}focus(e,t){this._focusMonitor&&e?this._focusMonitor.focusVia(this._getHostElement(),e,t):this._getHostElement().focus(t),this._focused.next(this)}ngAfterViewInit(){this._focusMonitor&&this._focusMonitor.monitor(this._elementRef,!1)}ngOnDestroy(){this._focusMonitor&&this._focusMonitor.stopMonitoring(this._elementRef),this._parentMenu&&this._parentMenu.removeItem&&this._parentMenu.removeItem(this),this._hovered.complete(),this._focused.complete()}_getTabIndex(){return this.disabled&&!this.disabledInteractive?`-1`:`0`}_getAriaDisabled(){return this._isAnchor?this.disabled||null:this.disabled&&this.disabledInteractive?!0:null}_getDisabled(){return this.disabledInteractive||!this.disabled?null:!0}_getHostElement(){return this._elementRef.nativeElement}_checkDisabled(e){this.disabled&&(e.preventDefault(),e.stopPropagation())}_handleMouseEnter(){this._hovered.next(this)}getLabel(){let e=this._elementRef.nativeElement.cloneNode(!0),t=e.querySelectorAll(`mat-icon, .material-icons, .material-symbols-outlined, .material-symbols-rounded, .material-symbols-sharp`);for(let n=0;n<t.length;n++)t[n].remove();return e.textContent?.trim()||``}_setHighlighted(e){this._highlighted=e,this._changeDetectorRef.markForCheck()}_setTriggersSubmenu(e){this._triggersSubmenu=e,this._changeDetectorRef.markForCheck()}_hasFocus(){return this._document&&this._document.activeElement===this._getHostElement()}static ɵfac=function(t){return new(t||i)};static ɵcmp=(function(){let e=[[[`mat-icon`],[``,`matMenuItemIcon`,``]],`*`],t=[`mat-icon, [matMenuItemIcon]`,`*`];function n(a,o){a&1&&(vg(),ec(0,`svg`,2),mc(1,`polygon`,3),If())}return gr({type:i,selectors:[[``,`mat-menu-item`,``]],hostAttrs:[1,`mat-mdc-menu-item`,`mat-focus-indicator`],hostVars:12,hostBindings:function(o,s){o&1&&yc(`click`,function(C){return s._checkDisabled(C)})(`mouseenter`,function(){return s._handleMouseEnter()}),o&2&&(mr(`role`,s.role)(`tabindex`,s._getTabIndex())(`aria-disabled`,s._getAriaDisabled())(`disabled`,s._getDisabled()),vc(`mat-mdc-menu-item-highlighted`,s._highlighted)(`mat-mdc-menu-item-submenu-trigger`,s._triggersSubmenu)(`mat-mdc-menu-item-disabled`,s.disabled)(`mat-mdc-menu-item-disabled-interactive`,s.disabledInteractive))},inputs:{role:`role`,disabled:[2,`disabled`,`disabled`,yr],disabledInteractive:[2,`disabledInteractive`,`disabledInteractive`,yr],disableRipple:[2,`disableRipple`,`disableRipple`,yr]},exportAs:[`matMenuItem`],ngContentSelectors:t,decls:5,vars:3,consts:[[1,`mat-mdc-menu-item-text`],[`matRipple`,``,1,`mat-mdc-menu-ripple`,3,`matRippleDisabled`,`matRippleTrigger`],[`viewBox`,`0 0 5 10`,`focusable`,`false`,`aria-hidden`,`true`,1,`mat-mdc-menu-submenu-icon`],[`points`,`0,0 5,5 0,10`]],template:function(o,s){o&1&&(Sf(e),_f(0),ec(1,`span`,0),_f(2,1),If(),mc(3,`div`,1),IT(4,n,2,0,`svg`,2)),o&2&&(DS(3),Uv(`matRippleDisabled`,s.disableRipple||s.disabled)(`matRippleTrigger`,s._getHostElement()),DS(),bT(s._triggersSubmenu?4:-1))},dependencies:[ir],encapsulation:2})})()}return i})();var Yt=new D(`MatMenuContent`);var $t=new D(`mat-menu-default-options`,{providedIn:`root`,factory:()=>({overlapTrigger:!1,xPosition:`after`,yPosition:`below`,backdropClass:`cdk-overlay-transparent-backdrop`})});var ke=`_mat-menu-enter`;var ae=`_mat-menu-exit`;var F=(()=>{class i{_elementRef=h(ut);_changeDetectorRef=h(Hi);_injector=h(re);_keyManager;_xPosition;_yPosition;_firstItemFocusRef;_exitFallbackTimeout;_animationsDisabled=I9();_allItems;_directDescendantItems=new Fa;_classList={};_panelAnimationState=`void`;_animationDone=new K;_isAnimating=$(!1);parentMenu;direction;overlayPanelClass;backdropClass;ariaLabel;ariaLabelledby;ariaDescribedby;get xPosition(){return this._xPosition}set xPosition(e){this._xPosition=e,this.setPositionClasses()}get yPosition(){return this._yPosition}set yPosition(e){this._yPosition=e,this.setPositionClasses()}templateRef;items;lazyContent;overlapTrigger=!1;hasBackdrop;get panelClass(){return this._previousPanelClass}set panelClass(e){let t=this._previousPanelClass,n=m({},this._classList);t&&t.length&&t.split(` `).forEach(a=>{n[a]=!1}),this._previousPanelClass=e,e&&e.length&&(e.split(` `).forEach(a=>{n[a]=!0}),this._elementRef.nativeElement.className=``),this._classList=n}_previousPanelClass=``;get classList(){return this.panelClass}set classList(e){this.panelClass=e}closed=new Ee;close=this.closed;panelId=h(nt).getId(`mat-menu-panel-`);constructor(){let e=h($t);this.overlayPanelClass=e.overlayPanelClass||``,this._xPosition=e.xPosition,this._yPosition=e.yPosition,this.backdropClass=e.backdropClass,this.overlapTrigger=e.overlapTrigger,this.hasBackdrop=e.hasBackdrop}ngOnInit(){this.setPositionClasses()}ngAfterContentInit(){this._updateDirectDescendants(),this._keyManager=new De(this._directDescendantItems).withWrap().withTypeAhead().withHomeAndEnd().skipPredicate(e=>e.disabled&&!e.disabledInteractive),this._keyManager.tabOut.subscribe(()=>this.closed.emit(`tab`)),this._directDescendantItems.changes.pipe(zo(this._directDescendantItems),be(e=>gI(...e.map(t=>t._focused)))).subscribe(e=>this._keyManager.updateActiveItem(e)),this._directDescendantItems.changes.subscribe(e=>{let t=this._keyManager;if(this._panelAnimationState===`enter`&&t.activeItem?._hasFocus()){let n=e.toArray(),a=Math.max(0,Math.min(n.length-1,t.activeItemIndex||0));n[a]&&!n[a].disabled?t.setActiveItem(a):t.setNextItemActive()}})}ngOnDestroy(){this._keyManager?.destroy(),this._directDescendantItems.destroy(),this.closed.complete(),this._firstItemFocusRef?.destroy(),clearTimeout(this._exitFallbackTimeout)}_hovered(){return this._directDescendantItems.changes.pipe(zo(this._directDescendantItems),be(t=>gI(...t.map(n=>n._hovered))))}addItem(e){}removeItem(e){}_handleKeydown(e){let t=e.keyCode,n=this._keyManager;switch(t){case 27:qt$1(e)||(e.preventDefault(),this.closed.emit(`keydown`));break;case 37:this.parentMenu&&this.direction===`ltr`&&this.closed.emit(`keydown`);break;case 39:this.parentMenu&&this.direction===`rtl`&&this.closed.emit(`keydown`);break;default:(t===38||t===40)&&n.setFocusOrigin(`keyboard`),n.onKeydown(e);return}}focusFirstItem(e=`program`){this._firstItemFocusRef?.destroy(),this._firstItemFocusRef=Ni(()=>{let t=this._resolvePanel();if(!t||!t.contains(document.activeElement)){let n=this._keyManager;n.setFocusOrigin(e).setFirstItemActive(),!n.activeItem&&t&&t.focus()}},{injector:this._injector})}resetActiveItem(){this._keyManager.setActiveItem(-1)}setElevation(e){}setPositionClasses(e=this.xPosition,t=this.yPosition){this._classList=P(m({},this._classList),{"mat-menu-before":e===`before`,"mat-menu-after":e===`after`,"mat-menu-above":t===`above`,"mat-menu-below":t===`below`}),this._changeDetectorRef.markForCheck()}_onAnimationDone(e){let t=e===ae;(t||e===ke)&&(t&&(clearTimeout(this._exitFallbackTimeout),this._exitFallbackTimeout=void 0),this._animationDone.next(t?`void`:`enter`),this._isAnimating.set(!1))}_onAnimationStart(e){(e===ke||e===ae)&&this._isAnimating.set(!0)}_setIsOpen(e){if(this._panelAnimationState=e?`enter`:`void`,e){if(this._keyManager.activeItemIndex===0){let t=this._resolvePanel();t&&(t.scrollTop=0)}}else this._animationsDisabled||(this._exitFallbackTimeout=setTimeout(()=>this._onAnimationDone(ae),200));this._animationsDisabled&&setTimeout(()=>{this._onAnimationDone(e?ke:ae)}),this._changeDetectorRef.markForCheck()}_updateDirectDescendants(){this._allItems.changes.pipe(zo(this._allItems)).subscribe(e=>{this._directDescendantItems.reset(e.filter(t=>t._parentMenu===this)),this._directDescendantItems.notifyOnChanges()})}_resolvePanel(){let e=null;return this._directDescendantItems.length&&(e=this._directDescendantItems.first._getHostElement().closest(`[role="menu"]`)),e}static ɵfac=function(t){return new(t||i)};static ɵcmp=(function(){let e=[`*`];function t(n,a){if(n&1){let o=OT();Cf(0,`div`,0),$v(`click`,function(){ig(o);let g=kT();return sg(g.closed.emit(`click`))})(`animationstart`,function(g){ig(o);let C=kT();return sg(C._onAnimationStart(g.animationName))})(`animationend`,function(g){ig(o);let C=kT();return sg(C._onAnimationDone(g.animationName))})(`animationcancel`,function(g){ig(o);let C=kT();return sg(C._onAnimationDone(g.animationName))}),Cf(1,`div`,1),_f(2),bf()()}if(n&2){let o=kT();Mf(o._classList),vc(`mat-menu-panel-animations-disabled`,o._animationsDisabled)(`mat-menu-panel-exit-animation`,o._panelAnimationState===`void`)(`mat-menu-panel-animating`,o._isAnimating()),Vv(`id`,o.panelId),mr(`aria-label`,o.ariaLabel||null)(`aria-labelledby`,o.ariaLabelledby||null)(`aria-describedby`,o.ariaDescribedby||null)}}return gr({type:i,selectors:[[`mat-menu`]],contentQueries:function(a,o,s){if(a&1&&Tf(s,Yt,5)(s,Y,5)(s,Y,4),a&2){let g;Wv(g=qv())&&(o.lazyContent=g.first),Wv(g=qv())&&(o._allItems=g),Wv(g=qv())&&(o.items=g)}},viewQuery:function(a,o){if(a&1&&Gv(oo,5),a&2){let s;Wv(s=qv())&&(o.templateRef=s.first)}},hostVars:3,hostBindings:function(a,o){a&2&&mr(`aria-label`,null)(`aria-labelledby`,null)(`aria-describedby`,null)},inputs:{backdropClass:`backdropClass`,ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`],ariaDescribedby:[0,`aria-describedby`,`ariaDescribedby`],xPosition:`xPosition`,yPosition:`yPosition`,overlapTrigger:[2,`overlapTrigger`,`overlapTrigger`,yr],hasBackdrop:[2,`hasBackdrop`,`hasBackdrop`,n=>n==null?null:yr(n)],panelClass:[0,`class`,`panelClass`],classList:`classList`},outputs:{closed:`closed`,close:`close`},exportAs:[`matMenu`],features:[dD([{provide:we,useExisting:i}])],ngContentSelectors:e,decls:1,vars:0,consts:[[`tabindex`,`-1`,`role`,`menu`,1,`mat-mdc-menu-panel`,3,`click`,`animationstart`,`animationend`,`animationcancel`,`id`],[1,`mat-mdc-menu-content`]],template:function(a,o){a&1&&(Sf(),Lv(0,t,3,12,`ng-template`))},styles:[`mat-menu {
  display: none;
}

.mat-mdc-menu-content {
  margin: 0;
  padding: 8px 0;
  outline: 0;
}
.mat-mdc-menu-content,
.mat-mdc-menu-content .mat-mdc-menu-item .mat-mdc-menu-item-text {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  flex: 1;
  white-space: normal;
  font-family: var(--%NS%mat-menu-item-label-text-font, var(--%NS%mat-sys-label-large-font));
  line-height: var(--%NS%mat-menu-item-label-text-line-height, var(--%NS%mat-sys-label-large-line-height));
  font-size: var(--%NS%mat-menu-item-label-text-size, var(--%NS%mat-sys-label-large-size));
  letter-spacing: var(--%NS%mat-menu-item-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  font-weight: var(--%NS%mat-menu-item-label-text-weight, var(--%NS%mat-sys-label-large-weight));
}

@keyframes _mat-menu-enter {
  from {
    opacity: 0;
    transform: scale(0.8);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
@keyframes _mat-menu-exit {
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
}
.mat-mdc-menu-panel {
  min-width: 112px;
  max-width: 280px;
  overflow: auto;
  box-sizing: border-box;
  outline: 0;
  animation: _mat-menu-enter 120ms cubic-bezier(0, 0, 0.2, 1);
  border-radius: var(--%NS%mat-menu-container-shape, var(--%NS%mat-sys-corner-extra-small));
  background-color: var(--%NS%mat-menu-container-color, var(--%NS%mat-sys-surface-container));
  box-shadow: var(--%NS%mat-menu-container-elevation-shadow, 0px 3px 1px -2px rgba(0, 0, 0, 0.2), 0px 2px 2px 0px rgba(0, 0, 0, 0.14), 0px 1px 5px 0px rgba(0, 0, 0, 0.12));
  will-change: transform, opacity;
}
.mat-mdc-menu-panel.mat-menu-panel-exit-animation {
  animation: _mat-menu-exit 100ms 25ms linear forwards;
}
.mat-mdc-menu-panel.mat-menu-panel-animations-disabled {
  animation: none;
}
.mat-mdc-menu-panel.mat-menu-panel-animating {
  pointer-events: none;
}
.mat-mdc-menu-panel.mat-menu-panel-animating:has(.mat-mdc-menu-content:empty) {
  display: none;
}
@media (forced-colors: active) {
  .mat-mdc-menu-panel {
    outline: solid 1px;
  }
}
.mat-mdc-menu-panel .mat-divider {
  border-top-color: var(--%NS%mat-menu-divider-color, var(--%NS%mat-sys-surface-variant));
  margin-bottom: var(--%NS%mat-menu-divider-bottom-spacing, 8px);
  margin-top: var(--%NS%mat-menu-divider-top-spacing, 8px);
}

.mat-mdc-menu-item {
  display: flex;
  position: relative;
  align-items: center;
  justify-content: flex-start;
  overflow: hidden;
  padding: 0;
  cursor: pointer;
  width: 100%;
  text-align: left;
  box-sizing: border-box;
  color: inherit;
  font-size: inherit;
  background: none;
  text-decoration: none;
  margin: 0;
  min-height: 48px;
  padding-left: var(--%NS%mat-menu-item-leading-spacing, 12px);
  padding-right: var(--%NS%mat-menu-item-trailing-spacing, 12px);
  -webkit-user-select: none;
  user-select: none;
  cursor: pointer;
  outline: none;
  border: none;
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-menu-item::-moz-focus-inner {
  border: 0;
}
[dir=rtl] .mat-mdc-menu-item {
  padding-left: var(--%NS%mat-menu-item-trailing-spacing, 12px);
  padding-right: var(--%NS%mat-menu-item-leading-spacing, 12px);
}
.mat-mdc-menu-item:has(.material-icons, .material-symbols-outlined, .material-symbols-rounded, .material-symbols-sharp, mat-icon, [matButtonIcon]) {
  padding-left: var(--%NS%mat-menu-item-with-icon-leading-spacing, 12px);
  padding-right: var(--%NS%mat-menu-item-with-icon-trailing-spacing, 12px);
}
[dir=rtl] .mat-mdc-menu-item:has(.material-icons, .material-symbols-outlined, .material-symbols-rounded, .material-symbols-sharp, mat-icon, [matButtonIcon]) {
  padding-left: var(--%NS%mat-menu-item-with-icon-trailing-spacing, 12px);
  padding-right: var(--%NS%mat-menu-item-with-icon-leading-spacing, 12px);
}
.mat-mdc-menu-item, .mat-mdc-menu-item:visited, .mat-mdc-menu-item:link {
  color: var(--%NS%mat-menu-item-label-text-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-menu-item .mat-icon-no-color,
.mat-mdc-menu-item .mat-mdc-menu-submenu-icon {
  color: var(--%NS%mat-menu-item-icon-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-menu-item[disabled], .mat-mdc-menu-item.mat-mdc-menu-item-disabled {
  cursor: default;
  opacity: 0.38;
}
.mat-mdc-menu-item[disabled]::after, .mat-mdc-menu-item.mat-mdc-menu-item-disabled::after {
  display: block;
  position: absolute;
  content: "";
  top: 0;
  left: 0;
  bottom: 0;
  right: 0;
}
.mat-mdc-menu-item:focus {
  outline: 0;
}
.mat-mdc-menu-item .mat-icon {
  flex-shrink: 0;
  margin-right: var(--%NS%mat-menu-item-spacing, 12px);
  height: var(--%NS%mat-menu-item-icon-size, 24px);
  width: var(--%NS%mat-menu-item-icon-size, 24px);
}
[dir=rtl] .mat-mdc-menu-item {
  text-align: right;
}
[dir=rtl] .mat-mdc-menu-item .mat-icon {
  margin-right: 0;
  margin-left: var(--%NS%mat-menu-item-spacing, 12px);
}
.mat-mdc-menu-item:not([disabled]):hover {
  background-color: var(--%NS%mat-menu-item-hover-state-layer-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) calc(var(--%NS%mat-sys-hover-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-menu-item:not([disabled]).cdk-program-focused, .mat-mdc-menu-item:not([disabled]).cdk-keyboard-focused, .mat-mdc-menu-item:not([disabled]).mat-mdc-menu-item-highlighted {
  background-color: var(--%NS%mat-menu-item-focus-state-layer-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) calc(var(--%NS%mat-sys-focus-state-layer-opacity) * 100%), transparent));
}
@media (forced-colors: active) {
  .mat-mdc-menu-item {
    margin-top: 1px;
  }
}

.mat-mdc-menu-submenu-icon {
  width: var(--%NS%mat-menu-item-icon-size, 24px);
  height: 10px;
  fill: currentColor;
  padding-left: var(--%NS%mat-menu-item-spacing, 12px);
}
[dir=rtl] .mat-mdc-menu-submenu-icon {
  padding-right: var(--%NS%mat-menu-item-spacing, 12px);
  padding-left: 0;
}
[dir=rtl] .mat-mdc-menu-submenu-icon polygon {
  transform: scaleX(-1);
  transform-origin: center;
}
@media (forced-colors: active) {
  .mat-mdc-menu-submenu-icon {
    fill: CanvasText;
  }
}

.mat-mdc-menu-item .mat-mdc-menu-ripple {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
}
`],encapsulation:2})})()}return i})();var jt=new D(`mat-menu-scroll-strategy`,{providedIn:`root`,factory:()=>{let i=h(re);return()=>Ye(i)}});var A=/* @__PURE__ */ new WeakMap;var Xt=(()=>{class i{_canHaveBackdrop;_element=h(ut);_viewContainerRef=h(Cn);_menuItemInstance=h(Y,{optional:!0,self:!0});_dir=h(m0,{optional:!0});_focusMonitor=h(Gt$1);_ngZone=h(ce);_injector=h(re);_scrollStrategy=h(jt);_changeDetectorRef=h(Hi);_animationsDisabled=I9();_portal;_overlayRef=null;_menuOpen=!1;_closingActionsSubscription=se.EMPTY;_menuCloseSubscription=se.EMPTY;_pendingRemoval;_parentMaterialMenu;_parentInnerPadding;_openedBy=void 0;get _menu(){return this._menuInternal}set _menu(e){e!==this._menuInternal&&(this._menuInternal=e,this._menuCloseSubscription.unsubscribe(),e?(this._parentMaterialMenu,this._menuCloseSubscription=e.close.subscribe(t=>{this._destroyMenu(t),(t===`click`||t===`tab`)&&this._parentMaterialMenu&&this._parentMaterialMenu.closed.emit(t)})):this._destroyMenu(),this._menuItemInstance?._setTriggersSubmenu(this._triggersSubmenu()))}_menuInternal=null;constructor(e){this._canHaveBackdrop=e;let t=h(we,{optional:!0});this._parentMaterialMenu=t instanceof F?t:void 0}ngOnDestroy(){this._menu&&this._ownsMenu(this._menu)&&A.delete(this._menu),this._pendingRemoval?.unsubscribe(),this._menuCloseSubscription.unsubscribe(),this._closingActionsSubscription.unsubscribe(),this._overlayRef&&(this._overlayRef.dispose(),this._overlayRef=null)}get menuOpen(){return this._menuOpen}get dir(){return this._dir&&this._dir.value===`rtl`?`rtl`:`ltr`}_triggersSubmenu(){return!!(this._menuItemInstance&&this._parentMaterialMenu&&this._menu)}_closeMenu(){this._menu?.close.emit()}_openMenu(e){if(this._triggerIsAriaDisabled())return;let t=this._menu;if(this._menuOpen||!t)return;this._pendingRemoval?.unsubscribe();let n=A.get(t);A.set(t,this),n&&n!==this&&n._closeMenu();let a=this._createOverlay(t),o=a.getConfig(),s=o.positionStrategy;this._setPosition(t,s),this._canHaveBackdrop?o.hasBackdrop=t.hasBackdrop==null?!this._triggersSubmenu():t.hasBackdrop:o.hasBackdrop=t.hasBackdrop??!1,a.hasAttached()||(a.attach(this._getPortal(t)),t.lazyContent?.attach(this.menuData)),this._closingActionsSubscription=this._menuClosingActions().subscribe(()=>this._closeMenu()),t.parentMenu=this._triggersSubmenu()?this._parentMaterialMenu:void 0,t.direction=this.dir,e&&t.focusFirstItem(this._openedBy||`program`),this._setIsMenuOpen(!0),t instanceof F&&(t._setIsOpen(!0),t._directDescendantItems.changes.pipe(Hn(t.close)).subscribe(()=>{s.withLockedPosition(!1).reapplyLastPosition(),s.withLockedPosition(!0)}))}focus(e,t){this._focusMonitor&&e?this._focusMonitor.focusVia(this._element,e,t):this._element.nativeElement.focus(t)}_destroyMenu(e){let t=this._overlayRef,n=this._menu;!t||!this.menuOpen||(this._closingActionsSubscription.unsubscribe(),this._pendingRemoval?.unsubscribe(),n instanceof F&&this._ownsMenu(n)?(this._pendingRemoval=n._animationDone.pipe(Qe(1)).subscribe(()=>{t.detach(),A.has(n)||n.lazyContent?.detach()}),n._setIsOpen(!1)):(t.detach(),n?.lazyContent?.detach()),n&&this._ownsMenu(n)&&A.delete(n),this.restoreFocus&&(e===`keydown`||!this._openedBy||!this._triggersSubmenu())&&this.focus(this._openedBy),this._openedBy=void 0,this._setIsMenuOpen(!1))}_setIsMenuOpen(e){e!==this._menuOpen&&(this._menuOpen=e,this._menuOpen?this.menuOpened.emit():this.menuClosed.emit(),this._triggersSubmenu()&&this._menuItemInstance._setHighlighted(e),this._changeDetectorRef.markForCheck())}_createOverlay(e){if(!this._overlayRef){let t=this._getOverlayConfig(e);this._subscribeToPositions(e,t.positionStrategy),this._overlayRef=Tt$1(this._injector,t),this._overlayRef.keydownEvents().subscribe(n=>{this._menu instanceof F&&this._menu._handleKeydown(n)})}return this._overlayRef}_getOverlayConfig(e){return new st({positionStrategy:Ze(this._injector,this._getOverlayOrigin()).withLockedPosition().withGrowAfterOpen().withTransformOriginOn(`.mat-menu-panel, .mat-mdc-menu-panel`),backdropClass:e.backdropClass||`cdk-overlay-transparent-backdrop`,panelClass:e.overlayPanelClass,scrollStrategy:this._scrollStrategy(),direction:this._dir||`ltr`,disableAnimations:this._animationsDisabled})}_subscribeToPositions(e,t){e.setPositionClasses&&t.positionChanges.subscribe(n=>{this._ngZone.run(()=>{let a=n.connectionPair.overlayX===`start`?`after`:`before`,o=n.connectionPair.overlayY===`top`?`below`:`above`;e.setPositionClasses(a,o)})})}_setPosition(e,t){let[n,a]=e.xPosition===`before`?[`end`,`start`]:[`start`,`end`],[o,s]=e.yPosition===`above`?[`bottom`,`top`]:[`top`,`bottom`],[g,C]=[o,s],[re,se]=[n,a],B=0;if(this._triggersSubmenu()){if(se=n=e.xPosition===`before`?`start`:`end`,a=re=n===`end`?`start`:`end`,this._parentMaterialMenu){if(this._parentInnerPadding==null){let Se=this._parentMaterialMenu.items.first;this._parentInnerPadding=Se?Se._getHostElement().offsetTop:0}B=o===`bottom`?this._parentInnerPadding:-this._parentInnerPadding}}else e.overlapTrigger||(g=o===`top`?`bottom`:`top`,C=s===`top`?`bottom`:`top`);t.withPositions([{originX:n,originY:g,overlayX:re,overlayY:o,offsetY:B},{originX:a,originY:g,overlayX:se,overlayY:o,offsetY:B},{originX:n,originY:C,overlayX:re,overlayY:s,offsetY:-B},{originX:a,originY:C,overlayX:se,overlayY:s,offsetY:-B}])}_menuClosingActions(){let e=this._getOutsideClickStream(this._overlayRef),t=this._overlayRef.detachments(),n=this._parentMaterialMenu?this._parentMaterialMenu.closed:T(),a=this._parentMaterialMenu?this._parentMaterialMenu._hovered().pipe(He(o=>this._menuOpen&&o!==this._menuItemInstance)):T();return gI(e,n,a,t)}_getPortal(e){return(!this._portal||this._portal.templateRef!==e.templateRef)&&(this._portal=new K$1(e.templateRef,this._viewContainerRef)),this._portal}_ownsMenu(e){return A.get(e)===this}_triggerIsAriaDisabled(){return yr(this._element.nativeElement.getAttribute(`aria-disabled`))}static ɵfac=function(t){Oi()};static ɵdir=bn({type:i})}return i})();var It=(()=>{class i extends Xt{_cleanupTouchstart;_hoverSubscription=se.EMPTY;get _deprecatedMatMenuTriggerFor(){return this.menu}set _deprecatedMatMenuTriggerFor(e){this.menu=e}get menu(){return this._menu}set menu(e){this._menu=e}menuData;restoreFocus=!0;menuOpened=new Ee;onMenuOpen=this.menuOpened;menuClosed=new Ee;onMenuClose=this.menuClosed;constructor(){super(!0);let e=h(ur);this._cleanupTouchstart=e.listen(this._element.nativeElement,`touchstart`,t=>{Nt$1(t)||(this._openedBy=`touch`)},{passive:!0})}triggersSubmenu(){return super._triggersSubmenu()}toggleMenu(){return this.menuOpen?this.closeMenu():this.openMenu()}openMenu(){this._openMenu(!0)}closeMenu(){this._closeMenu()}updatePosition(){this._overlayRef?.updatePosition()}ngAfterContentInit(){this._handleHover()}ngOnDestroy(){super.ngOnDestroy(),this._cleanupTouchstart(),this._hoverSubscription.unsubscribe()}_getOverlayOrigin(){return this._element}_getOutsideClickStream(e){return e.backdropClick()}_handleMousedown(e){Et$1(e)||(this._openedBy=e.button===0?`mouse`:void 0,this.triggersSubmenu()&&e.preventDefault())}_handleKeydown(e){let t=e.keyCode;(t===13||t===32)&&(this._openedBy=`keyboard`),this.triggersSubmenu()&&(t===39&&this.dir===`ltr`||t===37&&this.dir===`rtl`)&&(this._openedBy=`keyboard`,this.openMenu())}_handleClick(e){this.triggersSubmenu()?(e.stopPropagation(),this.openMenu()):this.toggleMenu()}_handleHover(){this.triggersSubmenu()&&this._parentMaterialMenu&&(this._hoverSubscription=this._parentMaterialMenu._hovered().subscribe(e=>{e===this._menuItemInstance&&!e.disabled&&this._parentMaterialMenu?._panelAnimationState!==`void`&&(this._openedBy=`mouse`,this._openMenu(!1))}))}static ɵfac=function(t){return new(t||i)};static ɵdir=bn({type:i,selectors:[[``,`mat-menu-trigger-for`,``],[``,`matMenuTriggerFor`,``]],hostAttrs:[1,`mat-mdc-menu-trigger`],hostVars:3,hostBindings:function(t,n){t&1&&yc(`click`,function(o){return n._handleClick(o)})(`mousedown`,function(o){return n._handleMousedown(o)})(`keydown`,function(o){return n._handleKeydown(o)}),t&2&&mr(`aria-haspopup`,n.menu?`menu`:null)(`aria-expanded`,n.menuOpen)(`aria-controls`,n.menuOpen?n.menu?.panelId:null)},inputs:{_deprecatedMatMenuTriggerFor:[0,`mat-menu-trigger-for`,`_deprecatedMatMenuTriggerFor`],menu:[0,`matMenuTriggerFor`,`menu`],menuData:[0,`matMenuTriggerData`,`menuData`],restoreFocus:[0,`matMenuTriggerRestoreFocus`,`restoreFocus`]},outputs:{menuOpened:`menuOpened`,onMenuOpen:`onMenuOpen`,menuClosed:`menuClosed`,onMenuClose:`onMenuClose`},exportAs:[`matMenuTrigger`],features:[Ov]})}return i})();var Pt=(()=>{class i{static ɵfac=function(t){return new(t||i)};static ɵmod=Jt({type:i});static ɵinj=vt({imports:[ma,Sw,Xn]})}return i})();function Wt(i,r){if(i&1&&(ec(0,`button`,1)(1,`mat-icon`),iM(2,`share`),If()()),i&2){let e=kT(),t=jT(3);Uv(`matMenuTriggerFor`,t),mr(`aria-label`,`Compartir `+e.product().name)}}function qt(i,r){if(i&1&&(ec(0,`button`,2)(1,`mat-icon`),iM(2,`share`),If(),iM(3,` Compartir `),If()),i&2){kT();let e=jT(3);Uv(`matMenuTriggerFor`,e)}}function Qt(i,r){if(i&1){let e=OT();ec(0,`button`,5),yc(`click`,function(){ig(e);let n=kT();return sg(n.native())}),ec(1,`mat-icon`),iM(2,`photo_camera`),If(),iM(3,`Instagram y más`),If()}}function Kt(i,r){if(i&1){let e=OT();ec(0,`button`,5),yc(`click`,function(){ig(e);let n=kT();return sg(n.copy(`Enlace copiado. Pégalo en Instagram.`))}),ec(1,`mat-icon`),iM(2,`photo_camera`),If(),iM(3,`Copiar para Instagram`),If()}}var oe=class i{product=Bi.required();compact=Bi(!1);document=h(V);snack=h(_c);canShare=typeof navigator.share==`function`;link(){return new URL(`producto/${encodeURIComponent(this.product().id)}`,this.document.baseURI).href}text(){return`${this.product().name} en ${v}`}whatsapp(){return`https://wa.me/?text=${encodeURIComponent(`${this.text()}
${this.link()}`)}`}facebook(){return`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(this.link())}`}native(){navigator.share({title:this.product().name,text:this.text(),url:this.link()}).catch(()=>{})}async copy(r){try{await navigator.clipboard.writeText(this.link()),this.snack.open(r,void 0,{duration:2500})}catch{this.snack.open(`Copia este enlace: ${this.link()}`,`Cerrar`)}}static ɵfac=function(e){return new(e||i)};static ɵcmp=gr({type:i,selectors:[[`app-share-button`]],inputs:{product:[1,`product`],compact:[1,`compact`]},decls:18,vars:4,consts:[[`menu`,`matMenu`],[`mat-icon-button`,``,`type`,`button`,1,`round`,3,`matMenuTriggerFor`],[`mat-stroked-button`,``,`type`,`button`,1,`wide`,3,`matMenuTriggerFor`],[`mat-menu-item`,``,`target`,`_blank`,`rel`,`noopener`,3,`href`],[`mat-menu-item`,``,`type`,`button`],[`mat-menu-item`,``,`type`,`button`,3,`click`]],template:function(e,t){e&1&&(IT(0,Wt,3,2,`button`,1)(1,qt,4,1,`button`,2),ec(2,`mat-menu`,null,0)(4,`a`,3)(5,`mat-icon`),iM(6,`chat`),If(),iM(7,`WhatsApp`),If(),ec(8,`a`,3)(9,`mat-icon`),iM(10,`thumb_up`),If(),iM(11,`Facebook`),If(),IT(12,Qt,4,0,`button`,4)(13,Kt,4,0,`button`,4),ec(14,`button`,5),yc(`click`,function(){return t.copy(`Enlace copiado`)}),ec(15,`mat-icon`),iM(16,`link`),If(),iM(17,`Copiar enlace`),If()()),e&2&&(bT(t.compact()?0:1),DS(4),Uv(`href`,t.whatsapp(),dy),DS(4),Uv(`href`,t.facebook(),dy),DS(4),bT(t.canShare?12:13))},dependencies:[Mr,ze,Va,$G,p0,Pt,F,Y,It],styles:[`.round[_ngcontent-%COMP%]{background:#fffffff0;box-shadow:0 2px 10px #1f1b3a29}.wide[_ngcontent-%COMP%]{width:100%;height:48px}`]})};var Tt=i=>[`/producto`,i];function Gt(i,r){i&1&&(ec(0,`span`,1),iM(1,`Vendido`),If())}function Zt(i,r){if(i&1&&mc(0,`app-deal-pin`,2),i&2){let e=kT();Uv(`discount`,e.product().discount)}}var Dt=class i{product=Bi.required();eager=Bi(!1);catalog=h(s);activate(){this.catalog.activeId.set(this.product().id)}static ɵfac=function(e){return new(e||i)};static ɵcmp=gr({type:i,selectors:[[`app-product-card`]],inputs:{product:[1,`product`],eager:[1,`eager`]},decls:11,vars:16,consts:[[3,`pointerdown`,`focusin`],[1,`sold`],[3,`discount`],[1,`share`,3,`product`,`compact`],[3,`images`,`alt`,`link`,`eager`,`transitionName`],[1,`info`,3,`routerLink`],[1,`meta`],[1,`price`,3,`product`]],template:function(e,t){e&1&&(ec(0,`article`,0),yc(`pointerdown`,function(){return t.activate()})(`focusin`,function(){return t.activate()}),IT(1,Gt,2,0,`span`,1)(2,Zt,1,1,`app-deal-pin`,2),mc(3,`app-share-button`,3)(4,`app-carousel`,4),ec(5,`a`,5)(6,`h3`),iM(7),If(),ec(8,`p`,6),iM(9),If(),mc(10,`app-price`,7),If()()),e&2&&(DS(),bT(t.product().sold?1:t.product().discount?2:-1),DS(2),Uv(`product`,t.product())(`compact`,!0),DS(),Uv(`images`,t.product().images)(`alt`,t.product().name)(`link`,gM(12,Tt,t.product().id))(`eager`,t.eager())(`transitionName`,t.catalog.activeId()===t.product().id?`product-image`:``),DS(),Uv(`routerLink`,gM(14,Tt,t.product().id)),DS(2),oD(t.product().name),DS(2),oD(t.product().collection??t.product().category),DS(),Uv(`product`,t.product()))},dependencies:[ee,ne,ie,oe,gw],styles:[`[_nghost-%COMP%], article[_ngcontent-%COMP%]{display:flex;flex-direction:column;height:100%}article[_ngcontent-%COMP%]{position:relative;background:var(--%NS%surface);border-radius:var(--%NS%radius);padding:8px;transition:translate .3s var(--%NS%ease),box-shadow .3s var(--%NS%ease)}@media(hover:hover){article[_ngcontent-%COMP%]:hover{translate:0 -4px;box-shadow:0 16px 32px -16px #1f1b3a47}}.sold[_ngcontent-%COMP%]{position:absolute;top:16px;left:16px;z-index:2;padding:5px 12px;border-radius:999px;background:var(--%NS%ink);color:#fff;font-size:.78rem;font-weight:700;pointer-events:none}.share[_ngcontent-%COMP%]{position:absolute;top:14px;right:14px;z-index:2}app-carousel[_ngcontent-%COMP%]{border-radius:calc(var(--%NS%radius) - 6px)}.info[_ngcontent-%COMP%]{flex:1;display:flex;flex-direction:column;gap:4px;padding:12px 6px 6px;border-radius:8px}h3[_ngcontent-%COMP%]{font:600 .98rem/1.3 var(--%NS%font-body);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}p[_ngcontent-%COMP%]{margin:0}.meta[_ngcontent-%COMP%]{color:var(--%NS%muted);font-size:.85rem}.price[_ngcontent-%COMP%]{margin-top:auto;padding-top:6px;font-size:1rem}`]})};export{oe as a,ne as i,ee as n,ie as r,Dt as t};