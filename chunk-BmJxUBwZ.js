import{c as we,r as Me}from"./chunk-DB-eAPTU.js";import{$n as he,$r as vn,A as Cw,An as bg,Ar as pd,At as Ql,B as Fq,Bn as eR,Br as rn,C as A,Cn as _r,Ct as Nr,D as Bo,Dn as ai,Dr as ot,Dt as Pq,F as Ew,Gn as fN,Gr as tg,H as Ft,Hn as et,Ht as Tr,I as Fa,It as Si,J as Gh,Jn as ge,Jr as tt,Jt as V,K as Ga,Kn as fn$1,Kr as to,Ln as de,M as De,Mn as c1,N as Do,Nr as qY,On as at,Or as pN,Ot as Q,Pn as cs,Pt as Rh,Q as Ie,Qn as hN,Qr as vd,Qt as Vy,Rr as rY,Rt as Sw,S as $n$1,Sn as _o,Sr as nr,St as Nh,T as BP,Tt as P,U as G,Un as eu,V as Fs,Vn as ee,Wn as f,Wr as ta,Wt as UP,Xn as gn$1,Xt as Ve,Yn as gg,Z as IZ,_i as z,_r as mw,_t as MZ,ai as wr,b as u,bn as _e,br as na,ci as xZ,cn as Z,dt as LZ,ei as vt,en as Wa,er as ho,fn as Zi,g as nn,gi as yo,gr as mZ,hi as yn$1,hr as m1,ii as wo,in as XP,it as Jl,j as DN,jn as bn$1,jt as Qm,kn as b,kt as Qe,ln as ZD,lr as ko,lt as Kt,mi as yg,mn as Zt,mr as lw,n as F,nt as JC,o as Qt,oi as x,or as id,p as he$1,pi as yd,pr as ls,pt as Lt,q as Ge,qn as g,qr as tr,si as x5,sn as Ye$1,ti as wN,tn as Wi,tr as ht,ui as xr,ur as kt,vi as za,vt as Mi,w as AC,wt as OZ,x as $N,xr as no,xt as Ne,yt as Mt,z as Fo,zr as ra,zt as T}from"./main-HLWTTBYF.js";import{a as Se,c as ar,d as oe,h as xt,i as Ne$1,l as ht$1,o as Xi,p as rt,r as Me$1,t as Ce,u as ke}from"./chunk-BSrwqiOr.js";import"./chunk-SEiNyfm5.js";var ze=new b(`MAT_OPTION_PARENT_COMPONENT`);var Be=new b(`MatOptgroup`);var Fe=class{source;isUserInput;constructor(r,e=!1){this.source=r,this.isUserInput=e}};var W=(()=>{class i{_element=f(G);_changeDetectorRef=f(Kt);_parent=f(ze,{optional:!0});group=f(Be,{optional:!0});_signalDisableRipple=!1;_selected=!1;_active=!1;_mostRecentViewValue=``;get multiple(){return this._parent&&this._parent.multiple}get selected(){return this._selected}value;id=f(Fo).getId(`mat-option-`);get disabled(){return this.group&&this.group.disabled||this._disabled()}set disabled(e){this._disabled.set(e)}_disabled=P(!1);get disableRipple(){return this._signalDisableRipple?this._parent.disableRipple():!!this._parent?.disableRipple}get hideSingleSelectionIndicator(){return!!(this._parent&&this._parent.hideSingleSelectionIndicator)}onSelectionChange=new Z;_text;_stateChanges=new T;constructor(){let e=f(vt);e.load(pd),e.load(Fa),this._signalDisableRipple=!!this._parent&&fn$1(this._parent.disableRipple)}get active(){return this._active}get viewValue(){return(this._text?.nativeElement.textContent||``).trim()}select(e=!0){this._selected||(this._selected=!0,this._changeDetectorRef.markForCheck(),e&&this._emitSelectionChangeEvent())}deselect(e=!0){this._selected&&(this._selected=!1,this._changeDetectorRef.markForCheck(),e&&this._emitSelectionChangeEvent())}focus(e,t){let n=this._getHostElement();typeof n.focus==`function`&&n.focus(t)}setActiveStyles(){this._active||(this._active=!0,this._changeDetectorRef.markForCheck())}setInactiveStyles(){this._active&&(this._active=!1,this._changeDetectorRef.markForCheck())}getLabel(){return this.viewValue}_handleKeydown(e){(e.keyCode===13||e.keyCode===32)&&!Wi(e)&&(this._selectViaInteraction(),e.preventDefault())}_selectViaInteraction(){this.disabled||(this._selected=this.multiple?!this._selected:!0,this._changeDetectorRef.markForCheck(),this._emitSelectionChangeEvent(!0))}_getTabIndex(){return this.disabled?`-1`:`0`}_getHostElement(){return this._element.nativeElement}ngAfterViewChecked(){if(this._selected){let e=this.viewValue;e!==this._mostRecentViewValue&&(this._mostRecentViewValue&&this._stateChanges.next(),this._mostRecentViewValue=e)}}ngOnDestroy(){this._stateChanges.complete()}_emitSelectionChangeEvent(e=!1){this.onSelectionChange.emit(new Fe(this,e))}static ɵfac=function(t){return new(t||i)};static ɵcmp=(function(){let e=[`text`],t=[[[`mat-icon`]],`*`],n=[`mat-icon`,`*`];function l(g,P){if(g&1&&yo(0,`mat-pseudo-checkbox`,1),g&2){let u=bn$1();Ql(`disabled`,u.disabled)(`state`,u.selected?`checked`:`unchecked`)}}function m(g,P){if(g&1&&yo(0,`mat-pseudo-checkbox`,3),g&2){let u=bn$1();Ql(`disabled`,u.disabled)}}function b(g,P){if(g&1&&(ho(0,`span`,4),$N(1),Si()),g&2){let u=bn$1();Ft(),Rh(`(`,u.group.label,`)`)}}return he({type:i,selectors:[[`mat-option`]],viewQuery:function(P,u){if(P&1&&na(e,7),P&2){let f;_r(f=wr())&&(u._text=f.first)}},hostAttrs:[`role`,`option`,1,`mat-mdc-option`,`mdc-list-item`],hostVars:11,hostBindings:function(P,u){P&1&&_o(`click`,function(){return u._selectViaInteraction()})(`keydown`,function(S){return u._handleKeydown(S)}),P&2&&(Jl(`id`,u.id),Ye$1(`aria-selected`,u.selected)(`aria-disabled`,u.disabled.toString()),tt(`mdc-list-item--selected`,u.selected)(`mat-mdc-option-multiple`,u.multiple)(`mat-mdc-option-active`,u.active)(`mdc-list-item--disabled`,u.disabled))},inputs:{value:`value`,id:`id`,disabled:[2,`disabled`,`disabled`,Q]},outputs:{onSelectionChange:`onSelectionChange`},exportAs:[`matOption`],ngContentSelectors:n,decls:8,vars:5,consts:[[`text`,``],[`aria-hidden`,`true`,1,`mat-mdc-option-pseudo-checkbox`,3,`disabled`,`state`],[1,`mdc-list-item__primary-text`],[`state`,`checked`,`aria-hidden`,`true`,`appearance`,`minimal`,1,`mat-mdc-option-pseudo-checkbox`,3,`disabled`],[1,`cdk-visually-hidden`],[`aria-hidden`,`true`,`mat-ripple`,``,1,`mat-mdc-option-ripple`,`mat-focus-indicator`,3,`matRippleTrigger`,`matRippleDisabled`]],template:function(P,u){P&1&&(Lt(t),gn$1(0,l,1,2,`mat-pseudo-checkbox`,1),Ve(1),ho(2,`span`,2,0),Ve(4,1),Si(),gn$1(5,m,1,1,`mat-pseudo-checkbox`,3),gn$1(6,b,2,1,`span`,4),yo(7,`div`,5)),P&2&&(vn(u.multiple?0:-1),Ft(5),vn(!u.multiple&&u.selected&&!u.hideSingleSelectionIndicator?5:-1),Ft(),vn(u.group&&u.group._inert?6:-1),Ft(),Ql(`matRippleTrigger`,u._getHostElement())(`matRippleDisabled`,u.disabled||u.disableRipple))},dependencies:[ar,AC],styles:[`.mat-mdc-option {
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
`],encapsulation:2})})()}return i})();function dn(i,r,e){if(e.length){let t=r.toArray(),n=e.toArray(),l=0;for(let m=0;m<i+1;m++)t[m].group&&t[m].group===n[l]&&l++;return l}return 0}function mn(i,r,e,t){return i<e?i:i+r>e+t?Math.max(0,i-t+r):e}var wn=new b(`mat-select-scroll-strategy`,{providedIn:`root`,factory:()=>{let i=f(V);return()=>za(i)}});var Mn=new b(`MAT_SELECT_CONFIG`);var On=new b(`MatSelectTrigger`);var He=class{source;value;constructor(r,e){this.source=r,this.value=e}};var je=(()=>{class i{_viewportRuler=f(Nr);_changeDetectorRef=f(Kt);_elementRef=f(G);_dir=f(Tr,{optional:!0});_idGenerator=f(Fo);_renderer=f(Qe);_parentFormField=f(Me$1,{optional:!0});ngControl=f(F,{self:!0,optional:!0});_liveAnnouncer=f(Fq);_defaultOptions=f(Mn,{optional:!0});_animationsDisabled=tr();_popoverLocation;_initialized=new T;_cleanupDetach;options;optionGroups;customTrigger;_positions=[{originX:`start`,originY:`bottom`,overlayX:`start`,overlayY:`top`},{originX:`end`,originY:`bottom`,overlayX:`end`,overlayY:`top`},{originX:`start`,originY:`top`,overlayX:`start`,overlayY:`bottom`,panelClass:`mat-mdc-select-panel-above`},{originX:`end`,originY:`top`,overlayX:`end`,overlayY:`bottom`,panelClass:`mat-mdc-select-panel-above`}];_scrollOptionIntoView(e){let t=this.options.toArray()[e];if(t){let n=this.panel.nativeElement,l=dn(e,this.options,this.optionGroups),m=t._getHostElement();e===0&&l===1?n.scrollTop=0:n.scrollTop=mn(m.offsetTop,m.offsetHeight,n.scrollTop,n.offsetHeight)}}_positioningSettled(){this._scrollOptionIntoView(this._keyManager.activeItemIndex||0)}_getChangeEvent(e){return new He(this,e)}_scrollStrategyFactory=f(wn);_panelOpen=!1;_compareWith=(e,t)=>e===t;_uid=this._idGenerator.getId(`mat-select-`);_triggerAriaLabelledBy=null;_previousControl;_destroy=new T;_errorStateTracker;stateChanges=new T;disableAutomaticLabeling=!0;userAriaDescribedBy;_selectionModel;_keyManager;_preferredOverlayOrigin;_overlayWidth;_onChange=()=>{};_onTouched=()=>{};_valueId=this._idGenerator.getId(`mat-select-value-`);_scrollStrategy;_overlayPanelClass=this._defaultOptions?.overlayPanelClass||``;get focused(){return this._focused||this._panelOpen}_focused=!1;controlType=`mat-select`;trigger;panel;_overlayDir;panelClass;disabled=!1;get disableRipple(){return this._disableRipple()}set disableRipple(e){this._disableRipple.set(e)}_disableRipple=P(!1);tabIndex=0;get hideSingleSelectionIndicator(){return this._hideSingleSelectionIndicator}set hideSingleSelectionIndicator(e){this._hideSingleSelectionIndicator=e,this._syncParentProperties()}_hideSingleSelectionIndicator=this._defaultOptions?.hideSingleSelectionIndicator??!1;get placeholder(){return this._placeholder}set placeholder(e){this._placeholder=e,this.stateChanges.next()}_placeholder;get required(){return this._required??this.ngControl?.control?.hasValidator(he$1.required)??!1}set required(e){this._required=e,this.stateChanges.next()}_required;get multiple(){return this._multiple}set multiple(e){this._selectionModel,this._multiple=e}_multiple=!1;disableOptionCentering=this._defaultOptions?.disableOptionCentering??!1;get compareWith(){return this._compareWith}set compareWith(e){this._compareWith=e,this._selectionModel&&this._initializeSelection()}get value(){return this._value}set value(e){this._assignValue(e)&&this._onChange(e)}_value;ariaLabel=``;ariaLabelledby;get errorStateMatcher(){return this._errorStateTracker.matcher}set errorStateMatcher(e){this._errorStateTracker.matcher=e}typeaheadDebounceInterval;sortComparator;get id(){return this._id}set id(e){this._id=e||this._uid,this.stateChanges.next()}_id;get errorState(){return this._errorStateTracker.errorState}set errorState(e){this._errorStateTracker.errorState=e}panelWidth=this._defaultOptions&&typeof this._defaultOptions.panelWidth<`u`?this._defaultOptions.panelWidth:`auto`;canSelectNullableOptions=this._defaultOptions?.canSelectNullableOptions??!1;optionSelectionChanges=cs(()=>{let e=this.options;return e?e.changes.pipe(rn(e),Ne(()=>ls(...e.map(t=>t.onSelectionChange)))):this._initialized.pipe(Ne(()=>this.optionSelectionChanges))});openedChange=new Z;_openedStream=this.openedChange.pipe(de(e=>e),z(()=>{}));_closedStream=this.openedChange.pipe(de(e=>!e),z(()=>{}));selectionChange=new Z;valueChange=new Z;constructor(){let e=f(xt),t=f(Qt,{optional:!0}),n=f(nn,{optional:!0}),l=f(new Mi(`tabindex`),{optional:!0}),m=f(bg,{optional:!0}),b=f(rt,{optional:!0,self:!0});this.ngControl&&(this.ngControl.valueAccessor=this),this._defaultOptions?.typeaheadDebounceInterval!=null&&(this.typeaheadDebounceInterval=this._defaultOptions.typeaheadDebounceInterval),this._errorStateTracker=new oe(e,b||this.ngControl,n,t,this.stateChanges),this._scrollStrategy=this._scrollStrategyFactory(),this.tabIndex=l==null?0:parseInt(l)||0,this._popoverLocation=m?.usePopover===!1?null:`inline`,this.id=this.id}ngOnInit(){this._selectionModel=new ke(this.multiple),this.stateChanges.next(),this._viewportRuler.change().pipe(kt(this._destroy)).subscribe(()=>{this.panelOpen&&(this._overlayWidth=this._getOverlayWidth(this._preferredOverlayOrigin),this._changeDetectorRef.detectChanges())})}ngAfterContentInit(){this._initialized.next(),this._initialized.complete(),this._initKeyManager(),this._selectionModel.changed.pipe(kt(this._destroy)).subscribe(e=>{e.added.forEach(t=>t.select()),e.removed.forEach(t=>t.deselect())}),this.options.changes.pipe(rn(null),kt(this._destroy)).subscribe(()=>{this._resetOptions(),this._initializeSelection()})}ngDoCheck(){let e=this._getTriggerAriaLabelledby(),t=this.ngControl;if(e!==this._triggerAriaLabelledBy){let n=this._elementRef.nativeElement;this._triggerAriaLabelledBy=e,e?n.setAttribute(`aria-labelledby`,e):n.removeAttribute(`aria-labelledby`)}t&&(this._previousControl!==t.control&&(this._previousControl!==void 0&&t.disabled!==null&&t.disabled!==this.disabled&&(this.disabled=t.disabled),this._previousControl=t.control),this.updateErrorState())}ngOnChanges(e){(e.disabled||e.userAriaDescribedBy)&&this.stateChanges.next(),e.typeaheadDebounceInterval&&this._keyManager&&this._keyManager.withTypeAhead(this.typeaheadDebounceInterval),e.panelClass&&this.panelClass instanceof Set&&(this.panelClass=Array.from(this.panelClass))}ngOnDestroy(){this._cleanupDetach?.(),this._keyManager?.destroy(),this._destroy.next(),this._destroy.complete(),this.stateChanges.complete()}toggle(){this.panelOpen?this.close():this.open()}open(){this._canOpen()&&(this._parentFormField&&(this._preferredOverlayOrigin=this._parentFormField.getConnectedOverlayOrigin()),this._cleanupDetach?.(),this._overlayWidth=this._getOverlayWidth(this._preferredOverlayOrigin),this._panelOpen=!0,this._overlayDir.positionChange.pipe(at(1)).subscribe(()=>{this._changeDetectorRef.detectChanges(),this._positioningSettled()}),this._overlayDir.attachOverlay(),this._keyManager.withHorizontalOrientation(null),this._highlightCorrectOption(),this._changeDetectorRef.markForCheck(),this.stateChanges.next(),Promise.resolve().then(()=>this.openedChange.emit(!0)))}close(){this._panelOpen&&(this._panelOpen=!1,this._exitAndDetach(),this._keyManager.withHorizontalOrientation(this._isRtl()?`rtl`:`ltr`),this._changeDetectorRef.markForCheck(),this._onTouched(),this.stateChanges.next(),Promise.resolve().then(()=>this.openedChange.emit(!1)))}_exitAndDetach(){if(this._animationsDisabled||!this.panel){this._detachOverlay();return}this._cleanupDetach?.(),this._cleanupDetach=()=>{t(),clearTimeout(n),this._cleanupDetach=void 0};let e=this.panel.nativeElement,t=this._renderer.listen(e,`animationend`,l=>{l.animationName===`_mat-select-exit`&&(this._cleanupDetach?.(),this._detachOverlay())}),n=setTimeout(()=>{this._cleanupDetach?.(),this._detachOverlay()},200);e.classList.add(`mat-select-panel-exit`)}_detachOverlay(){this._overlayDir.detachOverlay(),this._changeDetectorRef.markForCheck()}writeValue(e){this._assignValue(e)}registerOnChange(e){this._onChange=e}registerOnTouched(e){this._onTouched=e}setDisabledState(e){this.disabled=e,this._changeDetectorRef.markForCheck(),this.stateChanges.next()}get panelOpen(){return this._panelOpen}get selected(){return this.multiple?this._selectionModel?.selected||[]:this._selectionModel?.selected[0]}get triggerValue(){if(this.empty)return``;if(this._multiple){let e=this._selectionModel.selected.map(t=>t.viewValue);return this._isRtl()&&e.reverse(),e.join(`, `)}return this._selectionModel.selected[0].viewValue}updateErrorState(){this._errorStateTracker.updateErrorState()}_isRtl(){return this._dir?this._dir.value===`rtl`:!1}_handleKeydown(e){this.disabled||(this.panelOpen?this._handleOpenKeydown(e):this._handleClosedKeydown(e))}_handleClosedKeydown(e){let t=e.keyCode,n=t===40||t===38||t===37||t===39,l=t===13||t===32,m=this._keyManager;if(!m.isTyping()&&l&&!Wi(e)||(this.multiple||e.altKey)&&n)e.preventDefault(),this.open();else if(!this.multiple){let b=this.selected;m.onKeydown(e);let g=this.selected;g&&b!==g&&this._liveAnnouncer.announce(g.viewValue,1e4)}}_handleOpenKeydown(e){let t=this._keyManager,n=e.keyCode,l=n===40||n===38,m=t.isTyping();if(l&&e.altKey)e.preventDefault(),this.close();else if(!m&&(n===13||n===32)&&t.activeItem&&!Wi(e))e.preventDefault(),t.activeItem._selectViaInteraction();else if(!m&&this._multiple&&n===65&&e.ctrlKey){e.preventDefault();let b=this.options.some(g=>!g.disabled&&!g.selected);this.options.forEach(g=>{g.disabled||(b?g.select():g.deselect())})}else{let b=t.activeItemIndex;t.onKeydown(e),this._multiple&&l&&e.shiftKey&&t.activeItem&&t.activeItemIndex!==b&&t.activeItem._selectViaInteraction()}}_handleOverlayKeydown(e){e.keyCode===27&&!Wi(e)&&(e.preventDefault(),this.close())}_onFocus(){this.disabled||(this._focused=!0,this.stateChanges.next())}_onBlur(){this._focused=!1,this._keyManager?.cancelTypeahead(),!this.disabled&&!this.panelOpen&&(this._onTouched(),this._changeDetectorRef.markForCheck(),this.stateChanges.next())}get empty(){return!this._selectionModel||this._selectionModel.isEmpty()}_initializeSelection(){Promise.resolve().then(()=>{this.ngControl&&(this._value=this.ngControl.value),this._setSelectionByValue(this._value),this.stateChanges.next()})}_setSelectionByValue(e){if(this.options.forEach(t=>t.setInactiveStyles()),this._selectionModel.clear(),this.multiple&&e)e.forEach(t=>this._selectOptionByValue(t)),this._sortValues();else{let t=this._selectOptionByValue(e);t?this._keyManager.updateActiveItem(t):this.panelOpen||this._keyManager.updateActiveItem(-1)}this._changeDetectorRef.markForCheck()}_selectOptionByValue(e){let t=this.options.find(n=>{if(this._selectionModel.isSelected(n))return!1;try{return(n.value!=null||this.canSelectNullableOptions)&&this._compareWith(n.value,e)}catch{return!1}});return t&&this._selectionModel.select(t),t}_assignValue(e){return e!==this._value||this._multiple&&Array.isArray(e)?(this.options&&this._setSelectionByValue(e),this._value=e,!0):!1}_skipPredicate=e=>this.panelOpen?!1:e.disabled;_getOverlayWidth(e){return this.panelWidth===`auto`?(e instanceof gg?e.elementRef:e||this._elementRef).nativeElement.getBoundingClientRect().width:this.panelWidth===null?``:this.panelWidth}_syncParentProperties(){if(this.options)for(let e of this.options)e._changeDetectorRef.markForCheck()}_initKeyManager(){this._keyManager=new tg(this.options).withTypeAhead(this.typeaheadDebounceInterval).withVerticalOrientation().withHorizontalOrientation(this._isRtl()?`rtl`:`ltr`).withHomeAndEnd().withPageUpDown().withAllowedModifierKeys([`shiftKey`]).skipPredicate(this._skipPredicate),this._keyManager.tabOut.subscribe(()=>{this.panelOpen&&(!this.multiple&&this._keyManager.activeItem&&this._keyManager.activeItem._selectViaInteraction(),this.focus(),this.close())}),this._keyManager.change.subscribe(()=>{this._panelOpen&&this.panel?this._scrollOptionIntoView(this._keyManager.activeItemIndex||0):!this._panelOpen&&!this.multiple&&this._keyManager.activeItem&&this._keyManager.activeItem._selectViaInteraction()})}_resetOptions(){let e=ls(this.options.changes,this._destroy);this.optionSelectionChanges.pipe(kt(e)).subscribe(t=>{this._onSelect(t.source,t.isUserInput),t.isUserInput&&!this.multiple&&this._panelOpen&&(this.close(),this.focus())}),ls(...this.options.map(t=>t._stateChanges)).pipe(kt(e)).subscribe(()=>{this._changeDetectorRef.detectChanges(),this.stateChanges.next()})}_onSelect(e,t){let n=this._selectionModel.isSelected(e);!this.canSelectNullableOptions&&e.value==null&&!this._multiple?(e.deselect(),this._selectionModel.clear(),this.value!=null&&this._propagateChanges(e.value)):(n!==e.selected&&(e.selected?this._selectionModel.select(e):this._selectionModel.deselect(e)),t&&this._keyManager.setActiveItem(e),this.multiple&&(this._sortValues(),t&&this.focus())),n!==this._selectionModel.isSelected(e)&&this._propagateChanges(),this.stateChanges.next()}_sortValues(){if(this.multiple){let e=this.options.toArray();this._selectionModel.sort((t,n)=>this.sortComparator?this.sortComparator(t,n,e):e.indexOf(t)-e.indexOf(n)),this.stateChanges.next()}}_propagateChanges(e){let t;this.multiple?t=this.selected.map(n=>n.value):t=this.selected?this.selected.value:e,this._value=t,this.valueChange.emit(t),this._onChange(t),this.selectionChange.emit(this._getChangeEvent(t)),this._changeDetectorRef.markForCheck()}_highlightCorrectOption(){if(this._keyManager)if(this.empty){let e=-1;for(let t=0;t<this.options.length;t++)if(!this.options.get(t).disabled){e=t;break}this._keyManager.setActiveItem(e)}else this._keyManager.setActiveItem(this._selectionModel.selected[0])}_canOpen(){return!this._panelOpen&&!this.disabled&&this.options?.length>0&&!!this._overlayDir}focus(e){this._elementRef.nativeElement.focus(e)}_getPanelAriaLabelledby(){if(this.ariaLabel)return null;let e=this._parentFormField?.getLabelId()||null,t=e?e+` `:``;return this.ariaLabelledby?t+this.ariaLabelledby:e}_getAriaActiveDescendant(){return this.panelOpen&&this._keyManager&&this._keyManager.activeItem?this._keyManager.activeItem.id:null}_getTriggerAriaLabelledby(){if(this.ariaLabel)return null;let e=this._parentFormField?.getLabelId()||``;return this.ariaLabelledby&&(e+=` `+this.ariaLabelledby),e||(e=this._valueId),e}get describedByIds(){return this._elementRef.nativeElement.getAttribute(`aria-describedby`)?.split(` `)||[]}setDescribedByIds(e){let t=this._elementRef.nativeElement;e.length?t.setAttribute(`aria-describedby`,e.join(` `)):t.removeAttribute(`aria-describedby`)}onContainerClick(e){let t=ot(e);t&&(t.tagName===`MAT-OPTION`||t.classList.contains(`cdk-overlay-backdrop`)||t.closest(`.mat-mdc-select-panel`))||(this.focus(),this.open())}get shouldLabelFloat(){return this.panelOpen||!this.empty||this.focused&&!!this.placeholder}static ɵfac=function(t){return new(t||i)};static ɵcmp=(function(){let e=[`trigger`],t=[`panel`],n=[[[`mat-select-trigger`]],`*`],l=[`mat-select-trigger`,`*`];function m(f,S){if(f&1&&(ho(0,`span`,4),$N(1),Si()),f&2){let c=bn$1();Ft(),Ew(c.placeholder)}}function b(f,S){f&1&&Ve(0)}function g(f,S){if(f&1&&(ho(0,`span`,11),$N(1),Si()),f&2){let c=bn$1(2);Ft(),Ew(c.triggerValue)}}function P(f,S){if(f&1&&(ho(0,`span`,5),gn$1(1,b,1,0)(2,g,2,1,`span`,11),Si()),f&2){let c=bn$1();Ft(),vn(c.customTrigger?1:2)}}function u(f,S){if(f&1){let c=Nh();ho(0,`div`,12,1),_o(`keydown`,function(D){to(c);let vn=bn$1();return no(vn._handleKeydown(D))}),Ve(2,1),Si()}if(f&2){let c=bn$1();wo(c.panelClass),tt(`mat-select-panel-animations-enabled`,!c._animationsDisabled)(`mat-primary`,c._parentFormField?.color===`primary`)(`mat-accent`,c._parentFormField?.color===`accent`)(`mat-warn`,c._parentFormField?.color===`warn`)(`mat-undefined`,!c._parentFormField?.color),Ye$1(`id`,c.id+`-panel`)(`aria-multiselectable`,c.multiple)(`aria-label`,c.ariaLabel||null)(`aria-labelledby`,c._getPanelAriaLabelledby())}}return he({type:i,selectors:[[`mat-select`]],contentQueries:function(S,c,y){if(S&1&&ta(y,On,5)(y,W,5)(y,Be,5),S&2){let D;_r(D=wr())&&(c.customTrigger=D.first),_r(D=wr())&&(c.options=D),_r(D=wr())&&(c.optionGroups=D)}},viewQuery:function(S,c){if(S&1&&na(e,5)(t,5)(m1,5),S&2){let y;_r(y=wr())&&(c.trigger=y.first),_r(y=wr())&&(c.panel=y.first),_r(y=wr())&&(c._overlayDir=y.first)}},hostAttrs:[`role`,`combobox`,`aria-haspopup`,`listbox`,1,`mat-mdc-select`],hostVars:21,hostBindings:function(S,c){S&1&&_o(`keydown`,function(D){return c._handleKeydown(D)})(`focus`,function(){return c._onFocus()})(`blur`,function(){return c._onBlur()}),S&2&&(Ye$1(`id`,c.id)(`tabindex`,c.disabled?-1:c.tabIndex)(`aria-controls`,c.panelOpen?c.id+`-panel`:null)(`aria-expanded`,c.panelOpen)(`aria-label`,c.ariaLabel||null)(`aria-required`,c.required.toString())(`aria-disabled`,c.disabled.toString())(`aria-invalid`,c.errorState)(`aria-activedescendant`,c._getAriaActiveDescendant()),tt(`mat-mdc-select-disabled`,c.disabled)(`mat-mdc-select-invalid`,c.errorState)(`mat-mdc-select-required`,c.required)(`mat-mdc-select-empty`,c.empty)(`mat-mdc-select-multiple`,c.multiple)(`mat-select-open`,c.panelOpen))},inputs:{userAriaDescribedBy:[0,`aria-describedby`,`userAriaDescribedBy`],panelClass:`panelClass`,disabled:[2,`disabled`,`disabled`,Q],disableRipple:[2,`disableRipple`,`disableRipple`,Q],tabIndex:[2,`tabIndex`,`tabIndex`,f=>f==null?0:Gh(f)],hideSingleSelectionIndicator:[2,`hideSingleSelectionIndicator`,`hideSingleSelectionIndicator`,Q],placeholder:`placeholder`,required:[2,`required`,`required`,Q],multiple:[2,`multiple`,`multiple`,Q],disableOptionCentering:[2,`disableOptionCentering`,`disableOptionCentering`,Q],compareWith:`compareWith`,value:`value`,ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`],errorStateMatcher:`errorStateMatcher`,typeaheadDebounceInterval:[2,`typeaheadDebounceInterval`,`typeaheadDebounceInterval`,Gh],sortComparator:`sortComparator`,id:`id`,panelWidth:`panelWidth`,canSelectNullableOptions:[2,`canSelectNullableOptions`,`canSelectNullableOptions`,Q]},outputs:{openedChange:`openedChange`,_openedStream:`opened`,_closedStream:`closed`,selectionChange:`selectionChange`,valueChange:`valueChange`},exportAs:[`matSelect`],features:[Do([{provide:Ne$1,useExisting:i},{provide:ze,useExisting:i}]),Zt],ngContentSelectors:l,decls:11,vars:10,consts:[[`fallbackOverlayOrigin`,`cdkOverlayOrigin`,`trigger`,``],[`panel`,``],[`cdk-overlay-origin`,``,1,`mat-mdc-select-trigger`,3,`click`],[1,`mat-mdc-select-value`],[1,`mat-mdc-select-placeholder`,`mat-mdc-select-min-line`],[1,`mat-mdc-select-value-text`],[1,`mat-mdc-select-arrow-wrapper`],[1,`mat-mdc-select-arrow`],[`viewBox`,`0 0 24 24`,`width`,`24px`,`height`,`24px`,`focusable`,`false`,`aria-hidden`,`true`],[`d`,`M7 10l5 5 5-5z`],[`cdk-connected-overlay`,``,`cdkConnectedOverlayHasBackdrop`,``,`cdkConnectedOverlayBackdropClass`,`cdk-overlay-transparent-backdrop`,3,`detach`,`backdropClick`,`overlayKeydown`,`cdkConnectedOverlayDisableClose`,`cdkConnectedOverlayPanelClass`,`cdkConnectedOverlayScrollStrategy`,`cdkConnectedOverlayOrigin`,`cdkConnectedOverlayPositions`,`cdkConnectedOverlayWidth`,`cdkConnectedOverlayFlexibleDimensions`,`cdkConnectedOverlayUsePopover`],[1,`mat-mdc-select-min-line`],[`role`,`listbox`,`tabindex`,`-1`,1,`mat-mdc-select-panel`,`mdc-menu-surface`,`mdc-menu-surface--open`,3,`keydown`]],template:function(S,c){if(S&1&&(Lt(n),ho(0,`div`,2,0),_o(`click`,function(){return c.open()}),ho(3,`div`,3),gn$1(4,m,2,1,`span`,4)(5,P,3,1,`span`,5),Si(),ho(6,`div`,6)(7,`div`,7),ai(),ho(8,`svg`,8),yo(9,`path`,9),Si()()()(),lw(10,u,3,16,`ng-template`,10),_o(`detach`,function(){return c.close()})(`backdropClick`,function(){return c.close()})(`overlayKeydown`,function(D){return c._handleOverlayKeydown(D)})),S&2){let y=DN(1);Ft(3),Ye$1(`id`,c._valueId),Ft(),vn(c.empty?4:5),Ft(6),Ql(`cdkConnectedOverlayDisableClose`,!0)(`cdkConnectedOverlayPanelClass`,c._overlayPanelClass)(`cdkConnectedOverlayScrollStrategy`,c._scrollStrategy)(`cdkConnectedOverlayOrigin`,c._preferredOverlayOrigin||y)(`cdkConnectedOverlayPositions`,c._positions)(`cdkConnectedOverlayWidth`,c._overlayWidth)(`cdkConnectedOverlayFlexibleDimensions`,!0)(`cdkConnectedOverlayUsePopover`,c._popoverLocation)}},dependencies:[gg,m1],styles:[`@keyframes _mat-select-enter {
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
`],encapsulation:2})})()}return i})();var qe=(()=>{class i{static ɵfac=function(t){return new(t||i)};static ɵmod=_e({type:i});static ɵinj=ge({imports:[W,nr]})}return i})();var un=(()=>{class i{static ɵfac=function(t){return new(t||i)};static ɵmod=_e({type:i});static ɵinj=ge({imports:[yg,qe,nr,yd,Ce,qe]})}return i})();var Tn=20;var Pn=new b(`mat-tooltip-scroll-strategy`,{providedIn:`root`,factory:()=>{let i=f(V);return()=>za(i,{scrollThrottle:Tn})}});var En=new b(`mat-tooltip-default-options`,{providedIn:`root`,factory:()=>({showDelay:0,hideDelay:0,touchendHideDelay:1500})});var gn=`tooltip-panel`;var In={passive:!0};var Dn=8;var Nn=8;var An=24;var Rn=200;var Ye=(()=>{class i{_elementRef=f(G);_ngZone=f(A);_platform=f(De);_ariaDescriber=f(Pq);_focusMonitor=f(ko);_dir=f(Tr);_injector=f(V);_viewContainerRef=f(Ge);_mediaMatcher=f(id);_document=f(x);_renderer=f(Qe);_animationsDisabled=tr();_defaultOptions=f(En,{optional:!0});_overlayRef=null;_tooltipInstance=null;_overlayPanelClass;_portal;_position=`below`;_positionAtOrigin=!1;_disabled=!1;_tooltipClass;_viewInitialized=!1;_pointerExitEventsInitialized=!1;_tooltipComponent=fn;_viewportMargin=8;_currentPosition;_cssClassPrefix=`mat-mdc`;_ariaDescriptionPending=!1;_dirSubscribed=!1;get position(){return this._position}set position(e){e!==this._position&&(this._position=e,this._overlayRef&&(this._updatePosition(this._overlayRef),this._tooltipInstance?.show(0),this._overlayRef.updatePosition()))}get positionAtOrigin(){return this._positionAtOrigin}set positionAtOrigin(e){this._positionAtOrigin=rY(e),this._detach(),this._overlayRef=null}get disabled(){return this._disabled}set disabled(e){let t=rY(e);this._disabled!==t&&(this._disabled=t,t?this.hide(0):this._setupPointerEnterEventsIfNeeded(),this._syncAriaDescription(this.message))}get showDelay(){return this._showDelay}set showDelay(e){this._showDelay=Qm(e)}_showDelay;get hideDelay(){return this._hideDelay}set hideDelay(e){this._hideDelay=Qm(e),this._tooltipInstance&&(this._tooltipInstance._mouseLeaveHideDelay=this._hideDelay)}_hideDelay;touchGestures=`auto`;get message(){return this._message}set message(e){let t=this._message;this._message=e!=null?String(e).trim():``,!this._message&&this._isTooltipVisible()?this.hide(0):(this._setupPointerEnterEventsIfNeeded(),this._updateTooltipMessage()),this._syncAriaDescription(t)}_message=``;get tooltipClass(){return this._tooltipClass}set tooltipClass(e){this._tooltipClass=e,this._tooltipInstance&&this._setTooltipClass(this._tooltipClass)}_eventCleanups=[];_touchstartTimeout=null;_destroyed=new T;_isDestroyed=!1;constructor(){let e=this._defaultOptions;e&&(this._showDelay=e.showDelay,this._hideDelay=e.hideDelay,e.position&&(this.position=e.position),e.positionAtOrigin&&(this.positionAtOrigin=e.positionAtOrigin),e.touchGestures&&(this.touchGestures=e.touchGestures),e.tooltipClass&&(this.tooltipClass=e.tooltipClass)),this._viewportMargin=Dn}ngAfterViewInit(){this._viewInitialized=!0,this._setupPointerEnterEventsIfNeeded(),this._focusMonitor.monitor(this._elementRef).pipe(kt(this._destroyed)).subscribe(e=>{e?e===`keyboard`&&this._ngZone.run(()=>this.show()):this._ngZone.run(()=>this.hide(0))})}ngOnDestroy(){let e=this._elementRef.nativeElement;this._touchstartTimeout&&clearTimeout(this._touchstartTimeout),this._overlayRef&&(this._overlayRef.dispose(),this._tooltipInstance=null),this._eventCleanups.forEach(t=>t()),this._eventCleanups.length=0,this._destroyed.next(),this._destroyed.complete(),this._isDestroyed=!0,this._ariaDescriber.removeDescription(e,this.message,`tooltip`),this._focusMonitor.stopMonitoring(e)}show(e=this.showDelay,t){if(this.disabled||!this.message||this._isTooltipVisible()){this._tooltipInstance?._cancelPendingAnimations();return}let n=this._createOverlay(t);this._detach(),this._portal=this._portal||new vd(this._tooltipComponent,this._viewContainerRef);let l=this._tooltipInstance=n.attach(this._portal).instance;l._triggerElement=this._elementRef.nativeElement,l._mouseLeaveHideDelay=this._hideDelay,l.afterHidden().pipe(kt(this._destroyed)).subscribe(()=>this._detach()),this._setTooltipClass(this._tooltipClass),this._updateTooltipMessage(),l.show(e)}hide(e=this.hideDelay){let t=this._tooltipInstance;t&&(t.isVisible()?t.hide(e):(t._cancelPendingAnimations(),this._detach()))}toggle(e){this._isTooltipVisible()?this.hide():this.show(void 0,e)}_isTooltipVisible(){return!!this._tooltipInstance&&this._tooltipInstance.isVisible()}_createOverlay(e){if(this._overlayRef){let m=this._overlayRef.getConfig().positionStrategy;if((!this.positionAtOrigin||!e)&&m._origin instanceof G)return this._overlayRef;this._detach()}let t=this._injector.get(Bo).getAncestorScrollContainers(this._elementRef),n=`${this._cssClassPrefix}-${gn}`,l=Wa(this._injector,this.positionAtOrigin?e||this._elementRef:this._elementRef).withTransformOriginOn(`.${this._cssClassPrefix}-tooltip`).withFlexibleDimensions(!1).withViewportMargin(this._viewportMargin).withScrollableContainers(t).withPopoverLocation(`global`);return l.positionChanges.pipe(kt(this._destroyed)).subscribe(m=>{this._updateCurrentPositionClass(m.connectionPair),this._tooltipInstance&&m.scrollableViewProperties.isOverlayClipped&&this._tooltipInstance.isVisible()&&this._ngZone.run(()=>this.hide(0))}),this._overlayRef=Ga(this._injector,{direction:this._dir,positionStrategy:l,panelClass:this._overlayPanelClass?[...this._overlayPanelClass,n]:n,scrollStrategy:this._injector.get(Pn)(),disableAnimations:this._animationsDisabled,eventPredicate:this._overlayEventPredicate}),this._updatePosition(this._overlayRef),this._overlayRef.detachments().pipe(kt(this._destroyed)).subscribe(()=>this._detach()),this._overlayRef.outsidePointerEvents().pipe(kt(this._destroyed)).subscribe(()=>this._tooltipInstance?._handleBodyInteraction()),this._overlayRef.keydownEvents().pipe(kt(this._destroyed)).subscribe(m=>{m.preventDefault(),m.stopPropagation(),this._ngZone.run(()=>this.hide(0))}),this._defaultOptions?.disableTooltipInteractivity&&this._overlayRef.addPanelClass(`${this._cssClassPrefix}-tooltip-panel-non-interactive`),this._dirSubscribed||(this._dirSubscribed=!0,this._dir.change.pipe(kt(this._destroyed)).subscribe(()=>{this._overlayRef&&this._updatePosition(this._overlayRef)})),this._overlayRef}_detach(){this._overlayRef&&this._overlayRef.hasAttached()&&this._overlayRef.detach(),this._tooltipInstance=null}_updatePosition(e){let t=e.getConfig().positionStrategy,n=this._getOrigin(),l=this._getOverlayPosition();t.withPositions([this._addOffset(g(g({},n.main),l.main)),this._addOffset(g(g({},n.fallback),l.fallback))])}_addOffset(e){let t=Nn,n=!this._dir||this._dir.value==`ltr`;return e.originY===`top`?e.offsetY=-t:e.originY===`bottom`?e.offsetY=t:e.originX===`start`?e.offsetX=n?-t:t:e.originX===`end`&&(e.offsetX=n?t:-t),e}_getOrigin(){let e=!this._dir||this._dir.value==`ltr`,t=this.position,n;t==`above`||t==`below`?n={originX:`center`,originY:t==`above`?`top`:`bottom`}:t==`before`||t==`left`&&e||t==`right`&&!e?n={originX:`start`,originY:`center`}:(t==`after`||t==`right`&&e||t==`left`&&!e)&&(n={originX:`end`,originY:`center`});let{x:l,y:m}=this._invertPosition(n.originX,n.originY);return{main:n,fallback:{originX:l,originY:m}}}_getOverlayPosition(){let e=!this._dir||this._dir.value==`ltr`,t=this.position,n;t==`above`?n={overlayX:`center`,overlayY:`bottom`}:t==`below`?n={overlayX:`center`,overlayY:`top`}:t==`before`||t==`left`&&e||t==`right`&&!e?n={overlayX:`end`,overlayY:`center`}:(t==`after`||t==`right`&&e||t==`left`&&!e)&&(n={overlayX:`start`,overlayY:`center`});let{x:l,y:m}=this._invertPosition(n.overlayX,n.overlayY);return{main:n,fallback:{overlayX:l,overlayY:m}}}_updateTooltipMessage(){this._tooltipInstance&&(this._tooltipInstance.message=this.message,this._tooltipInstance._markForCheck(),Mt(()=>{this._tooltipInstance&&this._overlayRef.updatePosition()},{injector:this._injector}))}_setTooltipClass(e){this._tooltipInstance&&(this._tooltipInstance.tooltipClass=e instanceof Set?Array.from(e):e,this._tooltipInstance._markForCheck())}_invertPosition(e,t){return this.position===`above`||this.position===`below`?t===`top`?t=`bottom`:t===`bottom`&&(t=`top`):e===`end`?e=`start`:e===`start`&&(e=`end`),{x:e,y:t}}_updateCurrentPositionClass(e){let{overlayY:t,originX:n,originY:l}=e,m;if(t===`center`?this._dir&&this._dir.value===`rtl`?m=n===`end`?`left`:`right`:m=n===`start`?`left`:`right`:m=t===`bottom`&&l===`top`?`above`:`below`,m!==this._currentPosition){let b=this._overlayRef;if(b){let g=`${this._cssClassPrefix}-${gn}-`;b.removePanelClass(g+this._currentPosition),b.addPanelClass(g+m)}this._currentPosition=m}}_setupPointerEnterEventsIfNeeded(){this._disabled||!this.message||!this._viewInitialized||this._eventCleanups.length||(this._isTouchPlatform()?this.touchGestures!==`off`&&(this._disableNativeGesturesIfNecessary(),this._addListener(`touchstart`,e=>{let t=e.targetTouches?.[0],n=t?{x:t.clientX,y:t.clientY}:void 0;this._setupPointerExitEventsIfNeeded(),this._touchstartTimeout&&clearTimeout(this._touchstartTimeout);let l=500;this._touchstartTimeout=setTimeout(()=>{this._touchstartTimeout=null,this.show(void 0,n)},this._defaultOptions?.touchLongPressShowDelay??l)})):this._addListener(`mouseenter`,e=>{this._setupPointerExitEventsIfNeeded();let t;e.x!==void 0&&e.y!==void 0&&(t=e),this.show(void 0,t)}))}_setupPointerExitEventsIfNeeded(){if(!this._pointerExitEventsInitialized){if(this._pointerExitEventsInitialized=!0,!this._isTouchPlatform())this._addListener(`mouseleave`,e=>{let t=e.relatedTarget;(!t||!this._overlayRef?.overlayElement.contains(t))&&this.hide()}),this._addListener(`wheel`,e=>{if(this._isTooltipVisible()){let t=this._document.elementFromPoint(e.clientX,e.clientY),n=this._elementRef.nativeElement;t!==n&&!n.contains(t)&&this.hide()}});else if(this.touchGestures!==`off`){this._disableNativeGesturesIfNecessary();let e=()=>{this._touchstartTimeout&&clearTimeout(this._touchstartTimeout),this.hide(this._defaultOptions?.touchendHideDelay)};this._addListener(`touchend`,e),this._addListener(`touchcancel`,e)}}}_addListener(e,t){this._eventCleanups.push(this._renderer.listen(this._elementRef.nativeElement,e,t,In))}_isTouchPlatform(){let e=this._defaultOptions?.detectHoverCapability;return typeof e==`function`?!e():this._platform.IOS||this._platform.ANDROID?!0:this._platform.isBrowser?!!e&&this._mediaMatcher.matchMedia(`(any-hover: none)`).matches:!1}_disableNativeGesturesIfNecessary(){let e=this.touchGestures;if(e!==`off`){let t=this._elementRef.nativeElement,n=t.style;(e===`on`||t.nodeName!==`INPUT`&&t.nodeName!==`TEXTAREA`)&&(n.userSelect=n.msUserSelect=n.webkitUserSelect=n.MozUserSelect=`none`),(e===`on`||!t.draggable)&&(n.webkitUserDrag=`none`),n.touchAction=`none`,n.webkitTapHighlightColor=`transparent`}}_syncAriaDescription(e){this._ariaDescriptionPending||(this._ariaDescriptionPending=!0,this._ariaDescriber.removeDescription(this._elementRef.nativeElement,e,`tooltip`),this._isDestroyed||Mt({write:()=>{this._ariaDescriptionPending=!1,this.message&&!this.disabled&&this._ariaDescriber.describe(this._elementRef.nativeElement,this.message,`tooltip`)}},{injector:this._injector}))}_overlayEventPredicate=e=>e.type===`keydown`?this._isTooltipVisible()&&e.keyCode===27&&!Wi(e):!0;static ɵfac=function(t){return new(t||i)};static ɵdir=ee({type:i,selectors:[[``,`matTooltip`,``]],hostAttrs:[1,`mat-mdc-tooltip-trigger`],hostVars:2,hostBindings:function(t,n){t&2&&tt(`mat-mdc-tooltip-disabled`,n.disabled)},inputs:{position:[0,`matTooltipPosition`,`position`],positionAtOrigin:[0,`matTooltipPositionAtOrigin`,`positionAtOrigin`],disabled:[0,`matTooltipDisabled`,`disabled`],showDelay:[0,`matTooltipShowDelay`,`showDelay`],hideDelay:[0,`matTooltipHideDelay`,`hideDelay`],touchGestures:[0,`matTooltipTouchGestures`,`touchGestures`],message:[0,`matTooltip`,`message`],tooltipClass:[0,`matTooltipClass`,`tooltipClass`]},exportAs:[`matTooltip`]})}return i})();var fn=(()=>{class i{_changeDetectorRef=f(Kt);_elementRef=f(G);_isMultiline=!1;message;tooltipClass;_showTimeoutId;_hideTimeoutId;_triggerElement;_mouseLeaveHideDelay;_animationsDisabled=tr();_tooltip;_closeOnInteraction=!1;_isVisible=!1;_onHide=new T;_showAnimation=`mat-mdc-tooltip-show`;_hideAnimation=`mat-mdc-tooltip-hide`;show(e){this._hideTimeoutId!=null&&clearTimeout(this._hideTimeoutId),this._showTimeoutId=setTimeout(()=>{this._toggleVisibility(!0),this._showTimeoutId=void 0},e)}hide(e){this._showTimeoutId!=null&&clearTimeout(this._showTimeoutId),this._hideTimeoutId=setTimeout(()=>{this._toggleVisibility(!1),this._hideTimeoutId=void 0},e)}afterHidden(){return this._onHide}isVisible(){return this._isVisible}ngOnDestroy(){this._cancelPendingAnimations(),this._onHide.complete(),this._triggerElement=null}_handleBodyInteraction(){this._closeOnInteraction&&this.hide(0)}_markForCheck(){this._changeDetectorRef.markForCheck()}_handleMouseLeave({relatedTarget:e}){(!e||!this._triggerElement.contains(e))&&(this.isVisible()?this.hide(this._mouseLeaveHideDelay):this._finalizeAnimation(!1))}_onShow(){this._isMultiline=this._isTooltipMultiline(),this._markForCheck()}_isTooltipMultiline(){let e=this._elementRef.nativeElement.getBoundingClientRect();return e.height>An&&e.width>=Rn}_handleAnimationEnd({animationName:e}){(e===this._showAnimation||e===this._hideAnimation)&&this._finalizeAnimation(e===this._showAnimation)}_cancelPendingAnimations(){this._showTimeoutId!=null&&clearTimeout(this._showTimeoutId),this._hideTimeoutId!=null&&clearTimeout(this._hideTimeoutId),this._showTimeoutId=this._hideTimeoutId=void 0}_finalizeAnimation(e){e?this._closeOnInteraction=!0:this.isVisible()||this._onHide.next()}_toggleVisibility(e){let t=this._tooltip.nativeElement,n=this._showAnimation,l=this._hideAnimation;if(t.classList.remove(e?l:n),t.classList.add(e?n:l),this._isVisible!==e&&(this._isVisible=e,this._changeDetectorRef.markForCheck()),e&&!this._animationsDisabled&&typeof getComputedStyle==`function`){let m=getComputedStyle(t);(m.getPropertyValue(`animation-duration`)===`0s`||m.getPropertyValue(`animation-name`)===`none`)&&(this._animationsDisabled=!0)}e&&this._onShow(),this._animationsDisabled&&(t.classList.add(`_mat-animation-noopable`),this._finalizeAnimation(e))}static ɵfac=function(t){return new(t||i)};static ɵcmp=(function(){let e=[`tooltip`];return he({type:i,selectors:[[`mat-tooltip-component`]],viewQuery:function(n,l){if(n&1&&na(e,7),n&2){let m;_r(m=wr())&&(l._tooltip=m.first)}},hostAttrs:[`aria-hidden`,`true`],hostBindings:function(n,l){n&1&&_o(`mouseleave`,function(b){return l._handleMouseLeave(b)})},decls:4,vars:5,consts:[[`tooltip`,``],[1,`mdc-tooltip`,`mat-mdc-tooltip`,3,`animationend`],[1,`mat-mdc-tooltip-surface`,`mdc-tooltip__surface`]],template:function(n,l){n&1&&(et(0,`div`,1,0),eu(`animationend`,function(b){return l._handleAnimationEnd(b)}),et(2,`div`,2),$N(3),ht()()),n&2&&(wo(l.tooltipClass),tt(`mdc-tooltip--multiline`,l._isMultiline),Ft(3),Ew(l.message))},styles:[`.mat-mdc-tooltip {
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
`],encapsulation:2})})()}return i})();var _n=(()=>{class i{static ɵfac=function(t){return new(t||i)};static ɵmod=_e({type:i});static ɵinj=ge({imports:[yg,nr,yd]})}return i})();var Ln=[`sentinel`];var Fn=()=>[1,2,3,4,5,6,7,8];var Ke=(i,r)=>r.name;var bn=(i,r)=>r.id;function zn(i,r){if(i&1&&(ho(0,`p`,15),$N(1,`Los descuentos estarán disponibles hasta el `),ho(2,`strong`),$N(3),Si()()),i&2){let e=bn$1(2);Ft(3),Ew(e.until(r))}}function Bn(i,r){if(i&1&&(ho(0,`div`,18)(1,`div`)(2,`b`),$N(3),Si(),ho(4,`span`),$N(5),Si()(),ho(6,`div`)(7,`b`),$N(8),Si(),ho(9,`span`),$N(10),Si()(),ho(11,`div`)(12,`b`),$N(13),Si(),ho(14,`span`),$N(15,`min`),Si()(),ho(16,`div`)(17,`b`),$N(18),Si(),ho(19,`span`),$N(20,`seg`),Si()()()),i&2){let e=r,t=bn$1(2);tt(`urgent`,t.urgent()),Ye$1(`aria-label`,t.clockLabel()),Ft(3),Ew(e.days),Ft(2),Ew(e.days===1?`día`:`días`),Ft(3),Ew(t.pad(e.hours)),Ft(2),Ew(e.hours===1?`hora`:`horas`),Ft(3),Ew(t.pad(e.minutes)),Ft(5),Ew(t.pad(e.seconds))}}function Hn(i,r){if(i&1){let e=Nh();ho(0,`section`,3)(1,`mat-icon`,11),$N(2,`ac_unit`),Si(),ho(3,`mat-icon`,12),$N(4,`ac_unit`),Si(),ho(5,`div`,13)(6,`h2`,14),$N(7),Si(),ho(8,`p`),$N(9),Si(),gn$1(10,zn,4,1,`p`,15),Si(),gn$1(11,Bn,21,9,`div`,16),ho(12,`button`,17),_o(`click`,function(){to(e);let n=bn$1();return no(n.set(`descuentos`,n.filters().onSale?``:`1`))}),$N(13),Si()()}if(i&2){let e,t,n=bn$1();Ft(7),Ew(n.urgent()?`¡Últimas horas de oferta!`:n.offers.deadline()?`Ofertas por tiempo limitado`:`Ofertas solo por diciembre`),Ft(2),Sw(`Hasta `,n.maxSale(),`% de descuento en `,n.saleCount(),` `,n.saleCount()===1?`producto`:`productos`,`.`),Ft(),vn((e=n.offers.deadline())?10:-1,e),Ft(),vn((t=n.offers.left())?11:-1,t),Ft(2),Rh(` `,n.filters().onSale?`Ver todo`:`Ver ofertas`,` `)}}function Gn(i,r){if(i&1&&(ho(0,`section`,4)(1,`div`,19)(2,`span`),$N(3,`1`),Si(),ho(4,`span`),$N(5,`2`),Si(),ho(6,`span`),$N(7,`3`),Si(),ho(8,`span`,20),$N(9,`4`),ho(10,`small`),$N(11,`50%`),Si()()(),ho(12,`div`,13)(13,`h2`,21),$N(14,`Lleva 3 y el 4.º va al 50 %`),Si(),ho(15,`p`),$N(16,`El descuento se aplica al producto de menor precio, o a cualquiera si los 4 cuestan lo mismo.`),Si()(),ho(17,`a`,22),$N(18,`Armar mi combo`),Si()()),i&2){let e=bn$1();Ft(17),Ql(`href`,e.comboUrl,Vy)}}function jn(i,r){if(i&1){let e=Nh();ho(0,`button`,23),_o(`click`,function(){to(e);let n=bn$1(),l=DN(9);return n.set(`q`,``),no(l.focus())}),ho(1,`mat-icon`),$N(2,`close`),Si()()}}function qn(i,r){if(i&1){let e=Nh();ho(0,`div`,9)(1,`mat-icon`,6),$N(2,`cloud_off`),Si(),ho(3,`h2`),$N(4,`No se pudo cargar el catálogo`),Si(),ho(5,`p`),$N(6,`Revisa que `),ho(7,`code`),$N(8,`public/data/db.json`),Si(),$N(9,` exista y sea un JSON válido.`),Si(),ho(10,`button`,24),_o(`click`,function(){to(e);let n=bn$1();return no(n.catalog.reload())}),$N(11,`Reintentar`),Si()()}}function Yn(i,r){i&1&&(ho(0,`div`,25),yo(1,`div`,26)(2,`div`,27)(3,`div`,28),Si())}function Kn(i,r){i&1&&(ho(0,`div`,10),pN(1,Yn,4,0,`div`,25,fN),Si()),i&2&&(Ft(),hN(eR(0,Fn)))}function Wn(i,r){if(i&1){let e=Nh();ho(0,`button`,46),_o(`click`,function(){to(e);let n=bn$1(2);return no(n.set(`descuentos`,n.filters().onSale?``:`1`))}),ho(1,`span`,47),$N(2),Si(),ho(3,`span`,30)(4,`mat-icon`),$N(5,`sell`),Si()(),ho(6,`span`),$N(7,`Descuentos`),Si()()}if(i&2){let e=bn$1(2);tt(`on`,e.filters().onSale),Ye$1(`aria-pressed`,!!e.filters().onSale),Ft(2),Ew(e.saleCount())}}function Un(i,r){if(i&1){let e=Nh();ho(0,`button`,48),_o(`click`,function(){let n=to(e).$implicit,l=bn$1(2);return no(l.set(`coleccion`,l.filters().collection===n.name?``:n.name))}),ho(1,`span`,47),$N(2),Si(),ho(3,`span`,30)(4,`img`,49),_o(`error`,function(n){to(e);let l=bn$1(2);return no(l.useDefault(n))}),Si()(),ho(5,`span`),$N(6),Si()()}if(i&2){let e=r.$implicit,t=bn$1(2);tt(`on`,t.filters().collection===e.name),Ql(`matTooltip`,e.name+`: `+e.count+(e.count===1?` unidad`:` unidades`)),Ye$1(`aria-pressed`,t.filters().collection===e.name),Ft(2),Ew(e.count),Ft(2),Ql(`src`,t.cover(`colecciones`,e.name)),Ft(2),Ew(e.name)}}function Xn(i,r){if(i&1){let e=Nh();ho(0,`mat-option`,36)(1,`span`,50)(2,`img`,51),_o(`error`,function(n){to(e);let l=bn$1(2);return no(l.useDefault(n))}),Si(),$N(3),Si()()}if(i&2){let e=r.$implicit,t=bn$1(2);Ql(`value`,e.name),Ft(2),Ql(`src`,t.cover(`categorias`,e.name)),Ft(),Cw(` `,e.name,` (`,e.count,`)`)}}function $n(i,r){if(i&1&&(ho(0,`mat-option`,36),$N(1),Si()),i&2){let e=r.$implicit;Ql(`value`,e.name),Ft(),Cw(``,e.name,` (`,e.count,`)`)}}function Qn(i,r){if(i&1){let e=Nh();ho(0,`button`,52),_o(`click`,function(){to(e);let n=bn$1(2);return no(n.clear())}),$N(1,`Quitar filtros`),Si()}}function Zn(i,r){if(i&1&&(ho(0,`li`),Fs(`enter`),yo(1,`app-product-card`,56),Si()),i&2){let e=r.$implicit,t=r.$index;ra(`--%NS%i`,t%8),Ft(),Ql(`product`,e)(`eager`,t<4)}}function Jn(i,r){i&1&&(ho(0,`div`,55,1),yo(2,`i`)(3,`i`)(4,`i`),Si())}function ei(i,r){if(i&1&&(ho(0,`ul`,53),pN(1,Zn,2,4,`li`,54,bn),Si(),gn$1(3,Jn,5,0,`div`,55)),i&2){let e=bn$1(2);Ft(),hN(e.shown()),Ft(2),vn(e.shown().length<e.results().length?3:-1)}}function ti(i,r){if(i&1&&(ho(0,`li`),yo(1,`app-product-card`,60),Si()),i&2){let e=r.$implicit;Ft(),Ql(`product`,e)}}function ni(i,r){if(i&1&&(ho(0,`section`,58)(1,`h2`,59),$N(2,`También te puede interesar`),Si(),ho(3,`ul`,53),pN(4,ti,2,1,`li`,null,bn),Si()()),i&2){let e=bn$1(3);Ft(4),hN(e.suggestions())}}function ii(i,r){if(i&1){let e=Nh();ho(0,`div`,57)(1,`mat-icon`,6),$N(2,`search_off`),Si(),ho(3,`h2`),$N(4,`No hay productos con esos filtros`),Si(),ho(5,`p`),$N(6,`Prueba con otra palabra o quita los filtros.`),Si(),ho(7,`button`,24),_o(`click`,function(){to(e);let n=bn$1(2);return no(n.clear())}),$N(8,`Ver todo`),Si()(),gn$1(9,ni,6,0,`section`,58)}if(i&2){let e=bn$1(2);Ft(9),vn(e.suggestions().length?9:-1)}}function oi(i,r){if(i&1){let e=Nh();ho(0,`nav`,29)(1,`button`,17),_o(`click`,function(){to(e);let n=bn$1();return no(n.all())}),ho(2,`span`,30)(3,`mat-icon`),$N(4,`apps`),Si()(),ho(5,`span`),$N(6,`Todo`),Si()(),gn$1(7,Wn,8,4,`button`,31),pN(8,Un,7,7,`button`,32,Ke),Si(),ho(10,`div`,33)(11,`mat-form-field`,34)(12,`mat-label`),$N(13,`Categoría`),Si(),ho(14,`mat-select`,35),_o(`selectionChange`,function(n){to(e);let l=bn$1();return no(l.set(`categoria`,n.value))}),pN(15,Xn,4,4,`mat-option`,36,Ke),Si()(),ho(17,`mat-form-field`,34)(18,`mat-label`),$N(19,`Tienda`),Si(),ho(20,`mat-select`,35),_o(`selectionChange`,function(n){to(e);let l=bn$1();return no(l.set(`tienda`,n.value))}),pN(21,$n,2,3,`mat-option`,36,Ke),Si()(),ho(23,`mat-form-field`,34)(24,`mat-label`),$N(25,`Ordenar`),Si(),ho(26,`mat-select`,37),_o(`selectionChange`,function(n){to(e);let l=bn$1();return no(l.set(`orden`,n.value))}),ho(27,`mat-option`,38),$N(28,`Aleatorio`),Si(),ho(29,`mat-option`,39),$N(30,`Más recientes`),Si(),ho(31,`mat-option`,40),$N(32,`Menor precio`),Si(),ho(33,`mat-option`,41),$N(34,`Mayor precio`),Si(),ho(35,`mat-option`,42),$N(36,`Nombre (A–Z)`),Si()()()(),ho(37,`div`,43)(38,`p`,44),$N(39),Si(),gn$1(40,Qn,2,0,`button`,45),Si(),gn$1(41,ei,4,1)(42,ii,10,1)}if(i&2){let e=bn$1();Ft(),tt(`on`,!e.filters().collection&&!e.filters().onSale),Ye$1(`aria-pressed`,!e.filters().collection&&!e.filters().onSale),Ft(6),vn(e.saleCount()?7:-1),Ft(),hN(e.collections()),Ft(6),Ql(`value`,e.filters().categories),Ft(),hN(e.categories()),Ft(5),Ql(`value`,e.filters().stores),Ft(),hN(e.stores()),Ft(5),Ql(`value`,e.filters().sort),Ft(13),Cw(``,e.results().length,` `,e.results().length===1?`producto`:`productos`),Ft(),vn(e.filtered()?40:-1),Ft(),vn(e.results().length?41:42)}}var yn=class i{catalog=f(u);router=f(xr);q=yn$1();coleccion=yn$1();categoria=yn$1();tienda=yn$1();orden=yn$1();descuentos=yn$1();filters=Ie(()=>({q:this.q()??``,collection:this.coleccion()??``,categories:[this.categoria()??[]].flat(),stores:[this.tienda()??[]].flat(),sort:this.orden()??`aleatorio`,onSale:this.descuentos()===`1`}));results=Ie(()=>IZ(this.catalog.products(),this.filters()));suggestions=Ie(()=>this.results().length?[]:MZ(this.catalog.products(),this.filters()));collections=Ie(()=>xZ(this.catalog.products(),`collection`));categories=Ie(()=>xZ(this.catalog.products(),`category`));stores=Ie(()=>xZ(this.catalog.products(),`stores`));covers=ZD(()=>({url:`data/portadas.json`,headers:{"Cache-Control":`no-cache`}}));cover(r,e){let t=this.covers.hasValue()?this.covers.value()[r]:void 0;return Object.entries(t??{}).find(([l])=>Zi(l)===Zi(e))?.[1]||`img/portada.svg`}useDefault(r){let e=r.target;e.src.endsWith(`img/portada.svg`)||(e.src=`img/portada.svg`)}filtered=Ie(()=>{let r=this.filters();return!!(r.q||r.collection||r.onSale||r.categories.length||r.stores.length)});filterKey=Ie(()=>JSON.stringify(this.filters()));visible=Ie(()=>{let r=this.catalog.paging();return r.key===this.filterKey()?r.count:25});shown=Ie(()=>this.results().slice(0,this.visible()));sentinel=x5(`sentinel`);constructor(){f(Me).set({title:LZ,description:`Llaveros, cajas sorpresa y artículos de colección de Harry Potter, One Piece, Naruto, Disney, Sanrio y más en Colombia.`,keywords:[`coleccionables`,`llaveros`,`cajas sorpresa`,`Harry Potter`,`One Piece`,`Naruto`,`Disney`,`Sanrio`,`Miniso`,`Colombia`],image:`img/compartir.png`,path:``}),$n$1(r=>{let e=this.sentinel()?.nativeElement,t=this.visible(),n=this.filterKey();if(!e)return;let l=new IntersectionObserver(([m])=>{m.isIntersecting&&(l.disconnect(),this.catalog.paging.set({key:n,count:t+25}))},{rootMargin:`400px`});l.observe(e),r(()=>l.disconnect())})}set(r,e){this.router.navigate([],{queryParams:g(g(g({[r]:e.length?e:null},r===`coleccion`&&e.length?{descuentos:null,categoria:null,tienda:null}:{}),r===`descuentos`&&e.length?{coleccion:null}:{}),r===`categoria`||r===`tienda`?{coleccion:null,descuentos:null}:{}),queryParamsHandling:`merge`,replaceUrl:!0,scroll:`manual`})}offers=f(JC);until=OZ;comboUrl=c1(`Hola Uc Shop, quiero armar un combo: llevo 3 productos y el 4.º al 50 %. Estos son los que me gustan: `);pad=r=>String(r).padStart(2,`0`);promo=Ie(()=>this.offers.active()&&this.saleCount()>0&&(!!this.offers.deadline()||(/* @__PURE__ */ new Date()).getMonth()===11));urgent=Ie(()=>{let r=this.offers.left();return!!r&&r.total<864e5});clockLabel=Ie(()=>{let r=this.offers.left();if(!r)return``;let e=(t,n,l)=>`${t} ${t===1?n:l}`;return`Quedan ${e(r.days,`día`,`días`)}, ${e(r.hours,`hora`,`horas`)} y ${e(r.minutes,`minuto`,`minutos`)}`});maxSale=Ie(()=>Math.max(0,...this.catalog.products().filter(r=>!r.sold).map(r=>r.discount)));saleCount=Ie(()=>this.catalog.products().reduce((r,e)=>r+(e.discount>0?e.stock:0),0));all(){this.router.navigate([],{queryParams:{coleccion:null,descuentos:null},queryParamsHandling:`merge`,replaceUrl:!0,scroll:`manual`})}clear(){this.router.navigate([],{queryParams:{},replaceUrl:!0,scroll:`manual`})}static ɵfac=function(e){return new(e||i)};static ɵcmp=he({type:i,selectors:[[`app-catalog`]],viewQuery:function(e,t){e&1&&mw(t.sentinel,Ln,5),e&2&&wN()},inputs:{q:[1,`q`],coleccion:[1,`coleccion`],categoria:[1,`categoria`],tienda:[1,`tienda`],orden:[1,`orden`],descuentos:[1,`descuentos`]},decls:14,vars:5,consts:[[`search`,``],[`sentinel`,``],[1,`page`],[`aria-labelledby`,`promo-title`,1,`promo`],[`aria-labelledby`,`combo-title`,1,`combo`],[`role`,`search`,1,`search`],[`aria-hidden`,`true`],[`type`,`search`,`placeholder`,`Buscar llaveros, stickers, Harry Potter…`,`aria-label`,`Buscar productos`,`autocomplete`,`off`,3,`input`,`value`],[`mat-icon-button`,``,`type`,`button`,`aria-label`,`Borrar búsqueda`],[`role`,`alert`,1,`state`],[`aria-hidden`,`true`,1,`grid`],[`aria-hidden`,`true`,1,`flake`,`a`],[`aria-hidden`,`true`,1,`flake`,`b`],[1,`copy`],[`id`,`promo-title`],[1,`until`],[`role`,`timer`,`aria-live`,`off`,1,`clock`,3,`urgent`],[`type`,`button`,3,`click`],[`role`,`timer`,`aria-live`,`off`,1,`clock`],[`aria-hidden`,`true`,1,`stack`],[1,`free`],[`id`,`combo-title`],[`target`,`_blank`,`rel`,`noopener`,1,`cta`,3,`href`],[`mat-icon-button`,``,`type`,`button`,`aria-label`,`Borrar búsqueda`,3,`click`],[`mat-flat-button`,``,`type`,`button`,3,`click`],[1,`ghost`],[1,`skeleton`,`image`],[1,`skeleton`,`line`],[1,`skeleton`,`line`,`short`],[`aria-label`,`Colecciones`,1,`shelf`],[1,`thumb`],[`type`,`button`,1,`sale`,3,`on`],[`type`,`button`,`matTooltipTouchGestures`,`off`,3,`on`,`matTooltip`],[1,`toolbar`],[`appearance`,`outline`,`subscriptSizing`,`dynamic`],[`multiple`,``,`placeholder`,`Todas`,3,`selectionChange`,`value`],[3,`value`],[3,`selectionChange`,`value`],[`value`,`aleatorio`],[`value`,`recientes`],[`value`,`precio-asc`],[`value`,`precio-desc`],[`value`,`nombre`],[1,`summary`],[`aria-live`,`polite`],[`mat-button`,``,`type`,`button`],[`type`,`button`,1,`sale`,3,`click`],[1,`total`],[`type`,`button`,`matTooltipTouchGestures`,`off`,3,`click`,`matTooltip`],[`alt`,``,`loading`,`lazy`,`draggable`,`false`,`referrerpolicy`,`no-referrer`,3,`error`,`src`],[1,`option`],[`alt`,``,`loading`,`lazy`,`referrerpolicy`,`no-referrer`,1,`option-cover`,3,`error`,`src`],[`mat-button`,``,`type`,`button`,3,`click`],[1,`grid`],[3,`--%NS%i`],[`role`,`status`,`aria-label`,`Cargando más productos`,1,`more`],[3,`product`,`eager`],[1,`state`],[`aria-labelledby`,`sugerencias`],[`id`,`sugerencias`,1,`suggest-title`],[3,`product`]],template:function(e,t){if(e&1){let n=Nh();ho(0,`div`,2),gn$1(1,Hn,14,7,`section`,3),gn$1(2,Gn,19,1,`section`,4),ho(3,`h1`),$N(4,`Encuentra tu próximo favorito`),Si(),ho(5,`div`,5)(6,`mat-icon`,6),$N(7,`search`),Si(),ho(8,`input`,7,0),_o(`input`,function(){to(n);let m=DN(9);return no(t.set(`q`,m.value))}),Si(),gn$1(10,jn,3,0,`button`,8),Si(),gn$1(11,qn,12,0,`div`,9)(12,Kn,3,1,`div`,10)(13,oi,43,11),Si()}e&2&&(Ft(),vn(t.promo()?1:-1),Ft(),vn(t.offers.cuarto()?2:-1),Ft(6),Ql(`value`,t.filters().q),Ft(2),vn(t.filters().q?10:-1),Ft(),vn(t.catalog.error()?11:t.catalog.loading()?12:13))},dependencies:[we,qY,BP,UP,Ce,ht$1,Se,mZ,XP,Xi,un,je,W,_n,Ye],styles:[`@charset "UTF-8";.promo[_ngcontent-%COMP%]{position:relative;overflow:hidden;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px 24px;margin-bottom:24px;padding:20px 24px;border-radius:var(--%NS%radius);color:#fff;background:linear-gradient(110deg,#9d1330,#d11a3f 55%,#b3123a);box-shadow:0 10px 30px #9d133059}.promo[_ngcontent-%COMP%] > div[_ngcontent-%COMP%]{position:relative;z-index:1}.promo[_ngcontent-%COMP%]   .until[_ngcontent-%COMP%]{font-size:.95rem}.promo[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]{margin:0;font:800 clamp(1.5rem,4.5vw,2.4rem)/1.1 var(--%NS%font-display);letter-spacing:-.01em}.promo[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{margin:6px 0 0;max-width:52ch;opacity:.92}.promo[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{position:relative;z-index:1;padding:12px 26px;border:0;border-radius:999px;cursor:pointer;background:var(--%NS%accent);color:var(--%NS%on-accent);font:800 1rem var(--%NS%font-body);transition:transform .2s var(--%NS%ease),box-shadow .2s}.promo[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover{transform:translateY(-2px);box-shadow:0 8px 20px #0000004d}.promo[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:focus-visible{outline:3px solid #fff;outline-offset:3px}.flake[_ngcontent-%COMP%]{position:absolute;color:#fff;opacity:.14;pointer-events:none}.flake.a[_ngcontent-%COMP%]{width:120px;height:120px;font-size:120px;right:140px;top:-30px}.flake.b[_ngcontent-%COMP%]{width:70px;height:70px;font-size:70px;left:46%;bottom:-18px}.clock[_ngcontent-%COMP%]{position:relative;z-index:1;display:flex;gap:8px}.clock[_ngcontent-%COMP%] > div[_ngcontent-%COMP%]{display:grid;justify-items:center;align-content:center;gap:2px;min-width:64px;padding:10px 8px 8px;border:1px solid rgba(255,255,255,.28);border-radius:14px;background:#ffffff24;-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}.clock[_ngcontent-%COMP%]   b[_ngcontent-%COMP%]{font:800 clamp(1.5rem,5vw,2.1rem)/1 var(--%NS%font-display);font-variant-numeric:tabular-nums;letter-spacing:-.01em}.clock[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{font-size:.78rem;opacity:.85}.clock.urgent[_ngcontent-%COMP%] > div[_ngcontent-%COMP%]{background:#ffffff38;border-color:#ffffff80}@media(max-width:767px){.clock[_ngcontent-%COMP%]{order:3;width:100%}.clock[_ngcontent-%COMP%] > div[_ngcontent-%COMP%]{flex:1;min-width:0}.promo[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{order:4;width:100%}}@media(prefers-reduced-motion:no-preference){.clock.urgent[_ngcontent-%COMP%] > div[_ngcontent-%COMP%]:last-child{animation:tick 1s ease-in-out infinite}@keyframes tick{50%{background:#ffffff57}}}@media(prefers-reduced-motion:no-preference){.promo[_ngcontent-%COMP%]{animation:promo-in .6s var(--%NS%ease) both}@keyframes promo-in{0%{opacity:0;transform:translateY(-8px)}}}h1[_ngcontent-%COMP%]{font-size:clamp(1.7rem,4vw,2.6rem);font-weight:800;margin-bottom:20px}.search[_ngcontent-%COMP%]{display:flex;align-items:center;gap:12px;height:60px;padding:0 12px 0 20px;max-width:640px;background:var(--%NS%surface);border:2px solid transparent;border-radius:999px;transition:border-color .2s}.search[_ngcontent-%COMP%]:focus-within{border-color:var(--%NS%brand)}.search[_ngcontent-%COMP%] > mat-icon[_ngcontent-%COMP%]{color:var(--%NS%muted);flex:none}input[_ngcontent-%COMP%]{flex:1;min-width:0;border:0;outline:0;background:none;color:inherit;font:500 1rem var(--%NS%font-body)}input[_ngcontent-%COMP%]::-webkit-search-cancel-button{display:none}.shelf[_ngcontent-%COMP%]{display:flex;gap:14px;overflow-x:auto;overflow-y:hidden;padding:24px 16px 8px;margin-inline:-16px;scrollbar-width:none;touch-action:pan-x pan-y;overscroll-behavior-x:contain;-webkit-overflow-scrolling:touch;scroll-snap-type:x proximity;scroll-padding-inline:16px;-webkit-mask-image:linear-gradient(to right,transparent,#000 16px,#000 calc(100% - 24px),transparent);mask-image:linear-gradient(to right,transparent,#000 16px,#000 calc(100% - 24px),transparent)}.shelf[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{scroll-snap-align:start;-webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}.shelf[_ngcontent-%COMP%]   img[_ngcontent-%COMP%]{pointer-events:none;-webkit-user-drag:none}.shelf[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{flex:0 0 92px;display:flex;flex-direction:column;align-items:center;gap:8px;padding:0;border:0;background:none;cursor:pointer;color:var(--%NS%muted);font-size:.84rem;font-weight:600;line-height:1.25}.thumb[_ngcontent-%COMP%]{width:76px;height:76px;display:grid;place-items:center;overflow:hidden;border-radius:24px;background:var(--%NS%surface);color:var(--%NS%brand);border:3px solid var(--%NS%surface);transition:border-color .25s,border-radius .3s var(--%NS%ease)}.thumb[_ngcontent-%COMP%]   img[_ngcontent-%COMP%]{width:100%;height:100%;object-fit:contain;background:#fff}@media(hover:hover){.shelf[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover   .thumb[_ngcontent-%COMP%]{border-radius:38px}}.shelf[_ngcontent-%COMP%]   button.on[_ngcontent-%COMP%]{color:var(--%NS%ink)}.shelf[_ngcontent-%COMP%]   button.sale[_ngcontent-%COMP%]{color:#be123c}.shelf[_ngcontent-%COMP%]   button.sale[_ngcontent-%COMP%]   .thumb[_ngcontent-%COMP%]{background:linear-gradient(135deg,#be123c,#dc2626);border-color:transparent;color:#fff}.shelf[_ngcontent-%COMP%]   button.sale.on[_ngcontent-%COMP%]   .thumb[_ngcontent-%COMP%]{border-color:var(--%NS%ink)}.shelf[_ngcontent-%COMP%]   button.sale[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%]{width:34px;height:34px;font-size:34px}.shelf[_ngcontent-%COMP%]   button.on[_ngcontent-%COMP%]   .thumb[_ngcontent-%COMP%]{border-color:var(--%NS%brand);border-radius:38px}.toolbar[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(3,minmax(0,220px));gap:12px;margin-top:16px}mat-form-field[_ngcontent-%COMP%]{--%NS%mat-form-field-outlined-container-shape: 14px}@media(max-width:599px){.toolbar[_ngcontent-%COMP%]{grid-template-columns:1fr 1fr}.toolbar[_ngcontent-%COMP%]   mat-form-field[_ngcontent-%COMP%]:last-child{grid-column:1/-1}}.summary[_ngcontent-%COMP%]{display:flex;align-items:center;justify-content:space-between;min-height:56px;color:var(--%NS%muted)}.grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(240px,50% - 8px),1fr));gap:16px;list-style:none;margin:0;padding:0}.enter[_ngcontent-%COMP%]{animation:_ngcontent-%COMP%_rise .45s var(--%NS%ease) both;animation-delay:calc(var(--%NS%i) * 40ms)}@keyframes _ngcontent-%COMP%_rise{0%{opacity:0;transform:translateY(14px)}}.ghost[_ngcontent-%COMP%]{background:var(--%NS%surface);border-radius:var(--%NS%radius);padding:8px 8px 20px}.image[_ngcontent-%COMP%]{aspect-ratio:1;border-radius:14px}.line[_ngcontent-%COMP%]{height:14px;margin:14px 6px 0;border-radius:8px}.short[_ngcontent-%COMP%]{width:45%}.state[_ngcontent-%COMP%]{text-align:center;padding:56px 16px;color:var(--%NS%muted)}.state[_ngcontent-%COMP%] > mat-icon[_ngcontent-%COMP%]{font-size:48px;width:48px;height:48px;color:var(--%NS%brand)}.state[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]{color:var(--%NS%ink);margin-top:12px;font-size:1.3rem}.more[_ngcontent-%COMP%]{display:flex;justify-content:center;gap:8px;padding:32px}.more[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{width:10px;height:10px;border-radius:50%;background:var(--%NS%brand);animation:_ngcontent-%COMP%_bounce .6s ease-in-out infinite alternate}.more[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]:nth-child(2){animation-delay:.15s}.more[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]:nth-child(3){animation-delay:.3s}@keyframes _ngcontent-%COMP%_bounce{to{opacity:.25;translate:0 -6px}}@media(hover:hover){.shelf[_ngcontent-%COMP%]{scrollbar-width:thin}}.shelf[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{position:relative}.total[_ngcontent-%COMP%]{position:absolute;top:-6px;right:2px;z-index:1;min-width:22px;height:22px;padding:0 6px;display:grid;place-items:center;border:2px solid var(--%NS%bg);border-radius:999px;background:var(--%NS%brand-soft);color:var(--%NS%brand);font-size:.72rem;font-weight:700}.suggest-title[_ngcontent-%COMP%]{font-size:1.4rem;margin-bottom:16px}.combo[_ngcontent-%COMP%]{display:flex;align-items:center;gap:18px;flex-wrap:wrap;margin:0 0 20px;padding:16px 20px;border-radius:var(--%NS%radius);background:var(--%NS%surface);border:1px dashed var(--%NS%brand)}.combo[_ngcontent-%COMP%]   .stack[_ngcontent-%COMP%]{display:flex;gap:6px;flex:none}.combo[_ngcontent-%COMP%]   .stack[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{display:grid;place-items:center;position:relative;width:44px;height:44px;border-radius:12px;font-weight:800;font-size:1.1rem;background:var(--%NS%brand-soft);color:var(--%NS%brand)}.combo[_ngcontent-%COMP%]   .stack[_ngcontent-%COMP%]   .free[_ngcontent-%COMP%]{background:var(--%NS%accent);color:var(--%NS%on-accent)}.combo[_ngcontent-%COMP%]   .stack[_ngcontent-%COMP%]   small[_ngcontent-%COMP%]{position:absolute;top:-9px;right:-9px;padding:1px 6px;border-radius:999px;font-size:.68rem;background:var(--%NS%danger);color:#fff}.combo[_ngcontent-%COMP%]   .copy[_ngcontent-%COMP%]{flex:1 1 260px;min-width:0}.combo[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]{margin:0 0 2px;font-family:var(--%NS%font-display);font-size:1.2rem}.combo[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{margin:0;color:var(--%NS%muted);font-size:.92rem}.combo[_ngcontent-%COMP%]   .cta[_ngcontent-%COMP%]{flex:none;padding:11px 20px;border-radius:999px;font-weight:700;text-decoration:none;background:var(--%NS%brand);color:#fff;transition:transform .2s var(--%NS%ease)}.combo[_ngcontent-%COMP%]   .cta[_ngcontent-%COMP%]:hover{transform:translateY(-1px)}.combo[_ngcontent-%COMP%]   .cta[_ngcontent-%COMP%]:focus-visible{outline:3px solid var(--%NS%brand-soft);outline-offset:2px}@media(max-width:600px){.combo[_ngcontent-%COMP%]{padding:14px}.combo[_ngcontent-%COMP%]   .cta[_ngcontent-%COMP%]{width:100%;text-align:center}}`]})};export{yn as Catalog};