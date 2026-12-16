import{c as we,r as Me}from"./chunk-15H-miWR.js";import{$n as or,A as Ek,An as i0,At as R0,Br as z,C as Bt,Cn as g,Cr as uY,Dn as gu,Dr as ve,Dt as Qc,E as Cs,En as gl,Er as um,Et as QM,F as Gg,Ft as Se,G as I_,Gn as me,Gt as V0,H as Hq,Hr as ze$1,I as Go,In as j_,Ir as xm,It as Sm,J as JM,Jn as n7,Jt as W3,Kn as mi,L as H,Lr as xn$1,Lt as T_,Mn as ie,Mr as we$1,Nn as iv,Nr as wq,On as hl,Or as vi,Ot as Qt,Pr as wt,Pt as Rt,Qn as ns,Qt as Wp,Rn as k,Rr as y,Rt as Tm,S as Br,Sn as fk,Sr as u0,T as Cm,Tn as gi,Tr as uk,Ur as zo,Ut as Up,V as Hp,Vn as l0,W as ID,Wn as lm,Wr as zp,Wt as Ur,X as Jr,Yn as na,Z as Jt,a as kt,an as __,ar as qD,b as B_,bn as eo,c as tt,cn as ae,cr as qt,dn as bu,dt as N,er as ot,ft as N_,gt as Nr,hn as dY,hr as st,in as Z,ir as qC,kr as vo,ln as at,lr as ra,lt as Mm,m as $p,mn as ct,mt as Ni,nr as pt,on as _q,or as qg,ot as Le$1,p as $o,pr as sh,q as J,qn as ml,qt as Vp,rr as pu,sr as qo,st as M,tr as p,u as $,ur as s0,ut as Mn$1,v as At,vn as e0,vr as tY,vt as O7,w as C_,wn as ge,x as Bp,xn as fY,xr as to,y as B5,yt as Ok,zn as kk,zr as yt,zt as Tu}from"./main-WR3KVBYP.js";import{A as xe,C as ei,O as qa,S as Zn,a as Et,d as K,i as Dt,j as xt,k as wt$1,l as Ja,n as Bn$1,o as Ft,p as Mt,r as Ct,x as Ye}from"./chunk-CFZuJclO.js";import"./chunk-CRJwT6gt.js";var Le=new y(`MAT_OPTION_PARENT_COMPONENT`);var ze=new y(`MatOptgroup`);var Fe=class{source;isUserInput;constructor(l,e=!1){this.source=l,this.isUserInput=e}};var Y=(()=>{class i{_element=p(Z);_changeDetectorRef=p(qo);_parent=p(Le,{optional:!0});group=p(ze,{optional:!0});_signalDisableRipple=!1;_selected=!1;_active=!1;_mostRecentViewValue=``;get multiple(){return this._parent&&this._parent.multiple}get selected(){return this._selected}value;id=p(ra).getId(`mat-option-`);get disabled(){return this.group&&this.group.disabled||this._disabled()}set disabled(e){this._disabled.set(e)}_disabled=$(!1);get disableRipple(){return this._signalDisableRipple?this._parent.disableRipple():!!this._parent?.disableRipple}get hideSingleSelectionIndicator(){return!!(this._parent&&this._parent.hideSingleSelectionIndicator)}onSelectionChange=new J;_text;_stateChanges=new N;constructor(){let e=p(wt);e.load(ID),e.load(na),this._signalDisableRipple=!!this._parent&&qt(this._parent.disableRipple)}get active(){return this._active}get viewValue(){return(this._text?.nativeElement.textContent||``).trim()}select(e=!0){this._selected||(this._selected=!0,this._changeDetectorRef.markForCheck(),e&&this._emitSelectionChangeEvent())}deselect(e=!0){this._selected&&(this._selected=!1,this._changeDetectorRef.markForCheck(),e&&this._emitSelectionChangeEvent())}focus(e,t){let n=this._getHostElement();typeof n.focus==`function`&&n.focus(t)}setActiveStyles(){this._active||(this._active=!0,this._changeDetectorRef.markForCheck())}setInactiveStyles(){this._active&&(this._active=!1,this._changeDetectorRef.markForCheck())}getLabel(){return this.viewValue}_handleKeydown(e){(e.keyCode===13||e.keyCode===32)&&!bu(e)&&(this._selectViaInteraction(),e.preventDefault())}_selectViaInteraction(){this.disabled||(this._selected=this.multiple?!this._selected:!0,this._changeDetectorRef.markForCheck(),this._emitSelectionChangeEvent(!0))}_getTabIndex(){return this.disabled?`-1`:`0`}_getHostElement(){return this._element.nativeElement}ngAfterViewChecked(){if(this._selected){let e=this.viewValue;e!==this._mostRecentViewValue&&(this._mostRecentViewValue&&this._stateChanges.next(),this._mostRecentViewValue=e)}}ngOnDestroy(){this._stateChanges.complete()}_emitSelectionChangeEvent(e=!1){this.onSelectionChange.emit(new Fe(this,e))}static ɵfac=function(t){return new(t||i)};static ɵcmp=(function(){let e=[`text`],t=[[[`mat-icon`]],`*`],n=[`mat-icon`,`*`];function o(g,k){if(g&1&&hl(0,`mat-pseudo-checkbox`,1),g&2){let h=s0();C_(`disabled`,h.disabled)(`state`,h.selected?`checked`:`unchecked`)}}function c(g,k){if(g&1&&hl(0,`mat-pseudo-checkbox`,3),g&2){let h=s0();C_(`disabled`,h.disabled)}}function b(g,k){if(g&1&&(Qc(0,`span`,4),R0(1),Bp()),g&2){let h=s0();Br(),Wp(`(`,h.group.label,`)`)}}return Se({type:i,selectors:[[`mat-option`]],viewQuery:function(k,h){if(k&1&&Up(e,7),k&2){let f;Hp(f=$p())&&(h._text=f.first)}},hostAttrs:[`role`,`option`,1,`mat-mdc-option`,`mdc-list-item`],hostVars:11,hostBindings:function(k,h){k&1&&ml(`click`,function(){return h._selectViaInteraction()})(`keydown`,function(v){return h._handleKeydown(v)}),k&2&&(I_(`id`,h.id),xn$1(`aria-selected`,h.selected)(`aria-disabled`,h.disabled.toString()),yt(`mdc-list-item--selected`,h.selected)(`mat-mdc-option-multiple`,h.multiple)(`mat-mdc-option-active`,h.active)(`mdc-list-item--disabled`,h.disabled))},inputs:{value:`value`,id:`id`,disabled:[2,`disabled`,`disabled`,ae]},outputs:{onSelectionChange:`onSelectionChange`},exportAs:[`matOption`],ngContentSelectors:n,decls:8,vars:5,consts:[[`text`,``],[`aria-hidden`,`true`,1,`mat-mdc-option-pseudo-checkbox`,3,`disabled`,`state`],[1,`mdc-list-item__primary-text`],[`state`,`checked`,`aria-hidden`,`true`,`appearance`,`minimal`,1,`mat-mdc-option-pseudo-checkbox`,3,`disabled`],[1,`cdk-visually-hidden`],[`aria-hidden`,`true`,`mat-ripple`,``,1,`mat-mdc-option-ripple`,`mat-focus-indicator`,3,`matRippleTrigger`,`matRippleDisabled`]],template:function(k,h){k&1&&(Mn$1(t),$o(0,o,1,2,`mat-pseudo-checkbox`,1),at(1),Qc(2,`span`,2,0),at(4,1),Bp(),$o(5,c,1,1,`mat-pseudo-checkbox`,3),$o(6,b,2,1,`span`,4),hl(7,`div`,5)),k&2&&(zo(h.multiple?0:-1),Br(5),zo(!h.multiple&&h.selected&&!h.hideSingleSelectionIndicator?5:-1),Br(),zo(h.group&&h.group._inert?6:-1),Br(),C_(`matRippleTrigger`,h._getHostElement())(`matRippleDisabled`,h.disabled||h.disableRipple))},dependencies:[Ja,n7],styles:[`.mat-mdc-option {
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
`],encapsulation:2})})()}return i})();function an(i,l,e){if(e.length){let t=l.toArray(),n=e.toArray(),o=0;for(let c=0;c<i+1;c++)t[c].group&&t[c].group===n[o]&&o++;return o}return 0}function rn(i,l,e,t){return i<e?i:i+l>e+t?Math.max(0,i-t+l):e}var bn=new y(`mat-select-scroll-strategy`,{providedIn:`root`,factory:()=>{let i=p(z);return()=>Sm(i)}});var vn=new y(`MAT_SELECT_CONFIG`);var xn=new y(`MatSelectTrigger`);var Be=class{source;value;constructor(l,e){this.source=l,this.value=e}};var Ge=(()=>{class i{_viewportRuler=p(to);_changeDetectorRef=p(qo);_elementRef=p(Z);_dir=p(gi,{optional:!0});_idGenerator=p(ra);_renderer=p(ot);_parentFormField=p(Et,{optional:!0});ngControl=p(K,{self:!0,optional:!0});_liveAnnouncer=p(wq);_defaultOptions=p(vn,{optional:!0});_animationsDisabled=mi();_popoverLocation;_initialized=new N;_cleanupDetach;options;optionGroups;customTrigger;_positions=[{originX:`start`,originY:`bottom`,overlayX:`start`,overlayY:`top`},{originX:`end`,originY:`bottom`,overlayX:`end`,overlayY:`top`},{originX:`start`,originY:`top`,overlayX:`start`,overlayY:`bottom`,panelClass:`mat-mdc-select-panel-above`},{originX:`end`,originY:`top`,overlayX:`end`,overlayY:`bottom`,panelClass:`mat-mdc-select-panel-above`}];_scrollOptionIntoView(e){let t=this.options.toArray()[e];if(t){let n=this.panel.nativeElement,o=an(e,this.options,this.optionGroups),c=t._getHostElement();e===0&&o===1?n.scrollTop=0:n.scrollTop=rn(c.offsetTop,c.offsetHeight,n.scrollTop,n.offsetHeight)}}_positioningSettled(){this._scrollOptionIntoView(this._keyManager.activeItemIndex||0)}_getChangeEvent(e){return new Be(this,e)}_scrollStrategyFactory=p(bn);_panelOpen=!1;_compareWith=(e,t)=>e===t;_uid=this._idGenerator.getId(`mat-select-`);_triggerAriaLabelledBy=null;_previousControl;_destroy=new N;_errorStateTracker;stateChanges=new N;disableAutomaticLabeling=!0;userAriaDescribedBy;_selectionModel;_keyManager;_preferredOverlayOrigin;_overlayWidth;_onChange=()=>{};_onTouched=()=>{};_valueId=this._idGenerator.getId(`mat-select-value-`);_scrollStrategy;_overlayPanelClass=this._defaultOptions?.overlayPanelClass||``;get focused(){return this._focused||this._panelOpen}_focused=!1;controlType=`mat-select`;trigger;panel;_overlayDir;panelClass;disabled=!1;get disableRipple(){return this._disableRipple()}set disableRipple(e){this._disableRipple.set(e)}_disableRipple=$(!1);tabIndex=0;get hideSingleSelectionIndicator(){return this._hideSingleSelectionIndicator}set hideSingleSelectionIndicator(e){this._hideSingleSelectionIndicator=e,this._syncParentProperties()}_hideSingleSelectionIndicator=this._defaultOptions?.hideSingleSelectionIndicator??!1;get placeholder(){return this._placeholder}set placeholder(e){this._placeholder=e,this.stateChanges.next()}_placeholder;get required(){return this._required??this.ngControl?.control?.hasValidator(xe.required)??!1}set required(e){this._required=e,this.stateChanges.next()}_required;get multiple(){return this._multiple}set multiple(e){this._selectionModel,this._multiple=e}_multiple=!1;disableOptionCentering=this._defaultOptions?.disableOptionCentering??!1;get compareWith(){return this._compareWith}set compareWith(e){this._compareWith=e,this._selectionModel&&this._initializeSelection()}get value(){return this._value}set value(e){this._assignValue(e)&&this._onChange(e)}_value;ariaLabel=``;ariaLabelledby;get errorStateMatcher(){return this._errorStateTracker.matcher}set errorStateMatcher(e){this._errorStateTracker.matcher=e}typeaheadDebounceInterval;sortComparator;get id(){return this._id}set id(e){this._id=e||this._uid,this.stateChanges.next()}_id;get errorState(){return this._errorStateTracker.errorState}set errorState(e){this._errorStateTracker.errorState=e}panelWidth=this._defaultOptions&&typeof this._defaultOptions.panelWidth<`u`?this._defaultOptions.panelWidth:`auto`;canSelectNullableOptions=this._defaultOptions?.canSelectNullableOptions??!1;optionSelectionChanges=Ni(()=>{let e=this.options;return e?e.changes.pipe(vo(e),Le$1(()=>qC(...e.map(t=>t.onSelectionChange)))):this._initialized.pipe(Le$1(()=>this.optionSelectionChanges))});openedChange=new J;_openedStream=this.openedChange.pipe(me(e=>e),H(()=>{}));_closedStream=this.openedChange.pipe(me(e=>!e),H(()=>{}));selectionChange=new J;valueChange=new J;constructor(){let e=p(ei),t=p(xt,{optional:!0}),n=p(Ct,{optional:!0}),o=p(new Go(`tabindex`),{optional:!0}),c=p(xm,{optional:!0}),b=p(Bn$1,{optional:!0,self:!0});this.ngControl&&(this.ngControl.valueAccessor=this),this._defaultOptions?.typeaheadDebounceInterval!=null&&(this.typeaheadDebounceInterval=this._defaultOptions.typeaheadDebounceInterval),this._errorStateTracker=new Ye(e,b||this.ngControl,n,t,this.stateChanges),this._scrollStrategy=this._scrollStrategyFactory(),this.tabIndex=o==null?0:parseInt(o)||0,this._popoverLocation=c?.usePopover===!1?null:`inline`,this.id=this.id}ngOnInit(){this._selectionModel=new Ft(this.multiple),this.stateChanges.next(),this._viewportRuler.change().pipe(Bt(this._destroy)).subscribe(()=>{this.panelOpen&&(this._overlayWidth=this._getOverlayWidth(this._preferredOverlayOrigin),this._changeDetectorRef.detectChanges())})}ngAfterContentInit(){this._initialized.next(),this._initialized.complete(),this._initKeyManager(),this._selectionModel.changed.pipe(Bt(this._destroy)).subscribe(e=>{e.added.forEach(t=>t.select()),e.removed.forEach(t=>t.deselect())}),this.options.changes.pipe(vo(null),Bt(this._destroy)).subscribe(()=>{this._resetOptions(),this._initializeSelection()})}ngDoCheck(){let e=this._getTriggerAriaLabelledby(),t=this.ngControl;if(e!==this._triggerAriaLabelledBy){let n=this._elementRef.nativeElement;this._triggerAriaLabelledBy=e,e?n.setAttribute(`aria-labelledby`,e):n.removeAttribute(`aria-labelledby`)}t&&(this._previousControl!==t.control&&(this._previousControl!==void 0&&t.disabled!==null&&t.disabled!==this.disabled&&(this.disabled=t.disabled),this._previousControl=t.control),this.updateErrorState())}ngOnChanges(e){(e.disabled||e.userAriaDescribedBy)&&this.stateChanges.next(),e.typeaheadDebounceInterval&&this._keyManager&&this._keyManager.withTypeAhead(this.typeaheadDebounceInterval),e.panelClass&&this.panelClass instanceof Set&&(this.panelClass=Array.from(this.panelClass))}ngOnDestroy(){this._cleanupDetach?.(),this._keyManager?.destroy(),this._destroy.next(),this._destroy.complete(),this.stateChanges.complete()}toggle(){this.panelOpen?this.close():this.open()}open(){this._canOpen()&&(this._parentFormField&&(this._preferredOverlayOrigin=this._parentFormField.getConnectedOverlayOrigin()),this._cleanupDetach?.(),this._overlayWidth=this._getOverlayWidth(this._preferredOverlayOrigin),this._panelOpen=!0,this._overlayDir.positionChange.pipe(pt(1)).subscribe(()=>{this._changeDetectorRef.detectChanges(),this._positioningSettled()}),this._overlayDir.attachOverlay(),this._keyManager.withHorizontalOrientation(null),this._highlightCorrectOption(),this._changeDetectorRef.markForCheck(),this.stateChanges.next(),Promise.resolve().then(()=>this.openedChange.emit(!0)))}close(){this._panelOpen&&(this._panelOpen=!1,this._exitAndDetach(),this._keyManager.withHorizontalOrientation(this._isRtl()?`rtl`:`ltr`),this._changeDetectorRef.markForCheck(),this._onTouched(),this.stateChanges.next(),Promise.resolve().then(()=>this.openedChange.emit(!1)))}_exitAndDetach(){if(this._animationsDisabled||!this.panel){this._detachOverlay();return}this._cleanupDetach?.(),this._cleanupDetach=()=>{t(),clearTimeout(n),this._cleanupDetach=void 0};let e=this.panel.nativeElement,t=this._renderer.listen(e,`animationend`,o=>{o.animationName===`_mat-select-exit`&&(this._cleanupDetach?.(),this._detachOverlay())}),n=setTimeout(()=>{this._cleanupDetach?.(),this._detachOverlay()},200);e.classList.add(`mat-select-panel-exit`)}_detachOverlay(){this._overlayDir.detachOverlay(),this._changeDetectorRef.markForCheck()}writeValue(e){this._assignValue(e)}registerOnChange(e){this._onChange=e}registerOnTouched(e){this._onTouched=e}setDisabledState(e){this.disabled=e,this._changeDetectorRef.markForCheck(),this.stateChanges.next()}get panelOpen(){return this._panelOpen}get selected(){return this.multiple?this._selectionModel?.selected||[]:this._selectionModel?.selected[0]}get triggerValue(){if(this.empty)return``;if(this._multiple){let e=this._selectionModel.selected.map(t=>t.viewValue);return this._isRtl()&&e.reverse(),e.join(`, `)}return this._selectionModel.selected[0].viewValue}updateErrorState(){this._errorStateTracker.updateErrorState()}_isRtl(){return this._dir?this._dir.value===`rtl`:!1}_handleKeydown(e){this.disabled||(this.panelOpen?this._handleOpenKeydown(e):this._handleClosedKeydown(e))}_handleClosedKeydown(e){let t=e.keyCode,n=t===40||t===38||t===37||t===39,o=t===13||t===32,c=this._keyManager;if(!c.isTyping()&&o&&!bu(e)||(this.multiple||e.altKey)&&n)e.preventDefault(),this.open();else if(!this.multiple){let b=this.selected;c.onKeydown(e);let g=this.selected;g&&b!==g&&this._liveAnnouncer.announce(g.viewValue,1e4)}}_handleOpenKeydown(e){let t=this._keyManager,n=e.keyCode,o=n===40||n===38,c=t.isTyping();if(o&&e.altKey)e.preventDefault(),this.close();else if(!c&&(n===13||n===32)&&t.activeItem&&!bu(e))e.preventDefault(),t.activeItem._selectViaInteraction();else if(!c&&this._multiple&&n===65&&e.ctrlKey){e.preventDefault();let b=this.options.some(g=>!g.disabled&&!g.selected);this.options.forEach(g=>{g.disabled||(b?g.select():g.deselect())})}else{let b=t.activeItemIndex;t.onKeydown(e),this._multiple&&o&&e.shiftKey&&t.activeItem&&t.activeItemIndex!==b&&t.activeItem._selectViaInteraction()}}_handleOverlayKeydown(e){e.keyCode===27&&!bu(e)&&(e.preventDefault(),this.close())}_onFocus(){this.disabled||(this._focused=!0,this.stateChanges.next())}_onBlur(){this._focused=!1,this._keyManager?.cancelTypeahead(),!this.disabled&&!this.panelOpen&&(this._onTouched(),this._changeDetectorRef.markForCheck(),this.stateChanges.next())}get empty(){return!this._selectionModel||this._selectionModel.isEmpty()}_initializeSelection(){Promise.resolve().then(()=>{this.ngControl&&(this._value=this.ngControl.value),this._setSelectionByValue(this._value),this.stateChanges.next()})}_setSelectionByValue(e){if(this.options.forEach(t=>t.setInactiveStyles()),this._selectionModel.clear(),this.multiple&&e)e.forEach(t=>this._selectOptionByValue(t)),this._sortValues();else{let t=this._selectOptionByValue(e);t?this._keyManager.updateActiveItem(t):this.panelOpen||this._keyManager.updateActiveItem(-1)}this._changeDetectorRef.markForCheck()}_selectOptionByValue(e){let t=this.options.find(n=>{if(this._selectionModel.isSelected(n))return!1;try{return(n.value!=null||this.canSelectNullableOptions)&&this._compareWith(n.value,e)}catch{return!1}});return t&&this._selectionModel.select(t),t}_assignValue(e){return e!==this._value||this._multiple&&Array.isArray(e)?(this.options&&this._setSelectionByValue(e),this._value=e,!0):!1}_skipPredicate=e=>this.panelOpen?!1:e.disabled;_getOverlayWidth(e){return this.panelWidth===`auto`?(e instanceof Cm?e.elementRef:e||this._elementRef).nativeElement.getBoundingClientRect().width:this.panelWidth===null?``:this.panelWidth}_syncParentProperties(){if(this.options)for(let e of this.options)e._changeDetectorRef.markForCheck()}_initKeyManager(){this._keyManager=new um(this.options).withTypeAhead(this.typeaheadDebounceInterval).withVerticalOrientation().withHorizontalOrientation(this._isRtl()?`rtl`:`ltr`).withHomeAndEnd().withPageUpDown().withAllowedModifierKeys([`shiftKey`]).skipPredicate(this._skipPredicate),this._keyManager.tabOut.subscribe(()=>{this.panelOpen&&(!this.multiple&&this._keyManager.activeItem&&this._keyManager.activeItem._selectViaInteraction(),this.focus(),this.close())}),this._keyManager.change.subscribe(()=>{this._panelOpen&&this.panel?this._scrollOptionIntoView(this._keyManager.activeItemIndex||0):!this._panelOpen&&!this.multiple&&this._keyManager.activeItem&&this._keyManager.activeItem._selectViaInteraction()})}_resetOptions(){let e=qC(this.options.changes,this._destroy);this.optionSelectionChanges.pipe(Bt(e)).subscribe(t=>{this._onSelect(t.source,t.isUserInput),t.isUserInput&&!this.multiple&&this._panelOpen&&(this.close(),this.focus())}),qC(...this.options.map(t=>t._stateChanges)).pipe(Bt(e)).subscribe(()=>{this._changeDetectorRef.detectChanges(),this.stateChanges.next()})}_onSelect(e,t){let n=this._selectionModel.isSelected(e);!this.canSelectNullableOptions&&e.value==null&&!this._multiple?(e.deselect(),this._selectionModel.clear(),this.value!=null&&this._propagateChanges(e.value)):(n!==e.selected&&(e.selected?this._selectionModel.select(e):this._selectionModel.deselect(e)),t&&this._keyManager.setActiveItem(e),this.multiple&&(this._sortValues(),t&&this.focus())),n!==this._selectionModel.isSelected(e)&&this._propagateChanges(),this.stateChanges.next()}_sortValues(){if(this.multiple){let e=this.options.toArray();this._selectionModel.sort((t,n)=>this.sortComparator?this.sortComparator(t,n,e):e.indexOf(t)-e.indexOf(n)),this.stateChanges.next()}}_propagateChanges(e){let t;this.multiple?t=this.selected.map(n=>n.value):t=this.selected?this.selected.value:e,this._value=t,this.valueChange.emit(t),this._onChange(t),this.selectionChange.emit(this._getChangeEvent(t)),this._changeDetectorRef.markForCheck()}_highlightCorrectOption(){if(this._keyManager)if(this.empty){let e=-1;for(let t=0;t<this.options.length;t++)if(!this.options.get(t).disabled){e=t;break}this._keyManager.setActiveItem(e)}else this._keyManager.setActiveItem(this._selectionModel.selected[0])}_canOpen(){return!this._panelOpen&&!this.disabled&&this.options?.length>0&&!!this._overlayDir}focus(e){this._elementRef.nativeElement.focus(e)}_getPanelAriaLabelledby(){if(this.ariaLabel)return null;let e=this._parentFormField?.getLabelId()||null,t=e?e+` `:``;return this.ariaLabelledby?t+this.ariaLabelledby:e}_getAriaActiveDescendant(){return this.panelOpen&&this._keyManager&&this._keyManager.activeItem?this._keyManager.activeItem.id:null}_getTriggerAriaLabelledby(){if(this.ariaLabel)return null;let e=this._parentFormField?.getLabelId()||``;return this.ariaLabelledby&&(e+=` `+this.ariaLabelledby),e||(e=this._valueId),e}get describedByIds(){return this._elementRef.nativeElement.getAttribute(`aria-describedby`)?.split(` `)||[]}setDescribedByIds(e){let t=this._elementRef.nativeElement;e.length?t.setAttribute(`aria-describedby`,e.join(` `)):t.removeAttribute(`aria-describedby`)}onContainerClick(e){let t=ze$1(e);t&&(t.tagName===`MAT-OPTION`||t.classList.contains(`cdk-overlay-backdrop`)||t.closest(`.mat-mdc-select-panel`))||(this.focus(),this.open())}get shouldLabelFloat(){return this.panelOpen||!this.empty||this.focused&&!!this.placeholder}static ɵfac=function(t){return new(t||i)};static ɵcmp=(function(){let e=[`trigger`],t=[`panel`],n=[[[`mat-select-trigger`]],`*`],o=[`mat-select-trigger`,`*`];function c(f,v){if(f&1&&(Qc(0,`span`,4),R0(1),Bp()),f&2){let r=s0();Br(),j_(r.placeholder)}}function b(f,v){f&1&&at(0)}function g(f,v){if(f&1&&(Qc(0,`span`,11),R0(1),Bp()),f&2){let r=s0(2);Br(),j_(r.triggerValue)}}function k(f,v){if(f&1&&(Qc(0,`span`,5),$o(1,b,1,0)(2,g,2,1,`span`,11),Bp()),f&2){let r=s0();Br(),zo(r.customTrigger?1:2)}}function h(f,v){if(f&1){let r=i0();Qc(0,`div`,12,1),ml(`keydown`,function(T){Gg(r);let gn=s0();return qg(gn._handleKeydown(T))}),at(2,1),Bp()}if(f&2){let r=s0();Cs(r.panelClass),yt(`mat-select-panel-animations-enabled`,!r._animationsDisabled)(`mat-primary`,r._parentFormField?.color===`primary`)(`mat-accent`,r._parentFormField?.color===`accent`)(`mat-warn`,r._parentFormField?.color===`warn`)(`mat-undefined`,!r._parentFormField?.color),xn$1(`id`,r.id+`-panel`)(`aria-multiselectable`,r.multiple)(`aria-label`,r.ariaLabel||null)(`aria-labelledby`,r._getPanelAriaLabelledby())}}return Se({type:i,selectors:[[`mat-select`]],contentQueries:function(v,r,y){if(v&1&&Vp(y,xn,5)(y,Y,5)(y,ze,5),v&2){let T;Hp(T=$p())&&(r.customTrigger=T.first),Hp(T=$p())&&(r.options=T),Hp(T=$p())&&(r.optionGroups=T)}},viewQuery:function(v,r){if(v&1&&Up(e,5)(t,5)(Ok,5),v&2){let y;Hp(y=$p())&&(r.trigger=y.first),Hp(y=$p())&&(r.panel=y.first),Hp(y=$p())&&(r._overlayDir=y.first)}},hostAttrs:[`role`,`combobox`,`aria-haspopup`,`listbox`,1,`mat-mdc-select`],hostVars:21,hostBindings:function(v,r){v&1&&ml(`keydown`,function(T){return r._handleKeydown(T)})(`focus`,function(){return r._onFocus()})(`blur`,function(){return r._onBlur()}),v&2&&(xn$1(`id`,r.id)(`tabindex`,r.disabled?-1:r.tabIndex)(`aria-controls`,r.panelOpen?r.id+`-panel`:null)(`aria-expanded`,r.panelOpen)(`aria-label`,r.ariaLabel||null)(`aria-required`,r.required.toString())(`aria-disabled`,r.disabled.toString())(`aria-invalid`,r.errorState)(`aria-activedescendant`,r._getAriaActiveDescendant()),yt(`mat-mdc-select-disabled`,r.disabled)(`mat-mdc-select-invalid`,r.errorState)(`mat-mdc-select-required`,r.required)(`mat-mdc-select-empty`,r.empty)(`mat-mdc-select-multiple`,r.multiple)(`mat-select-open`,r.panelOpen))},inputs:{userAriaDescribedBy:[0,`aria-describedby`,`userAriaDescribedBy`],panelClass:`panelClass`,disabled:[2,`disabled`,`disabled`,ae],disableRipple:[2,`disableRipple`,`disableRipple`,ae],tabIndex:[2,`tabIndex`,`tabIndex`,f=>f==null?0:sh(f)],hideSingleSelectionIndicator:[2,`hideSingleSelectionIndicator`,`hideSingleSelectionIndicator`,ae],placeholder:`placeholder`,required:[2,`required`,`required`,ae],multiple:[2,`multiple`,`multiple`,ae],disableOptionCentering:[2,`disableOptionCentering`,`disableOptionCentering`,ae],compareWith:`compareWith`,value:`value`,ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`],errorStateMatcher:`errorStateMatcher`,typeaheadDebounceInterval:[2,`typeaheadDebounceInterval`,`typeaheadDebounceInterval`,sh],sortComparator:`sortComparator`,id:`id`,panelWidth:`panelWidth`,canSelectNullableOptions:[2,`canSelectNullableOptions`,`canSelectNullableOptions`,ae]},outputs:{openedChange:`openedChange`,_openedStream:`opened`,_closedStream:`closed`,selectionChange:`selectionChange`,valueChange:`valueChange`},exportAs:[`matSelect`],features:[gl([{provide:wt$1,useExisting:i},{provide:Le,useExisting:i}]),Rt],ngContentSelectors:o,decls:11,vars:10,consts:[[`fallbackOverlayOrigin`,`cdkOverlayOrigin`,`trigger`,``],[`panel`,``],[`cdk-overlay-origin`,``,1,`mat-mdc-select-trigger`,3,`click`],[1,`mat-mdc-select-value`],[1,`mat-mdc-select-placeholder`,`mat-mdc-select-min-line`],[1,`mat-mdc-select-value-text`],[1,`mat-mdc-select-arrow-wrapper`],[1,`mat-mdc-select-arrow`],[`viewBox`,`0 0 24 24`,`width`,`24px`,`height`,`24px`,`focusable`,`false`,`aria-hidden`,`true`],[`d`,`M7 10l5 5 5-5z`],[`cdk-connected-overlay`,``,`cdkConnectedOverlayHasBackdrop`,``,`cdkConnectedOverlayBackdropClass`,`cdk-overlay-transparent-backdrop`,3,`detach`,`backdropClick`,`overlayKeydown`,`cdkConnectedOverlayDisableClose`,`cdkConnectedOverlayPanelClass`,`cdkConnectedOverlayScrollStrategy`,`cdkConnectedOverlayOrigin`,`cdkConnectedOverlayPositions`,`cdkConnectedOverlayWidth`,`cdkConnectedOverlayFlexibleDimensions`,`cdkConnectedOverlayUsePopover`],[1,`mat-mdc-select-min-line`],[`role`,`listbox`,`tabindex`,`-1`,1,`mat-mdc-select-panel`,`mdc-menu-surface`,`mdc-menu-surface--open`,3,`keydown`]],template:function(v,r){if(v&1&&(Mn$1(n),Qc(0,`div`,2,0),ml(`click`,function(){return r.open()}),Qc(3,`div`,3),$o(4,c,2,1,`span`,4)(5,k,3,1,`span`,5),Bp(),Qc(6,`div`,6)(7,`div`,7),iv(),Qc(8,`svg`,8),hl(9,`path`,9),Bp()()()(),__(10,h,3,16,`ng-template`,10),ml(`detach`,function(){return r.close()})(`backdropClick`,function(){return r.close()})(`overlayKeydown`,function(T){return r._handleOverlayKeydown(T)})),v&2){let y=u0(1);Br(3),xn$1(`id`,r._valueId),Br(),zo(r.empty?4:5),Br(6),C_(`cdkConnectedOverlayDisableClose`,!0)(`cdkConnectedOverlayPanelClass`,r._overlayPanelClass)(`cdkConnectedOverlayScrollStrategy`,r._scrollStrategy)(`cdkConnectedOverlayOrigin`,r._preferredOverlayOrigin||y)(`cdkConnectedOverlayPositions`,r._positions)(`cdkConnectedOverlayWidth`,r._overlayWidth)(`cdkConnectedOverlayFlexibleDimensions`,!0)(`cdkConnectedOverlayUsePopover`,r._popoverLocation)}},dependencies:[Cm,Ok],styles:[`@keyframes _mat-select-enter {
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
`],encapsulation:2})})()}return i})();var je=(()=>{class i{static ɵfac=function(t){return new(t||i)};static ɵmod=we$1({type:i});static ɵinj=ge({imports:[Y,Jr]})}return i})();var cn=(()=>{class i{static ɵfac=function(t){return new(t||i)};static ɵmod=we$1({type:i});static ɵinj=ge({imports:[kk,je,Jr,qD,Dt,je]})}return i})();var wn=20;var Sn=new y(`mat-tooltip-scroll-strategy`,{providedIn:`root`,factory:()=>{let i=p(z);return()=>Sm(i,{scrollThrottle:wn})}});var Mn=new y(`mat-tooltip-default-options`,{providedIn:`root`,factory:()=>({showDelay:0,hideDelay:0,touchendHideDelay:1500})});var dn=`tooltip-panel`;var On={passive:!0};var kn=8;var Tn=8;var En=24;var In=200;var qe=(()=>{class i{_elementRef=p(Z);_ngZone=p(k);_platform=p(ve);_ariaDescriber=p(_q);_focusMonitor=p(pu);_dir=p(gi);_injector=p(z);_viewContainerRef=p(st);_mediaMatcher=p(gu);_document=p(M);_renderer=p(ot);_animationsDisabled=mi();_defaultOptions=p(Mn,{optional:!0});_overlayRef=null;_tooltipInstance=null;_overlayPanelClass;_portal;_position=`below`;_positionAtOrigin=!1;_disabled=!1;_tooltipClass;_viewInitialized=!1;_pointerExitEventsInitialized=!1;_tooltipComponent=mn;_viewportMargin=8;_currentPosition;_cssClassPrefix=`mat-mdc`;_ariaDescriptionPending=!1;_dirSubscribed=!1;get position(){return this._position}set position(e){e!==this._position&&(this._position=e,this._overlayRef&&(this._updatePosition(this._overlayRef),this._tooltipInstance?.show(0),this._overlayRef.updatePosition()))}get positionAtOrigin(){return this._positionAtOrigin}set positionAtOrigin(e){this._positionAtOrigin=Hq(e),this._detach(),this._overlayRef=null}get disabled(){return this._disabled}set disabled(e){let t=Hq(e);this._disabled!==t&&(this._disabled=t,t?this.hide(0):this._setupPointerEnterEventsIfNeeded(),this._syncAriaDescription(this.message))}get showDelay(){return this._showDelay}set showDelay(e){this._showDelay=lm(e)}_showDelay;get hideDelay(){return this._hideDelay}set hideDelay(e){this._hideDelay=lm(e),this._tooltipInstance&&(this._tooltipInstance._mouseLeaveHideDelay=this._hideDelay)}_hideDelay;touchGestures=`auto`;get message(){return this._message}set message(e){let t=this._message;this._message=e!=null?String(e).trim():``,!this._message&&this._isTooltipVisible()?this.hide(0):(this._setupPointerEnterEventsIfNeeded(),this._updateTooltipMessage()),this._syncAriaDescription(t)}_message=``;get tooltipClass(){return this._tooltipClass}set tooltipClass(e){this._tooltipClass=e,this._tooltipInstance&&this._setTooltipClass(this._tooltipClass)}_eventCleanups=[];_touchstartTimeout=null;_destroyed=new N;_isDestroyed=!1;constructor(){let e=this._defaultOptions;e&&(this._showDelay=e.showDelay,this._hideDelay=e.hideDelay,e.position&&(this.position=e.position),e.positionAtOrigin&&(this.positionAtOrigin=e.positionAtOrigin),e.touchGestures&&(this.touchGestures=e.touchGestures),e.tooltipClass&&(this.tooltipClass=e.tooltipClass)),this._viewportMargin=kn}ngAfterViewInit(){this._viewInitialized=!0,this._setupPointerEnterEventsIfNeeded(),this._focusMonitor.monitor(this._elementRef).pipe(Bt(this._destroyed)).subscribe(e=>{e?e===`keyboard`&&this._ngZone.run(()=>this.show()):this._ngZone.run(()=>this.hide(0))})}ngOnDestroy(){let e=this._elementRef.nativeElement;this._touchstartTimeout&&clearTimeout(this._touchstartTimeout),this._overlayRef&&(this._overlayRef.dispose(),this._tooltipInstance=null),this._eventCleanups.forEach(t=>t()),this._eventCleanups.length=0,this._destroyed.next(),this._destroyed.complete(),this._isDestroyed=!0,this._ariaDescriber.removeDescription(e,this.message,`tooltip`),this._focusMonitor.stopMonitoring(e)}show(e=this.showDelay,t){if(this.disabled||!this.message||this._isTooltipVisible()){this._tooltipInstance?._cancelPendingAnimations();return}let n=this._createOverlay(t);this._detach(),this._portal=this._portal||new Tu(this._tooltipComponent,this._viewContainerRef);let o=this._tooltipInstance=n.attach(this._portal).instance;o._triggerElement=this._elementRef.nativeElement,o._mouseLeaveHideDelay=this._hideDelay,o.afterHidden().pipe(Bt(this._destroyed)).subscribe(()=>this._detach()),this._setTooltipClass(this._tooltipClass),this._updateTooltipMessage(),o.show(e)}hide(e=this.hideDelay){let t=this._tooltipInstance;t&&(t.isVisible()?t.hide(e):(t._cancelPendingAnimations(),this._detach()))}toggle(e){this._isTooltipVisible()?this.hide():this.show(void 0,e)}_isTooltipVisible(){return!!this._tooltipInstance&&this._tooltipInstance.isVisible()}_createOverlay(e){if(this._overlayRef){let c=this._overlayRef.getConfig().positionStrategy;if((!this.positionAtOrigin||!e)&&c._origin instanceof Z)return this._overlayRef;this._detach()}let t=this._injector.get(vi).getAncestorScrollContainers(this._elementRef),n=`${this._cssClassPrefix}-${dn}`,o=Tm(this._injector,this.positionAtOrigin?e||this._elementRef:this._elementRef).withTransformOriginOn(`.${this._cssClassPrefix}-tooltip`).withFlexibleDimensions(!1).withViewportMargin(this._viewportMargin).withScrollableContainers(t).withPopoverLocation(`global`);return o.positionChanges.pipe(Bt(this._destroyed)).subscribe(c=>{this._updateCurrentPositionClass(c.connectionPair),this._tooltipInstance&&c.scrollableViewProperties.isOverlayClipped&&this._tooltipInstance.isVisible()&&this._ngZone.run(()=>this.hide(0))}),this._overlayRef=Mm(this._injector,{direction:this._dir,positionStrategy:o,panelClass:this._overlayPanelClass?[...this._overlayPanelClass,n]:n,scrollStrategy:this._injector.get(Sn)(),disableAnimations:this._animationsDisabled,eventPredicate:this._overlayEventPredicate}),this._updatePosition(this._overlayRef),this._overlayRef.detachments().pipe(Bt(this._destroyed)).subscribe(()=>this._detach()),this._overlayRef.outsidePointerEvents().pipe(Bt(this._destroyed)).subscribe(()=>this._tooltipInstance?._handleBodyInteraction()),this._overlayRef.keydownEvents().pipe(Bt(this._destroyed)).subscribe(c=>{c.preventDefault(),c.stopPropagation(),this._ngZone.run(()=>this.hide(0))}),this._defaultOptions?.disableTooltipInteractivity&&this._overlayRef.addPanelClass(`${this._cssClassPrefix}-tooltip-panel-non-interactive`),this._dirSubscribed||(this._dirSubscribed=!0,this._dir.change.pipe(Bt(this._destroyed)).subscribe(()=>{this._overlayRef&&this._updatePosition(this._overlayRef)})),this._overlayRef}_detach(){this._overlayRef&&this._overlayRef.hasAttached()&&this._overlayRef.detach(),this._tooltipInstance=null}_updatePosition(e){let t=e.getConfig().positionStrategy,n=this._getOrigin(),o=this._getOverlayPosition();t.withPositions([this._addOffset(g(g({},n.main),o.main)),this._addOffset(g(g({},n.fallback),o.fallback))])}_addOffset(e){let t=Tn,n=!this._dir||this._dir.value==`ltr`;return e.originY===`top`?e.offsetY=-t:e.originY===`bottom`?e.offsetY=t:e.originX===`start`?e.offsetX=n?-t:t:e.originX===`end`&&(e.offsetX=n?t:-t),e}_getOrigin(){let e=!this._dir||this._dir.value==`ltr`,t=this.position,n;t==`above`||t==`below`?n={originX:`center`,originY:t==`above`?`top`:`bottom`}:t==`before`||t==`left`&&e||t==`right`&&!e?n={originX:`start`,originY:`center`}:(t==`after`||t==`right`&&e||t==`left`&&!e)&&(n={originX:`end`,originY:`center`});let{x:o,y:c}=this._invertPosition(n.originX,n.originY);return{main:n,fallback:{originX:o,originY:c}}}_getOverlayPosition(){let e=!this._dir||this._dir.value==`ltr`,t=this.position,n;t==`above`?n={overlayX:`center`,overlayY:`bottom`}:t==`below`?n={overlayX:`center`,overlayY:`top`}:t==`before`||t==`left`&&e||t==`right`&&!e?n={overlayX:`end`,overlayY:`center`}:(t==`after`||t==`right`&&e||t==`left`&&!e)&&(n={overlayX:`start`,overlayY:`center`});let{x:o,y:c}=this._invertPosition(n.overlayX,n.overlayY);return{main:n,fallback:{overlayX:o,overlayY:c}}}_updateTooltipMessage(){this._tooltipInstance&&(this._tooltipInstance.message=this.message,this._tooltipInstance._markForCheck(),At(()=>{this._tooltipInstance&&this._overlayRef.updatePosition()},{injector:this._injector}))}_setTooltipClass(e){this._tooltipInstance&&(this._tooltipInstance.tooltipClass=e instanceof Set?Array.from(e):e,this._tooltipInstance._markForCheck())}_invertPosition(e,t){return this.position===`above`||this.position===`below`?t===`top`?t=`bottom`:t===`bottom`&&(t=`top`):e===`end`?e=`start`:e===`start`&&(e=`end`),{x:e,y:t}}_updateCurrentPositionClass(e){let{overlayY:t,originX:n,originY:o}=e,c;if(t===`center`?this._dir&&this._dir.value===`rtl`?c=n===`end`?`left`:`right`:c=n===`start`?`left`:`right`:c=t===`bottom`&&o===`top`?`above`:`below`,c!==this._currentPosition){let b=this._overlayRef;if(b){let g=`${this._cssClassPrefix}-${dn}-`;b.removePanelClass(g+this._currentPosition),b.addPanelClass(g+c)}this._currentPosition=c}}_setupPointerEnterEventsIfNeeded(){this._disabled||!this.message||!this._viewInitialized||this._eventCleanups.length||(this._isTouchPlatform()?this.touchGestures!==`off`&&(this._disableNativeGesturesIfNecessary(),this._addListener(`touchstart`,e=>{let t=e.targetTouches?.[0],n=t?{x:t.clientX,y:t.clientY}:void 0;this._setupPointerExitEventsIfNeeded(),this._touchstartTimeout&&clearTimeout(this._touchstartTimeout);let o=500;this._touchstartTimeout=setTimeout(()=>{this._touchstartTimeout=null,this.show(void 0,n)},this._defaultOptions?.touchLongPressShowDelay??o)})):this._addListener(`mouseenter`,e=>{this._setupPointerExitEventsIfNeeded();let t;e.x!==void 0&&e.y!==void 0&&(t=e),this.show(void 0,t)}))}_setupPointerExitEventsIfNeeded(){if(!this._pointerExitEventsInitialized){if(this._pointerExitEventsInitialized=!0,!this._isTouchPlatform())this._addListener(`mouseleave`,e=>{let t=e.relatedTarget;(!t||!this._overlayRef?.overlayElement.contains(t))&&this.hide()}),this._addListener(`wheel`,e=>{if(this._isTooltipVisible()){let t=this._document.elementFromPoint(e.clientX,e.clientY),n=this._elementRef.nativeElement;t!==n&&!n.contains(t)&&this.hide()}});else if(this.touchGestures!==`off`){this._disableNativeGesturesIfNecessary();let e=()=>{this._touchstartTimeout&&clearTimeout(this._touchstartTimeout),this.hide(this._defaultOptions?.touchendHideDelay)};this._addListener(`touchend`,e),this._addListener(`touchcancel`,e)}}}_addListener(e,t){this._eventCleanups.push(this._renderer.listen(this._elementRef.nativeElement,e,t,On))}_isTouchPlatform(){let e=this._defaultOptions?.detectHoverCapability;return typeof e==`function`?!e():this._platform.IOS||this._platform.ANDROID?!0:this._platform.isBrowser?!!e&&this._mediaMatcher.matchMedia(`(any-hover: none)`).matches:!1}_disableNativeGesturesIfNecessary(){let e=this.touchGestures;if(e!==`off`){let t=this._elementRef.nativeElement,n=t.style;(e===`on`||t.nodeName!==`INPUT`&&t.nodeName!==`TEXTAREA`)&&(n.userSelect=n.msUserSelect=n.webkitUserSelect=n.MozUserSelect=`none`),(e===`on`||!t.draggable)&&(n.webkitUserDrag=`none`),n.touchAction=`none`,n.webkitTapHighlightColor=`transparent`}}_syncAriaDescription(e){this._ariaDescriptionPending||(this._ariaDescriptionPending=!0,this._ariaDescriber.removeDescription(this._elementRef.nativeElement,e,`tooltip`),this._isDestroyed||At({write:()=>{this._ariaDescriptionPending=!1,this.message&&!this.disabled&&this._ariaDescriber.describe(this._elementRef.nativeElement,this.message,`tooltip`)}},{injector:this._injector}))}_overlayEventPredicate=e=>e.type===`keydown`?this._isTooltipVisible()&&e.keyCode===27&&!bu(e):!0;static ɵfac=function(t){return new(t||i)};static ɵdir=ie({type:i,selectors:[[``,`matTooltip`,``]],hostAttrs:[1,`mat-mdc-tooltip-trigger`],hostVars:2,hostBindings:function(t,n){t&2&&yt(`mat-mdc-tooltip-disabled`,n.disabled)},inputs:{position:[0,`matTooltipPosition`,`position`],positionAtOrigin:[0,`matTooltipPositionAtOrigin`,`positionAtOrigin`],disabled:[0,`matTooltipDisabled`,`disabled`],showDelay:[0,`matTooltipShowDelay`,`showDelay`],hideDelay:[0,`matTooltipHideDelay`,`hideDelay`],touchGestures:[0,`matTooltipTouchGestures`,`touchGestures`],message:[0,`matTooltip`,`message`],tooltipClass:[0,`matTooltipClass`,`tooltipClass`]},exportAs:[`matTooltip`]})}return i})();var mn=(()=>{class i{_changeDetectorRef=p(qo);_elementRef=p(Z);_isMultiline=!1;message;tooltipClass;_showTimeoutId;_hideTimeoutId;_triggerElement;_mouseLeaveHideDelay;_animationsDisabled=mi();_tooltip;_closeOnInteraction=!1;_isVisible=!1;_onHide=new N;_showAnimation=`mat-mdc-tooltip-show`;_hideAnimation=`mat-mdc-tooltip-hide`;show(e){this._hideTimeoutId!=null&&clearTimeout(this._hideTimeoutId),this._showTimeoutId=setTimeout(()=>{this._toggleVisibility(!0),this._showTimeoutId=void 0},e)}hide(e){this._showTimeoutId!=null&&clearTimeout(this._showTimeoutId),this._hideTimeoutId=setTimeout(()=>{this._toggleVisibility(!1),this._hideTimeoutId=void 0},e)}afterHidden(){return this._onHide}isVisible(){return this._isVisible}ngOnDestroy(){this._cancelPendingAnimations(),this._onHide.complete(),this._triggerElement=null}_handleBodyInteraction(){this._closeOnInteraction&&this.hide(0)}_markForCheck(){this._changeDetectorRef.markForCheck()}_handleMouseLeave({relatedTarget:e}){(!e||!this._triggerElement.contains(e))&&(this.isVisible()?this.hide(this._mouseLeaveHideDelay):this._finalizeAnimation(!1))}_onShow(){this._isMultiline=this._isTooltipMultiline(),this._markForCheck()}_isTooltipMultiline(){let e=this._elementRef.nativeElement.getBoundingClientRect();return e.height>En&&e.width>=In}_handleAnimationEnd({animationName:e}){(e===this._showAnimation||e===this._hideAnimation)&&this._finalizeAnimation(e===this._showAnimation)}_cancelPendingAnimations(){this._showTimeoutId!=null&&clearTimeout(this._showTimeoutId),this._hideTimeoutId!=null&&clearTimeout(this._hideTimeoutId),this._showTimeoutId=this._hideTimeoutId=void 0}_finalizeAnimation(e){e?this._closeOnInteraction=!0:this.isVisible()||this._onHide.next()}_toggleVisibility(e){let t=this._tooltip.nativeElement,n=this._showAnimation,o=this._hideAnimation;if(t.classList.remove(e?o:n),t.classList.add(e?n:o),this._isVisible!==e&&(this._isVisible=e,this._changeDetectorRef.markForCheck()),e&&!this._animationsDisabled&&typeof getComputedStyle==`function`){let c=getComputedStyle(t);(c.getPropertyValue(`animation-duration`)===`0s`||c.getPropertyValue(`animation-name`)===`none`)&&(this._animationsDisabled=!0)}e&&this._onShow(),this._animationsDisabled&&(t.classList.add(`_mat-animation-noopable`),this._finalizeAnimation(e))}static ɵfac=function(t){return new(t||i)};static ɵcmp=(function(){let e=[`tooltip`];return Se({type:i,selectors:[[`mat-tooltip-component`]],viewQuery:function(n,o){if(n&1&&Up(e,7),n&2){let c;Hp(c=$p())&&(o._tooltip=c.first)}},hostAttrs:[`aria-hidden`,`true`],hostBindings:function(n,o){n&1&&ml(`mouseleave`,function(b){return o._handleMouseLeave(b)})},decls:4,vars:5,consts:[[`tooltip`,``],[1,`mdc-tooltip`,`mat-mdc-tooltip`,3,`animationend`],[1,`mat-mdc-tooltip-surface`,`mdc-tooltip__surface`]],template:function(n,o){n&1&&(Qt(0,`div`,1,0),T_(`animationend`,function(b){return o._handleAnimationEnd(b)}),Qt(2,`div`,2),R0(3),Jt()()),n&2&&(Cs(o.tooltipClass),yt(`mdc-tooltip--multiline`,o._isMultiline),Br(3),j_(o.message))},styles:[`.mat-mdc-tooltip {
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
`],encapsulation:2})})()}return i})();var pn=(()=>{class i{static ɵfac=function(t){return new(t||i)};static ɵmod=we$1({type:i});static ɵinj=ge({imports:[kk,Jr,qD]})}return i})();var Pn=[`sentinel`];var Nn=()=>[1,2,3,4,5,6,7,8];var Ke=(i,l)=>l.name;var un=(i,l)=>l.id;function An(i,l){if(i&1){let e=i0();Qc(0,`button`,9),ml(`click`,function(){Gg(e);let n=s0(),o=u0(7);return n.set(`q`,``),qg(o.focus())}),Qc(1,`mat-icon`),R0(2,`close`),Bp()()}}function Rn(i,l){if(i&1){let e=i0();Qc(0,`div`,7)(1,`mat-icon`,4),R0(2,`cloud_off`),Bp(),Qc(3,`h2`),R0(4,`No se pudo cargar el catálogo`),Bp(),Qc(5,`p`),R0(6,`Revisa que `),Qc(7,`code`),R0(8,`public/data/db.json`),Bp(),R0(9,` exista y sea un JSON válido.`),Bp(),Qc(10,`button`,10),ml(`click`,function(){Gg(e);let n=s0();return qg(n.catalog.reload())}),R0(11,`Reintentar`),Bp()()}}function Vn(i,l){i&1&&(Qc(0,`div`,11),hl(1,`div`,12)(2,`div`,13)(3,`div`,14),Bp())}function Fn(i,l){i&1&&(Qc(0,`div`,8),JM(1,Vn,4,0,`div`,11,QM),Bp()),i&2&&(Br(),e0(V0(0,Nn)))}function Ln(i,l){if(i&1){let e=i0();Qc(0,`button`,33),ml(`click`,function(){Gg(e);let n=s0(2);return qg(n.set(`descuentos`,n.filters().onSale?``:`1`))}),Qc(1,`span`,34),R0(2),Bp(),Qc(3,`span`,17)(4,`mat-icon`),R0(5,`sell`),Bp()(),Qc(6,`span`),R0(7,`Descuentos`),Bp()()}if(i&2){let e=s0(2);yt(`on`,e.filters().onSale),xn$1(`aria-pressed`,!!e.filters().onSale),Br(2),j_(e.saleCount())}}function zn(i,l){if(i&1){let e=i0();Qc(0,`button`,35),ml(`click`,function(){let n=Gg(e).$implicit,o=s0(2);return qg(o.set(`coleccion`,o.filters().collection===n.name?``:n.name))}),Qc(1,`span`,34),R0(2),Bp(),Qc(3,`span`,17)(4,`img`,36),ml(`error`,function(n){Gg(e);let o=s0(2);return qg(o.useDefault(n))}),Bp()(),Qc(5,`span`),R0(6),Bp()()}if(i&2){let e=l.$implicit,t=s0(2);yt(`on`,t.filters().collection===e.name),C_(`matTooltip`,e.name+`: `+e.count+(e.count===1?` unidad`:` unidades`)),xn$1(`aria-pressed`,t.filters().collection===e.name),Br(2),j_(e.count),Br(2),C_(`src`,t.cover(`colecciones`,e.name)),Br(2),j_(e.name)}}function Bn(i,l){if(i&1){let e=i0();Qc(0,`mat-option`,23)(1,`span`,37)(2,`img`,38),ml(`error`,function(n){Gg(e);let o=s0(2);return qg(o.useDefault(n))}),Bp(),R0(3),Bp()()}if(i&2){let e=l.$implicit,t=s0(2);C_(`value`,e.name),Br(2),C_(`src`,t.cover(`categorias`,e.name)),Br(),B_(` `,e.name,` (`,e.count,`)`)}}function Hn(i,l){if(i&1&&(Qc(0,`mat-option`,23),R0(1),Bp()),i&2){let e=l.$implicit;C_(`value`,e.name),Br(),B_(``,e.name,` (`,e.count,`)`)}}function Gn(i,l){if(i&1){let e=i0();Qc(0,`button`,39),ml(`click`,function(){Gg(e);let n=s0(2);return qg(n.clear())}),R0(1,`Quitar filtros`),Bp()}}function jn(i,l){if(i&1&&(Qc(0,`li`),ns(`enter`),hl(1,`app-product-card`,43),Bp()),i&2){let e=l.$implicit,t=l.$index;zp(`--%NS%i`,t%8),Br(),C_(`product`,e)(`eager`,t<4)}}function qn(i,l){i&1&&(Qc(0,`div`,42,1),hl(2,`i`)(3,`i`)(4,`i`),Bp())}function Kn(i,l){if(i&1&&(Qc(0,`ul`,40),JM(1,jn,2,4,`li`,41,un),Bp(),$o(3,qn,5,0,`div`,42)),i&2){let e=s0(2);Br(),e0(e.shown()),Br(2),zo(e.shown().length<e.results().length?3:-1)}}function Yn(i,l){if(i&1&&(Qc(0,`li`),hl(1,`app-product-card`,47),Bp()),i&2){let e=l.$implicit;Br(),C_(`product`,e)}}function Wn(i,l){if(i&1&&(Qc(0,`section`,45)(1,`h2`,46),R0(2,`También te puede interesar`),Bp(),Qc(3,`ul`,40),JM(4,Yn,2,1,`li`,null,un),Bp()()),i&2){let e=s0(3);Br(4),e0(e.suggestions())}}function Un(i,l){if(i&1){let e=i0();Qc(0,`div`,44)(1,`mat-icon`,4),R0(2,`search_off`),Bp(),Qc(3,`h2`),R0(4,`No hay productos con esos filtros`),Bp(),Qc(5,`p`),R0(6,`Prueba con otra palabra o quita los filtros.`),Bp(),Qc(7,`button`,10),ml(`click`,function(){Gg(e);let n=s0(2);return qg(n.clear())}),R0(8,`Ver todo`),Bp()(),$o(9,Wn,6,0,`section`,45)}if(i&2){let e=s0(2);Br(9),zo(e.suggestions().length?9:-1)}}function Xn(i,l){if(i&1){let e=i0();Qc(0,`nav`,15)(1,`button`,16),ml(`click`,function(){Gg(e);let n=s0();return qg(n.all())}),Qc(2,`span`,17)(3,`mat-icon`),R0(4,`apps`),Bp()(),Qc(5,`span`),R0(6,`Todo`),Bp()(),$o(7,Ln,8,4,`button`,18),JM(8,zn,7,7,`button`,19,Ke),Bp(),Qc(10,`div`,20)(11,`mat-form-field`,21)(12,`mat-label`),R0(13,`Categoría`),Bp(),Qc(14,`mat-select`,22),ml(`selectionChange`,function(n){Gg(e);let o=s0();return qg(o.set(`categoria`,n.value))}),JM(15,Bn,4,4,`mat-option`,23,Ke),Bp()(),Qc(17,`mat-form-field`,21)(18,`mat-label`),R0(19,`Tienda`),Bp(),Qc(20,`mat-select`,22),ml(`selectionChange`,function(n){Gg(e);let o=s0();return qg(o.set(`tienda`,n.value))}),JM(21,Hn,2,3,`mat-option`,23,Ke),Bp()(),Qc(23,`mat-form-field`,21)(24,`mat-label`),R0(25,`Ordenar`),Bp(),Qc(26,`mat-select`,24),ml(`selectionChange`,function(n){Gg(e);let o=s0();return qg(o.set(`orden`,n.value))}),Qc(27,`mat-option`,25),R0(28,`Aleatorio`),Bp(),Qc(29,`mat-option`,26),R0(30,`Más recientes`),Bp(),Qc(31,`mat-option`,27),R0(32,`Menor precio`),Bp(),Qc(33,`mat-option`,28),R0(34,`Mayor precio`),Bp(),Qc(35,`mat-option`,29),R0(36,`Nombre (A–Z)`),Bp()()()(),Qc(37,`div`,30)(38,`p`,31),R0(39),Bp(),$o(40,Gn,2,0,`button`,32),Bp(),$o(41,Kn,4,1)(42,Un,10,1)}if(i&2){let e=s0();Br(),yt(`on`,!e.filters().collection&&!e.filters().onSale),xn$1(`aria-pressed`,!e.filters().collection&&!e.filters().onSale),Br(6),zo(e.saleCount()?7:-1),Br(),e0(e.collections()),Br(6),C_(`value`,e.filters().categories),Br(),e0(e.categories()),Br(5),C_(`value`,e.filters().stores),Br(),e0(e.stores()),Br(5),C_(`value`,e.filters().sort),Br(13),B_(``,e.results().length,` `,e.results().length===1?`producto`:`productos`),Br(),zo(e.filtered()?40:-1),Br(),zo(e.results().length?41:42)}}var hn=class i{catalog=p(tt);router=p(or);q=Ur();coleccion=Ur();categoria=Ur();tienda=Ur();orden=Ur();descuentos=Ur();filters=ct(()=>({q:this.q()??``,collection:this.coleccion()??``,categories:[this.categoria()??[]].flat(),stores:[this.tienda()??[]].flat(),sort:this.orden()??`aleatorio`,onSale:this.descuentos()===`1`}));results=ct(()=>uY(this.catalog.products(),this.filters()));suggestions=ct(()=>this.results().length?[]:dY(this.catalog.products(),this.filters()));collections=ct(()=>fY(this.catalog.products(),`collection`));categories=ct(()=>fY(this.catalog.products(),`category`));stores=ct(()=>fY(this.catalog.products(),`stores`));covers=B5(()=>({url:`data/portadas.json`,headers:{"Cache-Control":`no-cache`}}));cover(l,e){let t=this.covers.hasValue()?this.covers.value()[l]:void 0;return Object.entries(t??{}).find(([o])=>eo(o)===eo(e))?.[1]||`img/portada.svg`}useDefault(l){let e=l.target;e.src.endsWith(`img/portada.svg`)||(e.src=`img/portada.svg`)}filtered=ct(()=>{let l=this.filters();return!!(l.q||l.collection||l.onSale||l.categories.length||l.stores.length)});filterKey=ct(()=>JSON.stringify(this.filters()));visible=ct(()=>{let l=this.catalog.paging();return l.key===this.filterKey()?l.count:25});shown=ct(()=>this.results().slice(0,this.visible()));sentinel=W3(`sentinel`);constructor(){p(Me).set({title:kt,description:`Llaveros, cajas sorpresa y artículos de colección de Harry Potter, One Piece, Naruto, Disney, Sanrio y más en Colombia.`,keywords:[`coleccionables`,`llaveros`,`cajas sorpresa`,`Harry Potter`,`One Piece`,`Naruto`,`Disney`,`Sanrio`,`Miniso`,`Colombia`],image:`img/compartir.png`,path:``}),Nr(l=>{let e=this.sentinel()?.nativeElement,t=this.visible(),n=this.filterKey();if(!e)return;let o=new IntersectionObserver(([c])=>{c.isIntersecting&&(o.disconnect(),this.catalog.paging.set({key:n,count:t+25}))},{rootMargin:`400px`});o.observe(e),l(()=>o.disconnect())})}set(l,e){this.router.navigate([],{queryParams:{[l]:e.length?e:null},queryParamsHandling:`merge`,replaceUrl:!0,scroll:`manual`})}saleCount=ct(()=>this.catalog.products().reduce((l,e)=>l+(e.discount>0?e.stock:0),0));all(){this.router.navigate([],{queryParams:{coleccion:null,descuentos:null},queryParamsHandling:`merge`,replaceUrl:!0,scroll:`manual`})}clear(){this.router.navigate([],{queryParams:{},replaceUrl:!0,scroll:`manual`})}static ɵfac=function(e){return new(e||i)};static ɵcmp=Se({type:i,selectors:[[`app-catalog`]],viewQuery:function(e,t){e&1&&N_(t.sentinel,Pn,5),e&2&&l0()},inputs:{q:[1,`q`],coleccion:[1,`coleccion`],categoria:[1,`categoria`],tienda:[1,`tienda`],orden:[1,`orden`],descuentos:[1,`descuentos`]},decls:12,vars:3,consts:[[`search`,``],[`sentinel`,``],[1,`page`],[`role`,`search`,1,`search`],[`aria-hidden`,`true`],[`type`,`search`,`placeholder`,`Buscar llaveros, stickers, Harry Potter…`,`aria-label`,`Buscar productos`,`autocomplete`,`off`,3,`input`,`value`],[`mat-icon-button`,``,`type`,`button`,`aria-label`,`Borrar búsqueda`],[`role`,`alert`,1,`state`],[`aria-hidden`,`true`,1,`grid`],[`mat-icon-button`,``,`type`,`button`,`aria-label`,`Borrar búsqueda`,3,`click`],[`mat-flat-button`,``,`type`,`button`,3,`click`],[1,`ghost`],[1,`skeleton`,`image`],[1,`skeleton`,`line`],[1,`skeleton`,`line`,`short`],[`aria-label`,`Colecciones`,1,`shelf`],[`type`,`button`,3,`click`],[1,`thumb`],[`type`,`button`,1,`sale`,3,`on`],[`type`,`button`,`matTooltipTouchGestures`,`off`,3,`on`,`matTooltip`],[1,`toolbar`],[`appearance`,`outline`,`subscriptSizing`,`dynamic`],[`multiple`,``,`placeholder`,`Todas`,3,`selectionChange`,`value`],[3,`value`],[3,`selectionChange`,`value`],[`value`,`aleatorio`],[`value`,`recientes`],[`value`,`precio-asc`],[`value`,`precio-desc`],[`value`,`nombre`],[1,`summary`],[`aria-live`,`polite`],[`mat-button`,``,`type`,`button`],[`type`,`button`,1,`sale`,3,`click`],[1,`total`],[`type`,`button`,`matTooltipTouchGestures`,`off`,3,`click`,`matTooltip`],[`alt`,``,`loading`,`lazy`,`draggable`,`false`,`referrerpolicy`,`no-referrer`,3,`error`,`src`],[1,`option`],[`alt`,``,`loading`,`lazy`,`referrerpolicy`,`no-referrer`,1,`option-cover`,3,`error`,`src`],[`mat-button`,``,`type`,`button`,3,`click`],[1,`grid`],[3,`--%NS%i`],[`role`,`status`,`aria-label`,`Cargando más productos`,1,`more`],[3,`product`,`eager`],[1,`state`],[`aria-labelledby`,`sugerencias`],[`id`,`sugerencias`,1,`suggest-title`],[3,`product`]],template:function(e,t){if(e&1){let n=i0();Qc(0,`div`,2)(1,`h1`),R0(2,`Encuentra tu próximo favorito`),Bp(),Qc(3,`div`,3)(4,`mat-icon`,4),R0(5,`search`),Bp(),Qc(6,`input`,5,0),ml(`input`,function(){Gg(n);let c=u0(7);return qg(t.set(`q`,c.value))}),Bp(),$o(8,An,3,0,`button`,6),Bp(),$o(9,Rn,12,0,`div`,7)(10,Fn,3,1,`div`,8)(11,Xn,43,11),Bp()}e&2&&(Br(6),C_(`value`,t.filters().q),Br(2),zo(t.filters().q?8:-1),Br(),zo(t.catalog.error()?9:t.catalog.loading()?10:11))},dependencies:[we,O7,uk,fk,Dt,Zn,Mt,tY,Ek,qa,cn,Ge,Y,pn,qe],styles:[`@charset "UTF-8";h1[_ngcontent-%COMP%]{font-size:clamp(1.7rem,4vw,2.6rem);font-weight:800;margin-bottom:20px}.search[_ngcontent-%COMP%]{display:flex;align-items:center;gap:12px;height:60px;padding:0 12px 0 20px;max-width:640px;background:var(--%NS%surface);border:2px solid transparent;border-radius:999px;transition:border-color .2s}.search[_ngcontent-%COMP%]:focus-within{border-color:var(--%NS%brand)}.search[_ngcontent-%COMP%] > mat-icon[_ngcontent-%COMP%]{color:var(--%NS%muted);flex:none}input[_ngcontent-%COMP%]{flex:1;min-width:0;border:0;outline:0;background:none;color:inherit;font:500 1rem var(--%NS%font-body)}input[_ngcontent-%COMP%]::-webkit-search-cancel-button{display:none}.shelf[_ngcontent-%COMP%]{display:flex;gap:14px;overflow-x:auto;overflow-y:hidden;padding:24px 16px 8px;margin-inline:-16px;scrollbar-width:none;touch-action:pan-x pan-y;overscroll-behavior-x:contain;-webkit-overflow-scrolling:touch;scroll-snap-type:x proximity;scroll-padding-inline:16px;-webkit-mask-image:linear-gradient(to right,transparent,#000 16px,#000 calc(100% - 24px),transparent);mask-image:linear-gradient(to right,transparent,#000 16px,#000 calc(100% - 24px),transparent)}.shelf[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{scroll-snap-align:start;-webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}.shelf[_ngcontent-%COMP%]   img[_ngcontent-%COMP%]{pointer-events:none;-webkit-user-drag:none}.shelf[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{flex:0 0 92px;display:flex;flex-direction:column;align-items:center;gap:8px;padding:0;border:0;background:none;cursor:pointer;color:var(--%NS%muted);font-size:.84rem;font-weight:600;line-height:1.25}.thumb[_ngcontent-%COMP%]{width:76px;height:76px;display:grid;place-items:center;overflow:hidden;border-radius:24px;background:var(--%NS%surface);color:var(--%NS%brand);border:3px solid var(--%NS%surface);transition:border-color .25s,border-radius .3s var(--%NS%ease)}.thumb[_ngcontent-%COMP%]   img[_ngcontent-%COMP%]{width:100%;height:100%;object-fit:contain;background:#fff}@media(hover:hover){.shelf[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover   .thumb[_ngcontent-%COMP%]{border-radius:38px}}.shelf[_ngcontent-%COMP%]   button.on[_ngcontent-%COMP%]{color:var(--%NS%ink)}.shelf[_ngcontent-%COMP%]   button.sale[_ngcontent-%COMP%]{color:#be123c}.shelf[_ngcontent-%COMP%]   button.sale[_ngcontent-%COMP%]   .thumb[_ngcontent-%COMP%]{background:linear-gradient(135deg,#be123c,#dc2626);border-color:transparent;color:#fff}.shelf[_ngcontent-%COMP%]   button.sale.on[_ngcontent-%COMP%]   .thumb[_ngcontent-%COMP%]{border-color:var(--%NS%ink)}.shelf[_ngcontent-%COMP%]   button.sale[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%]{width:34px;height:34px;font-size:34px}.shelf[_ngcontent-%COMP%]   button.on[_ngcontent-%COMP%]   .thumb[_ngcontent-%COMP%]{border-color:var(--%NS%brand);border-radius:38px}.toolbar[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(3,minmax(0,220px));gap:12px;margin-top:16px}mat-form-field[_ngcontent-%COMP%]{--%NS%mat-form-field-outlined-container-shape: 14px}@media(max-width:599px){.toolbar[_ngcontent-%COMP%]{grid-template-columns:1fr 1fr}.toolbar[_ngcontent-%COMP%]   mat-form-field[_ngcontent-%COMP%]:last-child{grid-column:1/-1}}.summary[_ngcontent-%COMP%]{display:flex;align-items:center;justify-content:space-between;min-height:56px;color:var(--%NS%muted)}.grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(240px,50% - 8px),1fr));gap:16px;list-style:none;margin:0;padding:0}.enter[_ngcontent-%COMP%]{animation:_ngcontent-%COMP%_rise .45s var(--%NS%ease) both;animation-delay:calc(var(--%NS%i) * 40ms)}@keyframes _ngcontent-%COMP%_rise{0%{opacity:0;transform:translateY(14px)}}.ghost[_ngcontent-%COMP%]{background:var(--%NS%surface);border-radius:var(--%NS%radius);padding:8px 8px 20px}.image[_ngcontent-%COMP%]{aspect-ratio:1;border-radius:14px}.line[_ngcontent-%COMP%]{height:14px;margin:14px 6px 0;border-radius:8px}.short[_ngcontent-%COMP%]{width:45%}.state[_ngcontent-%COMP%]{text-align:center;padding:56px 16px;color:var(--%NS%muted)}.state[_ngcontent-%COMP%] > mat-icon[_ngcontent-%COMP%]{font-size:48px;width:48px;height:48px;color:var(--%NS%brand)}.state[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]{color:var(--%NS%ink);margin-top:12px;font-size:1.3rem}.more[_ngcontent-%COMP%]{display:flex;justify-content:center;gap:8px;padding:32px}.more[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{width:10px;height:10px;border-radius:50%;background:var(--%NS%brand);animation:_ngcontent-%COMP%_bounce .6s ease-in-out infinite alternate}.more[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]:nth-child(2){animation-delay:.15s}.more[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]:nth-child(3){animation-delay:.3s}@keyframes _ngcontent-%COMP%_bounce{to{opacity:.25;translate:0 -6px}}@media(hover:hover){.shelf[_ngcontent-%COMP%]{scrollbar-width:thin}}.shelf[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{position:relative}.total[_ngcontent-%COMP%]{position:absolute;top:-6px;right:2px;z-index:1;min-width:22px;height:22px;padding:0 6px;display:grid;place-items:center;border:2px solid var(--%NS%bg);border-radius:999px;background:var(--%NS%brand-soft);color:var(--%NS%brand);font-size:.72rem;font-weight:700}.suggest-title[_ngcontent-%COMP%]{font-size:1.4rem;margin-bottom:16px}`]})};export{hn as Catalog};