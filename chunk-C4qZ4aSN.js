import{a as he,o as ve}from"./chunk-DBEOD7wQ.js";import{$ as KM,$n as mu,$t as Vp,An as i0,Ar as we,Bn as j_,Br as yt,C as Br,Cn as ge,D as Cm,Dn as hl,Dt as Qt,E as C_,En as go,Er as vi$1,Et as Qr,Fr as xk,Ft as Se,G as I7,Hr as z,Ht as Tm,In as it,Ir as xm,J as Iu,Jn as lm,Jt as Up,Kn as li$1,L as Gg,Ln as iv,Lr as xn,Lt as Sm,M as Ds,Mn as iY,Nn as ie,Nt as SD,On as hq,Pn as ih,Q as Jt,Qn as ml,R as Go,Rt as T0,S as Bp,Sn as g,Sr as ts,Tn as gl,Tr as ve$1,Tt as Qc,U as Ho,Un as k5,Vn as jp,Vr as yu,Vt as T_,W as Hp,Wr as zp,Xn as me,Xt as V3,Y as J,Yn as lt,Yt as Ur,Z as Jr,Zn as mi$1,_r as t0,_t as Nr,an as Z,ar as pq,bt as Pe,cn as __,dn as ak,dr as qt,dt as Mm,en as Wo,er as n0,f as $C,fn as at,fr as rY,ft as Mn,g as $p,h as $o,hn as ct,ht as N_,i as Ze,in as YM,ir as p,it as L0,jr as wt,jt as Rt,lt as Mi$1,m as $e,mn as bk,mr as s0,mt as N,n as Ct,on as ZM,or as pt,ot as M,p as $D,pr as ra,q as I_,qn as lk,rn as Y7,rr as oY,sn as Zq,sr as pu,tr as na,u as $,un as ae,ur as qg,ut as Mk,vt as Nt,w as Bt,wn as gi,wr as um,x as B_,xn as eo,xt as Pq,yt as O,z as H,zr as y}from"./main-EZXJ7DEM.js";import{A as xe,C as ei,O as qa,S as Zn,a as Et,d as K$1,i as Dt,j as xt,k as wt$1,l as Ja,n as Bn,o as Ft,p as Mt,r as Ct$1,x as Ye}from"./chunk-DmcHMa_c.js";import"./chunk-CfYPXzea.js";var Le=new y(`MAT_OPTION_PARENT_COMPONENT`);var ze=new y(`MatOptgroup`);var Fe=class{source;isUserInput;constructor(l,e=!1){this.source=l,this.isUserInput=e}};var K=(()=>{class n{_element=p(Z);_changeDetectorRef=p(Go);_parent=p(Le,{optional:!0});group=p(ze,{optional:!0});_signalDisableRipple=!1;_selected=!1;_active=!1;_mostRecentViewValue=``;get multiple(){return this._parent&&this._parent.multiple}get selected(){return this._selected}value;id=p(ra).getId(`mat-option-`);get disabled(){return this.group&&this.group.disabled||this._disabled()}set disabled(e){this._disabled.set(e)}_disabled=z(!1);get disableRipple(){return this._signalDisableRipple?this._parent.disableRipple():!!this._parent?.disableRipple}get hideSingleSelectionIndicator(){return!!(this._parent&&this._parent.hideSingleSelectionIndicator)}onSelectionChange=new J;_text;_stateChanges=new N;constructor(){let e=p(wt);e.load(SD),e.load(na),this._signalDisableRipple=!!this._parent&&qt(this._parent.disableRipple)}get active(){return this._active}get viewValue(){return(this._text?.nativeElement.textContent||``).trim()}select(e=!0){this._selected||(this._selected=!0,this._changeDetectorRef.markForCheck(),e&&this._emitSelectionChangeEvent())}deselect(e=!0){this._selected&&(this._selected=!1,this._changeDetectorRef.markForCheck(),e&&this._emitSelectionChangeEvent())}focus(e,t){let i=this._getHostElement();typeof i.focus==`function`&&i.focus(t)}setActiveStyles(){this._active||(this._active=!0,this._changeDetectorRef.markForCheck())}setInactiveStyles(){this._active&&(this._active=!1,this._changeDetectorRef.markForCheck())}getLabel(){return this.viewValue}_handleKeydown(e){(e.keyCode===13||e.keyCode===32)&&!yu(e)&&(this._selectViaInteraction(),e.preventDefault())}_selectViaInteraction(){this.disabled||(this._selected=this.multiple?!this._selected:!0,this._changeDetectorRef.markForCheck(),this._emitSelectionChangeEvent(!0))}_getTabIndex(){return this.disabled?`-1`:`0`}_getHostElement(){return this._element.nativeElement}ngAfterViewChecked(){if(this._selected){let e=this.viewValue;e!==this._mostRecentViewValue&&(this._mostRecentViewValue&&this._stateChanges.next(),this._mostRecentViewValue=e)}}ngOnDestroy(){this._stateChanges.complete()}_emitSelectionChangeEvent(e=!1){this.onSelectionChange.emit(new Fe(this,e))}static ɵfac=function(t){return new(t||n)};static ɵcmp=(function(){let e=[`text`],t=[[[`mat-icon`]],`*`],i=[`mat-icon`,`*`];function o(g,k){if(g&1&&hl(0,`mat-pseudo-checkbox`,1),g&2){let h=n0();C_(`disabled`,h.disabled)(`state`,h.selected?`checked`:`unchecked`)}}function c(g,k){if(g&1&&hl(0,`mat-pseudo-checkbox`,3),g&2){let h=n0();C_(`disabled`,h.disabled)}}function b(g,k){if(g&1&&(Qc(0,`span`,4),T0(1),jp()),g&2){let h=n0();Br(),zp(`(`,h.group.label,`)`)}}return Se({type:n,selectors:[[`mat-option`]],viewQuery:function(k,h){if(k&1&&Vp(e,7),k&2){let f;Up(f=Hp())&&(h._text=f.first)}},hostAttrs:[`role`,`option`,1,`mat-mdc-option`,`mdc-list-item`],hostVars:11,hostBindings:function(k,h){k&1&&ml(`click`,function(){return h._selectViaInteraction()})(`keydown`,function(v){return h._handleKeydown(v)}),k&2&&(I_(`id`,h.id),xn(`aria-selected`,h.selected)(`aria-disabled`,h.disabled.toString()),yt(`mdc-list-item--selected`,h.selected)(`mat-mdc-option-multiple`,h.multiple)(`mat-mdc-option-active`,h.active)(`mdc-list-item--disabled`,h.disabled))},inputs:{value:`value`,id:`id`,disabled:[2,`disabled`,`disabled`,ae]},outputs:{onSelectionChange:`onSelectionChange`},exportAs:[`matOption`],ngContentSelectors:i,decls:8,vars:5,consts:[[`text`,``],[`aria-hidden`,`true`,1,`mat-mdc-option-pseudo-checkbox`,3,`disabled`,`state`],[1,`mdc-list-item__primary-text`],[`state`,`checked`,`aria-hidden`,`true`,`appearance`,`minimal`,1,`mat-mdc-option-pseudo-checkbox`,3,`disabled`],[1,`cdk-visually-hidden`],[`aria-hidden`,`true`,`mat-ripple`,``,1,`mat-mdc-option-ripple`,`mat-focus-indicator`,3,`matRippleTrigger`,`matRippleDisabled`]],template:function(k,h){k&1&&(Mn(t),Ho(0,o,1,2,`mat-pseudo-checkbox`,1),ct(1),Qc(2,`span`,2,0),ct(4,1),jp(),Ho(5,c,1,1,`mat-pseudo-checkbox`,3),Ho(6,b,2,1,`span`,4),hl(7,`div`,5)),k&2&&($o(h.multiple?0:-1),Br(5),$o(!h.multiple&&h.selected&&!h.hideSingleSelectionIndicator?5:-1),Br(),$o(h.group&&h.group._inert?6:-1),Br(),C_(`matRippleTrigger`,h._getHostElement())(`matRippleDisabled`,h.disabled||h.disableRipple))},dependencies:[Ja,Zq],styles:[`.mat-mdc-option {
  -webkit-user-select: none;
  user-select: none;
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  display: flex;
  position: relative;
  align-items: center;
  justify-content: flex-start;
  overflow: hidden;
  min-height: 48px;
  padding: 0 16px;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  color: var(--%NS%mat-option-label-text-color, var(--%NS%mat-sys-on-surface));
  font-family: var(--%NS%mat-option-label-text-font, var(--%NS%mat-sys-label-large-font));
  line-height: var(--%NS%mat-option-label-text-line-height, var(--%NS%mat-sys-label-large-line-height));
  font-size: var(--%NS%mat-option-label-text-size, var(--%NS%mat-sys-body-large-size));
  letter-spacing: var(--%NS%mat-option-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  font-weight: var(--%NS%mat-option-label-text-weight, var(--%NS%mat-sys-body-large-weight));
}
.mat-mdc-option:hover:not(.mdc-list-item--disabled) {
  background-color: var(--%NS%mat-option-hover-state-layer-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) calc(var(--%NS%mat-sys-hover-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-option:focus.mdc-list-item, .mat-mdc-option.mat-mdc-option-active.mdc-list-item {
  background-color: var(--%NS%mat-option-focus-state-layer-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) calc(var(--%NS%mat-sys-focus-state-layer-opacity) * 100%), transparent));
  outline: 0;
}
.mat-mdc-option.mdc-list-item--%NS%selected:not(.mdc-list-item--disabled):not(.mat-mdc-option-active, .mat-mdc-option-multiple, :focus, :hover) {
  background-color: var(--%NS%mat-option-selected-state-layer-color, var(--%NS%mat-sys-secondary-container));
}
.mat-mdc-option.mdc-list-item--%NS%selected:not(.mdc-list-item--disabled):not(.mat-mdc-option-active, .mat-mdc-option-multiple, :focus, :hover) .mdc-list-item__primary-text {
  color: var(--%NS%mat-option-selected-state-label-text-color, var(--%NS%mat-sys-on-secondary-container));
}
.mat-mdc-option .mat-pseudo-checkbox {
  --%NS%mat-pseudo-checkbox-minimal-selected-checkmark-color: var(--%NS%mat-option-selected-state-label-text-color, var(--%NS%mat-sys-on-secondary-container));
}
.mat-mdc-option.mdc-list-item {
  align-items: center;
  background: transparent;
}
.mat-mdc-option.mdc-list-item--disabled {
  cursor: default;
  pointer-events: none;
}
.mat-mdc-option.mdc-list-item--disabled .mat-mdc-option-pseudo-checkbox, .mat-mdc-option.mdc-list-item--disabled .mdc-list-item__primary-text, .mat-mdc-option.mdc-list-item--disabled > mat-icon {
  opacity: 0.38;
}
.mat-mdc-optgroup .mat-mdc-option:not(.mat-mdc-option-multiple) {
  padding-left: 32px;
}
[dir=rtl] .mat-mdc-optgroup .mat-mdc-option:not(.mat-mdc-option-multiple) {
  padding-left: 16px;
  padding-right: 32px;
}
.mat-mdc-option .mat-icon,
.mat-mdc-option .mat-pseudo-checkbox-full {
  margin-right: 16px;
  flex-shrink: 0;
}
[dir=rtl] .mat-mdc-option .mat-icon,
[dir=rtl] .mat-mdc-option .mat-pseudo-checkbox-full {
  margin-right: 0;
  margin-left: 16px;
}
.mat-mdc-option .mat-pseudo-checkbox-minimal {
  margin-left: 16px;
  flex-shrink: 0;
}
[dir=rtl] .mat-mdc-option .mat-pseudo-checkbox-minimal {
  margin-right: 16px;
  margin-left: 0;
}
.mat-mdc-option .mat-mdc-option-ripple {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
}
.mat-mdc-option .mdc-list-item__primary-text {
  white-space: normal;
  font-size: inherit;
  font-weight: inherit;
  letter-spacing: inherit;
  line-height: inherit;
  font-family: inherit;
  text-decoration: inherit;
  text-transform: inherit;
  margin-right: auto;
}
[dir=rtl] .mat-mdc-option .mdc-list-item__primary-text {
  margin-right: 0;
  margin-left: auto;
}
@media (forced-colors: active) {
  .mat-mdc-option.mdc-list-item--%NS%selected:not(:has(.mat-mdc-option-pseudo-checkbox))::after {
    content: "";
    position: absolute;
    top: 50%;
    right: 16px;
    transform: translateY(-50%);
    width: 10px;
    height: 0;
    border-bottom: solid 10px;
    border-radius: 10px;
  }
  [dir=rtl] .mat-mdc-option.mdc-list-item--%NS%selected:not(:has(.mat-mdc-option-pseudo-checkbox))::after {
    right: auto;
    left: 16px;
  }
}

.mat-mdc-option-multiple {
  --%NS%mat-list-list-item-selected-container-color: var(--%NS%mat-list-list-item-container-color, transparent);
}

.mat-mdc-option-active .mat-focus-indicator::before {
  content: "";
}
`],encapsulation:2})})()}return n})();function oi(n,l,e){if(e.length){let t=l.toArray(),i=e.toArray(),o=0;for(let c=0;c<n+1;c++)t[c].group&&t[c].group===i[o]&&o++;return o}return 0}function ai(n,l,e,t){return n<e?n:n+l>e+t?Math.max(0,n-t+l):e}var yi=new y(`mat-select-scroll-strategy`,{providedIn:`root`,factory:()=>{let n=p($);return()=>Sm(n)}});var bi=new y(`MAT_SELECT_CONFIG`);var vi=new y(`MatSelectTrigger`);var Be=class{source;value;constructor(l,e){this.source=l,this.value=e}};var Ge=(()=>{class n{_viewportRuler=p(eo);_changeDetectorRef=p(Go);_elementRef=p(Z);_dir=p(gi,{optional:!0});_idGenerator=p(ra);_renderer=p(it);_parentFormField=p(Et,{optional:!0});ngControl=p(K$1,{self:!0,optional:!0});_liveAnnouncer=p(hq);_defaultOptions=p(bi,{optional:!0});_animationsDisabled=mi$1();_popoverLocation;_initialized=new N;_cleanupDetach;options;optionGroups;customTrigger;_positions=[{originX:`start`,originY:`bottom`,overlayX:`start`,overlayY:`top`},{originX:`end`,originY:`bottom`,overlayX:`end`,overlayY:`top`},{originX:`start`,originY:`top`,overlayX:`start`,overlayY:`bottom`,panelClass:`mat-mdc-select-panel-above`},{originX:`end`,originY:`top`,overlayX:`end`,overlayY:`bottom`,panelClass:`mat-mdc-select-panel-above`}];_scrollOptionIntoView(e){let t=this.options.toArray()[e];if(t){let i=this.panel.nativeElement,o=oi(e,this.options,this.optionGroups),c=t._getHostElement();e===0&&o===1?i.scrollTop=0:i.scrollTop=ai(c.offsetTop,c.offsetHeight,i.scrollTop,i.offsetHeight)}}_positioningSettled(){this._scrollOptionIntoView(this._keyManager.activeItemIndex||0)}_getChangeEvent(e){return new Be(this,e)}_scrollStrategyFactory=p(yi);_panelOpen=!1;_compareWith=(e,t)=>e===t;_uid=this._idGenerator.getId(`mat-select-`);_triggerAriaLabelledBy=null;_previousControl;_destroy=new N;_errorStateTracker;stateChanges=new N;disableAutomaticLabeling=!0;userAriaDescribedBy;_selectionModel;_keyManager;_preferredOverlayOrigin;_overlayWidth;_onChange=()=>{};_onTouched=()=>{};_valueId=this._idGenerator.getId(`mat-select-value-`);_scrollStrategy;_overlayPanelClass=this._defaultOptions?.overlayPanelClass||``;get focused(){return this._focused||this._panelOpen}_focused=!1;controlType=`mat-select`;trigger;panel;_overlayDir;panelClass;disabled=!1;get disableRipple(){return this._disableRipple()}set disableRipple(e){this._disableRipple.set(e)}_disableRipple=z(!1);tabIndex=0;get hideSingleSelectionIndicator(){return this._hideSingleSelectionIndicator}set hideSingleSelectionIndicator(e){this._hideSingleSelectionIndicator=e,this._syncParentProperties()}_hideSingleSelectionIndicator=this._defaultOptions?.hideSingleSelectionIndicator??!1;get placeholder(){return this._placeholder}set placeholder(e){this._placeholder=e,this.stateChanges.next()}_placeholder;get required(){return this._required??this.ngControl?.control?.hasValidator(xe.required)??!1}set required(e){this._required=e,this.stateChanges.next()}_required;get multiple(){return this._multiple}set multiple(e){this._selectionModel,this._multiple=e}_multiple=!1;disableOptionCentering=this._defaultOptions?.disableOptionCentering??!1;get compareWith(){return this._compareWith}set compareWith(e){this._compareWith=e,this._selectionModel&&this._initializeSelection()}get value(){return this._value}set value(e){this._assignValue(e)&&this._onChange(e)}_value;ariaLabel=``;ariaLabelledby;get errorStateMatcher(){return this._errorStateTracker.matcher}set errorStateMatcher(e){this._errorStateTracker.matcher=e}typeaheadDebounceInterval;sortComparator;get id(){return this._id}set id(e){this._id=e||this._uid,this.stateChanges.next()}_id;get errorState(){return this._errorStateTracker.errorState}set errorState(e){this._errorStateTracker.errorState=e}panelWidth=this._defaultOptions&&typeof this._defaultOptions.panelWidth<`u`?this._defaultOptions.panelWidth:`auto`;canSelectNullableOptions=this._defaultOptions?.canSelectNullableOptions??!1;optionSelectionChanges=Mi$1(()=>{let e=this.options;return e?e.changes.pipe(go(e),Pe(()=>$C(...e.map(t=>t.onSelectionChange)))):this._initialized.pipe(Pe(()=>this.optionSelectionChanges))});openedChange=new J;_openedStream=this.openedChange.pipe(me(e=>e),H(()=>{}));_closedStream=this.openedChange.pipe(me(e=>!e),H(()=>{}));selectionChange=new J;valueChange=new J;constructor(){let e=p(ei),t=p(xt,{optional:!0}),i=p(Ct$1,{optional:!0}),o=p(new Wo(`tabindex`),{optional:!0}),c=p(xm,{optional:!0}),b=p(Bn,{optional:!0,self:!0});this.ngControl&&(this.ngControl.valueAccessor=this),this._defaultOptions?.typeaheadDebounceInterval!=null&&(this.typeaheadDebounceInterval=this._defaultOptions.typeaheadDebounceInterval),this._errorStateTracker=new Ye(e,b||this.ngControl,i,t,this.stateChanges),this._scrollStrategy=this._scrollStrategyFactory(),this.tabIndex=o==null?0:parseInt(o)||0,this._popoverLocation=c?.usePopover===!1?null:`inline`,this.id=this.id}ngOnInit(){this._selectionModel=new Ft(this.multiple),this.stateChanges.next(),this._viewportRuler.change().pipe(Bt(this._destroy)).subscribe(()=>{this.panelOpen&&(this._overlayWidth=this._getOverlayWidth(this._preferredOverlayOrigin),this._changeDetectorRef.detectChanges())})}ngAfterContentInit(){this._initialized.next(),this._initialized.complete(),this._initKeyManager(),this._selectionModel.changed.pipe(Bt(this._destroy)).subscribe(e=>{e.added.forEach(t=>t.select()),e.removed.forEach(t=>t.deselect())}),this.options.changes.pipe(go(null),Bt(this._destroy)).subscribe(()=>{this._resetOptions(),this._initializeSelection()})}ngDoCheck(){let e=this._getTriggerAriaLabelledby(),t=this.ngControl;if(e!==this._triggerAriaLabelledBy){let i=this._elementRef.nativeElement;this._triggerAriaLabelledBy=e,e?i.setAttribute(`aria-labelledby`,e):i.removeAttribute(`aria-labelledby`)}t&&(this._previousControl!==t.control&&(this._previousControl!==void 0&&t.disabled!==null&&t.disabled!==this.disabled&&(this.disabled=t.disabled),this._previousControl=t.control),this.updateErrorState())}ngOnChanges(e){(e.disabled||e.userAriaDescribedBy)&&this.stateChanges.next(),e.typeaheadDebounceInterval&&this._keyManager&&this._keyManager.withTypeAhead(this.typeaheadDebounceInterval),e.panelClass&&this.panelClass instanceof Set&&(this.panelClass=Array.from(this.panelClass))}ngOnDestroy(){this._cleanupDetach?.(),this._keyManager?.destroy(),this._destroy.next(),this._destroy.complete(),this.stateChanges.complete()}toggle(){this.panelOpen?this.close():this.open()}open(){this._canOpen()&&(this._parentFormField&&(this._preferredOverlayOrigin=this._parentFormField.getConnectedOverlayOrigin()),this._cleanupDetach?.(),this._overlayWidth=this._getOverlayWidth(this._preferredOverlayOrigin),this._panelOpen=!0,this._overlayDir.positionChange.pipe(pt(1)).subscribe(()=>{this._changeDetectorRef.detectChanges(),this._positioningSettled()}),this._overlayDir.attachOverlay(),this._keyManager.withHorizontalOrientation(null),this._highlightCorrectOption(),this._changeDetectorRef.markForCheck(),this.stateChanges.next(),Promise.resolve().then(()=>this.openedChange.emit(!0)))}close(){this._panelOpen&&(this._panelOpen=!1,this._exitAndDetach(),this._keyManager.withHorizontalOrientation(this._isRtl()?`rtl`:`ltr`),this._changeDetectorRef.markForCheck(),this._onTouched(),this.stateChanges.next(),Promise.resolve().then(()=>this.openedChange.emit(!1)))}_exitAndDetach(){if(this._animationsDisabled||!this.panel){this._detachOverlay();return}this._cleanupDetach?.(),this._cleanupDetach=()=>{t(),clearTimeout(i),this._cleanupDetach=void 0};let e=this.panel.nativeElement,t=this._renderer.listen(e,`animationend`,o=>{o.animationName===`_mat-select-exit`&&(this._cleanupDetach?.(),this._detachOverlay())}),i=setTimeout(()=>{this._cleanupDetach?.(),this._detachOverlay()},200);e.classList.add(`mat-select-panel-exit`)}_detachOverlay(){this._overlayDir.detachOverlay(),this._changeDetectorRef.markForCheck()}writeValue(e){this._assignValue(e)}registerOnChange(e){this._onChange=e}registerOnTouched(e){this._onTouched=e}setDisabledState(e){this.disabled=e,this._changeDetectorRef.markForCheck(),this.stateChanges.next()}get panelOpen(){return this._panelOpen}get selected(){return this.multiple?this._selectionModel?.selected||[]:this._selectionModel?.selected[0]}get triggerValue(){if(this.empty)return``;if(this._multiple){let e=this._selectionModel.selected.map(t=>t.viewValue);return this._isRtl()&&e.reverse(),e.join(`, `)}return this._selectionModel.selected[0].viewValue}updateErrorState(){this._errorStateTracker.updateErrorState()}_isRtl(){return this._dir?this._dir.value===`rtl`:!1}_handleKeydown(e){this.disabled||(this.panelOpen?this._handleOpenKeydown(e):this._handleClosedKeydown(e))}_handleClosedKeydown(e){let t=e.keyCode,i=t===40||t===38||t===37||t===39,o=t===13||t===32,c=this._keyManager;if(!c.isTyping()&&o&&!yu(e)||(this.multiple||e.altKey)&&i)e.preventDefault(),this.open();else if(!this.multiple){let b=this.selected;c.onKeydown(e);let g=this.selected;g&&b!==g&&this._liveAnnouncer.announce(g.viewValue,1e4)}}_handleOpenKeydown(e){let t=this._keyManager,i=e.keyCode,o=i===40||i===38,c=t.isTyping();if(o&&e.altKey)e.preventDefault(),this.close();else if(!c&&(i===13||i===32)&&t.activeItem&&!yu(e))e.preventDefault(),t.activeItem._selectViaInteraction();else if(!c&&this._multiple&&i===65&&e.ctrlKey){e.preventDefault();let b=this.options.some(g=>!g.disabled&&!g.selected);this.options.forEach(g=>{g.disabled||(b?g.select():g.deselect())})}else{let b=t.activeItemIndex;t.onKeydown(e),this._multiple&&o&&e.shiftKey&&t.activeItem&&t.activeItemIndex!==b&&t.activeItem._selectViaInteraction()}}_handleOverlayKeydown(e){e.keyCode===27&&!yu(e)&&(e.preventDefault(),this.close())}_onFocus(){this.disabled||(this._focused=!0,this.stateChanges.next())}_onBlur(){this._focused=!1,this._keyManager?.cancelTypeahead(),!this.disabled&&!this.panelOpen&&(this._onTouched(),this._changeDetectorRef.markForCheck(),this.stateChanges.next())}get empty(){return!this._selectionModel||this._selectionModel.isEmpty()}_initializeSelection(){Promise.resolve().then(()=>{this.ngControl&&(this._value=this.ngControl.value),this._setSelectionByValue(this._value),this.stateChanges.next()})}_setSelectionByValue(e){if(this.options.forEach(t=>t.setInactiveStyles()),this._selectionModel.clear(),this.multiple&&e)e.forEach(t=>this._selectOptionByValue(t)),this._sortValues();else{let t=this._selectOptionByValue(e);t?this._keyManager.updateActiveItem(t):this.panelOpen||this._keyManager.updateActiveItem(-1)}this._changeDetectorRef.markForCheck()}_selectOptionByValue(e){let t=this.options.find(i=>{if(this._selectionModel.isSelected(i))return!1;try{return(i.value!=null||this.canSelectNullableOptions)&&this._compareWith(i.value,e)}catch{return!1}});return t&&this._selectionModel.select(t),t}_assignValue(e){return e!==this._value||this._multiple&&Array.isArray(e)?(this.options&&this._setSelectionByValue(e),this._value=e,!0):!1}_skipPredicate=e=>this.panelOpen?!1:e.disabled;_getOverlayWidth(e){return this.panelWidth===`auto`?(e instanceof Cm?e.elementRef:e||this._elementRef).nativeElement.getBoundingClientRect().width:this.panelWidth===null?``:this.panelWidth}_syncParentProperties(){if(this.options)for(let e of this.options)e._changeDetectorRef.markForCheck()}_initKeyManager(){this._keyManager=new um(this.options).withTypeAhead(this.typeaheadDebounceInterval).withVerticalOrientation().withHorizontalOrientation(this._isRtl()?`rtl`:`ltr`).withHomeAndEnd().withPageUpDown().withAllowedModifierKeys([`shiftKey`]).skipPredicate(this._skipPredicate),this._keyManager.tabOut.subscribe(()=>{this.panelOpen&&(!this.multiple&&this._keyManager.activeItem&&this._keyManager.activeItem._selectViaInteraction(),this.focus(),this.close())}),this._keyManager.change.subscribe(()=>{this._panelOpen&&this.panel?this._scrollOptionIntoView(this._keyManager.activeItemIndex||0):!this._panelOpen&&!this.multiple&&this._keyManager.activeItem&&this._keyManager.activeItem._selectViaInteraction()})}_resetOptions(){let e=$C(this.options.changes,this._destroy);this.optionSelectionChanges.pipe(Bt(e)).subscribe(t=>{this._onSelect(t.source,t.isUserInput),t.isUserInput&&!this.multiple&&this._panelOpen&&(this.close(),this.focus())}),$C(...this.options.map(t=>t._stateChanges)).pipe(Bt(e)).subscribe(()=>{this._changeDetectorRef.detectChanges(),this.stateChanges.next()})}_onSelect(e,t){let i=this._selectionModel.isSelected(e);!this.canSelectNullableOptions&&e.value==null&&!this._multiple?(e.deselect(),this._selectionModel.clear(),this.value!=null&&this._propagateChanges(e.value)):(i!==e.selected&&(e.selected?this._selectionModel.select(e):this._selectionModel.deselect(e)),t&&this._keyManager.setActiveItem(e),this.multiple&&(this._sortValues(),t&&this.focus())),i!==this._selectionModel.isSelected(e)&&this._propagateChanges(),this.stateChanges.next()}_sortValues(){if(this.multiple){let e=this.options.toArray();this._selectionModel.sort((t,i)=>this.sortComparator?this.sortComparator(t,i,e):e.indexOf(t)-e.indexOf(i)),this.stateChanges.next()}}_propagateChanges(e){let t;this.multiple?t=this.selected.map(i=>i.value):t=this.selected?this.selected.value:e,this._value=t,this.valueChange.emit(t),this._onChange(t),this.selectionChange.emit(this._getChangeEvent(t)),this._changeDetectorRef.markForCheck()}_highlightCorrectOption(){if(this._keyManager)if(this.empty){let e=-1;for(let t=0;t<this.options.length;t++)if(!this.options.get(t).disabled){e=t;break}this._keyManager.setActiveItem(e)}else this._keyManager.setActiveItem(this._selectionModel.selected[0])}_canOpen(){return!this._panelOpen&&!this.disabled&&this.options?.length>0&&!!this._overlayDir}focus(e){this._elementRef.nativeElement.focus(e)}_getPanelAriaLabelledby(){if(this.ariaLabel)return null;let e=this._parentFormField?.getLabelId()||null,t=e?e+` `:``;return this.ariaLabelledby?t+this.ariaLabelledby:e}_getAriaActiveDescendant(){return this.panelOpen&&this._keyManager&&this._keyManager.activeItem?this._keyManager.activeItem.id:null}_getTriggerAriaLabelledby(){if(this.ariaLabel)return null;let e=this._parentFormField?.getLabelId()||``;return this.ariaLabelledby&&(e+=` `+this.ariaLabelledby),e||(e=this._valueId),e}get describedByIds(){return this._elementRef.nativeElement.getAttribute(`aria-describedby`)?.split(` `)||[]}setDescribedByIds(e){let t=this._elementRef.nativeElement;e.length?t.setAttribute(`aria-describedby`,e.join(` `)):t.removeAttribute(`aria-describedby`)}onContainerClick(e){let t=$e(e);t&&(t.tagName===`MAT-OPTION`||t.classList.contains(`cdk-overlay-backdrop`)||t.closest(`.mat-mdc-select-panel`))||(this.focus(),this.open())}get shouldLabelFloat(){return this.panelOpen||!this.empty||this.focused&&!!this.placeholder}static ɵfac=function(t){return new(t||n)};static ɵcmp=(function(){let e=[`trigger`],t=[`panel`],i=[[[`mat-select-trigger`]],`*`],o=[`mat-select-trigger`,`*`];function c(f,v){if(f&1&&(Qc(0,`span`,4),T0(1),jp()),f&2){let a=n0();Br(),j_(a.placeholder)}}function b(f,v){f&1&&ct(0)}function g(f,v){if(f&1&&(Qc(0,`span`,11),T0(1),jp()),f&2){let a=n0(2);Br(),j_(a.triggerValue)}}function k(f,v){if(f&1&&(Qc(0,`span`,5),Ho(1,b,1,0)(2,g,2,1,`span`,11),jp()),f&2){let a=n0();Br(),$o(a.customTrigger?1:2)}}function h(f,v){if(f&1){let a=t0();Qc(0,`div`,12,1),ml(`keydown`,function(T){Gg(a);let ui=n0();return qg(ui._handleKeydown(T))}),ct(2,1),jp()}if(f&2){let a=n0();Ds(a.panelClass),yt(`mat-select-panel-animations-enabled`,!a._animationsDisabled)(`mat-primary`,a._parentFormField?.color===`primary`)(`mat-accent`,a._parentFormField?.color===`accent`)(`mat-warn`,a._parentFormField?.color===`warn`)(`mat-undefined`,!a._parentFormField?.color),xn(`id`,a.id+`-panel`)(`aria-multiselectable`,a.multiple)(`aria-label`,a.ariaLabel||null)(`aria-labelledby`,a._getPanelAriaLabelledby())}}return Se({type:n,selectors:[[`mat-select`]],contentQueries:function(v,a,y){if(v&1&&Bp(y,vi,5)(y,K,5)(y,ze,5),v&2){let T;Up(T=Hp())&&(a.customTrigger=T.first),Up(T=Hp())&&(a.options=T),Up(T=Hp())&&(a.optionGroups=T)}},viewQuery:function(v,a){if(v&1&&Vp(e,5)(t,5)(xk,5),v&2){let y;Up(y=Hp())&&(a.trigger=y.first),Up(y=Hp())&&(a.panel=y.first),Up(y=Hp())&&(a._overlayDir=y.first)}},hostAttrs:[`role`,`combobox`,`aria-haspopup`,`listbox`,1,`mat-mdc-select`],hostVars:21,hostBindings:function(v,a){v&1&&ml(`keydown`,function(T){return a._handleKeydown(T)})(`focus`,function(){return a._onFocus()})(`blur`,function(){return a._onBlur()}),v&2&&(xn(`id`,a.id)(`tabindex`,a.disabled?-1:a.tabIndex)(`aria-controls`,a.panelOpen?a.id+`-panel`:null)(`aria-expanded`,a.panelOpen)(`aria-label`,a.ariaLabel||null)(`aria-required`,a.required.toString())(`aria-disabled`,a.disabled.toString())(`aria-invalid`,a.errorState)(`aria-activedescendant`,a._getAriaActiveDescendant()),yt(`mat-mdc-select-disabled`,a.disabled)(`mat-mdc-select-invalid`,a.errorState)(`mat-mdc-select-required`,a.required)(`mat-mdc-select-empty`,a.empty)(`mat-mdc-select-multiple`,a.multiple)(`mat-select-open`,a.panelOpen))},inputs:{userAriaDescribedBy:[0,`aria-describedby`,`userAriaDescribedBy`],panelClass:`panelClass`,disabled:[2,`disabled`,`disabled`,ae],disableRipple:[2,`disableRipple`,`disableRipple`,ae],tabIndex:[2,`tabIndex`,`tabIndex`,f=>f==null?0:ih(f)],hideSingleSelectionIndicator:[2,`hideSingleSelectionIndicator`,`hideSingleSelectionIndicator`,ae],placeholder:`placeholder`,required:[2,`required`,`required`,ae],multiple:[2,`multiple`,`multiple`,ae],disableOptionCentering:[2,`disableOptionCentering`,`disableOptionCentering`,ae],compareWith:`compareWith`,value:`value`,ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`],errorStateMatcher:`errorStateMatcher`,typeaheadDebounceInterval:[2,`typeaheadDebounceInterval`,`typeaheadDebounceInterval`,ih],sortComparator:`sortComparator`,id:`id`,panelWidth:`panelWidth`,canSelectNullableOptions:[2,`canSelectNullableOptions`,`canSelectNullableOptions`,ae]},outputs:{openedChange:`openedChange`,_openedStream:`opened`,_closedStream:`closed`,selectionChange:`selectionChange`,valueChange:`valueChange`},exportAs:[`matSelect`],features:[gl([{provide:wt$1,useExisting:n},{provide:Le,useExisting:n}]),Nt],ngContentSelectors:o,decls:11,vars:10,consts:[[`fallbackOverlayOrigin`,`cdkOverlayOrigin`,`trigger`,``],[`panel`,``],[`cdk-overlay-origin`,``,1,`mat-mdc-select-trigger`,3,`click`],[1,`mat-mdc-select-value`],[1,`mat-mdc-select-placeholder`,`mat-mdc-select-min-line`],[1,`mat-mdc-select-value-text`],[1,`mat-mdc-select-arrow-wrapper`],[1,`mat-mdc-select-arrow`],[`viewBox`,`0 0 24 24`,`width`,`24px`,`height`,`24px`,`focusable`,`false`,`aria-hidden`,`true`],[`d`,`M7 10l5 5 5-5z`],[`cdk-connected-overlay`,``,`cdkConnectedOverlayHasBackdrop`,``,`cdkConnectedOverlayBackdropClass`,`cdk-overlay-transparent-backdrop`,3,`detach`,`backdropClick`,`overlayKeydown`,`cdkConnectedOverlayDisableClose`,`cdkConnectedOverlayPanelClass`,`cdkConnectedOverlayScrollStrategy`,`cdkConnectedOverlayOrigin`,`cdkConnectedOverlayPositions`,`cdkConnectedOverlayWidth`,`cdkConnectedOverlayFlexibleDimensions`,`cdkConnectedOverlayUsePopover`],[1,`mat-mdc-select-min-line`],[`role`,`listbox`,`tabindex`,`-1`,1,`mat-mdc-select-panel`,`mdc-menu-surface`,`mdc-menu-surface--open`,3,`keydown`]],template:function(v,a){if(v&1&&(Mn(i),Qc(0,`div`,2,0),ml(`click`,function(){return a.open()}),Qc(3,`div`,3),Ho(4,c,2,1,`span`,4)(5,k,3,1,`span`,5),jp(),Qc(6,`div`,6)(7,`div`,7),iv(),Qc(8,`svg`,8),hl(9,`path`,9),jp()()()(),__(10,h,3,16,`ng-template`,10),ml(`detach`,function(){return a.close()})(`backdropClick`,function(){return a.close()})(`overlayKeydown`,function(T){return a._handleOverlayKeydown(T)})),v&2){let y=s0(1);Br(3),xn(`id`,a._valueId),Br(),$o(a.empty?4:5),Br(6),C_(`cdkConnectedOverlayDisableClose`,!0)(`cdkConnectedOverlayPanelClass`,a._overlayPanelClass)(`cdkConnectedOverlayScrollStrategy`,a._scrollStrategy)(`cdkConnectedOverlayOrigin`,a._preferredOverlayOrigin||y)(`cdkConnectedOverlayPositions`,a._positions)(`cdkConnectedOverlayWidth`,a._overlayWidth)(`cdkConnectedOverlayFlexibleDimensions`,!0)(`cdkConnectedOverlayUsePopover`,a._popoverLocation)}},dependencies:[Cm,xk],styles:[`@keyframes _mat-select-enter {
  from {
    opacity: 0;
    transform: scaleY(0.8);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
@keyframes _mat-select-exit {
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
}
.mat-mdc-select {
  display: inline-block;
  width: 100%;
  outline: none;
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  color: var(--%NS%mat-select-enabled-trigger-text-color, var(--%NS%mat-sys-on-surface));
  font-family: var(--%NS%mat-select-trigger-text-font, var(--%NS%mat-sys-body-large-font));
  line-height: var(--%NS%mat-select-trigger-text-line-height, var(--%NS%mat-sys-body-large-line-height));
  font-size: var(--%NS%mat-select-trigger-text-size, var(--%NS%mat-sys-body-large-size));
  font-weight: var(--%NS%mat-select-trigger-text-weight, var(--%NS%mat-sys-body-large-weight));
  letter-spacing: var(--%NS%mat-select-trigger-text-tracking, var(--%NS%mat-sys-body-large-tracking));
}

div.mat-mdc-select-panel {
  box-shadow: var(--%NS%mat-select-container-elevation-shadow, 0px 3px 1px -2px rgba(0, 0, 0, 0.2), 0px 2px 2px 0px rgba(0, 0, 0, 0.14), 0px 1px 5px 0px rgba(0, 0, 0, 0.12));
}

.mat-mdc-select-disabled {
  color: var(--%NS%mat-select-disabled-trigger-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-mdc-select-disabled .mat-mdc-select-placeholder {
  color: var(--%NS%mat-select-disabled-trigger-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}

.mat-mdc-select-trigger {
  display: inline-flex;
  align-items: center;
  cursor: pointer;
  position: relative;
  box-sizing: border-box;
  width: 100%;
}
.mat-mdc-select-disabled .mat-mdc-select-trigger {
  -webkit-user-select: none;
  user-select: none;
  cursor: default;
}

.mat-mdc-select-value {
  width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.mat-mdc-select-value-text {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.mat-mdc-select-arrow-wrapper {
  height: 24px;
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
}
.mat-form-field-appearance-fill .mdc-text-field--no-label .mat-mdc-select-arrow-wrapper {
  transform: none;
}

.mat-mdc-form-field .mat-mdc-select.mat-mdc-select-invalid .mat-mdc-select-arrow,
.mat-form-field-invalid:not(.mat-form-field-disabled) .mat-mdc-form-field-infix::after {
  color: var(--%NS%mat-select-invalid-arrow-color, var(--%NS%mat-sys-error));
}

.mat-mdc-select-arrow {
  width: 10px;
  height: 5px;
  position: relative;
  color: var(--%NS%mat-select-enabled-arrow-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-form-field.mat-focused .mat-mdc-select-arrow {
  color: var(--%NS%mat-select-focused-arrow-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-form-field .mat-mdc-select.mat-mdc-select-disabled .mat-mdc-select-arrow {
  color: var(--%NS%mat-select-disabled-arrow-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-select-open .mat-mdc-select-arrow {
  transform: rotate(180deg);
}
.mat-form-field-animations-enabled .mat-mdc-select-arrow {
  transition: transform 80ms linear;
}
.mat-mdc-select-arrow svg {
  fill: currentColor;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}
@media (forced-colors: active) {
  .mat-mdc-select-arrow svg {
    fill: CanvasText;
  }
  .mat-mdc-select-disabled .mat-mdc-select-arrow svg {
    fill: GrayText;
  }
}

div.mat-mdc-select-panel {
  width: 100%;
  max-height: 275px;
  outline: 0;
  overflow: auto;
  padding: 8px 0;
  box-sizing: border-box;
  transform-origin: top center;
  border-radius: 0 0 4px 4px;
  position: relative;
  background-color: var(--%NS%mat-select-panel-background-color, var(--%NS%mat-sys-surface-container));
}
.mat-mdc-select-panel-above div.mat-mdc-select-panel {
  border-radius: 4px 4px 0 0;
  transform-origin: bottom center;
}
@media (forced-colors: active) {
  div.mat-mdc-select-panel {
    outline: solid 1px;
  }
}

.mat-select-panel-animations-enabled {
  animation: _mat-select-enter 120ms cubic-bezier(0, 0, 0.2, 1) forwards;
}
.mat-select-panel-animations-enabled.mat-select-panel-exit {
  animation: _mat-select-exit 100ms linear forwards;
}

.mat-mdc-select-placeholder {
  transition: color 400ms 133.3333333333ms cubic-bezier(0.25, 0.8, 0.25, 1);
  color: var(--%NS%mat-select-placeholder-text-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-form-field:not(.mat-form-field-animations-enabled) .mat-mdc-select-placeholder, ._mat-animation-noopable .mat-mdc-select-placeholder {
  transition: none;
}
.mat-form-field-hide-placeholder .mat-mdc-select-placeholder {
  color: transparent;
  -webkit-text-fill-color: transparent;
  transition: none;
  display: block;
}

.mat-mdc-form-field-type-mat-select:not(.mat-form-field-disabled) .mat-mdc-text-field-wrapper {
  cursor: pointer;
}
.mat-mdc-form-field-type-mat-select.mat-form-field-appearance-fill .mat-mdc-floating-label {
  max-width: calc(100% - 18px);
}
.mat-mdc-form-field-type-mat-select.mat-form-field-appearance-fill .mdc-floating-label--float-above {
  max-width: calc(100% / 0.75 - 24px);
}
.mat-mdc-form-field-type-mat-select.mat-form-field-appearance-outline .mdc-notched-outline__notch {
  max-width: calc(100% - 60px);
}
.mat-mdc-form-field-type-mat-select.mat-form-field-appearance-outline .mdc-text-field--label-floating .mdc-notched-outline__notch {
  max-width: calc(100% - 24px);
}

.mat-mdc-select-min-line:empty::before {
  content: " ";
  white-space: pre;
  width: 1px;
  display: inline-block;
  visibility: hidden;
}

.mat-form-field-appearance-fill .mat-mdc-select-arrow-wrapper {
  transform: var(--%NS%mat-select-arrow-transform, translateY(-8px));
}
`],encapsulation:2})})()}return n})();var je=(()=>{class n{static ɵfac=function(t){return new(t||n)};static ɵmod=we({type:n});static ɵinj=ge({imports:[K,Qr]})}return n})();var li=(()=>{class n{static ɵfac=function(t){return new(t||n)};static ɵmod=we({type:n});static ɵinj=ge({imports:[Mk,je,Qr,$D,Dt,je]})}return n})();var Ci=20;var wi=new y(`mat-tooltip-scroll-strategy`,{providedIn:`root`,factory:()=>{let n=p($);return()=>Sm(n,{scrollThrottle:Ci})}});var Si=new y(`mat-tooltip-default-options`,{providedIn:`root`,factory:()=>({showDelay:0,hideDelay:0,touchendHideDelay:1500})});var ci=`tooltip-panel`;var Mi={passive:!0};var Oi=8;var ki=8;var Ti=24;var Ii=200;var qe=(()=>{class n{_elementRef=p(Z);_ngZone=p(O);_platform=p(ve$1);_ariaDescriber=p(pq);_focusMonitor=p(pu);_dir=p(gi);_injector=p($);_viewContainerRef=p(at);_mediaMatcher=p(mu);_document=p(M);_renderer=p(it);_animationsDisabled=mi$1();_defaultOptions=p(Si,{optional:!0});_overlayRef=null;_tooltipInstance=null;_overlayPanelClass;_portal;_position=`below`;_positionAtOrigin=!1;_disabled=!1;_tooltipClass;_viewInitialized=!1;_pointerExitEventsInitialized=!1;_tooltipComponent=di;_viewportMargin=8;_currentPosition;_cssClassPrefix=`mat-mdc`;_ariaDescriptionPending=!1;_dirSubscribed=!1;get position(){return this._position}set position(e){e!==this._position&&(this._position=e,this._overlayRef&&(this._updatePosition(this._overlayRef),this._tooltipInstance?.show(0),this._overlayRef.updatePosition()))}get positionAtOrigin(){return this._positionAtOrigin}set positionAtOrigin(e){this._positionAtOrigin=Pq(e),this._detach(),this._overlayRef=null}get disabled(){return this._disabled}set disabled(e){let t=Pq(e);this._disabled!==t&&(this._disabled=t,t?this.hide(0):this._setupPointerEnterEventsIfNeeded(),this._syncAriaDescription(this.message))}get showDelay(){return this._showDelay}set showDelay(e){this._showDelay=lm(e)}_showDelay;get hideDelay(){return this._hideDelay}set hideDelay(e){this._hideDelay=lm(e),this._tooltipInstance&&(this._tooltipInstance._mouseLeaveHideDelay=this._hideDelay)}_hideDelay;touchGestures=`auto`;get message(){return this._message}set message(e){let t=this._message;this._message=e!=null?String(e).trim():``,!this._message&&this._isTooltipVisible()?this.hide(0):(this._setupPointerEnterEventsIfNeeded(),this._updateTooltipMessage()),this._syncAriaDescription(t)}_message=``;get tooltipClass(){return this._tooltipClass}set tooltipClass(e){this._tooltipClass=e,this._tooltipInstance&&this._setTooltipClass(this._tooltipClass)}_eventCleanups=[];_touchstartTimeout=null;_destroyed=new N;_isDestroyed=!1;constructor(){let e=this._defaultOptions;e&&(this._showDelay=e.showDelay,this._hideDelay=e.hideDelay,e.position&&(this.position=e.position),e.positionAtOrigin&&(this.positionAtOrigin=e.positionAtOrigin),e.touchGestures&&(this.touchGestures=e.touchGestures),e.tooltipClass&&(this.tooltipClass=e.tooltipClass)),this._viewportMargin=Oi}ngAfterViewInit(){this._viewInitialized=!0,this._setupPointerEnterEventsIfNeeded(),this._focusMonitor.monitor(this._elementRef).pipe(Bt(this._destroyed)).subscribe(e=>{e?e===`keyboard`&&this._ngZone.run(()=>this.show()):this._ngZone.run(()=>this.hide(0))})}ngOnDestroy(){let e=this._elementRef.nativeElement;this._touchstartTimeout&&clearTimeout(this._touchstartTimeout),this._overlayRef&&(this._overlayRef.dispose(),this._tooltipInstance=null),this._eventCleanups.forEach(t=>t()),this._eventCleanups.length=0,this._destroyed.next(),this._destroyed.complete(),this._isDestroyed=!0,this._ariaDescriber.removeDescription(e,this.message,`tooltip`),this._focusMonitor.stopMonitoring(e)}show(e=this.showDelay,t){if(this.disabled||!this.message||this._isTooltipVisible()){this._tooltipInstance?._cancelPendingAnimations();return}let i=this._createOverlay(t);this._detach(),this._portal=this._portal||new Iu(this._tooltipComponent,this._viewContainerRef);let o=this._tooltipInstance=i.attach(this._portal).instance;o._triggerElement=this._elementRef.nativeElement,o._mouseLeaveHideDelay=this._hideDelay,o.afterHidden().pipe(Bt(this._destroyed)).subscribe(()=>this._detach()),this._setTooltipClass(this._tooltipClass),this._updateTooltipMessage(),o.show(e)}hide(e=this.hideDelay){let t=this._tooltipInstance;t&&(t.isVisible()?t.hide(e):(t._cancelPendingAnimations(),this._detach()))}toggle(e){this._isTooltipVisible()?this.hide():this.show(void 0,e)}_isTooltipVisible(){return!!this._tooltipInstance&&this._tooltipInstance.isVisible()}_createOverlay(e){if(this._overlayRef){let c=this._overlayRef.getConfig().positionStrategy;if((!this.positionAtOrigin||!e)&&c._origin instanceof Z)return this._overlayRef;this._detach()}let t=this._injector.get(vi$1).getAncestorScrollContainers(this._elementRef),i=`${this._cssClassPrefix}-${ci}`,o=Tm(this._injector,this.positionAtOrigin?e||this._elementRef:this._elementRef).withTransformOriginOn(`.${this._cssClassPrefix}-tooltip`).withFlexibleDimensions(!1).withViewportMargin(this._viewportMargin).withScrollableContainers(t).withPopoverLocation(`global`);return o.positionChanges.pipe(Bt(this._destroyed)).subscribe(c=>{this._updateCurrentPositionClass(c.connectionPair),this._tooltipInstance&&c.scrollableViewProperties.isOverlayClipped&&this._tooltipInstance.isVisible()&&this._ngZone.run(()=>this.hide(0))}),this._overlayRef=Mm(this._injector,{direction:this._dir,positionStrategy:o,panelClass:this._overlayPanelClass?[...this._overlayPanelClass,i]:i,scrollStrategy:this._injector.get(wi)(),disableAnimations:this._animationsDisabled,eventPredicate:this._overlayEventPredicate}),this._updatePosition(this._overlayRef),this._overlayRef.detachments().pipe(Bt(this._destroyed)).subscribe(()=>this._detach()),this._overlayRef.outsidePointerEvents().pipe(Bt(this._destroyed)).subscribe(()=>this._tooltipInstance?._handleBodyInteraction()),this._overlayRef.keydownEvents().pipe(Bt(this._destroyed)).subscribe(c=>{c.preventDefault(),c.stopPropagation(),this._ngZone.run(()=>this.hide(0))}),this._defaultOptions?.disableTooltipInteractivity&&this._overlayRef.addPanelClass(`${this._cssClassPrefix}-tooltip-panel-non-interactive`),this._dirSubscribed||(this._dirSubscribed=!0,this._dir.change.pipe(Bt(this._destroyed)).subscribe(()=>{this._overlayRef&&this._updatePosition(this._overlayRef)})),this._overlayRef}_detach(){this._overlayRef&&this._overlayRef.hasAttached()&&this._overlayRef.detach(),this._tooltipInstance=null}_updatePosition(e){let t=e.getConfig().positionStrategy,i=this._getOrigin(),o=this._getOverlayPosition();t.withPositions([this._addOffset(g(g({},i.main),o.main)),this._addOffset(g(g({},i.fallback),o.fallback))])}_addOffset(e){let t=ki,i=!this._dir||this._dir.value==`ltr`;return e.originY===`top`?e.offsetY=-t:e.originY===`bottom`?e.offsetY=t:e.originX===`start`?e.offsetX=i?-t:t:e.originX===`end`&&(e.offsetX=i?t:-t),e}_getOrigin(){let e=!this._dir||this._dir.value==`ltr`,t=this.position,i;t==`above`||t==`below`?i={originX:`center`,originY:t==`above`?`top`:`bottom`}:t==`before`||t==`left`&&e||t==`right`&&!e?i={originX:`start`,originY:`center`}:(t==`after`||t==`right`&&e||t==`left`&&!e)&&(i={originX:`end`,originY:`center`});let{x:o,y:c}=this._invertPosition(i.originX,i.originY);return{main:i,fallback:{originX:o,originY:c}}}_getOverlayPosition(){let e=!this._dir||this._dir.value==`ltr`,t=this.position,i;t==`above`?i={overlayX:`center`,overlayY:`bottom`}:t==`below`?i={overlayX:`center`,overlayY:`top`}:t==`before`||t==`left`&&e||t==`right`&&!e?i={overlayX:`end`,overlayY:`center`}:(t==`after`||t==`right`&&e||t==`left`&&!e)&&(i={overlayX:`start`,overlayY:`center`});let{x:o,y:c}=this._invertPosition(i.overlayX,i.overlayY);return{main:i,fallback:{overlayX:o,overlayY:c}}}_updateTooltipMessage(){this._tooltipInstance&&(this._tooltipInstance.message=this.message,this._tooltipInstance._markForCheck(),Rt(()=>{this._tooltipInstance&&this._overlayRef.updatePosition()},{injector:this._injector}))}_setTooltipClass(e){this._tooltipInstance&&(this._tooltipInstance.tooltipClass=e instanceof Set?Array.from(e):e,this._tooltipInstance._markForCheck())}_invertPosition(e,t){return this.position===`above`||this.position===`below`?t===`top`?t=`bottom`:t===`bottom`&&(t=`top`):e===`end`?e=`start`:e===`start`&&(e=`end`),{x:e,y:t}}_updateCurrentPositionClass(e){let{overlayY:t,originX:i,originY:o}=e,c;if(t===`center`?this._dir&&this._dir.value===`rtl`?c=i===`end`?`left`:`right`:c=i===`start`?`left`:`right`:c=t===`bottom`&&o===`top`?`above`:`below`,c!==this._currentPosition){let b=this._overlayRef;if(b){let g=`${this._cssClassPrefix}-${ci}-`;b.removePanelClass(g+this._currentPosition),b.addPanelClass(g+c)}this._currentPosition=c}}_setupPointerEnterEventsIfNeeded(){this._disabled||!this.message||!this._viewInitialized||this._eventCleanups.length||(this._isTouchPlatform()?this.touchGestures!==`off`&&(this._disableNativeGesturesIfNecessary(),this._addListener(`touchstart`,e=>{let t=e.targetTouches?.[0],i=t?{x:t.clientX,y:t.clientY}:void 0;this._setupPointerExitEventsIfNeeded(),this._touchstartTimeout&&clearTimeout(this._touchstartTimeout);let o=500;this._touchstartTimeout=setTimeout(()=>{this._touchstartTimeout=null,this.show(void 0,i)},this._defaultOptions?.touchLongPressShowDelay??o)})):this._addListener(`mouseenter`,e=>{this._setupPointerExitEventsIfNeeded();let t;e.x!==void 0&&e.y!==void 0&&(t=e),this.show(void 0,t)}))}_setupPointerExitEventsIfNeeded(){if(!this._pointerExitEventsInitialized){if(this._pointerExitEventsInitialized=!0,!this._isTouchPlatform())this._addListener(`mouseleave`,e=>{let t=e.relatedTarget;(!t||!this._overlayRef?.overlayElement.contains(t))&&this.hide()}),this._addListener(`wheel`,e=>{if(this._isTooltipVisible()){let t=this._document.elementFromPoint(e.clientX,e.clientY),i=this._elementRef.nativeElement;t!==i&&!i.contains(t)&&this.hide()}});else if(this.touchGestures!==`off`){this._disableNativeGesturesIfNecessary();let e=()=>{this._touchstartTimeout&&clearTimeout(this._touchstartTimeout),this.hide(this._defaultOptions?.touchendHideDelay)};this._addListener(`touchend`,e),this._addListener(`touchcancel`,e)}}}_addListener(e,t){this._eventCleanups.push(this._renderer.listen(this._elementRef.nativeElement,e,t,Mi))}_isTouchPlatform(){let e=this._defaultOptions?.detectHoverCapability;return typeof e==`function`?!e():this._platform.IOS||this._platform.ANDROID?!0:this._platform.isBrowser?!!e&&this._mediaMatcher.matchMedia(`(any-hover: none)`).matches:!1}_disableNativeGesturesIfNecessary(){let e=this.touchGestures;if(e!==`off`){let t=this._elementRef.nativeElement,i=t.style;(e===`on`||t.nodeName!==`INPUT`&&t.nodeName!==`TEXTAREA`)&&(i.userSelect=i.msUserSelect=i.webkitUserSelect=i.MozUserSelect=`none`),(e===`on`||!t.draggable)&&(i.webkitUserDrag=`none`),i.touchAction=`none`,i.webkitTapHighlightColor=`transparent`}}_syncAriaDescription(e){this._ariaDescriptionPending||(this._ariaDescriptionPending=!0,this._ariaDescriber.removeDescription(this._elementRef.nativeElement,e,`tooltip`),this._isDestroyed||Rt({write:()=>{this._ariaDescriptionPending=!1,this.message&&!this.disabled&&this._ariaDescriber.describe(this._elementRef.nativeElement,this.message,`tooltip`)}},{injector:this._injector}))}_overlayEventPredicate=e=>e.type===`keydown`?this._isTooltipVisible()&&e.keyCode===27&&!yu(e):!0;static ɵfac=function(t){return new(t||n)};static ɵdir=ie({type:n,selectors:[[``,`matTooltip`,``]],hostAttrs:[1,`mat-mdc-tooltip-trigger`],hostVars:2,hostBindings:function(t,i){t&2&&yt(`mat-mdc-tooltip-disabled`,i.disabled)},inputs:{position:[0,`matTooltipPosition`,`position`],positionAtOrigin:[0,`matTooltipPositionAtOrigin`,`positionAtOrigin`],disabled:[0,`matTooltipDisabled`,`disabled`],showDelay:[0,`matTooltipShowDelay`,`showDelay`],hideDelay:[0,`matTooltipHideDelay`,`hideDelay`],touchGestures:[0,`matTooltipTouchGestures`,`touchGestures`],message:[0,`matTooltip`,`message`],tooltipClass:[0,`matTooltipClass`,`tooltipClass`]},exportAs:[`matTooltip`]})}return n})();var di=(()=>{class n{_changeDetectorRef=p(Go);_elementRef=p(Z);_isMultiline=!1;message;tooltipClass;_showTimeoutId;_hideTimeoutId;_triggerElement;_mouseLeaveHideDelay;_animationsDisabled=mi$1();_tooltip;_closeOnInteraction=!1;_isVisible=!1;_onHide=new N;_showAnimation=`mat-mdc-tooltip-show`;_hideAnimation=`mat-mdc-tooltip-hide`;show(e){this._hideTimeoutId!=null&&clearTimeout(this._hideTimeoutId),this._showTimeoutId=setTimeout(()=>{this._toggleVisibility(!0),this._showTimeoutId=void 0},e)}hide(e){this._showTimeoutId!=null&&clearTimeout(this._showTimeoutId),this._hideTimeoutId=setTimeout(()=>{this._toggleVisibility(!1),this._hideTimeoutId=void 0},e)}afterHidden(){return this._onHide}isVisible(){return this._isVisible}ngOnDestroy(){this._cancelPendingAnimations(),this._onHide.complete(),this._triggerElement=null}_handleBodyInteraction(){this._closeOnInteraction&&this.hide(0)}_markForCheck(){this._changeDetectorRef.markForCheck()}_handleMouseLeave({relatedTarget:e}){(!e||!this._triggerElement.contains(e))&&(this.isVisible()?this.hide(this._mouseLeaveHideDelay):this._finalizeAnimation(!1))}_onShow(){this._isMultiline=this._isTooltipMultiline(),this._markForCheck()}_isTooltipMultiline(){let e=this._elementRef.nativeElement.getBoundingClientRect();return e.height>Ti&&e.width>=Ii}_handleAnimationEnd({animationName:e}){(e===this._showAnimation||e===this._hideAnimation)&&this._finalizeAnimation(e===this._showAnimation)}_cancelPendingAnimations(){this._showTimeoutId!=null&&clearTimeout(this._showTimeoutId),this._hideTimeoutId!=null&&clearTimeout(this._hideTimeoutId),this._showTimeoutId=this._hideTimeoutId=void 0}_finalizeAnimation(e){e?this._closeOnInteraction=!0:this.isVisible()||this._onHide.next()}_toggleVisibility(e){let t=this._tooltip.nativeElement,i=this._showAnimation,o=this._hideAnimation;if(t.classList.remove(e?o:i),t.classList.add(e?i:o),this._isVisible!==e&&(this._isVisible=e,this._changeDetectorRef.markForCheck()),e&&!this._animationsDisabled&&typeof getComputedStyle==`function`){let c=getComputedStyle(t);(c.getPropertyValue(`animation-duration`)===`0s`||c.getPropertyValue(`animation-name`)===`none`)&&(this._animationsDisabled=!0)}e&&this._onShow(),this._animationsDisabled&&(t.classList.add(`_mat-animation-noopable`),this._finalizeAnimation(e))}static ɵfac=function(t){return new(t||n)};static ɵcmp=(function(){let e=[`tooltip`];return Se({type:n,selectors:[[`mat-tooltip-component`]],viewQuery:function(i,o){if(i&1&&Vp(e,7),i&2){let c;Up(c=Hp())&&(o._tooltip=c.first)}},hostAttrs:[`aria-hidden`,`true`],hostBindings:function(i,o){i&1&&ml(`mouseleave`,function(b){return o._handleMouseLeave(b)})},decls:4,vars:5,consts:[[`tooltip`,``],[1,`mdc-tooltip`,`mat-mdc-tooltip`,3,`animationend`],[1,`mat-mdc-tooltip-surface`,`mdc-tooltip__surface`]],template:function(i,o){i&1&&(Qt(0,`div`,1,0),T_(`animationend`,function(b){return o._handleAnimationEnd(b)}),Qt(2,`div`,2),T0(3),Jt()()),i&2&&(Ds(o.tooltipClass),yt(`mdc-tooltip--multiline`,o._isMultiline),Br(3),j_(o.message))},styles:[`.mat-mdc-tooltip {
  position: relative;
  transform: scale(0);
  display: inline-flex;
}
.mat-mdc-tooltip::before {
  content: "";
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: -1;
  position: absolute;
}
.mat-mdc-tooltip-panel-below .mat-mdc-tooltip::before {
  top: -8px;
}
.mat-mdc-tooltip-panel-above .mat-mdc-tooltip::before {
  bottom: -8px;
}
.mat-mdc-tooltip-panel-right .mat-mdc-tooltip::before {
  left: -8px;
}
.mat-mdc-tooltip-panel-left .mat-mdc-tooltip::before {
  right: -8px;
}
.mat-mdc-tooltip._mat-animation-noopable {
  animation: none;
  transform: scale(1);
}

.mat-mdc-tooltip-surface {
  word-break: normal;
  overflow-wrap: anywhere;
  padding: 4px 8px;
  min-width: 40px;
  max-width: 200px;
  min-height: 24px;
  max-height: 40vh;
  box-sizing: border-box;
  overflow: hidden;
  text-align: center;
  will-change: transform, opacity;
  background-color: var(--%NS%mat-tooltip-container-color, var(--%NS%mat-sys-inverse-surface));
  color: var(--%NS%mat-tooltip-supporting-text-color, var(--%NS%mat-sys-inverse-on-surface));
  border-radius: var(--%NS%mat-tooltip-container-shape, var(--%NS%mat-sys-corner-extra-small));
  font-family: var(--%NS%mat-tooltip-supporting-text-font, var(--%NS%mat-sys-body-small-font));
  font-size: var(--%NS%mat-tooltip-supporting-text-size, var(--%NS%mat-sys-body-small-size));
  font-weight: var(--%NS%mat-tooltip-supporting-text-weight, var(--%NS%mat-sys-body-small-weight));
  line-height: var(--%NS%mat-tooltip-supporting-text-line-height, var(--%NS%mat-sys-body-small-line-height));
  letter-spacing: var(--%NS%mat-tooltip-supporting-text-tracking, var(--%NS%mat-sys-body-small-tracking));
}
.mat-mdc-tooltip-surface::before {
  position: absolute;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  border: 1px solid transparent;
  border-radius: inherit;
  content: "";
  pointer-events: none;
}
.mdc-tooltip--multiline .mat-mdc-tooltip-surface {
  text-align: left;
}
[dir=rtl] .mdc-tooltip--multiline .mat-mdc-tooltip-surface {
  text-align: right;
}

.mat-mdc-tooltip-panel {
  line-height: normal;
}
.mat-mdc-tooltip-panel.mat-mdc-tooltip-panel-non-interactive {
  pointer-events: none;
}

@keyframes mat-mdc-tooltip-show {
  0% {
    opacity: 0;
    transform: scale(0.8);
  }
  100% {
    opacity: 1;
    transform: scale(1);
  }
}
@keyframes mat-mdc-tooltip-hide {
  0% {
    opacity: 1;
    transform: scale(1);
  }
  100% {
    opacity: 0;
    transform: scale(0.8);
  }
}
.mat-mdc-tooltip-show {
  animation: mat-mdc-tooltip-show 150ms cubic-bezier(0, 0, 0.2, 1) forwards;
}

.mat-mdc-tooltip-hide {
  animation: mat-mdc-tooltip-hide 75ms cubic-bezier(0.4, 0, 1, 1) forwards;
}
`],encapsulation:2})})()}return n})();var mi=(()=>{class n{static ɵfac=function(t){return new(t||n)};static ɵmod=we({type:n});static ɵinj=ge({imports:[Mk,Qr,$D]})}return n})();var Di=[`sentinel`];var Pi=()=>[1,2,3,4,5,6,7,8];var Ke=(n,l)=>l.name;var hi=(n,l)=>l.id;function Ni(n,l){if(n&1){let e=t0();Qc(0,`button`,9),ml(`click`,function(){Gg(e);let i=n0(),o=s0(7);return i.set(`q`,``),qg(o.focus())}),Qc(1,`mat-icon`),T0(2,`close`),jp()()}}function Ai(n,l){if(n&1){let e=t0();Qc(0,`div`,7)(1,`mat-icon`,4),T0(2,`cloud_off`),jp(),Qc(3,`h2`),T0(4,`No se pudo cargar el catálogo`),jp(),Qc(5,`p`),T0(6,`Revisa que `),Qc(7,`code`),T0(8,`public/data/db.json`),jp(),T0(9,` exista y sea un JSON válido.`),jp(),Qc(10,`button`,10),ml(`click`,function(){Gg(e);let i=n0();return qg(i.catalog.reload())}),T0(11,`Reintentar`),jp()()}}function Ri(n,l){n&1&&(Qc(0,`div`,11),hl(1,`div`,12)(2,`div`,13)(3,`div`,14),jp())}function Vi(n,l){n&1&&(Qc(0,`div`,8),ZM(1,Ri,4,0,`div`,11,YM),jp()),n&2&&(Br(),KM(L0(0,Pi)))}function Fi(n,l){if(n&1){let e=t0();Qc(0,`button`,31),ml(`click`,function(){let i=Gg(e).$implicit,o=n0(2);return qg(o.set(`coleccion`,o.filters().collection===i.name?``:i.name))}),Qc(1,`span`,32),T0(2),jp(),Qc(3,`span`,17)(4,`img`,33),ml(`error`,function(i){Gg(e);let o=n0(2);return qg(o.useDefault(i))}),jp()(),Qc(5,`span`),T0(6),jp()()}if(n&2){let e=l.$implicit,t=n0(2);yt(`on`,t.filters().collection===e.name),C_(`matTooltip`,e.name+`: `+e.count+(e.count===1?` producto`:` productos`)),xn(`aria-pressed`,t.filters().collection===e.name),Br(2),j_(e.count),Br(2),C_(`src`,t.cover(`colecciones`,e.name)),Br(2),j_(e.name)}}function Li(n,l){if(n&1){let e=t0();Qc(0,`mat-option`,22)(1,`span`,34)(2,`img`,35),ml(`error`,function(i){Gg(e);let o=n0(2);return qg(o.useDefault(i))}),jp(),T0(3),jp()()}if(n&2){let e=l.$implicit,t=n0(2);C_(`value`,e.name),Br(2),C_(`src`,t.cover(`categorias`,e.name)),Br(),B_(` `,e.name,` (`,e.count,`)`)}}function zi(n,l){if(n&1&&(Qc(0,`mat-option`,22),T0(1),jp()),n&2){let e=l.$implicit;C_(`value`,e.name),Br(),B_(``,e.name,` (`,e.count,`)`)}}function Bi(n,l){if(n&1){let e=t0();Qc(0,`button`,36),ml(`click`,function(){Gg(e);let i=n0(2);return qg(i.clear())}),T0(1,`Quitar filtros`),jp()}}function Hi(n,l){if(n&1&&(Qc(0,`li`),ts(`enter`),hl(1,`app-product-card`,40),jp()),n&2){let e=l.$implicit,t=l.$index;$p(`--%NS%i`,t%8),Br(),C_(`product`,e)(`eager`,t<4)}}function Gi(n,l){n&1&&(Qc(0,`div`,39,1),hl(2,`i`)(3,`i`)(4,`i`),jp())}function ji(n,l){if(n&1&&(Qc(0,`ul`,37),ZM(1,Hi,2,4,`li`,38,hi),jp(),Ho(3,Gi,5,0,`div`,39)),n&2){let e=n0(2);Br(),KM(e.shown()),Br(2),$o(e.shown().length<e.results().length?3:-1)}}function qi(n,l){if(n&1&&(Qc(0,`li`),hl(1,`app-product-card`,44),jp()),n&2){let e=l.$implicit;Br(),C_(`product`,e)}}function Ki(n,l){if(n&1&&(Qc(0,`section`,42)(1,`h2`,43),T0(2,`También te puede interesar`),jp(),Qc(3,`ul`,37),ZM(4,qi,2,1,`li`,null,hi),jp()()),n&2){let e=n0(3);Br(4),KM(e.suggestions())}}function Yi(n,l){if(n&1){let e=t0();Qc(0,`div`,41)(1,`mat-icon`,4),T0(2,`search_off`),jp(),Qc(3,`h2`),T0(4,`No hay productos con esos filtros`),jp(),Qc(5,`p`),T0(6,`Prueba con otra palabra o quita los filtros.`),jp(),Qc(7,`button`,10),ml(`click`,function(){Gg(e);let i=n0(2);return qg(i.clear())}),T0(8,`Ver todo`),jp()(),Ho(9,Ki,6,0,`section`,42)}if(n&2){let e=n0(2);Br(9),$o(e.suggestions().length?9:-1)}}function Wi(n,l){if(n&1){let e=t0();Qc(0,`nav`,15)(1,`button`,16),ml(`click`,function(){Gg(e);let i=n0();return qg(i.set(`coleccion`,``))}),Qc(2,`span`,17)(3,`mat-icon`),T0(4,`apps`),jp()(),Qc(5,`span`),T0(6,`Todo`),jp()(),ZM(7,Fi,7,7,`button`,18,Ke),jp(),Qc(9,`div`,19)(10,`mat-form-field`,20)(11,`mat-label`),T0(12,`Categoría`),jp(),Qc(13,`mat-select`,21),ml(`selectionChange`,function(i){Gg(e);let o=n0();return qg(o.set(`categoria`,i.value))}),ZM(14,Li,4,4,`mat-option`,22,Ke),jp()(),Qc(16,`mat-form-field`,20)(17,`mat-label`),T0(18,`Tienda`),jp(),Qc(19,`mat-select`,21),ml(`selectionChange`,function(i){Gg(e);let o=n0();return qg(o.set(`tienda`,i.value))}),ZM(20,zi,2,3,`mat-option`,22,Ke),jp()(),Qc(22,`mat-form-field`,20)(23,`mat-label`),T0(24,`Ordenar`),jp(),Qc(25,`mat-select`,23),ml(`selectionChange`,function(i){Gg(e);let o=n0();return qg(o.set(`orden`,i.value))}),Qc(26,`mat-option`,24),T0(27,`Más recientes`),jp(),Qc(28,`mat-option`,25),T0(29,`Menor precio`),jp(),Qc(30,`mat-option`,26),T0(31,`Mayor precio`),jp(),Qc(32,`mat-option`,27),T0(33,`Nombre (A–Z)`),jp()()()(),Qc(34,`div`,28)(35,`p`,29),T0(36),jp(),Ho(37,Bi,2,0,`button`,30),jp(),Ho(38,ji,4,1)(39,Yi,10,1)}if(n&2){let e=n0();Br(),yt(`on`,!e.filters().collection),xn(`aria-pressed`,!e.filters().collection),Br(6),KM(e.collections()),Br(6),C_(`value`,e.filters().categories),Br(),KM(e.categories()),Br(5),C_(`value`,e.filters().stores),Br(),KM(e.stores()),Br(5),C_(`value`,e.filters().sort),Br(11),B_(``,e.results().length,` `,e.results().length===1?`producto`:`productos`),Br(),$o(e.filtered()?37:-1),Br(),$o(e.results().length?38:39)}}var pi=class n{catalog=p(Ze);router=p(li$1);q=Ur();coleccion=Ur();categoria=Ur();tienda=Ur();orden=Ur();filters=lt(()=>({q:this.q()??``,collection:this.coleccion()??``,categories:[this.categoria()??[]].flat(),stores:[this.tienda()??[]].flat(),sort:this.orden()??`recientes`}));results=lt(()=>rY(this.catalog.products(),this.filters()));suggestions=lt(()=>this.results().length?[]:oY(this.catalog.products(),this.filters()));collections=lt(()=>iY(this.catalog.products(),`collection`));categories=lt(()=>iY(this.catalog.products(),`category`));stores=lt(()=>iY(this.catalog.products(),`stores`));covers=k5(()=>`data/portadas.json`);cover(l,e){let t=this.covers.hasValue()?this.covers.value()[l]:void 0;return Object.entries(t??{}).find(([o])=>Jr(o)===Jr(e))?.[1]||`img/portada.svg`}useDefault(l){let e=l.target;e.src.endsWith(`img/portada.svg`)||(e.src=`img/portada.svg`)}filtered=lt(()=>{let l=this.filters();return!!(l.q||l.collection||l.categories.length||l.stores.length)});filterKey=lt(()=>JSON.stringify(this.filters()));visible=lt(()=>{let l=this.catalog.paging();return l.key===this.filterKey()?l.count:25});shown=lt(()=>this.results().slice(0,this.visible()));sentinel=V3(`sentinel`);constructor(){p(he).set({title:Ct,description:`Llaveros, cajas sorpresa y artículos de colección de Harry Potter, One Piece, Naruto, Disney, Sanrio y más en Colombia.`,keywords:[`coleccionables`,`llaveros`,`cajas sorpresa`,`Harry Potter`,`One Piece`,`Naruto`,`Disney`,`Sanrio`,`Miniso`,`Colombia`],image:`img/compartir.png`,path:``}),Nr(l=>{let e=this.sentinel()?.nativeElement,t=this.visible(),i=this.filterKey();if(!e)return;let o=new IntersectionObserver(([c])=>{c.isIntersecting&&(o.disconnect(),this.catalog.paging.set({key:i,count:t+25}))},{rootMargin:`400px`});o.observe(e),l(()=>o.disconnect())})}set(l,e){this.router.navigate([],{queryParams:{[l]:e.length?e:null},queryParamsHandling:`merge`,replaceUrl:!0,scroll:`manual`})}clear(){this.router.navigate([],{queryParams:{},replaceUrl:!0,scroll:`manual`})}static ɵfac=function(e){return new(e||n)};static ɵcmp=Se({type:n,selectors:[[`app-catalog`]],viewQuery:function(e,t){e&1&&N_(t.sentinel,Di,5),e&2&&i0()},inputs:{q:[1,`q`],coleccion:[1,`coleccion`],categoria:[1,`categoria`],tienda:[1,`tienda`],orden:[1,`orden`]},decls:12,vars:3,consts:[[`search`,``],[`sentinel`,``],[1,`page`],[`role`,`search`,1,`search`],[`aria-hidden`,`true`],[`type`,`search`,`placeholder`,`Buscar llaveros, stickers, Harry Potter…`,`aria-label`,`Buscar productos`,`autocomplete`,`off`,3,`input`,`value`],[`mat-icon-button`,``,`type`,`button`,`aria-label`,`Borrar búsqueda`],[`role`,`alert`,1,`state`],[`aria-hidden`,`true`,1,`grid`],[`mat-icon-button`,``,`type`,`button`,`aria-label`,`Borrar búsqueda`,3,`click`],[`mat-flat-button`,``,`type`,`button`,3,`click`],[1,`ghost`],[1,`skeleton`,`image`],[1,`skeleton`,`line`],[1,`skeleton`,`line`,`short`],[`aria-label`,`Colecciones`,1,`shelf`],[`type`,`button`,3,`click`],[1,`thumb`],[`type`,`button`,3,`on`,`matTooltip`],[1,`toolbar`],[`appearance`,`outline`,`subscriptSizing`,`dynamic`],[`multiple`,``,`placeholder`,`Todas`,3,`selectionChange`,`value`],[3,`value`],[3,`selectionChange`,`value`],[`value`,`recientes`],[`value`,`precio-asc`],[`value`,`precio-desc`],[`value`,`nombre`],[1,`summary`],[`aria-live`,`polite`],[`mat-button`,``,`type`,`button`],[`type`,`button`,3,`click`,`matTooltip`],[1,`total`],[`alt`,``,`loading`,`lazy`,`referrerpolicy`,`no-referrer`,3,`error`,`src`],[1,`option`],[`alt`,``,`loading`,`lazy`,`referrerpolicy`,`no-referrer`,1,`option-cover`,3,`error`,`src`],[`mat-button`,``,`type`,`button`,3,`click`],[1,`grid`],[3,`--%NS%i`],[`role`,`status`,`aria-label`,`Cargando más productos`,1,`more`],[3,`product`,`eager`],[1,`state`],[`aria-labelledby`,`sugerencias`],[`id`,`sugerencias`,1,`suggest-title`],[3,`product`]],template:function(e,t){if(e&1){let i=t0();Qc(0,`div`,2)(1,`h1`),T0(2,`Encuentra tu próximo favorito`),jp(),Qc(3,`div`,3)(4,`mat-icon`,4),T0(5,`search`),jp(),Qc(6,`input`,5,0),ml(`input`,function(){Gg(i);let c=s0(7);return qg(t.set(`q`,c.value))}),jp(),Ho(8,Ni,3,0,`button`,6),jp(),Ho(9,Ai,12,0,`div`,7)(10,Vi,3,1,`div`,8)(11,Wi,40,10),jp()}e&2&&(Br(6),C_(`value`,t.filters().q),Br(2),$o(t.filters().q?8:-1),Br(),$o(t.catalog.error()?9:t.catalog.loading()?10:11))},dependencies:[ve,I7,ak,lk,Dt,Zn,Mt,Y7,bk,qa,li,Ge,K,mi,qe],styles:[`h1[_ngcontent-%COMP%]{font-size:clamp(1.7rem,4vw,2.6rem);font-weight:800;margin-bottom:20px}.search[_ngcontent-%COMP%]{display:flex;align-items:center;gap:12px;height:60px;padding:0 12px 0 20px;max-width:640px;background:var(--%NS%surface);border:2px solid transparent;border-radius:999px;transition:border-color .2s}.search[_ngcontent-%COMP%]:focus-within{border-color:var(--%NS%brand)}.search[_ngcontent-%COMP%] > mat-icon[_ngcontent-%COMP%]{color:var(--%NS%muted);flex:none}input[_ngcontent-%COMP%]{flex:1;min-width:0;border:0;outline:0;background:none;color:inherit;font:500 1rem var(--%NS%font-body)}input[_ngcontent-%COMP%]::-webkit-search-cancel-button{display:none}.shelf[_ngcontent-%COMP%]{display:flex;gap:14px;overflow-x:auto;padding:24px 4px 8px;margin-inline:-4px;scrollbar-width:none}.shelf[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{flex:0 0 92px;display:flex;flex-direction:column;align-items:center;gap:8px;padding:0;border:0;background:none;cursor:pointer;color:var(--%NS%muted);font-size:.84rem;font-weight:600;line-height:1.25}.thumb[_ngcontent-%COMP%]{width:76px;height:76px;display:grid;place-items:center;overflow:hidden;border-radius:24px;background:var(--%NS%surface);color:var(--%NS%brand);border:3px solid var(--%NS%surface);transition:border-color .25s,border-radius .3s var(--%NS%ease)}.thumb[_ngcontent-%COMP%]   img[_ngcontent-%COMP%]{width:100%;height:100%;object-fit:contain;background:#fff}.shelf[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover   .thumb[_ngcontent-%COMP%]{border-radius:38px}.shelf[_ngcontent-%COMP%]   button.on[_ngcontent-%COMP%]{color:var(--%NS%ink)}.shelf[_ngcontent-%COMP%]   button.on[_ngcontent-%COMP%]   .thumb[_ngcontent-%COMP%]{border-color:var(--%NS%brand);border-radius:38px}.toolbar[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(3,minmax(0,220px));gap:12px;margin-top:16px}mat-form-field[_ngcontent-%COMP%]{--%NS%mat-form-field-outlined-container-shape: 14px}@media(max-width:599px){.toolbar[_ngcontent-%COMP%]{grid-template-columns:1fr 1fr}.toolbar[_ngcontent-%COMP%]   mat-form-field[_ngcontent-%COMP%]:last-child{grid-column:1/-1}}.summary[_ngcontent-%COMP%]{display:flex;align-items:center;justify-content:space-between;min-height:56px;color:var(--%NS%muted)}.grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(240px,50% - 8px),1fr));gap:16px;list-style:none;margin:0;padding:0}.enter[_ngcontent-%COMP%]{animation:_ngcontent-%COMP%_rise .45s var(--%NS%ease) both;animation-delay:calc(var(--%NS%i) * 40ms)}@keyframes _ngcontent-%COMP%_rise{0%{opacity:0;transform:translateY(14px)}}.ghost[_ngcontent-%COMP%]{background:var(--%NS%surface);border-radius:var(--%NS%radius);padding:8px 8px 20px}.image[_ngcontent-%COMP%]{aspect-ratio:1;border-radius:14px}.line[_ngcontent-%COMP%]{height:14px;margin:14px 6px 0;border-radius:8px}.short[_ngcontent-%COMP%]{width:45%}.state[_ngcontent-%COMP%]{text-align:center;padding:56px 16px;color:var(--%NS%muted)}.state[_ngcontent-%COMP%] > mat-icon[_ngcontent-%COMP%]{font-size:48px;width:48px;height:48px;color:var(--%NS%brand)}.state[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]{color:var(--%NS%ink);margin-top:12px;font-size:1.3rem}.more[_ngcontent-%COMP%]{display:flex;justify-content:center;gap:8px;padding:32px}.more[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{width:10px;height:10px;border-radius:50%;background:var(--%NS%brand);animation:_ngcontent-%COMP%_bounce .6s ease-in-out infinite alternate}.more[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]:nth-child(2){animation-delay:.15s}.more[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]:nth-child(3){animation-delay:.3s}@keyframes _ngcontent-%COMP%_bounce{to{opacity:.25;translate:0 -6px}}@media(hover:hover){.shelf[_ngcontent-%COMP%]{scrollbar-width:thin}}.shelf[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{position:relative}.total[_ngcontent-%COMP%]{position:absolute;top:-6px;right:2px;z-index:1;min-width:22px;height:22px;padding:0 6px;display:grid;place-items:center;border:2px solid var(--%NS%bg);border-radius:999px;background:var(--%NS%brand-soft);color:var(--%NS%brand);font-size:.72rem;font-weight:700}.suggest-title[_ngcontent-%COMP%]{font-size:1.4rem;margin-bottom:16px}`]})};export{pi as Catalog};