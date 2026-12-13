import{t as Dt}from"./chunk-qTXwi-nU.js";import{$ as OT,$t as hM,A as Gv,An as pr,Bn as tN,Cn as o0,Ct as Xv,D as FT,Dn as p0,Dt as _f,Et as _T,Fn as re,Gn as ut,H as K,J as Mf,Jn as vt,Kn as vc,L as IT,M as Hi,Mn as qv,N as Hn,Nn as r0,Nt as bT,P as I9,Pt as be,R as Ia,Rn as sg,Sn as nr,St as Wv,Tt as Zv,V as Jt$1,Vt as dD,Wn as ur,Wt as ec,Y as Mz,Yt as gr,Z as Nf,Zt as h,a as $,an as j,at as Qe,bn as mr,d as Bi,dn as kT,dt as Sw,en as hi,g as D,gn as m0,gt as Uv,in as ig,it as Pv,j as He,jn as qe,kn as po,mt as Tf,n as s,nn as iM,nr as yr,o as $G,on as jT,ot as Ro,pt as TT,q as MT,qn as vg,qt as gI,rr as zo,st as Rw,tn as iD,tr as yc,un as k$,ut as Sf,v as DS,w as Ee,wn as oD,xn as n9,xt as Vv,yn as mc,yt as Vo,z as If,zn as t9}from"./main-ZMNAEYWN.js";import{A as xe$1,C as ei,O as qa,S as Zn,a as Et,d as K$1,i as Dt$1,j as xt,k as wt,l as Ja,n as Bn,o as Ft,p as Mt,r as Ct,x as Ye}from"./chunk-C-nK8EqN.js";import{B as qt,D as Za,E as Ye$1,F as jn,G as vt$1,I as ma,K as ze,L as nt,N as ir,T as Xn,c as He$1,d as In,g as Me$1,m as Ke,r as D$1,v as Mr,w as Va}from"./chunk-BV_F14s4.js";var Se=new D(`MAT_OPTION_PARENT_COMPONENT`);var we=new D(`MatOptgroup`);var xe=class{source;isUserInput;constructor(l,e=!1){this.source=l,this.isUserInput=e}};var V=(()=>{class n{_element=h(ut);_changeDetectorRef=h(Hi);_parent=h(Se,{optional:!0});group=h(we,{optional:!0});_signalDisableRipple=!1;_selected=!1;_active=!1;_mostRecentViewValue=``;get multiple(){return this._parent&&this._parent.multiple}get selected(){return this._selected}value;id=h(nt).getId(`mat-option-`);get disabled(){return this.group&&this.group.disabled||this._disabled()}set disabled(e){this._disabled.set(e)}_disabled=$(!1);get disableRipple(){return this._signalDisableRipple?this._parent.disableRipple():!!this._parent?.disableRipple}get hideSingleSelectionIndicator(){return!!(this._parent&&this._parent.hideSingleSelectionIndicator)}onSelectionChange=new Ee;_text;_stateChanges=new K;constructor(){let e=h(r0);e.load(jn),e.load(o0),this._signalDisableRipple=!!this._parent&&nr(this._parent.disableRipple)}get active(){return this._active}get viewValue(){return(this._text?.nativeElement.textContent||``).trim()}select(e=!0){this._selected||(this._selected=!0,this._changeDetectorRef.markForCheck(),e&&this._emitSelectionChangeEvent())}deselect(e=!0){this._selected&&(this._selected=!1,this._changeDetectorRef.markForCheck(),e&&this._emitSelectionChangeEvent())}focus(e,t){let i=this._getHostElement();typeof i.focus==`function`&&i.focus(t)}setActiveStyles(){this._active||(this._active=!0,this._changeDetectorRef.markForCheck())}setInactiveStyles(){this._active&&(this._active=!1,this._changeDetectorRef.markForCheck())}getLabel(){return this.viewValue}_handleKeydown(e){(e.keyCode===13||e.keyCode===32)&&!qt(e)&&(this._selectViaInteraction(),e.preventDefault())}_selectViaInteraction(){this.disabled||(this._selected=this.multiple?!this._selected:!0,this._changeDetectorRef.markForCheck(),this._emitSelectionChangeEvent(!0))}_getTabIndex(){return this.disabled?`-1`:`0`}_getHostElement(){return this._element.nativeElement}ngAfterViewChecked(){if(this._selected){let e=this.viewValue;e!==this._mostRecentViewValue&&(this._mostRecentViewValue&&this._stateChanges.next(),this._mostRecentViewValue=e)}}ngOnDestroy(){this._stateChanges.complete()}_emitSelectionChangeEvent(e=!1){this.onSelectionChange.emit(new xe(this,e))}static ɵfac=function(t){return new(t||n)};static ɵcmp=(function(){let e=[`text`],t=[[[`mat-icon`]],`*`],i=[`mat-icon`,`*`];function s(g,S){if(g&1&&mc(0,`mat-pseudo-checkbox`,1),g&2){let m=kT();Uv(`disabled`,m.disabled)(`state`,m.selected?`checked`:`unchecked`)}}function f(g,S){if(g&1&&mc(0,`mat-pseudo-checkbox`,3),g&2){let m=kT();Uv(`disabled`,m.disabled)}}function k(g,S){if(g&1&&(ec(0,`span`,4),iM(1),If()),g&2){let m=kT();DS(),Nf(`(`,m.group.label,`)`)}}return gr({type:n,selectors:[[`mat-option`]],viewQuery:function(S,m){if(S&1&&Gv(e,7),S&2){let u;Wv(u=qv())&&(m._text=u.first)}},hostAttrs:[`role`,`option`,1,`mat-mdc-option`,`mdc-list-item`],hostVars:11,hostBindings:function(S,m){S&1&&yc(`click`,function(){return m._selectViaInteraction()})(`keydown`,function(b){return m._handleKeydown(b)}),S&2&&(Vv(`id`,m.id),mr(`aria-selected`,m.selected)(`aria-disabled`,m.disabled.toString()),vc(`mdc-list-item--selected`,m.selected)(`mat-mdc-option-multiple`,m.multiple)(`mat-mdc-option-active`,m.active)(`mdc-list-item--disabled`,m.disabled))},inputs:{value:`value`,id:`id`,disabled:[2,`disabled`,`disabled`,yr]},outputs:{onSelectionChange:`onSelectionChange`},exportAs:[`matOption`],ngContentSelectors:i,decls:8,vars:5,consts:[[`text`,``],[`aria-hidden`,`true`,1,`mat-mdc-option-pseudo-checkbox`,3,`disabled`,`state`],[1,`mdc-list-item__primary-text`],[`state`,`checked`,`aria-hidden`,`true`,`appearance`,`minimal`,1,`mat-mdc-option-pseudo-checkbox`,3,`disabled`],[1,`cdk-visually-hidden`],[`aria-hidden`,`true`,`mat-ripple`,``,1,`mat-mdc-option-ripple`,`mat-focus-indicator`,3,`matRippleTrigger`,`matRippleDisabled`]],template:function(S,m){S&1&&(Sf(t),IT(0,s,1,2,`mat-pseudo-checkbox`,1),_f(1),ec(2,`span`,2,0),_f(4,1),If(),IT(5,f,1,1,`mat-pseudo-checkbox`,3),IT(6,k,2,1,`span`,4),mc(7,`div`,5)),S&2&&(bT(m.multiple?0:-1),DS(5),bT(!m.multiple&&m.selected&&!m.hideSingleSelectionIndicator?5:-1),DS(),bT(m.group&&m.group._inert?6:-1),DS(),Uv(`matRippleTrigger`,m._getHostElement())(`matRippleDisabled`,m.disabled||m.disableRipple))},dependencies:[Ja,ir],styles:[`.mat-mdc-option {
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
`],encapsulation:2})})()}return n})();function Pt(n,l,e){if(e.length){let t=l.toArray(),i=e.toArray(),s=0;for(let f=0;f<n+1;f++)t[f].group&&t[f].group===i[s]&&s++;return s}return 0}function At(n,l,e,t){return n<e?n:n+l>e+t?Math.max(0,n-t+l):e}var jt=new D(`mat-select-scroll-strategy`,{providedIn:`root`,factory:()=>{let n=h(re);return()=>Ye$1(n)}});var Ht=new D(`MAT_SELECT_CONFIG`);var Qt=new D(`MatSelectTrigger`);var Me=class{source;value;constructor(l,e){this.source=l,this.value=e}};var Oe=(()=>{class n{_viewportRuler=h(vt$1);_changeDetectorRef=h(Hi);_elementRef=h(ut);_dir=h(m0,{optional:!0});_idGenerator=h(nt);_renderer=h(ur);_parentFormField=h(Et,{optional:!0});ngControl=h(K$1,{self:!0,optional:!0});_liveAnnouncer=h(In);_defaultOptions=h(Ht,{optional:!0});_animationsDisabled=I9();_popoverLocation;_initialized=new K;_cleanupDetach;options;optionGroups;customTrigger;_positions=[{originX:`start`,originY:`bottom`,overlayX:`start`,overlayY:`top`},{originX:`end`,originY:`bottom`,overlayX:`end`,overlayY:`top`},{originX:`start`,originY:`top`,overlayX:`start`,overlayY:`bottom`,panelClass:`mat-mdc-select-panel-above`},{originX:`end`,originY:`top`,overlayX:`end`,overlayY:`bottom`,panelClass:`mat-mdc-select-panel-above`}];_scrollOptionIntoView(e){let t=this.options.toArray()[e];if(t){let i=this.panel.nativeElement,s=Pt(e,this.options,this.optionGroups),f=t._getHostElement();e===0&&s===1?i.scrollTop=0:i.scrollTop=At(f.offsetTop,f.offsetHeight,i.scrollTop,i.offsetHeight)}}_positioningSettled(){this._scrollOptionIntoView(this._keyManager.activeItemIndex||0)}_getChangeEvent(e){return new Me(this,e)}_scrollStrategyFactory=h(jt);_panelOpen=!1;_compareWith=(e,t)=>e===t;_uid=this._idGenerator.getId(`mat-select-`);_triggerAriaLabelledBy=null;_previousControl;_destroy=new K;_errorStateTracker;stateChanges=new K;disableAutomaticLabeling=!0;userAriaDescribedBy;_selectionModel;_keyManager;_preferredOverlayOrigin;_overlayWidth;_onChange=()=>{};_onTouched=()=>{};_valueId=this._idGenerator.getId(`mat-select-value-`);_scrollStrategy;_overlayPanelClass=this._defaultOptions?.overlayPanelClass||``;get focused(){return this._focused||this._panelOpen}_focused=!1;controlType=`mat-select`;trigger;panel;_overlayDir;panelClass;disabled=!1;get disableRipple(){return this._disableRipple()}set disableRipple(e){this._disableRipple.set(e)}_disableRipple=$(!1);tabIndex=0;get hideSingleSelectionIndicator(){return this._hideSingleSelectionIndicator}set hideSingleSelectionIndicator(e){this._hideSingleSelectionIndicator=e,this._syncParentProperties()}_hideSingleSelectionIndicator=this._defaultOptions?.hideSingleSelectionIndicator??!1;get placeholder(){return this._placeholder}set placeholder(e){this._placeholder=e,this.stateChanges.next()}_placeholder;get required(){return this._required??this.ngControl?.control?.hasValidator(xe$1.required)??!1}set required(e){this._required=e,this.stateChanges.next()}_required;get multiple(){return this._multiple}set multiple(e){this._selectionModel,this._multiple=e}_multiple=!1;disableOptionCentering=this._defaultOptions?.disableOptionCentering??!1;get compareWith(){return this._compareWith}set compareWith(e){this._compareWith=e,this._selectionModel&&this._initializeSelection()}get value(){return this._value}set value(e){this._assignValue(e)&&this._onChange(e)}_value;ariaLabel=``;ariaLabelledby;get errorStateMatcher(){return this._errorStateTracker.matcher}set errorStateMatcher(e){this._errorStateTracker.matcher=e}typeaheadDebounceInterval;sortComparator;get id(){return this._id}set id(e){this._id=e||this._uid,this.stateChanges.next()}_id;get errorState(){return this._errorStateTracker.errorState}set errorState(e){this._errorStateTracker.errorState=e}panelWidth=this._defaultOptions&&typeof this._defaultOptions.panelWidth<`u`?this._defaultOptions.panelWidth:`auto`;canSelectNullableOptions=this._defaultOptions?.canSelectNullableOptions??!1;optionSelectionChanges=Vo(()=>{let e=this.options;return e?e.changes.pipe(zo(e),be(()=>gI(...e.map(t=>t.onSelectionChange)))):this._initialized.pipe(be(()=>this.optionSelectionChanges))});openedChange=new Ee;_openedStream=this.openedChange.pipe(He(e=>e),j(()=>{}));_closedStream=this.openedChange.pipe(He(e=>!e),j(()=>{}));selectionChange=new Ee;valueChange=new Ee;constructor(){let e=h(ei),t=h(xt,{optional:!0}),i=h(Ct,{optional:!0}),s=h(new po(`tabindex`),{optional:!0}),f=h(Ke,{optional:!0}),k=h(Bn,{optional:!0,self:!0});this.ngControl&&(this.ngControl.valueAccessor=this),this._defaultOptions?.typeaheadDebounceInterval!=null&&(this.typeaheadDebounceInterval=this._defaultOptions.typeaheadDebounceInterval),this._errorStateTracker=new Ye(e,k||this.ngControl,i,t,this.stateChanges),this._scrollStrategy=this._scrollStrategyFactory(),this.tabIndex=s==null?0:parseInt(s)||0,this._popoverLocation=f?.usePopover===!1?null:`inline`,this.id=this.id}ngOnInit(){this._selectionModel=new Ft(this.multiple),this.stateChanges.next(),this._viewportRuler.change().pipe(Hn(this._destroy)).subscribe(()=>{this.panelOpen&&(this._overlayWidth=this._getOverlayWidth(this._preferredOverlayOrigin),this._changeDetectorRef.detectChanges())})}ngAfterContentInit(){this._initialized.next(),this._initialized.complete(),this._initKeyManager(),this._selectionModel.changed.pipe(Hn(this._destroy)).subscribe(e=>{e.added.forEach(t=>t.select()),e.removed.forEach(t=>t.deselect())}),this.options.changes.pipe(zo(null),Hn(this._destroy)).subscribe(()=>{this._resetOptions(),this._initializeSelection()})}ngDoCheck(){let e=this._getTriggerAriaLabelledby(),t=this.ngControl;if(e!==this._triggerAriaLabelledBy){let i=this._elementRef.nativeElement;this._triggerAriaLabelledBy=e,e?i.setAttribute(`aria-labelledby`,e):i.removeAttribute(`aria-labelledby`)}t&&(this._previousControl!==t.control&&(this._previousControl!==void 0&&t.disabled!==null&&t.disabled!==this.disabled&&(this.disabled=t.disabled),this._previousControl=t.control),this.updateErrorState())}ngOnChanges(e){(e.disabled||e.userAriaDescribedBy)&&this.stateChanges.next(),e.typeaheadDebounceInterval&&this._keyManager&&this._keyManager.withTypeAhead(this.typeaheadDebounceInterval),e.panelClass&&this.panelClass instanceof Set&&(this.panelClass=Array.from(this.panelClass))}ngOnDestroy(){this._cleanupDetach?.(),this._keyManager?.destroy(),this._destroy.next(),this._destroy.complete(),this.stateChanges.complete()}toggle(){this.panelOpen?this.close():this.open()}open(){this._canOpen()&&(this._parentFormField&&(this._preferredOverlayOrigin=this._parentFormField.getConnectedOverlayOrigin()),this._cleanupDetach?.(),this._overlayWidth=this._getOverlayWidth(this._preferredOverlayOrigin),this._panelOpen=!0,this._overlayDir.positionChange.pipe(Qe(1)).subscribe(()=>{this._changeDetectorRef.detectChanges(),this._positioningSettled()}),this._overlayDir.attachOverlay(),this._keyManager.withHorizontalOrientation(null),this._highlightCorrectOption(),this._changeDetectorRef.markForCheck(),this.stateChanges.next(),Promise.resolve().then(()=>this.openedChange.emit(!0)))}close(){this._panelOpen&&(this._panelOpen=!1,this._exitAndDetach(),this._keyManager.withHorizontalOrientation(this._isRtl()?`rtl`:`ltr`),this._changeDetectorRef.markForCheck(),this._onTouched(),this.stateChanges.next(),Promise.resolve().then(()=>this.openedChange.emit(!1)))}_exitAndDetach(){if(this._animationsDisabled||!this.panel){this._detachOverlay();return}this._cleanupDetach?.(),this._cleanupDetach=()=>{t(),clearTimeout(i),this._cleanupDetach=void 0};let e=this.panel.nativeElement,t=this._renderer.listen(e,`animationend`,s=>{s.animationName===`_mat-select-exit`&&(this._cleanupDetach?.(),this._detachOverlay())}),i=setTimeout(()=>{this._cleanupDetach?.(),this._detachOverlay()},200);e.classList.add(`mat-select-panel-exit`)}_detachOverlay(){this._overlayDir.detachOverlay(),this._changeDetectorRef.markForCheck()}writeValue(e){this._assignValue(e)}registerOnChange(e){this._onChange=e}registerOnTouched(e){this._onTouched=e}setDisabledState(e){this.disabled=e,this._changeDetectorRef.markForCheck(),this.stateChanges.next()}get panelOpen(){return this._panelOpen}get selected(){return this.multiple?this._selectionModel?.selected||[]:this._selectionModel?.selected[0]}get triggerValue(){if(this.empty)return``;if(this._multiple){let e=this._selectionModel.selected.map(t=>t.viewValue);return this._isRtl()&&e.reverse(),e.join(`, `)}return this._selectionModel.selected[0].viewValue}updateErrorState(){this._errorStateTracker.updateErrorState()}_isRtl(){return this._dir?this._dir.value===`rtl`:!1}_handleKeydown(e){this.disabled||(this.panelOpen?this._handleOpenKeydown(e):this._handleClosedKeydown(e))}_handleClosedKeydown(e){let t=e.keyCode,i=t===40||t===38||t===37||t===39,s=t===13||t===32,f=this._keyManager;if(!f.isTyping()&&s&&!qt(e)||(this.multiple||e.altKey)&&i)e.preventDefault(),this.open();else if(!this.multiple){let k=this.selected;f.onKeydown(e);let g=this.selected;g&&k!==g&&this._liveAnnouncer.announce(g.viewValue,1e4)}}_handleOpenKeydown(e){let t=this._keyManager,i=e.keyCode,s=i===40||i===38,f=t.isTyping();if(s&&e.altKey)e.preventDefault(),this.close();else if(!f&&(i===13||i===32)&&t.activeItem&&!qt(e))e.preventDefault(),t.activeItem._selectViaInteraction();else if(!f&&this._multiple&&i===65&&e.ctrlKey){e.preventDefault();let k=this.options.some(g=>!g.disabled&&!g.selected);this.options.forEach(g=>{g.disabled||(k?g.select():g.deselect())})}else{let k=t.activeItemIndex;t.onKeydown(e),this._multiple&&s&&e.shiftKey&&t.activeItem&&t.activeItemIndex!==k&&t.activeItem._selectViaInteraction()}}_handleOverlayKeydown(e){e.keyCode===27&&!qt(e)&&(e.preventDefault(),this.close())}_onFocus(){this.disabled||(this._focused=!0,this.stateChanges.next())}_onBlur(){this._focused=!1,this._keyManager?.cancelTypeahead(),!this.disabled&&!this.panelOpen&&(this._onTouched(),this._changeDetectorRef.markForCheck(),this.stateChanges.next())}get empty(){return!this._selectionModel||this._selectionModel.isEmpty()}_initializeSelection(){Promise.resolve().then(()=>{this.ngControl&&(this._value=this.ngControl.value),this._setSelectionByValue(this._value),this.stateChanges.next()})}_setSelectionByValue(e){if(this.options.forEach(t=>t.setInactiveStyles()),this._selectionModel.clear(),this.multiple&&e)e.forEach(t=>this._selectOptionByValue(t)),this._sortValues();else{let t=this._selectOptionByValue(e);t?this._keyManager.updateActiveItem(t):this.panelOpen||this._keyManager.updateActiveItem(-1)}this._changeDetectorRef.markForCheck()}_selectOptionByValue(e){let t=this.options.find(i=>{if(this._selectionModel.isSelected(i))return!1;try{return(i.value!=null||this.canSelectNullableOptions)&&this._compareWith(i.value,e)}catch{return!1}});return t&&this._selectionModel.select(t),t}_assignValue(e){return e!==this._value||this._multiple&&Array.isArray(e)?(this.options&&this._setSelectionByValue(e),this._value=e,!0):!1}_skipPredicate=e=>this.panelOpen?!1:e.disabled;_getOverlayWidth(e){return this.panelWidth===`auto`?(e instanceof He$1?e.elementRef:e||this._elementRef).nativeElement.getBoundingClientRect().width:this.panelWidth===null?``:this.panelWidth}_syncParentProperties(){if(this.options)for(let e of this.options)e._changeDetectorRef.markForCheck()}_initKeyManager(){this._keyManager=new Me$1(this.options).withTypeAhead(this.typeaheadDebounceInterval).withVerticalOrientation().withHorizontalOrientation(this._isRtl()?`rtl`:`ltr`).withHomeAndEnd().withPageUpDown().withAllowedModifierKeys([`shiftKey`]).skipPredicate(this._skipPredicate),this._keyManager.tabOut.subscribe(()=>{this.panelOpen&&(!this.multiple&&this._keyManager.activeItem&&this._keyManager.activeItem._selectViaInteraction(),this.focus(),this.close())}),this._keyManager.change.subscribe(()=>{this._panelOpen&&this.panel?this._scrollOptionIntoView(this._keyManager.activeItemIndex||0):!this._panelOpen&&!this.multiple&&this._keyManager.activeItem&&this._keyManager.activeItem._selectViaInteraction()})}_resetOptions(){let e=gI(this.options.changes,this._destroy);this.optionSelectionChanges.pipe(Hn(e)).subscribe(t=>{this._onSelect(t.source,t.isUserInput),t.isUserInput&&!this.multiple&&this._panelOpen&&(this.close(),this.focus())}),gI(...this.options.map(t=>t._stateChanges)).pipe(Hn(e)).subscribe(()=>{this._changeDetectorRef.detectChanges(),this.stateChanges.next()})}_onSelect(e,t){let i=this._selectionModel.isSelected(e);!this.canSelectNullableOptions&&e.value==null&&!this._multiple?(e.deselect(),this._selectionModel.clear(),this.value!=null&&this._propagateChanges(e.value)):(i!==e.selected&&(e.selected?this._selectionModel.select(e):this._selectionModel.deselect(e)),t&&this._keyManager.setActiveItem(e),this.multiple&&(this._sortValues(),t&&this.focus())),i!==this._selectionModel.isSelected(e)&&this._propagateChanges(),this.stateChanges.next()}_sortValues(){if(this.multiple){let e=this.options.toArray();this._selectionModel.sort((t,i)=>this.sortComparator?this.sortComparator(t,i,e):e.indexOf(t)-e.indexOf(i)),this.stateChanges.next()}}_propagateChanges(e){let t;this.multiple?t=this.selected.map(i=>i.value):t=this.selected?this.selected.value:e,this._value=t,this.valueChange.emit(t),this._onChange(t),this.selectionChange.emit(this._getChangeEvent(t)),this._changeDetectorRef.markForCheck()}_highlightCorrectOption(){if(this._keyManager)if(this.empty){let e=-1;for(let t=0;t<this.options.length;t++)if(!this.options.get(t).disabled){e=t;break}this._keyManager.setActiveItem(e)}else this._keyManager.setActiveItem(this._selectionModel.selected[0])}_canOpen(){return!this._panelOpen&&!this.disabled&&this.options?.length>0&&!!this._overlayDir}focus(e){this._elementRef.nativeElement.focus(e)}_getPanelAriaLabelledby(){if(this.ariaLabel)return null;let e=this._parentFormField?.getLabelId()||null,t=e?e+` `:``;return this.ariaLabelledby?t+this.ariaLabelledby:e}_getAriaActiveDescendant(){return this.panelOpen&&this._keyManager&&this._keyManager.activeItem?this._keyManager.activeItem.id:null}_getTriggerAriaLabelledby(){if(this.ariaLabel)return null;let e=this._parentFormField?.getLabelId()||``;return this.ariaLabelledby&&(e+=` `+this.ariaLabelledby),e||(e=this._valueId),e}get describedByIds(){return this._elementRef.nativeElement.getAttribute(`aria-describedby`)?.split(` `)||[]}setDescribedByIds(e){let t=this._elementRef.nativeElement;e.length?t.setAttribute(`aria-describedby`,e.join(` `)):t.removeAttribute(`aria-describedby`)}onContainerClick(e){let t=D$1(e);t&&(t.tagName===`MAT-OPTION`||t.classList.contains(`cdk-overlay-backdrop`)||t.closest(`.mat-mdc-select-panel`))||(this.focus(),this.open())}get shouldLabelFloat(){return this.panelOpen||!this.empty||this.focused&&!!this.placeholder}static ɵfac=function(t){return new(t||n)};static ɵcmp=(function(){let e=[`trigger`],t=[`panel`],i=[[[`mat-select-trigger`]],`*`],s=[`mat-select-trigger`,`*`];function f(u,b){if(u&1&&(ec(0,`span`,4),iM(1),If()),u&2){let a=kT();DS(),oD(a.placeholder)}}function k(u,b){u&1&&_f(0)}function g(u,b){if(u&1&&(ec(0,`span`,11),iM(1),If()),u&2){let a=kT(2);DS(),oD(a.triggerValue)}}function S(u,b){if(u&1&&(ec(0,`span`,5),IT(1,k,1,0)(2,g,2,1,`span`,11),If()),u&2){let a=kT();DS(),bT(a.customTrigger?1:2)}}function m(u,b){if(u&1){let a=OT();ec(0,`div`,12,1),yc(`keydown`,function(O){ig(a);let Bt=kT();return sg(Bt._handleKeydown(O))}),_f(2,1),If()}if(u&2){let a=kT();Mf(a.panelClass),vc(`mat-select-panel-animations-enabled`,!a._animationsDisabled)(`mat-primary`,a._parentFormField?.color===`primary`)(`mat-accent`,a._parentFormField?.color===`accent`)(`mat-warn`,a._parentFormField?.color===`warn`)(`mat-undefined`,!a._parentFormField?.color),mr(`id`,a.id+`-panel`)(`aria-multiselectable`,a.multiple)(`aria-label`,a.ariaLabel||null)(`aria-labelledby`,a._getPanelAriaLabelledby())}}return gr({type:n,selectors:[[`mat-select`]],contentQueries:function(b,a,_){if(b&1&&Tf(_,Qt,5)(_,V,5)(_,we,5),b&2){let O;Wv(O=qv())&&(a.customTrigger=O.first),Wv(O=qv())&&(a.options=O),Wv(O=qv())&&(a.optionGroups=O)}},viewQuery:function(b,a){if(b&1&&Gv(e,5)(t,5)(Za,5),b&2){let _;Wv(_=qv())&&(a.trigger=_.first),Wv(_=qv())&&(a.panel=_.first),Wv(_=qv())&&(a._overlayDir=_.first)}},hostAttrs:[`role`,`combobox`,`aria-haspopup`,`listbox`,1,`mat-mdc-select`],hostVars:21,hostBindings:function(b,a){b&1&&yc(`keydown`,function(O){return a._handleKeydown(O)})(`focus`,function(){return a._onFocus()})(`blur`,function(){return a._onBlur()}),b&2&&(mr(`id`,a.id)(`tabindex`,a.disabled?-1:a.tabIndex)(`aria-controls`,a.panelOpen?a.id+`-panel`:null)(`aria-expanded`,a.panelOpen)(`aria-label`,a.ariaLabel||null)(`aria-required`,a.required.toString())(`aria-disabled`,a.disabled.toString())(`aria-invalid`,a.errorState)(`aria-activedescendant`,a._getAriaActiveDescendant()),vc(`mat-mdc-select-disabled`,a.disabled)(`mat-mdc-select-invalid`,a.errorState)(`mat-mdc-select-required`,a.required)(`mat-mdc-select-empty`,a.empty)(`mat-mdc-select-multiple`,a.multiple)(`mat-select-open`,a.panelOpen))},inputs:{userAriaDescribedBy:[0,`aria-describedby`,`userAriaDescribedBy`],panelClass:`panelClass`,disabled:[2,`disabled`,`disabled`,yr],disableRipple:[2,`disableRipple`,`disableRipple`,yr],tabIndex:[2,`tabIndex`,`tabIndex`,u=>u==null?0:tN(u)],hideSingleSelectionIndicator:[2,`hideSingleSelectionIndicator`,`hideSingleSelectionIndicator`,yr],placeholder:`placeholder`,required:[2,`required`,`required`,yr],multiple:[2,`multiple`,`multiple`,yr],disableOptionCentering:[2,`disableOptionCentering`,`disableOptionCentering`,yr],compareWith:`compareWith`,value:`value`,ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`],errorStateMatcher:`errorStateMatcher`,typeaheadDebounceInterval:[2,`typeaheadDebounceInterval`,`typeaheadDebounceInterval`,tN],sortComparator:`sortComparator`,id:`id`,panelWidth:`panelWidth`,canSelectNullableOptions:[2,`canSelectNullableOptions`,`canSelectNullableOptions`,yr]},outputs:{openedChange:`openedChange`,_openedStream:`opened`,_closedStream:`closed`,selectionChange:`selectionChange`,valueChange:`valueChange`},exportAs:[`matSelect`],features:[dD([{provide:wt,useExisting:n},{provide:Se,useExisting:n}]),pr],ngContentSelectors:s,decls:11,vars:10,consts:[[`fallbackOverlayOrigin`,`cdkOverlayOrigin`,`trigger`,``],[`panel`,``],[`cdk-overlay-origin`,``,1,`mat-mdc-select-trigger`,3,`click`],[1,`mat-mdc-select-value`],[1,`mat-mdc-select-placeholder`,`mat-mdc-select-min-line`],[1,`mat-mdc-select-value-text`],[1,`mat-mdc-select-arrow-wrapper`],[1,`mat-mdc-select-arrow`],[`viewBox`,`0 0 24 24`,`width`,`24px`,`height`,`24px`,`focusable`,`false`,`aria-hidden`,`true`],[`d`,`M7 10l5 5 5-5z`],[`cdk-connected-overlay`,``,`cdkConnectedOverlayHasBackdrop`,``,`cdkConnectedOverlayBackdropClass`,`cdk-overlay-transparent-backdrop`,3,`detach`,`backdropClick`,`overlayKeydown`,`cdkConnectedOverlayDisableClose`,`cdkConnectedOverlayPanelClass`,`cdkConnectedOverlayScrollStrategy`,`cdkConnectedOverlayOrigin`,`cdkConnectedOverlayPositions`,`cdkConnectedOverlayWidth`,`cdkConnectedOverlayFlexibleDimensions`,`cdkConnectedOverlayUsePopover`],[1,`mat-mdc-select-min-line`],[`role`,`listbox`,`tabindex`,`-1`,1,`mat-mdc-select-panel`,`mdc-menu-surface`,`mdc-menu-surface--open`,3,`keydown`]],template:function(b,a){if(b&1&&(Sf(i),ec(0,`div`,2,0),yc(`click`,function(){return a.open()}),ec(3,`div`,3),IT(4,f,2,1,`span`,4)(5,S,3,1,`span`,5),If(),ec(6,`div`,6)(7,`div`,7),vg(),ec(8,`svg`,8),mc(9,`path`,9),If()()()(),Pv(10,m,3,16,`ng-template`,10),yc(`detach`,function(){return a.close()})(`backdropClick`,function(){return a.close()})(`overlayKeydown`,function(O){return a._handleOverlayKeydown(O)})),b&2){let _=jT(1);DS(3),mr(`id`,a._valueId),DS(),bT(a.empty?4:5),DS(6),Uv(`cdkConnectedOverlayDisableClose`,!0)(`cdkConnectedOverlayPanelClass`,a._overlayPanelClass)(`cdkConnectedOverlayScrollStrategy`,a._scrollStrategy)(`cdkConnectedOverlayOrigin`,a._preferredOverlayOrigin||_)(`cdkConnectedOverlayPositions`,a._positions)(`cdkConnectedOverlayWidth`,a._overlayWidth)(`cdkConnectedOverlayFlexibleDimensions`,!0)(`cdkConnectedOverlayUsePopover`,a._popoverLocation)}},dependencies:[He$1,Za],styles:[`@keyframes _mat-select-enter {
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
`],encapsulation:2})})()}return n})();var ke=(()=>{class n{static ɵfac=function(t){return new(t||n)};static ɵmod=Jt$1({type:n});static ɵinj=vt({imports:[V,Sw]})}return n})();var Vt=(()=>{class n{static ɵfac=function(t){return new(t||n)};static ɵmod=Jt$1({type:n});static ɵinj=vt({imports:[ma,ke,Sw,Xn,Dt$1,ke]})}return n})();var Ut=[`sentinel`];var $t=()=>[1,2,3,4,5,6,7,8];var Lt=(n,l)=>l.name;var Xt=(n,l)=>l.id;function Jt(n,l){if(n&1){let e=OT();ec(0,`button`,9),yc(`click`,function(){ig(e);let i=kT(),s=jT(7);return i.set(`q`,``),sg(s.focus())}),ec(1,`mat-icon`),iM(2,`close`),If()()}}function Zt(n,l){if(n&1){let e=OT();ec(0,`div`,7)(1,`mat-icon`,4),iM(2,`cloud_off`),If(),ec(3,`h2`),iM(4,`No se pudo cargar el catálogo`),If(),ec(5,`p`),iM(6,`Revisa que `),ec(7,`code`),iM(8,`public/data/db.json`),If(),iM(9,` exista y sea un JSON válido.`),If(),ec(10,`button`,10),yc(`click`,function(){ig(e);let i=kT();return sg(i.catalog.reload())}),iM(11,`Reintentar`),If()()}}function en(n,l){n&1&&(ec(0,`div`,11),mc(1,`div`,12)(2,`div`,13)(3,`div`,14),If())}function tn(n,l){n&1&&(ec(0,`div`,8),TT(1,en,4,0,`div`,11,_T),If()),n&2&&(DS(),MT(hM(0,$t)))}function nn(n,l){if(n&1){let e=OT();ec(0,`button`,16),yc(`click`,function(){let i=ig(e).$implicit,s=kT(2);return sg(s.set(`coleccion`,s.filters().collection===i.name?``:i.name))}),ec(1,`span`,17)(2,`img`,32),yc(`error`,function(i){ig(e);let s=kT(2);return sg(s.useDefault(i))}),If()(),ec(3,`span`),iM(4),If()()}if(n&2){let e=l.$implicit,t=kT(2);vc(`on`,t.filters().collection===e.name),mr(`aria-pressed`,t.filters().collection===e.name),DS(2),Uv(`src`,t.cover(`colecciones`,e.name)),DS(2),oD(e.name)}}function an(n,l){if(n&1){let e=OT();ec(0,`mat-option`,23)(1,`span`,33)(2,`img`,34),yc(`error`,function(i){ig(e);let s=kT(2);return sg(s.useDefault(i))}),If(),iM(3),If()()}if(n&2){let e=l.$implicit,t=kT(2);Uv(`value`,e.name),DS(2),Uv(`src`,t.cover(`categorias`,e.name)),DS(),iD(` `,e.name,` (`,e.count,`)`)}}function on(n,l){if(n&1){let e=OT();ec(0,`button`,35),yc(`click`,function(){ig(e);let i=kT(2);return sg(i.clear())}),iM(1,`Quitar filtros`),If()}}function rn(n,l){if(n&1&&(ec(0,`li`),hi(`enter`),mc(1,`app-product-card`,39),If()),n&2){let e=l.$implicit,t=l.$index;Xv(`--%NS%i`,t%8),DS(),Uv(`product`,e)(`eager`,t<4)}}function ln(n,l){n&1&&(ec(0,`div`,38,1),mc(2,`i`)(3,`i`)(4,`i`),If())}function sn(n,l){if(n&1&&(ec(0,`ul`,36),TT(1,rn,2,4,`li`,37,Xt),If(),IT(3,ln,5,0,`div`,38)),n&2){let e=kT(2);DS(),MT(e.shown()),DS(2),bT(e.shown().length<e.results().length?3:-1)}}function cn(n,l){if(n&1){let e=OT();ec(0,`div`,31)(1,`mat-icon`,4),iM(2,`search_off`),If(),ec(3,`h2`),iM(4,`No hay productos con esos filtros`),If(),ec(5,`p`),iM(6,`Prueba con otra palabra o quita los filtros.`),If(),ec(7,`button`,10),yc(`click`,function(){ig(e);let i=kT(2);return sg(i.clear())}),iM(8,`Ver todo`),If()()}}function dn(n,l){if(n&1){let e=OT();ec(0,`nav`,15)(1,`button`,16),yc(`click`,function(){ig(e);let i=kT();return sg(i.set(`coleccion`,``))}),ec(2,`span`,17)(3,`mat-icon`),iM(4,`apps`),If()(),ec(5,`span`),iM(6,`Todo`),If()(),TT(7,nn,5,5,`button`,18,Lt),If(),ec(9,`div`,19)(10,`mat-form-field`,20)(11,`mat-label`),iM(12,`Categoría`),If(),ec(13,`mat-select`,21),yc(`selectionChange`,function(i){ig(e);let s=kT();return sg(s.set(`categoria`,i.value))}),ec(14,`mat-option`,22),iM(15,`Todas`),If(),TT(16,an,4,4,`mat-option`,23,Lt),If()(),ec(18,`mat-form-field`,20)(19,`mat-label`),iM(20,`Ordenar`),If(),ec(21,`mat-select`,21),yc(`selectionChange`,function(i){ig(e);let s=kT();return sg(s.set(`orden`,i.value))}),ec(22,`mat-option`,24),iM(23,`Más recientes`),If(),ec(24,`mat-option`,25),iM(25,`Menor precio`),If(),ec(26,`mat-option`,26),iM(27,`Mayor precio`),If(),ec(28,`mat-option`,27),iM(29,`Nombre (A–Z)`),If()()()(),ec(30,`div`,28)(31,`p`,29),iM(32),If(),IT(33,on,2,0,`button`,30),If(),IT(34,sn,4,1)(35,cn,9,0,`div`,31)}if(n&2){let e=kT();DS(),vc(`on`,!e.filters().collection),mr(`aria-pressed`,!e.filters().collection),DS(6),MT(e.collections()),DS(6),Uv(`value`,e.filters().category),DS(3),MT(e.categories()),DS(5),Uv(`value`,e.filters().sort),DS(11),iD(``,e.results().length,` `,e.results().length===1?`producto`:`productos`),DS(),bT(e.filtered()?33:-1),DS(),bT(e.results().length?34:35)}}var zt=class n{catalog=h(s);router=h(Ro);q=Bi();coleccion=Bi();categoria=Bi();orden=Bi();filters=qe(()=>({q:this.q()??``,collection:this.coleccion()??``,category:this.categoria()??``,sort:this.orden()??`recientes`}));results=qe(()=>t9(this.catalog.products(),this.filters()));collections=qe(()=>n9(this.catalog.products(),`collection`));categories=qe(()=>n9(this.catalog.products(),`category`));covers=Mz(()=>`data/portadas.json`);cover(l,e){let t=this.covers.hasValue()?this.covers.value()[l]:void 0;return Object.entries(t??{}).find(([s])=>Rw(s)===Rw(e))?.[1]||`img/portada.svg`}useDefault(l){let e=l.target;e.src.endsWith(`img/portada.svg`)||(e.src=`img/portada.svg`)}filtered=qe(()=>{let l=this.filters();return!!(l.q||l.collection||l.category)});filterKey=qe(()=>JSON.stringify(this.filters()));visible=qe(()=>{let l=this.catalog.paging();return l.key===this.filterKey()?l.count:25});shown=qe(()=>this.results().slice(0,this.visible()));sentinel=k$(`sentinel`);constructor(){Ia(l=>{let e=this.sentinel()?.nativeElement,t=this.visible(),i=this.filterKey();if(!e)return;let s=new IntersectionObserver(([f])=>{f.isIntersecting&&(s.disconnect(),this.catalog.paging.set({key:i,count:t+25}))},{rootMargin:`400px`});s.observe(e),l(()=>s.disconnect())})}set(l,e){this.router.navigate([],{queryParams:{[l]:e||null},queryParamsHandling:`merge`,replaceUrl:!0,scroll:`manual`})}clear(){this.router.navigate([],{queryParams:{},replaceUrl:!0,scroll:`manual`})}static ɵfac=function(e){return new(e||n)};static ɵcmp=gr({type:n,selectors:[[`app-catalog`]],viewQuery:function(e,t){e&1&&Zv(t.sentinel,Ut,5),e&2&&FT()},inputs:{q:[1,`q`],coleccion:[1,`coleccion`],categoria:[1,`categoria`],orden:[1,`orden`]},decls:12,vars:3,consts:[[`search`,``],[`sentinel`,``],[1,`page`],[`role`,`search`,1,`search`],[`aria-hidden`,`true`],[`type`,`search`,`placeholder`,`Buscar llaveros, stickers, Harry Potter…`,`aria-label`,`Buscar productos`,`autocomplete`,`off`,3,`input`,`value`],[`mat-icon-button`,``,`type`,`button`,`aria-label`,`Borrar búsqueda`],[`role`,`alert`,1,`state`],[`aria-hidden`,`true`,1,`grid`],[`mat-icon-button`,``,`type`,`button`,`aria-label`,`Borrar búsqueda`,3,`click`],[`mat-flat-button`,``,`type`,`button`,3,`click`],[1,`ghost`],[1,`skeleton`,`image`],[1,`skeleton`,`line`],[1,`skeleton`,`line`,`short`],[`aria-label`,`Colecciones`,1,`shelf`],[`type`,`button`,3,`click`],[1,`thumb`],[`type`,`button`,3,`on`],[1,`toolbar`],[`appearance`,`outline`,`subscriptSizing`,`dynamic`],[3,`selectionChange`,`value`],[`value`,``],[3,`value`],[`value`,`recientes`],[`value`,`precio-asc`],[`value`,`precio-desc`],[`value`,`nombre`],[1,`summary`],[`aria-live`,`polite`],[`mat-button`,``,`type`,`button`],[1,`state`],[`alt`,``,`loading`,`lazy`,`referrerpolicy`,`no-referrer`,3,`error`,`src`],[1,`option`],[`alt`,``,`loading`,`lazy`,`referrerpolicy`,`no-referrer`,1,`option-cover`,3,`error`,`src`],[`mat-button`,``,`type`,`button`,3,`click`],[1,`grid`],[3,`--%NS%i`],[`role`,`status`,`aria-label`,`Cargando más productos`,1,`more`],[3,`product`,`eager`]],template:function(e,t){if(e&1){let i=OT();ec(0,`div`,2)(1,`h1`),iM(2,`Encuentra tu próximo favorito`),If(),ec(3,`div`,3)(4,`mat-icon`,4),iM(5,`search`),If(),ec(6,`input`,5,0),yc(`input`,function(){ig(i);let f=jT(7);return sg(t.set(`q`,f.value))}),If(),IT(8,Jt,3,0,`button`,6),If(),IT(9,Zt,12,0,`div`,7)(10,tn,3,1,`div`,8)(11,dn,36,9),If()}e&2&&(DS(6),Uv(`value`,t.filters().q),DS(2),bT(t.filters().q?8:-1),DS(),bT(t.catalog.error()?9:t.catalog.loading()?10:11))},dependencies:[Dt,Mr,ze,Va,Dt$1,Zn,Mt,$G,p0,qa,Vt,Oe,V],styles:[`h1[_ngcontent-%COMP%]{font-size:clamp(1.7rem,4vw,2.6rem);font-weight:800;margin-bottom:20px}.search[_ngcontent-%COMP%]{display:flex;align-items:center;gap:12px;height:60px;padding:0 12px 0 20px;max-width:640px;background:var(--%NS%surface);border:2px solid transparent;border-radius:999px;transition:border-color .2s}.search[_ngcontent-%COMP%]:focus-within{border-color:var(--%NS%brand)}.search[_ngcontent-%COMP%] > mat-icon[_ngcontent-%COMP%]{color:var(--%NS%muted);flex:none}input[_ngcontent-%COMP%]{flex:1;min-width:0;border:0;outline:0;background:none;color:inherit;font:500 1rem var(--%NS%font-body)}input[_ngcontent-%COMP%]::-webkit-search-cancel-button{display:none}.shelf[_ngcontent-%COMP%]{display:flex;gap:14px;overflow-x:auto;padding:24px 4px 8px;margin-inline:-4px;scrollbar-width:none}.shelf[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{flex:0 0 92px;display:flex;flex-direction:column;align-items:center;gap:8px;padding:0;border:0;background:none;cursor:pointer;color:var(--%NS%muted);font-size:.84rem;font-weight:600;line-height:1.25}.thumb[_ngcontent-%COMP%]{width:76px;height:76px;display:grid;place-items:center;overflow:hidden;border-radius:24px;background:var(--%NS%surface);color:var(--%NS%brand);border:3px solid var(--%NS%surface);transition:border-color .25s,border-radius .3s var(--%NS%ease)}.thumb[_ngcontent-%COMP%]   img[_ngcontent-%COMP%]{width:100%;height:100%;object-fit:contain}.shelf[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover   .thumb[_ngcontent-%COMP%]{border-radius:38px}.shelf[_ngcontent-%COMP%]   button.on[_ngcontent-%COMP%]{color:var(--%NS%ink)}.shelf[_ngcontent-%COMP%]   button.on[_ngcontent-%COMP%]   .thumb[_ngcontent-%COMP%]{border-color:var(--%NS%brand);border-radius:38px}.toolbar[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(3,minmax(0,220px));gap:12px;margin-top:16px}mat-form-field[_ngcontent-%COMP%]{--%NS%mat-form-field-outlined-container-shape: 14px}@media(max-width:599px){.toolbar[_ngcontent-%COMP%]{grid-template-columns:1fr 1fr}.toolbar[_ngcontent-%COMP%]   mat-form-field[_ngcontent-%COMP%]:last-child{grid-column:1/-1}}.summary[_ngcontent-%COMP%]{display:flex;align-items:center;justify-content:space-between;min-height:56px;color:var(--%NS%muted)}.grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(240px,50% - 8px),1fr));gap:16px;list-style:none;margin:0;padding:0}.enter[_ngcontent-%COMP%]{animation:_ngcontent-%COMP%_rise .45s var(--%NS%ease) both;animation-delay:calc(var(--%NS%i) * 40ms)}@keyframes _ngcontent-%COMP%_rise{0%{opacity:0;transform:translateY(14px)}}.ghost[_ngcontent-%COMP%]{background:var(--%NS%surface);border-radius:var(--%NS%radius);padding:8px 8px 20px}.image[_ngcontent-%COMP%]{aspect-ratio:1;border-radius:14px}.line[_ngcontent-%COMP%]{height:14px;margin:14px 6px 0;border-radius:8px}.short[_ngcontent-%COMP%]{width:45%}.state[_ngcontent-%COMP%]{text-align:center;padding:56px 16px;color:var(--%NS%muted)}.state[_ngcontent-%COMP%] > mat-icon[_ngcontent-%COMP%]{font-size:48px;width:48px;height:48px;color:var(--%NS%brand)}.state[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]{color:var(--%NS%ink);margin-top:12px;font-size:1.3rem}.more[_ngcontent-%COMP%]{display:flex;justify-content:center;gap:8px;padding:32px}.more[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{width:10px;height:10px;border-radius:50%;background:var(--%NS%brand);animation:_ngcontent-%COMP%_bounce .6s ease-in-out infinite alternate}.more[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]:nth-child(2){animation-delay:.15s}.more[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]:nth-child(3){animation-delay:.3s}@keyframes _ngcontent-%COMP%_bounce{to{opacity:.25;translate:0 -6px}}@media(hover:hover){.shelf[_ngcontent-%COMP%]{scrollbar-width:thin}}`]})};export{zt as Catalog};