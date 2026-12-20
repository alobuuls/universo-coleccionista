import{c as we,r as Me}from"./chunk-Bf56Jjav.js";import{$n as he,A as Bo,An as dw,At as Q,Bn as fg,Br as tt,Bt as St,C as $h,Cn as bn,Cr as pZ,D as B,Dn as dd,E as At,Er as q9,Et as PN,Fn as et,Fr as sN,Ft as R,G as Fa,Gn as gd,Gr as vn$1,Hr as v,Ht as T,I as Cq,In as f,Ir as st,It as RP,Jn as gt,Jr as ww,K as Fs,Kn as ge,Mn as ee,Mr as ra,Mt as Qe,Nn as eo,Nr as rd,Nt as Ql,On as de,Ot as Po,Pn as er,Pr as rn$1,Pt as Qm,Q as Ge,Qn as hd,Qr as xr,Qt as Wi,Rr as ta,Rt as Si,S as $a,Sn as bZ,T as Ao,Tn as cs,Tr as pt,Un as g,Ut as Te,V as Ee,Vn as fn,W as FY,Wn as g5,Wt as Tr,X as GN,Y as G,Yn as hN,Yr as x,Zn as hZ,Zr as xh,_n as _r,_r as oZ,_t as MC,ai as yw,an as Ye$1,b as u,bt as Mr,dt as Kl,er as hg,et as Gq,fn as Zt,fr as mZ,ft as Kt,g as nn,gn as _o,gr as oN,hr as na,ht as Lo,ii as yr,ir as iw,k as Be$1,kr as r1,kt as Pt,lt as Jr,mn as _e,n as F,ni as yn,nn as Xl,o as Qt,oi as z,p as he$1,pr as mg,q as Ft,qn as gn$1,qr as wo,ri as yo,rr as io,rt as Ha,si as za,sn as Z,sr as kP,tr as iN,tt as H,un as Zm,ur as ls,vn as _w,vt as Mh,wn as bo,wr as po,x as $P,xr as pN,xt as Mt,yn as ai,yr as ot,yt as Mi,zr as tr,zt as Sq}from"./main-BEZDJRYK.js";import{a as Se,c as ar,d as oe,h as xt,i as Ne,l as ht,o as Xi,p as rt,r as Me$1,t as Ce,u as ke}from"./chunk-B7kgwhWq.js";import"./chunk-tGbl4Lo-.js";var ze=new v(`MAT_OPTION_PARENT_COMPONENT`);var Be=new v(`MatOptgroup`);var Le=class{source;isUserInput;constructor(r,e=!1){this.source=r,this.isUserInput=e}};var W=(()=>{class i{_element=f(G);_changeDetectorRef=f(Kt);_parent=f(ze,{optional:!0});group=f(Be,{optional:!0});_signalDisableRipple=!1;_selected=!1;_active=!1;_mostRecentViewValue=``;get multiple(){return this._parent&&this._parent.multiple}get selected(){return this._selected}value;id=f(Po).getId(`mat-option-`);get disabled(){return this.group&&this.group.disabled||this._disabled()}set disabled(e){this._disabled.set(e)}_disabled=H(!1);get disableRipple(){return this._signalDisableRipple?this._parent.disableRipple():!!this._parent?.disableRipple}get hideSingleSelectionIndicator(){return!!(this._parent&&this._parent.hideSingleSelectionIndicator)}onSelectionChange=new Z;_text;_stateChanges=new T;constructor(){let e=f(gt);e.load(dd),e.load(Fa),this._signalDisableRipple=!!this._parent&&fn(this._parent.disableRipple)}get active(){return this._active}get viewValue(){return(this._text?.nativeElement.textContent||``).trim()}select(e=!0){this._selected||(this._selected=!0,this._changeDetectorRef.markForCheck(),e&&this._emitSelectionChangeEvent())}deselect(e=!0){this._selected&&(this._selected=!1,this._changeDetectorRef.markForCheck(),e&&this._emitSelectionChangeEvent())}focus(e,t){let n=this._getHostElement();typeof n.focus==`function`&&n.focus(t)}setActiveStyles(){this._active||(this._active=!0,this._changeDetectorRef.markForCheck())}setInactiveStyles(){this._active&&(this._active=!1,this._changeDetectorRef.markForCheck())}getLabel(){return this.viewValue}_handleKeydown(e){(e.keyCode===13||e.keyCode===32)&&!Wi(e)&&(this._selectViaInteraction(),e.preventDefault())}_selectViaInteraction(){this.disabled||(this._selected=this.multiple?!this._selected:!0,this._changeDetectorRef.markForCheck(),this._emitSelectionChangeEvent(!0))}_getTabIndex(){return this.disabled?`-1`:`0`}_getHostElement(){return this._element.nativeElement}ngAfterViewChecked(){if(this._selected){let e=this.viewValue;e!==this._mostRecentViewValue&&(this._mostRecentViewValue&&this._stateChanges.next(),this._mostRecentViewValue=e)}}ngOnDestroy(){this._stateChanges.complete()}_emitSelectionChangeEvent(e=!1){this.onSelectionChange.emit(new Le(this,e))}static ɵfac=function(t){return new(t||i)};static ɵcmp=(function(){let e=[`text`],t=[[[`mat-icon`]],`*`],n=[`mat-icon`,`*`];function o(g,T){if(g&1&&bo(0,`mat-pseudo-checkbox`,1),g&2){let u=bn();Kl(`disabled`,u.disabled)(`state`,u.selected?`checked`:`unchecked`)}}function c(g,T){if(g&1&&bo(0,`mat-pseudo-checkbox`,3),g&2){let u=bn();Kl(`disabled`,u.disabled)}}function b(g,T){if(g&1&&(po(0,`span`,4),PN(1),Si()),g&2){let u=bn();Pt(),xh(`(`,u.group.label,`)`)}}return he({type:i,selectors:[[`mat-option`]],viewQuery:function(T,u){if(T&1&&na(e,7),T&2){let f;yr(f=_r())&&(u._text=f.first)}},hostAttrs:[`role`,`option`,1,`mat-mdc-option`,`mdc-list-item`],hostVars:11,hostBindings:function(T,u){T&1&&yo(`click`,function(){return u._selectViaInteraction()})(`keydown`,function(v){return u._handleKeydown(v)}),T&2&&(Xl(`id`,u.id),Ye$1(`aria-selected`,u.selected)(`aria-disabled`,u.disabled.toString()),tt(`mdc-list-item--selected`,u.selected)(`mat-mdc-option-multiple`,u.multiple)(`mat-mdc-option-active`,u.active)(`mdc-list-item--disabled`,u.disabled))},inputs:{value:`value`,id:`id`,disabled:[2,`disabled`,`disabled`,Q]},outputs:{onSelectionChange:`onSelectionChange`},exportAs:[`matOption`],ngContentSelectors:n,decls:8,vars:5,consts:[[`text`,``],[`aria-hidden`,`true`,1,`mat-mdc-option-pseudo-checkbox`,3,`disabled`,`state`],[1,`mdc-list-item__primary-text`],[`state`,`checked`,`aria-hidden`,`true`,`appearance`,`minimal`,1,`mat-mdc-option-pseudo-checkbox`,3,`disabled`],[1,`cdk-visually-hidden`],[`aria-hidden`,`true`,`mat-ripple`,``,1,`mat-mdc-option-ripple`,`mat-focus-indicator`,3,`matRippleTrigger`,`matRippleDisabled`]],template:function(T,u){T&1&&(Ft(t),gn$1(0,o,1,2,`mat-pseudo-checkbox`,1),Be$1(1),po(2,`span`,2,0),Be$1(4,1),Si(),gn$1(5,c,1,1,`mat-pseudo-checkbox`,3),gn$1(6,b,2,1,`span`,4),bo(7,`div`,5)),T&2&&(vn$1(u.multiple?0:-1),Pt(5),vn$1(!u.multiple&&u.selected&&!u.hideSingleSelectionIndicator?5:-1),Pt(),vn$1(u.group&&u.group._inert?6:-1),Pt(),Kl(`matRippleTrigger`,u._getHostElement())(`matRippleDisabled`,u.disabled||u.disableRipple))},dependencies:[ar,MC],styles:[`.mat-mdc-option {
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
`],encapsulation:2})})()}return i})();function rn(i,r,e){if(e.length){let t=r.toArray(),n=e.toArray(),o=0;for(let c=0;c<i+1;c++)t[c].group&&t[c].group===n[o]&&o++;return o}return 0}function sn(i,r,e,t){return i<e?i:i+r>e+t?Math.max(0,i-t+r):e}var vn=new v(`mat-select-scroll-strategy`,{providedIn:`root`,factory:()=>{let i=f(B);return()=>Ha(i)}});var xn=new v(`MAT_SELECT_CONFIG`);var Cn=new v(`MatSelectTrigger`);var He=class{source;value;constructor(r,e){this.source=r,this.value=e}};var je=(()=>{class i{_viewportRuler=f(Tr);_changeDetectorRef=f(Kt);_elementRef=f(G);_dir=f(xr,{optional:!0});_idGenerator=f(Po);_renderer=f(Qe);_parentFormField=f(Me$1,{optional:!0});ngControl=f(F,{self:!0,optional:!0});_liveAnnouncer=f(Sq);_defaultOptions=f(xn,{optional:!0});_animationsDisabled=er();_popoverLocation;_initialized=new T;_cleanupDetach;options;optionGroups;customTrigger;_positions=[{originX:`start`,originY:`bottom`,overlayX:`start`,overlayY:`top`},{originX:`end`,originY:`bottom`,overlayX:`end`,overlayY:`top`},{originX:`start`,originY:`top`,overlayX:`start`,overlayY:`bottom`,panelClass:`mat-mdc-select-panel-above`},{originX:`end`,originY:`top`,overlayX:`end`,overlayY:`bottom`,panelClass:`mat-mdc-select-panel-above`}];_scrollOptionIntoView(e){let t=this.options.toArray()[e];if(t){let n=this.panel.nativeElement,o=rn(e,this.options,this.optionGroups),c=t._getHostElement();e===0&&o===1?n.scrollTop=0:n.scrollTop=sn(c.offsetTop,c.offsetHeight,n.scrollTop,n.offsetHeight)}}_positioningSettled(){this._scrollOptionIntoView(this._keyManager.activeItemIndex||0)}_getChangeEvent(e){return new He(this,e)}_scrollStrategyFactory=f(vn);_panelOpen=!1;_compareWith=(e,t)=>e===t;_uid=this._idGenerator.getId(`mat-select-`);_triggerAriaLabelledBy=null;_previousControl;_destroy=new T;_errorStateTracker;stateChanges=new T;disableAutomaticLabeling=!0;userAriaDescribedBy;_selectionModel;_keyManager;_preferredOverlayOrigin;_overlayWidth;_onChange=()=>{};_onTouched=()=>{};_valueId=this._idGenerator.getId(`mat-select-value-`);_scrollStrategy;_overlayPanelClass=this._defaultOptions?.overlayPanelClass||``;get focused(){return this._focused||this._panelOpen}_focused=!1;controlType=`mat-select`;trigger;panel;_overlayDir;panelClass;disabled=!1;get disableRipple(){return this._disableRipple()}set disableRipple(e){this._disableRipple.set(e)}_disableRipple=H(!1);tabIndex=0;get hideSingleSelectionIndicator(){return this._hideSingleSelectionIndicator}set hideSingleSelectionIndicator(e){this._hideSingleSelectionIndicator=e,this._syncParentProperties()}_hideSingleSelectionIndicator=this._defaultOptions?.hideSingleSelectionIndicator??!1;get placeholder(){return this._placeholder}set placeholder(e){this._placeholder=e,this.stateChanges.next()}_placeholder;get required(){return this._required??this.ngControl?.control?.hasValidator(he$1.required)??!1}set required(e){this._required=e,this.stateChanges.next()}_required;get multiple(){return this._multiple}set multiple(e){this._selectionModel,this._multiple=e}_multiple=!1;disableOptionCentering=this._defaultOptions?.disableOptionCentering??!1;get compareWith(){return this._compareWith}set compareWith(e){this._compareWith=e,this._selectionModel&&this._initializeSelection()}get value(){return this._value}set value(e){this._assignValue(e)&&this._onChange(e)}_value;ariaLabel=``;ariaLabelledby;get errorStateMatcher(){return this._errorStateTracker.matcher}set errorStateMatcher(e){this._errorStateTracker.matcher=e}typeaheadDebounceInterval;sortComparator;get id(){return this._id}set id(e){this._id=e||this._uid,this.stateChanges.next()}_id;get errorState(){return this._errorStateTracker.errorState}set errorState(e){this._errorStateTracker.errorState=e}panelWidth=this._defaultOptions&&typeof this._defaultOptions.panelWidth<`u`?this._defaultOptions.panelWidth:`auto`;canSelectNullableOptions=this._defaultOptions?.canSelectNullableOptions??!1;optionSelectionChanges=cs(()=>{let e=this.options;return e?e.changes.pipe(rn$1(e),Te(()=>ls(...e.map(t=>t.onSelectionChange)))):this._initialized.pipe(Te(()=>this.optionSelectionChanges))});openedChange=new Z;_openedStream=this.openedChange.pipe(de(e=>e),z(()=>{}));_closedStream=this.openedChange.pipe(de(e=>!e),z(()=>{}));selectionChange=new Z;valueChange=new Z;constructor(){let e=f(xt),t=f(Qt,{optional:!0}),n=f(nn,{optional:!0}),o=f(new Mi(`tabindex`),{optional:!0}),c=f(hg,{optional:!0}),b=f(rt,{optional:!0,self:!0});this.ngControl&&(this.ngControl.valueAccessor=this),this._defaultOptions?.typeaheadDebounceInterval!=null&&(this.typeaheadDebounceInterval=this._defaultOptions.typeaheadDebounceInterval),this._errorStateTracker=new oe(e,b||this.ngControl,n,t,this.stateChanges),this._scrollStrategy=this._scrollStrategyFactory(),this.tabIndex=o==null?0:parseInt(o)||0,this._popoverLocation=c?.usePopover===!1?null:`inline`,this.id=this.id}ngOnInit(){this._selectionModel=new ke(this.multiple),this.stateChanges.next(),this._viewportRuler.change().pipe(At(this._destroy)).subscribe(()=>{this.panelOpen&&(this._overlayWidth=this._getOverlayWidth(this._preferredOverlayOrigin),this._changeDetectorRef.detectChanges())})}ngAfterContentInit(){this._initialized.next(),this._initialized.complete(),this._initKeyManager(),this._selectionModel.changed.pipe(At(this._destroy)).subscribe(e=>{e.added.forEach(t=>t.select()),e.removed.forEach(t=>t.deselect())}),this.options.changes.pipe(rn$1(null),At(this._destroy)).subscribe(()=>{this._resetOptions(),this._initializeSelection()})}ngDoCheck(){let e=this._getTriggerAriaLabelledby(),t=this.ngControl;if(e!==this._triggerAriaLabelledBy){let n=this._elementRef.nativeElement;this._triggerAriaLabelledBy=e,e?n.setAttribute(`aria-labelledby`,e):n.removeAttribute(`aria-labelledby`)}t&&(this._previousControl!==t.control&&(this._previousControl!==void 0&&t.disabled!==null&&t.disabled!==this.disabled&&(this.disabled=t.disabled),this._previousControl=t.control),this.updateErrorState())}ngOnChanges(e){(e.disabled||e.userAriaDescribedBy)&&this.stateChanges.next(),e.typeaheadDebounceInterval&&this._keyManager&&this._keyManager.withTypeAhead(this.typeaheadDebounceInterval),e.panelClass&&this.panelClass instanceof Set&&(this.panelClass=Array.from(this.panelClass))}ngOnDestroy(){this._cleanupDetach?.(),this._keyManager?.destroy(),this._destroy.next(),this._destroy.complete(),this.stateChanges.complete()}toggle(){this.panelOpen?this.close():this.open()}open(){this._canOpen()&&(this._parentFormField&&(this._preferredOverlayOrigin=this._parentFormField.getConnectedOverlayOrigin()),this._cleanupDetach?.(),this._overlayWidth=this._getOverlayWidth(this._preferredOverlayOrigin),this._panelOpen=!0,this._overlayDir.positionChange.pipe(st(1)).subscribe(()=>{this._changeDetectorRef.detectChanges(),this._positioningSettled()}),this._overlayDir.attachOverlay(),this._keyManager.withHorizontalOrientation(null),this._highlightCorrectOption(),this._changeDetectorRef.markForCheck(),this.stateChanges.next(),Promise.resolve().then(()=>this.openedChange.emit(!0)))}close(){this._panelOpen&&(this._panelOpen=!1,this._exitAndDetach(),this._keyManager.withHorizontalOrientation(this._isRtl()?`rtl`:`ltr`),this._changeDetectorRef.markForCheck(),this._onTouched(),this.stateChanges.next(),Promise.resolve().then(()=>this.openedChange.emit(!1)))}_exitAndDetach(){if(this._animationsDisabled||!this.panel){this._detachOverlay();return}this._cleanupDetach?.(),this._cleanupDetach=()=>{t(),clearTimeout(n),this._cleanupDetach=void 0};let e=this.panel.nativeElement,t=this._renderer.listen(e,`animationend`,o=>{o.animationName===`_mat-select-exit`&&(this._cleanupDetach?.(),this._detachOverlay())}),n=setTimeout(()=>{this._cleanupDetach?.(),this._detachOverlay()},200);e.classList.add(`mat-select-panel-exit`)}_detachOverlay(){this._overlayDir.detachOverlay(),this._changeDetectorRef.markForCheck()}writeValue(e){this._assignValue(e)}registerOnChange(e){this._onChange=e}registerOnTouched(e){this._onTouched=e}setDisabledState(e){this.disabled=e,this._changeDetectorRef.markForCheck(),this.stateChanges.next()}get panelOpen(){return this._panelOpen}get selected(){return this.multiple?this._selectionModel?.selected||[]:this._selectionModel?.selected[0]}get triggerValue(){if(this.empty)return``;if(this._multiple){let e=this._selectionModel.selected.map(t=>t.viewValue);return this._isRtl()&&e.reverse(),e.join(`, `)}return this._selectionModel.selected[0].viewValue}updateErrorState(){this._errorStateTracker.updateErrorState()}_isRtl(){return this._dir?this._dir.value===`rtl`:!1}_handleKeydown(e){this.disabled||(this.panelOpen?this._handleOpenKeydown(e):this._handleClosedKeydown(e))}_handleClosedKeydown(e){let t=e.keyCode,n=t===40||t===38||t===37||t===39,o=t===13||t===32,c=this._keyManager;if(!c.isTyping()&&o&&!Wi(e)||(this.multiple||e.altKey)&&n)e.preventDefault(),this.open();else if(!this.multiple){let b=this.selected;c.onKeydown(e);let g=this.selected;g&&b!==g&&this._liveAnnouncer.announce(g.viewValue,1e4)}}_handleOpenKeydown(e){let t=this._keyManager,n=e.keyCode,o=n===40||n===38,c=t.isTyping();if(o&&e.altKey)e.preventDefault(),this.close();else if(!c&&(n===13||n===32)&&t.activeItem&&!Wi(e))e.preventDefault(),t.activeItem._selectViaInteraction();else if(!c&&this._multiple&&n===65&&e.ctrlKey){e.preventDefault();let b=this.options.some(g=>!g.disabled&&!g.selected);this.options.forEach(g=>{g.disabled||(b?g.select():g.deselect())})}else{let b=t.activeItemIndex;t.onKeydown(e),this._multiple&&o&&e.shiftKey&&t.activeItem&&t.activeItemIndex!==b&&t.activeItem._selectViaInteraction()}}_handleOverlayKeydown(e){e.keyCode===27&&!Wi(e)&&(e.preventDefault(),this.close())}_onFocus(){this.disabled||(this._focused=!0,this.stateChanges.next())}_onBlur(){this._focused=!1,this._keyManager?.cancelTypeahead(),!this.disabled&&!this.panelOpen&&(this._onTouched(),this._changeDetectorRef.markForCheck(),this.stateChanges.next())}get empty(){return!this._selectionModel||this._selectionModel.isEmpty()}_initializeSelection(){Promise.resolve().then(()=>{this.ngControl&&(this._value=this.ngControl.value),this._setSelectionByValue(this._value),this.stateChanges.next()})}_setSelectionByValue(e){if(this.options.forEach(t=>t.setInactiveStyles()),this._selectionModel.clear(),this.multiple&&e)e.forEach(t=>this._selectOptionByValue(t)),this._sortValues();else{let t=this._selectOptionByValue(e);t?this._keyManager.updateActiveItem(t):this.panelOpen||this._keyManager.updateActiveItem(-1)}this._changeDetectorRef.markForCheck()}_selectOptionByValue(e){let t=this.options.find(n=>{if(this._selectionModel.isSelected(n))return!1;try{return(n.value!=null||this.canSelectNullableOptions)&&this._compareWith(n.value,e)}catch{return!1}});return t&&this._selectionModel.select(t),t}_assignValue(e){return e!==this._value||this._multiple&&Array.isArray(e)?(this.options&&this._setSelectionByValue(e),this._value=e,!0):!1}_skipPredicate=e=>this.panelOpen?!1:e.disabled;_getOverlayWidth(e){return this.panelWidth===`auto`?(e instanceof fg?e.elementRef:e||this._elementRef).nativeElement.getBoundingClientRect().width:this.panelWidth===null?``:this.panelWidth}_syncParentProperties(){if(this.options)for(let e of this.options)e._changeDetectorRef.markForCheck()}_initKeyManager(){this._keyManager=new Qm(this.options).withTypeAhead(this.typeaheadDebounceInterval).withVerticalOrientation().withHorizontalOrientation(this._isRtl()?`rtl`:`ltr`).withHomeAndEnd().withPageUpDown().withAllowedModifierKeys([`shiftKey`]).skipPredicate(this._skipPredicate),this._keyManager.tabOut.subscribe(()=>{this.panelOpen&&(!this.multiple&&this._keyManager.activeItem&&this._keyManager.activeItem._selectViaInteraction(),this.focus(),this.close())}),this._keyManager.change.subscribe(()=>{this._panelOpen&&this.panel?this._scrollOptionIntoView(this._keyManager.activeItemIndex||0):!this._panelOpen&&!this.multiple&&this._keyManager.activeItem&&this._keyManager.activeItem._selectViaInteraction()})}_resetOptions(){let e=ls(this.options.changes,this._destroy);this.optionSelectionChanges.pipe(At(e)).subscribe(t=>{this._onSelect(t.source,t.isUserInput),t.isUserInput&&!this.multiple&&this._panelOpen&&(this.close(),this.focus())}),ls(...this.options.map(t=>t._stateChanges)).pipe(At(e)).subscribe(()=>{this._changeDetectorRef.detectChanges(),this.stateChanges.next()})}_onSelect(e,t){let n=this._selectionModel.isSelected(e);!this.canSelectNullableOptions&&e.value==null&&!this._multiple?(e.deselect(),this._selectionModel.clear(),this.value!=null&&this._propagateChanges(e.value)):(n!==e.selected&&(e.selected?this._selectionModel.select(e):this._selectionModel.deselect(e)),t&&this._keyManager.setActiveItem(e),this.multiple&&(this._sortValues(),t&&this.focus())),n!==this._selectionModel.isSelected(e)&&this._propagateChanges(),this.stateChanges.next()}_sortValues(){if(this.multiple){let e=this.options.toArray();this._selectionModel.sort((t,n)=>this.sortComparator?this.sortComparator(t,n,e):e.indexOf(t)-e.indexOf(n)),this.stateChanges.next()}}_propagateChanges(e){let t;this.multiple?t=this.selected.map(n=>n.value):t=this.selected?this.selected.value:e,this._value=t,this.valueChange.emit(t),this._onChange(t),this.selectionChange.emit(this._getChangeEvent(t)),this._changeDetectorRef.markForCheck()}_highlightCorrectOption(){if(this._keyManager)if(this.empty){let e=-1;for(let t=0;t<this.options.length;t++)if(!this.options.get(t).disabled){e=t;break}this._keyManager.setActiveItem(e)}else this._keyManager.setActiveItem(this._selectionModel.selected[0])}_canOpen(){return!this._panelOpen&&!this.disabled&&this.options?.length>0&&!!this._overlayDir}focus(e){this._elementRef.nativeElement.focus(e)}_getPanelAriaLabelledby(){if(this.ariaLabel)return null;let e=this._parentFormField?.getLabelId()||null,t=e?e+` `:``;return this.ariaLabelledby?t+this.ariaLabelledby:e}_getAriaActiveDescendant(){return this.panelOpen&&this._keyManager&&this._keyManager.activeItem?this._keyManager.activeItem.id:null}_getTriggerAriaLabelledby(){if(this.ariaLabel)return null;let e=this._parentFormField?.getLabelId()||``;return this.ariaLabelledby&&(e+=` `+this.ariaLabelledby),e||(e=this._valueId),e}get describedByIds(){return this._elementRef.nativeElement.getAttribute(`aria-describedby`)?.split(` `)||[]}setDescribedByIds(e){let t=this._elementRef.nativeElement;e.length?t.setAttribute(`aria-describedby`,e.join(` `)):t.removeAttribute(`aria-describedby`)}onContainerClick(e){let t=ot(e);t&&(t.tagName===`MAT-OPTION`||t.classList.contains(`cdk-overlay-backdrop`)||t.closest(`.mat-mdc-select-panel`))||(this.focus(),this.open())}get shouldLabelFloat(){return this.panelOpen||!this.empty||this.focused&&!!this.placeholder}static ɵfac=function(t){return new(t||i)};static ɵcmp=(function(){let e=[`trigger`],t=[`panel`],n=[[[`mat-select-trigger`]],`*`],o=[`mat-select-trigger`,`*`];function c(f,v){if(f&1&&(po(0,`span`,4),PN(1),Si()),f&2){let l=bn();Pt(),yw(l.placeholder)}}function b(f,v){f&1&&Be$1(0)}function g(f,v){if(f&1&&(po(0,`span`,11),PN(1),Si()),f&2){let l=bn(2);Pt(),yw(l.triggerValue)}}function T(f,v){if(f&1&&(po(0,`span`,5),gn$1(1,b,1,0)(2,g,2,1,`span`,11),Si()),f&2){let l=bn();Pt(),vn$1(l.customTrigger?1:2)}}function u(f,v){if(f&1){let l=Mh();po(0,`div`,12,1),yo(`keydown`,function(P){Jr(l);let fn=bn();return eo(fn._handleKeydown(P))}),Be$1(2,1),Si()}if(f&2){let l=bn();_o(l.panelClass),tt(`mat-select-panel-animations-enabled`,!l._animationsDisabled)(`mat-primary`,l._parentFormField?.color===`primary`)(`mat-accent`,l._parentFormField?.color===`accent`)(`mat-warn`,l._parentFormField?.color===`warn`)(`mat-undefined`,!l._parentFormField?.color),Ye$1(`id`,l.id+`-panel`)(`aria-multiselectable`,l.multiple)(`aria-label`,l.ariaLabel||null)(`aria-labelledby`,l._getPanelAriaLabelledby())}}return he({type:i,selectors:[[`mat-select`]],contentQueries:function(v,l,y){if(v&1&&ta(y,Cn,5)(y,W,5)(y,Be,5),v&2){let P;yr(P=_r())&&(l.customTrigger=P.first),yr(P=_r())&&(l.options=P),yr(P=_r())&&(l.optionGroups=P)}},viewQuery:function(v,l){if(v&1&&na(e,5)(t,5)(r1,5),v&2){let y;yr(y=_r())&&(l.trigger=y.first),yr(y=_r())&&(l.panel=y.first),yr(y=_r())&&(l._overlayDir=y.first)}},hostAttrs:[`role`,`combobox`,`aria-haspopup`,`listbox`,1,`mat-mdc-select`],hostVars:21,hostBindings:function(v,l){v&1&&yo(`keydown`,function(P){return l._handleKeydown(P)})(`focus`,function(){return l._onFocus()})(`blur`,function(){return l._onBlur()}),v&2&&(Ye$1(`id`,l.id)(`tabindex`,l.disabled?-1:l.tabIndex)(`aria-controls`,l.panelOpen?l.id+`-panel`:null)(`aria-expanded`,l.panelOpen)(`aria-label`,l.ariaLabel||null)(`aria-required`,l.required.toString())(`aria-disabled`,l.disabled.toString())(`aria-invalid`,l.errorState)(`aria-activedescendant`,l._getAriaActiveDescendant()),tt(`mat-mdc-select-disabled`,l.disabled)(`mat-mdc-select-invalid`,l.errorState)(`mat-mdc-select-required`,l.required)(`mat-mdc-select-empty`,l.empty)(`mat-mdc-select-multiple`,l.multiple)(`mat-select-open`,l.panelOpen))},inputs:{userAriaDescribedBy:[0,`aria-describedby`,`userAriaDescribedBy`],panelClass:`panelClass`,disabled:[2,`disabled`,`disabled`,Q],disableRipple:[2,`disableRipple`,`disableRipple`,Q],tabIndex:[2,`tabIndex`,`tabIndex`,f=>f==null?0:$h(f)],hideSingleSelectionIndicator:[2,`hideSingleSelectionIndicator`,`hideSingleSelectionIndicator`,Q],placeholder:`placeholder`,required:[2,`required`,`required`,Q],multiple:[2,`multiple`,`multiple`,Q],disableOptionCentering:[2,`disableOptionCentering`,`disableOptionCentering`,Q],compareWith:`compareWith`,value:`value`,ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`],errorStateMatcher:`errorStateMatcher`,typeaheadDebounceInterval:[2,`typeaheadDebounceInterval`,`typeaheadDebounceInterval`,$h],sortComparator:`sortComparator`,id:`id`,panelWidth:`panelWidth`,canSelectNullableOptions:[2,`canSelectNullableOptions`,`canSelectNullableOptions`,Q]},outputs:{openedChange:`openedChange`,_openedStream:`opened`,_closedStream:`closed`,selectionChange:`selectionChange`,valueChange:`valueChange`},exportAs:[`matSelect`],features:[wo([{provide:Ne,useExisting:i},{provide:ze,useExisting:i}]),Zt],ngContentSelectors:o,decls:11,vars:10,consts:[[`fallbackOverlayOrigin`,`cdkOverlayOrigin`,`trigger`,``],[`panel`,``],[`cdk-overlay-origin`,``,1,`mat-mdc-select-trigger`,3,`click`],[1,`mat-mdc-select-value`],[1,`mat-mdc-select-placeholder`,`mat-mdc-select-min-line`],[1,`mat-mdc-select-value-text`],[1,`mat-mdc-select-arrow-wrapper`],[1,`mat-mdc-select-arrow`],[`viewBox`,`0 0 24 24`,`width`,`24px`,`height`,`24px`,`focusable`,`false`,`aria-hidden`,`true`],[`d`,`M7 10l5 5 5-5z`],[`cdk-connected-overlay`,``,`cdkConnectedOverlayHasBackdrop`,``,`cdkConnectedOverlayBackdropClass`,`cdk-overlay-transparent-backdrop`,3,`detach`,`backdropClick`,`overlayKeydown`,`cdkConnectedOverlayDisableClose`,`cdkConnectedOverlayPanelClass`,`cdkConnectedOverlayScrollStrategy`,`cdkConnectedOverlayOrigin`,`cdkConnectedOverlayPositions`,`cdkConnectedOverlayWidth`,`cdkConnectedOverlayFlexibleDimensions`,`cdkConnectedOverlayUsePopover`],[1,`mat-mdc-select-min-line`],[`role`,`listbox`,`tabindex`,`-1`,1,`mat-mdc-select-panel`,`mdc-menu-surface`,`mdc-menu-surface--open`,3,`keydown`]],template:function(v,l){if(v&1&&(Ft(n),po(0,`div`,2,0),yo(`click`,function(){return l.open()}),po(3,`div`,3),gn$1(4,c,2,1,`span`,4)(5,T,3,1,`span`,5),Si(),po(6,`div`,6)(7,`div`,7),ai(),po(8,`svg`,8),bo(9,`path`,9),Si()()()(),iw(10,u,3,16,`ng-template`,10),yo(`detach`,function(){return l.close()})(`backdropClick`,function(){return l.close()})(`overlayKeydown`,function(P){return l._handleOverlayKeydown(P)})),v&2){let y=hN(1);Pt(3),Ye$1(`id`,l._valueId),Pt(),vn$1(l.empty?4:5),Pt(6),Kl(`cdkConnectedOverlayDisableClose`,!0)(`cdkConnectedOverlayPanelClass`,l._overlayPanelClass)(`cdkConnectedOverlayScrollStrategy`,l._scrollStrategy)(`cdkConnectedOverlayOrigin`,l._preferredOverlayOrigin||y)(`cdkConnectedOverlayPositions`,l._positions)(`cdkConnectedOverlayWidth`,l._overlayWidth)(`cdkConnectedOverlayFlexibleDimensions`,!0)(`cdkConnectedOverlayUsePopover`,l._popoverLocation)}},dependencies:[fg,r1],styles:[`@keyframes _mat-select-enter {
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
`],encapsulation:2})})()}return i})();var qe=(()=>{class i{static ɵfac=function(t){return new(t||i)};static ɵmod=_e({type:i});static ɵinj=ge({imports:[W,tr]})}return i})();var dn=(()=>{class i{static ɵfac=function(t){return new(t||i)};static ɵmod=_e({type:i});static ɵinj=ge({imports:[mg,qe,tr,gd,Ce,qe]})}return i})();var Sn=20;var Mn=new v(`mat-tooltip-scroll-strategy`,{providedIn:`root`,factory:()=>{let i=f(B);return()=>Ha(i,{scrollThrottle:Sn})}});var On=new v(`mat-tooltip-default-options`,{providedIn:`root`,factory:()=>({showDelay:0,hideDelay:0,touchendHideDelay:1500})});var mn=`tooltip-panel`;var kn={passive:!0};var Tn=8;var En=8;var Pn=24;var In=200;var Ye=(()=>{class i{_elementRef=f(G);_ngZone=f(R);_platform=f(Ee);_ariaDescriber=f(Cq);_focusMonitor=f(Ao);_dir=f(xr);_injector=f(B);_viewContainerRef=f(Ge);_mediaMatcher=f(rd);_document=f(x);_renderer=f(Qe);_animationsDisabled=er();_defaultOptions=f(On,{optional:!0});_overlayRef=null;_tooltipInstance=null;_overlayPanelClass;_portal;_position=`below`;_positionAtOrigin=!1;_disabled=!1;_tooltipClass;_viewInitialized=!1;_pointerExitEventsInitialized=!1;_tooltipComponent=pn;_viewportMargin=8;_currentPosition;_cssClassPrefix=`mat-mdc`;_ariaDescriptionPending=!1;_dirSubscribed=!1;get position(){return this._position}set position(e){e!==this._position&&(this._position=e,this._overlayRef&&(this._updatePosition(this._overlayRef),this._tooltipInstance?.show(0),this._overlayRef.updatePosition()))}get positionAtOrigin(){return this._positionAtOrigin}set positionAtOrigin(e){this._positionAtOrigin=Gq(e),this._detach(),this._overlayRef=null}get disabled(){return this._disabled}set disabled(e){let t=Gq(e);this._disabled!==t&&(this._disabled=t,t?this.hide(0):this._setupPointerEnterEventsIfNeeded(),this._syncAriaDescription(this.message))}get showDelay(){return this._showDelay}set showDelay(e){this._showDelay=Zm(e)}_showDelay;get hideDelay(){return this._hideDelay}set hideDelay(e){this._hideDelay=Zm(e),this._tooltipInstance&&(this._tooltipInstance._mouseLeaveHideDelay=this._hideDelay)}_hideDelay;touchGestures=`auto`;get message(){return this._message}set message(e){let t=this._message;this._message=e!=null?String(e).trim():``,!this._message&&this._isTooltipVisible()?this.hide(0):(this._setupPointerEnterEventsIfNeeded(),this._updateTooltipMessage()),this._syncAriaDescription(t)}_message=``;get tooltipClass(){return this._tooltipClass}set tooltipClass(e){this._tooltipClass=e,this._tooltipInstance&&this._setTooltipClass(this._tooltipClass)}_eventCleanups=[];_touchstartTimeout=null;_destroyed=new T;_isDestroyed=!1;constructor(){let e=this._defaultOptions;e&&(this._showDelay=e.showDelay,this._hideDelay=e.hideDelay,e.position&&(this.position=e.position),e.positionAtOrigin&&(this.positionAtOrigin=e.positionAtOrigin),e.touchGestures&&(this.touchGestures=e.touchGestures),e.tooltipClass&&(this.tooltipClass=e.tooltipClass)),this._viewportMargin=Tn}ngAfterViewInit(){this._viewInitialized=!0,this._setupPointerEnterEventsIfNeeded(),this._focusMonitor.monitor(this._elementRef).pipe(At(this._destroyed)).subscribe(e=>{e?e===`keyboard`&&this._ngZone.run(()=>this.show()):this._ngZone.run(()=>this.hide(0))})}ngOnDestroy(){let e=this._elementRef.nativeElement;this._touchstartTimeout&&clearTimeout(this._touchstartTimeout),this._overlayRef&&(this._overlayRef.dispose(),this._tooltipInstance=null),this._eventCleanups.forEach(t=>t()),this._eventCleanups.length=0,this._destroyed.next(),this._destroyed.complete(),this._isDestroyed=!0,this._ariaDescriber.removeDescription(e,this.message,`tooltip`),this._focusMonitor.stopMonitoring(e)}show(e=this.showDelay,t){if(this.disabled||!this.message||this._isTooltipVisible()){this._tooltipInstance?._cancelPendingAnimations();return}let n=this._createOverlay(t);this._detach(),this._portal=this._portal||new hd(this._tooltipComponent,this._viewContainerRef);let o=this._tooltipInstance=n.attach(this._portal).instance;o._triggerElement=this._elementRef.nativeElement,o._mouseLeaveHideDelay=this._hideDelay,o.afterHidden().pipe(At(this._destroyed)).subscribe(()=>this._detach()),this._setTooltipClass(this._tooltipClass),this._updateTooltipMessage(),o.show(e)}hide(e=this.hideDelay){let t=this._tooltipInstance;t&&(t.isVisible()?t.hide(e):(t._cancelPendingAnimations(),this._detach()))}toggle(e){this._isTooltipVisible()?this.hide():this.show(void 0,e)}_isTooltipVisible(){return!!this._tooltipInstance&&this._tooltipInstance.isVisible()}_createOverlay(e){if(this._overlayRef){let c=this._overlayRef.getConfig().positionStrategy;if((!this.positionAtOrigin||!e)&&c._origin instanceof G)return this._overlayRef;this._detach()}let t=this._injector.get(Bo).getAncestorScrollContainers(this._elementRef),n=`${this._cssClassPrefix}-${mn}`,o=$a(this._injector,this.positionAtOrigin?e||this._elementRef:this._elementRef).withTransformOriginOn(`.${this._cssClassPrefix}-tooltip`).withFlexibleDimensions(!1).withViewportMargin(this._viewportMargin).withScrollableContainers(t).withPopoverLocation(`global`);return o.positionChanges.pipe(At(this._destroyed)).subscribe(c=>{this._updateCurrentPositionClass(c.connectionPair),this._tooltipInstance&&c.scrollableViewProperties.isOverlayClipped&&this._tooltipInstance.isVisible()&&this._ngZone.run(()=>this.hide(0))}),this._overlayRef=za(this._injector,{direction:this._dir,positionStrategy:o,panelClass:this._overlayPanelClass?[...this._overlayPanelClass,n]:n,scrollStrategy:this._injector.get(Mn)(),disableAnimations:this._animationsDisabled,eventPredicate:this._overlayEventPredicate}),this._updatePosition(this._overlayRef),this._overlayRef.detachments().pipe(At(this._destroyed)).subscribe(()=>this._detach()),this._overlayRef.outsidePointerEvents().pipe(At(this._destroyed)).subscribe(()=>this._tooltipInstance?._handleBodyInteraction()),this._overlayRef.keydownEvents().pipe(At(this._destroyed)).subscribe(c=>{c.preventDefault(),c.stopPropagation(),this._ngZone.run(()=>this.hide(0))}),this._defaultOptions?.disableTooltipInteractivity&&this._overlayRef.addPanelClass(`${this._cssClassPrefix}-tooltip-panel-non-interactive`),this._dirSubscribed||(this._dirSubscribed=!0,this._dir.change.pipe(At(this._destroyed)).subscribe(()=>{this._overlayRef&&this._updatePosition(this._overlayRef)})),this._overlayRef}_detach(){this._overlayRef&&this._overlayRef.hasAttached()&&this._overlayRef.detach(),this._tooltipInstance=null}_updatePosition(e){let t=e.getConfig().positionStrategy,n=this._getOrigin(),o=this._getOverlayPosition();t.withPositions([this._addOffset(g(g({},n.main),o.main)),this._addOffset(g(g({},n.fallback),o.fallback))])}_addOffset(e){let t=En,n=!this._dir||this._dir.value==`ltr`;return e.originY===`top`?e.offsetY=-t:e.originY===`bottom`?e.offsetY=t:e.originX===`start`?e.offsetX=n?-t:t:e.originX===`end`&&(e.offsetX=n?t:-t),e}_getOrigin(){let e=!this._dir||this._dir.value==`ltr`,t=this.position,n;t==`above`||t==`below`?n={originX:`center`,originY:t==`above`?`top`:`bottom`}:t==`before`||t==`left`&&e||t==`right`&&!e?n={originX:`start`,originY:`center`}:(t==`after`||t==`right`&&e||t==`left`&&!e)&&(n={originX:`end`,originY:`center`});let{x:o,y:c}=this._invertPosition(n.originX,n.originY);return{main:n,fallback:{originX:o,originY:c}}}_getOverlayPosition(){let e=!this._dir||this._dir.value==`ltr`,t=this.position,n;t==`above`?n={overlayX:`center`,overlayY:`bottom`}:t==`below`?n={overlayX:`center`,overlayY:`top`}:t==`before`||t==`left`&&e||t==`right`&&!e?n={overlayX:`end`,overlayY:`center`}:(t==`after`||t==`right`&&e||t==`left`&&!e)&&(n={overlayX:`start`,overlayY:`center`});let{x:o,y:c}=this._invertPosition(n.overlayX,n.overlayY);return{main:n,fallback:{overlayX:o,overlayY:c}}}_updateTooltipMessage(){this._tooltipInstance&&(this._tooltipInstance.message=this.message,this._tooltipInstance._markForCheck(),St(()=>{this._tooltipInstance&&this._overlayRef.updatePosition()},{injector:this._injector}))}_setTooltipClass(e){this._tooltipInstance&&(this._tooltipInstance.tooltipClass=e instanceof Set?Array.from(e):e,this._tooltipInstance._markForCheck())}_invertPosition(e,t){return this.position===`above`||this.position===`below`?t===`top`?t=`bottom`:t===`bottom`&&(t=`top`):e===`end`?e=`start`:e===`start`&&(e=`end`),{x:e,y:t}}_updateCurrentPositionClass(e){let{overlayY:t,originX:n,originY:o}=e,c;if(t===`center`?this._dir&&this._dir.value===`rtl`?c=n===`end`?`left`:`right`:c=n===`start`?`left`:`right`:c=t===`bottom`&&o===`top`?`above`:`below`,c!==this._currentPosition){let b=this._overlayRef;if(b){let g=`${this._cssClassPrefix}-${mn}-`;b.removePanelClass(g+this._currentPosition),b.addPanelClass(g+c)}this._currentPosition=c}}_setupPointerEnterEventsIfNeeded(){this._disabled||!this.message||!this._viewInitialized||this._eventCleanups.length||(this._isTouchPlatform()?this.touchGestures!==`off`&&(this._disableNativeGesturesIfNecessary(),this._addListener(`touchstart`,e=>{let t=e.targetTouches?.[0],n=t?{x:t.clientX,y:t.clientY}:void 0;this._setupPointerExitEventsIfNeeded(),this._touchstartTimeout&&clearTimeout(this._touchstartTimeout);let o=500;this._touchstartTimeout=setTimeout(()=>{this._touchstartTimeout=null,this.show(void 0,n)},this._defaultOptions?.touchLongPressShowDelay??o)})):this._addListener(`mouseenter`,e=>{this._setupPointerExitEventsIfNeeded();let t;e.x!==void 0&&e.y!==void 0&&(t=e),this.show(void 0,t)}))}_setupPointerExitEventsIfNeeded(){if(!this._pointerExitEventsInitialized){if(this._pointerExitEventsInitialized=!0,!this._isTouchPlatform())this._addListener(`mouseleave`,e=>{let t=e.relatedTarget;(!t||!this._overlayRef?.overlayElement.contains(t))&&this.hide()}),this._addListener(`wheel`,e=>{if(this._isTooltipVisible()){let t=this._document.elementFromPoint(e.clientX,e.clientY),n=this._elementRef.nativeElement;t!==n&&!n.contains(t)&&this.hide()}});else if(this.touchGestures!==`off`){this._disableNativeGesturesIfNecessary();let e=()=>{this._touchstartTimeout&&clearTimeout(this._touchstartTimeout),this.hide(this._defaultOptions?.touchendHideDelay)};this._addListener(`touchend`,e),this._addListener(`touchcancel`,e)}}}_addListener(e,t){this._eventCleanups.push(this._renderer.listen(this._elementRef.nativeElement,e,t,kn))}_isTouchPlatform(){let e=this._defaultOptions?.detectHoverCapability;return typeof e==`function`?!e():this._platform.IOS||this._platform.ANDROID?!0:this._platform.isBrowser?!!e&&this._mediaMatcher.matchMedia(`(any-hover: none)`).matches:!1}_disableNativeGesturesIfNecessary(){let e=this.touchGestures;if(e!==`off`){let t=this._elementRef.nativeElement,n=t.style;(e===`on`||t.nodeName!==`INPUT`&&t.nodeName!==`TEXTAREA`)&&(n.userSelect=n.msUserSelect=n.webkitUserSelect=n.MozUserSelect=`none`),(e===`on`||!t.draggable)&&(n.webkitUserDrag=`none`),n.touchAction=`none`,n.webkitTapHighlightColor=`transparent`}}_syncAriaDescription(e){this._ariaDescriptionPending||(this._ariaDescriptionPending=!0,this._ariaDescriber.removeDescription(this._elementRef.nativeElement,e,`tooltip`),this._isDestroyed||St({write:()=>{this._ariaDescriptionPending=!1,this.message&&!this.disabled&&this._ariaDescriber.describe(this._elementRef.nativeElement,this.message,`tooltip`)}},{injector:this._injector}))}_overlayEventPredicate=e=>e.type===`keydown`?this._isTooltipVisible()&&e.keyCode===27&&!Wi(e):!0;static ɵfac=function(t){return new(t||i)};static ɵdir=ee({type:i,selectors:[[``,`matTooltip`,``]],hostAttrs:[1,`mat-mdc-tooltip-trigger`],hostVars:2,hostBindings:function(t,n){t&2&&tt(`mat-mdc-tooltip-disabled`,n.disabled)},inputs:{position:[0,`matTooltipPosition`,`position`],positionAtOrigin:[0,`matTooltipPositionAtOrigin`,`positionAtOrigin`],disabled:[0,`matTooltipDisabled`,`disabled`],showDelay:[0,`matTooltipShowDelay`,`showDelay`],hideDelay:[0,`matTooltipHideDelay`,`hideDelay`],touchGestures:[0,`matTooltipTouchGestures`,`touchGestures`],message:[0,`matTooltip`,`message`],tooltipClass:[0,`matTooltipClass`,`tooltipClass`]},exportAs:[`matTooltip`]})}return i})();var pn=(()=>{class i{_changeDetectorRef=f(Kt);_elementRef=f(G);_isMultiline=!1;message;tooltipClass;_showTimeoutId;_hideTimeoutId;_triggerElement;_mouseLeaveHideDelay;_animationsDisabled=er();_tooltip;_closeOnInteraction=!1;_isVisible=!1;_onHide=new T;_showAnimation=`mat-mdc-tooltip-show`;_hideAnimation=`mat-mdc-tooltip-hide`;show(e){this._hideTimeoutId!=null&&clearTimeout(this._hideTimeoutId),this._showTimeoutId=setTimeout(()=>{this._toggleVisibility(!0),this._showTimeoutId=void 0},e)}hide(e){this._showTimeoutId!=null&&clearTimeout(this._showTimeoutId),this._hideTimeoutId=setTimeout(()=>{this._toggleVisibility(!1),this._hideTimeoutId=void 0},e)}afterHidden(){return this._onHide}isVisible(){return this._isVisible}ngOnDestroy(){this._cancelPendingAnimations(),this._onHide.complete(),this._triggerElement=null}_handleBodyInteraction(){this._closeOnInteraction&&this.hide(0)}_markForCheck(){this._changeDetectorRef.markForCheck()}_handleMouseLeave({relatedTarget:e}){(!e||!this._triggerElement.contains(e))&&(this.isVisible()?this.hide(this._mouseLeaveHideDelay):this._finalizeAnimation(!1))}_onShow(){this._isMultiline=this._isTooltipMultiline(),this._markForCheck()}_isTooltipMultiline(){let e=this._elementRef.nativeElement.getBoundingClientRect();return e.height>Pn&&e.width>=In}_handleAnimationEnd({animationName:e}){(e===this._showAnimation||e===this._hideAnimation)&&this._finalizeAnimation(e===this._showAnimation)}_cancelPendingAnimations(){this._showTimeoutId!=null&&clearTimeout(this._showTimeoutId),this._hideTimeoutId!=null&&clearTimeout(this._hideTimeoutId),this._showTimeoutId=this._hideTimeoutId=void 0}_finalizeAnimation(e){e?this._closeOnInteraction=!0:this.isVisible()||this._onHide.next()}_toggleVisibility(e){let t=this._tooltip.nativeElement,n=this._showAnimation,o=this._hideAnimation;if(t.classList.remove(e?o:n),t.classList.add(e?n:o),this._isVisible!==e&&(this._isVisible=e,this._changeDetectorRef.markForCheck()),e&&!this._animationsDisabled&&typeof getComputedStyle==`function`){let c=getComputedStyle(t);(c.getPropertyValue(`animation-duration`)===`0s`||c.getPropertyValue(`animation-name`)===`none`)&&(this._animationsDisabled=!0)}e&&this._onShow(),this._animationsDisabled&&(t.classList.add(`_mat-animation-noopable`),this._finalizeAnimation(e))}static ɵfac=function(t){return new(t||i)};static ɵcmp=(function(){let e=[`tooltip`];return he({type:i,selectors:[[`mat-tooltip-component`]],viewQuery:function(n,o){if(n&1&&na(e,7),n&2){let c;yr(c=_r())&&(o._tooltip=c.first)}},hostAttrs:[`aria-hidden`,`true`],hostBindings:function(n,o){n&1&&yo(`mouseleave`,function(b){return o._handleMouseLeave(b)})},decls:4,vars:5,consts:[[`tooltip`,``],[1,`mdc-tooltip`,`mat-mdc-tooltip`,3,`animationend`],[1,`mat-mdc-tooltip-surface`,`mdc-tooltip__surface`]],template:function(n,o){n&1&&(et(0,`div`,1,0),Ql(`animationend`,function(b){return o._handleAnimationEnd(b)}),et(2,`div`,2),PN(3),pt()()),n&2&&(_o(o.tooltipClass),tt(`mdc-tooltip--multiline`,o._isMultiline),Pt(3),yw(o.message))},styles:[`.mat-mdc-tooltip {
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
`],encapsulation:2})})()}return i})();var hn=(()=>{class i{static ɵfac=function(t){return new(t||i)};static ɵmod=_e({type:i});static ɵinj=ge({imports:[mg,tr,gd]})}return i})();var Nn=[`sentinel`];var An=()=>[1,2,3,4,5,6,7,8];var Ke=(i,r)=>r.name;var gn=(i,r)=>r.id;function Rn(i,r){if(i&1){let e=Mh();po(0,`section`,3)(1,`mat-icon`,10),PN(2,`ac_unit`),Si(),po(3,`mat-icon`,11),PN(4,`ac_unit`),Si(),po(5,`div`)(6,`h2`,12),PN(7,`Ofertas solo por diciembre`),Si(),po(8,`p`),PN(9),Si()(),po(10,`button`,13),yo(`click`,function(){Jr(e);let n=bn();return eo(n.set(`descuentos`,n.filters().onSale?``:`1`))}),PN(11),Si()()}if(i&2){let e=bn();Pt(9),ww(`Hasta `,e.maxSale(),`% de descuento en `,e.saleCount(),` `,e.saleCount()===1?`producto`:`productos`,`.`),Pt(2),xh(` `,e.filters().onSale?`Ver todo`:`Ver ofertas`,` `)}}function Vn(i,r){if(i&1){let e=Mh();po(0,`button`,14),yo(`click`,function(){Jr(e);let n=bn(),o=hN(8);return n.set(`q`,``),eo(o.focus())}),po(1,`mat-icon`),PN(2,`close`),Si()()}}function Fn(i,r){if(i&1){let e=Mh();po(0,`div`,8)(1,`mat-icon`,5),PN(2,`cloud_off`),Si(),po(3,`h2`),PN(4,`No se pudo cargar el catálogo`),Si(),po(5,`p`),PN(6,`Revisa que `),po(7,`code`),PN(8,`public/data/db.json`),Si(),PN(9,` exista y sea un JSON válido.`),Si(),po(10,`button`,15),yo(`click`,function(){Jr(e);let n=bn();return eo(n.catalog.reload())}),PN(11,`Reintentar`),Si()()}}function Ln(i,r){i&1&&(po(0,`div`,16),bo(1,`div`,17)(2,`div`,18)(3,`div`,19),Si())}function zn(i,r){i&1&&(po(0,`div`,9),iN(1,Ln,4,0,`div`,16,oN),Si()),i&2&&(Pt(),sN(GN(0,An)))}function Bn(i,r){if(i&1){let e=Mh();po(0,`button`,37),yo(`click`,function(){Jr(e);let n=bn(2);return eo(n.set(`descuentos`,n.filters().onSale?``:`1`))}),po(1,`span`,38),PN(2),Si(),po(3,`span`,21)(4,`mat-icon`),PN(5,`sell`),Si()(),po(6,`span`),PN(7,`Descuentos`),Si()()}if(i&2){let e=bn(2);tt(`on`,e.filters().onSale),Ye$1(`aria-pressed`,!!e.filters().onSale),Pt(2),yw(e.saleCount())}}function Hn(i,r){if(i&1){let e=Mh();po(0,`button`,39),yo(`click`,function(){let n=Jr(e).$implicit,o=bn(2);return eo(o.set(`coleccion`,o.filters().collection===n.name?``:n.name))}),po(1,`span`,38),PN(2),Si(),po(3,`span`,21)(4,`img`,40),yo(`error`,function(n){Jr(e);let o=bn(2);return eo(o.useDefault(n))}),Si()(),po(5,`span`),PN(6),Si()()}if(i&2){let e=r.$implicit,t=bn(2);tt(`on`,t.filters().collection===e.name),Kl(`matTooltip`,e.name+`: `+e.count+(e.count===1?` unidad`:` unidades`)),Ye$1(`aria-pressed`,t.filters().collection===e.name),Pt(2),yw(e.count),Pt(2),Kl(`src`,t.cover(`colecciones`,e.name)),Pt(2),yw(e.name)}}function Gn(i,r){if(i&1){let e=Mh();po(0,`mat-option`,27)(1,`span`,41)(2,`img`,42),yo(`error`,function(n){Jr(e);let o=bn(2);return eo(o.useDefault(n))}),Si(),PN(3),Si()()}if(i&2){let e=r.$implicit,t=bn(2);Kl(`value`,e.name),Pt(2),Kl(`src`,t.cover(`categorias`,e.name)),Pt(),_w(` `,e.name,` (`,e.count,`)`)}}function jn(i,r){if(i&1&&(po(0,`mat-option`,27),PN(1),Si()),i&2){let e=r.$implicit;Kl(`value`,e.name),Pt(),_w(``,e.name,` (`,e.count,`)`)}}function qn(i,r){if(i&1){let e=Mh();po(0,`button`,43),yo(`click`,function(){Jr(e);let n=bn(2);return eo(n.clear())}),PN(1,`Quitar filtros`),Si()}}function Yn(i,r){if(i&1&&(po(0,`li`),Fs(`enter`),bo(1,`app-product-card`,47),Si()),i&2){let e=r.$implicit,t=r.$index;ra(`--%NS%i`,t%8),Pt(),Kl(`product`,e)(`eager`,t<4)}}function Kn(i,r){i&1&&(po(0,`div`,46,1),bo(2,`i`)(3,`i`)(4,`i`),Si())}function Wn(i,r){if(i&1&&(po(0,`ul`,44),iN(1,Yn,2,4,`li`,45,gn),Si(),gn$1(3,Kn,5,0,`div`,46)),i&2){let e=bn(2);Pt(),sN(e.shown()),Pt(2),vn$1(e.shown().length<e.results().length?3:-1)}}function Un(i,r){if(i&1&&(po(0,`li`),bo(1,`app-product-card`,51),Si()),i&2){let e=r.$implicit;Pt(),Kl(`product`,e)}}function Xn(i,r){if(i&1&&(po(0,`section`,49)(1,`h2`,50),PN(2,`También te puede interesar`),Si(),po(3,`ul`,44),iN(4,Un,2,1,`li`,null,gn),Si()()),i&2){let e=bn(3);Pt(4),sN(e.suggestions())}}function Qn(i,r){if(i&1){let e=Mh();po(0,`div`,48)(1,`mat-icon`,5),PN(2,`search_off`),Si(),po(3,`h2`),PN(4,`No hay productos con esos filtros`),Si(),po(5,`p`),PN(6,`Prueba con otra palabra o quita los filtros.`),Si(),po(7,`button`,15),yo(`click`,function(){Jr(e);let n=bn(2);return eo(n.clear())}),PN(8,`Ver todo`),Si()(),gn$1(9,Xn,6,0,`section`,49)}if(i&2){let e=bn(2);Pt(9),vn$1(e.suggestions().length?9:-1)}}function $n(i,r){if(i&1){let e=Mh();po(0,`nav`,20)(1,`button`,13),yo(`click`,function(){Jr(e);let n=bn();return eo(n.all())}),po(2,`span`,21)(3,`mat-icon`),PN(4,`apps`),Si()(),po(5,`span`),PN(6,`Todo`),Si()(),gn$1(7,Bn,8,4,`button`,22),iN(8,Hn,7,7,`button`,23,Ke),Si(),po(10,`div`,24)(11,`mat-form-field`,25)(12,`mat-label`),PN(13,`Categoría`),Si(),po(14,`mat-select`,26),yo(`selectionChange`,function(n){Jr(e);let o=bn();return eo(o.set(`categoria`,n.value))}),iN(15,Gn,4,4,`mat-option`,27,Ke),Si()(),po(17,`mat-form-field`,25)(18,`mat-label`),PN(19,`Tienda`),Si(),po(20,`mat-select`,26),yo(`selectionChange`,function(n){Jr(e);let o=bn();return eo(o.set(`tienda`,n.value))}),iN(21,jn,2,3,`mat-option`,27,Ke),Si()(),po(23,`mat-form-field`,25)(24,`mat-label`),PN(25,`Ordenar`),Si(),po(26,`mat-select`,28),yo(`selectionChange`,function(n){Jr(e);let o=bn();return eo(o.set(`orden`,n.value))}),po(27,`mat-option`,29),PN(28,`Aleatorio`),Si(),po(29,`mat-option`,30),PN(30,`Más recientes`),Si(),po(31,`mat-option`,31),PN(32,`Menor precio`),Si(),po(33,`mat-option`,32),PN(34,`Mayor precio`),Si(),po(35,`mat-option`,33),PN(36,`Nombre (A–Z)`),Si()()()(),po(37,`div`,34)(38,`p`,35),PN(39),Si(),gn$1(40,qn,2,0,`button`,36),Si(),gn$1(41,Wn,4,1)(42,Qn,10,1)}if(i&2){let e=bn();Pt(),tt(`on`,!e.filters().collection&&!e.filters().onSale),Ye$1(`aria-pressed`,!e.filters().collection&&!e.filters().onSale),Pt(6),vn$1(e.saleCount()?7:-1),Pt(),sN(e.collections()),Pt(6),Kl(`value`,e.filters().categories),Pt(),sN(e.categories()),Pt(5),Kl(`value`,e.filters().stores),Pt(),sN(e.stores()),Pt(5),Kl(`value`,e.filters().sort),Pt(13),_w(``,e.results().length,` `,e.results().length===1?`producto`:`productos`),Pt(),vn$1(e.filtered()?40:-1),Pt(),vn$1(e.results().length?41:42)}}var un=class i{catalog=f(u);router=f(Mr);q=yn();coleccion=yn();categoria=yn();tienda=yn();orden=yn();descuentos=yn();filters=Mt(()=>({q:this.q()??``,collection:this.coleccion()??``,categories:[this.categoria()??[]].flat(),stores:[this.tienda()??[]].flat(),sort:this.orden()??`aleatorio`,onSale:this.descuentos()===`1`}));results=Mt(()=>pZ(this.catalog.products(),this.filters()));suggestions=Mt(()=>this.results().length?[]:hZ(this.catalog.products(),this.filters()));collections=Mt(()=>mZ(this.catalog.products(),`collection`));categories=Mt(()=>mZ(this.catalog.products(),`category`));stores=Mt(()=>mZ(this.catalog.products(),`stores`));covers=q9(()=>({url:`data/portadas.json`,headers:{"Cache-Control":`no-cache`}}));cover(r,e){let t=this.covers.hasValue()?this.covers.value()[r]:void 0;return Object.entries(t??{}).find(([o])=>Lo(o)===Lo(e))?.[1]||`img/portada.svg`}useDefault(r){let e=r.target;e.src.endsWith(`img/portada.svg`)||(e.src=`img/portada.svg`)}filtered=Mt(()=>{let r=this.filters();return!!(r.q||r.collection||r.onSale||r.categories.length||r.stores.length)});filterKey=Mt(()=>JSON.stringify(this.filters()));visible=Mt(()=>{let r=this.catalog.paging();return r.key===this.filterKey()?r.count:25});shown=Mt(()=>this.results().slice(0,this.visible()));sentinel=g5(`sentinel`);constructor(){f(Me).set({title:bZ,description:`Llaveros, cajas sorpresa y artículos de colección de Harry Potter, One Piece, Naruto, Disney, Sanrio y más en Colombia.`,keywords:[`coleccionables`,`llaveros`,`cajas sorpresa`,`Harry Potter`,`One Piece`,`Naruto`,`Disney`,`Sanrio`,`Miniso`,`Colombia`],image:`img/compartir.png`,path:``}),io(r=>{let e=this.sentinel()?.nativeElement,t=this.visible(),n=this.filterKey();if(!e)return;let o=new IntersectionObserver(([c])=>{c.isIntersecting&&(o.disconnect(),this.catalog.paging.set({key:n,count:t+25}))},{rootMargin:`400px`});o.observe(e),r(()=>o.disconnect())})}set(r,e){this.router.navigate([],{queryParams:g(g(g({[r]:e.length?e:null},r===`coleccion`&&e.length?{descuentos:null,categoria:null,tienda:null}:{}),r===`descuentos`&&e.length?{coleccion:null}:{}),r===`categoria`||r===`tienda`?{coleccion:null,descuentos:null}:{}),queryParamsHandling:`merge`,replaceUrl:!0,scroll:`manual`})}promo=Mt(()=>(/* @__PURE__ */ new Date()).getMonth()===11&&this.saleCount()>0);maxSale=Mt(()=>Math.max(0,...this.catalog.products().filter(r=>!r.sold).map(r=>r.discount)));saleCount=Mt(()=>this.catalog.products().reduce((r,e)=>r+(e.discount>0?e.stock:0),0));all(){this.router.navigate([],{queryParams:{coleccion:null,descuentos:null},queryParamsHandling:`merge`,replaceUrl:!0,scroll:`manual`})}clear(){this.router.navigate([],{queryParams:{},replaceUrl:!0,scroll:`manual`})}static ɵfac=function(e){return new(e||i)};static ɵcmp=he({type:i,selectors:[[`app-catalog`]],viewQuery:function(e,t){e&1&&dw(t.sentinel,Nn,5),e&2&&pN()},inputs:{q:[1,`q`],coleccion:[1,`coleccion`],categoria:[1,`categoria`],tienda:[1,`tienda`],orden:[1,`orden`],descuentos:[1,`descuentos`]},decls:13,vars:4,consts:[[`search`,``],[`sentinel`,``],[1,`page`],[`aria-labelledby`,`promo-title`,1,`promo`],[`role`,`search`,1,`search`],[`aria-hidden`,`true`],[`type`,`search`,`placeholder`,`Buscar llaveros, stickers, Harry Potter…`,`aria-label`,`Buscar productos`,`autocomplete`,`off`,3,`input`,`value`],[`mat-icon-button`,``,`type`,`button`,`aria-label`,`Borrar búsqueda`],[`role`,`alert`,1,`state`],[`aria-hidden`,`true`,1,`grid`],[`aria-hidden`,`true`,1,`flake`,`a`],[`aria-hidden`,`true`,1,`flake`,`b`],[`id`,`promo-title`],[`type`,`button`,3,`click`],[`mat-icon-button`,``,`type`,`button`,`aria-label`,`Borrar búsqueda`,3,`click`],[`mat-flat-button`,``,`type`,`button`,3,`click`],[1,`ghost`],[1,`skeleton`,`image`],[1,`skeleton`,`line`],[1,`skeleton`,`line`,`short`],[`aria-label`,`Colecciones`,1,`shelf`],[1,`thumb`],[`type`,`button`,1,`sale`,3,`on`],[`type`,`button`,`matTooltipTouchGestures`,`off`,3,`on`,`matTooltip`],[1,`toolbar`],[`appearance`,`outline`,`subscriptSizing`,`dynamic`],[`multiple`,``,`placeholder`,`Todas`,3,`selectionChange`,`value`],[3,`value`],[3,`selectionChange`,`value`],[`value`,`aleatorio`],[`value`,`recientes`],[`value`,`precio-asc`],[`value`,`precio-desc`],[`value`,`nombre`],[1,`summary`],[`aria-live`,`polite`],[`mat-button`,``,`type`,`button`],[`type`,`button`,1,`sale`,3,`click`],[1,`total`],[`type`,`button`,`matTooltipTouchGestures`,`off`,3,`click`,`matTooltip`],[`alt`,``,`loading`,`lazy`,`draggable`,`false`,`referrerpolicy`,`no-referrer`,3,`error`,`src`],[1,`option`],[`alt`,``,`loading`,`lazy`,`referrerpolicy`,`no-referrer`,1,`option-cover`,3,`error`,`src`],[`mat-button`,``,`type`,`button`,3,`click`],[1,`grid`],[3,`--%NS%i`],[`role`,`status`,`aria-label`,`Cargando más productos`,1,`more`],[3,`product`,`eager`],[1,`state`],[`aria-labelledby`,`sugerencias`],[`id`,`sugerencias`,1,`suggest-title`],[3,`product`]],template:function(e,t){if(e&1){let n=Mh();po(0,`div`,2),gn$1(1,Rn,12,4,`section`,3),po(2,`h1`),PN(3,`Encuentra tu próximo favorito`),Si(),po(4,`div`,4)(5,`mat-icon`,5),PN(6,`search`),Si(),po(7,`input`,6,0),yo(`input`,function(){Jr(n);let c=hN(8);return eo(t.set(`q`,c.value))}),Si(),gn$1(9,Vn,3,0,`button`,7),Si(),gn$1(10,Fn,12,0,`div`,8)(11,zn,3,1,`div`,9)(12,$n,43,11),Si()}e&2&&(Pt(),vn$1(t.promo()?1:-1),Pt(6),Kl(`value`,t.filters().q),Pt(2),vn$1(t.filters().q?9:-1),Pt(),vn$1(t.catalog.error()?10:t.catalog.loading()?11:12))},dependencies:[we,FY,RP,kP,Ce,ht,Se,oZ,$P,Xi,dn,je,W,hn,Ye],styles:[`@charset "UTF-8";.promo[_ngcontent-%COMP%]{position:relative;overflow:hidden;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px 24px;margin-bottom:24px;padding:20px 24px;border-radius:var(--%NS%radius);color:#fff;background:linear-gradient(110deg,#9d1330,#d11a3f 55%,#b3123a);box-shadow:0 10px 30px #9d133059}.promo[_ngcontent-%COMP%] > div[_ngcontent-%COMP%]{position:relative;z-index:1}.promo[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]{margin:0;font:800 clamp(1.5rem,4.5vw,2.4rem)/1.1 var(--%NS%font-display);letter-spacing:-.01em}.promo[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{margin:6px 0 0;max-width:52ch;opacity:.92}.promo[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{position:relative;z-index:1;padding:12px 26px;border:0;border-radius:999px;cursor:pointer;background:var(--%NS%accent);color:var(--%NS%on-accent);font:800 1rem var(--%NS%font-body);transition:transform .2s var(--%NS%ease),box-shadow .2s}.promo[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover{transform:translateY(-2px);box-shadow:0 8px 20px #0000004d}.promo[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:focus-visible{outline:3px solid #fff;outline-offset:3px}.flake[_ngcontent-%COMP%]{position:absolute;color:#fff;opacity:.14;pointer-events:none}.flake.a[_ngcontent-%COMP%]{width:120px;height:120px;font-size:120px;right:140px;top:-30px}.flake.b[_ngcontent-%COMP%]{width:70px;height:70px;font-size:70px;left:46%;bottom:-18px}@media(prefers-reduced-motion:no-preference){.promo[_ngcontent-%COMP%]{animation:promo-in .6s var(--%NS%ease) both}@keyframes promo-in{0%{opacity:0;transform:translateY(-8px)}}}h1[_ngcontent-%COMP%]{font-size:clamp(1.7rem,4vw,2.6rem);font-weight:800;margin-bottom:20px}.search[_ngcontent-%COMP%]{display:flex;align-items:center;gap:12px;height:60px;padding:0 12px 0 20px;max-width:640px;background:var(--%NS%surface);border:2px solid transparent;border-radius:999px;transition:border-color .2s}.search[_ngcontent-%COMP%]:focus-within{border-color:var(--%NS%brand)}.search[_ngcontent-%COMP%] > mat-icon[_ngcontent-%COMP%]{color:var(--%NS%muted);flex:none}input[_ngcontent-%COMP%]{flex:1;min-width:0;border:0;outline:0;background:none;color:inherit;font:500 1rem var(--%NS%font-body)}input[_ngcontent-%COMP%]::-webkit-search-cancel-button{display:none}.shelf[_ngcontent-%COMP%]{display:flex;gap:14px;overflow-x:auto;overflow-y:hidden;padding:24px 16px 8px;margin-inline:-16px;scrollbar-width:none;touch-action:pan-x pan-y;overscroll-behavior-x:contain;-webkit-overflow-scrolling:touch;scroll-snap-type:x proximity;scroll-padding-inline:16px;-webkit-mask-image:linear-gradient(to right,transparent,#000 16px,#000 calc(100% - 24px),transparent);mask-image:linear-gradient(to right,transparent,#000 16px,#000 calc(100% - 24px),transparent)}.shelf[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{scroll-snap-align:start;-webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}.shelf[_ngcontent-%COMP%]   img[_ngcontent-%COMP%]{pointer-events:none;-webkit-user-drag:none}.shelf[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{flex:0 0 92px;display:flex;flex-direction:column;align-items:center;gap:8px;padding:0;border:0;background:none;cursor:pointer;color:var(--%NS%muted);font-size:.84rem;font-weight:600;line-height:1.25}.thumb[_ngcontent-%COMP%]{width:76px;height:76px;display:grid;place-items:center;overflow:hidden;border-radius:24px;background:var(--%NS%surface);color:var(--%NS%brand);border:3px solid var(--%NS%surface);transition:border-color .25s,border-radius .3s var(--%NS%ease)}.thumb[_ngcontent-%COMP%]   img[_ngcontent-%COMP%]{width:100%;height:100%;object-fit:contain;background:#fff}@media(hover:hover){.shelf[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover   .thumb[_ngcontent-%COMP%]{border-radius:38px}}.shelf[_ngcontent-%COMP%]   button.on[_ngcontent-%COMP%]{color:var(--%NS%ink)}.shelf[_ngcontent-%COMP%]   button.sale[_ngcontent-%COMP%]{color:#be123c}.shelf[_ngcontent-%COMP%]   button.sale[_ngcontent-%COMP%]   .thumb[_ngcontent-%COMP%]{background:linear-gradient(135deg,#be123c,#dc2626);border-color:transparent;color:#fff}.shelf[_ngcontent-%COMP%]   button.sale.on[_ngcontent-%COMP%]   .thumb[_ngcontent-%COMP%]{border-color:var(--%NS%ink)}.shelf[_ngcontent-%COMP%]   button.sale[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%]{width:34px;height:34px;font-size:34px}.shelf[_ngcontent-%COMP%]   button.on[_ngcontent-%COMP%]   .thumb[_ngcontent-%COMP%]{border-color:var(--%NS%brand);border-radius:38px}.toolbar[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(3,minmax(0,220px));gap:12px;margin-top:16px}mat-form-field[_ngcontent-%COMP%]{--%NS%mat-form-field-outlined-container-shape: 14px}@media(max-width:599px){.toolbar[_ngcontent-%COMP%]{grid-template-columns:1fr 1fr}.toolbar[_ngcontent-%COMP%]   mat-form-field[_ngcontent-%COMP%]:last-child{grid-column:1/-1}}.summary[_ngcontent-%COMP%]{display:flex;align-items:center;justify-content:space-between;min-height:56px;color:var(--%NS%muted)}.grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(240px,50% - 8px),1fr));gap:16px;list-style:none;margin:0;padding:0}.enter[_ngcontent-%COMP%]{animation:_ngcontent-%COMP%_rise .45s var(--%NS%ease) both;animation-delay:calc(var(--%NS%i) * 40ms)}@keyframes _ngcontent-%COMP%_rise{0%{opacity:0;transform:translateY(14px)}}.ghost[_ngcontent-%COMP%]{background:var(--%NS%surface);border-radius:var(--%NS%radius);padding:8px 8px 20px}.image[_ngcontent-%COMP%]{aspect-ratio:1;border-radius:14px}.line[_ngcontent-%COMP%]{height:14px;margin:14px 6px 0;border-radius:8px}.short[_ngcontent-%COMP%]{width:45%}.state[_ngcontent-%COMP%]{text-align:center;padding:56px 16px;color:var(--%NS%muted)}.state[_ngcontent-%COMP%] > mat-icon[_ngcontent-%COMP%]{font-size:48px;width:48px;height:48px;color:var(--%NS%brand)}.state[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]{color:var(--%NS%ink);margin-top:12px;font-size:1.3rem}.more[_ngcontent-%COMP%]{display:flex;justify-content:center;gap:8px;padding:32px}.more[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{width:10px;height:10px;border-radius:50%;background:var(--%NS%brand);animation:_ngcontent-%COMP%_bounce .6s ease-in-out infinite alternate}.more[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]:nth-child(2){animation-delay:.15s}.more[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]:nth-child(3){animation-delay:.3s}@keyframes _ngcontent-%COMP%_bounce{to{opacity:.25;translate:0 -6px}}@media(hover:hover){.shelf[_ngcontent-%COMP%]{scrollbar-width:thin}}.shelf[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{position:relative}.total[_ngcontent-%COMP%]{position:absolute;top:-6px;right:2px;z-index:1;min-width:22px;height:22px;padding:0 6px;display:grid;place-items:center;border:2px solid var(--%NS%bg);border-radius:999px;background:var(--%NS%brand-soft);color:var(--%NS%brand);font-size:.72rem;font-weight:700}.suggest-title[_ngcontent-%COMP%]{font-size:1.4rem;margin-bottom:16px}`]})};export{un as Catalog};