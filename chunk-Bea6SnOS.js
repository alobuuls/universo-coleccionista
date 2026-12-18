import{C as fe$1,D as qa$1,E as mn$1,M as xt,N as zr$1,O as sr$1,S as er$1,T as kn,_ as Se,a as Ft,b as Xn$1,c as Ja$1,d as Mt,f as Nt,g as Rr$1,h as Qi,m as Pr$1,o as Hi,p as Or$1,r as Dt,s as Hn$1,t as Bn,u as Lr$1,v as Ua$1,w as jr$1,y as Ui}from"./chunk-RAa0XVbO.js";import{a as Ve$1,c as ze$1,i as He$1,n as A,o as je$1,r as Be,s as tt,t as $t}from"./chunk---7anvfH.js";import{t as Vt}from"./chunk-BTQAgUC3.js";import{$n as nw,A as H,Ar as v7,At as Un$1,Bn as kO,Cn as fn,Ct as T,D as Gs$1,Dn as gr$1,Dr as ue,En as ge$1,Fn as iw,Fr as vt,Ft as W7,G as Jk,Gr as y0,Gt as Z,H as It,Hn as lh,I as IK,In as jl$1,Ir as w0,Jr as z7,K as Jr,Kn as mN,Kr as ye$1,Kt as ZY,Lr as wo,Lt as We$1,M as Hr$1,Mt as Vc$1,Nn as io,Nr as ve$1,Nt as Vn$1,O as Gt$1,On as gt,Or as uh,Ot as U_,Pn as ir$1,Pr as vr$1,Pt as W,Qt as aN,Rn as jt,Rt as Ws$1,Sn as fe$2,Sr as tN,St as Sv,Tr as uN,Un as li$1,Ut as Y,V as Io,Vn as lN,Vt as Xm,W as J_,Wn as lo,Xn as nN,Xt as _0,Y as Ll,Yn as mt,Yr as zD,Z as M,Zn as nT,Zt as _c$1,_ as Da,_n as f,_r as sd$1,_t as RO,an as co,at as Nn,b as Et$1,br as sr$2,bt as Se$1,cr as q9,ct as Oe$1,d as Bl$1,dt as Q,en as ao,er as on$1,et as MK,f as Bt$1,fn as eT,gn as ew,gt as R,hn as es$1,hr as rw,in as cN,ir as pN,jn as ht,jt as Ur$1,k as Gu,kn as gy,kr as v,kt as Ue,l as B,ln as dh,lr as qe$1,lt as Oi,m as Co,mr as rt,nn as b0,nr as ot,nt as Mr,o as $O,on as cr$1,or as pi$1,p as Ce,pn as ee,pr as rN,pt as Qi$1,q as K0,qn as mi$1,s as A$1,sr as po,tn as ar$1,tr as oo,tt as Md$1,u as B_,ut as Pl$1,vr as sn$1,wn as g,wr as uC,wt as T0,x as F,xn as fR,xr as st$1,xt as St,yn as fC,yr as so,yt as SK,z as Ih}from"./main-44HUOAWO.js";var Ao=new v(`MAT_BUTTON_TOGGLE_DEFAULT_OPTIONS`,{providedIn:`root`,factory:()=>({hideSingleSelectionIndicator:!1,hideMultipleSelectionIndicator:!1,disabledInteractive:!1})});var Ro=new v(`MatButtonToggleGroup`);var Rc={provide:Se,useExisting:_c$1(()=>Aa),multi:!0};var Ln=class{source;value;constructor(n,e){this.source=n,this.value=e}};var Aa=(()=>{class t{_changeDetector=f(Bt$1);_dir=f(gr$1,{optional:!0});_multiple=!1;_disabled=!1;_disabledInteractive=!1;_selectionModel;_rawValue;_controlValueAccessorChangeFn=()=>{};_onTouched=()=>{};_buttonToggles;appearance;get name(){return this._name}set name(e){this._name=e,this._markButtonsForCheck()}_name=f(Co).getId(`mat-button-toggle-group-`);vertical=!1;get value(){let e=this._selectionModel?this._selectionModel.selected:[];return this.multiple?e.map(a=>a.value):e[0]?e[0].value:void 0}set value(e){this._setSelectionByValue(e),this.valueChange.emit(this.value)}valueChange=new Z;get selected(){let e=this._selectionModel?this._selectionModel.selected:[];return this.multiple?e:e[0]||null}get multiple(){return this._multiple}set multiple(e){this._multiple=e,this._markButtonsForCheck()}get disabled(){return this._disabled}set disabled(e){this._disabled=e,this._markButtonsForCheck()}get disabledInteractive(){return this._disabledInteractive}set disabledInteractive(e){this._disabledInteractive=e,this._markButtonsForCheck()}get dir(){return this._dir&&this._dir.value===`rtl`?`rtl`:`ltr`}change=new Z;get hideSingleSelectionIndicator(){return this._hideSingleSelectionIndicator}set hideSingleSelectionIndicator(e){this._hideSingleSelectionIndicator=e,this._markButtonsForCheck()}_hideSingleSelectionIndicator;get hideMultipleSelectionIndicator(){return this._hideMultipleSelectionIndicator}set hideMultipleSelectionIndicator(e){this._hideMultipleSelectionIndicator=e,this._markButtonsForCheck()}_hideMultipleSelectionIndicator;constructor(){let e=f(Ao,{optional:!0});this.appearance=e&&e.appearance?e.appearance:`standard`,this._hideSingleSelectionIndicator=e?.hideSingleSelectionIndicator??!1,this._hideMultipleSelectionIndicator=e?.hideMultipleSelectionIndicator??!1}ngOnInit(){this._selectionModel=new Ft(this.multiple,void 0,!1)}ngAfterContentInit(){this._selectionModel.select(...this._buttonToggles.filter(e=>e.checked)),this.multiple||this._initializeTabIndex()}writeValue(e){this.value=e,this._changeDetector.markForCheck()}registerOnChange(e){this._controlValueAccessorChangeFn=e}registerOnTouched(e){this._onTouched=e}setDisabledState(e){this.disabled=e}_keydown(e){if(this.multiple||this.disabled||Oi(e))return;let i=e.target.id,o=this._buttonToggles.toArray().findIndex(c=>c.buttonId===i),r=null;switch(e.keyCode){case 32:case 13:r=this._buttonToggles.get(o)||null;break;case 38:r=this._getNextButton(o,-1);break;case 37:r=this._getNextButton(o,this.dir===`ltr`?-1:1);break;case 40:r=this._getNextButton(o,1);break;case 39:r=this._getNextButton(o,this.dir===`ltr`?1:-1);break;default:return}r&&(e.preventDefault(),r._onButtonClick(),r.focus())}_emitChangeEvent(e){let a=new Ln(e,this.value);this._rawValue=a.value,this._controlValueAccessorChangeFn(a.value),this.change.emit(a)}_syncButtonToggle(e,a,i=!1,o=!1){!this.multiple&&this.selected&&!e.checked&&(this.selected.checked=!1),this._selectionModel?a?this._selectionModel.select(e):this._selectionModel.deselect(e):o=!0,o?Promise.resolve().then(()=>this._updateModelValue(e,i)):this._updateModelValue(e,i)}_isSelected(e){return this._selectionModel&&this._selectionModel.isSelected(e)}_isPrechecked(e){return typeof this._rawValue>`u`?!1:this.multiple&&Array.isArray(this._rawValue)?this._rawValue.some(a=>e.value!=null&&a===e.value):e.value===this._rawValue}_initializeTabIndex(){if(this._buttonToggles.forEach(e=>{e.tabIndex=-1}),this.selected)this.selected.tabIndex=0;else for(let e=0;e<this._buttonToggles.length;e++){let a=this._buttonToggles.get(e);if(!a.disabled){a.tabIndex=0;break}}}_getNextButton(e,a){let i=this._buttonToggles;for(let o=1;o<=i.length;o++){let r=(e+a*o+i.length)%i.length,c=i.get(r);if(c&&!c.disabled)return c}return null}_setSelectionByValue(e){if(this._rawValue=e,!this._buttonToggles)return;let a=this._buttonToggles.toArray();if(this.multiple&&e?(this._clearSelection(),e.forEach(i=>this._selectValue(i,a))):(this._clearSelection(),this._selectValue(e,a)),!this.multiple&&a.every(i=>i.tabIndex===-1)){for(let i of a)if(!i.disabled){i.tabIndex=0;break}}}_clearSelection(){this._selectionModel.clear(),this._buttonToggles.forEach(e=>{e.checked=!1,this.multiple||(e.tabIndex=-1)})}_selectValue(e,a){for(let i of a)if(i.value===e){i.checked=!0,this._selectionModel.select(i),this.multiple||(i.tabIndex=0);break}}_updateModelValue(e,a){a&&this._emitChangeEvent(e),this.valueChange.emit(this.value)}_markButtonsForCheck(){this._buttonToggles?.forEach(e=>e._markForCheck())}static ɵfac=function(a){return new(a||t)};static ɵdir=ee({type:t,selectors:[[`mat-button-toggle-group`]],contentQueries:function(a,i,o){if(a&1&&Ws$1(o,Vn,5),a&2){let r;ar$1(r=cr$1())&&(i._buttonToggles=r)}},hostAttrs:[1,`mat-button-toggle-group`],hostVars:6,hostBindings:function(a,i){a&1&&io(`keydown`,function(r){return i._keydown(r)}),a&2&&(ot(`role`,i.multiple?`group`:`radiogroup`)(`aria-disabled`,i.disabled),qe$1(`mat-button-toggle-vertical`,i.vertical)(`mat-button-toggle-group-appearance-standard`,i.appearance===`standard`))},inputs:{appearance:`appearance`,name:`name`,vertical:[2,`vertical`,`vertical`,Q],value:`value`,multiple:[2,`multiple`,`multiple`,Q],disabled:[2,`disabled`,`disabled`,Q],disabledInteractive:[2,`disabledInteractive`,`disabledInteractive`,Q],hideSingleSelectionIndicator:[2,`hideSingleSelectionIndicator`,`hideSingleSelectionIndicator`,Q],hideMultipleSelectionIndicator:[2,`hideMultipleSelectionIndicator`,`hideMultipleSelectionIndicator`,Q]},outputs:{valueChange:`valueChange`,change:`change`},exportAs:[`matButtonToggleGroup`],features:[co([Rc,{provide:Ro,useExisting:t}])]})}return t})();var Vn=(()=>{class t{_changeDetectorRef=f(Bt$1);_elementRef=f(W);_focusMonitor=f(wo);_idGenerator=f(Co);_animationDisabled=Vn$1();_checked=!1;ariaLabel;ariaLabelledby=null;_buttonElement;buttonToggleGroup;get buttonId(){return`${this.id}-button`}id;name;value;get tabIndex(){return this._tabIndex()}set tabIndex(e){this._tabIndex.set(e)}_tabIndex;disableRipple=!1;get appearance(){return this.buttonToggleGroup?this.buttonToggleGroup.appearance:this._appearance}set appearance(e){this._appearance=e}_appearance;get checked(){return this.buttonToggleGroup?this.buttonToggleGroup._isSelected(this):this._checked}set checked(e){e!==this._checked&&(this._checked=e,this.buttonToggleGroup&&this.buttonToggleGroup._syncButtonToggle(this,this._checked),this._changeDetectorRef.markForCheck())}get disabled(){return this._disabled||this.buttonToggleGroup&&this.buttonToggleGroup.disabled}set disabled(e){this._disabled=e}_disabled=!1;get disabledInteractive(){return this._disabledInteractive||this.buttonToggleGroup!==null&&this.buttonToggleGroup.disabledInteractive}set disabledInteractive(e){this._disabledInteractive=e}_disabledInteractive;change=new Z;constructor(){f(st$1).load(Gu);let e=f(Ro,{optional:!0}),a=f(new mi$1(`tabindex`),{optional:!0})||``,i=f(Ao,{optional:!0});this._tabIndex=H(parseInt(a)||0),this.buttonToggleGroup=e,this._appearance=i&&i.appearance?i.appearance:`standard`,this._disabledInteractive=i?.disabledInteractive??!1}ngOnInit(){let e=this.buttonToggleGroup;this.id=this.id||this._idGenerator.getId(`mat-button-toggle-`),e&&(e._isPrechecked(this)?this.checked=!0:e._isSelected(this)!==this._checked&&e._syncButtonToggle(this,this._checked))}ngAfterViewInit(){this._animationDisabled||this._elementRef.nativeElement.classList.add(`mat-button-toggle-animations-enabled`),this._focusMonitor.monitor(this._elementRef,!0)}ngOnDestroy(){let e=this.buttonToggleGroup;this._focusMonitor.stopMonitoring(this._elementRef),e&&e._isSelected(this)&&e._syncButtonToggle(this,!1,!1,!0)}focus(e){this._buttonElement.nativeElement.focus(e)}_onButtonClick(){if(this.disabled)return;let e=this.isSingleSelector()?!0:!this._checked;if(e!==this._checked&&(this._checked=e,this.buttonToggleGroup&&(this.buttonToggleGroup._syncButtonToggle(this,this._checked,!0),this.buttonToggleGroup._onTouched())),this.isSingleSelector()){let a=this.buttonToggleGroup._buttonToggles.find(i=>i.tabIndex===0);a&&(a.tabIndex=-1),this.tabIndex=0}this.change.emit(new Ln(this,this.value))}_markForCheck(){this._changeDetectorRef.markForCheck()}_getButtonName(){return this.isSingleSelector()?this.buttonToggleGroup.name:this.name||null}isSingleSelector(){return this.buttonToggleGroup&&!this.buttonToggleGroup.multiple}static ɵfac=function(a){return new(a||t)};static ɵcmp=(function(){let e=[`button`],a=[`*`];function i(o,r){if(o&1&&(Jr(0,`div`,2),oo(1,`mat-pseudo-checkbox`,6),pi$1()),o&2){let c=so();on$1(),Ll(`disabled`,c.disabled)}}return ge$1({type:t,selectors:[[`mat-button-toggle`]],viewQuery:function(r,c){if(r&1&&Gs$1(e,5),r&2){let s;ar$1(s=cr$1())&&(c._buttonElement=s.first)}},hostAttrs:[`role`,`presentation`,1,`mat-button-toggle`],hostVars:14,hostBindings:function(r,c){r&1&&io(`focus`,function(){return c.focus()}),r&2&&(ot(`aria-label`,null)(`aria-labelledby`,null)(`id`,c.id)(`name`,null),qe$1(`mat-button-toggle-standalone`,!c.buttonToggleGroup)(`mat-button-toggle-checked`,c.checked)(`mat-button-toggle-disabled`,c.disabled)(`mat-button-toggle-disabled-interactive`,c.disabledInteractive)(`mat-button-toggle-appearance-standard`,c.appearance===`standard`))},inputs:{ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`],id:`id`,name:`name`,value:`value`,tabIndex:`tabIndex`,disableRipple:[2,`disableRipple`,`disableRipple`,Q],appearance:`appearance`,checked:[2,`checked`,`checked`,Q],disabled:[2,`disabled`,`disabled`,Q],disabledInteractive:[2,`disabledInteractive`,`disabledInteractive`,Q]},outputs:{change:`change`},exportAs:[`matButtonToggle`],ngContentSelectors:a,decls:7,vars:13,consts:[[`button`,``],[`type`,`button`,1,`mat-button-toggle-button`,`mat-focus-indicator`,3,`click`,`id`,`disabled`],[1,`mat-button-toggle-checkbox-wrapper`],[1,`mat-button-toggle-label-content`],[1,`mat-button-toggle-focus-overlay`],[`matRipple`,``,1,`mat-button-toggle-ripple`,3,`matRippleTrigger`,`matRippleDisabled`],[`state`,`checked`,`aria-hidden`,`true`,`appearance`,`minimal`,3,`disabled`]],template:function(r,c){if(r&1&&(It(),Jr(0,`button`,1,0),io(`click`,function(){return c._onButtonClick()}),ir$1(2,i,2,1,`div`,2),Jr(3,`span`,3),Oe$1(4),pi$1()(),oo(5,`span`,4)(6,`span`,5)),r&2){let s=T0(1);Ll(`id`,c.buttonId)(`disabled`,c.disabled&&!c.disabledInteractive||null),ot(`role`,c.isSingleSelector()?`radio`:`button`)(`tabindex`,c.disabled&&!c.disabledInteractive?-1:c.tabIndex)(`aria-pressed`,c.isSingleSelector()?null:c.checked)(`aria-checked`,c.isSingleSelector()?c.checked:null)(`name`,c._getButtonName())(`aria-label`,c.ariaLabel)(`aria-labelledby`,c.ariaLabelledby)(`aria-disabled`,c.disabled&&c.disabledInteractive?`true`:null),on$1(2),sr$2(c.buttonToggleGroup&&(!c.buttonToggleGroup.multiple&&!c.buttonToggleGroup.hideSingleSelectionIndicator||c.buttonToggleGroup.multiple&&!c.buttonToggleGroup.hideMultipleSelectionIndicator)?2:-1),on$1(4),Ll(`matRippleTrigger`,s)(`matRippleDisabled`,c.disableRipple||c.disabled)}},dependencies:[zD,Ja$1],styles:[`.mat-button-toggle-standalone,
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
`],encapsulation:2})})()}return t})();var Oo=(()=>{class t{static ɵfac=function(a){return new(a||t)};static ɵmod=ve$1({type:t});static ɵinj=fe$2({imports:[Vn,Un$1]})}return t})();var Bc=new v(`MatTabContent`);var Lc=(()=>{class t{template=f(ht);static ɵfac=function(a){return new(a||t)};static ɵdir=ee({type:t,selectors:[[``,`matTabContent`,``]],features:[co([{provide:Bc,useExisting:t}])]})}return t})();var Vc=new v(`MatTabLabel`);var Fo=new v(`MAT_TAB`);var Fc=(()=>{class t extends z7{_closestTab=f(Fo,{optional:!0});static ɵfac=(()=>{let e;return function(i){return(e||(e=li$1(t)))(i||t)}})();static ɵdir=ee({type:t,selectors:[[``,`mat-tab-label`,``],[``,`matTabLabel`,``]],features:[co([{provide:Vc,useExisting:t}]),rt]})}return t})();var $o=new v(`MAT_TAB_GROUP`);var Fa=(()=>{class t{_viewContainerRef=f(Ue);_closestTabGroup=f($o,{optional:!0});disabled=!1;get templateLabel(){return this._templateLabel}set templateLabel(e){this._setTemplateLabelInput(e)}_templateLabel;_explicitContent=void 0;_implicitContent;textLabel=``;ariaLabel;ariaLabelledby;labelClass;bodyClass;id=null;_contentPortal=null;get content(){return this._contentPortal}_stateChanges=new T;position=null;origin=null;isActive=!1;constructor(){f(st$1).load(Gu)}ngOnChanges(e){(Object.hasOwn(e,`textLabel`)||Object.hasOwn(e,`disabled`))&&this._stateChanges.next()}ngOnDestroy(){this._stateChanges.complete()}ngOnInit(){this._contentPortal=new fn(this._explicitContent||this._implicitContent,this._viewContainerRef)}_setTemplateLabelInput(e){e&&e._closestTab===this&&(this._templateLabel=e)}static ɵfac=function(a){return new(a||t)};static ɵcmp=(function(){let e=[`*`];function a(i,o){i&1&&Oe$1(0)}return ge$1({type:t,selectors:[[`mat-tab`]],contentQueries:function(o,r,c){if(o&1&&Ws$1(c,Fc,5)(c,Lc,7,ht),o&2){let s;ar$1(s=cr$1())&&(r.templateLabel=s.first),ar$1(s=cr$1())&&(r._explicitContent=s.first)}},viewQuery:function(o,r){if(o&1&&Gs$1(ht,7),o&2){let c;ar$1(c=cr$1())&&(r._implicitContent=c.first)}},hostAttrs:[`hidden`,``],hostVars:1,hostBindings:function(o,r){o&2&&ot(`id`,null)},inputs:{disabled:[2,`disabled`,`disabled`,Q],textLabel:[0,`label`,`textLabel`],ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`],labelClass:`labelClass`,bodyClass:`bodyClass`,id:`id`},exportAs:[`matTab`],features:[co([{provide:Fo,useExisting:t}]),jt],ngContentSelectors:e,decls:1,vars:0,template:function(o,r){o&1&&(It(),Pl$1(0,a,1,0,`ng-template`))},encapsulation:2,changeDetection:1})})()}return t})();var Ra=`mdc-tab-indicator--active`;var Bo=`mdc-tab-indicator--no-transition`;var Ba=class{_items;_currentItem;constructor(n){this._items=n}hide(){this._items.forEach(n=>n.deactivateInkBar()),this._currentItem=void 0}alignToElement(n){let e=this._items.find(i=>i.elementRef.nativeElement===n),a=this._currentItem;if(e!==a&&(a?.deactivateInkBar(),e)){let i=a?.elementRef.nativeElement.getBoundingClientRect?.();e.activateInkBar(i),this._currentItem=e}}};var $c=(()=>{class t{_elementRef=f(W);_inkBarElement=null;_inkBarContentElement=null;_fitToContent=!1;get fitInkBarToContent(){return this._fitToContent}set fitInkBarToContent(e){this._fitToContent!==e&&(this._fitToContent=e,this._inkBarElement&&this._appendInkBarElement())}activateInkBar(e){let a=this._elementRef.nativeElement;if(!e||!a.getBoundingClientRect||!this._inkBarContentElement){a.classList.add(Ra);return}let i=a.getBoundingClientRect(),o=e.width/i.width,r=e.left-i.left;a.classList.add(Bo),this._inkBarContentElement.style.setProperty(`transform`,`translateX(${r}px) scaleX(${o})`),a.getBoundingClientRect(),a.classList.remove(Bo),a.classList.add(Ra),this._inkBarContentElement.style.setProperty(`transform`,``)}deactivateInkBar(){this._elementRef.nativeElement.classList.remove(Ra)}ngOnInit(){this._createInkBarElement()}ngOnDestroy(){this._inkBarElement?.remove(),this._inkBarElement=this._inkBarContentElement=null}_createInkBarElement(){let e=this._elementRef.nativeElement.ownerDocument||document,a=this._inkBarElement=e.createElement(`span`),i=this._inkBarContentElement=e.createElement(`span`);a.className=`mdc-tab-indicator`,i.className=`mdc-tab-indicator__content mdc-tab-indicator__content--underline`,a.appendChild(this._inkBarContentElement),this._appendInkBarElement()}_appendInkBarElement(){this._inkBarElement;(this._fitToContent?this._elementRef.nativeElement.querySelector(`.mdc-tab__content`):this._elementRef.nativeElement).appendChild(this._inkBarElement)}static ɵfac=function(a){return new(a||t)};static ɵdir=ee({type:t,inputs:{fitInkBarToContent:[2,`fitInkBarToContent`,`fitInkBarToContent`,Q]}})}return t})();var zo=(()=>{class t extends $c{elementRef=f(W);disabled=!1;focus(){this.elementRef.nativeElement.focus()}getOffsetLeft(){return this.elementRef.nativeElement.offsetLeft}getOffsetWidth(){return this.elementRef.nativeElement.offsetWidth}static ɵfac=(()=>{let e;return function(i){return(e||(e=li$1(t)))(i||t)}})();static ɵdir=ee({type:t,selectors:[[``,`matTabLabelWrapper`,``]],hostVars:3,hostBindings:function(a,i){a&2&&(ot(`aria-disabled`,!!i.disabled),qe$1(`mat-mdc-tab-disabled`,i.disabled))},inputs:{disabled:[2,`disabled`,`disabled`,Q]},features:[rt]})}return t})();var Lo={passive:!0};var zc=650;var Hc=100;function Oa(t){let n=t+``;return/^[0-9]+(?:\.[0-9]+)?$/.test(n)?`${t}ms`:/^[0-9]+(?:\.[0-9]+)?(?:ms|s)$/.test(n)?n:``}var Gc=(()=>{class t{_elementRef=f(W);_changeDetectorRef=f(Bt$1);_viewportRuler=f(vr$1);_dir=f(gr$1,{optional:!0});_ngZone=f(R);_platform=f(ye$1);_sharedResizeObserver=f(Hn$1);_injector=f(B);_renderer=f(We$1);_animationsDisabled=Vn$1();_eventCleanups;_scrollDistance=0;_selectedIndexChanged=!1;_destroyed=new T;_showPaginationControls=!1;_disableScrollAfter=!0;_disableScrollBefore=!0;_tabLabelCount;_scrollDistanceChanged=!1;_keyManager;_currentTextContent;_stopScrolling=new T;disablePagination=!1;get selectedIndex(){return this._selectedIndex}set selectedIndex(e){let a=isNaN(e)?0:e;this._selectedIndex!=a&&(this._selectedIndexChanged=!0,this._selectedIndex=a,this._keyManager&&this._keyManager.updateActiveItem(a))}_selectedIndex=0;selectFocusedIndex=new Z;indexFocused=new Z;constructor(){this._eventCleanups=this._ngZone.runOutsideAngular(()=>[this._renderer.listen(this._elementRef.nativeElement,`mouseleave`,()=>this._stopInterval())])}ngAfterViewInit(){this._eventCleanups.push(this._renderer.listen(this._previousPaginator.nativeElement,`touchstart`,()=>this._handlePaginatorPress(`before`),Lo),this._renderer.listen(this._nextPaginator.nativeElement,`touchstart`,()=>this._handlePaginatorPress(`after`),Lo))}ngAfterContentInit(){let e=this._dir?this._dir.change:M(`ltr`),a=this._sharedResizeObserver.observe(this._elementRef.nativeElement).pipe(Mr(32),Et$1(this._destroyed)),i=this._viewportRuler.change(150).pipe(Et$1(this._destroyed)),o=()=>{this.updatePagination(),this._alignInkBarToSelectedTab()};this._keyManager=new Da(this._items).withHorizontalOrientation(this._getLayoutDirection()).withHomeAndEnd().withWrap().skipPredicate(()=>!1),this._keyManager.updateActiveItem(Math.max(this._selectedIndex,0)),mt(o,{injector:this._injector}),Qi$1(e,i,a,this._items.changes,this._itemsResized()).pipe(Et$1(this._destroyed)).subscribe(()=>{this._ngZone.run(()=>{Promise.resolve().then(()=>{this._scrollDistance=Math.max(0,Math.min(this._getMaxScrollDistance(),this._scrollDistance)),o()})}),this._keyManager?.withHorizontalOrientation(this._getLayoutDirection())}),this._keyManager.change.subscribe(r=>{this.indexFocused.emit(r),this._setTabFocus(r)})}_itemsResized(){return typeof ResizeObserver!=`function`?Ce:this._items.changes.pipe(Gt$1(this._items),Se$1(e=>new A$1(a=>this._ngZone.runOutsideAngular(()=>{let i=new ResizeObserver(o=>a.next(o));return e.forEach(o=>i.observe(o.elementRef.nativeElement)),()=>{i.disconnect()}}))),es$1(1),ue(e=>e.some(a=>a.contentRect.width>0&&a.contentRect.height>0)))}ngAfterContentChecked(){this._tabLabelCount!=this._items.length&&(this.updatePagination(),this._tabLabelCount=this._items.length,this._changeDetectorRef.markForCheck()),this._selectedIndexChanged&&(this._scrollToLabel(this._selectedIndex),this._checkScrollingControls(),this._alignInkBarToSelectedTab(),this._selectedIndexChanged=!1,this._changeDetectorRef.markForCheck()),this._scrollDistanceChanged&&(this._updateTabScrollPosition(),this._scrollDistanceChanged=!1,this._changeDetectorRef.markForCheck())}ngOnDestroy(){this._eventCleanups.forEach(e=>e()),this._keyManager?.destroy(),this._destroyed.next(),this._destroyed.complete(),this._stopScrolling.complete()}_handleKeydown(e){if(!Oi(e))switch(e.keyCode){case 13:case 32:if(this.focusIndex!==this.selectedIndex){let a=this._items.get(this.focusIndex);a&&!a.disabled&&(this.selectFocusedIndex.emit(this.focusIndex),this._itemSelected(e))}break;default:this._keyManager?.onKeydown(e)}}_onContentChanges(){let e=this._elementRef.nativeElement.textContent;e!==this._currentTextContent&&(this._currentTextContent=e||``,this._ngZone.run(()=>{this.updatePagination(),this._alignInkBarToSelectedTab(),this._changeDetectorRef.markForCheck()}))}updatePagination(){this._checkPaginationEnabled(),this._checkScrollingControls(),this._updateTabScrollPosition()}get focusIndex(){return this._keyManager?this._keyManager.activeItemIndex:0}set focusIndex(e){!this._isValidIndex(e)||this.focusIndex===e||!this._keyManager||this._keyManager.setActiveItem(e)}_isValidIndex(e){return this._items?!!this._items.toArray()[e]:!0}_setTabFocus(e){if(this._showPaginationControls&&this._scrollToLabel(e),this._items&&this._items.length){this._items.toArray()[e].focus();let a=this._tabListContainer.nativeElement;this._getLayoutDirection()==`ltr`?a.scrollLeft=0:a.scrollLeft=a.scrollWidth-a.offsetWidth}}_getLayoutDirection(){return this._dir&&this._dir.value===`rtl`?`rtl`:`ltr`}_updateTabScrollPosition(){if(this.disablePagination)return;let e=this.scrollDistance,a=this._getLayoutDirection()===`ltr`?-e:e;this._tabList.nativeElement.style.transform=`translateX(${Math.round(a)}px)`,(this._platform.TRIDENT||this._platform.EDGE)&&(this._tabListContainer.nativeElement.scrollLeft=0)}get scrollDistance(){return this._scrollDistance}set scrollDistance(e){this._scrollTo(e)}_scrollHeader(e){let a=this._tabListContainer.nativeElement.offsetWidth,i=(e==`before`?-1:1)*a/3;return this._scrollTo(this._scrollDistance+i)}_handlePaginatorClick(e){this._stopInterval(),this._scrollHeader(e)}_scrollToLabel(e){if(this.disablePagination)return;let a=this._items?this._items.toArray()[e]:null;if(!a)return;let i=this._tabListContainer.nativeElement.offsetWidth,{offsetLeft:o,offsetWidth:r}=a.elementRef.nativeElement,c,s;this._getLayoutDirection()==`ltr`?(c=o,s=c+r):(s=this._tabListInner.nativeElement.offsetWidth-o,c=s-r);let l=this.scrollDistance,b=this.scrollDistance+i;c<l?this.scrollDistance-=l-c:s>b&&(this.scrollDistance+=Math.min(s-b,c-l))}_checkPaginationEnabled(){if(this.disablePagination)this._showPaginationControls=!1;else{let i=this._tabListInner.nativeElement.scrollWidth-this._elementRef.nativeElement.offsetWidth>=5;i||(this.scrollDistance=0),i!==this._showPaginationControls&&(this._showPaginationControls=i,this._changeDetectorRef.markForCheck())}}_checkScrollingControls(){this.disablePagination?this._disableScrollAfter=this._disableScrollBefore=!0:(this._disableScrollBefore=this.scrollDistance==0,this._disableScrollAfter=this.scrollDistance==this._getMaxScrollDistance(),this._changeDetectorRef.markForCheck())}_getMaxScrollDistance(){return this._tabListInner.nativeElement.scrollWidth-this._tabListContainer.nativeElement.offsetWidth||0}_alignInkBarToSelectedTab(){let e=this._items&&this._items.length?this._items.toArray()[this.selectedIndex]:null,a=e?e.elementRef.nativeElement:null;a?this._inkBar.alignToElement(a):this._inkBar.hide()}_stopInterval(){this._stopScrolling.next()}_handlePaginatorPress(e,a){a&&a.button!=null&&a.button!==0||(this._stopInterval(),Md$1(zc,Hc).pipe(Et$1(Qi$1(this._stopScrolling,this._destroyed))).subscribe(()=>{let{maxScrollDistance:i,distance:o}=this._scrollHeader(e);(o===0||o>=i)&&this._stopInterval()}))}_scrollTo(e){if(this.disablePagination)return{maxScrollDistance:0,distance:0};let a=this._getMaxScrollDistance();return this._scrollDistance=Math.max(0,Math.min(a,e)),this._scrollDistanceChanged=!0,this._checkScrollingControls(),{maxScrollDistance:a,distance:this._scrollDistance}}static ɵfac=function(a){return new(a||t)};static ɵdir=ee({type:t,inputs:{disablePagination:[2,`disablePagination`,`disablePagination`,Q],selectedIndex:[2,`selectedIndex`,`selectedIndex`,Ih]},outputs:{selectFocusedIndex:`selectFocusedIndex`,indexFocused:`indexFocused`}})}return t})();var qc=(()=>{class t extends Gc{_items;_tabListContainer;_tabList;_tabListInner;_nextPaginator;_previousPaginator;_inkBar;ariaLabel;ariaLabelledby;disableRipple=!1;ngAfterContentInit(){this._inkBar=new Ba(this._items),super.ngAfterContentInit()}_itemSelected(e){e.preventDefault()}static ɵfac=(()=>{let e;return function(i){return(e||(e=li$1(t)))(i||t)}})();static ɵcmp=(function(){let e=[`tabListContainer`],a=[`tabList`],i=[`tabListInner`],o=[`nextPaginator`],r=[`previousPaginator`];return ge$1({type:t,selectors:[[`mat-tab-header`]],contentQueries:function(l,b,p){if(l&1&&Ws$1(p,zo,4),l&2){let g;ar$1(g=cr$1())&&(b._items=g)}},viewQuery:function(l,b){if(l&1&&Gs$1(e,7)(a,7)(i,7)(o,5)(r,5),l&2){let p;ar$1(p=cr$1())&&(b._tabListContainer=p.first),ar$1(p=cr$1())&&(b._tabList=p.first),ar$1(p=cr$1())&&(b._tabListInner=p.first),ar$1(p=cr$1())&&(b._nextPaginator=p.first),ar$1(p=cr$1())&&(b._previousPaginator=p.first)}},hostAttrs:[1,`mat-mdc-tab-header`],hostVars:4,hostBindings:function(l,b){l&2&&qe$1(`mat-mdc-tab-header-pagination-controls-enabled`,b._showPaginationControls)(`mat-mdc-tab-header-rtl`,b._getLayoutDirection()==`rtl`)},inputs:{ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`],disableRipple:[2,`disableRipple`,`disableRipple`,Q]},features:[rt],ngContentSelectors:[`*`],decls:13,vars:10,consts:[[`previousPaginator`,``],[`tabListContainer`,``],[`tabList`,``],[`tabListInner`,``],[`nextPaginator`,``],[`mat-ripple`,``,1,`mat-mdc-tab-header-pagination`,`mat-mdc-tab-header-pagination-before`,3,`click`,`mousedown`,`touchend`,`matRippleDisabled`],[1,`mat-mdc-tab-header-pagination-chevron`],[1,`mat-mdc-tab-label-container`,3,`keydown`],[`role`,`tablist`,1,`mat-mdc-tab-list`,3,`cdkObserveContent`],[1,`mat-mdc-tab-labels`],[`mat-ripple`,``,1,`mat-mdc-tab-header-pagination`,`mat-mdc-tab-header-pagination-after`,3,`mousedown`,`click`,`touchend`,`matRippleDisabled`]],template:function(l,b){l&1&&(It(),Jr(0,`div`,5,0),io(`click`,function(){return b._handlePaginatorClick(`before`)})(`mousedown`,function(g){return b._handlePaginatorPress(`before`,g)})(`touchend`,function(){return b._stopInterval()}),oo(2,`div`,6),pi$1(),Jr(3,`div`,7,1),io(`keydown`,function(g){return b._handleKeydown(g)}),Jr(5,`div`,8,2),io(`cdkObserveContent`,function(){return b._onContentChanges()}),Jr(7,`div`,9,3),Oe$1(9),pi$1()()(),Jr(10,`div`,10,4),io(`mousedown`,function(g){return b._handlePaginatorPress(`after`,g)})(`click`,function(){return b._handlePaginatorClick(`after`)})(`touchend`,function(){return b._stopInterval()}),oo(12,`div`,6),pi$1()),l&2&&(qe$1(`mat-mdc-tab-header-pagination-disabled`,b._disableScrollBefore),Ll(`matRippleDisabled`,b._disableScrollBefore||b.disableRipple),on$1(3),qe$1(`_mat-animation-noopable`,b._animationsDisabled),on$1(2),ot(`aria-label`,b.ariaLabel||null)(`aria-labelledby`,b.ariaLabelledby||null),on$1(5),qe$1(`mat-mdc-tab-header-pagination-disabled`,b._disableScrollAfter),Ll(`matRippleDisabled`,b._disableScrollAfter||b.disableRipple))},dependencies:[zD,q9],styles:[`.mat-mdc-tab-header {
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
`],encapsulation:2,changeDetection:1})})()}return t})();var jc=new v(`MAT_TABS_CONFIG`);var Vo=(()=>{class t extends W7{_host=f(La);_ngZone=f(R);_centeringSub=Y.EMPTY;_leavingSub=Y.EMPTY;ngOnInit(){super.ngOnInit(),this._centeringSub=this._host._beforeCentering.pipe(Gt$1(this._host._isCenterPosition())).subscribe(e=>{this._host._content&&e&&!this.hasAttached()&&this._ngZone.run(()=>{Promise.resolve().then(),this.attach(this._host._content)})}),this._leavingSub=this._host._afterLeavingCenter.subscribe(()=>{this._host.preserveContent||this._ngZone.run(()=>this.detach())})}ngOnDestroy(){super.ngOnDestroy(),this._centeringSub.unsubscribe(),this._leavingSub.unsubscribe()}static ɵfac=(()=>{let e;return function(i){return(e||(e=li$1(t)))(i||t)}})();static ɵdir=ee({type:t,selectors:[[``,`matTabBodyHost`,``]],features:[rt]})}return t})();var La=(()=>{class t{_elementRef=f(W);_dir=f(gr$1,{optional:!0});_ngZone=f(R);_injector=f(B);_renderer=f(We$1);_diAnimationsDisabled=Vn$1();_eventCleanups;_initialized=!1;_fallbackTimer;_positionIndex;_dirChangeSubscription=Y.EMPTY;_position;_previousPosition;_onCentering=new Z;_beforeCentering=new Z;_afterLeavingCenter=new Z;_onCentered=new Z(!0);_portalHost;_contentElement;_content;animationDuration=`500ms`;preserveContent=!1;set position(e){this._positionIndex=e,this._computePositionAnimationState()}constructor(){if(this._dir){let e=f(Bt$1);this._dirChangeSubscription=this._dir.change.subscribe(a=>{this._computePositionAnimationState(a),e.markForCheck()})}}ngOnInit(){this._bindTransitionEvents(),this._position===`center`&&(this._setActiveClass(!0),mt(()=>this._onCentering.emit(this._elementRef.nativeElement.clientHeight),{injector:this._injector})),this._initialized=!0}ngOnDestroy(){clearTimeout(this._fallbackTimer),this._eventCleanups?.forEach(e=>e()),this._dirChangeSubscription.unsubscribe()}_bindTransitionEvents(){this._ngZone.runOutsideAngular(()=>{let e=this._elementRef.nativeElement,a=i=>{i.target===this._contentElement?.nativeElement&&(this._elementRef.nativeElement.classList.remove(`mat-tab-body-animating`),i.type===`transitionend`&&this._transitionDone())};this._eventCleanups=[this._renderer.listen(e,`transitionstart`,i=>{i.target===this._contentElement?.nativeElement&&(this._elementRef.nativeElement.classList.add(`mat-tab-body-animating`),this._transitionStarted())}),this._renderer.listen(e,`transitionend`,a),this._renderer.listen(e,`transitioncancel`,a)]})}_transitionStarted(){clearTimeout(this._fallbackTimer);let e=this._position===`center`;this._beforeCentering.emit(e),e&&this._onCentering.emit(this._elementRef.nativeElement.clientHeight)}_transitionDone(){this._position===`center`?this._onCentered.emit():this._previousPosition===`center`&&this._afterLeavingCenter.emit()}_setActiveClass(e){this._elementRef.nativeElement.classList.toggle(`mat-mdc-tab-body-active`,e)}_getLayoutDirection(){return this._dir&&this._dir.value===`rtl`?`rtl`:`ltr`}_isCenterPosition(){return this._positionIndex===0}_computePositionAnimationState(e=this._getLayoutDirection()){this._previousPosition=this._position,this._positionIndex<0?this._position=e==`ltr`?`left`:`right`:this._positionIndex>0?this._position=e==`ltr`?`right`:`left`:this._position=`center`,this._animationsDisabled()?this._simulateTransitionEvents():this._initialized&&(this._position===`center`||this._previousPosition===`center`)&&(clearTimeout(this._fallbackTimer),this._fallbackTimer=this._ngZone.runOutsideAngular(()=>setTimeout(()=>this._simulateTransitionEvents(),100)))}_simulateTransitionEvents(){this._transitionStarted(),mt(()=>this._transitionDone(),{injector:this._injector})}_animationsDisabled(){return this._diAnimationsDisabled||this.animationDuration===`0ms`||this.animationDuration===`0s`}static ɵfac=function(a){return new(a||t)};static ɵcmp=(function(){let e=[`content`];function a(i,o){}return ge$1({type:t,selectors:[[`mat-tab-body`]],viewQuery:function(o,r){if(o&1&&Gs$1(Vo,5)(e,5),o&2){let c;ar$1(c=cr$1())&&(r._portalHost=c.first),ar$1(c=cr$1())&&(r._contentElement=c.first)}},hostAttrs:[1,`mat-mdc-tab-body`],hostVars:1,hostBindings:function(o,r){o&2&&ot(`inert`,r._position===`center`?null:``)},inputs:{_content:[0,`content`,`_content`],animationDuration:`animationDuration`,preserveContent:`preserveContent`,position:`position`},outputs:{_onCentering:`_onCentering`,_beforeCentering:`_beforeCentering`,_onCentered:`_onCentered`},decls:3,vars:6,consts:[[`content`,``],[`cdkScrollable`,``,1,`mat-mdc-tab-body-content`],[`matTabBodyHost`,``]],template:function(o,r){o&1&&(Jr(0,`div`,1,0),B_(2,a,0,0,`ng-template`,2),pi$1()),o&2&&qe$1(`mat-tab-body-content-left`,r._position===`left`)(`mat-tab-body-content-right`,r._position===`right`)(`mat-tab-body-content-can-animate`,r._position===`center`||r._previousPosition===`center`)},dependencies:[Vo,fC],styles:[`.mat-mdc-tab-body {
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
`],encapsulation:2,changeDetection:1})})()}return t})();var Ho=(()=>{class t{_elementRef=f(W);_changeDetectorRef=f(Bt$1);_ngZone=f(R);_tabsSubscription=Y.EMPTY;_tabLabelSubscription=Y.EMPTY;_tabBodySubscription=Y.EMPTY;_diAnimationsDisabled=Vn$1();_bodyAnimationDuration;_headerAnimationDuration;_allTabs;_tabBodies;_tabBodyWrapper;_tabHeader;_tabs=new Nn;_indexToSelect=0;_lastFocusedTabIndex=null;_tabBodyWrapperHeight=0;color;get fitInkBarToContent(){return this._fitInkBarToContent}set fitInkBarToContent(e){this._fitInkBarToContent=e,this._changeDetectorRef.markForCheck()}_fitInkBarToContent=!1;stretchTabs=!0;alignTabs=null;dynamicHeight=!1;get selectedIndex(){return this._selectedIndex}set selectedIndex(e){this._indexToSelect=isNaN(e)?null:e}_selectedIndex=null;headerPosition=`above`;get animationDuration(){return this._animationDuration}set animationDuration(e){this._animationDuration=e,e&&typeof e==`object`?(this._bodyAnimationDuration=Oa(e.body),this._headerAnimationDuration=Oa(e.header)):this._headerAnimationDuration=this._bodyAnimationDuration=Oa(e)}_animationDuration;get contentTabIndex(){return this._contentTabIndex}set contentTabIndex(e){this._contentTabIndex=isNaN(e)?null:e}_contentTabIndex=null;disablePagination=!1;disableRipple=!1;preserveContent=!1;get backgroundColor(){return this._backgroundColor}set backgroundColor(e){let a=this._elementRef.nativeElement.classList;a.remove(`mat-tabs-with-background`,`mat-background-${this.backgroundColor}`),e&&a.add(`mat-tabs-with-background`,`mat-background-${e}`),this._backgroundColor=e}_backgroundColor;ariaLabel;ariaLabelledby;selectedIndexChange=new Z;focusChange=new Z;animationDone=new Z;selectedTabChange=new Z(!0);_groupId;_isServer=!f(ye$1).isBrowser;constructor(){let e=f(jc,{optional:!0});this._groupId=f(Co).getId(`mat-tab-group-`),this.animationDuration=e&&e.animationDuration?e.animationDuration:`500ms`,this.disablePagination=e&&e.disablePagination!=null?e.disablePagination:!1,this.dynamicHeight=e&&e.dynamicHeight!=null?e.dynamicHeight:!1,e?.contentTabIndex!=null&&(this.contentTabIndex=e.contentTabIndex),this.preserveContent=!!e?.preserveContent,this.fitInkBarToContent=e&&e.fitInkBarToContent!=null?e.fitInkBarToContent:!1,this.stretchTabs=e&&e.stretchTabs!=null?e.stretchTabs:!0,this.alignTabs=e&&e.alignTabs!=null?e.alignTabs:null}ngAfterContentChecked(){let e=this._indexToSelect=this._clampTabIndex(this._indexToSelect);if(this._selectedIndex!=e){let a=this._selectedIndex==null;if(!a){this.selectedTabChange.emit(this._createChangeEvent(e));let i=this._tabBodyWrapper.nativeElement;i.style.minHeight=i.clientHeight+`px`}Promise.resolve().then(()=>{this._tabs.forEach((i,o)=>i.isActive=o===e),a||(this.selectedIndexChange.emit(e),this._tabBodyWrapper.nativeElement.style.minHeight=``)})}this._tabs.forEach((a,i)=>{a.position=i-e,this._selectedIndex!=null&&a.position==0&&!a.origin&&(a.origin=e-this._selectedIndex)}),this._selectedIndex!==e&&(this._selectedIndex=e,this._lastFocusedTabIndex=null,this._changeDetectorRef.markForCheck())}ngAfterContentInit(){this._subscribeToAllTabChanges(),this._subscribeToTabLabels(),this._tabsSubscription=this._tabs.changes.subscribe(()=>{let e=this._clampTabIndex(this._indexToSelect);if(e===this._selectedIndex){let a=this._tabs.toArray(),i;for(let o=0;o<a.length;o++)if(a[o].isActive){this._indexToSelect=this._selectedIndex=o,this._lastFocusedTabIndex=null,i=a[o];break}!i&&a[e]&&Promise.resolve().then(()=>{a[e].isActive=!0,this.selectedTabChange.emit(this._createChangeEvent(e))})}this._changeDetectorRef.markForCheck()})}ngAfterViewInit(){this._tabBodySubscription=this._tabBodies.changes.subscribe(()=>this._bodyCentered(!0))}_subscribeToAllTabChanges(){this._allTabs.changes.pipe(Gt$1(this._allTabs)).subscribe(e=>{this._tabs.reset(e.filter(a=>a._closestTabGroup===this||!a._closestTabGroup)),this._tabs.notifyOnChanges()})}ngOnDestroy(){this._tabs.destroy(),this._tabsSubscription.unsubscribe(),this._tabLabelSubscription.unsubscribe(),this._tabBodySubscription.unsubscribe()}realignInkBar(){this._tabHeader&&this._tabHeader._alignInkBarToSelectedTab()}updatePagination(){this._tabHeader&&this._tabHeader.updatePagination()}focusTab(e){let a=this._tabHeader;a&&(a.focusIndex=e)}_focusChanged(e){this._lastFocusedTabIndex=e,this.focusChange.emit(this._createChangeEvent(e))}_createChangeEvent(e){let a=new Va;return a.index=e,this._tabs&&this._tabs.length&&(a.tab=this._tabs.toArray()[e]),a}_subscribeToTabLabels(){this._tabLabelSubscription&&this._tabLabelSubscription.unsubscribe(),this._tabLabelSubscription=Qi$1(...this._tabs.map(e=>e._stateChanges)).subscribe(()=>this._changeDetectorRef.markForCheck())}_clampTabIndex(e){return Math.min(this._tabs.length-1,Math.max(e||0,0))}_getTabLabelId(e,a){return e.id||`${this._groupId}-label-${a}`}_getTabContentId(e){return`${this._groupId}-content-${e}`}_setTabBodyWrapperHeight(e){if(!this.dynamicHeight||!this._tabBodyWrapperHeight){this._tabBodyWrapperHeight=e;return}let a=this._tabBodyWrapper.nativeElement;a.style.height=this._tabBodyWrapperHeight+`px`,this._tabBodyWrapper.nativeElement.offsetHeight&&(a.style.height=e+`px`)}_removeTabBodyWrapperHeight(){let e=this._tabBodyWrapper.nativeElement;this._tabBodyWrapperHeight=e.clientHeight,e.style.height=``,this._ngZone.run(()=>this.animationDone.emit())}_handleClick(e,a,i){a.focusIndex=i,e.disabled||(this.selectedIndex=i)}_getTabIndex(e){return e===(this._lastFocusedTabIndex??this.selectedIndex)?0:-1}_tabFocusChanged(e,a){e&&e!==`mouse`&&e!==`touch`&&(this._tabHeader.focusIndex=a)}_bodyCentered(e){e&&this._tabBodies?.forEach((a,i)=>a._setActiveClass(i===this._selectedIndex))}_bodyAnimationsDisabled(){return this._diAnimationsDisabled||this._bodyAnimationDuration===`0`||this._bodyAnimationDuration===`0ms`}static ɵfac=function(a){return new(a||t)};static ɵcmp=(function(){let e=[`tabBodyWrapper`],a=[`tabHeader`],i=[`*`];function o(p,g){}function r(p,g){if(p&1&&B_(0,o,0,0,`ng-template`,12),p&2){let f=so().$implicit;Ll(`cdkPortalOutlet`,f.templateLabel)}}function c(p,g){if(p&1&&K0(0),p&2){let f=so().$implicit;J_(f.textLabel)}}function s(p,g){if(p&1){let f=lh();Jr(0,`div`,7,2),io(`click`,function(){let x=Ur$1(f),v=x.$implicit,S=x.$index,V=so(),F=T0(1);return Hr$1(V._handleClick(v,F,S))})(`cdkFocusChange`,function(x){let v=Ur$1(f).$index,S=so();return Hr$1(S._tabFocusChanged(x,v))}),oo(2,`span`,8)(3,`div`,9),Jr(4,`span`,10)(5,`span`,11),ir$1(6,r,1,1,null,12)(7,c,1,1),pi$1()()()}if(p&2){let f=g.$implicit,y=g.$index,x=T0(1),v=so();ao(f.labelClass),qe$1(`mdc-tab--active`,v.selectedIndex===y),Ll(`id`,v._getTabLabelId(f,y))(`disabled`,f.disabled)(`fitInkBarToContent`,v.fitInkBarToContent),ot(`tabIndex`,v._getTabIndex(y))(`aria-posinset`,y+1)(`aria-setsize`,v._tabs.length)(`aria-controls`,v._getTabContentId(y))(`aria-selected`,v.selectedIndex===y)(`aria-label`,f.ariaLabel||null)(`aria-labelledby`,!f.ariaLabel&&f.ariaLabelledby?f.ariaLabelledby:null),on$1(3),Ll(`matRippleTrigger`,x)(`matRippleDisabled`,f.disabled||v.disableRipple),on$1(3),sr$2(f.templateLabel?6:7)}}function l(p,g){p&1&&Oe$1(0)}function b(p,g){if(p&1){let f=lh();Jr(0,`mat-tab-body`,13),io(`_onCentered`,function(){Ur$1(f);let x=so();return Hr$1(x._removeTabBodyWrapperHeight())})(`_onCentering`,function(x){Ur$1(f);let v=so();return Hr$1(v._setTabBodyWrapperHeight(x))})(`_beforeCentering`,function(x){Ur$1(f);let v=so();return Hr$1(v._bodyCentered(x))}),pi$1()}if(p&2){let f=g.$implicit,y=g.$index,x=so();ao(f.bodyClass),Ll(`id`,x._getTabContentId(y))(`content`,f.content)(`position`,f.position)(`animationDuration`,x._bodyAnimationDuration)(`preserveContent`,x.preserveContent),ot(`tabindex`,x.contentTabIndex!=null&&x.selectedIndex===y?x.contentTabIndex:null)(`aria-labelledby`,x._getTabLabelId(f,y))(`aria-hidden`,x.selectedIndex!==y)}}return ge$1({type:t,selectors:[[`mat-tab-group`]],contentQueries:function(g,f,y){if(g&1&&Ws$1(y,Fa,5),g&2){let x;ar$1(x=cr$1())&&(f._allTabs=x)}},viewQuery:function(g,f){if(g&1&&Gs$1(e,5)(a,5)(La,5),g&2){let y;ar$1(y=cr$1())&&(f._tabBodyWrapper=y.first),ar$1(y=cr$1())&&(f._tabHeader=y.first),ar$1(y=cr$1())&&(f._tabBodies=y)}},hostAttrs:[1,`mat-mdc-tab-group`],hostVars:13,hostBindings:function(g,f){g&2&&(ot(`mat-align-tabs`,f.alignTabs),ao(`mat-`+(f.color||`primary`)),uh(`--%NS%mat-tab-body-animation-duration`,f._bodyAnimationDuration)(`--%NS%mat-tab-header-animation-duration`,f._headerAnimationDuration),qe$1(`mat-mdc-tab-group-dynamic-height`,f.dynamicHeight)(`mat-mdc-tab-group-inverted-header`,f.headerPosition===`below`)(`mat-mdc-tab-group-stretch-tabs`,f.stretchTabs))},inputs:{color:`color`,fitInkBarToContent:[2,`fitInkBarToContent`,`fitInkBarToContent`,Q],stretchTabs:[2,`mat-stretch-tabs`,`stretchTabs`,Q],alignTabs:[0,`mat-align-tabs`,`alignTabs`],dynamicHeight:[2,`dynamicHeight`,`dynamicHeight`,Q],selectedIndex:[2,`selectedIndex`,`selectedIndex`,Ih],headerPosition:`headerPosition`,animationDuration:`animationDuration`,contentTabIndex:[2,`contentTabIndex`,`contentTabIndex`,Ih],disablePagination:[2,`disablePagination`,`disablePagination`,Q],disableRipple:[2,`disableRipple`,`disableRipple`,Q],preserveContent:[2,`preserveContent`,`preserveContent`,Q],backgroundColor:`backgroundColor`,ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`]},outputs:{selectedIndexChange:`selectedIndexChange`,focusChange:`focusChange`,animationDone:`animationDone`,selectedTabChange:`selectedTabChange`},exportAs:[`matTabGroup`],features:[co([{provide:$o,useExisting:t}])],ngContentSelectors:i,decls:9,vars:8,consts:[[`tabHeader`,``],[`tabBodyWrapper`,``],[`tabNode`,``],[3,`indexFocused`,`selectFocusedIndex`,`selectedIndex`,`disableRipple`,`disablePagination`,`aria-label`,`aria-labelledby`],[`role`,`tab`,`matTabLabelWrapper`,``,`cdkMonitorElementFocus`,``,1,`mdc-tab`,`mat-mdc-tab`,`mat-focus-indicator`,3,`id`,`mdc-tab--active`,`class`,`disabled`,`fitInkBarToContent`],[1,`mat-mdc-tab-body-wrapper`],[`role`,`tabpanel`,3,`id`,`class`,`content`,`position`,`animationDuration`,`preserveContent`],[`role`,`tab`,`matTabLabelWrapper`,``,`cdkMonitorElementFocus`,``,1,`mdc-tab`,`mat-mdc-tab`,`mat-focus-indicator`,3,`click`,`cdkFocusChange`,`id`,`disabled`,`fitInkBarToContent`],[1,`mdc-tab__ripple`],[`mat-ripple`,``,1,`mat-mdc-tab-ripple`,3,`matRippleTrigger`,`matRippleDisabled`],[1,`mdc-tab__content`],[1,`mdc-tab__text-label`],[3,`cdkPortalOutlet`],[`role`,`tabpanel`,3,`_onCentered`,`_onCentering`,`_beforeCentering`,`id`,`content`,`position`,`animationDuration`,`preserveContent`]],template:function(g,f){g&1&&(It(),Jr(0,`mat-tab-header`,3,0),io(`indexFocused`,function(x){return f._focusChanged(x)})(`selectFocusedIndex`,function(x){return f.selectedIndex=x}),_0(2,s,8,17,`div`,4,y0),pi$1(),ir$1(4,l,1,0),Jr(5,`div`,5,1),_0(7,b,1,10,`mat-tab-body`,6,y0),pi$1()),g&2&&(Ll(`selectedIndex`,f.selectedIndex||0)(`disableRipple`,f.disableRipple)(`disablePagination`,f.disablePagination),U_(`aria-label`,f.ariaLabel)(`aria-labelledby`,f.ariaLabelledby),on$1(2),w0(f._tabs),on$1(2),sr$2(f._isServer?4:-1),on$1(),qe$1(`_mat-animation-noopable`,f._bodyAnimationsDisabled()),on$1(2),w0(f._tabs))},dependencies:[qc,zo,Jk,zD,W7,La],styles:[`.mdc-tab {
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
`],encapsulation:2,changeDetection:1})})()}return t})();var Va=class{index;tab};var Go=(()=>{class t{static ɵfac=function(a){return new(a||t)};static ɵmod=ve$1({type:t});static ɵinj=fe$2({imports:[Un$1]})}return t})();var zn=t=>(t.images??[]).filter(n=>n&&!/\.svg($|\?)/i.test(n));var oe=t=>Math.round(t.price*(1-Math.min(Math.max(t.sale??t.discount??0,0),90)/100));function qo(t){let n=t.reduce((e,a)=>Math.max(e,Number(/^seed-(\d+)$/.exec(a.id)?.[1]??0)),0);return`seed-${String(n+1).padStart(3,`0`)}`}var re=t=>`[
${t.map(n=>`  ${JSON.stringify(n)}`).join(`,
`)}
]
`;var Ot=(t=/* @__PURE__ */ new Date)=>`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,`0`)}-${String(t.getDate()).padStart(2,`0`)}`;function Qc(t){if(!(t>900)||t%1e3===900)return t;let n=t-((t-900)%1e3+1e3)%1e3;if(t>=2e4){let e=n-((n-4900)%5e3+5e3)%5e3;if(t-e<=3e3)return e}return n}var jo=t=>t.map(n=>({row:n,from:n.price,to:Qc(n.price)})).filter(n=>n.from!==n.to);function Wo(t,n=Ot()){let e=t.filter(b=>b.sold),a=e.filter(b=>/^\d{4}-\d{2}-\d{2}$/.test(b.soldAt??``)),i=Array.from({length:7},()=>({count:0,value:0}));if(!a.length)return{days:[],best:null,withoutDate:e.length,weekdays:i};let o=/* @__PURE__ */ new Map;for(let b of a){let p=o.get(b.soldAt)??{date:b.soldAt,count:0,value:0};p.count++,p.value+=oe(b),o.set(b.soldAt,p);let g=((/* @__PURE__ */ new Date(`${b.soldAt}T00:00:00Z`)).getUTCDay()+6)%7;i[g].count++,i[g].value+=oe(b)}let r=[...o.keys()].sort(),c=r[r.length-1]>n?r[r.length-1]:n,s=[];for(let b=/* @__PURE__ */ new Date(`${r[0]}T00:00:00Z`);b.toISOString().slice(0,10)<=c;b.setUTCDate(b.getUTCDate()+1)){let p=b.toISOString().slice(0,10);s.push(o.get(p)??{date:p,count:0,value:0})}return{days:s,best:s.reduce((b,p)=>p.count>b.count?p:b),withoutDate:e.length-a.length,weekdays:i}}function Qo(t,n=Ot().slice(0,7)){let e=t.filter(r=>!r.sold),a=t.filter(r=>r.sold),i=r=>r.reduce((c,s)=>c+oe(s),0),o=r=>{let c=/* @__PURE__ */ new Map;for(let s of t){let l=s[r]||`Sin colección`,b=c.get(l)??{name:l,available:0,sold:0};b[s.sold?`sold`:`available`]++,c.set(l,b)}return[...c.values()].sort((s,l)=>l.available+l.sold-(s.available+s.sold)).slice(0,8)};return{total:t.length,available:e.length,sold:a.length,availableValue:i(e),soldValue:i(a),soldThisMonth:a.filter(r=>r.soldAt?.startsWith(n)).length,withoutPhoto:t.filter(r=>!zn(r).length).length,categories:o(`category`),collections:o(`collection`)}}var Uo=864e5;var Uc=t=>t.toISOString().slice(0,10);var $n=t=>/* @__PURE__ */ new Date(`${t}T00:00:00Z`);var ie=(t,n)=>Uc(new Date($n(t).getTime()+n*Uo));var Xc=t=>($n(t).getUTCDay()+6)%7;var Fn=t=>ie(t,-Xc(t));var Yc=t=>/^\d{4}-\d{2}-\d{2}$/.test(t.soldAt??``);function Hn(t){let n=/* @__PURE__ */ new Map;for(let e of t){if(!e.sold||!Yc(e))continue;let a=n.get(e.soldAt)??{date:e.soldAt,count:0,value:0};a.count++,a.value+=oe(e),n.set(e.soldAt,a)}return n}function Xo(t,n,e=Ot()){return Array.from({length:n},(a,i)=>{let o=ie(e,i-n+1);return t.get(o)??{date:o,count:0,value:0}})}function Yo(t,n=Ot()){let e=Hn(t);if(!e.size)return[];let a=/* @__PURE__ */ new Map;for(let i=Fn([...e.keys()].sort()[0]);i<=Fn(n);i=ie(i,7))a.set(i,{start:i,count:0,value:0});for(let i of e.values()){let o=a.get(Fn(i.date));o&&(o.count+=i.count,o.value+=i.value)}return[...a.values()]}function Zo(t){let n=0,e=0;return t.map(a=>({date:a.date,count:n+=a.count,value:e+=a.value}))}function Ko(t,n=Ot()){let e=Hn(t),a=(x,v)=>{let S=0,V=0;for(let F=x;F<=v;F=ie(F,1)){let B=e.get(F);B&&(S+=B.count,V+=B.value)}return{count:S,value:V}},i=Fn(n),o=a(i,n),r=a(ie(i,-7),ie(n,-7)),c=a(n,n),s=a(ie(n,-1),ie(n,-1)),l=(x,v)=>F(g({},x),{prevCount:v.count,prevValue:v.value,pct:v.count?Math.round((x.count-v.count)/v.count*100):null}),b=t.filter(x=>x.sold),p=[...e.keys()].sort()[0],g$1=p?Math.max(1,Math.round(($n(n).getTime()-$n(p).getTime())/Uo)+1):0,f=[...e.values()].reduce((x,v)=>x+v.count,0),y=b.reduce((x,v)=>x+oe(v),0);return{today:l(c,s),week:l(o,r),perDay:g$1?f/g$1:0,ticket:b.length?Math.round(y/b.length):0}}function $a(t,n,e){let a=/* @__PURE__ */ new Map;for(let i of t){if(!i.sold)continue;let o=i[n]||e,r=a.get(o)??{name:o,count:0,value:0};r.count++,r.value+=oe(i),a.set(o,r)}return[...a.values()].sort((i,o)=>o.count-i.count||o.value-i.value)}var Zc=(t,n)=>n.y;function Kc(t,n){if(t&1&&(Vc$1(),sn$1(0,`line`,4),gt(1,`text`,5),K0(2),St()),t&2){let e=n.$implicit,a=so();ot(`x1`,a.PAD.l)(`x2`,a.W-a.PAD.r)(`y1`,e.y)(`y2`,e.y),on$1(),ot(`x`,a.PAD.l-6)(`y`,e.y+4),on$1(),J_(e.label)}}function Jc(t,n){if(t&1&&(Vc$1(),sn$1(0,`path`,9)),t&2){let e=so(),a=e.$implicit,i=e.$index,o=so();qe$1(`on`,o.hover()===i),ot(`d`,a.path)}}function tl(t,n){if(t&1&&(Vc$1(),gt(0,`text`,7),K0(1),St()),t&2){let e=so().$implicit,a=so();ot(`x`,e.cx)(`y`,a.H-8),on$1(),J_(e.label)}}function el(t,n){if(t&1){let e=lh();ir$1(0,Jc,1,3,`path`,6),ir$1(1,tl,2,3,`text`,7),Vc$1(),gt(2,`rect`,8),Bl$1(`pointerenter`,function(){let i=Ur$1(e).$index,o=so();return Hr$1(o.hover.set(i))})(`click`,function(){let i=Ur$1(e).$index,o=so();return Hr$1(o.hover.set(i))}),St()}if(t&2){let e=n.$implicit,a=so();sr$2(e.path?0:-1),on$1(),sr$2(e.tick?1:-1),on$1(),ot(`x`,e.slotX)(`y`,0)(`width`,e.slot)(`height`,a.H-a.PAD.b)}}function nl(t,n){if(t&1&&(Vc$1(),gt(0,`text`,2),K0(1),St()),t&2){let e=n;ot(`x`,e.x)(`y`,e.y),on$1(),J_(e.text)}}function al(t,n){if(t&1&&(gt(0,`div`,10),K0(1),St()),t&2){let e=n;uh(`left`,e.left,`%`)(`top`,e.top,`%`),on$1(),J_(e.text)}}function il(t,n){if(t&1&&(gt(0,`tr`)(1,`th`,11),K0(2),St(),gt(3,`td`),K0(4),St()()),t&2){let e=n.$implicit;on$1(2),J_(e.long),on$1(2),J_(e.text)}}var za=640;var Ha=240;var Ht={l:48,r:8,t:26,b:28};var Gn=class t{W=za;H=Ha;PAD=Ht;bars=lo.required();best=lo(-1);format=lo(n=>String(n));alt=lo(`Gráfica de barras`);hover=H(-1);geo=vt(()=>{let n=this.bars(),e=ol(Math.max(1,...n.map(g=>g.value))),a=Ha-Ht.t-Ht.b,i=(za-Ht.l-Ht.r)/Math.max(n.length,1),o=Math.max(2,Math.min(28,i*.7)),r=Math.ceil(n.length/7),c=g=>Ht.t+a-g/e*a,s=n.map((g,f)=>{let y=Ht.l+i*(f+.5),x=g.value/e*a,v=Math.min(4,o/2,x),S=y-o/2,V=Ht.t+a;return{path:g.value>0?`M${S},${V}V${V-x+v}a${v},${v} 0 0 1 ${v},${-v}h${o-2*v}a${v},${v} 0 0 1 ${v},${v}V${V}Z`:``,top:g.value>0?c(g.value):Ht.t+a,cx:y,slotX:Ht.l+i*f,slot:i,label:g.label,tick:f%r===0}}),l=this.best(),b=l>=0&&n[l]?.value>0?{x:s[l].cx,y:c(n[l].value)-6,text:this.format()(n[l].value)}:null;return{bars:s,ticks:[0,1,2,3,4].map(g=>({y:c(e/4*g),label:this.format()(e/4*g)})),best:b}});tip=vt(()=>{let n=this.hover(),e=this.bars()[n];if(!e)return null;let a=this.geo().bars[n].cx;return{text:`${e.long}: ${e.text}`,top:Math.max((this.geo().bars[n].top-44)/Ha*100,0),left:Math.min(Math.max(a/za*100,16),84)}});static ɵfac=function(e){return new(e||t)};static ɵcmp=ge$1({type:t,selectors:[[`app-bars`]],inputs:{bars:[1,`bars`],best:[1,`best`],format:[1,`format`],alt:[1,`alt`]},decls:15,vars:4,consts:[[3,`mouseleave`],[`role`,`img`],[`text-anchor`,`middle`,1,`best`],[`role`,`status`,1,`tip`,3,`left`,`top`],[1,`grid`],[`text-anchor`,`end`,1,`axis`],[1,`bar`,3,`on`],[`text-anchor`,`middle`,1,`axis`],[1,`hit`,3,`pointerenter`,`click`],[1,`bar`],[`role`,`status`,1,`tip`],[`scope`,`row`]],template:function(e,a){if(e&1&&(gt(0,`figure`,0),Bl$1(`mouseleave`,function(){return a.hover.set(-1)}),Vc$1(),gt(1,`svg`,1),_0(2,Kc,3,7,null,null,Zc),_0(4,el,3,6,null,null,b0),ir$1(6,nl,2,3,`text`,2),St(),ir$1(7,al,2,5,`div`,3),Sv(),gt(8,`details`)(9,`summary`),K0(10,`Ver como tabla`),St(),gt(11,`table`)(12,`tbody`),_0(13,il,5,2,`tr`,null,b0),St()()()()),e&2){let i,o;on$1(),ot(`viewBox`,`0 0 `+a.W+` `+a.H)(`aria-label`,a.alt()),on$1(),w0(a.geo().ticks),on$1(2),w0(a.geo().bars),on$1(2),sr$2((i=a.geo().best)?6:-1,i),on$1(),sr$2((o=a.tip())?7:-1,o),on$1(6),w0(a.bars())}},styles:[`figure[_ngcontent-%COMP%]{position:relative;margin:0}svg[_ngcontent-%COMP%]{display:block;width:100%;height:auto;touch-action:pan-y}.grid[_ngcontent-%COMP%]{stroke:var(--%NS%line);stroke-width:1}.axis[_ngcontent-%COMP%]{fill:var(--%NS%muted);font:11px var(--%NS%font-body)}.bar[_ngcontent-%COMP%]{fill:var(--%NS%brand);transition:opacity .15s}.bar.on[_ngcontent-%COMP%]{filter:brightness(.85)}.best[_ngcontent-%COMP%]{fill:var(--%NS%ink);font:700 12px var(--%NS%font-body)}.hit[_ngcontent-%COMP%]{fill:transparent;cursor:default}.tip[_ngcontent-%COMP%]{position:absolute;transform:translate(-50%);pointer-events:none;white-space:nowrap;padding:6px 10px;border-radius:10px;background:var(--%NS%ink);color:var(--%NS%bg);font-size:.85rem;box-shadow:0 6px 18px #00000040}details[_ngcontent-%COMP%]{margin-top:8px;color:var(--%NS%muted);font-size:.9rem}summary[_ngcontent-%COMP%]{cursor:pointer;padding:6px 0}table[_ngcontent-%COMP%]{border-collapse:collapse;width:100%;max-height:240px;display:block;overflow:auto}th[_ngcontent-%COMP%], td[_ngcontent-%COMP%]{text-align:left;padding:4px 12px 4px 0;border-bottom:1px solid var(--%NS%line);font-weight:400;color:var(--%NS%ink)}@media(prefers-reduced-motion:reduce){.bar[_ngcontent-%COMP%]{transition:none}}`]})};function ol(t){if(t<=40)return Math.ceil(t/4)*4;let n=10**Math.floor(Math.log10(t));for(let e of[1,2,4,8,10])if(e*n>=t)return e*n;return 10*n}var en=Math.PI;var Ga=2*en;var ge=1e-6;var rl=Ga-ge;function Jo(t){this._+=t[0];for(let n=1,e=t.length;n<e;++n)this._+=arguments[n]+t[n]}function cl(t){let n=Math.floor(t);if(!(n>=0))throw new Error(`invalid digits: ${t}`);if(n>15)return Jo;let e=10**n;return function(a){this._+=a[0];for(let i=1,o=a.length;i<o;++i)this._+=Math.round(arguments[i]*e)/e+a[i]}}function tr(t,n,e,a){return t===e&&n===a}function ll(t){let n=Math.floor(t);if(!(n<=15))return tr;let e=10**n,a=function(i){return Math.round(i*e)};return function(i,o,r,c){return a(i)===a(r)&&a(o)===a(c)}}var Re=class{constructor(n){this._x0=this._y0=this._x1=this._y1=null,this._=``,this._append=n==null?Jo:cl(n),this._equal=n==null?tr:ll(n)}moveTo(n,e){this._append`M${this._x0=this._x1=+n},${this._y0=this._y1=+e}`}closePath(){this._x1!==null&&(this._x1=this._x0,this._y1=this._y0,this._append`Z`)}lineTo(n,e){this._append`L${this._x1=+n},${this._y1=+e}`}quadraticCurveTo(n,e,a,i){this._append`Q${+n},${+e},${this._x1=+a},${this._y1=+i}`}bezierCurveTo(n,e,a,i,o,r){this._append`C${+n},${+e},${+a},${+i},${this._x1=+o},${this._y1=+r}`}arcTo(n,e,a,i,o){if(n=+n,e=+e,a=+a,i=+i,o=+o,o<0)throw new Error(`negative radius: ${o}`);let r=this._x1,c=this._y1,s=a-n,l=i-e,b=r-n,p=c-e,g=b*b+p*p;if(this._x1===null)this._append`M${this._x1=n},${this._y1=e}`;else if(g>ge)if(!(Math.abs(p*s-l*b)>ge)||!o)this._append`L${this._x1=n},${this._y1=e}`;else{let f=a-r,y=i-c,x=s*s+l*l,v=f*f+y*y,S=Math.sqrt(x),V=Math.sqrt(g),F=o*Math.tan((en-Math.acos((x+g-v)/(2*S*V)))/2),B=F/V,Z=F/S;Math.abs(B-1)>ge&&this._append`L${n+B*b},${e+B*p}`,this._append`A${o},${o},0,0,${+(p*f>b*y)},${this._x1=n+Z*s},${this._y1=e+Z*l}`}}arc(n,e,a,i,o,r){if(n=+n,e=+e,a=+a,r=!!r,a<0)throw new Error(`negative radius: ${a}`);let c=a*Math.cos(i),s=a*Math.sin(i),l=n+c,b=e+s,p=1^r,g=r?i-o:o-i;if(this._x1===null?this._append`M${l},${b}`:(Math.abs(this._x1-l)>ge||Math.abs(this._y1-b)>ge)&&this._append`L${l},${b}`,!!a){if(g<0&&(g=g%Ga+Ga),g>rl)this._append`A${a},${a},0,1,${p},${n-c},${e-s}A${a},${a},0,1,${p},${this._x1=l},${this._y1=b}`;else if(g>ge){let f=n+a*Math.cos(o),y=e+a*Math.sin(o);if(g>=en&&this._equal(l,b,f,y)){g/=2;let x=i+g;this._append`A${a},${a},0,${+(g>=en)},${p},${n+a*Math.cos(x)},${e+a*Math.sin(x)}`}this._append`A${a},${a},0,${+(g>=en)},${p},${this._x1=f},${this._y1=y}`}}}rect(n,e,a,i){this._append`M${this._x0=this._x1=+n},${this._y0=this._y1=+e}h${a=+a}v${+i}h${-a}Z`}toString(){return this._}};function sl(){return new Re}sl.prototype=Re.prototype;function z(t){return function(){return t}}var er=Math.abs;var ct=Math.atan2;var ce=Math.cos;var dl=Math.max;var qa=Math.min;var wt=Math.sin;var Et=Math.sqrt;var lt=1e-12;var fe=Math.PI;var jn=fe/2;var Oe=2*fe;function ml(t){return t>1?0:t<-1?fe:Math.acos(t)}function nr(t){return t>=1?jn:t<=-1?-jn:Math.asin(t)}function Wa(t){let n=3;return t.digits=function(e){if(!arguments.length)return n;if(e==null)n=null;else{let a=Math.floor(e);if(!(a>=0))throw new RangeError(`invalid digits: ${e}`);n=a}return t},()=>new Re(n)}function ul(t){return t.innerRadius}function bl(t){return t.outerRadius}function pl(t){return t.startAngle}function hl(t){return t.endAngle}function gl(t){return t&&t.padAngle}function fl(t,n,e,a,i,o,r,c){var s=e-t,l=a-n,b=r-i,p=c-o,g=p*s-b*l;if(!(g*g<lt))return g=(b*(n-o)-p*(t-i))/g,[t+g*s,n+g*l]}function qn(t,n,e,a,i,o,r){var c=t-e,s=n-a,l=(r?o:-o)/Et(c*c+s*s),b=l*s,p=-l*c,g=t+b,f=n+p,y=e+b,x=a+p,v=(g+y)/2,S=(f+x)/2,V=y-g,F=x-f,B=V*V+F*F,Z=i-o,U=g*x-y*f,it=(F<0?-1:1)*Et(dl(0,Z*Z*B-U*U)),vt=(U*F-V*it)/B,ht=(-U*V-F*it)/B,mt=(U*F+V*it)/B,ut=(-U*V+F*it)/B,P=vt-v,N=ht-S,L=mt-v,gt=ut-S;return P*P+N*N>L*L+gt*gt&&(vt=mt,ht=ut),{cx:vt,cy:ht,x01:-b,y01:-p,x11:vt*(i/Z-1),y11:ht*(i/Z-1)}}function cr(){var t=ul,n=bl,e=z(0),a=null,i=pl,o=hl,r=gl,c=null,s=Wa(l);function l(){var b,p,g=+t.apply(this,arguments),f=+n.apply(this,arguments),y=i.apply(this,arguments)-jn,x=o.apply(this,arguments)-jn,v=er(x-y),S=x>y;if(c||(c=b=s()),f<g&&(p=f,f=g,g=p),!(f>lt))c.moveTo(0,0);else if(v>Oe-lt)c.moveTo(f*ce(y),f*wt(y)),c.arc(0,0,f,y,x,!S),g>lt&&(c.moveTo(g*ce(x),g*wt(x)),c.arc(0,0,g,x,y,S));else{var V=y,F=x,B=y,Z=x,U=v,it=v,vt=r.apply(this,arguments)/2,ht=vt>lt&&(a?+a.apply(this,arguments):Et(g*g+f*f)),mt=qa(er(f-g)/2,+e.apply(this,arguments)),ut=mt,P=mt,N,L;if(ht>lt){var gt=nr(ht/g*wt(vt)),de=nr(ht/f*wt(vt));(U-=gt*2)>lt?(gt*=S?1:-1,B+=gt,Z-=gt):(U=0,B=Z=(y+x)/2),(it-=de*2)>lt?(de*=S?1:-1,V+=de,F-=de):(it=0,V=F=(y+x)/2)}var It=f*ce(V),Pt=f*wt(V),jt=g*ce(Z),ft=g*wt(Z);if(mt>lt){var bn=f*ce(F),pn=f*wt(F),fa=g*ce(B),_a=g*wt(B),Wt;if(v<fe)if(Wt=fl(It,Pt,fa,_a,bn,pn,jt,ft)){var xa=It-Wt[0],ya=Pt-Wt[1],va=bn-Wt[0],ka=pn-Wt[1],Ni=1/wt(ml((xa*va+ya*ka)/(Et(xa*xa+ya*ya)*Et(va*va+ka*ka)))/2),Ei=Et(Wt[0]*Wt[0]+Wt[1]*Wt[1]);ut=qa(mt,(g-Ei)/(Ni-1)),P=qa(mt,(f-Ei)/(Ni+1))}else ut=P=0}it>lt?P>lt?(N=qn(fa,_a,It,Pt,f,P,S),L=qn(bn,pn,jt,ft,f,P,S),c.moveTo(N.cx+N.x01,N.cy+N.y01),P<mt?c.arc(N.cx,N.cy,P,ct(N.y01,N.x01),ct(L.y01,L.x01),!S):(c.arc(N.cx,N.cy,P,ct(N.y01,N.x01),ct(N.y11,N.x11),!S),c.arc(0,0,f,ct(N.cy+N.y11,N.cx+N.x11),ct(L.cy+L.y11,L.cx+L.x11),!S),c.arc(L.cx,L.cy,P,ct(L.y11,L.x11),ct(L.y01,L.x01),!S))):(c.moveTo(It,Pt),c.arc(0,0,f,V,F,!S)):c.moveTo(It,Pt),!(g>lt)||!(U>lt)?c.lineTo(jt,ft):ut>lt?(N=qn(jt,ft,bn,pn,g,-ut,S),L=qn(It,Pt,fa,_a,g,-ut,S),c.lineTo(N.cx+N.x01,N.cy+N.y01),ut<mt?c.arc(N.cx,N.cy,ut,ct(N.y01,N.x01),ct(L.y01,L.x01),!S):(c.arc(N.cx,N.cy,ut,ct(N.y01,N.x01),ct(N.y11,N.x11),!S),c.arc(0,0,g,ct(N.cy+N.y11,N.cx+N.x11),ct(L.cy+L.y11,L.cx+L.x11),S),c.arc(L.cx,L.cy,ut,ct(L.y11,L.x11),ct(L.y01,L.x01),!S))):c.arc(0,0,g,Z,B,S)}if(c.closePath(),b)return c=null,b+``||null}return l.centroid=function(){var b=(+t.apply(this,arguments)+ +n.apply(this,arguments))/2,p=(+i.apply(this,arguments)+ +o.apply(this,arguments))/2-fe/2;return[ce(p)*b,wt(p)*b]},l.innerRadius=function(b){return arguments.length?(t=typeof b==`function`?b:z(+b),l):t},l.outerRadius=function(b){return arguments.length?(n=typeof b==`function`?b:z(+b),l):n},l.cornerRadius=function(b){return arguments.length?(e=typeof b==`function`?b:z(+b),l):e},l.padRadius=function(b){return arguments.length?(a=b==null?null:typeof b==`function`?b:z(+b),l):a},l.startAngle=function(b){return arguments.length?(i=typeof b==`function`?b:z(+b),l):i},l.endAngle=function(b){return arguments.length?(o=typeof b==`function`?b:z(+b),l):o},l.padAngle=function(b){return arguments.length?(r=typeof b==`function`?b:z(+b),l):r},l.context=function(b){return arguments.length?(c=b??null,l):c},l}Array.prototype.slice;function Qa(t){return typeof t==`object`&&`length`in t?t:Array.from(t)}function lr(t){this._context=t}lr.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._point=0},lineEnd:function(){(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(t,n){switch(t=+t,n=+n,this._point){case 0:this._point=1,this._line?this._context.lineTo(t,n):this._context.moveTo(t,n);break;case 1:this._point=2;default:this._context.lineTo(t,n)}}};function Ua(t){return new lr(t)}function sr(t){return t[0]}function dr(t){return t[1]}function Xa(t,n){var e=z(!0),a=null,i=Ua,o=null,r=Wa(c);t=typeof t==`function`?t:t===void 0?sr:z(t),n=typeof n==`function`?n:n===void 0?dr:z(n);function c(s){var l,b=(s=Qa(s)).length,p,g=!1,f;for(a??(o=i(f=r())),l=0;l<=b;++l)!(l<b&&e(p=s[l],l,s))===g&&((g=!g)?o.lineStart():o.lineEnd()),g&&o.point(+t(p,l,s),+n(p,l,s));if(f)return o=null,f+``||null}return c.x=function(s){return arguments.length?(t=typeof s==`function`?s:z(+s),c):t},c.y=function(s){return arguments.length?(n=typeof s==`function`?s:z(+s),c):n},c.defined=function(s){return arguments.length?(e=typeof s==`function`?s:z(!!s),c):e},c.curve=function(s){return arguments.length?(i=s,a!=null&&(o=i(a)),c):i},c.context=function(s){return arguments.length?(s==null?a=o=null:o=i(a=s),c):a},c}function mr(t,n,e){var a=null,i=z(!0),o=null,r=Ua,c=null,s=Wa(l);t=typeof t==`function`?t:t===void 0?sr:z(+t),n=typeof n==`function`?n:z(n===void 0?0:+n),e=typeof e==`function`?e:e===void 0?dr:z(+e);function l(p){var g,f,y,x=(p=Qa(p)).length,v,S=!1,V,F=new Array(x),B=new Array(x);for(o??(c=r(V=s())),g=0;g<=x;++g){if(!(g<x&&i(v=p[g],g,p))===S)if(S=!S)f=g,c.areaStart(),c.lineStart();else{for(c.lineEnd(),c.lineStart(),y=g-1;y>=f;--y)c.point(F[y],B[y]);c.lineEnd(),c.areaEnd()}S&&(F[g]=+t(v,g,p),B[g]=+n(v,g,p),c.point(a?+a(v,g,p):F[g],e?+e(v,g,p):B[g]))}if(V)return c=null,V+``||null}function b(){return Xa().defined(i).curve(r).context(o)}return l.x=function(p){return arguments.length?(t=typeof p==`function`?p:z(+p),a=null,l):t},l.x0=function(p){return arguments.length?(t=typeof p==`function`?p:z(+p),l):t},l.x1=function(p){return arguments.length?(a=p==null?null:typeof p==`function`?p:z(+p),l):a},l.y=function(p){return arguments.length?(n=typeof p==`function`?p:z(+p),e=null,l):n},l.y0=function(p){return arguments.length?(n=typeof p==`function`?p:z(+p),l):n},l.y1=function(p){return arguments.length?(e=p==null?null:typeof p==`function`?p:z(+p),l):e},l.lineX0=l.lineY0=function(){return b().x(t).y(n)},l.lineY1=function(){return b().x(t).y(e)},l.lineX1=function(){return b().x(a).y(n)},l.defined=function(p){return arguments.length?(i=typeof p==`function`?p:z(!!p),l):i},l.curve=function(p){return arguments.length?(r=p,o!=null&&(c=r(o)),l):r},l.context=function(p){return arguments.length?(p==null?o=c=null:c=r(o=p),l):o},l}function _l(t,n){return n<t?-1:n>t?1:n>=t?0:NaN}function xl(t){return t}function ur(){var t=xl,n=_l,e=null,a=z(0),i=z(Oe),o=z(0);function r(c){var s,l=(c=Qa(c)).length,b,p,g=0,f=new Array(l),y=new Array(l),x=+a.apply(this,arguments),v=Math.min(Oe,Math.max(-Oe,i.apply(this,arguments)-x)),S,V=Math.min(Math.abs(v)/l,o.apply(this,arguments)),F=V*(v<0?-1:1),B;for(s=0;s<l;++s)(B=y[f[s]=s]=+t(c[s],s,c))>0&&(g+=B);for(n!=null?f.sort(function(Z,U){return n(y[Z],y[U])}):e!=null&&f.sort(function(Z,U){return e(c[Z],c[U])}),s=0,p=g?(v-l*F)/g:0;s<l;++s,x=S)b=f[s],B=y[b],S=x+(B>0?B*p:0)+F,y[b]={data:c[b],index:s,value:B,startAngle:x,endAngle:S,padAngle:V};return y}return r.value=function(c){return arguments.length?(t=typeof c==`function`?c:z(+c),r):t},r.sortValues=function(c){return arguments.length?(n=c,e=null,r):n},r.sort=function(c){return arguments.length?(e=c,n=null,r):e},r.startAngle=function(c){return arguments.length?(a=typeof c==`function`?c:z(+c),r):a},r.endAngle=function(c){return arguments.length?(i=typeof c==`function`?c:z(+c),r):i},r.padAngle=function(c){return arguments.length?(o=typeof c==`function`?c:z(+c),r):o},r}yl(Ua);function br(t){this._curve=t}br.prototype={areaStart:function(){this._curve.areaStart()},areaEnd:function(){this._curve.areaEnd()},lineStart:function(){this._curve.lineStart()},lineEnd:function(){this._curve.lineEnd()},point:function(t,n){this._curve.point(n*Math.sin(t),n*-Math.cos(t))}};function yl(t){function n(e){return new br(t(e))}return n._curve=t,n}Et(3);Et(1/3)*2;var pr=wt(fe/10)/wt(7*fe/10);wt(Oe/10)*pr;-ce(Oe/10)*pr;Et(3);Et(3);Et(3)/2;(1/Et(12)/2+1)*3;function le(){}function Wn(t,n,e){t._context.bezierCurveTo((2*t._x0+t._x1)/3,(2*t._y0+t._y1)/3,(t._x0+2*t._x1)/3,(t._y0+2*t._y1)/3,(t._x0+4*t._x1+n)/6,(t._y0+4*t._y1+e)/6)}function Ya(t){this._context=t}Ya.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._y0=this._y1=NaN,this._point=0},lineEnd:function(){switch(this._point){case 3:Wn(this,this._x1,this._y1);case 2:this._context.lineTo(this._x1,this._y1)}(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(t,n){switch(t=+t,n=+n,this._point){case 0:this._point=1,this._line?this._context.lineTo(t,n):this._context.moveTo(t,n);break;case 1:this._point=2;break;case 2:this._point=3,this._context.lineTo((5*this._x0+this._x1)/6,(5*this._y0+this._y1)/6);default:Wn(this,t,n)}this._x0=this._x1,this._x1=t,this._y0=this._y1,this._y1=n}};function wl(t){this._context=t}wl.prototype={areaStart:le,areaEnd:le,lineStart:function(){this._x0=this._x1=this._x2=this._x3=this._x4=this._y0=this._y1=this._y2=this._y3=this._y4=NaN,this._point=0},lineEnd:function(){switch(this._point){case 1:this._context.moveTo(this._x2,this._y2),this._context.closePath();break;case 2:this._context.moveTo((this._x2+2*this._x3)/3,(this._y2+2*this._y3)/3),this._context.lineTo((this._x3+2*this._x2)/3,(this._y3+2*this._y2)/3),this._context.closePath();break;case 3:this.point(this._x2,this._y2),this.point(this._x3,this._y3),this.point(this._x4,this._y4)}},point:function(t,n){switch(t=+t,n=+n,this._point){case 0:this._point=1,this._x2=t,this._y2=n;break;case 1:this._point=2,this._x3=t,this._y3=n;break;case 2:this._point=3,this._x4=t,this._y4=n,this._context.moveTo((this._x0+4*this._x1+t)/6,(this._y0+4*this._y1+n)/6);break;default:Wn(this,t,n)}this._x0=this._x1,this._x1=t,this._y0=this._y1,this._y1=n}};function Cl(t){this._context=t}Cl.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._y0=this._y1=NaN,this._point=0},lineEnd:function(){(this._line||this._line!==0&&this._point===3)&&this._context.closePath(),this._line=1-this._line},point:function(t,n){switch(t=+t,n=+n,this._point){case 0:this._point=1;break;case 1:this._point=2;break;case 2:this._point=3;var e=(this._x0+4*this._x1+t)/6,a=(this._y0+4*this._y1+n)/6;this._line?this._context.lineTo(e,a):this._context.moveTo(e,a);break;case 3:this._point=4;default:Wn(this,t,n)}this._x0=this._x1,this._x1=t,this._y0=this._y1,this._y1=n}};function hr(t,n){this._basis=new Ya(t),this._beta=n}hr.prototype={lineStart:function(){this._x=[],this._y=[],this._basis.lineStart()},lineEnd:function(){var t=this._x,n=this._y,e=t.length-1;if(e>0)for(var a=t[0],i=n[0],o=t[e]-a,r=n[e]-i,c=-1,s;++c<=e;)s=c/e,this._basis.point(this._beta*t[c]+(1-this._beta)*(a+s*o),this._beta*n[c]+(1-this._beta)*(i+s*r));this._x=this._y=null,this._basis.lineEnd()},point:function(t,n){this._x.push(+t),this._y.push(+n)}};(function t(n){function e(a){return n===1?new Ya(a):new hr(a,n)}return e.beta=function(a){return t(+a)},e})(.85);function Qn(t,n,e){t._context.bezierCurveTo(t._x1+t._k*(t._x2-t._x0),t._y1+t._k*(t._y2-t._y0),t._x2+t._k*(t._x1-n),t._y2+t._k*(t._y1-e),t._x2,t._y2)}function Za(t,n){this._context=t,this._k=(1-n)/6}Za.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._x2=this._y0=this._y1=this._y2=NaN,this._point=0},lineEnd:function(){switch(this._point){case 2:this._context.lineTo(this._x2,this._y2);break;case 3:Qn(this,this._x1,this._y1)}(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(t,n){switch(t=+t,n=+n,this._point){case 0:this._point=1,this._line?this._context.lineTo(t,n):this._context.moveTo(t,n);break;case 1:this._point=2,this._x1=t,this._y1=n;break;case 2:this._point=3;default:Qn(this,t,n)}this._x0=this._x1,this._x1=this._x2,this._x2=t,this._y0=this._y1,this._y1=this._y2,this._y2=n}};(function t(n){function e(a){return new Za(a,n)}return e.tension=function(a){return t(+a)},e})(0);function Ka(t,n){this._context=t,this._k=(1-n)/6}Ka.prototype={areaStart:le,areaEnd:le,lineStart:function(){this._x0=this._x1=this._x2=this._x3=this._x4=this._x5=this._y0=this._y1=this._y2=this._y3=this._y4=this._y5=NaN,this._point=0},lineEnd:function(){switch(this._point){case 1:this._context.moveTo(this._x3,this._y3),this._context.closePath();break;case 2:this._context.lineTo(this._x3,this._y3),this._context.closePath();break;case 3:this.point(this._x3,this._y3),this.point(this._x4,this._y4),this.point(this._x5,this._y5)}},point:function(t,n){switch(t=+t,n=+n,this._point){case 0:this._point=1,this._x3=t,this._y3=n;break;case 1:this._point=2,this._context.moveTo(this._x4=t,this._y4=n);break;case 2:this._point=3,this._x5=t,this._y5=n;break;default:Qn(this,t,n)}this._x0=this._x1,this._x1=this._x2,this._x2=t,this._y0=this._y1,this._y1=this._y2,this._y2=n}};(function t(n){function e(a){return new Ka(a,n)}return e.tension=function(a){return t(+a)},e})(0);function Ja(t,n){this._context=t,this._k=(1-n)/6}Ja.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._x2=this._y0=this._y1=this._y2=NaN,this._point=0},lineEnd:function(){(this._line||this._line!==0&&this._point===3)&&this._context.closePath(),this._line=1-this._line},point:function(t,n){switch(t=+t,n=+n,this._point){case 0:this._point=1;break;case 1:this._point=2;break;case 2:this._point=3,this._line?this._context.lineTo(this._x2,this._y2):this._context.moveTo(this._x2,this._y2);break;case 3:this._point=4;default:Qn(this,t,n)}this._x0=this._x1,this._x1=this._x2,this._x2=t,this._y0=this._y1,this._y1=this._y2,this._y2=n}};(function t(n){function e(a){return new Ja(a,n)}return e.tension=function(a){return t(+a)},e})(0);function ti(t,n,e){var a=t._x1,i=t._y1,o=t._x2,r=t._y2;if(t._l01_a>lt){var c=2*t._l01_2a+3*t._l01_a*t._l12_a+t._l12_2a,s=3*t._l01_a*(t._l01_a+t._l12_a);a=(a*c-t._x0*t._l12_2a+t._x2*t._l01_2a)/s,i=(i*c-t._y0*t._l12_2a+t._y2*t._l01_2a)/s}if(t._l23_a>lt){var l=2*t._l23_2a+3*t._l23_a*t._l12_a+t._l12_2a,b=3*t._l23_a*(t._l23_a+t._l12_a);o=(o*l+t._x1*t._l23_2a-n*t._l12_2a)/b,r=(r*l+t._y1*t._l23_2a-e*t._l12_2a)/b}t._context.bezierCurveTo(a,i,o,r,t._x2,t._y2)}function gr(t,n){this._context=t,this._alpha=n}gr.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._x2=this._y0=this._y1=this._y2=NaN,this._l01_a=this._l12_a=this._l23_a=this._l01_2a=this._l12_2a=this._l23_2a=this._point=0},lineEnd:function(){switch(this._point){case 2:this._context.lineTo(this._x2,this._y2);break;case 3:this.point(this._x2,this._y2)}(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(t,n){if(t=+t,n=+n,this._point){var e=this._x2-t,a=this._y2-n;this._l23_a=Math.sqrt(this._l23_2a=Math.pow(e*e+a*a,this._alpha))}switch(this._point){case 0:this._point=1,this._line?this._context.lineTo(t,n):this._context.moveTo(t,n);break;case 1:this._point=2;break;case 2:this._point=3;default:ti(this,t,n)}this._l01_a=this._l12_a,this._l12_a=this._l23_a,this._l01_2a=this._l12_2a,this._l12_2a=this._l23_2a,this._x0=this._x1,this._x1=this._x2,this._x2=t,this._y0=this._y1,this._y1=this._y2,this._y2=n}};(function t(n){function e(a){return n?new gr(a,n):new Za(a,0)}return e.alpha=function(a){return t(+a)},e})(.5);function fr(t,n){this._context=t,this._alpha=n}fr.prototype={areaStart:le,areaEnd:le,lineStart:function(){this._x0=this._x1=this._x2=this._x3=this._x4=this._x5=this._y0=this._y1=this._y2=this._y3=this._y4=this._y5=NaN,this._l01_a=this._l12_a=this._l23_a=this._l01_2a=this._l12_2a=this._l23_2a=this._point=0},lineEnd:function(){switch(this._point){case 1:this._context.moveTo(this._x3,this._y3),this._context.closePath();break;case 2:this._context.lineTo(this._x3,this._y3),this._context.closePath();break;case 3:this.point(this._x3,this._y3),this.point(this._x4,this._y4),this.point(this._x5,this._y5)}},point:function(t,n){if(t=+t,n=+n,this._point){var e=this._x2-t,a=this._y2-n;this._l23_a=Math.sqrt(this._l23_2a=Math.pow(e*e+a*a,this._alpha))}switch(this._point){case 0:this._point=1,this._x3=t,this._y3=n;break;case 1:this._point=2,this._context.moveTo(this._x4=t,this._y4=n);break;case 2:this._point=3,this._x5=t,this._y5=n;break;default:ti(this,t,n)}this._l01_a=this._l12_a,this._l12_a=this._l23_a,this._l01_2a=this._l12_2a,this._l12_2a=this._l23_2a,this._x0=this._x1,this._x1=this._x2,this._x2=t,this._y0=this._y1,this._y1=this._y2,this._y2=n}};(function t(n){function e(a){return n?new fr(a,n):new Ka(a,0)}return e.alpha=function(a){return t(+a)},e})(.5);function _r(t,n){this._context=t,this._alpha=n}_r.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._x2=this._y0=this._y1=this._y2=NaN,this._l01_a=this._l12_a=this._l23_a=this._l01_2a=this._l12_2a=this._l23_2a=this._point=0},lineEnd:function(){(this._line||this._line!==0&&this._point===3)&&this._context.closePath(),this._line=1-this._line},point:function(t,n){if(t=+t,n=+n,this._point){var e=this._x2-t,a=this._y2-n;this._l23_a=Math.sqrt(this._l23_2a=Math.pow(e*e+a*a,this._alpha))}switch(this._point){case 0:this._point=1;break;case 1:this._point=2;break;case 2:this._point=3,this._line?this._context.lineTo(this._x2,this._y2):this._context.moveTo(this._x2,this._y2);break;case 3:this._point=4;default:ti(this,t,n)}this._l01_a=this._l12_a,this._l12_a=this._l23_a,this._l01_2a=this._l12_2a,this._l12_2a=this._l23_2a,this._x0=this._x1,this._x1=this._x2,this._x2=t,this._y0=this._y1,this._y1=this._y2,this._y2=n}};(function t(n){function e(a){return n?new _r(a,n):new Ja(a,0)}return e.alpha=function(a){return t(+a)},e})(.5);function Ml(t){this._context=t}Ml.prototype={areaStart:le,areaEnd:le,lineStart:function(){this._point=0},lineEnd:function(){this._point&&this._context.closePath()},point:function(t,n){t=+t,n=+n,this._point?this._context.lineTo(t,n):(this._point=1,this._context.moveTo(t,n))}};function ar(t){return t<0?-1:1}function ir(t,n,e){var a=t._x1-t._x0,i=n-t._x1,o=(t._y1-t._y0)/(a||i<0&&-0),r=(e-t._y1)/(i||a<0&&-0),c=(o*i+r*a)/(a+i);return(ar(o)+ar(r))*Math.min(Math.abs(o),Math.abs(r),.5*Math.abs(c))||0}function or(t,n){var e=t._x1-t._x0;return e?(3*(t._y1-t._y0)/e-n)/2:n}function ja(t,n,e){var a=t._x0,i=t._y0,o=t._x1,r=t._y1,c=(o-a)/3;t._context.bezierCurveTo(a+c,i+c*n,o-c,r-c*e,o,r)}function Un(t){this._context=t}Un.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._y0=this._y1=this._t0=NaN,this._point=0},lineEnd:function(){switch(this._point){case 2:this._context.lineTo(this._x1,this._y1);break;case 3:ja(this,this._t0,or(this,this._t0))}(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(t,n){var e=NaN;if(t=+t,n=+n,!(t===this._x1&&n===this._y1)){switch(this._point){case 0:this._point=1,this._line?this._context.lineTo(t,n):this._context.moveTo(t,n);break;case 1:this._point=2;break;case 2:this._point=3,ja(this,or(this,e=ir(this,t,n)),e);break;default:ja(this,this._t0,e=ir(this,t,n))}this._x0=this._x1,this._x1=t,this._y0=this._y1,this._y1=n,this._t0=e}}};function Sl(t){this._context=new xr(t)}(Sl.prototype=Object.create(Un.prototype)).point=function(t,n){Un.prototype.point.call(this,n,t)};function xr(t){this._context=t}xr.prototype={moveTo:function(t,n){this._context.moveTo(n,t)},closePath:function(){this._context.closePath()},lineTo:function(t,n){this._context.lineTo(n,t)},bezierCurveTo:function(t,n,e,a,i,o){this._context.bezierCurveTo(n,t,a,e,o,i)}};function ei(t){return new Un(t)}function Tl(t){this._context=t}Tl.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x=[],this._y=[]},lineEnd:function(){var t=this._x,n=this._y,e=t.length;if(e)if(this._line?this._context.lineTo(t[0],n[0]):this._context.moveTo(t[0],n[0]),e===2)this._context.lineTo(t[1],n[1]);else for(var a=rr(t),i=rr(n),o=0,r=1;r<e;++o,++r)this._context.bezierCurveTo(a[0][o],i[0][o],a[1][o],i[1][o],t[r],n[r]);(this._line||this._line!==0&&e===1)&&this._context.closePath(),this._line=1-this._line,this._x=this._y=null},point:function(t,n){this._x.push(+t),this._y.push(+n)}};function rr(t){var n,e=t.length-1,a,i=new Array(e),o=new Array(e),r=new Array(e);for(i[0]=0,o[0]=2,r[0]=t[0]+2*t[1],n=1;n<e-1;++n)i[n]=1,o[n]=4,r[n]=4*t[n]+2*t[n+1];for(i[e-1]=2,o[e-1]=7,r[e-1]=8*t[e-1]+t[e],n=1;n<e;++n)a=i[n]/o[n-1],o[n]-=a,r[n]-=a*r[n-1];for(i[e-1]=r[e-1]/o[e-1],n=e-2;n>=0;--n)i[n]=(r[n]-i[n+1])/o[n];for(o[e-1]=(t[e]+i[e-1])/2,n=0;n<e-1;++n)o[n]=2*t[n+1]-i[n+1];return[i,o]}function Nl(t,n){this._context=t,this._t=n}Nl.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x=this._y=NaN,this._point=0},lineEnd:function(){0<this._t&&this._t<1&&this._point===2&&this._context.lineTo(this._x,this._y),(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line>=0&&(this._t=1-this._t,this._line=1-this._line)},point:function(t,n){switch(t=+t,n=+n,this._point){case 0:this._point=1,this._line?this._context.lineTo(t,n):this._context.moveTo(t,n);break;case 1:this._point=2;default:if(this._t<=0)this._context.lineTo(this._x,n),this._context.lineTo(t,n);else{var e=this._x*(1-this._t)+t*this._t;this._context.lineTo(e,this._y),this._context.lineTo(e,n)}}this._x=t,this._y=n}};var yr=(t,n)=>n.name;function El(t,n){if(t&1){let e=lh();Vc$1(),gt(0,`path`,5),Bl$1(`pointerenter`,function(){let i=Ur$1(e).$index,o=so(2);return Hr$1(o.hover.set(i))})(`click`,function(){let i=Ur$1(e).$index,o=so(2);return Hr$1(o.hover.set(i))}),St()}if(t&2){let e=n.$implicit,a=n.$index,i=so(2);uh(`fill`,e.color)(`transform`,i.hover()===a?e.shift:`none`),qe$1(`dim`,i.hover()>=0&&i.hover()!==a),ot(`d`,e.path)}}function Il(t,n){if(t&1&&(Vc$1(),gt(0,`text`,6),K0(1),St(),gt(2,`text`,7),K0(3),St()),t&2){let e=so(2);on$1(),J_(e.center().top),on$1(2),J_(e.center().bottom)}}function Pl(t,n){if(t&1){let e=lh();gt(0,`li`,8),Bl$1(`pointerenter`,function(){let i=Ur$1(e).$index,o=so(2);return Hr$1(o.hover.set(i))}),sn$1(1,`i`),gt(2,`span`,9),K0(3),St(),gt(4,`span`,10),K0(5),St(),gt(6,`b`),K0(7),St()()}if(t&2){let e=n.$implicit,a=n.$index,i=so(2);qe$1(`on`,i.hover()===a),on$1(),uh(`background`,e.color),on$1(),jl$1(`title`,e.name),on$1(),J_(e.name),on$1(2),J_(e.text),on$1(2),J_(e.pct)}}function Dl(t,n){if(t&1){let e=lh();gt(0,`figure`,1),Bl$1(`mouseleave`,function(){Ur$1(e);let i=so();return Hr$1(i.hover.set(-1))}),Vc$1(),gt(1,`svg`,2),_0(2,El,1,7,`path`,3,yr),ir$1(4,Il,4,2),St(),Sv(),gt(5,`ul`),_0(6,Pl,8,8,`li`,4,yr),St()()}if(t&2){let e=so();on$1(),ot(`aria-label`,e.alt()),on$1(),w0(e.arcs()),on$1(2),sr$2(e.inner()>0?4:-1),on$1(2),w0(e.arcs())}}function Al(t,n){if(t&1&&(gt(0,`p`,0),K0(1),St()),t&2){let e=so();on$1(),J_(e.empty())}}var vr=100;var Xn=class t{slices=lo.required();inner=lo(.62);centerTop=lo(``);centerBottom=lo(``);alt=lo(`Gráfica circular`);empty=lo(`Todavía no hay ventas para mostrar.`);hover=H(-1);live=vt(()=>this.slices().filter(n=>n.value>0));total=vt(()=>this.live().reduce((n,e)=>n+e.value,0));arcs=vt(()=>{let n=this.live(),e=this.total(),a=cr().cornerRadius(3);return ur().sort(null).value(i=>i.value)(n).map((i,o)=>{let r=i.data,c=(i.startAngle+i.endAngle)/2-Math.PI/2,s=r.value/e*100;return{name:r.name,text:r.text,color:r.color??`var(--s${o+1})`,path:a({innerRadius:vr*this.inner(),outerRadius:vr,startAngle:i.startAngle,endAngle:i.endAngle})??``,shift:`translate(${(Math.cos(c)*5).toFixed(1)}px, ${(Math.sin(c)*5).toFixed(1)}px)`,pct:s>0&&s<1?`<1%`:`${Math.round(s)}%`}})});center=vt(()=>{let n=this.arcs()[this.hover()];return n?{top:n.pct,bottom:n.name.length>18?`${n.name.slice(0,17)}\u2026`:n.name}:{top:this.centerTop(),bottom:this.centerBottom()}});static ɵfac=function(e){return new(e||t)};static ɵcmp=ge$1({type:t,selectors:[[`app-donut`]],inputs:{slices:[1,`slices`],inner:[1,`inner`],centerTop:[1,`centerTop`],centerBottom:[1,`centerBottom`],alt:[1,`alt`],empty:[1,`empty`]},decls:2,vars:1,consts:[[1,`none`],[3,`mouseleave`],[`viewBox`,`-110 -110 220 220`,`role`,`img`],[1,`slice`,3,`dim`,`fill`,`transform`],[3,`on`],[1,`slice`,3,`pointerenter`,`click`],[`y`,`-2`,`text-anchor`,`middle`,1,`big`],[`y`,`18`,`text-anchor`,`middle`,1,`small`],[3,`pointerenter`],[1,`name`,3,`title`],[1,`num`]],template:function(e,a){e&1&&ir$1(0,Dl,8,2,`figure`)(1,Al,2,1,`p`,0),e&2&&sr$2(a.total()>0?0:1)},styles:[`[_nghost-%COMP%]{display:block;--%NS%s1: light-dark(#257de0, #338ced);--%NS%s2: light-dark(#f47230, #e76624);--%NS%s3: light-dark(#00b894, #00a888);--%NS%s4: light-dark(#f2a600, #d28e05);--%NS%s5: light-dark(#ee7fac, #e24d8b);--%NS%s6: light-dark(#6a4ce2, #9887ef);--%NS%other: light-dark(#9aa0a6, #6b7076)}figure[_ngcontent-%COMP%]{margin:0;display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:16px 24px}svg[_ngcontent-%COMP%]{flex:none;width:min(220px,100%);height:auto;overflow:visible}.slice[_ngcontent-%COMP%]{stroke:var(--%NS%surface);stroke-width:2;transition:transform .18s ease,opacity .18s;cursor:default}.slice.dim[_ngcontent-%COMP%]{opacity:.45}.big[_ngcontent-%COMP%]{fill:var(--%NS%ink);font:800 30px var(--%NS%font-display)}.small[_ngcontent-%COMP%]{fill:var(--%NS%muted);font:12px var(--%NS%font-body)}ul[_ngcontent-%COMP%]{flex:1 1 180px;min-width:0;list-style:none;margin:0;padding:0;display:grid;gap:2px}li[_ngcontent-%COMP%]{display:grid;grid-template-columns:12px minmax(0,1fr) auto 44px;align-items:center;gap:8px;padding:5px 8px;border-radius:8px;font-size:.9rem}li.on[_ngcontent-%COMP%]{background:var(--%NS%brand-soft)}li[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{width:12px;height:12px;border-radius:4px}.name[_ngcontent-%COMP%]{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.num[_ngcontent-%COMP%]{color:var(--%NS%muted);font-variant-numeric:tabular-nums}b[_ngcontent-%COMP%]{text-align:right;font-variant-numeric:tabular-nums}.none[_ngcontent-%COMP%]{margin:0;color:var(--%NS%muted)}@media(prefers-reduced-motion:reduce){.slice[_ngcontent-%COMP%]{transition:none}}`]})};function nn(t,n){return t==null||n==null?NaN:t<n?-1:t>n?1:t>=n?0:NaN}function Rl(t,n){return t==null||n==null?NaN:n<t?-1:n>t?1:n>=t?0:NaN}function kr(t){let n,e,a;t.length!==2?(n=nn,e=(c,s)=>nn(t(c),s),a=(c,s)=>t(c)-s):(n=t===nn||t===Rl?t:Ol,e=t,a=t);function i(c,s,l=0,b=c.length){if(l<b){if(n(s,s)!==0)return b;do{let p=l+b>>>1;e(c[p],s)<0?l=p+1:b=p}while(l<b)}return l}function o(c,s,l=0,b=c.length){if(l<b){if(n(s,s)!==0)return b;do{let p=l+b>>>1;e(c[p],s)<=0?l=p+1:b=p}while(l<b)}return l}function r(c,s,l=0,b=c.length){let p=i(c,s,l,b-1);return p>l&&a(c[p-1],s)>-a(c[p],s)?p-1:p}return{left:i,center:r,right:o}}function Ol(){return 0}function Bl(t){return t===null?NaN:+t}var wr=kr(nn);var Cr=wr.right;wr.left;kr(Bl).center;Array.prototype.slice;var $l=Math.sqrt(50);var zl=Math.sqrt(10);var Hl=Math.sqrt(2);function Yn(t,n,e){let a=(n-t)/Math.max(0,e),i=Math.floor(Math.log10(a)),o=a/Math.pow(10,i),r=o>=$l?10:o>=zl?5:o>=Hl?2:1,c,s,l;return i<0?(l=Math.pow(10,-i)/r,c=Math.round(t*l),s=Math.round(n*l),c/l<t&&++c,s/l>n&&--s,l=-l):(l=Math.pow(10,i)*r,c=Math.round(t/l),s=Math.round(n/l),c*l<t&&++c,s*l>n&&--s),s<c&&.5<=e&&e<2?Yn(t,n,e*2):[c,s,l]}function Tr(t,n,e){if(n=+n,t=+t,e=+e,!(e>0))return[];if(t===n)return[t];let a=n<t,[i,o,r]=a?Yn(n,t,e):Yn(t,n,e);if(!(o>=i))return[];let c=o-i+1,s=new Array(c);if(a)if(r<0)for(let l=0;l<c;++l)s[l]=(o-l)/-r;else for(let l=0;l<c;++l)s[l]=(o-l)*r;else if(r<0)for(let l=0;l<c;++l)s[l]=(i+l)/-r;else for(let l=0;l<c;++l)s[l]=(i+l)*r;return s}function Zn(t,n,e){return n=+n,t=+t,e=+e,Yn(t,n,e)[2]}function Nr(t,n,e){n=+n,t=+t,e=+e;let a=n<t,i=a?Zn(n,t,e):Zn(t,n,e);return(a?-1:1)*(i<0?1/-i:i)}function ze(t,n,e){t.prototype=n.prototype=e,e.constructor=t}function rn(t,n){var e=Object.create(t.prototype);for(var a in n)e[a]=n[a];return e}function se(){}var ve=.7;var $e=1/ve;var Ve=`\\s*([+-]?\\d+)\\s*`;var an=`\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*`;var Gt=`\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*`;var ql=/^#([0-9a-f]{3,8})$/;var jl=new RegExp(`^rgb\\(${Ve},${Ve},${Ve}\\)$`);var Wl=new RegExp(`^rgb\\(${Gt},${Gt},${Gt}\\)$`);var Ql=new RegExp(`^rgba\\(${Ve},${Ve},${Ve},${an}\\)$`);var Ul=new RegExp(`^rgba\\(${Gt},${Gt},${Gt},${an}\\)$`);var Xl=new RegExp(`^hsl\\(${an},${Gt},${Gt}\\)$`);var Yl=new RegExp(`^hsla\\(${an},${Gt},${Gt},${an}\\)$`);var Er={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074};ze(se,He,{copy(t){return Object.assign(new this.constructor,this,t)},displayable(){return this.rgb().displayable()},hex:Ir,formatHex:Ir,formatHex8:Zl,formatHsl:Kl,formatRgb:Pr,toString:Pr});function Ir(){return this.rgb().formatHex()}function Zl(){return this.rgb().formatHex8()}function Kl(){return $r(this).formatHsl()}function Pr(){return this.rgb().formatRgb()}function He(t){var n,e;return t=(t+``).trim().toLowerCase(),(n=ql.exec(t))?(e=n[1].length,n=parseInt(n[1],16),e===6?Dr(n):e===3?new at(n>>8&15|n>>4&240,n>>4&15|n&240,(n&15)<<4|n&15,1):e===8?Kn(n>>24&255,n>>16&255,n>>8&255,(n&255)/255):e===4?Kn(n>>12&15|n>>8&240,n>>8&15|n>>4&240,n>>4&15|n&240,((n&15)<<4|n&15)/255):null):(n=jl.exec(t))?new at(n[1],n[2],n[3],1):(n=Wl.exec(t))?new at(n[1]*255/100,n[2]*255/100,n[3]*255/100,1):(n=Ql.exec(t))?Kn(n[1],n[2],n[3],n[4]):(n=Ul.exec(t))?Kn(n[1]*255/100,n[2]*255/100,n[3]*255/100,n[4]):(n=Xl.exec(t))?Or(n[1],n[2]/100,n[3]/100,1):(n=Yl.exec(t))?Or(n[1],n[2]/100,n[3]/100,n[4]):Er.hasOwnProperty(t)?Dr(Er[t]):t===`transparent`?new at(NaN,NaN,NaN,0):null}function Dr(t){return new at(t>>16&255,t>>8&255,t&255,1)}function Kn(t,n,e,a){return a<=0&&(t=n=e=NaN),new at(t,n,e,a)}function ci(t){return t instanceof se||(t=He(t)),t?(t=t.rgb(),new at(t.r,t.g,t.b,t.opacity)):new at}function cn(t,n,e,a){return arguments.length===1?ci(t):new at(t,n,e,a??1)}function at(t,n,e,a){this.r=+t,this.g=+n,this.b=+e,this.opacity=+a}ze(at,cn,rn(se,{brighter(t){return t=t==null?$e:Math.pow($e,t),new at(this.r*t,this.g*t,this.b*t,this.opacity)},darker(t){return t=t==null?ve:Math.pow(ve,t),new at(this.r*t,this.g*t,this.b*t,this.opacity)},rgb(){return this},clamp(){return new at(xe(this.r),xe(this.g),xe(this.b),ta(this.opacity))},displayable(){return-.5<=this.r&&this.r<255.5&&-.5<=this.g&&this.g<255.5&&-.5<=this.b&&this.b<255.5&&0<=this.opacity&&this.opacity<=1},hex:Ar,formatHex:Ar,formatHex8:Jl,formatRgb:Rr,toString:Rr}));function Ar(){return`#${_e(this.r)}${_e(this.g)}${_e(this.b)}`}function Jl(){return`#${_e(this.r)}${_e(this.g)}${_e(this.b)}${_e((isNaN(this.opacity)?1:this.opacity)*255)}`}function Rr(){let t=ta(this.opacity);return`${t===1?`rgb(`:`rgba(`}${xe(this.r)}, ${xe(this.g)}, ${xe(this.b)}${t===1?`)`:`, ${t})`}`}function ta(t){return isNaN(t)?1:Math.max(0,Math.min(1,t))}function xe(t){return Math.max(0,Math.min(255,Math.round(t)||0))}function _e(t){return t=xe(t),(t<16?`0`:``)+t.toString(16)}function Or(t,n,e,a){return a<=0?t=n=e=NaN:e<=0||e>=1?t=n=NaN:n<=0&&(t=NaN),new Bt(t,n,e,a)}function $r(t){if(t instanceof Bt)return new Bt(t.h,t.s,t.l,t.opacity);if(t instanceof se||(t=He(t)),!t)return new Bt;if(t instanceof Bt)return t;t=t.rgb();var n=t.r/255,e=t.g/255,a=t.b/255,i=Math.min(n,e,a),o=Math.max(n,e,a),r=NaN,c=o-i,s=(o+i)/2;return c?(n===o?r=(e-a)/c+(e<a)*6:e===o?r=(a-n)/c+2:r=(n-e)/c+4,c/=s<.5?o+i:2-o-i,r*=60):c=s>0&&s<1?0:r,new Bt(r,c,s,t.opacity)}function na(t,n,e,a){return arguments.length===1?$r(t):new Bt(t,n,e,a??1)}function Bt(t,n,e,a){this.h=+t,this.s=+n,this.l=+e,this.opacity=+a}ze(Bt,na,rn(se,{brighter(t){return t=t==null?$e:Math.pow($e,t),new Bt(this.h,this.s,this.l*t,this.opacity)},darker(t){return t=t==null?ve:Math.pow(ve,t),new Bt(this.h,this.s,this.l*t,this.opacity)},rgb(){var t=this.h%360+(this.h<0)*360,n=isNaN(t)||isNaN(this.s)?0:this.s,e=this.l,a=e+(e<.5?e:1-e)*n,i=2*e-a;return new at(ni(t>=240?t-240:t+120,i,a),ni(t,i,a),ni(t<120?t+240:t-120,i,a),this.opacity)},clamp(){return new Bt(Br(this.h),Jn(this.s),Jn(this.l),ta(this.opacity))},displayable(){return(0<=this.s&&this.s<=1||isNaN(this.s))&&0<=this.l&&this.l<=1&&0<=this.opacity&&this.opacity<=1},formatHsl(){let t=ta(this.opacity);return`${t===1?`hsl(`:`hsla(`}${Br(this.h)}, ${Jn(this.s)*100}%, ${Jn(this.l)*100}%${t===1?`)`:`, ${t})`}`}}));function Br(t){return t=(t||0)%360,t<0?t+360:t}function Jn(t){return Math.max(0,Math.min(1,t||0))}function ni(t,n,e){return(t<60?n+(e-n)*t/60:t<180?e:t<240?n+(e-n)*(240-t)/60:n)*255}var zr=Math.PI/180;var Hr=180/Math.PI;var ea=18;var Gr=.96422;var qr=1;var jr=.82521;var Wr=4/29;var Fe=6/29;var Qr=3*Fe*Fe;var ts=Fe*Fe*Fe;function Ur(t){if(t instanceof qt)return new qt(t.l,t.a,t.b,t.opacity);if(t instanceof Zt)return Yr(t);t instanceof at||(t=ci(t));var n=ri(t.r),e=ri(t.g),a=ri(t.b),i=ai((.2225045*n+.7168786*e+.0606169*a)/qr),o,r;return n===e&&e===a?o=r=i:(o=ai((.4360747*n+.3850649*e+.1430804*a)/Gr),r=ai((.0139322*n+.0971045*e+.7141733*a)/jr)),new qt(116*i-16,500*(o-i),200*(i-r),t.opacity)}function Xr(t,n,e,a){return arguments.length===1?Ur(t):new qt(t,n,e,a??1)}function qt(t,n,e,a){this.l=+t,this.a=+n,this.b=+e,this.opacity=+a}ze(qt,Xr,rn(se,{brighter(t){return new qt(this.l+ea*(t??1),this.a,this.b,this.opacity)},darker(t){return new qt(this.l-ea*(t??1),this.a,this.b,this.opacity)},rgb(){var t=(this.l+16)/116,n=isNaN(this.a)?t:t+this.a/500,e=isNaN(this.b)?t:t-this.b/200;return n=Gr*ii(n),t=qr*ii(t),e=jr*ii(e),new at(oi(3.1338561*n-1.6168667*t-.4906146*e),oi(-.9787684*n+1.9161415*t+.033454*e),oi(.0719453*n-.2289914*t+1.4052427*e),this.opacity)}}));function ai(t){return t>ts?Math.pow(t,1/3):t/Qr+Wr}function ii(t){return t>Fe?t*t*t:Qr*(t-Wr)}function oi(t){return 255*(t<=.0031308?12.92*t:1.055*Math.pow(t,1/2.4)-.055)}function ri(t){return(t/=255)<=.04045?t/12.92:Math.pow((t+.055)/1.055,2.4)}function es(t){if(t instanceof Zt)return new Zt(t.h,t.c,t.l,t.opacity);if(t instanceof qt||(t=Ur(t)),t.a===0&&t.b===0)return new Zt(NaN,0<t.l&&t.l<100?0:NaN,t.l,t.opacity);var n=Math.atan2(t.b,t.a)*Hr;return new Zt(n<0?n+360:n,Math.sqrt(t.a*t.a+t.b*t.b),t.l,t.opacity)}function aa(t,n,e,a){return arguments.length===1?es(t):new Zt(t,n,e,a??1)}function Zt(t,n,e,a){this.h=+t,this.c=+n,this.l=+e,this.opacity=+a}function Yr(t){if(isNaN(t.h))return new qt(t.l,0,0,t.opacity);var n=t.h*zr;return new qt(t.l,Math.cos(n)*t.c,Math.sin(n)*t.c,t.opacity)}ze(Zt,aa,rn(se,{brighter(t){return new Zt(this.h,this.c,this.l+ea*(t??1),this.opacity)},darker(t){return new Zt(this.h,this.c,this.l-ea*(t??1),this.opacity)},rgb(){return Yr(this).rgb()}}));var Zr=-.14861;var li=1.78277;var si=-.29227;var ia=-.90649;var on=1.97294;var Lr=on*ia;var Vr=on*li;var Fr=li*si-ia*Zr;function ns(t){if(t instanceof ye)return new ye(t.h,t.s,t.l,t.opacity);t instanceof at||(t=ci(t));var n=t.r/255,e=t.g/255,a=t.b/255,i=(Fr*a+Lr*n-Vr*e)/(Fr+Lr-Vr),o=a-i,r=(on*(e-i)-si*o)/ia,c=Math.sqrt(r*r+o*o)/(on*i*(1-i)),s=c?Math.atan2(r,o)*Hr-120:NaN;return new ye(s<0?s+360:s,c,i,t.opacity)}function oa(t,n,e,a){return arguments.length===1?ns(t):new ye(t,n,e,a??1)}function ye(t,n,e,a){this.h=+t,this.s=+n,this.l=+e,this.opacity=+a}ze(ye,oa,rn(se,{brighter(t){return t=t==null?$e:Math.pow($e,t),new ye(this.h,this.s,this.l*t,this.opacity)},darker(t){return t=t==null?ve:Math.pow(ve,t),new ye(this.h,this.s,this.l*t,this.opacity)},rgb(){var t=isNaN(this.h)?0:(this.h+120)*zr,n=+this.l,e=isNaN(this.s)?0:this.s*n*(1-n),a=Math.cos(t),i=Math.sin(t);return new at(255*(n+e*(Zr*a+li*i)),255*(n+e*(si*a+ia*i)),255*(n+e*(on*a)),this.opacity)}}));var ca=t=>()=>t;function nc(t,n){return function(e){return t+e*n}}function os(t,n,e){return t=Math.pow(t,e),n=Math.pow(n,e)-t,e=1/e,function(a){return Math.pow(t+a*n,e)}}function bi(t,n){var e=n-t;return e?nc(t,e>180||e<-180?e-360*Math.round(e/360):e):ca(isNaN(t)?n:t)}function rs(t){return(t=+t)==1?yt:function(n,e){return e-n?os(n,e,t):ca(isNaN(n)?e:n)}}function yt(t,n){var e=n-t;return e?nc(t,e):ca(isNaN(t)?n:t)}var Kr=(function t(n){var e=rs(n);function a(i,o){var r=e((i=cn(i)).r,(o=cn(o)).r),c=e(i.g,o.g),s=e(i.b,o.b),l=yt(i.opacity,o.opacity);return function(b){return i.r=r(b),i.g=c(b),i.b=s(b),i.opacity=l(b),i+``}}return a.gamma=t,a})(1);function cs(t,n){n||(n=[]);var e=t?Math.min(n.length,t.length):0,a=n.slice(),i;return function(o){for(i=0;i<e;++i)a[i]=t[i]*(1-o)+n[i]*o;return a}}function ls(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function ss(t,n){var e=n?n.length:0,a=t?Math.min(e,t.length):0,i=new Array(a),o=new Array(e),r=0;for(;r<a;++r)i[r]=la(t[r],n[r]);for(;r<e;++r)o[r]=n[r];return function(c){for(r=0;r<a;++r)o[r]=i[r](c);return o}}function ds(t,n){var e=/* @__PURE__ */ new Date;return t=+t,n=+n,function(a){return e.setTime(t*(1-a)+n*a),e}}function Lt(t,n){return t=+t,n=+n,function(e){return t*(1-e)+n*e}}function ms(t,n){var e={},a={},i;(t===null||typeof t!=`object`)&&(t={}),(n===null||typeof n!=`object`)&&(n={});for(i in n)i in t?e[i]=la(t[i],n[i]):a[i]=n[i];return function(o){for(i in e)a[i]=e[i](o);return a}}var mi=/[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g;var di=new RegExp(mi.source,`g`);function us(t){return function(){return t}}function bs(t){return function(n){return t(n)+``}}function ps(t,n){var e=mi.lastIndex=di.lastIndex=0,a,i,o,r=-1,c=[],s=[];for(t=t+``,n=n+``;(a=mi.exec(t))&&(i=di.exec(n));)(o=i.index)>e&&(o=n.slice(e,o),c[r]?c[r]+=o:c[++r]=o),(a=a[0])===(i=i[0])?c[r]?c[r]+=i:c[++r]=i:(c[++r]=null,s.push({i:r,x:Lt(a,i)})),e=di.lastIndex;return e<n.length&&(o=n.slice(e),c[r]?c[r]+=o:c[++r]=o),c.length<2?s[0]?bs(s[0].x):us(n):(n=s.length,function(l){for(var b=0,p;b<n;++b)c[(p=s[b]).i]=p.x(l);return c.join(``)})}function la(t,n){var e=typeof n,a;return n==null||e===`boolean`?ca(n):(e===`number`?Lt:e===`string`?(a=He(n))?(n=a,Kr):ps:n instanceof He?Kr:n instanceof Date?ds:ls(n)?cs:Array.isArray(n)?ss:typeof n.valueOf!=`function`&&typeof n.toString!=`function`||isNaN(n)?ms:Lt)(t,n)}function ic(t,n){return t=+t,n=+n,function(e){return Math.round(t*(1-e)+n*e)}}var fs=1e-12;function tc(t){return((t=Math.exp(t))+1/t)/2}function _s(t){return((t=Math.exp(t))-1/t)/2}function xs(t){return((t=Math.exp(2*t))-1)/(t+1)}(function t(n,e,a){function i(o,r){var c=o[0],s=o[1],l=o[2],b=r[0],p=r[1],g=r[2],f=b-c,y=p-s,x=f*f+y*y,v,S;if(x<fs)S=Math.log(g/l)/n,v=function(it){return[c+it*f,s+it*y,l*Math.exp(n*it*S)]};else{var V=Math.sqrt(x),F=(g*g-l*l+a*x)/(2*l*e*V),B=(g*g-l*l-a*x)/(2*g*e*V),Z=Math.log(Math.sqrt(F*F+1)-F);S=(Math.log(Math.sqrt(B*B+1)-B)-Z)/n,v=function(it){var vt=it*S,ht=tc(Z),mt=l/(e*V)*(ht*xs(n*vt+Z)-_s(Z));return[c+mt*f,s+mt*y,l*ht/tc(n*vt+Z)]}}return v.duration=Math.abs(S)*1e3*n/Math.SQRT2,v}return i.rho=function(o){var r=Math.max(.001,+o),c=r*r;return t(r,c,c*c)},i})(Math.SQRT2,2,4);function sc(t){return(function n(e){e=+e;function a(i,o){var r=t((i=oa(i)).h,(o=oa(o)).h),c=yt(i.s,o.s),s=yt(i.l,o.l),l=yt(i.opacity,o.opacity);return function(b){return i.h=r(b),i.s=c(b),i.l=s(Math.pow(b,e)),i.opacity=l(b),i+``}}return a.gamma=n,a})(1)}sc(bi);sc(yt);function ys(t){return Math.abs(t=Math.round(t))>=1e21?t.toLocaleString(`en`).replace(/,/g,``):t.toString(10)}function da(t,n){if(!isFinite(t)||t===0)return null;var e=(t=n?t.toExponential(n-1):t.toExponential()).indexOf(`e`),a=t.slice(0,e);return[a.length>1?a[0]+a.slice(2):a,+t.slice(e+1)]}function Ge(t){return t=da(Math.abs(t)),t?t[1]:NaN}function vs(t,n){return function(e,a){for(var i=e.length,o=[],r=0,c=t[0],s=0;i>0&&c>0&&(s+c+1>a&&(c=Math.max(1,a-s)),o.push(e.substring(i-=c,i+c)),!((s+=c+1)>a));)c=t[r=(r+1)%t.length];return o.reverse().join(n)}}function ks(t){return function(n){return n.replace(/[0-9]/g,function(e){return t[+e]})}}var ws=/^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;function ln(t){if(!(n=ws.exec(t)))throw new Error(`invalid format: `+t);var n;return new pi({fill:n[1],align:n[2],sign:n[3],symbol:n[4],zero:n[5],width:n[6],comma:n[7],precision:n[8]&&n[8].slice(1),trim:n[9],type:n[10]})}ln.prototype=pi.prototype;function pi(t){this.fill=t.fill===void 0?` `:t.fill+``,this.align=t.align===void 0?`>`:t.align+``,this.sign=t.sign===void 0?`-`:t.sign+``,this.symbol=t.symbol===void 0?``:t.symbol+``,this.zero=!!t.zero,this.width=t.width===void 0?void 0:+t.width,this.comma=!!t.comma,this.precision=t.precision===void 0?void 0:+t.precision,this.trim=!!t.trim,this.type=t.type===void 0?``:t.type+``}pi.prototype.toString=function(){return this.fill+this.align+this.sign+this.symbol+(this.zero?`0`:``)+(this.width===void 0?``:Math.max(1,this.width|0))+(this.comma?`,`:``)+(this.precision===void 0?``:`.`+Math.max(0,this.precision|0))+(this.trim?`~`:``)+this.type};function Cs(t){t:for(var n=t.length,e=1,a=-1,i;e<n;++e)switch(t[e]){case`.`:a=i=e;break;case`0`:a===0&&(a=e),i=e;break;default:if(!+t[e])break t;a>0&&(a=0)}return a>0?t.slice(0,a)+t.slice(i+1):t}var ma;function Ms(t,n){var e=da(t,n);if(!e)return ma=void 0,t.toPrecision(n);var a=e[0],i=e[1],o=i-(ma=Math.max(-8,Math.min(8,Math.floor(i/3)))*3)+1,r=a.length;return o===r?a:o>r?a+new Array(o-r+1).join(`0`):o>0?a.slice(0,o)+`.`+a.slice(o):`0.`+new Array(1-o).join(`0`)+da(t,Math.max(0,n+o-1))[0]}function dc(t,n){var e=da(t,n);if(!e)return t+``;var a=e[0],i=e[1];return i<0?`0.`+new Array(-i).join(`0`)+a:a.length>i+1?a.slice(0,i+1)+`.`+a.slice(i+1):a+new Array(i-a.length+2).join(`0`)}var mc={"%":(t,n)=>(t*100).toFixed(n),b:t=>Math.round(t).toString(2),c:t=>t+``,d:ys,e:(t,n)=>t.toExponential(n),f:(t,n)=>t.toFixed(n),g:(t,n)=>t.toPrecision(n),o:t=>Math.round(t).toString(8),p:(t,n)=>dc(t*100,n),r:dc,s:Ms,X:t=>Math.round(t).toString(16).toUpperCase(),x:t=>Math.round(t).toString(16)};function uc(t){return t}var bc=Array.prototype.map;var pc=[`y`,`z`,`a`,`f`,`p`,`n`,`µ`,`m`,``,`k`,`M`,`G`,`T`,`P`,`E`,`Z`,`Y`];function Ss(t){var n=t.grouping===void 0||t.thousands===void 0?uc:vs(bc.call(t.grouping,Number),t.thousands+``),e=t.currency===void 0?``:t.currency[0]+``,a=t.currency===void 0?``:t.currency[1]+``,i=t.decimal===void 0?`.`:t.decimal+``,o=t.numerals===void 0?uc:ks(bc.call(t.numerals,String)),r=t.percent===void 0?`%`:t.percent+``,c=t.minus===void 0?`−`:t.minus+``,s=t.nan===void 0?`NaN`:t.nan+``;function l(p,g){p=ln(p);var f=p.fill,y=p.align,x=p.sign,v=p.symbol,S=p.zero,V=p.width,F=p.comma,B=p.precision,Z=p.trim,U=p.type;U===`n`?(F=!0,U=`g`):mc[U]||(B===void 0&&(B=12),Z=!0,U=`g`),(S||f===`0`&&y===`=`)&&(S=!0,f=`0`,y=`=`);var it=(g&&g.prefix!==void 0?g.prefix:``)+(v===`$`?e:v===`#`&&/[boxX]/.test(U)?`0`+U.toLowerCase():``),vt=(v===`$`?a:/[%p]/.test(U)?r:``)+(g&&g.suffix!==void 0?g.suffix:``),ht=mc[U],mt=/[defgprs%]/.test(U);B=B===void 0?6:/[gprs]/.test(U)?Math.max(1,Math.min(21,B)):Math.max(0,Math.min(20,B));function ut(P){var N=it,L=vt,gt,de,It;if(U===`c`)L=ht(P)+L,P=``;else{P=+P;var Pt=P<0||1/P<0;if(P=isNaN(P)?s:ht(Math.abs(P),B),Z&&(P=Cs(P)),Pt&&+P==0&&x!==`+`&&(Pt=!1),N=(Pt?x===`(`?x:c:x===`-`||x===`(`?``:x)+N,L=(U===`s`&&!isNaN(P)&&ma!==void 0?pc[8+ma/3]:``)+L+(Pt&&x===`(`?`)`:``),mt){for(gt=-1,de=P.length;++gt<de;)if(It=P.charCodeAt(gt),48>It||It>57){L=(It===46?i+P.slice(gt+1):P.slice(gt))+L,P=P.slice(0,gt);break}}}F&&!S&&(P=n(P,1/0));var jt=N.length+P.length+L.length,ft=jt<V?new Array(V-jt+1).join(f):``;switch(F&&S&&(P=n(ft+P,ft.length?V-L.length:1/0),ft=``),y){case`<`:P=N+P+L+ft;break;case`=`:P=N+ft+P+L;break;case`^`:P=ft.slice(0,jt=ft.length>>1)+N+P+L+ft.slice(jt);break;default:P=ft+N+P+L}return o(P)}return ut.toString=function(){return p+``},ut}function b(p,g){var f=Math.max(-8,Math.min(8,Math.floor(Ge(g)/3)))*3,y=Math.pow(10,-f),x=l((p=ln(p),p.type=`f`,p),{suffix:pc[8+f/3]});return function(v){return x(y*v)}}return{format:l,formatPrefix:b}}var sa;var hi;var gi;Ts({thousands:`,`,grouping:[3],currency:[`$`,``]});function Ts(t){return sa=Ss(t),hi=sa.format,gi=sa.formatPrefix,sa}function hc(t){return Math.max(0,-Ge(Math.abs(t)))}function gc(t,n){return Math.max(0,Math.max(-8,Math.min(8,Math.floor(Ge(n)/3)))*3-Ge(Math.abs(t)))}function fc(t,n){return t=Math.abs(t),n=Math.abs(n)-t,Math.max(0,Ge(n)-Ge(t))+1}function Ns(t,n){switch(arguments.length){case 0:break;case 1:this.range(t);break;default:this.range(n).domain(t)}return this}function Es(t){return function(){return t}}function Is(t){return+t}var _c=[0,1];function qe(t){return t}function fi(t,n){return(n-=t=+t)?function(e){return(e-t)/n}:Es(isNaN(n)?NaN:.5)}function Ps(t,n){var e;return t>n&&(e=t,t=n,n=e),function(a){return Math.max(t,Math.min(n,a))}}function Ds(t,n,e){var a=t[0],i=t[1],o=n[0],r=n[1];return i<a?(a=fi(i,a),o=e(r,o)):(a=fi(a,i),o=e(o,r)),function(c){return o(a(c))}}function As(t,n,e){var a=Math.min(t.length,n.length)-1,i=new Array(a),o=new Array(a),r=-1;for(t[a]<t[0]&&(t=t.slice().reverse(),n=n.slice().reverse());++r<a;)i[r]=fi(t[r],t[r+1]),o[r]=e(n[r],n[r+1]);return function(c){var s=Cr(t,c,1,a)-1;return o[s](i[s](c))}}function Rs(t,n){return n.domain(t.domain()).range(t.range()).interpolate(t.interpolate()).clamp(t.clamp()).unknown(t.unknown())}function Os(){var t=_c,n=_c,e=la,a,i,o,r=qe,c,s,l;function b(){var g=Math.min(t.length,n.length);return r!==qe&&(r=Ps(t[0],t[g-1])),c=g>2?As:Ds,s=l=null,p}function p(g){return g==null||isNaN(g=+g)?o:(s||(s=c(t.map(a),n,e)))(a(r(g)))}return p.invert=function(g){return r(i((l||(l=c(n,t.map(a),Lt)))(g)))},p.domain=function(g){return arguments.length?(t=Array.from(g,Is),b()):t.slice()},p.range=function(g){return arguments.length?(n=Array.from(g),b()):n.slice()},p.rangeRound=function(g){return n=Array.from(g),e=ic,b()},p.clamp=function(g){return arguments.length?(r=g?!0:qe,b()):r!==qe},p.interpolate=function(g){return arguments.length?(e=g,b()):e},p.unknown=function(g){return arguments.length?(o=g,p):o},function(g,f){return a=g,i=f,b()}}function Bs(){return Os()(qe,qe)}function Ls(t,n,e,a){var i=Nr(t,n,e),o;switch(a=ln(a??`,f`),a.type){case`s`:var r=Math.max(Math.abs(t),Math.abs(n));return a.precision==null&&!isNaN(o=gc(i,r))&&(a.precision=o),gi(a,r);case``:case`e`:case`g`:case`p`:case`r`:a.precision==null&&!isNaN(o=fc(i,Math.max(Math.abs(t),Math.abs(n))))&&(a.precision=o-(a.type===`e`));break;case`f`:case`%`:a.precision==null&&!isNaN(o=hc(i))&&(a.precision=o-(a.type===`%`)*2)}return hi(a)}function Vs(t){var n=t.domain;return t.ticks=function(e){var a=n();return Tr(a[0],a[a.length-1],e??10)},t.tickFormat=function(e,a){var i=n();return Ls(i[0],i[i.length-1],e??10,a)},t.nice=function(e){e??=10;var a=n(),i=0,o=a.length-1,r=a[i],c=a[o],s,l,b=10;for(c<r&&(l=r,r=c,c=l,l=i,i=o,o=l);b-->0;){if(l=Zn(r,c,e),l===s)return a[i]=r,a[o]=c,n(a);if(l>0)r=Math.floor(r/l)*l,c=Math.ceil(c/l)*l;else if(l<0)r=Math.ceil(r*l)/l,c=Math.floor(c*l)/l;else break;s=l}return t},t}function je(){var t=Bs();return t.copy=function(){return Rs(t,je())},Ns.apply(t,arguments),Vs(t)}var Fs=()=>[0,25,50,75,100];var $s=(t,n)=>n.x;var zs=(t,n)=>n.date;function Hs(t,n){if(t&1&&(Vc$1(),gt(0,`text`,2),K0(1),St()),t&2){let e=n.$implicit,a=n.$index,i=so();ot(`x`,0)(`y`,i.TOP+a*(i.CELL+i.GAP)+i.CELL/2+4),on$1(),J_(e)}}function Gs(t,n){if(t&1&&(Vc$1(),gt(0,`text`,2),K0(1),St()),t&2){let e=n.$implicit;ot(`x`,e.x)(`y`,11),on$1(),J_(e.label)}}function qs(t,n){if(t&1){let e=lh();Vc$1(),gt(0,`rect`,7),Bl$1(`pointerenter`,function(){let i=Ur$1(e).$index,o=so();return Hr$1(o.hover.set(i))})(`click`,function(){let i=Ur$1(e).$index,o=so();return Hr$1(o.hover.set(i))}),St()}if(t&2){let e=n.$implicit,a=n.$index,i=so();uh(`fill`,e.fill),qe$1(`zero`,!e.value)(`on`,i.hover()===a),ot(`x`,e.x)(`y`,e.y)(`width`,i.CELL)(`height`,i.CELL)}}function js(t,n){if(t&1&&(gt(0,`div`,8),K0(1),St()),t&2){let e=n;uh(`left`,e.left,`%`)(`top`,e.top,`%`),on$1(),J_(e.text)}}function Ws(t,n){if(t&1&&sn$1(0,`i`),t&2){let e=n.$implicit,a=so();uh(`background`,e?a.mix(e):`var(--line)`)}}var We=22;var sn=4;var xc=22;var _i=18;var Qs=[`L`,`M`,`X`,`J`,`V`,`S`,`D`];var yc=[`ene`,`feb`,`mar`,`abr`,`may`,`jun`,`jul`,`ago`,`sep`,`oct`,`nov`,`dic`];var ua=class t{CELL=We;TOP=_i;GAP=sn;names=Qs;days=lo.required();alt=lo(`Mapa de calor de ventas por día`);hover=H(-1);mix=n=>`color-mix(in srgb, var(--brand) ${n}%, var(--brand-soft))`;geo=vt(()=>{let n=this.days(),e=Math.max(1,...n.map(s=>s.value)),a=je().domain([0,e]).range([22,100]),i=n.length?((/* @__PURE__ */ new Date(`${n[0].date}T00:00:00Z`)).getUTCDay()+6)%7:0,o=[];return{cells:n.map((s,l)=>{let b=Math.floor((i+l)/7),p=(i+l)%7,g=xc+b*(We+sn),f=Number(s.date.slice(5,7))-1;if(p===0||l===0){let y=o[o.length-1];(!y||y.label!==yc[f])&&o.push({x:g,label:yc[f]})}return{date:s.date,value:s.value,x:g,y:_i+p*(We+sn),fill:s.value?this.mix(a(s.value)):``}}),months:o,w:xc+(Math.floor((i+n.length-1)/7)+1)*(We+sn),h:_i+7*(We+sn)}});tip=vt(()=>{let n=this.days()[this.hover()],e=this.geo().cells[this.hover()];if(!n||!e)return null;let{w:a,h:i}=this.geo();return{text:`${n.long}: ${n.text}`,top:Math.max((e.y-34)/i*100,0),left:Math.min(Math.max((e.x+We/2)/a*100,16),84)}});static ɵfac=function(e){return new(e||t)};static ɵcmp=ge$1({type:t,selectors:[[`app-heatmap`]],inputs:{days:[1,`days`],alt:[1,`alt`]},decls:14,vars:4,consts:[[3,`mouseleave`],[`role`,`img`],[1,`axis`],[`rx`,`5`,1,`cell`,3,`zero`,`on`,`fill`],[`role`,`status`,1,`tip`,3,`left`,`top`],[`aria-hidden`,`true`,1,`legend`],[3,`background`],[`rx`,`5`,1,`cell`,3,`pointerenter`,`click`],[`role`,`status`,1,`tip`]],template:function(e,a){if(e&1&&(gt(0,`figure`,0),Bl$1(`mouseleave`,function(){return a.hover.set(-1)}),Vc$1(),gt(1,`svg`,1),_0(2,Hs,2,3,`text`,2,b0),_0(4,Gs,2,3,`text`,2,$s),_0(6,qs,1,10,`rect`,3,zs),St(),ir$1(8,js,2,5,`div`,4),Sv(),gt(9,`div`,5),K0(10,` Menos `),_0(11,Ws,1,2,`i`,6,y0),K0(13,` Más `),St()()),e&2){let i;on$1(),ot(`viewBox`,`0 0 `+a.geo().w+` `+a.geo().h)(`aria-label`,a.alt()),on$1(),w0(a.names),on$1(2),w0(a.geo().months),on$1(2),w0(a.geo().cells),on$1(2),sr$2((i=a.tip())?8:-1,i),on$1(3),w0(aN(3,Fs))}},styles:[`figure[_ngcontent-%COMP%]{position:relative;margin:0}svg[_ngcontent-%COMP%]{display:block;width:100%;max-width:720px;height:auto}.axis[_ngcontent-%COMP%]{fill:var(--%NS%muted);font:11px var(--%NS%font-body)}.cell[_ngcontent-%COMP%]{stroke:transparent;stroke-width:2}.cell.zero[_ngcontent-%COMP%]{fill:var(--%NS%line);opacity:.55}.cell.on[_ngcontent-%COMP%]{stroke:var(--%NS%ink)}.tip[_ngcontent-%COMP%]{position:absolute;transform:translate(-50%);pointer-events:none;white-space:nowrap;padding:6px 10px;border-radius:10px;background:var(--%NS%ink);color:var(--%NS%bg);font-size:.85rem;box-shadow:0 6px 18px #00000040}.legend[_ngcontent-%COMP%]{display:flex;align-items:center;gap:4px;margin-top:8px;color:var(--%NS%muted);font-size:.8rem}.legend[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{width:14px;height:14px;border-radius:4px}`]})};var Us=(t,n)=>n.y;var Xs=(t,n)=>n.i;function Ys(t,n){if(t&1&&(Vc$1(),sn$1(0,`line`,7),gt(1,`text`,8),K0(2),St()),t&2){let e=n.$implicit,a=so();ot(`x1`,a.PAD.l)(`x2`,a.W-a.PAD.r)(`y1`,e.y)(`y2`,e.y),on$1(),ot(`x`,a.PAD.l-6)(`y`,e.y+4),on$1(),J_(e.label)}}function Zs(t,n){if(t&1&&(Vc$1(),gt(0,`text`,2),K0(1),St()),t&2){let e=n.$implicit,a=so();ot(`x`,e.x)(`y`,a.H-8),on$1(),J_(e.label)}}function Ks(t,n){if(t&1&&(Vc$1(),sn$1(0,`line`,9)(1,`circle`,5)),t&2){let e=n,a=so();ot(`x1`,e.x)(`x2`,e.x)(`y1`,a.PAD.t)(`y2`,a.H-a.PAD.b),on$1(),ot(`cx`,e.x)(`cy`,e.y)}}function Js(t,n){if(t&1&&(Vc$1(),sn$1(0,`circle`,5)),t&2){let e=so();ot(`cx`,e.geo().dots[e.geo().dots.length-1].x)(`cy`,e.geo().dots[e.geo().dots.length-1].y)}}function td(t,n){if(t&1&&(gt(0,`div`,10),K0(1),St()),t&2){let e=n;uh(`left`,e.left,`%`)(`top`,e.top,`%`),on$1(),J_(e.text)}}function ed(t,n){if(t&1&&(gt(0,`tr`)(1,`th`,11),K0(2),St(),gt(3,`td`),K0(4),St()()),t&2){let e=n.$implicit;on$1(2),J_(e.long),on$1(2),J_(e.text)}}var dn=720;var xi=260;var ke={l:50,r:14,t:18,b:30};var ba=class t{W=dn;H=xi;PAD=ke;points=lo.required();format=lo(n=>String(n));alt=lo(`Gráfica de línea`);hover=H(-1);geo=vt(()=>{let n=this.points(),e=n.length,a=Math.max(1,...n.map(s=>s.value)),i=je().domain([0,a]).nice(4).range([xi-ke.b,ke.t]),o=je().domain([0,Math.max(e-1,1)]).range([ke.l,dn-ke.r]),r={x:(s,l)=>e===1?(ke.l+dn-ke.r)/2:o(l),y:s=>i(s.value)},c=Math.ceil(e/6);return{line:Xa().x(r.x).y(r.y).curve(ei)(n)??``,area:mr().x(r.x).y0(i(0)).y1(r.y).curve(ei)(n)??``,dots:n.map((s,l)=>({x:r.x(s,l),y:r.y(s)})),ticks:i.ticks(4).map(s=>({y:i(s),label:this.format()(s)})),xs:n.map((s,l)=>({i:l,x:r.x(s,l),label:s.label})).filter((s,l)=>l%c===0)}});move(n){let e=n.currentTarget.getBoundingClientRect(),a=(n.clientX-e.left)/e.width*dn,i=this.geo().dots,o=-1,r=1/0;i.forEach((c,s)=>{let l=Math.abs(c.x-a);l<r&&(r=l,o=s)}),this.hover.set(o)}tip=vt(()=>{let n=this.hover(),e=this.points()[n],a=this.geo().dots[n];return e&&a?{text:`${e.long}: ${e.text}`,top:Math.max((a.y-44)/xi*100,0),left:Math.min(Math.max(a.x/dn*100,18),82)}:null});static ɵfac=function(e){return new(e||t)};static ɵcmp=ge$1({type:t,selectors:[[`app-trend`]],inputs:{points:[1,`points`],format:[1,`format`],alt:[1,`alt`]},decls:18,vars:6,consts:[[3,`mouseleave`],[`role`,`img`,3,`pointermove`,`pointerdown`],[`text-anchor`,`middle`,1,`axis`],[1,`fill`],[1,`line`],[`r`,`5`,1,`dot`],[`role`,`status`,1,`tip`,3,`left`,`top`],[1,`grid`],[`text-anchor`,`end`,1,`axis`],[1,`guide`],[`role`,`status`,1,`tip`],[`scope`,`row`]],template:function(e,a){if(e&1&&(gt(0,`figure`,0),Bl$1(`mouseleave`,function(){return a.hover.set(-1)}),Vc$1(),gt(1,`svg`,1),Bl$1(`pointermove`,function(o){return a.move(o)})(`pointerdown`,function(o){return a.move(o)}),_0(2,Ys,3,7,null,null,Us),_0(4,Zs,2,3,`text`,2,Xs),sn$1(6,`path`,3)(7,`path`,4),ir$1(8,Ks,2,6)(9,Js,1,2,`circle`,5),St(),ir$1(10,td,2,5,`div`,6),Sv(),gt(11,`details`)(12,`summary`),K0(13,`Ver como tabla`),St(),gt(14,`table`)(15,`tbody`),_0(16,ed,5,2,`tr`,null,b0),St()()()()),e&2){let i,o;on$1(),ot(`viewBox`,`0 0 `+a.W+` `+a.H)(`aria-label`,a.alt()),on$1(),w0(a.geo().ticks),on$1(2),w0(a.geo().xs),on$1(2),ot(`d`,a.geo().area),on$1(),ot(`d`,a.geo().line),on$1(),sr$2((i=a.geo().dots[a.hover()])?8:a.geo().dots.length?9:-1,i),on$1(2),sr$2((o=a.tip())?10:-1,o),on$1(6),w0(a.points())}},styles:[`figure[_ngcontent-%COMP%]{position:relative;margin:0}svg[_ngcontent-%COMP%]{display:block;width:100%;height:auto;touch-action:pan-y}.grid[_ngcontent-%COMP%]{stroke:var(--%NS%line);stroke-width:1}.axis[_ngcontent-%COMP%]{fill:var(--%NS%muted);font:12px var(--%NS%font-body)}.fill[_ngcontent-%COMP%]{fill:var(--%NS%brand);opacity:.16}.line[_ngcontent-%COMP%]{fill:none;stroke:var(--%NS%brand);stroke-width:2.5;stroke-linejoin:round;stroke-linecap:round}.guide[_ngcontent-%COMP%]{stroke:var(--%NS%muted);stroke-width:1;stroke-dasharray:3 3}.dot[_ngcontent-%COMP%]{fill:var(--%NS%brand);stroke:var(--%NS%surface);stroke-width:2}.tip[_ngcontent-%COMP%]{position:absolute;transform:translate(-50%);pointer-events:none;white-space:nowrap;padding:6px 10px;border-radius:10px;background:var(--%NS%ink);color:var(--%NS%bg);font-size:.85rem;box-shadow:0 6px 18px #00000040}details[_ngcontent-%COMP%]{margin-top:8px;color:var(--%NS%muted);font-size:.9rem}summary[_ngcontent-%COMP%]{cursor:pointer;padding:6px 0}table[_ngcontent-%COMP%]{border-collapse:collapse;width:100%;max-height:240px;display:block;overflow:auto}th[_ngcontent-%COMP%], td[_ngcontent-%COMP%]{text-align:left;padding:4px 12px 4px 0;border-bottom:1px solid var(--%NS%line);font-weight:400;color:var(--%NS%ink)}`]})};var vc=(()=>{class t{labelPosition=`after`;static ɵfac=function(a){return new(a||t)};static ɵcmp=(function(){return ge$1({type:t,selectors:[[``,`mat-internal-form-field`,``]],hostAttrs:[1,`mdc-form-field`,`mat-internal-form-field`],hostVars:2,hostBindings:function(i,o){i&2&&qe$1(`mdc-form-field--align-end`,o.labelPosition===`before`)},inputs:{labelPosition:`labelPosition`},ngContentSelectors:[`*`],decls:1,vars:0,template:function(i,o){i&1&&(It(),Oe$1(0))},styles:[`.mat-internal-form-field {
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
`],encapsulation:2})})()}return t})();var yi={color:`accent`,clickAction:`check-indeterminate`,disabledInteractive:!1};var nd=new v(`mat-checkbox-default-options`,{providedIn:`root`,factory:()=>yi});var st=(function(t){return t[t.Init=0]=`Init`,t[t.Checked=1]=`Checked`,t[t.Unchecked=2]=`Unchecked`,t[t.Indeterminate=3]=`Indeterminate`,t})(st||{});var vi=class{source;checked};var ki=(()=>{class t{_elementRef=f(W);_changeDetectorRef=f(Bt$1);_ngZone=f(R);_animationsDisabled=Vn$1();_options=f(nd,{optional:!0});_injector=f(B);_signalFormField=null;focus(){this._inputElement.nativeElement.focus()}_createChangeEvent(e){let a=new vi;return a.source=this,a.checked=e,a}_getAnimationTargetElement(){return this._inputElement?.nativeElement}_animationClasses={uncheckedToChecked:`mdc-checkbox--anim-unchecked-checked`,uncheckedToIndeterminate:`mdc-checkbox--anim-unchecked-indeterminate`,checkedToUnchecked:`mdc-checkbox--anim-checked-unchecked`,checkedToIndeterminate:`mdc-checkbox--anim-checked-indeterminate`,indeterminateToChecked:`mdc-checkbox--anim-indeterminate-checked`,indeterminateToUnchecked:`mdc-checkbox--anim-indeterminate-unchecked`};ariaLabel=``;ariaLabelledby=null;ariaDescribedby;ariaExpanded;ariaControls;ariaOwns;_uniqueId;id;get inputId(){return`${this.id||this._uniqueId}-input`}required=!1;labelPosition=`after`;name=null;change=new Z;indeterminateChange=new Z;value;disableRipple=!1;_inputElement;tabIndex;color;disabledInteractive;_onTouched=()=>{};_currentAnimationClass=``;_currentCheckState=st.Init;_controlValueAccessorChangeFn=()=>{};_validatorChangeFn=()=>{};constructor(){f(st$1).load(Gu);let e=f(new mi$1(`tabindex`),{optional:!0});this._options=this._options||yi,this.color=this._options.color||yi.color,this.tabIndex=e==null?0:parseInt(e)||0,this.id=this._uniqueId=f(Co).getId(`mat-mdc-checkbox-`),this.disabledInteractive=this._options?.disabledInteractive??!1}ngOnChanges(e){e.required&&this._validatorChangeFn()}ngOnInit(){this._signalFormField=this._injector.get(Bn,void 0,{optional:!0,self:!0})}ngAfterViewInit(){this._syncIndeterminate(this.indeterminate)}get checked(){return this._checked}set checked(e){e!=this.checked&&(this._checked=e,this._changeDetectorRef.markForCheck())}_checked=!1;get disabled(){return this._disabled}set disabled(e){e!==this.disabled&&(this._disabled=e,this._changeDetectorRef.markForCheck())}_disabled=!1;get indeterminate(){return this._indeterminate()}set indeterminate(e){let a=e!=this._indeterminate();this._indeterminate.set(e),a&&(e?this._transitionCheckState(st.Indeterminate):this._transitionCheckState(this.checked?st.Checked:st.Unchecked),this.indeterminateChange.emit(e)),this._syncIndeterminate(e)}_indeterminate=H(!1);_isRippleDisabled(){return this.disableRipple||this.disabled}_onLabelTextChange(){this._changeDetectorRef.detectChanges()}writeValue(e){this.checked=!!e}registerOnChange(e){this._controlValueAccessorChangeFn=e}registerOnTouched(e){this._onTouched=e}setDisabledState(e){this.disabled=e}validate(e){return this.required&&e.value!==!0&&!this._signalFormField?{required:!0}:null}registerOnValidatorChange(e){this._validatorChangeFn=e}_transitionCheckState(e){let a=this._currentCheckState,i=this._getAnimationTargetElement();if(!(a===e||!i)&&(this._currentAnimationClass&&i.classList.remove(this._currentAnimationClass),this._currentAnimationClass=this._getAnimationClassForCheckStateTransition(a,e),this._currentCheckState=e,this._currentAnimationClass.length>0)){i.classList.add(this._currentAnimationClass);let o=this._currentAnimationClass;this._ngZone.runOutsideAngular(()=>{setTimeout(()=>{i.classList.remove(o)},1e3)})}}_emitChangeEvent(){this._controlValueAccessorChangeFn(this.checked),this.change.emit(this._createChangeEvent(this.checked)),this._inputElement&&(this._inputElement.nativeElement.checked=this.checked)}toggle(){this.checked=!this.checked,this._controlValueAccessorChangeFn(this.checked)}_handleInputClick(){let e=this._options?.clickAction;!this.disabled&&e!==`noop`?(this.indeterminate&&e!==`check`&&Promise.resolve().then(()=>{this._indeterminate.set(!1),this.indeterminateChange.emit(!1)}),this._checked=!this._checked,this._transitionCheckState(this._checked?st.Checked:st.Unchecked),this._emitChangeEvent()):(this.disabled&&this.disabledInteractive||!this.disabled&&e===`noop`)&&(this._inputElement.nativeElement.checked=this.checked,this._inputElement.nativeElement.indeterminate=this.indeterminate)}_onInteractionEvent(e){e.stopPropagation()}_onBlur(){Promise.resolve().then(()=>{this._onTouched(),this._changeDetectorRef.markForCheck()})}_getAnimationClassForCheckStateTransition(e,a){if(this._animationsDisabled)return``;switch(e){case st.Init:if(a===st.Checked)return this._animationClasses.uncheckedToChecked;if(a==st.Indeterminate)return this._checked?this._animationClasses.checkedToIndeterminate:this._animationClasses.uncheckedToIndeterminate;break;case st.Unchecked:return a===st.Checked?this._animationClasses.uncheckedToChecked:this._animationClasses.uncheckedToIndeterminate;case st.Checked:return a===st.Unchecked?this._animationClasses.checkedToUnchecked:this._animationClasses.checkedToIndeterminate;case st.Indeterminate:return a===st.Checked?this._animationClasses.indeterminateToChecked:this._animationClasses.indeterminateToUnchecked}return``}_syncIndeterminate(e){let a=this._inputElement;a&&(a.nativeElement.indeterminate=e)}_onInputClick(){this._handleInputClick()}_preventBubblingFromLabel(e){e.target&&this._inputElement&&e.target!==this._inputElement.nativeElement&&e.stopPropagation()}static ɵfac=function(a){return new(a||t)};static ɵcmp=(function(){let e=[`input`];return ge$1({type:t,selectors:[[`mat-checkbox`]],viewQuery:function(o,r){if(o&1&&Gs$1(e,5),o&2){let c;ar$1(c=cr$1())&&(r._inputElement=c.first)}},hostAttrs:[1,`mat-mdc-checkbox`],hostVars:16,hostBindings:function(o,r){o&2&&(jl$1(`id`,r.id),ot(`tabindex`,null)(`aria-label`,null)(`aria-labelledby`,null),ao(r.color?`mat-`+r.color:`mat-accent`),qe$1(`_mat-animation-noopable`,r._animationsDisabled)(`mdc-checkbox--disabled`,r.disabled)(`mat-mdc-checkbox-disabled`,r.disabled)(`mat-mdc-checkbox-checked`,r.checked)(`mat-mdc-checkbox-disabled-interactive`,r.disabledInteractive))},inputs:{ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`],ariaDescribedby:[0,`aria-describedby`,`ariaDescribedby`],ariaExpanded:[2,`aria-expanded`,`ariaExpanded`,Q],ariaControls:[0,`aria-controls`,`ariaControls`],ariaOwns:[0,`aria-owns`,`ariaOwns`],id:`id`,required:[2,`required`,`required`,Q],labelPosition:`labelPosition`,name:`name`,value:`value`,disableRipple:[2,`disableRipple`,`disableRipple`,Q],tabIndex:[2,`tabIndex`,`tabIndex`,i=>i==null?void 0:Ih(i)],color:`color`,disabledInteractive:[2,`disabledInteractive`,`disabledInteractive`,Q],checked:[2,`checked`,`checked`,Q],disabled:[2,`disabled`,`disabled`,Q],indeterminate:[2,`indeterminate`,`indeterminate`,Q]},outputs:{change:`change`,indeterminateChange:`indeterminateChange`},exportAs:[`matCheckbox`],features:[co([{provide:Se,useExisting:_c$1(()=>t),multi:!0},{provide:fe$1,useExisting:t,multi:!0}]),jt],ngContentSelectors:[`*`],decls:15,vars:23,consts:[[`checkbox`,``],[`input`,``],[`label`,``],[`mat-internal-form-field`,``,3,`click`,`labelPosition`,`for`],[1,`mdc-checkbox`],[`aria-hidden`,`true`,1,`mat-mdc-checkbox-touch-target`],[`type`,`checkbox`,1,`mdc-checkbox__native-control`,3,`blur`,`click`,`change`,`checked`,`indeterminate`,`disabled`,`id`,`required`,`tabIndex`],[`aria-hidden`,`true`,1,`mdc-checkbox__ripple`],[`aria-hidden`,`true`,1,`mdc-checkbox__background`],[`focusable`,`false`,`viewBox`,`0 0 24 24`,1,`mdc-checkbox__checkmark`],[`fill`,`none`,`d`,`M1.73,12.91 8.1,19.28 22.79,4.59`,1,`mdc-checkbox__checkmark-path`],[1,`mdc-checkbox__mixedmark`],[`mat-ripple`,``,`aria-hidden`,`true`,1,`mat-mdc-checkbox-ripple`,`mat-focus-indicator`,3,`matRippleTrigger`,`matRippleDisabled`,`matRippleCentered`],[1,`mat-internal-form-field-label`,`mdc-label`]],template:function(o,r){if(o&1&&(It(),Jr(0,`label`,3),io(`click`,function(s){return r._preventBubblingFromLabel(s)}),Jr(1,`span`,4,0),oo(3,`span`,5),Jr(4,`input`,6,1),io(`blur`,function(){return r._onBlur()})(`click`,function(){return r._onInputClick()})(`change`,function(s){return r._onInteractionEvent(s)}),pi$1(),oo(6,`span`,7),Jr(7,`span`,8),Vc$1(),Jr(8,`svg`,9),oo(9,`path`,10),pi$1(),Sv(),oo(10,`span`,11),pi$1(),oo(11,`span`,12),pi$1(),Jr(12,`span`,13,2),Oe$1(14),pi$1()()),o&2){let c=T0(2);Ll(`labelPosition`,r.labelPosition)(`for`,r.inputId),on$1(4),qe$1(`mdc-checkbox--selected`,r.checked),Ll(`checked`,r.checked)(`indeterminate`,r.indeterminate)(`disabled`,r.disabled&&!r.disabledInteractive)(`id`,r.inputId)(`required`,r.required)(`tabIndex`,r.disabled&&!r.disabledInteractive?-1:r.tabIndex),ot(`aria-label`,r.ariaLabel||null)(`aria-labelledby`,r.ariaLabelledby)(`aria-describedby`,r.ariaDescribedby)(`aria-checked`,r.indeterminate?`mixed`:null)(`aria-controls`,r.ariaControls)(`aria-disabled`,r.disabled&&r.disabledInteractive?!0:null)(`aria-expanded`,r.ariaExpanded)(`aria-owns`,r.ariaOwns)(`name`,r.name)(`value`,r.value),on$1(7),Ll(`matRippleTrigger`,c)(`matRippleDisabled`,r.disableRipple||r.disabled)(`matRippleCentered`,!0)}},dependencies:[zD,vc],styles:[`.mdc-checkbox {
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
`],encapsulation:2})})()}return t})();var kc=(()=>{class t{static ɵfac=function(a){return new(a||t)};static ɵmod=ve$1({type:t});static ɵinj=fe$2({imports:[ki,Un$1]})}return t})();function cd(t,n){if(t&1&&oo(0,`option`,9),t&2){let e=n.$implicit;Ll(`value`,e)}}function ld(t,n){if(t&1&&oo(0,`option`,9),t&2){let e=n.$implicit;Ll(`value`,e)}}var pa=class t{data=f($t);ref=f(A);model=F(g({},this.data.row),{sale:this.data.row.sale??this.data.row.discount});images=(this.data.row.images??[]).join(`
`);save(){let n=this.model,e=F(g({},n),{name:n.name.trim(),category:n.category.trim(),collection:n.collection?.trim()||null,images:this.images.split(`
`).map(a=>a.trim()).filter(Boolean).slice(0,10),sourceUrl:n.sourceUrl?.trim()||void 0,sale:n.sale?Math.min(Math.max(n.sale,0),90):void 0,discount:void 0,sold:n.sold||void 0,featured:n.featured||void 0,new:n.new||void 0,referenceImage:n.referenceImage||void 0,soldAt:n.sold?n.soldAt??Ot():void 0});this.ref.close(e)}static ɵfac=function(e){return new(e||t)};static ɵcmp=ge$1({type:t,selectors:[[`app-edit-dialog`]],decls:54,vars:13,consts:[[`form`,`ngForm`],[`mat-dialog-title`,``],[3,`ngSubmit`],[1,`wide`],[`matInput`,``,`name`,`name`,`required`,``,3,`ngModelChange`,`ngModel`],[`matInput`,``,`type`,`number`,`name`,`price`,`required`,``,`min`,`0`,3,`ngModelChange`,`ngModel`],[`matInput`,``,`type`,`number`,`name`,`sale`,`min`,`0`,`max`,`90`,3,`ngModelChange`,`ngModel`],[`matInput`,``,`name`,`category`,`required`,``,`list`,`categorias`,3,`ngModelChange`,`ngModel`],[`id`,`categorias`],[3,`value`],[`matInput`,``,`name`,`collection`,`list`,`colecciones`,3,`ngModelChange`,`ngModel`],[`id`,`colecciones`],[`matInput`,``,`name`,`images`,`rows`,`4`,3,`ngModelChange`,`ngModel`],[`matInput`,``,`type`,`url`,`name`,`sourceUrl`,3,`ngModelChange`,`ngModel`],[`name`,`featured`,3,`ngModelChange`,`ngModel`],[`name`,`isnew`,3,`ngModelChange`,`ngModel`],[`name`,`sold`,3,`ngModelChange`,`ngModel`],[`name`,`reference`,3,`ngModelChange`,`ngModel`],[`align`,`end`],[`mat-button`,``,`type`,`button`,`mat-dialog-close`,``],[`mat-flat-button`,``,`type`,`submit`,3,`disabled`]],template:function(e,a){if(e&1){let i=lh();Jr(0,`h2`,1),K0(1),pi$1(),Jr(2,`form`,2,0),io(`ngSubmit`,function(){return a.save()}),Jr(4,`mat-dialog-content`)(5,`mat-form-field`,3)(6,`mat-label`),K0(7,`Nombre`),pi$1(),Jr(8,`input`,4),eT(),rw(`ngModelChange`,function(r){return Ur$1(i),tN(a.model.name,r)||(a.model.name=r),Hr$1(r)}),pi$1()(),Jr(9,`mat-form-field`)(10,`mat-label`),K0(11,`Precio (COP)`),pi$1(),Jr(12,`input`,5),eT(),rw(`ngModelChange`,function(r){return Ur$1(i),tN(a.model.price,r)||(a.model.price=r),Hr$1(r)}),pi$1()(),Jr(13,`mat-form-field`)(14,`mat-label`),K0(15,`Descuento real (%)`),pi$1(),Jr(16,`input`,6),eT(),rw(`ngModelChange`,function(r){return Ur$1(i),tN(a.model.sale,r)||(a.model.sale=r),Hr$1(r)}),pi$1(),Jr(17,`mat-hint`),K0(18,`El cliente paga el precio menos este porcentaje`),pi$1()(),Jr(19,`mat-form-field`)(20,`mat-label`),K0(21,`Categoría`),pi$1(),Jr(22,`input`,7),eT(),rw(`ngModelChange`,function(r){return Ur$1(i),tN(a.model.category,r)||(a.model.category=r),Hr$1(r)}),pi$1(),Jr(23,`datalist`,8),_0(24,cd,1,1,`option`,9,y0),pi$1()(),Jr(26,`mat-form-field`)(27,`mat-label`),K0(28,`Colección`),pi$1(),Jr(29,`input`,10),eT(),rw(`ngModelChange`,function(r){return Ur$1(i),tN(a.model.collection,r)||(a.model.collection=r),Hr$1(r)}),pi$1(),Jr(30,`datalist`,11),_0(31,ld,1,1,`option`,9,y0),pi$1()(),Jr(33,`mat-form-field`,3)(34,`mat-label`),K0(35,`Fotos (una URL por línea, máximo 10)`),pi$1(),Jr(36,`textarea`,12),eT(),rw(`ngModelChange`,function(r){return Ur$1(i),tN(a.images,r)||(a.images=r),Hr$1(r)}),pi$1()(),Jr(37,`mat-form-field`,3)(38,`mat-label`),K0(39,`Enlace del sitio oficial`),pi$1(),Jr(40,`input`,13),eT(),rw(`ngModelChange`,function(r){return Ur$1(i),tN(a.model.sourceUrl,r)||(a.model.sourceUrl=r),Hr$1(r)}),pi$1()(),Jr(41,`mat-checkbox`,14),eT(),rw(`ngModelChange`,function(r){return Ur$1(i),tN(a.model.featured,r)||(a.model.featured=r),Hr$1(r)}),K0(42,`Destacado`),pi$1(),Jr(43,`mat-checkbox`,15),eT(),rw(`ngModelChange`,function(r){return Ur$1(i),tN(a.model.new,r)||(a.model.new=r),Hr$1(r)}),K0(44,`Nuevo`),pi$1(),Jr(45,`mat-checkbox`,16),eT(),rw(`ngModelChange`,function(r){return Ur$1(i),tN(a.model.sold,r)||(a.model.sold=r),Hr$1(r)}),K0(46,`Vendido`),pi$1(),Jr(47,`mat-checkbox`,17),eT(),rw(`ngModelChange`,function(r){return Ur$1(i),tN(a.model.referenceImage,r)||(a.model.referenceImage=r),Hr$1(r)}),K0(48,`Foto de referencia`),pi$1()(),Jr(49,`mat-dialog-actions`,18)(50,`button`,19),K0(51,`Cancelar`),pi$1(),Jr(52,`button`,20),K0(53,`Guardar`),pi$1()()()}if(e&2){let i=T0(3);on$1(),J_(a.data.isNew?`Nuevo producto`:`Editar producto`),on$1(7),nw(`ngModel`,a.model.name),nT(),on$1(4),nw(`ngModel`,a.model.price),nT(),on$1(4),nw(`ngModel`,a.model.sale),nT(),on$1(6),nw(`ngModel`,a.model.category),nT(),on$1(2),w0(a.data.categories),on$1(5),nw(`ngModel`,a.model.collection),nT(),on$1(2),w0(a.data.collections),on$1(5),nw(`ngModel`,a.images),nT(),on$1(4),nw(`ngModel`,a.model.sourceUrl),nT(),on$1(),nw(`ngModel`,a.model.featured),nT(),on$1(2),nw(`ngModel`,a.model.new),nT(),on$1(2),nw(`ngModel`,a.model.sold),nT(),on$1(2),nw(`ngModel`,a.model.referenceImage),nT(),on$1(5),Ll(`disabled`,i.invalid)}},dependencies:[jr$1,Pr$1,Lr$1,zr$1,mn$1,er$1,Rr$1,Or$1,kn,Ui,Hi,Qi,xt,ZY,RO,kc,ki,He$1,Be,je$1,Ve$1,ze$1,Dt,Xn$1,Mt,Nt,qa$1,Ua$1],styles:[`mat-dialog-content[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px 12px;padding-top:8px!important}.wide[_ngcontent-%COMP%]{grid-column:1/-1}@media(max-width:560px){mat-dialog-content[_ngcontent-%COMP%]{grid-template-columns:minmax(0,1fr)}}`]})};var mn={owner:`alobuuls`,name:`universo-coleccionista`,pagesBranch:`gh-pages`};var Mc=`https://api.github.com`;var un=class extends Error{constructor(e,a){super(a);this.status=e}status};var wi=t=>({Authorization:`Bearer ${t}`,Accept:`application/vnd.github+json`,"X-GitHub-Api-Version":`2022-11-28`});function sd(t){let n=new TextEncoder().encode(t),e=``;for(let a=0;a<n.length;a+=32768)e+=String.fromCharCode(...n.subarray(a,a+32768));return btoa(e)}function Ci(t){return t===401?`El token no es válido o venció. Crea uno nuevo y vuelve a conectarlo.`:t===403||t===404?`El token no tiene permiso para escribir en este repositorio (necesita "Contents: Read and write").`:t===409||t===422?`GitHub rechazó el cambio porque el archivo cambió a la vez. Vuelve a intentarlo.`:`GitHub respondi\xF3 con error ${t}.`}async function Cc(t,n,e,a,i,o=fetch){let r=`${Mc}/repos/${mn.owner}/${mn.name}/contents/${e}`;for(let c=0;;c++){let s=await o(`${r}?ref=${encodeURIComponent(n)}`,{headers:wi(t),cache:`no-store`});if(!s.ok&&s.status!==404)throw new un(s.status,Ci(s.status));let l=s.ok?(await s.json()).sha:void 0,b=await o(r,{method:`PUT`,headers:F(g({},wi(t)),{"Content-Type":`application/json`}),body:JSON.stringify(g({message:i,content:sd(a),branch:n},l?{sha:l}:{}))});if(b.ok)return;if(!(c===0&&(b.status===409||b.status===422)))throw new un(b.status,Ci(b.status))}}async function Sc(t,n,e=fetch){let a=`Actualiza db.json desde el panel admin`;await Cc(t,mn.pagesBranch,`data/db.json`,n,a,e);try{let i=await e(`${Mc}/repos/${mn.owner}/${mn.name}`,{headers:wi(t),cache:`no-store`});if(!i.ok)throw new un(i.status,Ci(i.status));let{default_branch:o}=await i.json();return await Cc(t,o,`public/data/db.json`,n,a,e),{pages:!0,sourceError:null}}catch(i){return{pages:!0,sourceError:i instanceof Error?i.message:`No se pudo guardar en la rama principal.`}}}var dd=(t,n)=>n.name;function md(t,n){if(t&1&&(gt(0,`li`)(1,`span`,4),K0(2),St(),gt(3,`span`,5),sn$1(4,`i`),St(),gt(5,`span`,6),K0(6),St()()),t&2){let e=n.$implicit,a=so(2);on$1(),jl$1(`title`,e.name),on$1(),J_(e.name),on$1(),uh(`width`,e.total/a.max()*100,`%`),on$1(),uh(`width`,e.total?e.sold/e.total*100:0,`%`),on$1(2),ew(``,e.sold,` de `,e.total)}}function ud(t,n){if(t&1&&(gt(0,`ol`),_0(1,md,7,8,`li`,null,dd),St()),t&2){let e=so();on$1(),w0(e.top())}}function bd(t,n){t&1&&(gt(0,`p`,3),K0(1,`Todavía no hay ventas para mostrar.`),St())}var ha=class t{items=lo.required();limit=lo(8);top=vt(()=>this.items().filter(n=>n.sold>0).map(n=>F(g({},n),{total:n.sold+n.available})).sort((n,e)=>e.sold-n.sold||e.total-n.total).slice(0,this.limit()));max=vt(()=>Math.max(1,...this.top().map(n=>n.total)));static ɵfac=function(e){return new(e||t)};static ɵcmp=ge$1({type:t,selectors:[[`app-ranking`]],inputs:{items:[1,`items`],limit:[1,`limit`]},decls:7,vars:1,consts:[[`aria-hidden`,`true`,1,`legend`],[1,`sold`],[1,`all`],[1,`none`],[1,`name`,3,`title`],[1,`track`],[1,`num`]],template:function(e,a){e&1&&(gt(0,`div`,0)(1,`span`,1),K0(2,`Vendidos`),St(),gt(3,`span`,2),K0(4,`Del total`),St()(),ir$1(5,ud,3,0,`ol`)(6,bd,2,0,`p`,3)),e&2&&(on$1(5),sr$2(a.top().length?5:6))},styles:[`ol[_ngcontent-%COMP%]{list-style:none;margin:0;padding:0;display:grid;gap:10px}li[_ngcontent-%COMP%]{display:grid;grid-template-columns:minmax(80px,150px) 1fr auto;align-items:center;gap:4px 12px}.name[_ngcontent-%COMP%]{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:.9rem}.track[_ngcontent-%COMP%]{display:block;height:14px;min-width:6px;border-radius:0 4px 4px 0;background:var(--%NS%brand-soft);overflow:hidden}.track[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{display:block;height:100%;min-width:0;background:var(--%NS%brand);border-radius:0 4px 4px 0}.track[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]:not([style*="width: 0%"]){min-width:4px}.num[_ngcontent-%COMP%]{min-width:64px;text-align:right;font-size:.85rem;color:var(--%NS%muted);font-variant-numeric:tabular-nums}.legend[_ngcontent-%COMP%]{display:flex;gap:16px;margin-bottom:10px;color:var(--%NS%muted);font-size:.8rem}.legend[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]:before{content:"";display:inline-block;width:12px;height:12px;margin-right:6px;border-radius:3px;vertical-align:-1px}.legend[_ngcontent-%COMP%]   .sold[_ngcontent-%COMP%]:before{background:var(--%NS%brand)}.legend[_ngcontent-%COMP%]   .all[_ngcontent-%COMP%]:before{background:var(--%NS%brand-soft);border:1px solid var(--%NS%line)}.none[_ngcontent-%COMP%]{margin:0;color:var(--%NS%muted)}@media(max-width:520px){li[_ngcontent-%COMP%]{grid-template-columns:1fr auto}.track[_ngcontent-%COMP%]{grid-column:1/-1;grid-row:2}}`]})};function pd(t,n){if(t&1&&(Jr(0,`tr`)(1,`th`,7),K0(2),pi$1(),Jr(3,`td`),K0(4),pN(5,`currency`),pi$1(),Jr(6,`td`),K0(7),pN(8,`currency`),pi$1()()),t&2){let e=n.$implicit;qe$1(`big`,e.from-e.to>3e3),on$1(2),J_(e.row.name),on$1(2),J_(mN(5,5,e.from,`COP`,`symbol-narrow`,`1.0-0`)),on$1(3),J_(mN(8,10,e.to,`COP`,`symbol-narrow`,`1.0-0`))}}var ga=class t{changes=f($t);static ɵfac=function(e){return new(e||t)};static ɵcmp=ge$1({type:t,selectors:[[`app-round-dialog`]],decls:25,vars:3,consts:[[`mat-dialog-title`,``],[1,`intro`],[`scope`,`col`],[3,`big`],[`align`,`end`],[`mat-button`,``,`type`,`button`,`mat-dialog-close`,``],[`mat-flat-button`,``,`type`,`button`,3,`mat-dialog-close`],[`scope`,`row`]],template:function(e,a){e&1&&(Jr(0,`h2`,0),K0(1,`Terminar precios en 900`),pi$1(),Jr(2,`mat-dialog-content`)(3,`p`,1),K0(4,` Cambiarán `),Jr(5,`strong`),K0(6),pi$1(),K0(7,` precios. Los que ya terminan en 900 no se tocan. Un 25.000 pasa a 24.900 y, desde 20.000, un 51.765 pasa a 49.900 (si queda a 3.000 o menos de un 4.900 o 9.900). Los productos que bajan más de 3.000 aparecen marcados. `),pi$1(),Jr(8,`table`)(9,`thead`)(10,`tr`)(11,`th`,2),K0(12,`Producto`),pi$1(),Jr(13,`th`,2),K0(14,`Antes`),pi$1(),Jr(15,`th`,2),K0(16,`Después`),pi$1()()(),Jr(17,`tbody`),_0(18,pd,9,15,`tr`,3,b0),pi$1()()(),Jr(20,`mat-dialog-actions`,4)(21,`button`,5),K0(22,`Cancelar`),pi$1(),Jr(23,`button`,6),K0(24),pi$1()()),e&2&&(on$1(6),J_(a.changes.length),on$1(12),w0(a.changes),on$1(5),Ll(`mat-dialog-close`,!0),on$1(),dh(`Cambiar `,a.changes.length,` precios`))},dependencies:[ZY,RO,He$1,Be,je$1,Ve$1,ze$1,fR],styles:[`.intro[_ngcontent-%COMP%]{margin:0 0 12px;color:var(--%NS%muted)}table[_ngcontent-%COMP%]{width:100%;border-collapse:collapse}th[_ngcontent-%COMP%], td[_ngcontent-%COMP%]{padding:6px 8px;text-align:left;border-bottom:1px solid var(--%NS%line);font-weight:400}th[_ngcontent-%COMP%]{max-width:260px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}thead[_ngcontent-%COMP%]   th[_ngcontent-%COMP%]{color:var(--%NS%muted);font-size:.85rem}td[_ngcontent-%COMP%]{text-align:right;white-space:nowrap}td[_ngcontent-%COMP%]:last-child{font-weight:700}.big[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]:last-child{color:var(--%NS%danger)}`]})};var Tc=`123456`;var hd=t=>[`todos`,`Todos`,t];var gd=t=>[`disponibles`,`Disponibles`,t];var fd=t=>[`vendidos`,`Vendidos`,t];var _d=t=>[`sinfoto`,`Sin foto`,t];var xd=(t,n,e,a)=>[t,n,e,a];var yd=t=>({title:`Por categoría`,list:t});var vd=t=>({title:`Por colección`,list:t});var kd=(t,n)=>[t,n];var wd=t=>({row:t});var Cd=(t,n)=>n[0];var Md=(t,n)=>n.title;var Sd=(t,n)=>n.name;function Td(t,n){t&1&&(Jr(0,`p`,10),K0(1,`La contraseña no es correcta.`),pi$1())}function Nd(t,n){if(t&1){let e=lh();Jr(0,`form`,8),io(`submit`,function(i){Ur$1(e);let o=T0(7),r=so();return Hr$1(r.login(i,o.value))}),Jr(1,`h1`),K0(2,`Panel de la tienda`),pi$1(),Jr(3,`mat-form-field`)(4,`mat-label`),K0(5,`Contraseña`),pi$1(),oo(6,`input`,9,0),pi$1(),ir$1(8,Td,2,0,`p`,10),Jr(9,`button`,11),K0(10,`Entrar`),pi$1()()}if(t&2){let e=so();on$1(8),sr$2(e.wrong()?8:-1)}}function Ed(t,n){t&1&&(Jr(0,`p`,7),K0(1,`No se pudo leer public/data/db.json.`),pi$1())}function Id(t,n){t&1&&K0(0,` El db.json publicado cambió desde que empezaste este borrador. `)}function Pd(t,n){if(t&1){let e=lh();Jr(0,`button`,51),io(`click`,function(){Ur$1(e);let i=so(3);return Hr$1(i.publish())}),Jr(1,`mat-icon`),K0(2),pi$1(),K0(3),pi$1()}if(t&2){let e=so(3);Ll(`disabled`,e.publishing()),on$1(2),J_(e.publishing()?`hourglass_top`:`rocket_launch`),on$1(),dh(` `,e.publishing()?`Publicando…`:`Publicar en la tienda`,` `)}}function Dd(t,n){if(t&1){let e=lh();Jr(0,`button`,25),io(`click`,function(){Ur$1(e);let i=so(3);return Hr$1(i.showToken.set(!0))}),Jr(1,`mat-icon`),K0(2,`link`),pi$1(),K0(3,` Conectar GitHub para publicar`),pi$1()}}function Ad(t,n){if(t&1){let e=lh();Jr(0,`mat-icon`),K0(1,`edit_note`),pi$1(),Jr(2,`p`)(3,`strong`),K0(4,`Tienes cambios sin publicar`),pi$1(),Jr(5,`span`),K0(6,` Solo tú los ves hasta que los publiques. `),ir$1(7,Id,1,0),pi$1()(),Jr(8,`div`,47),ir$1(9,Pd,4,3,`button`,48)(10,Dd,4,0,`button`,49),Jr(11,`button`,50),io(`click`,function(){Ur$1(e);let i=so(2);return Hr$1(i.download())}),Jr(12,`mat-icon`),K0(13,`download`),pi$1(),K0(14,` Descargar`),pi$1(),Jr(15,`button`,50),io(`click`,function(){Ur$1(e);let i=so(2);return Hr$1(i.discard())}),K0(16,`Descartar`),pi$1()()}if(t&2){let e=so(2);on$1(7),sr$2(e.stale()?7:-1),on$1(2),sr$2(e.token()?9:10),on$1(2),Ll(`disabled`,e.publishing()),on$1(4),Ll(`disabled`,e.publishing())}}function Rd(t,n){t&1&&K0(0,` GitHub conectado. `)}function Od(t,n){t&1&&K0(0,` Para publicar con un clic, conecta GitHub. `)}function Bd(t,n){if(t&1){let e=lh();Jr(0,`mat-icon`,52),K0(1,`check_circle`),pi$1(),Jr(2,`p`)(3,`strong`),K0(4,`Todo está publicado`),pi$1(),Jr(5,`span`),ir$1(6,Rd,1,0)(7,Od,1,0),pi$1()(),Jr(8,`div`,47)(9,`button`,16),io(`click`,function(){Ur$1(e);let i=so(2);return Hr$1(i.showToken.set(!i.showToken()))}),Jr(10,`mat-icon`),K0(11,`settings`),pi$1(),K0(12),pi$1()()}if(t&2){let e=so(2);on$1(6),sr$2(e.token()?6:7),on$1(6),dh(` `,e.token()?`Conexión con GitHub`:`Conectar GitHub`)}}function Ld(t,n){if(t&1){let e=lh();Jr(0,`button`,16),io(`click`,function(){Ur$1(e);let i=so(3);return Hr$1(i.forgetToken())}),K0(1,`Quitar token`),pi$1()}}function Vd(t,n){if(t&1){let e=lh();Jr(0,`section`,18)(1,`h2`),K0(2,`Publicar con un clic`),pi$1(),Jr(3,`ol`)(4,`li`),K0(5,`En GitHub abre `),Jr(6,`strong`),K0(7,`Settings → Developer settings → Fine-grained tokens`),pi$1(),K0(8,` y crea un token.`),pi$1(),Jr(9,`li`),K0(10,`Elige solo el repositorio `),Jr(11,`code`),K0(12,`universo-coleccionista`),pi$1(),K0(13,` y el permiso `),Jr(14,`strong`),K0(15,`Contents: Read and write`),pi$1(),K0(16,`.`),pi$1(),Jr(17,`li`),K0(18,`Pégalo aquí. Se guarda solo en este navegador.`),pi$1()(),Jr(19,`div`,53)(20,`mat-form-field`,54)(21,`mat-label`),K0(22,`Token de GitHub`),pi$1(),oo(23,`input`,55,4),pi$1(),Jr(25,`button`,25),io(`click`,function(){Ur$1(e);let i=T0(24),o=so(2);return Hr$1(o.saveToken(i.value))}),K0(26,`Guardar`),pi$1(),ir$1(27,Ld,2,0,`button`,56),Jr(28,`button`,16),io(`click`,function(){Ur$1(e);let i=so(2);return Hr$1(i.showToken.set(!1))}),K0(29,`Cerrar`),pi$1()()()}if(t&2){let e=so(2);on$1(23),Ll(`placeholder`,e.token()?`Ya hay uno guardado`:`github_pat_…`),on$1(4),sr$2(e.token()?27:-1)}}function Fd(t,n){if(t&1){let e=lh();Jr(0,`button`,57),io(`click`,function(){let i=Ur$1(e).$implicit,o=so(2);return o.filter.set(i[0]),Hr$1(o.limit.set(30))}),K0(1),Jr(2,`span`),K0(3),pi$1()()}if(t&2){let e=n.$implicit,a=so(2);qe$1(`on`,a.filter()===e[0]),ot(`aria-pressed`,a.filter()===e[0]),on$1(),dh(` `,e[1],` `),on$1(2),J_(e[2])}}function $d(t,n){if(t&1&&(Jr(0,`s`),K0(1),pN(2,`currency`),pi$1()),t&2){let e=so().$implicit;on$1(),J_(mN(2,1,e.price,`COP`,`symbol-narrow`,`1.0-0`))}}function zd(t,n){t&1&&(Jr(0,`span`,67),K0(1,`Vendido`),pi$1())}function Hd(t,n){t&1&&(Jr(0,`span`,68)(1,`mat-icon`),K0(2,`star`),pi$1(),K0(3,` Destacado`),pi$1())}function Gd(t,n){t&1&&(Jr(0,`span`,69),K0(1,`Nuevo`),pi$1())}function qd(t,n){if(t&1&&(Jr(0,`span`,70),K0(1),pi$1()),t&2){let e=so(2).$implicit;on$1(),dh(`-`,e.sale??e.discount,`%`)}}function jd(t,n){if(t&1&&(Jr(0,`div`,63),ir$1(1,zd,2,0,`span`,67),ir$1(2,Hd,4,0,`span`,68),ir$1(3,Gd,2,0,`span`,69),ir$1(4,qd,2,1,`span`,70),pi$1()),t&2){let e=so().$implicit;on$1(),sr$2(e.sold?1:-1),on$1(),sr$2(e.featured?2:-1),on$1(),sr$2(e.new?3:-1),on$1(),sr$2(e.sale??e.discount?4:-1)}}function Wd(t,n){if(t&1){let e=lh();Jr(0,`li`),oo(1,`img`,58),Jr(2,`div`,59)(3,`strong`),K0(4),pi$1(),Jr(5,`div`,60)(6,`span`,61),K0(7),pN(8,`currency`),pi$1(),ir$1(9,$d,3,6,`s`),Jr(10,`span`),K0(11),pi$1(),Jr(12,`span`,62),K0(13),pi$1()(),ir$1(14,jd,5,4,`div`,63),pi$1(),Jr(15,`div`,64)(16,`button`,38),io(`click`,function(){let i=Ur$1(e).$implicit,o=so(2);return Hr$1(o.toggleSold(i))}),K0(17),pi$1(),Jr(18,`button`,65),io(`click`,function(){let i=Ur$1(e).$implicit,o=so(2);return Hr$1(o.edit(i))}),Jr(19,`mat-icon`),K0(20,`edit`),pi$1()(),Jr(21,`button`,66)(22,`mat-icon`),K0(23,`more_vert`),pi$1()()()()}if(t&2){let e=n.$implicit;so();let a=T0(54),i=so();qe$1(`sold`,e.sold),on$1(),Ll(`src`,i.photo(e)),on$1(3),J_(e.name),on$1(3),J_(mN(8,14,i.price(e),`COP`,`symbol-narrow`,`1.0-0`)),on$1(2),sr$2(i.price(e)!==e.price?9:-1),on$1(2),J_(e.category),on$1(2),J_(e.id),on$1(),sr$2(e.sold||e.featured||e.new||(e.sale??e.discount)?14:-1),on$1(3),J_(e.sold?`Volver a vender`:`Marcar vendido`),on$1(),ot(`aria-label`,`Editar `+e.name),on$1(3),Ll(`matMenuTriggerFor`,a)(`matMenuTriggerData`,cN(19,wd,e)),ot(`aria-label`,`Más acciones de `+e.name)}}function Qd(t,n){t&1&&(Jr(0,`li`,32)(1,`mat-icon`),K0(2,`search_off`),pi$1(),K0(3,` No hay productos con ese filtro.`),pi$1())}function Ud(t,n){if(t&1){let e=lh();Jr(0,`button`,27),io(`click`,function(){let i=Ur$1(e).row,o=so(2);return Hr$1(o.toggleFeatured(i))}),Jr(1,`mat-icon`),K0(2),pi$1(),K0(3),pi$1(),Jr(4,`button`,27),io(`click`,function(){let i=Ur$1(e).row,o=so(2);return Hr$1(o.toggleNew(i))}),Jr(5,`mat-icon`),K0(6,`fiber_new`),pi$1(),K0(7),pi$1(),Jr(8,`button`,71),io(`click`,function(){let i=Ur$1(e).row,o=so(2);return Hr$1(o.remove(i))}),Jr(9,`mat-icon`),K0(10,`delete`),pi$1(),K0(11,` Eliminar`),pi$1()}if(t&2){let e=n.row;on$1(2),J_(e.featured?`star`:`star_outline`),on$1(),dh(` `,e.featured?`Quitar destacado`:`Destacar`),on$1(4),dh(` `,e.new?`Quitar "Nuevo"`:`Marcar como nuevo`)}}function Xd(t,n){if(t&1){let e=lh();Jr(0,`div`,34)(1,`p`),K0(2),pi$1(),Jr(3,`button`,38),io(`click`,function(){Ur$1(e);let i=so(2);return Hr$1(i.limit.set(i.limit()+30))}),K0(4,`Ver 30 más`),pi$1()()}if(t&2){let e=so(2);on$1(2),ew(`Mostrando `,e.limit(),` de `,e.filtered().length)}}function Yd(t,n){t&1&&(K0(0,` Este navegador `),Jr(1,`strong`),K0(2,`no cuenta`),pi$1(),K0(3,` visitas. `))}function Zd(t,n){t&1&&(K0(0,` Este navegador `),Jr(1,`strong`),K0(2,`cuenta`),pi$1(),K0(3,` visitas. `))}function Kd(t,n){if(t&1&&(K0(0,` Las visitas se cuentan `),Jr(1,`strong`),K0(2),pi$1(),K0(3,`. `)),t&2){let e=so(3);on$1(2),dh(`desde el `,e.longDate(e.since()))}}function Jd(t,n){t&1&&(K0(0,` Se muestran `),Jr(1,`strong`),K0(2,`todas`),pi$1(),K0(3,` las visitas desde que empezó el contador. `))}function tm(t,n){if(t&1){let e=lh();Jr(0,`button`,16),io(`click`,function(){Ur$1(e);let i=so(3);return Hr$1(i.resetVisits(!1))}),K0(1,`Ver todas`),pi$1()}}function em(t,n){if(t&1){let e=lh();Jr(0,`p`,37)(1,`mat-icon`),K0(2,`restart_alt`),pi$1(),Jr(3,`span`),ir$1(4,Kd,4,1)(5,Jd,4,0),pi$1(),Jr(6,`button`,38),io(`click`,function(){Ur$1(e);let i=so(2);return Hr$1(i.resetVisits(!0))}),K0(7,`Poner en 0 desde hoy`),pi$1(),ir$1(8,tm,2,0,`button`,56),pi$1()}if(t&2){let e=so(2);on$1(4),sr$2(e.since()?4:5),on$1(4),sr$2(e.since()?8:-1)}}function nm(t,n){t&1&&K0(0,` No se pudo leer el contador. Activa en GoatCounter la opción “Allow adding visitor counts on your website”. `)}function am(t,n){if(t&1&&(Jr(0,`p`),ir$1(1,nm,1,0),Jr(2,`a`,72),K0(3,` Ver visitas por día y por producto `),pi$1()()),t&2){let e=so(2);on$1(),sr$2(e.visitsError()?1:-1),on$1(),Ll(`href`,`https://`+e.analytics.code()+`.goatcounter.com`,gy)}}function im(t,n){t&1&&(Jr(0,`p`),K0(1,`Para contar visitas, crea una cuenta en goatcounter.com y escribe tu código en public/data/estadisticas.json.`),pi$1())}function om(t,n){if(t&1&&K0(0),t&2){so();let e=rN(0);dh(` `,e.week.prevCount?``:`sin ventas la semana pasada`,` `)}}function rm(t,n){if(t&1&&(Jr(0,`b`),K0(1),pi$1(),K0(2,` vs la semana pasada `)),t&2){so();let e=rN(0),a=so(2);qe$1(`up`,e.week.pct>0)(`down`,e.week.pct<0),on$1(),J_(a.pct(e.week.pct))}}function cm(t,n){if(t&1&&(Jr(0,`p`,41),K0(1),Jr(2,`code`),K0(3,`"soldAt": "2026-12-17"`),pi$1(),K0(4,` en el db.json.`),pi$1()),t&2){let e=so(3);on$1(),ew(``,e.sales().withoutDate,` `,e.sales().withoutDate===1?`vendido no tiene`:`vendidos no tienen`,` fecha de venta (se marcaron directo en db.json), por eso no salen aquí. Edita el producto y se le pone la de hoy, o agrega `)}}function lm(t,n){if(t&1){let e=lh();iw(0),Jr(1,`dl`,73)(2,`div`)(3,`dt`),K0(4,`Hoy`),pi$1(),Jr(5,`dd`),K0(6),pi$1(),Jr(7,`span`),K0(8),pi$1()(),Jr(9,`div`)(10,`dt`),K0(11,`Esta semana`),pi$1(),Jr(12,`dd`),K0(13),pi$1(),Jr(14,`span`),K0(15),ir$1(16,om,1,1)(17,rm,3,5),pi$1()(),Jr(18,`div`)(19,`dt`),K0(20,`Promedio por día`),pi$1(),Jr(21,`dd`),K0(22),pi$1(),Jr(23,`span`),K0(24,`vendidos desde la primera venta`),pi$1()(),Jr(25,`div`)(26,`dt`),K0(27,`Venta promedio`),pi$1(),Jr(28,`dd`),K0(29),pi$1(),Jr(30,`span`),K0(31,`por producto vendido`),pi$1()()(),Jr(32,`div`,74)(33,`dl`,75)(34,`div`)(35,`dt`),K0(36,`Día que más se vendió`),pi$1(),Jr(37,`dd`),K0(38),pi$1(),Jr(39,`span`),K0(40),pi$1()(),Jr(41,`div`)(42,`dt`),K0(43,`Mejor día de la semana`),pi$1(),Jr(44,`dd`),K0(45),pi$1(),Jr(46,`span`),K0(47),pi$1()()(),Jr(48,`mat-button-toggle-group`,76),io(`change`,function(i){Ur$1(e);let o=so(2);return Hr$1(o.metric.set(i.value))}),Jr(49,`mat-button-toggle`,77),K0(50,`Unidades`),pi$1(),Jr(51,`mat-button-toggle`,78),K0(52,`Dinero`),pi$1()(),Jr(53,`mat-button-toggle-group`,79),io(`change`,function(i){Ur$1(e);let o=so(2);return Hr$1(o.range.set(i.value))}),Jr(54,`mat-button-toggle`,80),K0(55,`Últimos 30 días`),pi$1(),Jr(56,`mat-button-toggle`,81),K0(57,`Todo`),pi$1()()(),Jr(58,`div`,44)(59,`h3`),K0(60),pi$1(),Jr(61,`p`,82),K0(62,`Va sumando todo lo vendido: mientras más empinada la línea, mejor va la tienda.`),pi$1(),oo(63,`app-trend`,83),pi$1(),Jr(64,`div`,43)(65,`div`,44)(66,`h3`),K0(67),pi$1(),oo(68,`app-bars`,84),pi$1(),Jr(69,`div`,44)(70,`h3`),K0(71),pi$1(),Jr(72,`p`,82),K0(73,`De lunes a domingo.`),pi$1(),oo(74,`app-bars`,85),pi$1()(),Jr(75,`div`,43)(76,`div`,44)(77,`h3`),K0(78),pi$1(),oo(79,`app-bars`,86),pi$1(),Jr(80,`div`,44)(81,`h3`),K0(82,`Mapa de calor · últimas 12 semanas`),pi$1(),Jr(83,`p`,82),K0(84,`Cada cuadro es un día. Más oscuro, más ventas.`),pi$1(),oo(85,`app-heatmap`,87),pi$1()(),ir$1(86,cm,5,2,`p`,41)}if(t&2){let e=so(2),a=nN(e.summary());on$1(6),ew(``,a.today.count,` `,a.today.count===1?`vendido`:`vendidos`),on$1(2),J_(e.money(a.today.value)),on$1(5),ew(``,a.week.count,` `,a.week.count===1?`vendido`:`vendidos`),on$1(2),dh(` `,e.money(a.week.value),` · `),on$1(),sr$2(a.week.pct===null?16:17),on$1(6),J_(a.perDay.toFixed(1).replace(`.`,`,`)),on$1(7),J_(e.money(a.ticket)),on$1(9),ew(``,e.sales().best.count,` `,e.sales().best.count===1?`vendido`:`vendidos`),on$1(2),J_(e.longDate(e.sales().best.date)),on$1(5),J_(e.weekBars()[e.bestWeekday()].long),on$1(2),dh(``,e.weekBars()[e.bestWeekday()].text,` en total`),on$1(),Ll(`value`,e.metric()),on$1(5),Ll(`value`,e.range()),on$1(7),J_(e.metric()===`dinero`?`Dinero acumulado`:`Vendidos acumulados`),on$1(3),Ll(`points`,e.trend())(`format`,e.axis),on$1(4),J_(e.metric()===`dinero`?`Dinero vendido por día`:`Vendidos por día`),on$1(),Ll(`bars`,e.dayBars())(`best`,e.bestIndex())(`format`,e.axis),on$1(3),J_(e.metric()===`dinero`?`Dinero vendido por semana`:`Vendidos por semana`),on$1(3),Ll(`bars`,e.weekData())(`best`,e.bestWeek())(`format`,e.axis),on$1(4),J_(e.metric()===`dinero`?`Dinero vendido por día de la semana`:`Vendidos por día de la semana`),on$1(),Ll(`bars`,e.weekBars())(`best`,e.bestWeekday())(`format`,e.axis),on$1(6),Ll(`days`,e.heat()),on$1(),sr$2(e.sales().withoutDate?86:-1)}}function sm(t,n){if(t&1&&(K0(0),Jr(1,`code`),K0(2,`"soldAt": "2026-12-17"`),pi$1(),K0(3,` en el db.json. `)),t&2){let e=so(3);dh(` Los `,e.sales().withoutDate,` vendidos que hay se marcaron sin fecha: agrega `)}}function dm(t,n){t&1&&K0(0,` Cuando marques un producto como vendido en este panel, aquí verás las gráficas. `)}function mm(t,n){if(t&1&&(Jr(0,`p`,41),K0(1,` Todavía no hay ventas con fecha. `),ir$1(2,sm,4,1)(3,dm,1,0),pi$1()),t&2){let e=so(2);on$1(2),sr$2(e.sales().withoutDate?2:3)}}function um(t,n){if(t&1&&(Jr(0,`div`,42)(1,`div`,44)(2,`h3`),K0(3,`Vendido y por vender`),pi$1(),oo(4,`app-donut`,88),pi$1(),Jr(5,`div`,44)(6,`h3`),K0(7,`Por categoría`),pi$1(),oo(8,`app-donut`,89),pi$1(),Jr(9,`div`,44)(10,`h3`),K0(11,`Por colección`),pi$1(),oo(12,`app-donut`,90),pi$1()()),t&2){so();let e=rN(58),a=so();on$1(4),Ll(`slices`,a.stateSlices())(`centerTop`,a.soldPercent()),on$1(4),Ll(`slices`,a.categorySlices())(`centerTop`,``+e.sold),on$1(4),Ll(`slices`,a.collectionSlices())(`inner`,0)}}function bm(t,n){t&1&&(Jr(0,`p`,41),K0(1,`Cuando marques productos como vendidos, aquí verás cómo se reparten.`),pi$1())}function pm(t,n){if(t&1&&(Jr(0,`tr`)(1,`th`,92),K0(2),pi$1(),Jr(3,`td`),K0(4),pi$1(),Jr(5,`td`),K0(6),pi$1()()),t&2){let e=n.$implicit;on$1(2),J_(e.name),on$1(2),J_(e.available),on$1(2),J_(e.sold)}}function hm(t,n){if(t&1&&(Jr(0,`table`)(1,`caption`),K0(2),pi$1(),Jr(3,`thead`)(4,`tr`)(5,`th`,91),K0(6,`Nombre`),pi$1(),Jr(7,`th`,91),K0(8,`Disponibles`),pi$1(),Jr(9,`th`,91),K0(10,`Vendidos`),pi$1()()(),Jr(11,`tbody`),_0(12,pm,7,3,`tr`,null,Sd),pi$1()()),t&2){let e=n.$implicit;on$1(2),J_(e.title),on$1(10),w0(e.list)}}function gm(t,n){if(t&1){let e=lh();Jr(0,`header`,12)(1,`div`)(2,`h1`),K0(3,`Panel de la tienda`),pi$1(),Jr(4,`p`,13),K0(5,`Marca ventas, edita productos y publica los cambios.`),pi$1()(),Jr(6,`div`,14)(7,`a`,15)(8,`mat-icon`),K0(9,`storefront`),pi$1(),K0(10,` Ver tienda`),pi$1(),Jr(11,`button`,16),io(`click`,function(){Ur$1(e);let i=so();return Hr$1(i.logout())}),Jr(12,`mat-icon`),K0(13,`logout`),pi$1(),K0(14,` Salir`),pi$1()()(),Jr(15,`div`,17),ir$1(16,Ad,17,4)(17,Bd,13,2),pi$1(),ir$1(18,Vd,30,2,`section`,18),Jr(19,`mat-tab-group`,19)(20,`mat-tab`,20)(21,`div`,21)(22,`mat-form-field`,22)(23,`mat-icon`,23),K0(24,`search`),pi$1(),Jr(25,`mat-label`),K0(26,`Buscar por nombre, colección o id`),pi$1(),Jr(27,`input`,24,1),io(`input`,function(){Ur$1(e);let i=T0(28),o=so();return o.query.set(i.value),Hr$1(o.limit.set(30))}),pi$1()(),Jr(29,`button`,25),io(`click`,function(){Ur$1(e);let i=so();return Hr$1(i.edit())}),Jr(30,`mat-icon`),K0(31,`add`),pi$1(),K0(32,` Nuevo producto`),pi$1(),Jr(33,`button`,26)(34,`mat-icon`),K0(35,`more_vert`),pi$1()(),Jr(36,`mat-menu`,null,2)(38,`button`,27),io(`click`,function(){Ur$1(e);let i=so();return Hr$1(i.roundPrices())}),Jr(39,`mat-icon`),K0(40,`sell`),pi$1(),K0(41,` Terminar precios en 900`),pi$1(),Jr(42,`button`,27),io(`click`,function(){Ur$1(e);let i=so();return Hr$1(i.download())}),Jr(43,`mat-icon`),K0(44,`download`),pi$1(),K0(45,` Descargar db.json`),pi$1()()(),Jr(46,`div`,28),_0(47,Fd,4,5,`button`,29,Cd),pi$1(),Jr(49,`ul`,30),_0(50,Wd,24,21,`li`,31,b0,!1,Qd,4,0,`li`,32),pi$1(),Jr(53,`mat-menu`,null,3),B_(55,Ud,12,3,`ng-template`,33),pi$1(),ir$1(56,Xd,5,2,`div`,34),pi$1(),Jr(57,`mat-tab`,35),iw(58),Jr(59,`dl`,36)(60,`div`)(61,`dt`),K0(62,`Productos`),pi$1(),Jr(63,`dd`),K0(64),pi$1()(),Jr(65,`div`)(66,`dt`),K0(67,`Disponibles`),pi$1(),Jr(68,`dd`),K0(69),pi$1()(),Jr(70,`div`)(71,`dt`),K0(72,`Vendidos`),pi$1(),Jr(73,`dd`),K0(74),pi$1()(),Jr(75,`div`)(76,`dt`),K0(77,`Vendidos este mes`),pi$1(),Jr(78,`dd`),K0(79),pi$1()(),Jr(80,`div`)(81,`dt`),K0(82,`Valor disponible`),pi$1(),Jr(83,`dd`),K0(84),pN(85,`currency`),pi$1()(),Jr(86,`div`)(87,`dt`),K0(88,`Total vendido`),pi$1(),Jr(89,`dd`),K0(90),pN(91,`currency`),pi$1()(),Jr(92,`div`)(93,`dt`),K0(94,`Sin foto`),pi$1(),Jr(95,`dd`),K0(96),pi$1()(),Jr(97,`div`)(98,`dt`),K0(99),pi$1(),Jr(100,`dd`),K0(101),pi$1()()(),Jr(102,`p`,37)(103,`mat-icon`),K0(104),pi$1(),Jr(105,`span`),ir$1(106,Yd,4,0)(107,Zd,4,0),pi$1(),Jr(108,`button`,38),io(`click`,function(){Ur$1(e);let i=so();return Hr$1(i.analytics.setIgnored(!i.analytics.ignored()))}),K0(109),pi$1()(),ir$1(110,em,9,2,`p`,37),Jr(111,`p`,39),K0(112,` Para el celular de otra persona, ábrela una vez con `),Jr(113,`code`),K0(114,`?contar=no`),pi$1(),K0(115,` al final del enlace de la tienda, por ejemplo `),Jr(116,`code`),K0(117,`https://alobuuls.github.io/universo-coleccionista/?contar=no`),pi$1(),K0(118,`. `),pi$1(),ir$1(119,am,4,2,`p`)(120,im,2,0,`p`),Jr(121,`h2`,40),K0(122,`Ventas por día`),pi$1(),ir$1(123,lm,87,34)(124,mm,4,1,`p`,41),Jr(125,`h2`,40),K0(126,`Cómo se reparten las ventas`),pi$1(),ir$1(127,um,13,6,`div`,42)(128,bm,2,0,`p`,41),Jr(129,`h2`,40),K0(130,`Qué se vende más`),pi$1(),Jr(131,`div`,43)(132,`div`,44)(133,`h3`),K0(134,`Vendidos por categoría`),pi$1(),oo(135,`app-ranking`,45),pi$1(),Jr(136,`div`,44)(137,`h3`),K0(138,`Vendidos por colección`),pi$1(),oo(139,`app-ranking`,45),pi$1()(),Jr(140,`h2`,40),K0(141,`Detalle en tablas`),pi$1(),Jr(142,`div`,46),_0(143,hm,14,1,`table`,null,Md),pi$1()()()}if(t&2){let e=T0(37),a=so();on$1(15),qe$1(`pending`,a.pending()),on$1(),sr$2(a.pending()?16:17),on$1(2),sr$2(a.showToken()?18:-1);let i=a.counts();on$1(9),Ll(`value`,a.query()),on$1(6),Ll(`matMenuTriggerFor`,e),on$1(14),w0(uN(45,xd,cN(37,hd,i.todos),cN(39,gd,i.disponibles),cN(41,fd,i.vendidos),cN(43,_d,i.sinfoto))),on$1(3),w0(a.filtered().slice(0,a.limit())),on$1(6),sr$2(a.filtered().length>a.limit()?56:-1),on$1(2);let o=nN(a.stats());on$1(6),J_(o.total),on$1(5),J_(o.available),on$1(5),J_(o.sold),on$1(5),J_(o.soldThisMonth),on$1(5),J_(mN(85,27,o.availableValue,`COP`,`symbol-narrow`,`1.0-0`)),on$1(6),J_(mN(91,32,o.soldValue,`COP`,`symbol-narrow`,`1.0-0`)),on$1(6),J_(o.withoutPhoto),on$1(3),dh(`Visitas a la tienda`,a.since()?` desde `+a.longDate(a.since()).split(`,`)[1].trim():``),on$1(2),J_(a.visits()??`—`),on$1(3),J_(a.analytics.ignored()?`visibility_off`:`visibility`),on$1(2),sr$2(a.analytics.ignored()?106:107),on$1(3),dh(` `,a.analytics.ignored()?`Volver a contar`:`No contar este navegador`,` `),on$1(),sr$2(a.analytics.code()?110:-1),on$1(9),sr$2(a.analytics.code()?119:120),on$1(4),sr$2(a.sales().days.length?123:124),on$1(4),sr$2(o.sold?127:128),on$1(8),Ll(`items`,o.categories),on$1(4),Ll(`items`,o.collections),on$1(4),w0(lN(54,kd,cN(50,yd,o.categories),cN(52,vd,o.collections)))}}var Qe=`admin-borrador`;var Mi=`admin-sesion`;var Si=`admin-github`;var Nc=`admin-publicado`;var Ec=`admin-visitas-desde`;var dt={get(t,n){try{return window[t].getItem(n)}catch{return null}},set(t,n,e){try{return e===null?window[t].removeItem(n):window[t].setItem(n,e),!0}catch{return!1}}};var Ti=class t{http=f(po);dialog=f(tt);snack=f(Vt);analytics=f(uC);logged=H(dt.get(`sessionStorage`,Mi)===`si`);wrong=H(!1);rows=H([]);ready=H(!1);failed=H(!1);stale=H(!1);published=H(``);pending=vt(()=>this.ready()&&re(this.rows())!==this.published());query=H(``);filter=H(`todos`);limit=H(30);filtered=vt(()=>{let n=Io(this.query()),e=this.filter();return this.rows().filter(a=>(e===`todos`||(e===`vendidos`?a.sold:e===`disponibles`?!a.sold:!zn(a).length))&&Io(`${a.id} ${a.name} ${a.collection??``} ${a.category}`).includes(n))});counts=vt(()=>{let n=this.rows();return{todos:n.length,disponibles:n.filter(e=>!e.sold).length,vendidos:n.filter(e=>e.sold).length,sinfoto:n.filter(e=>!zn(e).length).length}});stats=vt(()=>Qo(this.rows()));sales=vt(()=>Wo(this.rows()));range=H(`30`);metric=H(`unidades`);cop=new Intl.NumberFormat(`es-CO`,{style:`currency`,currency:`COP`,maximumFractionDigits:0});compact=new Intl.NumberFormat(`es-CO`,{notation:`compact`,maximumFractionDigits:1});short=new Intl.DateTimeFormat(`es-CO`,{day:`numeric`,month:`short`,timeZone:`UTC`});long=new Intl.DateTimeFormat(`es-CO`,{weekday:`long`,day:`numeric`,month:`long`,year:`numeric`,timeZone:`UTC`});axis=n=>this.metric()===`dinero`?n?`$${this.compact.format(n)}`:`0`:String(n);money=n=>this.cop.format(n);longDate=n=>this.long.format(/* @__PURE__ */ new Date(`${n}T00:00:00Z`));text=(n,e)=>this.metric()===`dinero`?this.cop.format(e):`${n} ${n===1?`vendido`:`vendidos`}`;dayBars=vt(()=>{let n=this.range()===`30`?this.sales().days.slice(-30):this.sales().days,e=this.metric()===`dinero`;return n.map(a=>({label:this.short.format(/* @__PURE__ */ new Date(`${a.date}T00:00:00Z`)),long:this.longDate(a.date),value:e?a.value:a.count,text:this.text(a.count,a.value)}))});bestIndex=vt(()=>{let n=this.dayBars(),e=Math.max(0,...n.map(a=>a.value));return e?n.findIndex(a=>a.value===e):-1});weekBars=vt(()=>{let n=[`Lunes`,`Martes`,`Miércoles`,`Jueves`,`Viernes`,`Sábado`,`Domingo`],e=this.metric()===`dinero`;return this.sales().weekdays.map((i,o)=>({label:n[o].slice(0,3),long:n[o],value:e?i.value:i.count,text:this.text(i.count,i.value)}))});bestWeekday=vt(()=>{let n=this.weekBars(),e=Math.max(0,...n.map(a=>a.value));return e?n.findIndex(a=>a.value===e):-1});summary=vt(()=>Ko(this.rows()));weeks=vt(()=>{let n=Yo(this.rows());return this.range()===`30`?n.slice(-8):n});weekData=vt(()=>{let n=this.metric()===`dinero`;return this.weeks().map(e=>({label:this.short.format(/* @__PURE__ */ new Date(`${e.start}T00:00:00Z`)),long:`Semana del ${this.short.format(/* @__PURE__ */ new Date(`${e.start}T00:00:00Z`))}`,value:n?e.value:e.count,text:this.text(e.count,e.value)}))});bestWeek=vt(()=>{let n=this.weekData(),e=Math.max(0,...n.map(a=>a.value));return e?n.findIndex(a=>a.value===e):-1});trend=vt(()=>{let n=this.metric()===`dinero`,e=Zo(this.sales().days);return(this.range()===`30`?e.slice(-30):e).map(a=>({label:this.short.format(/* @__PURE__ */ new Date(`${a.date}T00:00:00Z`)),long:this.longDate(a.date),value:n?a.value:a.count,text:`${this.text(a.count,a.value)} en total`}))});heat=vt(()=>{let n=this.metric()===`dinero`;return Xo(Hn(this.rows()),84).map(e=>({date:e.date,long:this.longDate(e.date),value:n?e.value:e.count,text:e.count?this.text(e.count,e.value):`sin ventas`}))});stateSlices=vt(()=>{let n=this.stats(),e=this.metric()===`dinero`;return[{name:`Vendidos`,value:e?n.soldValue:n.sold,text:e?this.cop.format(n.soldValue):String(n.sold),color:`var(--brand)`},{name:`Disponibles`,value:e?n.availableValue:n.available,text:e?this.cop.format(n.availableValue):String(n.available),color:`var(--accent)`}]});soldPercent=vt(()=>{let n=this.stats(),e=this.metric()===`dinero`,a=e?n.soldValue:n.sold,i=a+(e?n.availableValue:n.available);return i?`${Math.round(a/i*100)}%`:`0%`});categorySlices=vt(()=>this.slices($a(this.rows(),`category`,`Sin categoría`)));collectionSlices=vt(()=>this.slices($a(this.rows(),`collection`,`Sin colección`)));slices(n){let e=this.metric()===`dinero`,a=(c,s,l,b)=>({name:c,value:e?l:s,text:this.text(s,l),color:b}),i=[...n].sort((c,s)=>e?s.value-c.value:s.count-c.count),o=i.slice(0,5).map(c=>a(c.name,c.count,c.value)),r=i.slice(5);return r.length&&o.push(a(`Otras`,r.reduce((c,s)=>c+s.count,0),r.reduce((c,s)=>c+s.value,0),`var(--other)`)),o}pct=n=>n===null?``:`${n>0?`+`:``}${n}%`;visits=H(null);since=H(dt.get(`localStorage`,Ec));resetVisits(n){let e=n?Ot():null;dt.set(`localStorage`,Ec,e),this.since.set(e),this.visits.set(null),this.loadVisits()}visitsError=H(!1);token=H(dt.get(`localStorage`,Si)??``);showToken=H(!1);publishing=H(!1);saveToken(n){let e=n.trim();e&&(dt.set(`localStorage`,Si,e),this.token.set(e),this.showToken.set(!1),this.snack.open(`GitHub conectado en este navegador`,void 0,{duration:3e3}))}forgetToken(){dt.set(`localStorage`,Si,null),this.token.set(``)}async publish(){if(this.publishing())return;this.publishing.set(!0);let n=re(this.rows());try{let{sourceError:e}=await Sc(this.token(),n);dt.set(`localStorage`,Nc,JSON.stringify({at:Date.now(),file:n})),dt.set(`localStorage`,Qe,null),this.published.set(n),this.stale.set(!1),this.snack.open(e?`Publicado en la tienda. No se guard\xF3 en el c\xF3digo fuente: ${e}`:`Publicado. En 1 o 2 minutos todos verán los cambios.`,`Entendido`)}catch(e){this.snack.open(e instanceof Error?e.message:`No se pudo publicar. Revisa tu conexión.`,`Entendido`)}finally{this.publishing.set(!1)}}price=oe;photo=n=>n.images?.[0]||`img/sin-foto.svg`;constructor(){this.logged()&&this.load()}login(n,e){if(n.preventDefault(),e!==Tc)return this.wrong.set(!0);dt.set(`sessionStorage`,Mi,`si`),this.analytics.setIgnored(!0),this.logged.set(!0),this.load()}logout(){dt.set(`sessionStorage`,Mi,null),this.logged.set(!1)}load(){this.failed.set(!1),this.http.get(`data/db.json`,{headers:{"Cache-Control":`no-cache`}}).subscribe({next:n=>{let e=n;try{let o=JSON.parse(dt.get(`localStorage`,Nc)??`null`);o&&Date.now()-o.at<9e5&&o.file!==re(n)&&(e=JSON.parse(o.file))}catch{}let a=re(e);this.published.set(a);let i=e;try{let o=JSON.parse(dt.get(`localStorage`,Qe)??`null`);o&&re(o.rows)!==a?(i=o.rows,this.stale.set(o.base!==a)):dt.set(`localStorage`,Qe,null)}catch{dt.set(`localStorage`,Qe,null)}this.rows.set(i),this.ready.set(!0)},error:()=>this.failed.set(!0)}),this.loadVisits()}loadVisits(){this.http.get(`data/estadisticas.json`).subscribe({next:({goatcounter:n})=>{if(!n)return;let e=this.since(),a=e?`?start=${e}`:``;this.http.get(`https://${n}.goatcounter.com/counter/TOTAL.json${a}`).subscribe({next:i=>this.visits.set(i.count),error:()=>this.visitsError.set(!0)})},error:()=>{}})}commit(n){this.rows.set(n);let e=this.published(),a=re(n)===e?null:JSON.stringify({base:e,rows:n});dt.set(`localStorage`,Qe,a)||this.snack.open(`No se pudo guardar el borrador: descarga el db.json antes de cerrar.`,`Entendido`)}undoable(n,e){let a=this.rows();this.commit(e),this.snack.open(n,`Deshacer`,{duration:5e3}).onAction().subscribe(()=>this.commit(a))}toggleSold(n){let e=!n.sold,a=F(g({},n),{sold:e||void 0,soldAt:e?Ot():void 0});this.undoable(e?`Marcado como vendido`:`Disponible de nuevo`,this.rows().map(i=>i===n?a:i))}toggleFeatured(n){let e=F(g({},n),{featured:n.featured?void 0:!0});this.undoable(e.featured?`Marcado como destacado`:`Ya no es destacado`,this.rows().map(a=>a===n?e:a))}toggleNew(n){let e=F(g({},n),{new:n.new?void 0:!0});this.undoable(e.new?`Marcado como nuevo`:`Ya no es nuevo`,this.rows().map(a=>a===n?e:a))}roundPrices(){let n=jo(this.rows());if(!n.length){this.snack.open(`Todos los precios ya terminan en 900.`,void 0,{duration:3e3});return}this.dialog.open(ga,{data:n,width:`560px`,maxWidth:`95vw`}).afterClosed().subscribe(e=>{if(!e)return;let a=new Map(n.map(i=>[i.row,i.to]));this.undoable(`${n.length} precios ahora terminan en 900`,this.rows().map(i=>a.has(i)?F(g({},i),{price:a.get(i)}):i))})}remove(n){this.undoable(`Producto eliminado`,this.rows().filter(e=>e!==n))}edit(n){let e=this.rows(),a=o=>[...new Set(o.filter(Boolean))].sort(),i={isNew:!n,row:n??{id:qo(e),name:``,price:0,category:``,collection:null,store:``,weight:null,images:[],date:Ot(),person:`Admin`},categories:a(e.map(o=>o.category)),collections:a(e.map(o=>o.collection))};this.dialog.open(pa,{data:i,width:`640px`,maxWidth:`95vw`}).afterClosed().subscribe(o=>{o&&this.commit(n?this.rows().map(r=>r===n?o:r):[o,...this.rows()])})}download(){let n=URL.createObjectURL(new Blob([re(this.rows())],{type:`application/json`})),e=document.createElement(`a`);e.href=n,e.download=`db.json`,e.click(),setTimeout(()=>URL.revokeObjectURL(n),1e3)}discard(){confirm(`¿Descartar todos los cambios que no has publicado?`)&&(dt.set(`localStorage`,Qe,null),this.stale.set(!1),this.ready.set(!1),this.load())}static ɵfac=function(e){return new(e||t)};static ɵcmp=ge$1({type:t,selectors:[[`app-admin`]],decls:4,vars:1,consts:[[`pass`,``],[`q`,``],[`more`,``],[`rowMenu`,``],[`tk`,``],[1,`page`],[1,`login`],[`role`,`alert`],[1,`login`,3,`submit`],[`matInput`,``,`type`,`password`,`autocomplete`,`current-password`,`autofocus`,``],[`role`,`alert`,1,`error`],[`mat-flat-button`,``,`type`,`submit`],[1,`top`],[1,`sub`],[1,`top-actions`],[`mat-stroked-button`,``,`href`,`./`,`target`,`_blank`,`rel`,`noopener`],[`mat-button`,``,`type`,`button`,3,`click`],[`role`,`status`,1,`status`],[1,`github`],[`animationDuration`,`0ms`],[`label`,`Productos`],[1,`tools`],[`subscriptSizing`,`dynamic`,1,`search`],[`matPrefix`,``],[`matInput`,``,`type`,`search`,3,`input`,`value`],[`mat-flat-button`,``,`type`,`button`,3,`click`],[`mat-icon-button`,``,`type`,`button`,`aria-label`,`Más acciones`,3,`matMenuTriggerFor`],[`mat-menu-item`,``,`type`,`button`,3,`click`],[`role`,`group`,`aria-label`,`Filtrar productos`,1,`filters`],[`type`,`button`,1,`pill`,3,`on`],[1,`rows`],[3,`sold`],[1,`empty`],[`matMenuContent`,``],[1,`more`],[`label`,`Estadísticas`],[1,`cards`],[1,`mine`],[`mat-stroked-button`,``,`type`,`button`,3,`click`],[1,`hint`],[1,`sales-title`],[1,`count`],[1,`groups`,`charts`,`donuts`],[1,`groups`,`charts`],[1,`panel`],[3,`items`],[1,`groups`],[1,`status-actions`],[`mat-flat-button`,``,`type`,`button`,3,`disabled`],[`mat-flat-button`,``,`type`,`button`],[`mat-button`,``,`type`,`button`,3,`click`,`disabled`],[`mat-flat-button`,``,`type`,`button`,3,`click`,`disabled`],[1,`ok`],[1,`github-row`],[`subscriptSizing`,`dynamic`],[`matInput`,``,`type`,`password`,`autocomplete`,`off`,3,`placeholder`],[`mat-button`,``,`type`,`button`],[`type`,`button`,1,`pill`,3,`click`],[`alt`,``,`loading`,`lazy`,`referrerpolicy`,`no-referrer`,3,`src`],[1,`data`],[1,`meta`],[1,`price`],[1,`id`],[1,`chips`],[1,`actions`],[`mat-icon-button`,``,`type`,`button`,3,`click`],[`mat-icon-button`,``,`type`,`button`,3,`matMenuTriggerFor`,`matMenuTriggerData`],[1,`chip`,`gone`],[1,`chip`,`star`],[1,`chip`,`fresh`],[1,`chip`,`deal`],[`mat-menu-item`,``,`type`,`button`,1,`danger`,3,`click`],[`mat-stroked-button`,``,`target`,`_blank`,`rel`,`noopener`,3,`href`],[1,`cards`,`kpis`],[1,`sales-head`],[1,`cards`,`best`],[`aria-label`,`Medir en`,3,`change`,`value`],[`value`,`unidades`],[`value`,`dinero`],[`aria-label`,`Periodo`,3,`change`,`value`],[`value`,`30`],[`value`,`todo`],[1,`note`],[`alt`,`Línea con lo vendido acumulado`,3,`points`,`format`],[`alt`,`Barras con lo vendido en cada día`,3,`bars`,`best`,`format`],[`alt`,`Barras con lo vendido en cada semana`,3,`bars`,`best`,`format`],[`alt`,`Barras con lo vendido cada día de la semana`,3,`bars`,`best`,`format`],[3,`days`],[`centerBottom`,`vendido`,`alt`,`Dona con lo vendido y lo disponible`,3,`slices`,`centerTop`],[`centerBottom`,`vendidos`,`alt`,`Dona con lo vendido por categoría`,3,`slices`,`centerTop`],[`alt`,`Pastel con lo vendido por colección`,3,`slices`,`inner`],[`scope`,`col`],[`scope`,`row`]],template:function(e,a){e&1&&(Jr(0,`div`,5),ir$1(1,Nd,11,1,`form`,6)(2,Ed,2,0,`p`,7)(3,gm,145,57),pi$1()),e&2&&(on$1(),sr$2(a.logged()?a.failed()?2:a.ready()?3:-1:1))},dependencies:[ZY,RO,kO,Oo,Aa,Vn,Dt,Xn$1,Mt,sr$1,v7,$O,qa$1,Ua$1,MK,sd$1,Xm,SK,IK,Go,Fa,Ho,Gn,Xn,ua,ha,ba,fR],styles:[`@charset "UTF-8";.login[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:8px;width:min(340px,100%);margin:48px auto;padding:28px;background:var(--%NS%surface);border-radius:var(--%NS%radius)}.login[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%]{font-size:1.5rem;margin-bottom:8px}.error[_ngcontent-%COMP%]{margin:0;color:var(--%NS%danger)}.top[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;margin-bottom:16px}.top[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%]{margin:0;font-size:1.8rem}.sub[_ngcontent-%COMP%]{margin:2px 0 0;color:var(--%NS%muted)}.top-actions[_ngcontent-%COMP%]{display:flex;align-items:center;gap:8px}.status[_ngcontent-%COMP%]{position:sticky;top:0;z-index:5;display:flex;flex-wrap:wrap;align-items:center;gap:12px;margin-bottom:16px;padding:12px 16px;border-radius:16px;background:var(--%NS%surface);border:1px solid var(--%NS%line)}.status.pending[_ngcontent-%COMP%]{background:var(--%NS%warning);border-color:transparent;box-shadow:0 6px 20px #0000001f}.status[_ngcontent-%COMP%] > mat-icon[_ngcontent-%COMP%]{flex:none}.status[_ngcontent-%COMP%]   .ok[_ngcontent-%COMP%]{color:#1a7f4b}.status[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{flex:1;min-width:200px;margin:0;display:grid;gap:2px}.status[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{color:var(--%NS%muted);font-size:.9rem}.status.pending[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{color:inherit;opacity:.8}.status-actions[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:4px}.github[_ngcontent-%COMP%]{display:grid;gap:10px;margin-bottom:16px;padding:18px;border-radius:16px;background:var(--%NS%surface)}.github[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]{margin:0;font-size:1.1rem}.github[_ngcontent-%COMP%]   ol[_ngcontent-%COMP%]{margin:0;padding-left:20px;color:var(--%NS%muted);display:grid;gap:4px;max-width:64ch}.github-row[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;align-items:center;gap:8px}.github[_ngcontent-%COMP%]   mat-form-field[_ngcontent-%COMP%]{flex:1;min-width:240px;max-width:420px}.tools[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding-top:16px}.search[_ngcontent-%COMP%]{flex:1;min-width:220px}.filters[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0 16px}.pill[_ngcontent-%COMP%]{display:inline-flex;align-items:center;gap:8px;padding:6px 14px;border:1px solid var(--%NS%line);border-radius:999px;background:var(--%NS%surface);color:var(--%NS%ink);font:600 .9rem var(--%NS%font-body);cursor:pointer;transition:background .15s,border-color .15s}.pill[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{padding:0 7px;border-radius:999px;background:var(--%NS%brand-soft);font-size:.8rem}.pill[_ngcontent-%COMP%]:hover{border-color:var(--%NS%brand)}.pill.on[_ngcontent-%COMP%]{background:var(--%NS%brand);border-color:var(--%NS%brand);color:var(--%NS%on-brand)}.pill.on[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{background:#ffffff38;color:inherit}.pill[_ngcontent-%COMP%]:focus-visible{outline:2px solid var(--%NS%brand);outline-offset:2px}.rows[_ngcontent-%COMP%]{list-style:none;margin:0;padding:0;display:grid;gap:8px}.rows[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;align-items:center;gap:12px;padding:10px 12px;background:var(--%NS%surface);border-radius:14px;border:1px solid transparent;transition:border-color .15s}.rows[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]:hover{border-color:var(--%NS%line)}.rows[_ngcontent-%COMP%]   img[_ngcontent-%COMP%]{width:64px;height:64px;flex:none;object-fit:contain;border-radius:10px;background:#fff}.data[_ngcontent-%COMP%]{flex:1;min-width:200px;display:grid;gap:4px}.data[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;line-height:1.3}.meta[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 12px;color:var(--%NS%muted);font-size:.85rem}.meta[_ngcontent-%COMP%]   .price[_ngcontent-%COMP%]{color:var(--%NS%ink);font-weight:700;font-size:.95rem}.meta[_ngcontent-%COMP%]   s[_ngcontent-%COMP%]{opacity:.7}.meta[_ngcontent-%COMP%]   .id[_ngcontent-%COMP%]{font-variant-numeric:tabular-nums;opacity:.7}.chips[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:6px}.chip[_ngcontent-%COMP%]{display:inline-flex;align-items:center;gap:4px;padding:2px 10px;border-radius:999px;font:700 .75rem var(--%NS%font-body);background:var(--%NS%brand-soft);color:var(--%NS%ink)}.chip[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%]{width:14px;height:14px;font-size:14px}.chip.gone[_ngcontent-%COMP%]{background:var(--%NS%ink);color:var(--%NS%bg)}.chip.star[_ngcontent-%COMP%]{background:#fde4f3;color:#9b0a63}.chip.fresh[_ngcontent-%COMP%]{background:#d9f5e6;color:#11663b}.chip.deal[_ngcontent-%COMP%]{background:#fde2e4;color:#9d1330}.sold[_ngcontent-%COMP%]   img[_ngcontent-%COMP%], .sold[_ngcontent-%COMP%]   .data[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], .sold[_ngcontent-%COMP%]   .meta[_ngcontent-%COMP%]{opacity:.55}.actions[_ngcontent-%COMP%]{display:flex;align-items:center;gap:4px;margin-left:auto}.empty[_ngcontent-%COMP%]{justify-content:center;color:var(--%NS%muted);padding:32px 12px!important}.more[_ngcontent-%COMP%]{display:flex;align-items:center;justify-content:center;gap:16px;margin:16px 0;color:var(--%NS%muted)}.more[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{margin:0}  .mat-mdc-menu-item.danger{color:var(--%NS%danger)}@media(max-width:640px){.actions[_ngcontent-%COMP%]{width:100%;justify-content:flex-end;border-top:1px solid var(--%NS%line);padding-top:8px}}.count[_ngcontent-%COMP%]{color:var(--%NS%muted)}.mine[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin:16px 0 4px}.mine[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{flex:1;min-width:200px}.hint[_ngcontent-%COMP%]{margin:0 0 12px;color:var(--%NS%muted);font-size:.9rem}.hint[_ngcontent-%COMP%]   code[_ngcontent-%COMP%]{word-break:break-all}.cards[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:12px;padding-top:16px;margin:0}.cards[_ngcontent-%COMP%]   div[_ngcontent-%COMP%]{background:var(--%NS%surface);border-radius:16px;padding:16px}.cards[_ngcontent-%COMP%]   dt[_ngcontent-%COMP%]{color:var(--%NS%muted);font-size:.85rem}.cards[_ngcontent-%COMP%]   dd[_ngcontent-%COMP%]{margin:4px 0 0;font:800 1.5rem var(--%NS%font-display)}.sales-title[_ngcontent-%COMP%]{margin:28px 0 12px;font:700 1.3rem var(--%NS%font-display)}.sales-head[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;align-items:flex-start;gap:12px;margin-bottom:12px}.sales-head[_ngcontent-%COMP%]   .best[_ngcontent-%COMP%]{flex:1 1 100%;margin:0;padding-top:0}.cards.best[_ngcontent-%COMP%]   div[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{display:block;color:var(--%NS%muted);font-size:.9rem}.cards.best[_ngcontent-%COMP%]   div[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]:first-letter{text-transform:uppercase}.cards.kpis[_ngcontent-%COMP%]{padding-top:0;margin-bottom:12px}.cards.kpis[_ngcontent-%COMP%]   div[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{display:block;margin-top:2px;color:var(--%NS%muted);font-size:.85rem}.cards.kpis[_ngcontent-%COMP%]   b.up[_ngcontent-%COMP%]{color:#1a7f4b}.cards.kpis[_ngcontent-%COMP%]   b.down[_ngcontent-%COMP%]{color:var(--%NS%danger)}.panel[_ngcontent-%COMP%]   .note[_ngcontent-%COMP%]{margin:-4px 0 10px;color:var(--%NS%muted);font-size:.85rem}.groups.donuts[_ngcontent-%COMP%]{grid-template-columns:repeat(auto-fit,minmax(min(300px,100%),1fr))}.groups.charts[_ngcontent-%COMP%]{margin-top:0}.groups.charts[_ngcontent-%COMP%]   .panel[_ngcontent-%COMP%]{margin-bottom:0}.panel[_ngcontent-%COMP%]{margin-bottom:16px;padding:16px;background:var(--%NS%surface);border-radius:16px}.panel[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%]{margin:0 0 8px;font:600 1rem var(--%NS%font-body)}.groups[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(320px,100%),1fr));gap:16px;margin-top:16px}table[_ngcontent-%COMP%]{width:100%;border-collapse:collapse;background:var(--%NS%surface);border-radius:16px;overflow:hidden}caption[_ngcontent-%COMP%]{text-align:left;font:700 1.1rem var(--%NS%font-display);padding:8px 0}th[_ngcontent-%COMP%], td[_ngcontent-%COMP%]{text-align:left;padding:8px 12px;border-bottom:1px solid var(--%NS%line);font-weight:400}thead[_ngcontent-%COMP%]   th[_ngcontent-%COMP%]{color:var(--%NS%muted);font-size:.85rem}td[_ngcontent-%COMP%]{text-align:right}`]})};export{Ti as default};