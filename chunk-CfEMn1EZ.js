import{D as mn,E as kr,M as zr,O as qa$1,S as Zn$1,T as kn,_ as Se$1,b as Xi,c as Hn$1,f as Lr,g as Rr,h as Pr,i as Dt$1,j as xt$1,l as Ja$1,m as Nt,n as Bn,o as Ft,p as Mt,s as Gi,t as Bi,u as Ji,v as Tr,w as fe$1,y as Ua$1}from"./chunk-CdBuDM6z.js";import{a as Ve,c as ze,i as He,n as A,o as je,r as Be,s as tt,t as $t}from"./chunk-AkmeYDSh.js";import{t as Vt}from"./chunk-CzGKv1Gx.js";import{A as Ek,An as i0,Ar as vt,At as R0,Bn as kr$1,Br as z$1,Bt as U0,C as Bt,Cn as g,Ct as Px,Dr as ve$1,Dt as Qc,E as Cs,En as gl,Et as QM,F as Gg,Fr as x,Ft as Se$2,G as I_,Gn as me$1,Gr as zr$1,I as Go,In as j_,J as JM,Jn as n7,Kn as mi,Kt as V_,Ln as jo,Lr as xn,M as FZ,Mn as ie,Mr as we$1,N as G0,Nn as iv,O as D_,On as hl,Pn as j,Pr as wt,Pt as Rt,Qt as Wp,R as H0,Rn as k,Rr as y,S as Br,Sn as fk,Sr as u0,Tn as gi,Tr as uk,U as I9,Ur as zo,Ut as Up,V as Hp,Vt as U_,W as ID,Wr as zp,X as Jr,Xn as nd,Xt as WN,Y as Ja$2,Yt as WD,Zn as no,_ as Ai,_n as dm,an as __,at as LZ,bn as eo,cn as ae,d as $D,dn as bu,dt as N,en as XM,er as ot,g as AO,gr as sv,hr as st,in as Z,ir as qC,it as L0,jr as w_,k as De,kn as hr,kr as vo,kt as R,ln as at,lr as ra,m as $p,mn as ct$1,nn as Y0,or as qg,ot as Le,p as $o,pr as sh,q as J,qn as ml,qt as Vp,rr as pu,sr as qo,tn as Xy,tr as p,tt as Kt$1,u as $,ur as s0,ut as Mn,v as At,vn as e0,vr as tY,vt as O7,w as C_,wn as ge$1,wt as Q,x as Bp,xr as to,xt as Ox,z as H_,zr as yt}from"./main-PWZ2BBKC.js";var Ln=new y(`MAT_BUTTON_TOGGLE_DEFAULT_OPTIONS`,{providedIn:`root`,factory:()=>({hideSingleSelectionIndicator:!1,hideMultipleSelectionIndicator:!1,disabledInteractive:!1})});var On=new y(`MatButtonToggleGroup`);var la={provide:Se$1,useExisting:Ja$2(()=>me),multi:!0};var Kt=class{source;value;constructor(c,t){this.source=c,this.value=t}};var me=(()=>{class n{_changeDetector=p(qo);_dir=p(gi,{optional:!0});_multiple=!1;_disabled=!1;_disabledInteractive=!1;_selectionModel;_rawValue;_controlValueAccessorChangeFn=()=>{};_onTouched=()=>{};_buttonToggles;appearance;get name(){return this._name}set name(t){this._name=t,this._markButtonsForCheck()}_name=p(ra).getId(`mat-button-toggle-group-`);vertical=!1;get value(){let t=this._selectionModel?this._selectionModel.selected:[];return this.multiple?t.map(e=>e.value):t[0]?t[0].value:void 0}set value(t){this._setSelectionByValue(t),this.valueChange.emit(this.value)}valueChange=new J;get selected(){let t=this._selectionModel?this._selectionModel.selected:[];return this.multiple?t:t[0]||null}get multiple(){return this._multiple}set multiple(t){this._multiple=t,this._markButtonsForCheck()}get disabled(){return this._disabled}set disabled(t){this._disabled=t,this._markButtonsForCheck()}get disabledInteractive(){return this._disabledInteractive}set disabledInteractive(t){this._disabledInteractive=t,this._markButtonsForCheck()}get dir(){return this._dir&&this._dir.value===`rtl`?`rtl`:`ltr`}change=new J;get hideSingleSelectionIndicator(){return this._hideSingleSelectionIndicator}set hideSingleSelectionIndicator(t){this._hideSingleSelectionIndicator=t,this._markButtonsForCheck()}_hideSingleSelectionIndicator;get hideMultipleSelectionIndicator(){return this._hideMultipleSelectionIndicator}set hideMultipleSelectionIndicator(t){this._hideMultipleSelectionIndicator=t,this._markButtonsForCheck()}_hideMultipleSelectionIndicator;constructor(){let t=p(Ln,{optional:!0});this.appearance=t&&t.appearance?t.appearance:`standard`,this._hideSingleSelectionIndicator=t?.hideSingleSelectionIndicator??!1,this._hideMultipleSelectionIndicator=t?.hideMultipleSelectionIndicator??!1}ngOnInit(){this._selectionModel=new Ft(this.multiple,void 0,!1)}ngAfterContentInit(){this._selectionModel.select(...this._buttonToggles.filter(t=>t.checked)),this.multiple||this._initializeTabIndex()}writeValue(t){this.value=t,this._changeDetector.markForCheck()}registerOnChange(t){this._controlValueAccessorChangeFn=t}registerOnTouched(t){this._onTouched=t}setDisabledState(t){this.disabled=t}_keydown(t){if(this.multiple||this.disabled||bu(t))return;let a=t.target.id,i=this._buttonToggles.toArray().findIndex(s=>s.buttonId===a),o=null;switch(t.keyCode){case 32:case 13:o=this._buttonToggles.get(i)||null;break;case 38:o=this._getNextButton(i,-1);break;case 37:o=this._getNextButton(i,this.dir===`ltr`?-1:1);break;case 40:o=this._getNextButton(i,1);break;case 39:o=this._getNextButton(i,this.dir===`ltr`?1:-1);break;default:return}o&&(t.preventDefault(),o._onButtonClick(),o.focus())}_emitChangeEvent(t){let e=new Kt(t,this.value);this._rawValue=e.value,this._controlValueAccessorChangeFn(e.value),this.change.emit(e)}_syncButtonToggle(t,e,a=!1,i=!1){!this.multiple&&this.selected&&!t.checked&&(this.selected.checked=!1),this._selectionModel?e?this._selectionModel.select(t):this._selectionModel.deselect(t):i=!0,i?Promise.resolve().then(()=>this._updateModelValue(t,a)):this._updateModelValue(t,a)}_isSelected(t){return this._selectionModel&&this._selectionModel.isSelected(t)}_isPrechecked(t){return typeof this._rawValue>`u`?!1:this.multiple&&Array.isArray(this._rawValue)?this._rawValue.some(e=>t.value!=null&&e===t.value):t.value===this._rawValue}_initializeTabIndex(){if(this._buttonToggles.forEach(t=>{t.tabIndex=-1}),this.selected)this.selected.tabIndex=0;else for(let t=0;t<this._buttonToggles.length;t++){let e=this._buttonToggles.get(t);if(!e.disabled){e.tabIndex=0;break}}}_getNextButton(t,e){let a=this._buttonToggles;for(let i=1;i<=a.length;i++){let o=(t+e*i+a.length)%a.length,s=a.get(o);if(s&&!s.disabled)return s}return null}_setSelectionByValue(t){if(this._rawValue=t,!this._buttonToggles)return;let e=this._buttonToggles.toArray();if(this.multiple&&t?(this._clearSelection(),t.forEach(a=>this._selectValue(a,e))):(this._clearSelection(),this._selectValue(t,e)),!this.multiple&&e.every(a=>a.tabIndex===-1)){for(let a of e)if(!a.disabled){a.tabIndex=0;break}}}_clearSelection(){this._selectionModel.clear(),this._buttonToggles.forEach(t=>{t.checked=!1,this.multiple||(t.tabIndex=-1)})}_selectValue(t,e){for(let a of e)if(a.value===t){a.checked=!0,this._selectionModel.select(a),this.multiple||(a.tabIndex=0);break}}_updateModelValue(t,e){e&&this._emitChangeEvent(t),this.valueChange.emit(this.value)}_markButtonsForCheck(){this._buttonToggles?.forEach(t=>t._markForCheck())}static ɵfac=function(e){return new(e||n)};static ɵdir=ie({type:n,selectors:[[`mat-button-toggle-group`]],contentQueries:function(e,a,i){if(e&1&&Vp(i,Yt,5),e&2){let o;Hp(o=$p())&&(a._buttonToggles=o)}},hostAttrs:[1,`mat-button-toggle-group`],hostVars:6,hostBindings:function(e,a){e&1&&ml(`keydown`,function(o){return a._keydown(o)}),e&2&&(xn(`role`,a.multiple?`group`:`radiogroup`)(`aria-disabled`,a.disabled),yt(`mat-button-toggle-vertical`,a.vertical)(`mat-button-toggle-group-appearance-standard`,a.appearance===`standard`))},inputs:{appearance:`appearance`,name:`name`,vertical:[2,`vertical`,`vertical`,ae],value:`value`,multiple:[2,`multiple`,`multiple`,ae],disabled:[2,`disabled`,`disabled`,ae],disabledInteractive:[2,`disabledInteractive`,`disabledInteractive`,ae],hideSingleSelectionIndicator:[2,`hideSingleSelectionIndicator`,`hideSingleSelectionIndicator`,ae],hideMultipleSelectionIndicator:[2,`hideMultipleSelectionIndicator`,`hideMultipleSelectionIndicator`,ae]},outputs:{valueChange:`valueChange`,change:`change`},exportAs:[`matButtonToggleGroup`],features:[gl([la,{provide:On,useExisting:n}])]})}return n})();var Yt=(()=>{class n{_changeDetectorRef=p(qo);_elementRef=p(Z);_focusMonitor=p(pu);_idGenerator=p(ra);_animationDisabled=mi();_checked=!1;ariaLabel;ariaLabelledby=null;_buttonElement;buttonToggleGroup;get buttonId(){return`${this.id}-button`}id;name;value;get tabIndex(){return this._tabIndex()}set tabIndex(t){this._tabIndex.set(t)}_tabIndex;disableRipple=!1;get appearance(){return this.buttonToggleGroup?this.buttonToggleGroup.appearance:this._appearance}set appearance(t){this._appearance=t}_appearance;get checked(){return this.buttonToggleGroup?this.buttonToggleGroup._isSelected(this):this._checked}set checked(t){t!==this._checked&&(this._checked=t,this.buttonToggleGroup&&this.buttonToggleGroup._syncButtonToggle(this,this._checked),this._changeDetectorRef.markForCheck())}get disabled(){return this._disabled||this.buttonToggleGroup&&this.buttonToggleGroup.disabled}set disabled(t){this._disabled=t}_disabled=!1;get disabledInteractive(){return this._disabledInteractive||this.buttonToggleGroup!==null&&this.buttonToggleGroup.disabledInteractive}set disabledInteractive(t){this._disabledInteractive=t}_disabledInteractive;change=new J;constructor(){p(wt).load(ID);let t=p(On,{optional:!0}),e=p(new Go(`tabindex`),{optional:!0})||``,a=p(Ln,{optional:!0});this._tabIndex=$(parseInt(e)||0),this.buttonToggleGroup=t,this._appearance=a&&a.appearance?a.appearance:`standard`,this._disabledInteractive=a?.disabledInteractive??!1}ngOnInit(){let t=this.buttonToggleGroup;this.id=this.id||this._idGenerator.getId(`mat-button-toggle-`),t&&(t._isPrechecked(this)?this.checked=!0:t._isSelected(this)!==this._checked&&t._syncButtonToggle(this,this._checked))}ngAfterViewInit(){this._animationDisabled||this._elementRef.nativeElement.classList.add(`mat-button-toggle-animations-enabled`),this._focusMonitor.monitor(this._elementRef,!0)}ngOnDestroy(){let t=this.buttonToggleGroup;this._focusMonitor.stopMonitoring(this._elementRef),t&&t._isSelected(this)&&t._syncButtonToggle(this,!1,!1,!0)}focus(t){this._buttonElement.nativeElement.focus(t)}_onButtonClick(){if(this.disabled)return;let t=this.isSingleSelector()?!0:!this._checked;if(t!==this._checked&&(this._checked=t,this.buttonToggleGroup&&(this.buttonToggleGroup._syncButtonToggle(this,this._checked,!0),this.buttonToggleGroup._onTouched())),this.isSingleSelector()){let e=this.buttonToggleGroup._buttonToggles.find(a=>a.tabIndex===0);e&&(e.tabIndex=-1),this.tabIndex=0}this.change.emit(new Kt(this,this.value))}_markForCheck(){this._changeDetectorRef.markForCheck()}_getButtonName(){return this.isSingleSelector()?this.buttonToggleGroup.name:this.name||null}isSingleSelector(){return this.buttonToggleGroup&&!this.buttonToggleGroup.multiple}static ɵfac=function(e){return new(e||n)};static ɵcmp=(function(){let t=[`button`],e=[`*`];function a(i,o){if(i&1&&(Qc(0,`div`,2),hl(1,`mat-pseudo-checkbox`,6),Bp()),i&2){let s=s0();Br(),C_(`disabled`,s.disabled)}}return Se$2({type:n,selectors:[[`mat-button-toggle`]],viewQuery:function(o,s){if(o&1&&Up(t,5),o&2){let u;Hp(u=$p())&&(s._buttonElement=u.first)}},hostAttrs:[`role`,`presentation`,1,`mat-button-toggle`],hostVars:14,hostBindings:function(o,s){o&1&&ml(`focus`,function(){return s.focus()}),o&2&&(xn(`aria-label`,null)(`aria-labelledby`,null)(`id`,s.id)(`name`,null),yt(`mat-button-toggle-standalone`,!s.buttonToggleGroup)(`mat-button-toggle-checked`,s.checked)(`mat-button-toggle-disabled`,s.disabled)(`mat-button-toggle-disabled-interactive`,s.disabledInteractive)(`mat-button-toggle-appearance-standard`,s.appearance===`standard`))},inputs:{ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`],id:`id`,name:`name`,value:`value`,tabIndex:`tabIndex`,disableRipple:[2,`disableRipple`,`disableRipple`,ae],appearance:`appearance`,checked:[2,`checked`,`checked`,ae],disabled:[2,`disabled`,`disabled`,ae],disabledInteractive:[2,`disabledInteractive`,`disabledInteractive`,ae]},outputs:{change:`change`},exportAs:[`matButtonToggle`],ngContentSelectors:e,decls:7,vars:13,consts:[[`button`,``],[`type`,`button`,1,`mat-button-toggle-button`,`mat-focus-indicator`,3,`click`,`id`,`disabled`],[1,`mat-button-toggle-checkbox-wrapper`],[1,`mat-button-toggle-label-content`],[1,`mat-button-toggle-focus-overlay`],[`matRipple`,``,1,`mat-button-toggle-ripple`,3,`matRippleTrigger`,`matRippleDisabled`],[`state`,`checked`,`aria-hidden`,`true`,`appearance`,`minimal`,3,`disabled`]],template:function(o,s){if(o&1&&(Mn(),Qc(0,`button`,1,0),ml(`click`,function(){return s._onButtonClick()}),$o(2,a,2,1,`div`,2),Qc(3,`span`,3),at(4),Bp()(),hl(5,`span`,4)(6,`span`,5)),o&2){let u=u0(1);C_(`id`,s.buttonId)(`disabled`,s.disabled&&!s.disabledInteractive||null),xn(`role`,s.isSingleSelector()?`radio`:`button`)(`tabindex`,s.disabled&&!s.disabledInteractive?-1:s.tabIndex)(`aria-pressed`,s.isSingleSelector()?null:s.checked)(`aria-checked`,s.isSingleSelector()?s.checked:null)(`name`,s._getButtonName())(`aria-label`,s.ariaLabel)(`aria-labelledby`,s.ariaLabelledby)(`aria-disabled`,s.disabled&&s.disabledInteractive?`true`:null),Br(2),zo(s.buttonToggleGroup&&(!s.buttonToggleGroup.multiple&&!s.buttonToggleGroup.hideSingleSelectionIndicator||s.buttonToggleGroup.multiple&&!s.buttonToggleGroup.hideMultipleSelectionIndicator)?2:-1),Br(4),C_(`matRippleTrigger`,u)(`matRippleDisabled`,s.disableRipple||s.disabled)}},dependencies:[n7,Ja$1],styles:[`.mat-button-toggle-standalone,
.mat-button-toggle-group {
  position: relative;
  display: inline-flex;
  flex-direction: row;
  white-space: nowrap;
  overflow: hidden;
  -webkit-tap-highlight-color: transparent;
  border-radius: var(--%NS%mat-button-toggle-legacy-shape);
  transform: translateZ(0);
}
.mat-button-toggle-standalone:not([class*=mat-elevation-z]),
.mat-button-toggle-group:not([class*=mat-elevation-z]) {
  box-shadow: 0px 3px 1px -2px rgba(0, 0, 0, 0.2), 0px 2px 2px 0px rgba(0, 0, 0, 0.14), 0px 1px 5px 0px rgba(0, 0, 0, 0.12);
}
@media (forced-colors: active) {
  .mat-button-toggle-standalone,
  .mat-button-toggle-group {
    outline: solid 1px;
  }
}

.mat-button-toggle-standalone.mat-button-toggle-appearance-standard,
.mat-button-toggle-group-appearance-standard {
  border-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
  border: solid 1px var(--%NS%mat-button-toggle-divider-color, var(--%NS%mat-sys-outline));
}
.mat-button-toggle-standalone.mat-button-toggle-appearance-standard .mat-pseudo-checkbox,
.mat-button-toggle-group-appearance-standard .mat-pseudo-checkbox {
  --%NS%mat-pseudo-checkbox-minimal-selected-checkmark-color: var(--%NS%mat-button-toggle-selected-state-text-color, var(--%NS%mat-sys-on-secondary-container));
}
.mat-button-toggle-standalone.mat-button-toggle-appearance-standard:not([class*=mat-elevation-z]),
.mat-button-toggle-group-appearance-standard:not([class*=mat-elevation-z]) {
  box-shadow: none;
}
@media (forced-colors: active) {
  .mat-button-toggle-standalone.mat-button-toggle-appearance-standard,
  .mat-button-toggle-group-appearance-standard {
    outline: 0;
  }
}

.mat-button-toggle-vertical {
  flex-direction: column;
}
.mat-button-toggle-vertical .mat-button-toggle-label-content {
  display: block;
}

.mat-button-toggle {
  white-space: nowrap;
  position: relative;
  color: var(--%NS%mat-button-toggle-legacy-text-color);
  font-family: var(--%NS%mat-button-toggle-legacy-label-text-font);
  font-size: var(--%NS%mat-button-toggle-legacy-label-text-size);
  line-height: var(--%NS%mat-button-toggle-legacy-label-text-line-height);
  font-weight: var(--%NS%mat-button-toggle-legacy-label-text-weight);
  letter-spacing: var(--%NS%mat-button-toggle-legacy-label-text-tracking);
  --%NS%mat-pseudo-checkbox-minimal-selected-checkmark-color: var(--%NS%mat-button-toggle-legacy-selected-state-text-color);
}
.mat-button-toggle.cdk-keyboard-focused .mat-button-toggle-focus-overlay {
  opacity: var(--%NS%mat-button-toggle-legacy-focus-state-layer-opacity);
}
.mat-button-toggle .mat-icon svg {
  vertical-align: top;
}

.mat-button-toggle-checkbox-wrapper {
  display: inline-block;
  justify-content: flex-start;
  align-items: center;
  width: 0;
  height: 18px;
  line-height: 18px;
  overflow: hidden;
  box-sizing: border-box;
  position: absolute;
  top: 50%;
  left: 16px;
  transform: translate3d(0, -50%, 0);
}
[dir=rtl] .mat-button-toggle-checkbox-wrapper {
  left: auto;
  right: 16px;
}
.mat-button-toggle-appearance-standard .mat-button-toggle-checkbox-wrapper {
  left: 12px;
}
[dir=rtl] .mat-button-toggle-appearance-standard .mat-button-toggle-checkbox-wrapper {
  left: auto;
  right: 12px;
}
.mat-button-toggle-checked .mat-button-toggle-checkbox-wrapper {
  width: 18px;
}
.mat-button-toggle-animations-enabled .mat-button-toggle-checkbox-wrapper {
  transition: width 150ms 45ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-button-toggle-vertical .mat-button-toggle-checkbox-wrapper {
  transition: none;
}

.mat-button-toggle-checked {
  color: var(--%NS%mat-button-toggle-legacy-selected-state-text-color);
  background-color: var(--%NS%mat-button-toggle-legacy-selected-state-background-color);
}

.mat-button-toggle-disabled {
  pointer-events: none;
  color: var(--%NS%mat-button-toggle-legacy-disabled-state-text-color);
  background-color: var(--%NS%mat-button-toggle-legacy-disabled-state-background-color);
  --%NS%mat-pseudo-checkbox-minimal-disabled-selected-checkmark-color: var(--%NS%mat-button-toggle-legacy-disabled-state-text-color);
}
.mat-button-toggle-disabled.mat-button-toggle-checked {
  background-color: var(--%NS%mat-button-toggle-legacy-disabled-selected-state-background-color);
}

.mat-button-toggle-disabled-interactive {
  pointer-events: auto;
}

.mat-button-toggle-appearance-standard {
  color: var(--%NS%mat-button-toggle-text-color, var(--%NS%mat-sys-on-surface));
  background-color: var(--%NS%mat-button-toggle-background-color, transparent);
  font-family: var(--%NS%mat-button-toggle-label-text-font, var(--%NS%mat-sys-label-large-font));
  font-size: var(--%NS%mat-button-toggle-label-text-size, var(--%NS%mat-sys-label-large-size));
  line-height: var(--%NS%mat-button-toggle-label-text-line-height, var(--%NS%mat-sys-label-large-line-height));
  font-weight: var(--%NS%mat-button-toggle-label-text-weight, var(--%NS%mat-sys-label-large-weight));
  letter-spacing: var(--%NS%mat-button-toggle-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
}
.mat-button-toggle-group-appearance-standard .mat-button-toggle-appearance-standard + .mat-button-toggle-appearance-standard {
  border-left: solid 1px var(--%NS%mat-button-toggle-divider-color, var(--%NS%mat-sys-outline));
}
[dir=rtl] .mat-button-toggle-group-appearance-standard .mat-button-toggle-appearance-standard + .mat-button-toggle-appearance-standard {
  border-left: none;
  border-right: solid 1px var(--%NS%mat-button-toggle-divider-color, var(--%NS%mat-sys-outline));
}
.mat-button-toggle-group-appearance-standard.mat-button-toggle-vertical .mat-button-toggle-appearance-standard + .mat-button-toggle-appearance-standard {
  border-left: none;
  border-right: none;
  border-top: solid 1px var(--%NS%mat-button-toggle-divider-color, var(--%NS%mat-sys-outline));
}
.mat-button-toggle-appearance-standard.mat-button-toggle-checked {
  color: var(--%NS%mat-button-toggle-selected-state-text-color, var(--%NS%mat-sys-on-secondary-container));
  background-color: var(--%NS%mat-button-toggle-selected-state-background-color, var(--%NS%mat-sys-secondary-container));
}
.mat-button-toggle-appearance-standard.mat-button-toggle-disabled {
  color: var(--%NS%mat-button-toggle-disabled-state-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  background-color: var(--%NS%mat-button-toggle-disabled-state-background-color, transparent);
}
.mat-button-toggle-appearance-standard.mat-button-toggle-disabled .mat-pseudo-checkbox {
  --%NS%mat-pseudo-checkbox-minimal-disabled-selected-checkmark-color: var(--%NS%mat-button-toggle-disabled-selected-state-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-button-toggle-appearance-standard.mat-button-toggle-disabled.mat-button-toggle-checked {
  color: var(--%NS%mat-button-toggle-disabled-selected-state-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  background-color: var(--%NS%mat-button-toggle-disabled-selected-state-background-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mat-button-toggle-appearance-standard .mat-button-toggle-focus-overlay {
  background-color: var(--%NS%mat-button-toggle-state-layer-color, var(--%NS%mat-sys-on-surface));
}
.mat-button-toggle-appearance-standard:hover .mat-button-toggle-focus-overlay {
  opacity: var(--%NS%mat-button-toggle-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-button-toggle-appearance-standard.cdk-keyboard-focused .mat-button-toggle-focus-overlay {
  opacity: var(--%NS%mat-button-toggle-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
@media (hover: none) {
  .mat-button-toggle-appearance-standard:hover .mat-button-toggle-focus-overlay {
    display: none;
  }
}

.mat-button-toggle-label-content {
  -webkit-user-select: none;
  user-select: none;
  display: inline-block;
  padding: 0 16px;
  line-height: var(--%NS%mat-button-toggle-legacy-height);
  position: relative;
}
.mat-button-toggle-appearance-standard .mat-button-toggle-label-content {
  padding: 0 12px;
  line-height: var(--%NS%mat-button-toggle-height, 40px);
}

.mat-button-toggle-label-content > * {
  vertical-align: middle;
}

.mat-button-toggle-focus-overlay {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  border-radius: inherit;
  pointer-events: none;
  opacity: 0;
  background-color: var(--%NS%mat-button-toggle-legacy-state-layer-color);
}

@media (forced-colors: active) {
  .mat-button-toggle-checked .mat-button-toggle-focus-overlay {
    border-bottom: solid 500px;
    opacity: 0.5;
    height: 0;
  }
  .mat-button-toggle-checked:hover .mat-button-toggle-focus-overlay {
    opacity: 0.6;
  }
  .mat-button-toggle-checked.mat-button-toggle-appearance-standard .mat-button-toggle-focus-overlay {
    border-bottom: solid 500px;
  }
}
.mat-button-toggle .mat-button-toggle-ripple {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
}

.mat-button-toggle-button {
  border: 0;
  background: none;
  color: inherit;
  padding: 0;
  margin: 0;
  font: inherit;
  outline: none;
  width: 100%;
  cursor: pointer;
}
.mat-button-toggle-animations-enabled .mat-button-toggle-button {
  transition: padding 150ms 45ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-button-toggle-vertical .mat-button-toggle-button {
  transition: none;
}
.mat-button-toggle-disabled .mat-button-toggle-button {
  cursor: default;
}
.mat-button-toggle-button::-moz-focus-inner {
  border: 0;
}
.mat-button-toggle-checked .mat-button-toggle-button:has(.mat-button-toggle-checkbox-wrapper) {
  padding-left: 30px;
}
[dir=rtl] .mat-button-toggle-checked .mat-button-toggle-button:has(.mat-button-toggle-checkbox-wrapper) {
  padding-left: 0;
  padding-right: 30px;
}

.mat-button-toggle-standalone.mat-button-toggle-appearance-standard {
  --%NS%mat-focus-indicator-border-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
}

.mat-button-toggle-group-appearance-standard:not(.mat-button-toggle-vertical) .mat-button-toggle:last-of-type .mat-button-toggle-button::before {
  border-top-right-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
  border-bottom-right-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
}
.mat-button-toggle-group-appearance-standard:not(.mat-button-toggle-vertical) .mat-button-toggle:first-of-type .mat-button-toggle-button::before {
  border-top-left-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
  border-bottom-left-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
}

.mat-button-toggle-group-appearance-standard.mat-button-toggle-vertical .mat-button-toggle:last-of-type .mat-button-toggle-button::before {
  border-bottom-right-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
  border-bottom-left-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
}
.mat-button-toggle-group-appearance-standard.mat-button-toggle-vertical .mat-button-toggle:first-of-type .mat-button-toggle-button::before {
  border-top-right-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
  border-top-left-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
}
`],encapsulation:2})})()}return n})();var zn=(()=>{class n{static ɵfac=function(e){return new(e||n)};static ɵmod=we$1({type:n});static ɵinj=ge$1({imports:[Yt,Jr]})}return n})();var sa=new y(`MatTabContent`);var ma=(()=>{class n{template=p(Kt$1);static ɵfac=function(e){return new(e||n)};static ɵdir=ie({type:n,selectors:[[``,`matTabContent`,``]],features:[gl([{provide:sa,useExisting:n}])]})}return n})();var ba=new y(`MatTabLabel`);var Hn=new y(`MAT_TAB`);var pa=(()=>{class n extends LZ{_closestTab=p(Hn,{optional:!0});static ɵfac=(()=>{let t;return function(a){return(t||(t=jo(n)))(a||n)}})();static ɵdir=ie({type:n,selectors:[[``,`mat-tab-label`,``],[``,`matTabLabel`,``]],features:[gl([{provide:ba,useExisting:n}]),vt]})}return n})();var jn=new y(`MAT_TAB_GROUP`);var _e=(()=>{class n{_viewContainerRef=p(st);_closestTabGroup=p(jn,{optional:!0});disabled=!1;get templateLabel(){return this._templateLabel}set templateLabel(t){this._setTemplateLabelInput(t)}_templateLabel;_explicitContent=void 0;_implicitContent;textLabel=``;ariaLabel;ariaLabelledby;labelClass;bodyClass;id=null;_contentPortal=null;get content(){return this._contentPortal}_stateChanges=new N;position=null;origin=null;isActive=!1;constructor(){p(wt).load(ID)}ngOnChanges(t){(Object.hasOwn(t,`textLabel`)||Object.hasOwn(t,`disabled`))&&this._stateChanges.next()}ngOnDestroy(){this._stateChanges.complete()}ngOnInit(){this._contentPortal=new no(this._explicitContent||this._implicitContent,this._viewContainerRef)}_setTemplateLabelInput(t){t&&t._closestTab===this&&(this._templateLabel=t)}static ɵfac=function(e){return new(e||n)};static ɵcmp=(function(){let t=[`*`];function e(a,i){a&1&&at(0)}return Se$2({type:n,selectors:[[`mat-tab`]],contentQueries:function(i,o,s){if(i&1&&Vp(s,pa,5)(s,ma,7,Kt$1),i&2){let u;Hp(u=$p())&&(o.templateLabel=u.first),Hp(u=$p())&&(o._explicitContent=u.first)}},viewQuery:function(i,o){if(i&1&&Up(Kt$1,7),i&2){let s;Hp(s=$p())&&(o._implicitContent=s.first)}},hostAttrs:[`hidden`,``],hostVars:1,hostBindings:function(i,o){i&2&&xn(`id`,null)},inputs:{disabled:[2,`disabled`,`disabled`,ae],textLabel:[0,`label`,`textLabel`],ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`],labelClass:`labelClass`,bodyClass:`bodyClass`,id:`id`},exportAs:[`matTab`],features:[gl([{provide:Hn,useExisting:n}]),Rt],ngContentSelectors:t,decls:1,vars:0,template:function(i,o){i&1&&(Mn(),w_(0,e,1,0,`ng-template`))},encapsulation:2,changeDetection:1})})()}return n})();var be=`mdc-tab-indicator--active`;var Fn=`mdc-tab-indicator--no-transition`;var ue=class{_items;_currentItem;constructor(c){this._items=c}hide(){this._items.forEach(c=>c.deactivateInkBar()),this._currentItem=void 0}alignToElement(c){let t=this._items.find(a=>a.elementRef.nativeElement===c),e=this._currentItem;if(t!==e&&(e?.deactivateInkBar(),t)){let a=e?.elementRef.nativeElement.getBoundingClientRect?.();t.activateInkBar(a),this._currentItem=t}}};var ua=(()=>{class n{_elementRef=p(Z);_inkBarElement=null;_inkBarContentElement=null;_fitToContent=!1;get fitInkBarToContent(){return this._fitToContent}set fitInkBarToContent(t){this._fitToContent!==t&&(this._fitToContent=t,this._inkBarElement&&this._appendInkBarElement())}activateInkBar(t){let e=this._elementRef.nativeElement;if(!t||!e.getBoundingClientRect||!this._inkBarContentElement){e.classList.add(be);return}let a=e.getBoundingClientRect(),i=t.width/a.width,o=t.left-a.left;e.classList.add(Fn),this._inkBarContentElement.style.setProperty(`transform`,`translateX(${o}px) scaleX(${i})`),e.getBoundingClientRect(),e.classList.remove(Fn),e.classList.add(be),this._inkBarContentElement.style.setProperty(`transform`,``)}deactivateInkBar(){this._elementRef.nativeElement.classList.remove(be)}ngOnInit(){this._createInkBarElement()}ngOnDestroy(){this._inkBarElement?.remove(),this._inkBarElement=this._inkBarContentElement=null}_createInkBarElement(){let t=this._elementRef.nativeElement.ownerDocument||document,e=this._inkBarElement=t.createElement(`span`),a=this._inkBarContentElement=t.createElement(`span`);e.className=`mdc-tab-indicator`,a.className=`mdc-tab-indicator__content mdc-tab-indicator__content--underline`,e.appendChild(this._inkBarContentElement),this._appendInkBarElement()}_appendInkBarElement(){this._inkBarElement;(this._fitToContent?this._elementRef.nativeElement.querySelector(`.mdc-tab__content`):this._elementRef.nativeElement).appendChild(this._inkBarElement)}static ɵfac=function(e){return new(e||n)};static ɵdir=ie({type:n,inputs:{fitInkBarToContent:[2,`fitInkBarToContent`,`fitInkBarToContent`,ae]}})}return n})();var Wn=(()=>{class n extends ua{elementRef=p(Z);disabled=!1;focus(){this.elementRef.nativeElement.focus()}getOffsetLeft(){return this.elementRef.nativeElement.offsetLeft}getOffsetWidth(){return this.elementRef.nativeElement.offsetWidth}static ɵfac=(()=>{let t;return function(a){return(t||(t=jo(n)))(a||n)}})();static ɵdir=ie({type:n,selectors:[[``,`matTabLabelWrapper`,``]],hostVars:3,hostBindings:function(e,a){e&2&&(xn(`aria-disabled`,!!a.disabled),yt(`mat-mdc-tab-disabled`,a.disabled))},inputs:{disabled:[2,`disabled`,`disabled`,ae]},features:[vt]})}return n})();var Vn={passive:!0};var ha=650;var ga=100;function pe(n){let c=n+``;return/^[0-9]+(?:\.[0-9]+)?$/.test(c)?`${n}ms`:/^[0-9]+(?:\.[0-9]+)?(?:ms|s)$/.test(c)?c:``}var _a=(()=>{class n{_elementRef=p(Z);_changeDetectorRef=p(qo);_viewportRuler=p(to);_dir=p(gi,{optional:!0});_ngZone=p(k);_platform=p(ve$1);_sharedResizeObserver=p(Hn$1);_injector=p(z$1);_renderer=p(ot);_animationsDisabled=mi();_eventCleanups;_scrollDistance=0;_selectedIndexChanged=!1;_destroyed=new N;_showPaginationControls=!1;_disableScrollAfter=!0;_disableScrollBefore=!0;_tabLabelCount;_scrollDistanceChanged=!1;_keyManager;_currentTextContent;_stopScrolling=new N;disablePagination=!1;get selectedIndex(){return this._selectedIndex}set selectedIndex(t){let e=isNaN(t)?0:t;this._selectedIndex!=e&&(this._selectedIndexChanged=!0,this._selectedIndex=e,this._keyManager&&this._keyManager.updateActiveItem(e))}_selectedIndex=0;selectFocusedIndex=new J;indexFocused=new J;constructor(){this._eventCleanups=this._ngZone.runOutsideAngular(()=>[this._renderer.listen(this._elementRef.nativeElement,`mouseleave`,()=>this._stopInterval())])}ngAfterViewInit(){this._eventCleanups.push(this._renderer.listen(this._previousPaginator.nativeElement,`touchstart`,()=>this._handlePaginatorPress(`before`),Vn),this._renderer.listen(this._nextPaginator.nativeElement,`touchstart`,()=>this._handlePaginatorPress(`after`),Vn))}ngAfterContentInit(){let t=this._dir?this._dir.change:x(`ltr`),e=this._sharedResizeObserver.observe(this._elementRef.nativeElement).pipe(hr(32),Bt(this._destroyed)),a=this._viewportRuler.change(150).pipe(Bt(this._destroyed)),i=()=>{this.updatePagination(),this._alignInkBarToSelectedTab()};this._keyManager=new dm(this._items).withHorizontalOrientation(this._getLayoutDirection()).withHomeAndEnd().withWrap().skipPredicate(()=>!1),this._keyManager.updateActiveItem(Math.max(this._selectedIndex,0)),At(i,{injector:this._injector}),qC(t,a,e,this._items.changes,this._itemsResized()).pipe(Bt(this._destroyed)).subscribe(()=>{this._ngZone.run(()=>{Promise.resolve().then(()=>{this._scrollDistance=Math.max(0,Math.min(this._getMaxScrollDistance(),this._scrollDistance)),i()})}),this._keyManager?.withHorizontalOrientation(this._getLayoutDirection())}),this._keyManager.change.subscribe(o=>{this.indexFocused.emit(o),this._setTabFocus(o)})}_itemsResized(){return typeof ResizeObserver!=`function`?De:this._items.changes.pipe(vo(this._items),Le(t=>new R(e=>this._ngZone.runOutsideAngular(()=>{let a=new ResizeObserver(i=>e.next(i));return t.forEach(i=>a.observe(i.elementRef.nativeElement)),()=>{a.disconnect()}}))),Ai(1),me$1(t=>t.some(e=>e.contentRect.width>0&&e.contentRect.height>0)))}ngAfterContentChecked(){this._tabLabelCount!=this._items.length&&(this.updatePagination(),this._tabLabelCount=this._items.length,this._changeDetectorRef.markForCheck()),this._selectedIndexChanged&&(this._scrollToLabel(this._selectedIndex),this._checkScrollingControls(),this._alignInkBarToSelectedTab(),this._selectedIndexChanged=!1,this._changeDetectorRef.markForCheck()),this._scrollDistanceChanged&&(this._updateTabScrollPosition(),this._scrollDistanceChanged=!1,this._changeDetectorRef.markForCheck())}ngOnDestroy(){this._eventCleanups.forEach(t=>t()),this._keyManager?.destroy(),this._destroyed.next(),this._destroyed.complete(),this._stopScrolling.complete()}_handleKeydown(t){if(!bu(t))switch(t.keyCode){case 13:case 32:if(this.focusIndex!==this.selectedIndex){let e=this._items.get(this.focusIndex);e&&!e.disabled&&(this.selectFocusedIndex.emit(this.focusIndex),this._itemSelected(t))}break;default:this._keyManager?.onKeydown(t)}}_onContentChanges(){let t=this._elementRef.nativeElement.textContent;t!==this._currentTextContent&&(this._currentTextContent=t||``,this._ngZone.run(()=>{this.updatePagination(),this._alignInkBarToSelectedTab(),this._changeDetectorRef.markForCheck()}))}updatePagination(){this._checkPaginationEnabled(),this._checkScrollingControls(),this._updateTabScrollPosition()}get focusIndex(){return this._keyManager?this._keyManager.activeItemIndex:0}set focusIndex(t){!this._isValidIndex(t)||this.focusIndex===t||!this._keyManager||this._keyManager.setActiveItem(t)}_isValidIndex(t){return this._items?!!this._items.toArray()[t]:!0}_setTabFocus(t){if(this._showPaginationControls&&this._scrollToLabel(t),this._items&&this._items.length){this._items.toArray()[t].focus();let e=this._tabListContainer.nativeElement;this._getLayoutDirection()==`ltr`?e.scrollLeft=0:e.scrollLeft=e.scrollWidth-e.offsetWidth}}_getLayoutDirection(){return this._dir&&this._dir.value===`rtl`?`rtl`:`ltr`}_updateTabScrollPosition(){if(this.disablePagination)return;let t=this.scrollDistance,e=this._getLayoutDirection()===`ltr`?-t:t;this._tabList.nativeElement.style.transform=`translateX(${Math.round(e)}px)`,(this._platform.TRIDENT||this._platform.EDGE)&&(this._tabListContainer.nativeElement.scrollLeft=0)}get scrollDistance(){return this._scrollDistance}set scrollDistance(t){this._scrollTo(t)}_scrollHeader(t){let e=this._tabListContainer.nativeElement.offsetWidth,a=(t==`before`?-1:1)*e/3;return this._scrollTo(this._scrollDistance+a)}_handlePaginatorClick(t){this._stopInterval(),this._scrollHeader(t)}_scrollToLabel(t){if(this.disablePagination)return;let e=this._items?this._items.toArray()[t]:null;if(!e)return;let a=this._tabListContainer.nativeElement.offsetWidth,{offsetLeft:i,offsetWidth:o}=e.elementRef.nativeElement,s,u;this._getLayoutDirection()==`ltr`?(s=i,u=s+o):(u=this._tabListInner.nativeElement.offsetWidth-i,s=u-o);let T=this.scrollDistance,h=this.scrollDistance+a;s<T?this.scrollDistance-=T-s:u>h&&(this.scrollDistance+=Math.min(u-h,s-T))}_checkPaginationEnabled(){if(this.disablePagination)this._showPaginationControls=!1;else{let a=this._tabListInner.nativeElement.scrollWidth-this._elementRef.nativeElement.offsetWidth>=5;a||(this.scrollDistance=0),a!==this._showPaginationControls&&(this._showPaginationControls=a,this._changeDetectorRef.markForCheck())}}_checkScrollingControls(){this.disablePagination?this._disableScrollAfter=this._disableScrollBefore=!0:(this._disableScrollBefore=this.scrollDistance==0,this._disableScrollAfter=this.scrollDistance==this._getMaxScrollDistance(),this._changeDetectorRef.markForCheck())}_getMaxScrollDistance(){return this._tabListInner.nativeElement.scrollWidth-this._tabListContainer.nativeElement.offsetWidth||0}_alignInkBarToSelectedTab(){let t=this._items&&this._items.length?this._items.toArray()[this.selectedIndex]:null,e=t?t.elementRef.nativeElement:null;e?this._inkBar.alignToElement(e):this._inkBar.hide()}_stopInterval(){this._stopScrolling.next()}_handlePaginatorPress(t,e){e&&e.button!=null&&e.button!==0||(this._stopInterval(),nd(ha,ga).pipe(Bt(qC(this._stopScrolling,this._destroyed))).subscribe(()=>{let{maxScrollDistance:a,distance:i}=this._scrollHeader(t);(i===0||i>=a)&&this._stopInterval()}))}_scrollTo(t){if(this.disablePagination)return{maxScrollDistance:0,distance:0};let e=this._getMaxScrollDistance();return this._scrollDistance=Math.max(0,Math.min(e,t)),this._scrollDistanceChanged=!0,this._checkScrollingControls(),{maxScrollDistance:e,distance:this._scrollDistance}}static ɵfac=function(e){return new(e||n)};static ɵdir=ie({type:n,inputs:{disablePagination:[2,`disablePagination`,`disablePagination`,ae],selectedIndex:[2,`selectedIndex`,`selectedIndex`,sh]},outputs:{selectFocusedIndex:`selectFocusedIndex`,indexFocused:`indexFocused`}})}return n})();var fa=(()=>{class n extends _a{_items;_tabListContainer;_tabList;_tabListInner;_nextPaginator;_previousPaginator;_inkBar;ariaLabel;ariaLabelledby;disableRipple=!1;ngAfterContentInit(){this._inkBar=new ue(this._items),super.ngAfterContentInit()}_itemSelected(t){t.preventDefault()}static ɵfac=(()=>{let t;return function(a){return(t||(t=jo(n)))(a||n)}})();static ɵcmp=(function(){let t=[`tabListContainer`],e=[`tabList`],a=[`tabListInner`],i=[`nextPaginator`],o=[`previousPaginator`];return Se$2({type:n,selectors:[[`mat-tab-header`]],contentQueries:function(T,h,g){if(T&1&&Vp(g,Wn,4),T&2){let y;Hp(y=$p())&&(h._items=y)}},viewQuery:function(T,h){if(T&1&&Up(t,7)(e,7)(a,7)(i,5)(o,5),T&2){let g;Hp(g=$p())&&(h._tabListContainer=g.first),Hp(g=$p())&&(h._tabList=g.first),Hp(g=$p())&&(h._tabListInner=g.first),Hp(g=$p())&&(h._nextPaginator=g.first),Hp(g=$p())&&(h._previousPaginator=g.first)}},hostAttrs:[1,`mat-mdc-tab-header`],hostVars:4,hostBindings:function(T,h){T&2&&yt(`mat-mdc-tab-header-pagination-controls-enabled`,h._showPaginationControls)(`mat-mdc-tab-header-rtl`,h._getLayoutDirection()==`rtl`)},inputs:{ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`],disableRipple:[2,`disableRipple`,`disableRipple`,ae]},features:[vt],ngContentSelectors:[`*`],decls:13,vars:10,consts:[[`previousPaginator`,``],[`tabListContainer`,``],[`tabList`,``],[`tabListInner`,``],[`nextPaginator`,``],[`mat-ripple`,``,1,`mat-mdc-tab-header-pagination`,`mat-mdc-tab-header-pagination-before`,3,`click`,`mousedown`,`touchend`,`matRippleDisabled`],[1,`mat-mdc-tab-header-pagination-chevron`],[1,`mat-mdc-tab-label-container`,3,`keydown`],[`role`,`tablist`,1,`mat-mdc-tab-list`,3,`cdkObserveContent`],[1,`mat-mdc-tab-labels`],[`mat-ripple`,``,1,`mat-mdc-tab-header-pagination`,`mat-mdc-tab-header-pagination-after`,3,`mousedown`,`click`,`touchend`,`matRippleDisabled`]],template:function(T,h){T&1&&(Mn(),Qc(0,`div`,5,0),ml(`click`,function(){return h._handlePaginatorClick(`before`)})(`mousedown`,function(y){return h._handlePaginatorPress(`before`,y)})(`touchend`,function(){return h._stopInterval()}),hl(2,`div`,6),Bp(),Qc(3,`div`,7,1),ml(`keydown`,function(y){return h._handleKeydown(y)}),Qc(5,`div`,8,2),ml(`cdkObserveContent`,function(){return h._onContentChanges()}),Qc(7,`div`,9,3),at(9),Bp()()(),Qc(10,`div`,10,4),ml(`mousedown`,function(y){return h._handlePaginatorPress(`after`,y)})(`click`,function(){return h._handlePaginatorClick(`after`)})(`touchend`,function(){return h._stopInterval()}),hl(12,`div`,6),Bp()),T&2&&(yt(`mat-mdc-tab-header-pagination-disabled`,h._disableScrollBefore),C_(`matRippleDisabled`,h._disableScrollBefore||h.disableRipple),Br(3),yt(`_mat-animation-noopable`,h._animationsDisabled),Br(2),xn(`aria-label`,h.ariaLabel||null)(`aria-labelledby`,h.ariaLabelledby||null),Br(5),yt(`mat-mdc-tab-header-pagination-disabled`,h._disableScrollAfter),C_(`matRippleDisabled`,h._disableScrollAfter||h.disableRipple))},dependencies:[n7,I9],styles:[`.mat-mdc-tab-header {
  display: flex;
  overflow: hidden;
  position: relative;
  flex-shrink: 0;
}

.mdc-tab-indicator .mdc-tab-indicator__content {
  transition-duration: var(--%NS%mat-tab-header-animation-duration, 250ms);
}

.mat-mdc-tab-header-pagination {
  -webkit-user-select: none;
  user-select: none;
  position: relative;
  display: none;
  justify-content: center;
  align-items: center;
  min-width: 32px;
  cursor: pointer;
  z-index: 2;
  -webkit-tap-highlight-color: transparent;
  touch-action: none;
  box-sizing: content-box;
  outline: 0;
}
.mat-mdc-tab-header-pagination::-moz-focus-inner {
  border: 0;
}
.mat-mdc-tab-header-pagination .mat-ripple-element {
  opacity: 0.12;
  background-color: var(--%NS%mat-tab-inactive-ripple-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-tab-header-pagination-controls-enabled .mat-mdc-tab-header-pagination {
  display: flex;
}

.mat-mdc-tab-header-pagination-before,
.mat-mdc-tab-header-rtl .mat-mdc-tab-header-pagination-after {
  padding-left: 4px;
}
.mat-mdc-tab-header-pagination-before .mat-mdc-tab-header-pagination-chevron,
.mat-mdc-tab-header-rtl .mat-mdc-tab-header-pagination-after .mat-mdc-tab-header-pagination-chevron {
  transform: rotate(-135deg);
}

.mat-mdc-tab-header-rtl .mat-mdc-tab-header-pagination-before,
.mat-mdc-tab-header-pagination-after {
  padding-right: 4px;
}
.mat-mdc-tab-header-rtl .mat-mdc-tab-header-pagination-before .mat-mdc-tab-header-pagination-chevron,
.mat-mdc-tab-header-pagination-after .mat-mdc-tab-header-pagination-chevron {
  transform: rotate(45deg);
}

.mat-mdc-tab-header-pagination-chevron {
  border-style: solid;
  border-width: 2px 2px 0 0;
  height: 8px;
  width: 8px;
  border-color: var(--%NS%mat-tab-pagination-icon-color, var(--%NS%mat-sys-on-surface));
}

.mat-mdc-tab-header-pagination-disabled {
  box-shadow: none;
  cursor: default;
  pointer-events: none;
}
.mat-mdc-tab-header-pagination-disabled .mat-mdc-tab-header-pagination-chevron {
  opacity: 0.4;
}

.mat-mdc-tab-list {
  flex-grow: 1;
  position: relative;
  transition: transform 500ms cubic-bezier(0.35, 0, 0.25, 1);
}
._mat-animation-noopable .mat-mdc-tab-list {
  transition: none;
}

.mat-mdc-tab-label-container {
  display: flex;
  flex-grow: 1;
  overflow: hidden;
  z-index: 1;
  border-bottom-style: solid;
  border-bottom-width: var(--%NS%mat-tab-divider-height, 1px);
  border-bottom-color: var(--%NS%mat-tab-divider-color, var(--%NS%mat-sys-surface-variant));
}
.mat-mdc-tab-group-inverted-header .mat-mdc-tab-label-container {
  border-bottom: none;
  border-top-style: solid;
  border-top-width: var(--%NS%mat-tab-divider-height, 1px);
  border-top-color: var(--%NS%mat-tab-divider-color, var(--%NS%mat-sys-surface-variant));
}

.mat-mdc-tab-labels {
  display: flex;
  flex: 1 0 auto;
}
[mat-align-tabs=center] > .mat-mdc-tab-header .mat-mdc-tab-labels {
  justify-content: center;
}
[mat-align-tabs=end] > .mat-mdc-tab-header .mat-mdc-tab-labels {
  justify-content: flex-end;
}
.cdk-drop-list .mat-mdc-tab-labels, .mat-mdc-tab-labels.cdk-drop-list {
  min-height: var(--%NS%mat-tab-container-height, 48px);
}

.mat-mdc-tab::before {
  margin: 5px;
}
@media (forced-colors: active) {
  .mat-mdc-tab[aria-disabled=true] {
    color: GrayText;
  }
}
`],encapsulation:2,changeDetection:1})})()}return n})();var ka=new y(`MAT_TABS_CONFIG`);var Gn=(()=>{class n extends FZ{_host=p(he);_ngZone=p(k);_centeringSub=Q.EMPTY;_leavingSub=Q.EMPTY;ngOnInit(){super.ngOnInit(),this._centeringSub=this._host._beforeCentering.pipe(vo(this._host._isCenterPosition())).subscribe(t=>{this._host._content&&t&&!this.hasAttached()&&this._ngZone.run(()=>{Promise.resolve().then(),this.attach(this._host._content)})}),this._leavingSub=this._host._afterLeavingCenter.subscribe(()=>{this._host.preserveContent||this._ngZone.run(()=>this.detach())})}ngOnDestroy(){super.ngOnDestroy(),this._centeringSub.unsubscribe(),this._leavingSub.unsubscribe()}static ɵfac=(()=>{let t;return function(a){return(t||(t=jo(n)))(a||n)}})();static ɵdir=ie({type:n,selectors:[[``,`matTabBodyHost`,``]],features:[vt]})}return n})();var he=(()=>{class n{_elementRef=p(Z);_dir=p(gi,{optional:!0});_ngZone=p(k);_injector=p(z$1);_renderer=p(ot);_diAnimationsDisabled=mi();_eventCleanups;_initialized=!1;_fallbackTimer;_positionIndex;_dirChangeSubscription=Q.EMPTY;_position;_previousPosition;_onCentering=new J;_beforeCentering=new J;_afterLeavingCenter=new J;_onCentered=new J(!0);_portalHost;_contentElement;_content;animationDuration=`500ms`;preserveContent=!1;set position(t){this._positionIndex=t,this._computePositionAnimationState()}constructor(){if(this._dir){let t=p(qo);this._dirChangeSubscription=this._dir.change.subscribe(e=>{this._computePositionAnimationState(e),t.markForCheck()})}}ngOnInit(){this._bindTransitionEvents(),this._position===`center`&&(this._setActiveClass(!0),At(()=>this._onCentering.emit(this._elementRef.nativeElement.clientHeight),{injector:this._injector})),this._initialized=!0}ngOnDestroy(){clearTimeout(this._fallbackTimer),this._eventCleanups?.forEach(t=>t()),this._dirChangeSubscription.unsubscribe()}_bindTransitionEvents(){this._ngZone.runOutsideAngular(()=>{let t=this._elementRef.nativeElement,e=a=>{a.target===this._contentElement?.nativeElement&&(this._elementRef.nativeElement.classList.remove(`mat-tab-body-animating`),a.type===`transitionend`&&this._transitionDone())};this._eventCleanups=[this._renderer.listen(t,`transitionstart`,a=>{a.target===this._contentElement?.nativeElement&&(this._elementRef.nativeElement.classList.add(`mat-tab-body-animating`),this._transitionStarted())}),this._renderer.listen(t,`transitionend`,e),this._renderer.listen(t,`transitioncancel`,e)]})}_transitionStarted(){clearTimeout(this._fallbackTimer);let t=this._position===`center`;this._beforeCentering.emit(t),t&&this._onCentering.emit(this._elementRef.nativeElement.clientHeight)}_transitionDone(){this._position===`center`?this._onCentered.emit():this._previousPosition===`center`&&this._afterLeavingCenter.emit()}_setActiveClass(t){this._elementRef.nativeElement.classList.toggle(`mat-mdc-tab-body-active`,t)}_getLayoutDirection(){return this._dir&&this._dir.value===`rtl`?`rtl`:`ltr`}_isCenterPosition(){return this._positionIndex===0}_computePositionAnimationState(t=this._getLayoutDirection()){this._previousPosition=this._position,this._positionIndex<0?this._position=t==`ltr`?`left`:`right`:this._positionIndex>0?this._position=t==`ltr`?`right`:`left`:this._position=`center`,this._animationsDisabled()?this._simulateTransitionEvents():this._initialized&&(this._position===`center`||this._previousPosition===`center`)&&(clearTimeout(this._fallbackTimer),this._fallbackTimer=this._ngZone.runOutsideAngular(()=>setTimeout(()=>this._simulateTransitionEvents(),100)))}_simulateTransitionEvents(){this._transitionStarted(),At(()=>this._transitionDone(),{injector:this._injector})}_animationsDisabled(){return this._diAnimationsDisabled||this.animationDuration===`0ms`||this.animationDuration===`0s`}static ɵfac=function(e){return new(e||n)};static ɵcmp=(function(){let t=[`content`];function e(a,i){}return Se$2({type:n,selectors:[[`mat-tab-body`]],viewQuery:function(i,o){if(i&1&&Up(Gn,5)(t,5),i&2){let s;Hp(s=$p())&&(o._portalHost=s.first),Hp(s=$p())&&(o._contentElement=s.first)}},hostAttrs:[1,`mat-mdc-tab-body`],hostVars:1,hostBindings:function(i,o){i&2&&xn(`inert`,o._position===`center`?null:``)},inputs:{_content:[0,`content`,`_content`],animationDuration:`animationDuration`,preserveContent:`preserveContent`,position:`position`},outputs:{_onCentering:`_onCentering`,_beforeCentering:`_beforeCentering`,_onCentered:`_onCentered`},decls:3,vars:6,consts:[[`content`,``],[`cdkScrollable`,``,1,`mat-mdc-tab-body-content`],[`matTabBodyHost`,``]],template:function(i,o){i&1&&(Qc(0,`div`,1,0),__(2,e,0,0,`ng-template`,2),Bp()),i&2&&yt(`mat-tab-body-content-left`,o._position===`left`)(`mat-tab-body-content-right`,o._position===`right`)(`mat-tab-body-content-can-animate`,o._position===`center`||o._previousPosition===`center`)},dependencies:[Gn,WD],styles:[`.mat-mdc-tab-body {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  display: block;
  overflow: hidden;
  outline: 0;
  flex-basis: 100%;
}
.mat-mdc-tab-body.mat-mdc-tab-body-active {
  position: relative;
  overflow-x: hidden;
  overflow-y: auto;
  z-index: 1;
  flex-grow: 1;
}
.mat-mdc-tab-group.mat-mdc-tab-group-dynamic-height .mat-mdc-tab-body.mat-mdc-tab-body-active {
  overflow-y: hidden;
}

.mat-mdc-tab-body-content {
  height: 100%;
  overflow: auto;
  transform: none;
  visibility: hidden;
}
.mat-tab-body-animating > .mat-mdc-tab-body-content, .mat-mdc-tab-body-active > .mat-mdc-tab-body-content {
  visibility: visible;
}
.mat-tab-body-animating > .mat-mdc-tab-body-content {
  min-height: 1px;
}
.mat-mdc-tab-group-dynamic-height .mat-mdc-tab-body-content {
  overflow: hidden;
}

.mat-tab-body-content-can-animate {
  transition: transform var(--%NS%mat-tab-body-animation-duration) 1ms cubic-bezier(0.35, 0, 0.25, 1);
}
.mat-mdc-tab-body-wrapper._mat-animation-noopable .mat-tab-body-content-can-animate {
  transition: none;
}

.mat-tab-body-content-left {
  transform: translate3d(-100%, 0, 0);
}

.mat-tab-body-content-right {
  transform: translate3d(100%, 0, 0);
}
`],encapsulation:2,changeDetection:1})})()}return n})();var $n=(()=>{class n{_elementRef=p(Z);_changeDetectorRef=p(qo);_ngZone=p(k);_tabsSubscription=Q.EMPTY;_tabLabelSubscription=Q.EMPTY;_tabBodySubscription=Q.EMPTY;_diAnimationsDisabled=mi();_bodyAnimationDuration;_headerAnimationDuration;_allTabs;_tabBodies;_tabBodyWrapper;_tabHeader;_tabs=new kr$1;_indexToSelect=0;_lastFocusedTabIndex=null;_tabBodyWrapperHeight=0;color;get fitInkBarToContent(){return this._fitInkBarToContent}set fitInkBarToContent(t){this._fitInkBarToContent=t,this._changeDetectorRef.markForCheck()}_fitInkBarToContent=!1;stretchTabs=!0;alignTabs=null;dynamicHeight=!1;get selectedIndex(){return this._selectedIndex}set selectedIndex(t){this._indexToSelect=isNaN(t)?null:t}_selectedIndex=null;headerPosition=`above`;get animationDuration(){return this._animationDuration}set animationDuration(t){this._animationDuration=t,t&&typeof t==`object`?(this._bodyAnimationDuration=pe(t.body),this._headerAnimationDuration=pe(t.header)):this._headerAnimationDuration=this._bodyAnimationDuration=pe(t)}_animationDuration;get contentTabIndex(){return this._contentTabIndex}set contentTabIndex(t){this._contentTabIndex=isNaN(t)?null:t}_contentTabIndex=null;disablePagination=!1;disableRipple=!1;preserveContent=!1;get backgroundColor(){return this._backgroundColor}set backgroundColor(t){let e=this._elementRef.nativeElement.classList;e.remove(`mat-tabs-with-background`,`mat-background-${this.backgroundColor}`),t&&e.add(`mat-tabs-with-background`,`mat-background-${t}`),this._backgroundColor=t}_backgroundColor;ariaLabel;ariaLabelledby;selectedIndexChange=new J;focusChange=new J;animationDone=new J;selectedTabChange=new J(!0);_groupId;_isServer=!p(ve$1).isBrowser;constructor(){let t=p(ka,{optional:!0});this._groupId=p(ra).getId(`mat-tab-group-`),this.animationDuration=t&&t.animationDuration?t.animationDuration:`500ms`,this.disablePagination=t&&t.disablePagination!=null?t.disablePagination:!1,this.dynamicHeight=t&&t.dynamicHeight!=null?t.dynamicHeight:!1,t?.contentTabIndex!=null&&(this.contentTabIndex=t.contentTabIndex),this.preserveContent=!!t?.preserveContent,this.fitInkBarToContent=t&&t.fitInkBarToContent!=null?t.fitInkBarToContent:!1,this.stretchTabs=t&&t.stretchTabs!=null?t.stretchTabs:!0,this.alignTabs=t&&t.alignTabs!=null?t.alignTabs:null}ngAfterContentChecked(){let t=this._indexToSelect=this._clampTabIndex(this._indexToSelect);if(this._selectedIndex!=t){let e=this._selectedIndex==null;if(!e){this.selectedTabChange.emit(this._createChangeEvent(t));let a=this._tabBodyWrapper.nativeElement;a.style.minHeight=a.clientHeight+`px`}Promise.resolve().then(()=>{this._tabs.forEach((a,i)=>a.isActive=i===t),e||(this.selectedIndexChange.emit(t),this._tabBodyWrapper.nativeElement.style.minHeight=``)})}this._tabs.forEach((e,a)=>{e.position=a-t,this._selectedIndex!=null&&e.position==0&&!e.origin&&(e.origin=t-this._selectedIndex)}),this._selectedIndex!==t&&(this._selectedIndex=t,this._lastFocusedTabIndex=null,this._changeDetectorRef.markForCheck())}ngAfterContentInit(){this._subscribeToAllTabChanges(),this._subscribeToTabLabels(),this._tabsSubscription=this._tabs.changes.subscribe(()=>{let t=this._clampTabIndex(this._indexToSelect);if(t===this._selectedIndex){let e=this._tabs.toArray(),a;for(let i=0;i<e.length;i++)if(e[i].isActive){this._indexToSelect=this._selectedIndex=i,this._lastFocusedTabIndex=null,a=e[i];break}!a&&e[t]&&Promise.resolve().then(()=>{e[t].isActive=!0,this.selectedTabChange.emit(this._createChangeEvent(t))})}this._changeDetectorRef.markForCheck()})}ngAfterViewInit(){this._tabBodySubscription=this._tabBodies.changes.subscribe(()=>this._bodyCentered(!0))}_subscribeToAllTabChanges(){this._allTabs.changes.pipe(vo(this._allTabs)).subscribe(t=>{this._tabs.reset(t.filter(e=>e._closestTabGroup===this||!e._closestTabGroup)),this._tabs.notifyOnChanges()})}ngOnDestroy(){this._tabs.destroy(),this._tabsSubscription.unsubscribe(),this._tabLabelSubscription.unsubscribe(),this._tabBodySubscription.unsubscribe()}realignInkBar(){this._tabHeader&&this._tabHeader._alignInkBarToSelectedTab()}updatePagination(){this._tabHeader&&this._tabHeader.updatePagination()}focusTab(t){let e=this._tabHeader;e&&(e.focusIndex=t)}_focusChanged(t){this._lastFocusedTabIndex=t,this.focusChange.emit(this._createChangeEvent(t))}_createChangeEvent(t){let e=new ge;return e.index=t,this._tabs&&this._tabs.length&&(e.tab=this._tabs.toArray()[t]),e}_subscribeToTabLabels(){this._tabLabelSubscription&&this._tabLabelSubscription.unsubscribe(),this._tabLabelSubscription=qC(...this._tabs.map(t=>t._stateChanges)).subscribe(()=>this._changeDetectorRef.markForCheck())}_clampTabIndex(t){return Math.min(this._tabs.length-1,Math.max(t||0,0))}_getTabLabelId(t,e){return t.id||`${this._groupId}-label-${e}`}_getTabContentId(t){return`${this._groupId}-content-${t}`}_setTabBodyWrapperHeight(t){if(!this.dynamicHeight||!this._tabBodyWrapperHeight){this._tabBodyWrapperHeight=t;return}let e=this._tabBodyWrapper.nativeElement;e.style.height=this._tabBodyWrapperHeight+`px`,this._tabBodyWrapper.nativeElement.offsetHeight&&(e.style.height=t+`px`)}_removeTabBodyWrapperHeight(){let t=this._tabBodyWrapper.nativeElement;this._tabBodyWrapperHeight=t.clientHeight,t.style.height=``,this._ngZone.run(()=>this.animationDone.emit())}_handleClick(t,e,a){e.focusIndex=a,t.disabled||(this.selectedIndex=a)}_getTabIndex(t){return t===(this._lastFocusedTabIndex??this.selectedIndex)?0:-1}_tabFocusChanged(t,e){t&&t!==`mouse`&&t!==`touch`&&(this._tabHeader.focusIndex=e)}_bodyCentered(t){t&&this._tabBodies?.forEach((e,a)=>e._setActiveClass(a===this._selectedIndex))}_bodyAnimationsDisabled(){return this._diAnimationsDisabled||this._bodyAnimationDuration===`0`||this._bodyAnimationDuration===`0ms`}static ɵfac=function(e){return new(e||n)};static ɵcmp=(function(){let t=[`tabBodyWrapper`],e=[`tabHeader`],a=[`*`];function i(g,y){}function o(g,y){if(g&1&&__(0,i,0,0,`ng-template`,12),g&2){let p=s0().$implicit;C_(`cdkPortalOutlet`,p.templateLabel)}}function s(g,y){if(g&1&&R0(0),g&2){let p=s0().$implicit;j_(p.textLabel)}}function u(g,y){if(g&1){let p=i0();Qc(0,`div`,7,2),ml(`click`,function(){let C=Gg(p),O=C.$implicit,te=C.$index,na=s0(),aa=u0(1);return qg(na._handleClick(O,aa,te))})(`cdkFocusChange`,function(C){let O=Gg(p).$index,te=s0();return qg(te._tabFocusChanged(C,O))}),hl(2,`span`,8)(3,`div`,9),Qc(4,`span`,10)(5,`span`,11),$o(6,o,1,1,null,12)(7,s,1,1),Bp()()()}if(g&2){let p=y.$implicit,S=y.$index,C=u0(1),O=s0();Cs(p.labelClass),yt(`mdc-tab--active`,O.selectedIndex===S),C_(`id`,O._getTabLabelId(p,S))(`disabled`,p.disabled)(`fitInkBarToContent`,O.fitInkBarToContent),xn(`tabIndex`,O._getTabIndex(S))(`aria-posinset`,S+1)(`aria-setsize`,O._tabs.length)(`aria-controls`,O._getTabContentId(S))(`aria-selected`,O.selectedIndex===S)(`aria-label`,p.ariaLabel||null)(`aria-labelledby`,!p.ariaLabel&&p.ariaLabelledby?p.ariaLabelledby:null),Br(3),C_(`matRippleTrigger`,C)(`matRippleDisabled`,p.disabled||O.disableRipple),Br(3),zo(p.templateLabel?6:7)}}function T(g,y){g&1&&at(0)}function h(g,y){if(g&1){let p=i0();Qc(0,`mat-tab-body`,13),ml(`_onCentered`,function(){Gg(p);let C=s0();return qg(C._removeTabBodyWrapperHeight())})(`_onCentering`,function(C){Gg(p);let O=s0();return qg(O._setTabBodyWrapperHeight(C))})(`_beforeCentering`,function(C){Gg(p);let O=s0();return qg(O._bodyCentered(C))}),Bp()}if(g&2){let p=y.$implicit,S=y.$index,C=s0();Cs(p.bodyClass),C_(`id`,C._getTabContentId(S))(`content`,p.content)(`position`,p.position)(`animationDuration`,C._bodyAnimationDuration)(`preserveContent`,C.preserveContent),xn(`tabindex`,C.contentTabIndex!=null&&C.selectedIndex===S?C.contentTabIndex:null)(`aria-labelledby`,C._getTabLabelId(p,S))(`aria-hidden`,C.selectedIndex!==S)}}return Se$2({type:n,selectors:[[`mat-tab-group`]],contentQueries:function(y,p,S){if(y&1&&Vp(S,_e,5),y&2){let C;Hp(C=$p())&&(p._allTabs=C)}},viewQuery:function(y,p){if(y&1&&Up(t,5)(e,5)(he,5),y&2){let S;Hp(S=$p())&&(p._tabBodyWrapper=S.first),Hp(S=$p())&&(p._tabHeader=S.first),Hp(S=$p())&&(p._tabBodies=S)}},hostAttrs:[1,`mat-mdc-tab-group`],hostVars:13,hostBindings:function(y,p){y&2&&(xn(`mat-align-tabs`,p.alignTabs),Cs(`mat-`+(p.color||`primary`)),zp(`--%NS%mat-tab-body-animation-duration`,p._bodyAnimationDuration)(`--%NS%mat-tab-header-animation-duration`,p._headerAnimationDuration),yt(`mat-mdc-tab-group-dynamic-height`,p.dynamicHeight)(`mat-mdc-tab-group-inverted-header`,p.headerPosition===`below`)(`mat-mdc-tab-group-stretch-tabs`,p.stretchTabs))},inputs:{color:`color`,fitInkBarToContent:[2,`fitInkBarToContent`,`fitInkBarToContent`,ae],stretchTabs:[2,`mat-stretch-tabs`,`stretchTabs`,ae],alignTabs:[0,`mat-align-tabs`,`alignTabs`],dynamicHeight:[2,`dynamicHeight`,`dynamicHeight`,ae],selectedIndex:[2,`selectedIndex`,`selectedIndex`,sh],headerPosition:`headerPosition`,animationDuration:`animationDuration`,contentTabIndex:[2,`contentTabIndex`,`contentTabIndex`,sh],disablePagination:[2,`disablePagination`,`disablePagination`,ae],disableRipple:[2,`disableRipple`,`disableRipple`,ae],preserveContent:[2,`preserveContent`,`preserveContent`,ae],backgroundColor:`backgroundColor`,ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`]},outputs:{selectedIndexChange:`selectedIndexChange`,focusChange:`focusChange`,animationDone:`animationDone`,selectedTabChange:`selectedTabChange`},exportAs:[`matTabGroup`],features:[gl([{provide:jn,useExisting:n}])],ngContentSelectors:a,decls:9,vars:8,consts:[[`tabHeader`,``],[`tabBodyWrapper`,``],[`tabNode`,``],[3,`indexFocused`,`selectFocusedIndex`,`selectedIndex`,`disableRipple`,`disablePagination`,`aria-label`,`aria-labelledby`],[`role`,`tab`,`matTabLabelWrapper`,``,`cdkMonitorElementFocus`,``,1,`mdc-tab`,`mat-mdc-tab`,`mat-focus-indicator`,3,`id`,`mdc-tab--active`,`class`,`disabled`,`fitInkBarToContent`],[1,`mat-mdc-tab-body-wrapper`],[`role`,`tabpanel`,3,`id`,`class`,`content`,`position`,`animationDuration`,`preserveContent`],[`role`,`tab`,`matTabLabelWrapper`,``,`cdkMonitorElementFocus`,``,1,`mdc-tab`,`mat-mdc-tab`,`mat-focus-indicator`,3,`click`,`cdkFocusChange`,`id`,`disabled`,`fitInkBarToContent`],[1,`mdc-tab__ripple`],[`mat-ripple`,``,1,`mat-mdc-tab-ripple`,3,`matRippleTrigger`,`matRippleDisabled`],[1,`mdc-tab__content`],[1,`mdc-tab__text-label`],[3,`cdkPortalOutlet`],[`role`,`tabpanel`,3,`_onCentered`,`_onCentering`,`_beforeCentering`,`id`,`content`,`position`,`animationDuration`,`preserveContent`]],template:function(y,p){y&1&&(Mn(),Qc(0,`mat-tab-header`,3,0),ml(`indexFocused`,function(C){return p._focusChanged(C)})(`selectFocusedIndex`,function(C){return p.selectedIndex=C}),JM(2,u,8,17,`div`,4,QM),Bp(),$o(4,T,1,0),Qc(5,`div`,5,1),JM(7,h,1,10,`mat-tab-body`,6,QM),Bp()),y&2&&(C_(`selectedIndex`,p.selectedIndex||0)(`disableRipple`,p.disableRipple)(`disablePagination`,p.disablePagination),D_(`aria-label`,p.ariaLabel)(`aria-labelledby`,p.ariaLabelledby),Br(2),e0(p._tabs),Br(2),zo(p._isServer?4:-1),Br(),yt(`_mat-animation-noopable`,p._bodyAnimationsDisabled()),Br(2),e0(p._tabs))},dependencies:[fa,Wn,AO,n7,FZ,he],styles:[`.mdc-tab {
  min-width: 90px;
  padding: 0 24px;
  display: flex;
  flex: 1 0 auto;
  justify-content: center;
  box-sizing: border-box;
  border: none;
  outline: none;
  text-align: center;
  white-space: nowrap;
  cursor: pointer;
  z-index: 1;
  touch-action: manipulation;
}

.mdc-tab__content {
  display: flex;
  align-items: center;
  justify-content: center;
  height: inherit;
  pointer-events: none;
}

.mdc-tab__text-label {
  transition: 150ms color linear;
  display: inline-block;
  line-height: 1;
  z-index: 2;
}

.mdc-tab--active .mdc-tab__text-label {
  transition-delay: 100ms;
}

._mat-animation-noopable .mdc-tab__text-label {
  transition: none;
}

.mdc-tab-indicator {
  display: flex;
  position: absolute;
  top: 0;
  left: 0;
  justify-content: center;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 1;
}

.mdc-tab-indicator__content {
  transition: var(--%NS%mat-tab-header-animation-duration, 250ms) transform cubic-bezier(0.4, 0, 0.2, 1);
  transform-origin: left;
  opacity: 0;
}

.mdc-tab-indicator__content--underline {
  align-self: flex-end;
  box-sizing: border-box;
  width: 100%;
  border-top-style: solid;
}

.mdc-tab-indicator--active .mdc-tab-indicator__content {
  opacity: 1;
}

._mat-animation-noopable .mdc-tab-indicator__content, .mdc-tab-indicator--no-transition .mdc-tab-indicator__content {
  transition: none;
}

.mat-mdc-tab-ripple.mat-mdc-tab-ripple {
  position: absolute;
  top: 0;
  left: 0;
  bottom: 0;
  right: 0;
  pointer-events: none;
}

.mat-mdc-tab {
  -webkit-tap-highlight-color: transparent;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-decoration: none;
  background: none;
  height: var(--%NS%mat-tab-container-height, 48px);
  font-family: var(--%NS%mat-tab-label-text-font, var(--%NS%mat-sys-title-small-font));
  font-size: var(--%NS%mat-tab-label-text-size, var(--%NS%mat-sys-title-small-size));
  letter-spacing: var(--%NS%mat-tab-label-text-tracking, var(--%NS%mat-sys-title-small-tracking));
  line-height: var(--%NS%mat-tab-label-text-line-height, var(--%NS%mat-sys-title-small-line-height));
  font-weight: var(--%NS%mat-tab-label-text-weight, var(--%NS%mat-sys-title-small-weight));
}
.mat-mdc-tab.mdc-tab {
  flex-grow: 0;
}
.mat-mdc-tab .mdc-tab-indicator__content--underline {
  border-color: var(--%NS%mat-tab-active-indicator-color, var(--%NS%mat-sys-primary));
  border-top-width: var(--%NS%mat-tab-active-indicator-height, 2px);
  border-radius: var(--%NS%mat-tab-active-indicator-shape, 0);
}
.mat-mdc-tab:hover .mdc-tab__text-label {
  color: var(--%NS%mat-tab-inactive-hover-label-text-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-tab:focus .mdc-tab__text-label {
  color: var(--%NS%mat-tab-inactive-focus-label-text-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-tab.mdc-tab--active .mdc-tab__text-label {
  color: var(--%NS%mat-tab-active-label-text-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-tab.mdc-tab--active .mdc-tab__ripple::before,
.mat-mdc-tab.mdc-tab--active .mat-ripple-element {
  background-color: var(--%NS%mat-tab-active-ripple-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-tab.mdc-tab--%NS%active:hover .mdc-tab__text-label {
  color: var(--%NS%mat-tab-active-hover-label-text-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-tab.mdc-tab--%NS%active:hover .mdc-tab-indicator__content--underline {
  border-color: var(--%NS%mat-tab-active-hover-indicator-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-tab.mdc-tab--%NS%active:focus .mdc-tab__text-label {
  color: var(--%NS%mat-tab-active-focus-label-text-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-tab.mdc-tab--%NS%active:focus .mdc-tab-indicator__content--underline {
  border-color: var(--%NS%mat-tab-active-focus-indicator-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-tab.mat-mdc-tab-disabled {
  opacity: 0.4;
  pointer-events: none;
}
.mat-mdc-tab.mat-mdc-tab-disabled .mdc-tab__content {
  pointer-events: none;
}
.mat-mdc-tab.mat-mdc-tab-disabled .mdc-tab__ripple::before,
.mat-mdc-tab.mat-mdc-tab-disabled .mat-ripple-element {
  background-color: var(--%NS%mat-tab-disabled-ripple-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-tab .mdc-tab__ripple::before {
  content: "";
  display: block;
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  opacity: 0;
  pointer-events: none;
  background-color: var(--%NS%mat-tab-inactive-ripple-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-tab .mdc-tab__text-label {
  color: var(--%NS%mat-tab-inactive-label-text-color, var(--%NS%mat-sys-on-surface));
  display: inline-flex;
  align-items: center;
}
.mat-mdc-tab .mdc-tab__content {
  position: relative;
  pointer-events: auto;
}
.mat-mdc-tab:hover .mdc-tab__ripple::before {
  opacity: 0.04;
}
.mat-mdc-tab.cdk-program-focused .mdc-tab__ripple::before, .mat-mdc-tab.cdk-keyboard-focused .mdc-tab__ripple::before {
  opacity: 0.12;
}
.mat-mdc-tab .mat-ripple-element {
  opacity: 0.12;
  background-color: var(--%NS%mat-tab-inactive-ripple-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-tab-group.mat-mdc-tab-group-stretch-tabs > .mat-mdc-tab-header .mat-mdc-tab {
  flex-grow: 1;
}

.mat-mdc-tab-group {
  display: flex;
  flex-direction: column;
  max-width: 100%;
}
.mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header, .mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header-pagination {
  background-color: var(--%NS%mat-tab-background-color);
}
.mat-mdc-tab-group.mat-tabs-with-background.mat-primary > .mat-mdc-tab-header .mat-mdc-tab .mdc-tab__text-label {
  color: var(--%NS%mat-tab-foreground-color);
}
.mat-mdc-tab-group.mat-tabs-with-background.mat-primary > .mat-mdc-tab-header .mdc-tab-indicator__content--underline {
  border-color: var(--%NS%mat-tab-foreground-color);
}
.mat-mdc-tab-group.mat-tabs-with-background:not(.mat-primary) > .mat-mdc-tab-header .mat-mdc-tab:not(.mdc-tab--active) .mdc-tab__text-label {
  color: var(--%NS%mat-tab-foreground-color);
}
.mat-mdc-tab-group.mat-tabs-with-background:not(.mat-primary) > .mat-mdc-tab-header .mat-mdc-tab:not(.mdc-tab--active) .mdc-tab-indicator__content--underline {
  border-color: var(--%NS%mat-tab-foreground-color);
}
.mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header .mat-mdc-tab-header-pagination-chevron,
.mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header .mat-focus-indicator::before, .mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header-pagination .mat-mdc-tab-header-pagination-chevron,
.mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header-pagination .mat-focus-indicator::before {
  border-color: var(--%NS%mat-tab-foreground-color);
}
.mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header .mat-ripple-element, .mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header .mdc-tab__ripple::before, .mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header-pagination .mat-ripple-element, .mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header-pagination .mdc-tab__ripple::before {
  background-color: var(--%NS%mat-tab-foreground-color);
}
.mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header .mat-mdc-tab-header-pagination-chevron, .mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header-pagination .mat-mdc-tab-header-pagination-chevron {
  color: var(--%NS%mat-tab-foreground-color);
}
.mat-mdc-tab-group.mat-mdc-tab-group-inverted-header {
  flex-direction: column-reverse;
}
.mat-mdc-tab-group.mat-mdc-tab-group-inverted-header .mdc-tab-indicator__content--underline {
  align-self: flex-start;
}

.mat-mdc-tab-body-wrapper {
  position: relative;
  overflow: hidden;
  display: flex;
  transition: height 500ms cubic-bezier(0.35, 0, 0.25, 1);
}
.mat-mdc-tab-body-wrapper._mat-animation-noopable {
  transition: none !important;
  animation: none !important;
}
`],encapsulation:2,changeDetection:1})})()}return n})();var ge=class{index;tab};var Qn=(()=>{class n{static ɵfac=function(e){return new(e||n)};static ɵmod=we$1({type:n});static ɵinj=ge$1({imports:[Jr]})}return n})();var fe=n=>(n.images??[]).filter(c=>c&&!/\.svg($|\?)/i.test(c));var ke=n=>Math.round(n.price*(1-Math.min(Math.max(n.sale??n.discount??0,0),90)/100));function qn(n){let c=n.reduce((t,e)=>Math.max(t,Number(/^seed-(\d+)$/.exec(e.id)?.[1]??0)),0);return`seed-${String(c+1).padStart(3,`0`)}`}var ct=n=>`[
${n.map(c=>`  ${JSON.stringify(c)}`).join(`,
`)}
]
`;function Un(n,c=(/* @__PURE__ */ new Date()).toISOString().slice(0,7)){let t=n.filter(o=>!o.sold),e=n.filter(o=>o.sold),a=o=>o.reduce((s,u)=>s+ke(u),0),i=o=>{let s=/* @__PURE__ */ new Map;for(let u of n){let T=u[o]||`Sin colección`,h=s.get(T)??{name:T,available:0,sold:0};h[u.sold?`sold`:`available`]++,s.set(T,h)}return[...s.values()].sort((u,T)=>T.available+T.sold-(u.available+u.sold)).slice(0,8)};return{total:n.length,available:t.length,sold:e.length,availableValue:a(t),soldValue:a(e),soldThisMonth:e.filter(o=>o.soldAt?.startsWith(c)).length,withoutPhoto:n.filter(o=>!fe(o).length).length,categories:i(`category`),collections:i(`collection`)}}var Zn=(()=>{class n{labelPosition=`after`;static ɵfac=function(e){return new(e||n)};static ɵcmp=(function(){return Se$2({type:n,selectors:[[``,`mat-internal-form-field`,``]],hostAttrs:[1,`mdc-form-field`,`mat-internal-form-field`],hostVars:2,hostBindings:function(a,i){a&2&&yt(`mdc-form-field--align-end`,i.labelPosition===`before`)},inputs:{labelPosition:`labelPosition`},ngContentSelectors:[`*`],decls:1,vars:0,template:function(a,i){a&1&&(Mn(),at(0))},styles:[`.mat-internal-form-field {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  display: inline-flex;
  align-items: center;
  vertical-align: middle;
}
.mat-internal-form-field > label, .mat-internal-form-field > .mat-internal-form-field-label {
  margin-left: 0;
  margin-right: auto;
  padding-left: 4px;
  padding-right: 0;
  order: 0;
}
[dir=rtl] .mat-internal-form-field > label, [dir=rtl] .mat-internal-form-field > .mat-internal-form-field-label {
  margin-left: auto;
  margin-right: 0;
  padding-left: 0;
  padding-right: 4px;
}

.mdc-form-field--align-end > label, .mdc-form-field--align-end > .mat-internal-form-field-label {
  margin-left: auto;
  margin-right: 0;
  padding-left: 0;
  padding-right: 4px;
  order: -1;
}
[dir=rtl] .mdc-form-field--align-end .mdc-form-field--align-end label, [dir=rtl] .mdc-form-field--align-end .mdc-form-field--align-end .mat-internal-form-field-label {
  margin-left: 0;
  margin-right: auto;
  padding-left: 4px;
  padding-right: 0;
}
`],encapsulation:2})})()}return n})();var ve={color:`accent`,clickAction:`check-indeterminate`,disabledInteractive:!1};var xa=new y(`mat-checkbox-default-options`,{providedIn:`root`,factory:()=>ve});var z=(function(n){return n[n.Init=0]=`Init`,n[n.Checked=1]=`Checked`,n[n.Unchecked=2]=`Unchecked`,n[n.Indeterminate=3]=`Indeterminate`,n})(z||{});var xe=class{source;checked};var ye=(()=>{class n{_elementRef=p(Z);_changeDetectorRef=p(qo);_ngZone=p(k);_animationsDisabled=mi();_options=p(xa,{optional:!0});_injector=p(z$1);_signalFormField=null;focus(){this._inputElement.nativeElement.focus()}_createChangeEvent(t){let e=new xe;return e.source=this,e.checked=t,e}_getAnimationTargetElement(){return this._inputElement?.nativeElement}_animationClasses={uncheckedToChecked:`mdc-checkbox--anim-unchecked-checked`,uncheckedToIndeterminate:`mdc-checkbox--anim-unchecked-indeterminate`,checkedToUnchecked:`mdc-checkbox--anim-checked-unchecked`,checkedToIndeterminate:`mdc-checkbox--anim-checked-indeterminate`,indeterminateToChecked:`mdc-checkbox--anim-indeterminate-checked`,indeterminateToUnchecked:`mdc-checkbox--anim-indeterminate-unchecked`};ariaLabel=``;ariaLabelledby=null;ariaDescribedby;ariaExpanded;ariaControls;ariaOwns;_uniqueId;id;get inputId(){return`${this.id||this._uniqueId}-input`}required=!1;labelPosition=`after`;name=null;change=new J;indeterminateChange=new J;value;disableRipple=!1;_inputElement;tabIndex;color;disabledInteractive;_onTouched=()=>{};_currentAnimationClass=``;_currentCheckState=z.Init;_controlValueAccessorChangeFn=()=>{};_validatorChangeFn=()=>{};constructor(){p(wt).load(ID);let t=p(new Go(`tabindex`),{optional:!0});this._options=this._options||ve,this.color=this._options.color||ve.color,this.tabIndex=t==null?0:parseInt(t)||0,this.id=this._uniqueId=p(ra).getId(`mat-mdc-checkbox-`),this.disabledInteractive=this._options?.disabledInteractive??!1}ngOnChanges(t){t.required&&this._validatorChangeFn()}ngOnInit(){this._signalFormField=this._injector.get(Bn,void 0,{optional:!0,self:!0})}ngAfterViewInit(){this._syncIndeterminate(this.indeterminate)}get checked(){return this._checked}set checked(t){t!=this.checked&&(this._checked=t,this._changeDetectorRef.markForCheck())}_checked=!1;get disabled(){return this._disabled}set disabled(t){t!==this.disabled&&(this._disabled=t,this._changeDetectorRef.markForCheck())}_disabled=!1;get indeterminate(){return this._indeterminate()}set indeterminate(t){let e=t!=this._indeterminate();this._indeterminate.set(t),e&&(t?this._transitionCheckState(z.Indeterminate):this._transitionCheckState(this.checked?z.Checked:z.Unchecked),this.indeterminateChange.emit(t)),this._syncIndeterminate(t)}_indeterminate=$(!1);_isRippleDisabled(){return this.disableRipple||this.disabled}_onLabelTextChange(){this._changeDetectorRef.detectChanges()}writeValue(t){this.checked=!!t}registerOnChange(t){this._controlValueAccessorChangeFn=t}registerOnTouched(t){this._onTouched=t}setDisabledState(t){this.disabled=t}validate(t){return this.required&&t.value!==!0&&!this._signalFormField?{required:!0}:null}registerOnValidatorChange(t){this._validatorChangeFn=t}_transitionCheckState(t){let e=this._currentCheckState,a=this._getAnimationTargetElement();if(!(e===t||!a)&&(this._currentAnimationClass&&a.classList.remove(this._currentAnimationClass),this._currentAnimationClass=this._getAnimationClassForCheckStateTransition(e,t),this._currentCheckState=t,this._currentAnimationClass.length>0)){a.classList.add(this._currentAnimationClass);let i=this._currentAnimationClass;this._ngZone.runOutsideAngular(()=>{setTimeout(()=>{a.classList.remove(i)},1e3)})}}_emitChangeEvent(){this._controlValueAccessorChangeFn(this.checked),this.change.emit(this._createChangeEvent(this.checked)),this._inputElement&&(this._inputElement.nativeElement.checked=this.checked)}toggle(){this.checked=!this.checked,this._controlValueAccessorChangeFn(this.checked)}_handleInputClick(){let t=this._options?.clickAction;!this.disabled&&t!==`noop`?(this.indeterminate&&t!==`check`&&Promise.resolve().then(()=>{this._indeterminate.set(!1),this.indeterminateChange.emit(!1)}),this._checked=!this._checked,this._transitionCheckState(this._checked?z.Checked:z.Unchecked),this._emitChangeEvent()):(this.disabled&&this.disabledInteractive||!this.disabled&&t===`noop`)&&(this._inputElement.nativeElement.checked=this.checked,this._inputElement.nativeElement.indeterminate=this.indeterminate)}_onInteractionEvent(t){t.stopPropagation()}_onBlur(){Promise.resolve().then(()=>{this._onTouched(),this._changeDetectorRef.markForCheck()})}_getAnimationClassForCheckStateTransition(t,e){if(this._animationsDisabled)return``;switch(t){case z.Init:if(e===z.Checked)return this._animationClasses.uncheckedToChecked;if(e==z.Indeterminate)return this._checked?this._animationClasses.checkedToIndeterminate:this._animationClasses.uncheckedToIndeterminate;break;case z.Unchecked:return e===z.Checked?this._animationClasses.uncheckedToChecked:this._animationClasses.uncheckedToIndeterminate;case z.Checked:return e===z.Unchecked?this._animationClasses.checkedToUnchecked:this._animationClasses.checkedToIndeterminate;case z.Indeterminate:return e===z.Checked?this._animationClasses.indeterminateToChecked:this._animationClasses.indeterminateToUnchecked}return``}_syncIndeterminate(t){let e=this._inputElement;e&&(e.nativeElement.indeterminate=t)}_onInputClick(){this._handleInputClick()}_preventBubblingFromLabel(t){t.target&&this._inputElement&&t.target!==this._inputElement.nativeElement&&t.stopPropagation()}static ɵfac=function(e){return new(e||n)};static ɵcmp=(function(){let t=[`input`];return Se$2({type:n,selectors:[[`mat-checkbox`]],viewQuery:function(i,o){if(i&1&&Up(t,5),i&2){let s;Hp(s=$p())&&(o._inputElement=s.first)}},hostAttrs:[1,`mat-mdc-checkbox`],hostVars:16,hostBindings:function(i,o){i&2&&(I_(`id`,o.id),xn(`tabindex`,null)(`aria-label`,null)(`aria-labelledby`,null),Cs(o.color?`mat-`+o.color:`mat-accent`),yt(`_mat-animation-noopable`,o._animationsDisabled)(`mdc-checkbox--disabled`,o.disabled)(`mat-mdc-checkbox-disabled`,o.disabled)(`mat-mdc-checkbox-checked`,o.checked)(`mat-mdc-checkbox-disabled-interactive`,o.disabledInteractive))},inputs:{ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`],ariaDescribedby:[0,`aria-describedby`,`ariaDescribedby`],ariaExpanded:[2,`aria-expanded`,`ariaExpanded`,ae],ariaControls:[0,`aria-controls`,`ariaControls`],ariaOwns:[0,`aria-owns`,`ariaOwns`],id:`id`,required:[2,`required`,`required`,ae],labelPosition:`labelPosition`,name:`name`,value:`value`,disableRipple:[2,`disableRipple`,`disableRipple`,ae],tabIndex:[2,`tabIndex`,`tabIndex`,a=>a==null?void 0:sh(a)],color:`color`,disabledInteractive:[2,`disabledInteractive`,`disabledInteractive`,ae],checked:[2,`checked`,`checked`,ae],disabled:[2,`disabled`,`disabled`,ae],indeterminate:[2,`indeterminate`,`indeterminate`,ae]},outputs:{change:`change`,indeterminateChange:`indeterminateChange`},exportAs:[`matCheckbox`],features:[gl([{provide:Se$1,useExisting:Ja$2(()=>n),multi:!0},{provide:fe$1,useExisting:n,multi:!0}]),Rt],ngContentSelectors:[`*`],decls:15,vars:23,consts:[[`checkbox`,``],[`input`,``],[`label`,``],[`mat-internal-form-field`,``,3,`click`,`labelPosition`,`for`],[1,`mdc-checkbox`],[`aria-hidden`,`true`,1,`mat-mdc-checkbox-touch-target`],[`type`,`checkbox`,1,`mdc-checkbox__native-control`,3,`blur`,`click`,`change`,`checked`,`indeterminate`,`disabled`,`id`,`required`,`tabIndex`],[`aria-hidden`,`true`,1,`mdc-checkbox__ripple`],[`aria-hidden`,`true`,1,`mdc-checkbox__background`],[`focusable`,`false`,`viewBox`,`0 0 24 24`,1,`mdc-checkbox__checkmark`],[`fill`,`none`,`d`,`M1.73,12.91 8.1,19.28 22.79,4.59`,1,`mdc-checkbox__checkmark-path`],[1,`mdc-checkbox__mixedmark`],[`mat-ripple`,``,`aria-hidden`,`true`,1,`mat-mdc-checkbox-ripple`,`mat-focus-indicator`,3,`matRippleTrigger`,`matRippleDisabled`,`matRippleCentered`],[1,`mat-internal-form-field-label`,`mdc-label`]],template:function(i,o){if(i&1&&(Mn(),Qc(0,`label`,3),ml(`click`,function(u){return o._preventBubblingFromLabel(u)}),Qc(1,`span`,4,0),hl(3,`span`,5),Qc(4,`input`,6,1),ml(`blur`,function(){return o._onBlur()})(`click`,function(){return o._onInputClick()})(`change`,function(u){return o._onInteractionEvent(u)}),Bp(),hl(6,`span`,7),Qc(7,`span`,8),iv(),Qc(8,`svg`,9),hl(9,`path`,10),Bp(),sv(),hl(10,`span`,11),Bp(),hl(11,`span`,12),Bp(),Qc(12,`span`,13,2),at(14),Bp()()),i&2){let s=u0(2);C_(`labelPosition`,o.labelPosition)(`for`,o.inputId),Br(4),yt(`mdc-checkbox--selected`,o.checked),C_(`checked`,o.checked)(`indeterminate`,o.indeterminate)(`disabled`,o.disabled&&!o.disabledInteractive)(`id`,o.inputId)(`required`,o.required)(`tabIndex`,o.disabled&&!o.disabledInteractive?-1:o.tabIndex),xn(`aria-label`,o.ariaLabel||null)(`aria-labelledby`,o.ariaLabelledby)(`aria-describedby`,o.ariaDescribedby)(`aria-checked`,o.indeterminate?`mixed`:null)(`aria-controls`,o.ariaControls)(`aria-disabled`,o.disabled&&o.disabledInteractive?!0:null)(`aria-expanded`,o.ariaExpanded)(`aria-owns`,o.ariaOwns)(`name`,o.name)(`value`,o.value),Br(7),C_(`matRippleTrigger`,s)(`matRippleDisabled`,o.disableRipple||o.disabled)(`matRippleCentered`,!0)}},dependencies:[n7,Zn],styles:[`.mdc-checkbox {
  display: inline-block;
  position: relative;
  flex: 0 0 18px;
  box-sizing: content-box;
  width: 18px;
  height: 18px;
  line-height: 0;
  white-space: nowrap;
  cursor: pointer;
  vertical-align: bottom;
  padding: calc((var(--%NS%mat-checkbox-state-layer-size, 40px) - 18px) / 2);
  margin: calc((var(--%NS%mat-checkbox-state-layer-size, 40px) - var(--%NS%mat-checkbox-state-layer-size, 40px)) / 2);
}
.mdc-checkbox:hover > .mdc-checkbox__ripple {
  opacity: var(--%NS%mat-checkbox-unselected-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
  background-color: var(--%NS%mat-checkbox-unselected-hover-state-layer-color, var(--%NS%mat-sys-on-surface));
}
.mdc-checkbox:hover > .mat-mdc-checkbox-ripple > .mat-ripple-element {
  background-color: var(--%NS%mat-checkbox-unselected-hover-state-layer-color, var(--%NS%mat-sys-on-surface));
}
.mdc-checkbox .mdc-checkbox__native-control:focus + .mdc-checkbox__ripple {
  opacity: var(--%NS%mat-checkbox-unselected-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
  background-color: var(--%NS%mat-checkbox-unselected-focus-state-layer-color, var(--%NS%mat-sys-on-surface));
}
.mdc-checkbox .mdc-checkbox__native-control:focus ~ .mat-mdc-checkbox-ripple .mat-ripple-element {
  background-color: var(--%NS%mat-checkbox-unselected-focus-state-layer-color, var(--%NS%mat-sys-on-surface));
}
.mdc-checkbox:active > .mdc-checkbox__native-control + .mdc-checkbox__ripple {
  opacity: var(--%NS%mat-checkbox-unselected-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
  background-color: var(--%NS%mat-checkbox-unselected-pressed-state-layer-color, var(--%NS%mat-sys-primary));
}
.mdc-checkbox:active > .mdc-checkbox__native-control ~ .mat-mdc-checkbox-ripple .mat-ripple-element {
  background-color: var(--%NS%mat-checkbox-unselected-pressed-state-layer-color, var(--%NS%mat-sys-primary));
}
.mdc-checkbox:hover > .mdc-checkbox__native-control:checked + .mdc-checkbox__ripple {
  opacity: var(--%NS%mat-checkbox-selected-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
  background-color: var(--%NS%mat-checkbox-selected-hover-state-layer-color, var(--%NS%mat-sys-primary));
}
.mdc-checkbox:hover > .mdc-checkbox__native-control:checked ~ .mat-mdc-checkbox-ripple .mat-ripple-element {
  background-color: var(--%NS%mat-checkbox-selected-hover-state-layer-color, var(--%NS%mat-sys-primary));
}
.mdc-checkbox .mdc-checkbox__native-control:focus:checked + .mdc-checkbox__ripple {
  opacity: var(--%NS%mat-checkbox-selected-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
  background-color: var(--%NS%mat-checkbox-selected-focus-state-layer-color, var(--%NS%mat-sys-primary));
}
.mdc-checkbox .mdc-checkbox__native-control:focus:checked ~ .mat-mdc-checkbox-ripple .mat-ripple-element {
  background-color: var(--%NS%mat-checkbox-selected-focus-state-layer-color, var(--%NS%mat-sys-primary));
}
.mdc-checkbox:active > .mdc-checkbox__native-control:checked + .mdc-checkbox__ripple {
  opacity: var(--%NS%mat-checkbox-selected-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
  background-color: var(--%NS%mat-checkbox-selected-pressed-state-layer-color, var(--%NS%mat-sys-on-surface));
}
.mdc-checkbox:active > .mdc-checkbox__native-control:checked ~ .mat-mdc-checkbox-ripple .mat-ripple-element {
  background-color: var(--%NS%mat-checkbox-selected-pressed-state-layer-color, var(--%NS%mat-sys-on-surface));
}
.mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox .mdc-checkbox__native-control ~ .mat-mdc-checkbox-ripple .mat-ripple-element,
.mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox .mdc-checkbox__native-control + .mdc-checkbox__ripple {
  background-color: var(--%NS%mat-checkbox-unselected-hover-state-layer-color, var(--%NS%mat-sys-on-surface));
}
.mdc-checkbox .mdc-checkbox__native-control {
  position: absolute;
  margin: 0;
  padding: 0;
  opacity: 0;
  cursor: inherit;
  z-index: 1;
  width: var(--%NS%mat-checkbox-state-layer-size, 40px);
  height: var(--%NS%mat-checkbox-state-layer-size, 40px);
  top: calc((var(--%NS%mat-checkbox-state-layer-size, 40px) - var(--%NS%mat-checkbox-state-layer-size, 40px)) / 2);
  right: calc((var(--%NS%mat-checkbox-state-layer-size, 40px) - var(--%NS%mat-checkbox-state-layer-size, 40px)) / 2);
  left: calc((var(--%NS%mat-checkbox-state-layer-size, 40px) - var(--%NS%mat-checkbox-state-layer-size, 40px)) / 2);
}

.mdc-checkbox--disabled {
  cursor: default;
  pointer-events: none;
}

.mdc-checkbox__background {
  display: inline-flex;
  position: absolute;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  width: 18px;
  height: 18px;
  border: 2px solid currentColor;
  border-radius: 2px;
  background-color: transparent;
  pointer-events: none;
  will-change: background-color, border-color;
  transition: background-color 90ms cubic-bezier(0.4, 0, 0.6, 1), border-color 90ms cubic-bezier(0.4, 0, 0.6, 1);
  -webkit-print-color-adjust: exact;
  color-adjust: exact;
  border-color: var(--%NS%mat-checkbox-unselected-icon-color, var(--%NS%mat-sys-on-surface-variant));
  top: calc((var(--%NS%mat-checkbox-state-layer-size, 40px) - 18px) / 2);
  left: calc((var(--%NS%mat-checkbox-state-layer-size, 40px) - 18px) / 2);
}

.mdc-checkbox__native-control:enabled:checked ~ .mdc-checkbox__background,
.mdc-checkbox__native-control:enabled:indeterminate ~ .mdc-checkbox__background {
  border-color: var(--%NS%mat-checkbox-selected-icon-color, var(--%NS%mat-sys-primary));
  background-color: var(--%NS%mat-checkbox-selected-icon-color, var(--%NS%mat-sys-primary));
}

.mdc-checkbox--disabled .mdc-checkbox__background {
  border-color: var(--%NS%mat-checkbox-disabled-unselected-icon-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
@media (forced-colors: active) {
  .mdc-checkbox--disabled .mdc-checkbox__background {
    border-color: GrayText;
  }
}

.mdc-checkbox__native-control:disabled:checked ~ .mdc-checkbox__background,
.mdc-checkbox__native-control:disabled:indeterminate ~ .mdc-checkbox__background {
  background-color: var(--%NS%mat-checkbox-disabled-selected-icon-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  border-color: transparent;
}
@media (forced-colors: active) {
  .mdc-checkbox__native-control:disabled:checked ~ .mdc-checkbox__background,
  .mdc-checkbox__native-control:disabled:indeterminate ~ .mdc-checkbox__background {
    border-color: GrayText;
  }
}

.mdc-checkbox:hover > .mdc-checkbox__native-control:not(:checked) ~ .mdc-checkbox__background,
.mdc-checkbox:hover > .mdc-checkbox__native-control:not(:indeterminate) ~ .mdc-checkbox__background {
  border-color: var(--%NS%mat-checkbox-unselected-hover-icon-color, var(--%NS%mat-sys-on-surface));
  background-color: transparent;
}

.mdc-checkbox:hover > .mdc-checkbox__native-control:checked ~ .mdc-checkbox__background,
.mdc-checkbox:hover > .mdc-checkbox__native-control:indeterminate ~ .mdc-checkbox__background {
  border-color: var(--%NS%mat-checkbox-selected-hover-icon-color, var(--%NS%mat-sys-primary));
  background-color: var(--%NS%mat-checkbox-selected-hover-icon-color, var(--%NS%mat-sys-primary));
}

.mdc-checkbox__native-control:focus:focus:not(:checked) ~ .mdc-checkbox__background,
.mdc-checkbox__native-control:focus:focus:not(:indeterminate) ~ .mdc-checkbox__background {
  border-color: var(--%NS%mat-checkbox-unselected-focus-icon-color, var(--%NS%mat-sys-on-surface));
}

.mdc-checkbox__native-control:focus:focus:checked ~ .mdc-checkbox__background,
.mdc-checkbox__native-control:focus:focus:indeterminate ~ .mdc-checkbox__background {
  border-color: var(--%NS%mat-checkbox-selected-focus-icon-color, var(--%NS%mat-sys-primary));
  background-color: var(--%NS%mat-checkbox-selected-focus-icon-color, var(--%NS%mat-sys-primary));
}

.mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox:hover > .mdc-checkbox__native-control ~ .mdc-checkbox__background,
.mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox .mdc-checkbox__native-control:focus ~ .mdc-checkbox__background,
.mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__background {
  border-color: var(--%NS%mat-checkbox-disabled-unselected-icon-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
@media (forced-colors: active) {
  .mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox:hover > .mdc-checkbox__native-control ~ .mdc-checkbox__background,
  .mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox .mdc-checkbox__native-control:focus ~ .mdc-checkbox__background,
  .mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__background {
    border-color: GrayText;
  }
}
.mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__native-control:checked ~ .mdc-checkbox__background,
.mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__native-control:indeterminate ~ .mdc-checkbox__background {
  background-color: var(--%NS%mat-checkbox-disabled-selected-icon-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  border-color: transparent;
}

.mdc-checkbox__checkmark {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  width: 100%;
  opacity: 0;
  transition: opacity 180ms cubic-bezier(0.4, 0, 0.6, 1);
  color: var(--%NS%mat-checkbox-selected-checkmark-color, var(--%NS%mat-sys-on-primary));
}
@media (forced-colors: active) {
  .mdc-checkbox__checkmark {
    color: CanvasText;
  }
}

.mdc-checkbox--disabled .mdc-checkbox__checkmark, .mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__checkmark {
  color: var(--%NS%mat-checkbox-disabled-selected-checkmark-color, var(--%NS%mat-sys-surface));
}
@media (forced-colors: active) {
  .mdc-checkbox--disabled .mdc-checkbox__checkmark, .mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__checkmark {
    color: GrayText;
  }
}

.mdc-checkbox__checkmark-path {
  transition: stroke-dashoffset 180ms cubic-bezier(0.4, 0, 0.6, 1);
  stroke: currentColor;
  stroke-width: 3.12px;
  stroke-dashoffset: 29.7833385;
  stroke-dasharray: 29.7833385;
}

.mdc-checkbox__mixedmark {
  width: 100%;
  height: 0;
  transform: scaleX(0) rotate(0deg);
  border-width: 1px;
  border-style: solid;
  opacity: 0;
  transition: opacity 90ms cubic-bezier(0.4, 0, 0.6, 1), transform 90ms cubic-bezier(0.4, 0, 0.6, 1);
  border-color: var(--%NS%mat-checkbox-selected-checkmark-color, var(--%NS%mat-sys-on-primary));
}
@media (forced-colors: active) {
  .mdc-checkbox__mixedmark {
    margin: 0 1px;
  }
}

.mdc-checkbox--disabled .mdc-checkbox__mixedmark, .mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__mixedmark {
  border-color: var(--%NS%mat-checkbox-disabled-selected-checkmark-color, var(--%NS%mat-sys-surface));
}
@media (forced-colors: active) {
  .mdc-checkbox--disabled .mdc-checkbox__mixedmark, .mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__mixedmark {
    border-color: GrayText;
  }
}

.mdc-checkbox--anim-unchecked-checked .mdc-checkbox__background,
.mdc-checkbox--anim-unchecked-indeterminate .mdc-checkbox__background,
.mdc-checkbox--anim-checked-unchecked .mdc-checkbox__background,
.mdc-checkbox--anim-indeterminate-unchecked .mdc-checkbox__background {
  animation-duration: 180ms;
  animation-timing-function: linear;
}

.mdc-checkbox--anim-unchecked-checked .mdc-checkbox__checkmark-path {
  animation: mdc-checkbox-unchecked-checked-checkmark-path 180ms linear;
  transition: none;
}

.mdc-checkbox--anim-unchecked-indeterminate .mdc-checkbox__mixedmark {
  animation: mdc-checkbox-unchecked-indeterminate-mixedmark 90ms linear;
  transition: none;
}

.mdc-checkbox--anim-checked-unchecked .mdc-checkbox__checkmark-path {
  animation: mdc-checkbox-checked-unchecked-checkmark-path 90ms linear;
  transition: none;
}

.mdc-checkbox--anim-checked-indeterminate .mdc-checkbox__checkmark {
  animation: mdc-checkbox-checked-indeterminate-checkmark 90ms linear;
  transition: none;
}
.mdc-checkbox--anim-checked-indeterminate .mdc-checkbox__mixedmark {
  animation: mdc-checkbox-checked-indeterminate-mixedmark 90ms linear;
  transition: none;
}

.mdc-checkbox--anim-indeterminate-checked .mdc-checkbox__checkmark {
  animation: mdc-checkbox-indeterminate-checked-checkmark 500ms linear;
  transition: none;
}
.mdc-checkbox--anim-indeterminate-checked .mdc-checkbox__mixedmark {
  animation: mdc-checkbox-indeterminate-checked-mixedmark 500ms linear;
  transition: none;
}

.mdc-checkbox--anim-indeterminate-unchecked .mdc-checkbox__mixedmark {
  animation: mdc-checkbox-indeterminate-unchecked-mixedmark 300ms linear;
  transition: none;
}

.mdc-checkbox__native-control:checked ~ .mdc-checkbox__background,
.mdc-checkbox__native-control:indeterminate ~ .mdc-checkbox__background {
  transition: border-color 90ms cubic-bezier(0, 0, 0.2, 1), background-color 90ms cubic-bezier(0, 0, 0.2, 1);
}
.mdc-checkbox__native-control:checked ~ .mdc-checkbox__background > .mdc-checkbox__checkmark > .mdc-checkbox__checkmark-path,
.mdc-checkbox__native-control:indeterminate ~ .mdc-checkbox__background > .mdc-checkbox__checkmark > .mdc-checkbox__checkmark-path {
  stroke-dashoffset: 0;
}

.mdc-checkbox__native-control:checked ~ .mdc-checkbox__background > .mdc-checkbox__checkmark {
  transition: opacity 180ms cubic-bezier(0, 0, 0.2, 1), transform 180ms cubic-bezier(0, 0, 0.2, 1);
  opacity: 1;
}
.mdc-checkbox__native-control:checked ~ .mdc-checkbox__background > .mdc-checkbox__mixedmark {
  transform: scaleX(1) rotate(-45deg);
}

.mdc-checkbox__native-control:indeterminate ~ .mdc-checkbox__background > .mdc-checkbox__checkmark {
  transform: rotate(45deg);
  opacity: 0;
  transition: opacity 90ms cubic-bezier(0.4, 0, 0.6, 1), transform 90ms cubic-bezier(0.4, 0, 0.6, 1);
}
.mdc-checkbox__native-control:indeterminate ~ .mdc-checkbox__background > .mdc-checkbox__mixedmark {
  transform: scaleX(1) rotate(0deg);
  opacity: 1;
}

@keyframes mdc-checkbox-unchecked-checked-checkmark-path {
  0%, 50% {
    stroke-dashoffset: 29.7833385;
  }
  50% {
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  100% {
    stroke-dashoffset: 0;
  }
}
@keyframes mdc-checkbox-unchecked-indeterminate-mixedmark {
  0%, 68.2% {
    transform: scaleX(0);
  }
  68.2% {
    animation-timing-function: cubic-bezier(0, 0, 0, 1);
  }
  100% {
    transform: scaleX(1);
  }
}
@keyframes mdc-checkbox-checked-unchecked-checkmark-path {
  from {
    animation-timing-function: cubic-bezier(0.4, 0, 1, 1);
    opacity: 1;
    stroke-dashoffset: 0;
  }
  to {
    opacity: 0;
    stroke-dashoffset: -29.7833385;
  }
}
@keyframes mdc-checkbox-checked-indeterminate-checkmark {
  from {
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    transform: rotate(0deg);
    opacity: 1;
  }
  to {
    transform: rotate(45deg);
    opacity: 0;
  }
}
@keyframes mdc-checkbox-indeterminate-checked-checkmark {
  from {
    animation-timing-function: cubic-bezier(0.14, 0, 0, 1);
    transform: rotate(45deg);
    opacity: 0;
  }
  to {
    transform: rotate(360deg);
    opacity: 1;
  }
}
@keyframes mdc-checkbox-checked-indeterminate-mixedmark {
  from {
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    transform: rotate(-45deg);
    opacity: 0;
  }
  to {
    transform: rotate(0deg);
    opacity: 1;
  }
}
@keyframes mdc-checkbox-indeterminate-checked-mixedmark {
  from {
    animation-timing-function: cubic-bezier(0.14, 0, 0, 1);
    transform: rotate(0deg);
    opacity: 1;
  }
  to {
    transform: rotate(315deg);
    opacity: 0;
  }
}
@keyframes mdc-checkbox-indeterminate-unchecked-mixedmark {
  0% {
    animation-timing-function: linear;
    transform: scaleX(1);
    opacity: 1;
  }
  32.8%, 100% {
    transform: scaleX(0);
    opacity: 0;
  }
}
.mat-mdc-checkbox {
  display: inline-block;
  position: relative;
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-checkbox._mat-animation-noopable > .mat-internal-form-field > .mdc-checkbox > .mat-mdc-checkbox-touch-target,
.mat-mdc-checkbox._mat-animation-noopable > .mat-internal-form-field > .mdc-checkbox > .mdc-checkbox__native-control,
.mat-mdc-checkbox._mat-animation-noopable > .mat-internal-form-field > .mdc-checkbox > .mdc-checkbox__ripple,
.mat-mdc-checkbox._mat-animation-noopable > .mat-internal-form-field > .mdc-checkbox > .mat-mdc-checkbox-ripple::before,
.mat-mdc-checkbox._mat-animation-noopable > .mat-internal-form-field > .mdc-checkbox > .mdc-checkbox__background,
.mat-mdc-checkbox._mat-animation-noopable > .mat-internal-form-field > .mdc-checkbox > .mdc-checkbox__background > .mdc-checkbox__checkmark,
.mat-mdc-checkbox._mat-animation-noopable > .mat-internal-form-field > .mdc-checkbox > .mdc-checkbox__background > .mdc-checkbox__checkmark > .mdc-checkbox__checkmark-path,
.mat-mdc-checkbox._mat-animation-noopable > .mat-internal-form-field > .mdc-checkbox > .mdc-checkbox__background > .mdc-checkbox__mixedmark {
  transition: none !important;
  animation: none !important;
}
.mat-mdc-checkbox label {
  cursor: pointer;
}
.mat-mdc-checkbox .mat-internal-form-field {
  color: var(--%NS%mat-checkbox-label-text-color, var(--%NS%mat-sys-on-surface));
  font-family: var(--%NS%mat-checkbox-label-text-font, var(--%NS%mat-sys-body-medium-font));
  line-height: var(--%NS%mat-checkbox-label-text-line-height, var(--%NS%mat-sys-body-medium-line-height));
  font-size: var(--%NS%mat-checkbox-label-text-size, var(--%NS%mat-sys-body-medium-size));
  letter-spacing: var(--%NS%mat-checkbox-label-text-tracking, var(--%NS%mat-sys-body-medium-tracking));
  font-weight: var(--%NS%mat-checkbox-label-text-weight, var(--%NS%mat-sys-body-medium-weight));
}
.mat-mdc-checkbox.mat-mdc-checkbox-disabled.mat-mdc-checkbox-disabled-interactive {
  pointer-events: auto;
}
.mat-mdc-checkbox.mat-mdc-checkbox-disabled.mat-mdc-checkbox-disabled-interactive input {
  cursor: default;
}
.mat-mdc-checkbox.mat-mdc-checkbox-disabled label {
  cursor: default;
}
.mat-mdc-checkbox.mat-mdc-checkbox-disabled .mat-internal-form-field-label {
  color: var(--%NS%mat-checkbox-disabled-label-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
@media (forced-colors: active) {
  .mat-mdc-checkbox.mat-mdc-checkbox-disabled .mat-internal-form-field-label {
    color: GrayText;
  }
}
.mat-mdc-checkbox .mat-internal-form-field-label:empty {
  display: none;
}
.mat-mdc-checkbox .mdc-checkbox__ripple {
  opacity: 0;
}

.mat-mdc-checkbox .mat-mdc-checkbox-ripple,
.mdc-checkbox__ripple {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
}
.mat-mdc-checkbox .mat-mdc-checkbox-ripple:not(:empty),
.mdc-checkbox__ripple:not(:empty) {
  transform: translateZ(0);
}

.mat-mdc-checkbox-ripple .mat-ripple-element {
  opacity: 0.1;
}

.mat-mdc-checkbox-touch-target {
  position: absolute;
  top: 50%;
  left: 50%;
  height: var(--%NS%mat-checkbox-touch-target-size, 48px);
  width: var(--%NS%mat-checkbox-touch-target-size, 48px);
  transform: translate(-50%, -50%);
  display: var(--%NS%mat-checkbox-touch-target-display, block);
}

.mat-mdc-checkbox .mat-mdc-checkbox-ripple::before {
  border-radius: 50%;
}

.mdc-checkbox__native-control:focus-visible ~ .mat-focus-indicator::before {
  content: "";
}
`],encapsulation:2})})()}return n})();var Xn=(()=>{class n{static ɵfac=function(e){return new(e||n)};static ɵmod=we$1({type:n});static ɵinj=ge$1({imports:[ye,Jr]})}return n})();function Ia(n,c){if(n&1&&hl(0,`option`,9),n&2){let t=c.$implicit;C_(`value`,t)}}function Ma(n,c){if(n&1&&hl(0,`option`,9),n&2){let t=c.$implicit;C_(`value`,t)}}var Jt=class n{data=p($t);ref=p(A);model=j(g({},this.data.row),{sale:this.data.row.sale??this.data.row.discount});images=(this.data.row.images??[]).join(`
`);save(){let c=this.model,t=j(g({},c),{name:c.name.trim(),category:c.category.trim(),collection:c.collection?.trim()||null,images:this.images.split(`
`).map(e=>e.trim()).filter(Boolean).slice(0,10),sourceUrl:c.sourceUrl?.trim()||void 0,sale:c.sale?Math.min(Math.max(c.sale,0),90):void 0,discount:void 0,sold:c.sold||void 0,featured:c.featured||void 0,new:c.new||void 0,referenceImage:c.referenceImage||void 0,soldAt:c.sold?c.soldAt??(/* @__PURE__ */ new Date()).toISOString().slice(0,10):void 0});this.ref.close(t)}static ɵfac=function(t){return new(t||n)};static ɵcmp=Se$2({type:n,selectors:[[`app-edit-dialog`]],decls:54,vars:13,consts:[[`form`,`ngForm`],[`mat-dialog-title`,``],[3,`ngSubmit`],[1,`wide`],[`matInput`,``,`name`,`name`,`required`,``,3,`ngModelChange`,`ngModel`],[`matInput`,``,`type`,`number`,`name`,`price`,`required`,``,`min`,`0`,3,`ngModelChange`,`ngModel`],[`matInput`,``,`type`,`number`,`name`,`sale`,`min`,`0`,`max`,`90`,3,`ngModelChange`,`ngModel`],[`matInput`,``,`name`,`category`,`required`,``,`list`,`categorias`,3,`ngModelChange`,`ngModel`],[`id`,`categorias`],[3,`value`],[`matInput`,``,`name`,`collection`,`list`,`colecciones`,3,`ngModelChange`,`ngModel`],[`id`,`colecciones`],[`matInput`,``,`name`,`images`,`rows`,`4`,3,`ngModelChange`,`ngModel`],[`matInput`,``,`type`,`url`,`name`,`sourceUrl`,3,`ngModelChange`,`ngModel`],[`name`,`featured`,3,`ngModelChange`,`ngModel`],[`name`,`isnew`,3,`ngModelChange`,`ngModel`],[`name`,`sold`,3,`ngModelChange`,`ngModel`],[`name`,`reference`,3,`ngModelChange`,`ngModel`],[`align`,`end`],[`mat-button`,``,`type`,`button`,`mat-dialog-close`,``],[`mat-flat-button`,``,`type`,`submit`,3,`disabled`]],template:function(t,e){if(t&1){let a=i0();Qc(0,`h2`,1),R0(1),Bp(),Qc(2,`form`,2,0),ml(`ngSubmit`,function(){return e.save()}),Qc(4,`mat-dialog-content`)(5,`mat-form-field`,3)(6,`mat-label`),R0(7,`Nombre`),Bp(),Qc(8,`input`,4),Ox(),H_(`ngModelChange`,function(o){return Gg(a),L0(e.model.name,o)||(e.model.name=o),qg(o)}),Bp()(),Qc(9,`mat-form-field`)(10,`mat-label`),R0(11,`Precio (COP)`),Bp(),Qc(12,`input`,5),Ox(),H_(`ngModelChange`,function(o){return Gg(a),L0(e.model.price,o)||(e.model.price=o),qg(o)}),Bp()(),Qc(13,`mat-form-field`)(14,`mat-label`),R0(15,`Descuento real (%)`),Bp(),Qc(16,`input`,6),Ox(),H_(`ngModelChange`,function(o){return Gg(a),L0(e.model.sale,o)||(e.model.sale=o),qg(o)}),Bp(),Qc(17,`mat-hint`),R0(18,`El cliente paga el precio menos este porcentaje`),Bp()(),Qc(19,`mat-form-field`)(20,`mat-label`),R0(21,`Categoría`),Bp(),Qc(22,`input`,7),Ox(),H_(`ngModelChange`,function(o){return Gg(a),L0(e.model.category,o)||(e.model.category=o),qg(o)}),Bp(),Qc(23,`datalist`,8),JM(24,Ia,1,1,`option`,9,QM),Bp()(),Qc(26,`mat-form-field`)(27,`mat-label`),R0(28,`Colección`),Bp(),Qc(29,`input`,10),Ox(),H_(`ngModelChange`,function(o){return Gg(a),L0(e.model.collection,o)||(e.model.collection=o),qg(o)}),Bp(),Qc(30,`datalist`,11),JM(31,Ma,1,1,`option`,9,QM),Bp()(),Qc(33,`mat-form-field`,3)(34,`mat-label`),R0(35,`Fotos (una URL por línea, máximo 10)`),Bp(),Qc(36,`textarea`,12),Ox(),H_(`ngModelChange`,function(o){return Gg(a),L0(e.images,o)||(e.images=o),qg(o)}),Bp()(),Qc(37,`mat-form-field`,3)(38,`mat-label`),R0(39,`Enlace del sitio oficial`),Bp(),Qc(40,`input`,13),Ox(),H_(`ngModelChange`,function(o){return Gg(a),L0(e.model.sourceUrl,o)||(e.model.sourceUrl=o),qg(o)}),Bp()(),Qc(41,`mat-checkbox`,14),Ox(),H_(`ngModelChange`,function(o){return Gg(a),L0(e.model.featured,o)||(e.model.featured=o),qg(o)}),R0(42,`Destacado`),Bp(),Qc(43,`mat-checkbox`,15),Ox(),H_(`ngModelChange`,function(o){return Gg(a),L0(e.model.new,o)||(e.model.new=o),qg(o)}),R0(44,`Nuevo`),Bp(),Qc(45,`mat-checkbox`,16),Ox(),H_(`ngModelChange`,function(o){return Gg(a),L0(e.model.sold,o)||(e.model.sold=o),qg(o)}),R0(46,`Vendido`),Bp(),Qc(47,`mat-checkbox`,17),Ox(),H_(`ngModelChange`,function(o){return Gg(a),L0(e.model.referenceImage,o)||(e.model.referenceImage=o),qg(o)}),R0(48,`Foto de referencia`),Bp()(),Qc(49,`mat-dialog-actions`,18)(50,`button`,19),R0(51,`Cancelar`),Bp(),Qc(52,`button`,20),R0(53,`Guardar`),Bp()()()}if(t&2){let a=u0(3);Br(),j_(e.data.isNew?`Nuevo producto`:`Editar producto`),Br(7),U_(`ngModel`,e.model.name),Px(),Br(4),U_(`ngModel`,e.model.price),Px(),Br(4),U_(`ngModel`,e.model.sale),Px(),Br(6),U_(`ngModel`,e.model.category),Px(),Br(2),e0(e.data.categories),Br(5),U_(`ngModel`,e.model.collection),Px(),Br(2),e0(e.data.collections),Br(5),U_(`ngModel`,e.images),Px(),Br(4),U_(`ngModel`,e.model.sourceUrl),Px(),Br(),U_(`ngModel`,e.model.featured),Px(),Br(2),U_(`ngModel`,e.model.new),Px(),Br(2),U_(`ngModel`,e.model.sold),Px(),Br(2),U_(`ngModel`,e.model.referenceImage),Px(),Br(5),C_(`disabled`,a.invalid)}},dependencies:[zr,Tr,Pr,Lr,mn,Ji,kr,Rr,kn,Gi,Bi,Xi,xt$1,O7,uk,Xn,ye,He,Be,je,Ve,ze,Dt$1,Zn$1,Mt,Nt,qa$1,Ua$1],styles:[`mat-dialog-content[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px 12px;padding-top:8px!important}.wide[_ngcontent-%COMP%]{grid-column:1/-1}@media(max-width:560px){mat-dialog-content[_ngcontent-%COMP%]{grid-template-columns:minmax(0,1fr)}}`]})};var Et={owner:`alobuuls`,name:`universo-coleccionista`,pagesBranch:`gh-pages`};var Yn=`https://api.github.com`;var Dt=class extends Error{constructor(t,e){super(e);this.status=t}status};var Ce=n=>({Authorization:`Bearer ${n}`,Accept:`application/vnd.github+json`,"X-GitHub-Api-Version":`2022-11-28`});function Na(n){let c=new TextEncoder().encode(n),t=``;for(let e=0;e<c.length;e+=32768)t+=String.fromCharCode(...c.subarray(e,e+32768));return btoa(t)}function we(n){return n===401?`El token no es válido o venció. Crea uno nuevo y vuelve a conectarlo.`:n===403||n===404?`El token no tiene permiso para escribir en este repositorio (necesita "Contents: Read and write").`:n===409||n===422?`GitHub rechazó el cambio porque el archivo cambió a la vez. Vuelve a intentarlo.`:`GitHub respondi\xF3 con error ${n}.`}async function Kn(n,c,t,e,a,i=fetch){let o=`${Yn}/repos/${Et.owner}/${Et.name}/contents/${t}`;for(let s=0;;s++){let u=await i(`${o}?ref=${encodeURIComponent(c)}`,{headers:Ce(n),cache:`no-store`});if(!u.ok&&u.status!==404)throw new Dt(u.status,we(u.status));let T=u.ok?(await u.json()).sha:void 0,h=await i(o,{method:`PUT`,headers:j(g({},Ce(n)),{"Content-Type":`application/json`}),body:JSON.stringify(g({message:a,content:Na(e),branch:c},T?{sha:T}:{}))});if(h.ok)return;if(!(s===0&&(h.status===409||h.status===422)))throw new Dt(h.status,we(h.status))}}async function Jn(n,c,t=fetch){let e=`Actualiza db.json desde el panel admin`;await Kn(n,Et.pagesBranch,`data/db.json`,c,e,t);try{let a=await t(`${Yn}/repos/${Et.owner}/${Et.name}`,{headers:Ce(n),cache:`no-store`});if(!a.ok)throw new Dt(a.status,we(a.status));let{default_branch:i}=await a.json();return await Kn(n,i,`public/data/db.json`,c,e,t),{pages:!0,sourceError:null}}catch(a){return{pages:!0,sourceError:a instanceof Error?a.message:`No se pudo guardar en la rama principal.`}}}var ta=`123456`;var Ea=n=>({title:`Por categoría`,list:n});var Da=n=>({title:`Por colección`,list:n});var Pa=(n,c)=>[n,c];var Aa=(n,c)=>c.title;var Ra=(n,c)=>c.name;function Ba(n,c){n&1&&(Qc(0,`p`,8),R0(1,`La contraseña no es correcta.`),Bp())}function La(n,c){if(n&1){let t=i0();Qc(0,`form`,6),ml(`submit`,function(a){Gg(t);let i=u0(7),o=s0();return qg(o.login(a,i.value))}),Qc(1,`h1`),R0(2,`Panel de la tienda`),Bp(),Qc(3,`mat-form-field`)(4,`mat-label`),R0(5,`Contraseña`),Bp(),hl(6,`input`,7,0),Bp(),$o(8,Ba,2,0,`p`,8),Qc(9,`button`,9),R0(10,`Entrar`),Bp()()}if(n&2){let t=s0();Br(8),zo(t.wrong()?8:-1)}}function Oa(n,c){n&1&&(Qc(0,`p`,5),R0(1,`No se pudo leer public/data/db.json.`),Bp())}function za(n,c){if(n&1){let t=i0();Qc(0,`button`,11),ml(`click`,function(){Gg(t);let a=s0(3);return qg(a.forgetToken())}),R0(1,`Quitar token`),Bp()}}function Fa(n,c){if(n&1){let t=i0();Qc(0,`section`,12)(1,`h2`),R0(2,`Publicar con un clic`),Bp(),Qc(3,`p`),R0(4,` Crea en GitHub un token que solo vea este repositorio: `),Qc(5,`strong`),R0(6,`Settings → Developer settings → Fine-grained tokens`),Bp(),R0(7,`, repositorio `),Qc(8,`code`),R0(9,`universo-coleccionista`),Bp(),R0(10,`, permiso `),Qc(11,`strong`),R0(12,`Contents: Read and write`),Bp(),R0(13,`. Pégalo aquí; se guarda solo en este navegador. `),Bp(),Qc(14,`mat-form-field`,32)(15,`mat-label`),R0(16,`Token de GitHub`),Bp(),hl(17,`input`,33,2),Bp(),Qc(19,`button`,23),ml(`click`,function(){Gg(t);let a=u0(18),i=s0(2);return qg(i.saveToken(a.value))}),R0(20,`Guardar`),Bp(),$o(21,za,2,0,`button`,28),Bp()}if(n&2){let t=s0(2);Br(17),C_(`placeholder`,t.token()?`Ya hay uno guardado`:`github_pat_…`),Br(4),zo(t.token()?21:-1)}}function Va(n,c){n&1&&R0(0,` Pulsa "Publicar en la tienda" para que todos los vean. `)}function Ga(n,c){n&1&&R0(0,` Conecta GitHub para publicar con un clic, o descarga el db.json y reemplaza el de public/data. `)}function Ha(n,c){n&1&&(hl(0,`br`),R0(1,`Ojo: el db.json publicado cambió desde que empezaste este borrador. `))}function ja(n,c){if(n&1){let t=i0();Qc(0,`button`,35),ml(`click`,function(){Gg(t);let a=s0(3);return qg(a.publish())}),Qc(1,`mat-icon`),R0(2),Bp(),R0(3),Bp(),Qc(4,`button`,24),ml(`click`,function(){Gg(t);let a=s0(3);return qg(a.download())}),Qc(5,`mat-icon`),R0(6,`download`),Bp(),R0(7,` Descargar db.json`),Bp()}if(n&2){let t=s0(3);C_(`disabled`,t.publishing()),Br(2),j_(t.publishing()?`hourglass_top`:`rocket_launch`),Br(),Wp(` `,t.publishing()?`Publicando…`:`Publicar en la tienda`,` `)}}function Wa(n,c){if(n&1){let t=i0();Qc(0,`button`,23),ml(`click`,function(){Gg(t);let a=s0(3);return qg(a.showToken.set(!0))}),Qc(1,`mat-icon`),R0(2,`cloud_upload`),Bp(),R0(3,` Conectar GitHub`),Bp(),Qc(4,`button`,24),ml(`click`,function(){Gg(t);let a=s0(3);return qg(a.download())}),Qc(5,`mat-icon`),R0(6,`download`),Bp(),R0(7,` Descargar db.json`),Bp()}}function $a(n,c){if(n&1){let t=i0();Qc(0,`div`,13)(1,`p`)(2,`strong`),R0(3,`Tienes cambios sin publicar.`),Bp(),$o(4,Va,1,0)(5,Ga,1,0),$o(6,Ha,2,0),Bp(),$o(7,ja,8,3)(8,Wa,8,0),Qc(9,`button`,34),ml(`click`,function(){Gg(t);let a=s0(2);return qg(a.discard())}),R0(10,`Descartar cambios`),Bp()()}if(n&2){let t=s0(2);Br(4),zo(t.token()?4:5),Br(2),zo(t.stale()?6:-1),Br(),zo(t.token()?7:8),Br(2),C_(`disabled`,t.publishing())}}function Qa(n,c){if(n&1){let t=i0();Qc(0,`li`),hl(1,`img`,36),Qc(2,`div`,37)(3,`strong`),R0(4),Bp(),Qc(5,`span`),R0(6),G0(7,`currency`),Bp()(),Qc(8,`div`,38)(9,`button`,24),ml(`click`,function(){let a=Gg(t).$implicit,i=s0(2);return qg(i.toggleSold(a))}),R0(10),Bp(),Qc(11,`button`,39),ml(`click`,function(){let a=Gg(t).$implicit,i=s0(2);return qg(i.toggleFeatured(a))}),Qc(12,`mat-icon`),R0(13),Bp()(),Qc(14,`button`,39),ml(`click`,function(){let a=Gg(t).$implicit,i=s0(2);return qg(i.edit(a))}),Qc(15,`mat-icon`),R0(16,`edit`),Bp()(),Qc(17,`button`,39),ml(`click`,function(){let a=Gg(t).$implicit,i=s0(2);return qg(i.remove(a))}),Qc(18,`mat-icon`),R0(19,`delete`),Bp()()()()}if(n&2){let t=c.$implicit,e=s0(2);yt(`sold`,t.sold),Br(),C_(`src`,e.photo(t)),Br(3),j_(t.name),Br(2),V_(``,t.id,` · `,Y0(7,15,e.price(t),`COP`,`symbol-narrow`,`1.0-0`),` · `,t.category),Br(4),j_(t.sold?`Volver a vender`:`Marcar vendido`),Br(),yt(`star`,t.featured),xn(`aria-pressed`,!!t.featured)(`aria-label`,`Destacar `+t.name),Br(2),j_(t.featured?`star`:`star_outline`),Br(),xn(`aria-label`,`Editar `+t.name),Br(3),xn(`aria-label`,`Eliminar `+t.name)}}function qa(n,c){if(n&1){let t=i0();Qc(0,`button`,11),ml(`click`,function(){Gg(t);let a=s0(2);return qg(a.limit.set(a.limit()+30))}),R0(1,`Ver más`),Bp()}}function Ua(n,c){n&1&&R0(0,` No se pudo leer el contador. Activa en GoatCounter la opción “Allow adding visitor counts on your website”. `)}function Za(n,c){if(n&1&&(Qc(0,`p`),$o(1,Ua,1,0),Qc(2,`a`,40),R0(3,` Ver visitas por día y por producto `),Bp()()),n&2){let t=s0(2);Br(),zo(t.visitsError()?1:-1),Br(),C_(`href`,`https://`+t.analytics.code()+`.goatcounter.com`,Xy)}}function Xa(n,c){n&1&&(Qc(0,`p`),R0(1,`Para contar visitas, crea una cuenta en goatcounter.com y escribe tu código en public/data/estadisticas.json.`),Bp())}function Ka(n,c){if(n&1&&(Qc(0,`tr`)(1,`th`,42),R0(2),Bp(),Qc(3,`td`),R0(4),Bp(),Qc(5,`td`),R0(6),Bp()()),n&2){let t=c.$implicit;Br(2),j_(t.name),Br(2),j_(t.available),Br(2),j_(t.sold)}}function Ya(n,c){if(n&1&&(Qc(0,`table`)(1,`caption`),R0(2),Bp(),Qc(3,`thead`)(4,`tr`)(5,`th`,41),R0(6,`Nombre`),Bp(),Qc(7,`th`,41),R0(8,`Disponibles`),Bp(),Qc(9,`th`,41),R0(10,`Vendidos`),Bp()()(),Qc(11,`tbody`),JM(12,Ka,7,3,`tr`,null,Ra),Bp()()),n&2){let t=c.$implicit;Br(2),j_(t.title),Br(10),e0(t.list)}}function Ja(n,c){if(n&1){let t=i0();Qc(0,`div`,10)(1,`h1`),R0(2,`Panel de la tienda`),Bp(),Qc(3,`span`)(4,`button`,11),ml(`click`,function(){Gg(t);let a=s0();return qg(a.showToken.set(!a.showToken()))}),Qc(5,`mat-icon`),R0(6,`cloud_upload`),Bp(),R0(7),Bp(),Qc(8,`button`,11),ml(`click`,function(){Gg(t);let a=s0();return qg(a.logout())}),Qc(9,`mat-icon`),R0(10,`logout`),Bp(),R0(11,` Salir`),Bp()()(),$o(12,Fa,22,2,`section`,12),$o(13,$a,11,4,`div`,13),Qc(14,`mat-tab-group`)(15,`mat-tab`,14)(16,`div`,15)(17,`mat-form-field`,16)(18,`mat-label`),R0(19,`Buscar por nombre o id`),Bp(),Qc(20,`input`,17,1),ml(`input`,function(){Gg(t);let a=u0(21),i=s0();return i.query.set(a.value),qg(i.limit.set(30))}),Bp()(),Qc(22,`mat-button-toggle-group`,18),ml(`change`,function(a){Gg(t);let i=s0();return i.filter.set(a.value),qg(i.limit.set(30))}),Qc(23,`mat-button-toggle`,19),R0(24,`Todos`),Bp(),Qc(25,`mat-button-toggle`,20),R0(26,`Disponibles`),Bp(),Qc(27,`mat-button-toggle`,21),R0(28,`Vendidos`),Bp(),Qc(29,`mat-button-toggle`,22),R0(30,`Sin foto`),Bp()(),Qc(31,`button`,23),ml(`click`,function(){Gg(t);let a=s0();return qg(a.edit())}),Qc(32,`mat-icon`),R0(33,`add`),Bp(),R0(34,` Nuevo producto`),Bp(),Qc(35,`button`,24),ml(`click`,function(){Gg(t);let a=s0();return qg(a.download())}),Qc(36,`mat-icon`),R0(37,`download`),Bp(),R0(38,` db.json`),Bp()(),Qc(39,`p`,25),R0(40),Bp(),Qc(41,`ul`,26),JM(42,Qa,20,20,`li`,27,XM),Bp(),$o(44,qa,2,0,`button`,28),Bp(),Qc(45,`mat-tab`,29)(46,`dl`,30)(47,`div`)(48,`dt`),R0(49,`Productos`),Bp(),Qc(50,`dd`),R0(51),Bp()(),Qc(52,`div`)(53,`dt`),R0(54,`Disponibles`),Bp(),Qc(55,`dd`),R0(56),Bp()(),Qc(57,`div`)(58,`dt`),R0(59,`Vendidos`),Bp(),Qc(60,`dd`),R0(61),Bp()(),Qc(62,`div`)(63,`dt`),R0(64,`Vendidos este mes`),Bp(),Qc(65,`dd`),R0(66),Bp()(),Qc(67,`div`)(68,`dt`),R0(69,`Valor disponible`),Bp(),Qc(70,`dd`),R0(71),G0(72,`currency`),Bp()(),Qc(73,`div`)(74,`dt`),R0(75,`Total vendido`),Bp(),Qc(76,`dd`),R0(77),G0(78,`currency`),Bp()(),Qc(79,`div`)(80,`dt`),R0(81,`Sin foto`),Bp(),Qc(82,`dd`),R0(83),Bp()(),Qc(84,`div`)(85,`dt`),R0(86,`Visitas a la tienda`),Bp(),Qc(87,`dd`),R0(88),Bp()()(),$o(89,Za,4,2,`p`)(90,Xa,2,0,`p`),Qc(91,`div`,31),JM(92,Ya,14,1,`table`,null,Aa),Bp()()()}if(n&2){let t=s0();Br(7),Wp(` `,t.token()?`GitHub conectado`:`Conectar GitHub`),Br(5),zo(t.showToken()?12:-1),Br(),zo(t.pending()?13:-1),Br(7),C_(`value`,t.query()),Br(2),C_(`value`,t.filter()),Br(18),Wp(``,t.filtered().length,` productos`),Br(2),e0(t.filtered().slice(0,t.limit())),Br(2),zo(t.filtered().length>t.limit()?44:-1);let e=t.stats();Br(7),j_(e.total),Br(5),j_(e.available),Br(5),j_(e.sold),Br(5),j_(e.soldThisMonth),Br(5),j_(Y0(72,16,e.availableValue,`COP`,`symbol-narrow`,`1.0-0`)),Br(6),j_(Y0(78,21,e.soldValue,`COP`,`symbol-narrow`,`1.0-0`)),Br(6),j_(e.withoutPhoto),Br(5),j_(t.visits()??`—`),Br(),zo(t.analytics.code()?89:90),Br(3),e0(H0(30,Pa,U0(26,Ea,e.categories),U0(28,Da,e.collections)))}}var xt=`admin-borrador`;var Se=`admin-sesion`;var Te=`admin-github`;var ea=`admin-publicado`;var G={get(n,c){try{return window[n].getItem(c)}catch{return null}},set(n,c,t){try{return t===null?window[n].removeItem(c):window[n].setItem(c,t),!0}catch{return!1}}};var Ie=class n{http=p(zr$1);dialog=p(tt);snack=p(Vt);analytics=p($D);logged=$(G.get(`sessionStorage`,Se)===`si`);wrong=$(!1);rows=$([]);ready=$(!1);failed=$(!1);stale=$(!1);published=$(``);pending=ct$1(()=>this.ready()&&ct(this.rows())!==this.published());query=$(``);filter=$(`todos`);limit=$(30);filtered=ct$1(()=>{let c=eo(this.query()),t=this.filter();return this.rows().filter(e=>(t===`todos`||(t===`vendidos`?e.sold:t===`disponibles`?!e.sold:!fe(e).length))&&eo(`${e.id} ${e.name} ${e.collection??``} ${e.category}`).includes(c))});stats=ct$1(()=>Un(this.rows()));visits=$(null);visitsError=$(!1);token=$(G.get(`localStorage`,Te)??``);showToken=$(!1);publishing=$(!1);saveToken(c){let t=c.trim();t&&(G.set(`localStorage`,Te,t),this.token.set(t),this.showToken.set(!1),this.snack.open(`GitHub conectado en este navegador`,void 0,{duration:3e3}))}forgetToken(){G.set(`localStorage`,Te,null),this.token.set(``)}async publish(){if(this.publishing())return;this.publishing.set(!0);let c=ct(this.rows());try{let{sourceError:t}=await Jn(this.token(),c);G.set(`localStorage`,ea,JSON.stringify({at:Date.now(),file:c})),G.set(`localStorage`,xt,null),this.published.set(c),this.stale.set(!1),this.snack.open(t?`Publicado en la tienda. No se guard\xF3 en el c\xF3digo fuente: ${t}`:`Publicado. En 1 o 2 minutos todos verán los cambios.`,`Entendido`)}catch(t){this.snack.open(t instanceof Error?t.message:`No se pudo publicar. Revisa tu conexión.`,`Entendido`)}finally{this.publishing.set(!1)}}price=ke;photo=c=>c.images?.[0]||`img/sin-foto.svg`;constructor(){this.logged()&&this.load()}login(c,t){if(c.preventDefault(),t!==ta)return this.wrong.set(!0);G.set(`sessionStorage`,Se,`si`),this.logged.set(!0),this.load()}logout(){G.set(`sessionStorage`,Se,null),this.logged.set(!1)}load(){this.failed.set(!1),this.http.get(`data/db.json`,{headers:{"Cache-Control":`no-cache`}}).subscribe({next:c=>{let t=c;try{let i=JSON.parse(G.get(`localStorage`,ea)??`null`);i&&Date.now()-i.at<9e5&&i.file!==ct(c)&&(t=JSON.parse(i.file))}catch{}let e=ct(t);this.published.set(e);let a=t;try{let i=JSON.parse(G.get(`localStorage`,xt)??`null`);i&&ct(i.rows)!==e?(a=i.rows,this.stale.set(i.base!==e)):G.set(`localStorage`,xt,null)}catch{G.set(`localStorage`,xt,null)}this.rows.set(a),this.ready.set(!0)},error:()=>this.failed.set(!0)}),this.loadVisits()}loadVisits(){this.http.get(`data/estadisticas.json`).subscribe({next:({goatcounter:c})=>{c&&this.http.get(`https://${c}.goatcounter.com/counter/TOTAL.json`).subscribe({next:t=>this.visits.set(t.count),error:()=>this.visitsError.set(!0)})},error:()=>{}})}commit(c){this.rows.set(c);let t=this.published(),e=ct(c)===t?null:JSON.stringify({base:t,rows:c});G.set(`localStorage`,xt,e)||this.snack.open(`No se pudo guardar el borrador: descarga el db.json antes de cerrar.`,`Entendido`)}undoable(c,t){let e=this.rows();this.commit(t),this.snack.open(c,`Deshacer`,{duration:5e3}).onAction().subscribe(()=>this.commit(e))}toggleSold(c){let t=!c.sold,e=j(g({},c),{sold:t||void 0,soldAt:t?(/* @__PURE__ */ new Date()).toISOString().slice(0,10):void 0});this.undoable(t?`Marcado como vendido`:`Disponible de nuevo`,this.rows().map(a=>a===c?e:a))}toggleFeatured(c){let t=j(g({},c),{featured:c.featured?void 0:!0});this.undoable(t.featured?`Marcado como destacado`:`Ya no es destacado`,this.rows().map(e=>e===c?t:e))}remove(c){this.undoable(`Producto eliminado`,this.rows().filter(t=>t!==c))}edit(c){let t=this.rows(),e=i=>[...new Set(i.filter(Boolean))].sort(),a={isNew:!c,row:c??{id:qn(t),name:``,price:0,category:``,collection:null,store:``,weight:null,images:[],date:(/* @__PURE__ */ new Date()).toISOString().slice(0,10),person:`Admin`},categories:e(t.map(i=>i.category)),collections:e(t.map(i=>i.collection))};this.dialog.open(Jt,{data:a,width:`640px`,maxWidth:`95vw`}).afterClosed().subscribe(i=>{i&&this.commit(c?this.rows().map(o=>o===c?i:o):[i,...this.rows()])})}download(){let c=URL.createObjectURL(new Blob([ct(this.rows())],{type:`application/json`})),t=document.createElement(`a`);t.href=c,t.download=`db.json`,t.click(),setTimeout(()=>URL.revokeObjectURL(c),1e3)}discard(){confirm(`¿Descartar todos los cambios que no has publicado?`)&&(G.set(`localStorage`,xt,null),this.stale.set(!1),this.ready.set(!1),this.load())}static ɵfac=function(t){return new(t||n)};static ɵcmp=Se$2({type:n,selectors:[[`app-admin`]],decls:4,vars:1,consts:[[`pass`,``],[`q`,``],[`tk`,``],[1,`page`],[1,`login`],[`role`,`alert`],[1,`login`,3,`submit`],[`matInput`,``,`type`,`password`,`autocomplete`,`current-password`,`autofocus`,``],[`role`,`alert`,1,`error`],[`mat-flat-button`,``,`type`,`submit`],[1,`head`],[`mat-button`,``,`type`,`button`,3,`click`],[1,`github`],[`role`,`status`,1,`pending`],[`label`,`Productos`],[1,`tools`],[`subscriptSizing`,`dynamic`,1,`search`],[`matInput`,``,`type`,`search`,3,`input`,`value`],[`aria-label`,`Filtrar`,3,`change`,`value`],[`value`,`todos`],[`value`,`disponibles`],[`value`,`vendidos`],[`value`,`sinfoto`],[`mat-flat-button`,``,`type`,`button`,3,`click`],[`mat-stroked-button`,``,`type`,`button`,3,`click`],[1,`count`],[1,`rows`],[3,`sold`],[`mat-button`,``,`type`,`button`],[`label`,`Estadísticas`],[1,`cards`],[1,`groups`],[`subscriptSizing`,`dynamic`],[`matInput`,``,`type`,`password`,`autocomplete`,`off`,3,`placeholder`],[`mat-button`,``,`type`,`button`,3,`click`,`disabled`],[`mat-flat-button`,``,`type`,`button`,3,`click`,`disabled`],[`alt`,``,`loading`,`lazy`,`referrerpolicy`,`no-referrer`,3,`src`],[1,`data`],[1,`actions`],[`mat-icon-button`,``,`type`,`button`,3,`click`],[`mat-stroked-button`,``,`target`,`_blank`,`rel`,`noopener`,3,`href`],[`scope`,`col`],[`scope`,`row`]],template:function(t,e){t&1&&(Qc(0,`div`,3),$o(1,La,11,1,`form`,4)(2,Oa,2,0,`p`,5)(3,Ja,94,33),Bp()),t&2&&(Br(),zo(e.logged()?e.failed()?2:e.ready()?3:-1:1))},dependencies:[O7,uk,fk,zn,me,Yt,Dt$1,Zn$1,Mt,tY,Ek,qa$1,Ua$1,Qn,_e,$n,WN],styles:[`.login[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:8px;width:min(340px,100%);margin:48px auto;padding:28px;background:var(--%NS%surface);border-radius:var(--%NS%radius)}.login[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%]{font-size:1.5rem;margin-bottom:8px}.error[_ngcontent-%COMP%]{margin:0;color:var(--%NS%danger)}.head[_ngcontent-%COMP%]{display:flex;justify-content:space-between;align-items:center;margin-bottom:12px}.github[_ngcontent-%COMP%]{display:grid;justify-items:start;gap:8px;margin-bottom:16px;padding:16px 18px;border-radius:16px;background:var(--%NS%surface)}.github[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]{margin:0;font-size:1.1rem}.github[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{margin:0;max-width:62ch;color:var(--%NS%muted)}.github[_ngcontent-%COMP%]   mat-form-field[_ngcontent-%COMP%]{width:min(420px,100%)}.pending[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;align-items:center;gap:12px;margin-bottom:16px;padding:14px 18px;border-radius:16px;background:var(--%NS%warning)}.pending[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{flex:1;min-width:240px;margin:0}.tools[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;align-items:center;gap:12px;padding-top:16px}.search[_ngcontent-%COMP%]{flex:1;min-width:220px}.count[_ngcontent-%COMP%]{color:var(--%NS%muted)}.rows[_ngcontent-%COMP%]{list-style:none;margin:0;padding:0;display:grid;gap:8px}.rows[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;align-items:center;gap:12px;padding:10px 12px;background:var(--%NS%surface);border-radius:14px}.rows[_ngcontent-%COMP%]   img[_ngcontent-%COMP%]{width:56px;height:56px;object-fit:contain;border-radius:10px;background:#fff}.data[_ngcontent-%COMP%]{flex:1;min-width:180px;display:grid;gap:2px}.data[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{color:var(--%NS%muted);font-size:.85rem}.sold[_ngcontent-%COMP%]{opacity:.65}.sold[_ngcontent-%COMP%]   .data[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{text-decoration:line-through}.actions[_ngcontent-%COMP%]{display:flex;align-items:center;gap:4px;margin-left:auto}.cards[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:12px}.cards[_ngcontent-%COMP%]   div[_ngcontent-%COMP%]{background:var(--%NS%surface);border-radius:16px;padding:16px}.cards[_ngcontent-%COMP%]   dt[_ngcontent-%COMP%]{color:var(--%NS%muted);font-size:.85rem}.cards[_ngcontent-%COMP%]   dd[_ngcontent-%COMP%]{margin:4px 0 0;font:800 1.5rem var(--%NS%font-display)}.groups[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(320px,100%),1fr));gap:16px;margin-top:16px}table[_ngcontent-%COMP%]{width:100%;border-collapse:collapse;background:var(--%NS%surface);border-radius:16px;overflow:hidden}caption[_ngcontent-%COMP%]{text-align:left;font:700 1.1rem var(--%NS%font-display);padding:8px 0}th[_ngcontent-%COMP%], td[_ngcontent-%COMP%]{text-align:left;padding:8px 12px;border-bottom:1px solid var(--%NS%line);font-weight:400}thead[_ngcontent-%COMP%]   th[_ngcontent-%COMP%]{color:var(--%NS%muted);font-size:.85rem}td[_ngcontent-%COMP%]{text-align:right}.star[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%]{color:#d9048e}`]})};export{Ie as default};