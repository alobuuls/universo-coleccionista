import{C as fe,D as qa$1,E as mn,M as xt$1,N as zr,O as sr,S as er,T as kn,_ as Se,a as Ft$1,b as Xn,c as Ja$1,d as Mt,f as Nt,g as Rr,h as Qi$1,m as Pr,o as Hi$1,p as Or,r as Dt,s as Hn,t as Bn,u as Lr,v as Ua$1,w as jr,y as Ui$1}from"./chunk-B77UbWmB.js";import{a as Ve$1,c as ze$1,i as He$1,n as A,o as je$1,r as Be,s as tt,t as $t}from"./chunk-COohrYtj.js";import{t as Vt}from"./chunk-D-KGsmay.js";import{$t as ao$1,A as H,An as gt,At as Vn,B as J0,Bn as jc,Br as yc,Cn as ft$1,Cr as ue,Ct as T,Dr as v0,Dt as Ue$1,E as G9,En as g7,Er as v,Et as U_,Hn as kl,Hr as yo,Ht as Y,In as iN,J as M,Jn as mt,K as Ll,Kn as mi$1,Kr as zs,L as IK,Ln as io$1,Lt as Ws,N as Hr,On as ge,Or as ve,Ot as Un,Pn as ht,Pt as We$1,Q as MO,Qn as oN,Rn as ir,S as Fl,Sn as fn,Sr as uC,St as Sv,Tn as g0,Tr as uo,Un as lN,Ut as Y0,V as J_,Vn as jt,Vr as ye$1,W as Km,Wn as lh,Wr as z7,Wt as YY,Xn as nt,Y as M0,Yn as no$1,Yt as Zk,Zn as nw,_n as ew,_r as so$1,_t as Sd,an as ch,ar as pi$1,at as Pl,b as Eo,c as B,ct as Qr,d as Bt,dr as ro$1,en as ar,er as od,et as Mr,fn as eT,fr as rt$1,g as Co,gn as es,gr as sn,h as Ce$1,ht as SK,in as cR,it as Oi$1,j as HD,jn as gy,jr as wt,jt as W$1,k as Gt,kn as gr,kr as vr,kt as Ur,l as BO,ln as dN,lt as Qx,mn as ee,mr as sN,nn as cC,nr as oo$1,o as $7,on as ci$1,or as qe$1,ot as Q,p as CK,pr as rw,qr as zu,qt as Z,rt as Oe,s as A$1,sn as cr,st as Qi$2,tn as b0,tr as on,tt as Nn,u as B_,ut as R,vn as f,vr as sr$1,vt as Se$1,wn as g,wr as uh,wt as TO,x as F,xn as fe$1,xt as St,y as Ea,yt as Sh,z as It,zn as it,zr as y0}from"./main-TRWCILNS.js";var ia=new v(`MAT_BUTTON_TOGGLE_DEFAULT_OPTIONS`,{providedIn:`root`,factory:()=>({hideSingleSelectionIndicator:!1,hideMultipleSelectionIndicator:!1,disabledInteractive:!1})});var oa=new v(`MatButtonToggleGroup`);var Pa={provide:Se,useExisting:yc(()=>Fe),multi:!0};var ke=class{source;value;constructor(a,t){this.source=a,this.value=t}};var Fe=(()=>{class n{_changeDetector=f(Bt);_dir=f(gr,{optional:!0});_multiple=!1;_disabled=!1;_disabledInteractive=!1;_selectionModel;_rawValue;_controlValueAccessorChangeFn=()=>{};_onTouched=()=>{};_buttonToggles;appearance;get name(){return this._name}set name(t){this._name=t,this._markButtonsForCheck()}_name=f(Eo).getId(`mat-button-toggle-group-`);vertical=!1;get value(){let t=this._selectionModel?this._selectionModel.selected:[];return this.multiple?t.map(e=>e.value):t[0]?t[0].value:void 0}set value(t){this._setSelectionByValue(t),this.valueChange.emit(this.value)}valueChange=new Z;get selected(){let t=this._selectionModel?this._selectionModel.selected:[];return this.multiple?t:t[0]||null}get multiple(){return this._multiple}set multiple(t){this._multiple=t,this._markButtonsForCheck()}get disabled(){return this._disabled}set disabled(t){this._disabled=t,this._markButtonsForCheck()}get disabledInteractive(){return this._disabledInteractive}set disabledInteractive(t){this._disabledInteractive=t,this._markButtonsForCheck()}get dir(){return this._dir&&this._dir.value===`rtl`?`rtl`:`ltr`}change=new Z;get hideSingleSelectionIndicator(){return this._hideSingleSelectionIndicator}set hideSingleSelectionIndicator(t){this._hideSingleSelectionIndicator=t,this._markButtonsForCheck()}_hideSingleSelectionIndicator;get hideMultipleSelectionIndicator(){return this._hideMultipleSelectionIndicator}set hideMultipleSelectionIndicator(t){this._hideMultipleSelectionIndicator=t,this._markButtonsForCheck()}_hideMultipleSelectionIndicator;constructor(){let t=f(ia,{optional:!0});this.appearance=t&&t.appearance?t.appearance:`standard`,this._hideSingleSelectionIndicator=t?.hideSingleSelectionIndicator??!1,this._hideMultipleSelectionIndicator=t?.hideMultipleSelectionIndicator??!1}ngOnInit(){this._selectionModel=new Ft$1(this.multiple,void 0,!1)}ngAfterContentInit(){this._selectionModel.select(...this._buttonToggles.filter(t=>t.checked)),this.multiple||this._initializeTabIndex()}writeValue(t){this.value=t,this._changeDetector.markForCheck()}registerOnChange(t){this._controlValueAccessorChangeFn=t}registerOnTouched(t){this._onTouched=t}setDisabledState(t){this.disabled=t}_keydown(t){if(this.multiple||this.disabled||Oi$1(t))return;let i=t.target.id,l=this._buttonToggles.toArray().findIndex(m=>m.buttonId===i),d=null;switch(t.keyCode){case 32:case 13:d=this._buttonToggles.get(l)||null;break;case 38:d=this._getNextButton(l,-1);break;case 37:d=this._getNextButton(l,this.dir===`ltr`?-1:1);break;case 40:d=this._getNextButton(l,1);break;case 39:d=this._getNextButton(l,this.dir===`ltr`?1:-1);break;default:return}d&&(t.preventDefault(),d._onButtonClick(),d.focus())}_emitChangeEvent(t){let e=new ke(t,this.value);this._rawValue=e.value,this._controlValueAccessorChangeFn(e.value),this.change.emit(e)}_syncButtonToggle(t,e,i=!1,l=!1){!this.multiple&&this.selected&&!t.checked&&(this.selected.checked=!1),this._selectionModel?e?this._selectionModel.select(t):this._selectionModel.deselect(t):l=!0,l?Promise.resolve().then(()=>this._updateModelValue(t,i)):this._updateModelValue(t,i)}_isSelected(t){return this._selectionModel&&this._selectionModel.isSelected(t)}_isPrechecked(t){return typeof this._rawValue>`u`?!1:this.multiple&&Array.isArray(this._rawValue)?this._rawValue.some(e=>t.value!=null&&e===t.value):t.value===this._rawValue}_initializeTabIndex(){if(this._buttonToggles.forEach(t=>{t.tabIndex=-1}),this.selected)this.selected.tabIndex=0;else for(let t=0;t<this._buttonToggles.length;t++){let e=this._buttonToggles.get(t);if(!e.disabled){e.tabIndex=0;break}}}_getNextButton(t,e){let i=this._buttonToggles;for(let l=1;l<=i.length;l++){let d=(t+e*l+i.length)%i.length,m=i.get(d);if(m&&!m.disabled)return m}return null}_setSelectionByValue(t){if(this._rawValue=t,!this._buttonToggles)return;let e=this._buttonToggles.toArray();if(this.multiple&&t?(this._clearSelection(),t.forEach(i=>this._selectValue(i,e))):(this._clearSelection(),this._selectValue(t,e)),!this.multiple&&e.every(i=>i.tabIndex===-1)){for(let i of e)if(!i.disabled){i.tabIndex=0;break}}}_clearSelection(){this._selectionModel.clear(),this._buttonToggles.forEach(t=>{t.checked=!1,this.multiple||(t.tabIndex=-1)})}_selectValue(t,e){for(let i of e)if(i.value===t){i.checked=!0,this._selectionModel.select(i),this.multiple||(i.tabIndex=0);break}}_updateModelValue(t,e){e&&this._emitChangeEvent(t),this.valueChange.emit(this.value)}_markButtonsForCheck(){this._buttonToggles?.forEach(t=>t._markForCheck())}static ɵfac=function(e){return new(e||n)};static ɵdir=ee({type:n,selectors:[[`mat-button-toggle-group`]],contentQueries:function(e,i,l){if(e&1&&zs(l,ye,5),e&2){let d;ar(d=cr())&&(i._buttonToggles=d)}},hostAttrs:[1,`mat-button-toggle-group`],hostVars:6,hostBindings:function(e,i){e&1&&ro$1(`keydown`,function(d){return i._keydown(d)}),e&2&&(rt$1(`role`,i.multiple?`group`:`radiogroup`)(`aria-disabled`,i.disabled),qe$1(`mat-button-toggle-vertical`,i.vertical)(`mat-button-toggle-group-appearance-standard`,i.appearance===`standard`))},inputs:{appearance:`appearance`,name:`name`,vertical:[2,`vertical`,`vertical`,Q],value:`value`,multiple:[2,`multiple`,`multiple`,Q],disabled:[2,`disabled`,`disabled`,Q],disabledInteractive:[2,`disabledInteractive`,`disabledInteractive`,Q],hideSingleSelectionIndicator:[2,`hideSingleSelectionIndicator`,`hideSingleSelectionIndicator`,Q],hideMultipleSelectionIndicator:[2,`hideMultipleSelectionIndicator`,`hideMultipleSelectionIndicator`,Q]},outputs:{valueChange:`valueChange`,change:`change`},exportAs:[`matButtonToggleGroup`],features:[so$1([Pa,{provide:oa,useExisting:n}])]})}return n})();var ye=(()=>{class n{_changeDetectorRef=f(Bt);_elementRef=f(W$1);_focusMonitor=f(yo);_idGenerator=f(Eo);_animationDisabled=Vn();_checked=!1;ariaLabel;ariaLabelledby=null;_buttonElement;buttonToggleGroup;get buttonId(){return`${this.id}-button`}id;name;value;get tabIndex(){return this._tabIndex()}set tabIndex(t){this._tabIndex.set(t)}_tabIndex;disableRipple=!1;get appearance(){return this.buttonToggleGroup?this.buttonToggleGroup.appearance:this._appearance}set appearance(t){this._appearance=t}_appearance;get checked(){return this.buttonToggleGroup?this.buttonToggleGroup._isSelected(this):this._checked}set checked(t){t!==this._checked&&(this._checked=t,this.buttonToggleGroup&&this.buttonToggleGroup._syncButtonToggle(this,this._checked),this._changeDetectorRef.markForCheck())}get disabled(){return this._disabled||this.buttonToggleGroup&&this.buttonToggleGroup.disabled}set disabled(t){this._disabled=t}_disabled=!1;get disabledInteractive(){return this._disabledInteractive||this.buttonToggleGroup!==null&&this.buttonToggleGroup.disabledInteractive}set disabledInteractive(t){this._disabledInteractive=t}_disabledInteractive;change=new Z;constructor(){f(it).load(zu);let t=f(oa,{optional:!0}),e=f(new mi$1(`tabindex`),{optional:!0})||``,i=f(ia,{optional:!0});this._tabIndex=H(parseInt(e)||0),this.buttonToggleGroup=t,this._appearance=i&&i.appearance?i.appearance:`standard`,this._disabledInteractive=i?.disabledInteractive??!1}ngOnInit(){let t=this.buttonToggleGroup;this.id=this.id||this._idGenerator.getId(`mat-button-toggle-`),t&&(t._isPrechecked(this)?this.checked=!0:t._isSelected(this)!==this._checked&&t._syncButtonToggle(this,this._checked))}ngAfterViewInit(){this._animationDisabled||this._elementRef.nativeElement.classList.add(`mat-button-toggle-animations-enabled`),this._focusMonitor.monitor(this._elementRef,!0)}ngOnDestroy(){let t=this.buttonToggleGroup;this._focusMonitor.stopMonitoring(this._elementRef),t&&t._isSelected(this)&&t._syncButtonToggle(this,!1,!1,!0)}focus(t){this._buttonElement.nativeElement.focus(t)}_onButtonClick(){if(this.disabled)return;let t=this.isSingleSelector()?!0:!this._checked;if(t!==this._checked&&(this._checked=t,this.buttonToggleGroup&&(this.buttonToggleGroup._syncButtonToggle(this,this._checked,!0),this.buttonToggleGroup._onTouched())),this.isSingleSelector()){let e=this.buttonToggleGroup._buttonToggles.find(i=>i.tabIndex===0);e&&(e.tabIndex=-1),this.tabIndex=0}this.change.emit(new ke(this,this.value))}_markForCheck(){this._changeDetectorRef.markForCheck()}_getButtonName(){return this.isSingleSelector()?this.buttonToggleGroup.name:this.name||null}isSingleSelector(){return this.buttonToggleGroup&&!this.buttonToggleGroup.multiple}static ɵfac=function(e){return new(e||n)};static ɵcmp=(function(){let t=[`button`],e=[`*`];function i(l,d){if(l&1&&(Qr(0,`div`,2),no$1(1,`mat-pseudo-checkbox`,6),pi$1()),l&2){let m=oo$1();on(),Pl(`disabled`,m.disabled)}}return ge({type:n,selectors:[[`mat-button-toggle`]],viewQuery:function(d,m){if(d&1&&Ws(t,5),d&2){let _;ar(_=cr())&&(m._buttonElement=_.first)}},hostAttrs:[`role`,`presentation`,1,`mat-button-toggle`],hostVars:14,hostBindings:function(d,m){d&1&&ro$1(`focus`,function(){return m.focus()}),d&2&&(rt$1(`aria-label`,null)(`aria-labelledby`,null)(`id`,m.id)(`name`,null),qe$1(`mat-button-toggle-standalone`,!m.buttonToggleGroup)(`mat-button-toggle-checked`,m.checked)(`mat-button-toggle-disabled`,m.disabled)(`mat-button-toggle-disabled-interactive`,m.disabledInteractive)(`mat-button-toggle-appearance-standard`,m.appearance===`standard`))},inputs:{ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`],id:`id`,name:`name`,value:`value`,tabIndex:`tabIndex`,disableRipple:[2,`disableRipple`,`disableRipple`,Q],appearance:`appearance`,checked:[2,`checked`,`checked`,Q],disabled:[2,`disabled`,`disabled`,Q],disabledInteractive:[2,`disabledInteractive`,`disabledInteractive`,Q]},outputs:{change:`change`},exportAs:[`matButtonToggle`],ngContentSelectors:e,decls:7,vars:13,consts:[[`button`,``],[`type`,`button`,1,`mat-button-toggle-button`,`mat-focus-indicator`,3,`click`,`id`,`disabled`],[1,`mat-button-toggle-checkbox-wrapper`],[1,`mat-button-toggle-label-content`],[1,`mat-button-toggle-focus-overlay`],[`matRipple`,``,1,`mat-button-toggle-ripple`,3,`matRippleTrigger`,`matRippleDisabled`],[`state`,`checked`,`aria-hidden`,`true`,`appearance`,`minimal`,3,`disabled`]],template:function(d,m){if(d&1&&(It(),Qr(0,`button`,1,0),ro$1(`click`,function(){return m._onButtonClick()}),ir(2,i,2,1,`div`,2),Qr(3,`span`,3),Oe(4),pi$1()(),no$1(5,`span`,4)(6,`span`,5)),d&2){let _=M0(1);Pl(`id`,m.buttonId)(`disabled`,m.disabled&&!m.disabledInteractive||null),rt$1(`role`,m.isSingleSelector()?`radio`:`button`)(`tabindex`,m.disabled&&!m.disabledInteractive?-1:m.tabIndex)(`aria-pressed`,m.isSingleSelector()?null:m.checked)(`aria-checked`,m.isSingleSelector()?m.checked:null)(`name`,m._getButtonName())(`aria-label`,m.ariaLabel)(`aria-labelledby`,m.ariaLabelledby)(`aria-disabled`,m.disabled&&m.disabledInteractive?`true`:null),on(2),sr$1(m.buttonToggleGroup&&(!m.buttonToggleGroup.multiple&&!m.buttonToggleGroup.hideSingleSelectionIndicator||m.buttonToggleGroup.multiple&&!m.buttonToggleGroup.hideMultipleSelectionIndicator)?2:-1),on(4),Pl(`matRippleTrigger`,_)(`matRippleDisabled`,m.disableRipple||m.disabled)}},dependencies:[HD,Ja$1],styles:[`.mat-button-toggle-standalone,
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
`],encapsulation:2})})()}return n})();var ra=(()=>{class n{static ɵfac=function(e){return new(e||n)};static ɵmod=ve({type:n});static ɵinj=fe$1({imports:[ye,Un]})}return n})();var Ra=new v(`MatTabContent`);var Ba=(()=>{class n{template=f(ft$1);static ɵfac=function(e){return new(e||n)};static ɵdir=ee({type:n,selectors:[[``,`matTabContent`,``]],features:[so$1([{provide:Ra,useExisting:n}])]})}return n})();var Oa=new v(`MatTabLabel`);var sa=new v(`MAT_TAB`);var La=(()=>{class n extends $7{_closestTab=f(sa,{optional:!0});static ɵfac=(()=>{let t;return function(i){return(t||(t=ci$1(n)))(i||n)}})();static ɵdir=ee({type:n,selectors:[[``,`mat-tab-label`,``],[``,`matTabLabel`,``]],features:[so$1([{provide:Oa,useExisting:n}]),nt]})}return n})();var ma=new v(`MAT_TAB_GROUP`);var $e=(()=>{class n{_viewContainerRef=f(Ue$1);_closestTabGroup=f(ma,{optional:!0});disabled=!1;get templateLabel(){return this._templateLabel}set templateLabel(t){this._setTemplateLabelInput(t)}_templateLabel;_explicitContent=void 0;_implicitContent;textLabel=``;ariaLabel;ariaLabelledby;labelClass;bodyClass;id=null;_contentPortal=null;get content(){return this._contentPortal}_stateChanges=new T;position=null;origin=null;isActive=!1;constructor(){f(it).load(zu)}ngOnChanges(t){(Object.hasOwn(t,`textLabel`)||Object.hasOwn(t,`disabled`))&&this._stateChanges.next()}ngOnDestroy(){this._stateChanges.complete()}ngOnInit(){this._contentPortal=new fn(this._explicitContent||this._implicitContent,this._viewContainerRef)}_setTemplateLabelInput(t){t&&t._closestTab===this&&(this._templateLabel=t)}static ɵfac=function(e){return new(e||n)};static ɵcmp=(function(){let t=[`*`];function e(i,l){i&1&&Oe(0)}return ge({type:n,selectors:[[`mat-tab`]],contentQueries:function(l,d,m){if(l&1&&zs(m,La,5)(m,Ba,7,ft$1),l&2){let _;ar(_=cr())&&(d.templateLabel=_.first),ar(_=cr())&&(d._explicitContent=_.first)}},viewQuery:function(l,d){if(l&1&&Ws(ft$1,7),l&2){let m;ar(m=cr())&&(d._implicitContent=m.first)}},hostAttrs:[`hidden`,``],hostVars:1,hostBindings:function(l,d){l&2&&rt$1(`id`,null)},inputs:{disabled:[2,`disabled`,`disabled`,Q],textLabel:[0,`label`,`textLabel`],ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`],labelClass:`labelClass`,bodyClass:`bodyClass`,id:`id`},exportAs:[`matTab`],features:[so$1([{provide:sa,useExisting:n}]),jt],ngContentSelectors:t,decls:1,vars:0,template:function(l,d){l&1&&(It(),kl(0,e,1,0,`ng-template`))},encapsulation:2,changeDetection:1})})()}return n})();var Ve=`mdc-tab-indicator--active`;var ca=`mdc-tab-indicator--no-transition`;var Ge=class{_items;_currentItem;constructor(a){this._items=a}hide(){this._items.forEach(a=>a.deactivateInkBar()),this._currentItem=void 0}alignToElement(a){let t=this._items.find(i=>i.elementRef.nativeElement===a),e=this._currentItem;if(t!==e&&(e?.deactivateInkBar(),t)){let i=e?.elementRef.nativeElement.getBoundingClientRect?.();t.activateInkBar(i),this._currentItem=t}}};var Fa=(()=>{class n{_elementRef=f(W$1);_inkBarElement=null;_inkBarContentElement=null;_fitToContent=!1;get fitInkBarToContent(){return this._fitToContent}set fitInkBarToContent(t){this._fitToContent!==t&&(this._fitToContent=t,this._inkBarElement&&this._appendInkBarElement())}activateInkBar(t){let e=this._elementRef.nativeElement;if(!t||!e.getBoundingClientRect||!this._inkBarContentElement){e.classList.add(Ve);return}let i=e.getBoundingClientRect(),l=t.width/i.width,d=t.left-i.left;e.classList.add(ca),this._inkBarContentElement.style.setProperty(`transform`,`translateX(${d}px) scaleX(${l})`),e.getBoundingClientRect(),e.classList.remove(ca),e.classList.add(Ve),this._inkBarContentElement.style.setProperty(`transform`,``)}deactivateInkBar(){this._elementRef.nativeElement.classList.remove(Ve)}ngOnInit(){this._createInkBarElement()}ngOnDestroy(){this._inkBarElement?.remove(),this._inkBarElement=this._inkBarContentElement=null}_createInkBarElement(){let t=this._elementRef.nativeElement.ownerDocument||document,e=this._inkBarElement=t.createElement(`span`),i=this._inkBarContentElement=t.createElement(`span`);e.className=`mdc-tab-indicator`,i.className=`mdc-tab-indicator__content mdc-tab-indicator__content--underline`,e.appendChild(this._inkBarContentElement),this._appendInkBarElement()}_appendInkBarElement(){this._inkBarElement;(this._fitToContent?this._elementRef.nativeElement.querySelector(`.mdc-tab__content`):this._elementRef.nativeElement).appendChild(this._inkBarElement)}static ɵfac=function(e){return new(e||n)};static ɵdir=ee({type:n,inputs:{fitInkBarToContent:[2,`fitInkBarToContent`,`fitInkBarToContent`,Q]}})}return n})();var ba=(()=>{class n extends Fa{elementRef=f(W$1);disabled=!1;focus(){this.elementRef.nativeElement.focus()}getOffsetLeft(){return this.elementRef.nativeElement.offsetLeft}getOffsetWidth(){return this.elementRef.nativeElement.offsetWidth}static ɵfac=(()=>{let t;return function(i){return(t||(t=ci$1(n)))(i||n)}})();static ɵdir=ee({type:n,selectors:[[``,`matTabLabelWrapper`,``]],hostVars:3,hostBindings:function(e,i){e&2&&(rt$1(`aria-disabled`,!!i.disabled),qe$1(`mat-mdc-tab-disabled`,i.disabled))},inputs:{disabled:[2,`disabled`,`disabled`,Q]},features:[nt]})}return n})();var la={passive:!0};var Va=650;var za=100;function ze(n){let a=n+``;return/^[0-9]+(?:\.[0-9]+)?$/.test(a)?`${n}ms`:/^[0-9]+(?:\.[0-9]+)?(?:ms|s)$/.test(a)?a:``}var Ga=(()=>{class n{_elementRef=f(W$1);_changeDetectorRef=f(Bt);_viewportRuler=f(vr);_dir=f(gr,{optional:!0});_ngZone=f(R);_platform=f(ye$1);_sharedResizeObserver=f(Hn);_injector=f(B);_renderer=f(We$1);_animationsDisabled=Vn();_eventCleanups;_scrollDistance=0;_selectedIndexChanged=!1;_destroyed=new T;_showPaginationControls=!1;_disableScrollAfter=!0;_disableScrollBefore=!0;_tabLabelCount;_scrollDistanceChanged=!1;_keyManager;_currentTextContent;_stopScrolling=new T;disablePagination=!1;get selectedIndex(){return this._selectedIndex}set selectedIndex(t){let e=isNaN(t)?0:t;this._selectedIndex!=e&&(this._selectedIndexChanged=!0,this._selectedIndex=e,this._keyManager&&this._keyManager.updateActiveItem(e))}_selectedIndex=0;selectFocusedIndex=new Z;indexFocused=new Z;constructor(){this._eventCleanups=this._ngZone.runOutsideAngular(()=>[this._renderer.listen(this._elementRef.nativeElement,`mouseleave`,()=>this._stopInterval())])}ngAfterViewInit(){this._eventCleanups.push(this._renderer.listen(this._previousPaginator.nativeElement,`touchstart`,()=>this._handlePaginatorPress(`before`),la),this._renderer.listen(this._nextPaginator.nativeElement,`touchstart`,()=>this._handlePaginatorPress(`after`),la))}ngAfterContentInit(){let t=this._dir?this._dir.change:M(`ltr`),e=this._sharedResizeObserver.observe(this._elementRef.nativeElement).pipe(Mr(32),wt(this._destroyed)),i=this._viewportRuler.change(150).pipe(wt(this._destroyed)),l=()=>{this.updatePagination(),this._alignInkBarToSelectedTab()};this._keyManager=new Ea(this._items).withHorizontalOrientation(this._getLayoutDirection()).withHomeAndEnd().withWrap().skipPredicate(()=>!1),this._keyManager.updateActiveItem(Math.max(this._selectedIndex,0)),ht(l,{injector:this._injector}),Qi$2(t,i,e,this._items.changes,this._itemsResized()).pipe(wt(this._destroyed)).subscribe(()=>{this._ngZone.run(()=>{Promise.resolve().then(()=>{this._scrollDistance=Math.max(0,Math.min(this._getMaxScrollDistance(),this._scrollDistance)),l()})}),this._keyManager?.withHorizontalOrientation(this._getLayoutDirection())}),this._keyManager.change.subscribe(d=>{this.indexFocused.emit(d),this._setTabFocus(d)})}_itemsResized(){return typeof ResizeObserver!=`function`?Ce$1:this._items.changes.pipe(Gt(this._items),Se$1(t=>new A$1(e=>this._ngZone.runOutsideAngular(()=>{let i=new ResizeObserver(l=>e.next(l));return t.forEach(l=>i.observe(l.elementRef.nativeElement)),()=>{i.disconnect()}}))),es(1),ue(t=>t.some(e=>e.contentRect.width>0&&e.contentRect.height>0)))}ngAfterContentChecked(){this._tabLabelCount!=this._items.length&&(this.updatePagination(),this._tabLabelCount=this._items.length,this._changeDetectorRef.markForCheck()),this._selectedIndexChanged&&(this._scrollToLabel(this._selectedIndex),this._checkScrollingControls(),this._alignInkBarToSelectedTab(),this._selectedIndexChanged=!1,this._changeDetectorRef.markForCheck()),this._scrollDistanceChanged&&(this._updateTabScrollPosition(),this._scrollDistanceChanged=!1,this._changeDetectorRef.markForCheck())}ngOnDestroy(){this._eventCleanups.forEach(t=>t()),this._keyManager?.destroy(),this._destroyed.next(),this._destroyed.complete(),this._stopScrolling.complete()}_handleKeydown(t){if(!Oi$1(t))switch(t.keyCode){case 13:case 32:if(this.focusIndex!==this.selectedIndex){let e=this._items.get(this.focusIndex);e&&!e.disabled&&(this.selectFocusedIndex.emit(this.focusIndex),this._itemSelected(t))}break;default:this._keyManager?.onKeydown(t)}}_onContentChanges(){let t=this._elementRef.nativeElement.textContent;t!==this._currentTextContent&&(this._currentTextContent=t||``,this._ngZone.run(()=>{this.updatePagination(),this._alignInkBarToSelectedTab(),this._changeDetectorRef.markForCheck()}))}updatePagination(){this._checkPaginationEnabled(),this._checkScrollingControls(),this._updateTabScrollPosition()}get focusIndex(){return this._keyManager?this._keyManager.activeItemIndex:0}set focusIndex(t){!this._isValidIndex(t)||this.focusIndex===t||!this._keyManager||this._keyManager.setActiveItem(t)}_isValidIndex(t){return this._items?!!this._items.toArray()[t]:!0}_setTabFocus(t){if(this._showPaginationControls&&this._scrollToLabel(t),this._items&&this._items.length){this._items.toArray()[t].focus();let e=this._tabListContainer.nativeElement;this._getLayoutDirection()==`ltr`?e.scrollLeft=0:e.scrollLeft=e.scrollWidth-e.offsetWidth}}_getLayoutDirection(){return this._dir&&this._dir.value===`rtl`?`rtl`:`ltr`}_updateTabScrollPosition(){if(this.disablePagination)return;let t=this.scrollDistance,e=this._getLayoutDirection()===`ltr`?-t:t;this._tabList.nativeElement.style.transform=`translateX(${Math.round(e)}px)`,(this._platform.TRIDENT||this._platform.EDGE)&&(this._tabListContainer.nativeElement.scrollLeft=0)}get scrollDistance(){return this._scrollDistance}set scrollDistance(t){this._scrollTo(t)}_scrollHeader(t){let e=this._tabListContainer.nativeElement.offsetWidth,i=(t==`before`?-1:1)*e/3;return this._scrollTo(this._scrollDistance+i)}_handlePaginatorClick(t){this._stopInterval(),this._scrollHeader(t)}_scrollToLabel(t){if(this.disablePagination)return;let e=this._items?this._items.toArray()[t]:null;if(!e)return;let i=this._tabListContainer.nativeElement.offsetWidth,{offsetLeft:l,offsetWidth:d}=e.elementRef.nativeElement,m,_;this._getLayoutDirection()==`ltr`?(m=l,_=m+d):(_=this._tabListInner.nativeElement.offsetWidth-l,m=_-d);let T=this.scrollDistance,p=this.scrollDistance+i;m<T?this.scrollDistance-=T-m:_>p&&(this.scrollDistance+=Math.min(_-p,m-T))}_checkPaginationEnabled(){if(this.disablePagination)this._showPaginationControls=!1;else{let i=this._tabListInner.nativeElement.scrollWidth-this._elementRef.nativeElement.offsetWidth>=5;i||(this.scrollDistance=0),i!==this._showPaginationControls&&(this._showPaginationControls=i,this._changeDetectorRef.markForCheck())}}_checkScrollingControls(){this.disablePagination?this._disableScrollAfter=this._disableScrollBefore=!0:(this._disableScrollBefore=this.scrollDistance==0,this._disableScrollAfter=this.scrollDistance==this._getMaxScrollDistance(),this._changeDetectorRef.markForCheck())}_getMaxScrollDistance(){return this._tabListInner.nativeElement.scrollWidth-this._tabListContainer.nativeElement.offsetWidth||0}_alignInkBarToSelectedTab(){let t=this._items&&this._items.length?this._items.toArray()[this.selectedIndex]:null,e=t?t.elementRef.nativeElement:null;e?this._inkBar.alignToElement(e):this._inkBar.hide()}_stopInterval(){this._stopScrolling.next()}_handlePaginatorPress(t,e){e&&e.button!=null&&e.button!==0||(this._stopInterval(),Sd(Va,za).pipe(wt(Qi$2(this._stopScrolling,this._destroyed))).subscribe(()=>{let{maxScrollDistance:i,distance:l}=this._scrollHeader(t);(l===0||l>=i)&&this._stopInterval()}))}_scrollTo(t){if(this.disablePagination)return{maxScrollDistance:0,distance:0};let e=this._getMaxScrollDistance();return this._scrollDistance=Math.max(0,Math.min(e,t)),this._scrollDistanceChanged=!0,this._checkScrollingControls(),{maxScrollDistance:e,distance:this._scrollDistance}}static ɵfac=function(e){return new(e||n)};static ɵdir=ee({type:n,inputs:{disablePagination:[2,`disablePagination`,`disablePagination`,Q],selectedIndex:[2,`selectedIndex`,`selectedIndex`,Sh]},outputs:{selectFocusedIndex:`selectFocusedIndex`,indexFocused:`indexFocused`}})}return n})();var Ha=(()=>{class n extends Ga{_items;_tabListContainer;_tabList;_tabListInner;_nextPaginator;_previousPaginator;_inkBar;ariaLabel;ariaLabelledby;disableRipple=!1;ngAfterContentInit(){this._inkBar=new Ge(this._items),super.ngAfterContentInit()}_itemSelected(t){t.preventDefault()}static ɵfac=(()=>{let t;return function(i){return(t||(t=ci$1(n)))(i||n)}})();static ɵcmp=(function(){let t=[`tabListContainer`],e=[`tabList`],i=[`tabListInner`],l=[`nextPaginator`],d=[`previousPaginator`];return ge({type:n,selectors:[[`mat-tab-header`]],contentQueries:function(T,p,h){if(T&1&&zs(h,ba,4),T&2){let v;ar(v=cr())&&(p._items=v)}},viewQuery:function(T,p){if(T&1&&Ws(t,7)(e,7)(i,7)(l,5)(d,5),T&2){let h;ar(h=cr())&&(p._tabListContainer=h.first),ar(h=cr())&&(p._tabList=h.first),ar(h=cr())&&(p._tabListInner=h.first),ar(h=cr())&&(p._nextPaginator=h.first),ar(h=cr())&&(p._previousPaginator=h.first)}},hostAttrs:[1,`mat-mdc-tab-header`],hostVars:4,hostBindings:function(T,p){T&2&&qe$1(`mat-mdc-tab-header-pagination-controls-enabled`,p._showPaginationControls)(`mat-mdc-tab-header-rtl`,p._getLayoutDirection()==`rtl`)},inputs:{ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`],disableRipple:[2,`disableRipple`,`disableRipple`,Q]},features:[nt],ngContentSelectors:[`*`],decls:13,vars:10,consts:[[`previousPaginator`,``],[`tabListContainer`,``],[`tabList`,``],[`tabListInner`,``],[`nextPaginator`,``],[`mat-ripple`,``,1,`mat-mdc-tab-header-pagination`,`mat-mdc-tab-header-pagination-before`,3,`click`,`mousedown`,`touchend`,`matRippleDisabled`],[1,`mat-mdc-tab-header-pagination-chevron`],[1,`mat-mdc-tab-label-container`,3,`keydown`],[`role`,`tablist`,1,`mat-mdc-tab-list`,3,`cdkObserveContent`],[1,`mat-mdc-tab-labels`],[`mat-ripple`,``,1,`mat-mdc-tab-header-pagination`,`mat-mdc-tab-header-pagination-after`,3,`mousedown`,`click`,`touchend`,`matRippleDisabled`]],template:function(T,p){T&1&&(It(),Qr(0,`div`,5,0),ro$1(`click`,function(){return p._handlePaginatorClick(`before`)})(`mousedown`,function(v){return p._handlePaginatorPress(`before`,v)})(`touchend`,function(){return p._stopInterval()}),no$1(2,`div`,6),pi$1(),Qr(3,`div`,7,1),ro$1(`keydown`,function(v){return p._handleKeydown(v)}),Qr(5,`div`,8,2),ro$1(`cdkObserveContent`,function(){return p._onContentChanges()}),Qr(7,`div`,9,3),Oe(9),pi$1()()(),Qr(10,`div`,10,4),ro$1(`mousedown`,function(v){return p._handlePaginatorPress(`after`,v)})(`click`,function(){return p._handlePaginatorClick(`after`)})(`touchend`,function(){return p._stopInterval()}),no$1(12,`div`,6),pi$1()),T&2&&(qe$1(`mat-mdc-tab-header-pagination-disabled`,p._disableScrollBefore),Pl(`matRippleDisabled`,p._disableScrollBefore||p.disableRipple),on(3),qe$1(`_mat-animation-noopable`,p._animationsDisabled),on(2),rt$1(`aria-label`,p.ariaLabel||null)(`aria-labelledby`,p.ariaLabelledby||null),on(5),qe$1(`mat-mdc-tab-header-pagination-disabled`,p._disableScrollAfter),Pl(`matRippleDisabled`,p._disableScrollAfter||p.disableRipple))},dependencies:[HD,G9],styles:[`.mat-mdc-tab-header {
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
`],encapsulation:2,changeDetection:1})})()}return n})();var ja=new v(`MAT_TABS_CONFIG`);var da=(()=>{class n extends z7{_host=f(He);_ngZone=f(R);_centeringSub=Y.EMPTY;_leavingSub=Y.EMPTY;ngOnInit(){super.ngOnInit(),this._centeringSub=this._host._beforeCentering.pipe(Gt(this._host._isCenterPosition())).subscribe(t=>{this._host._content&&t&&!this.hasAttached()&&this._ngZone.run(()=>{Promise.resolve().then(),this.attach(this._host._content)})}),this._leavingSub=this._host._afterLeavingCenter.subscribe(()=>{this._host.preserveContent||this._ngZone.run(()=>this.detach())})}ngOnDestroy(){super.ngOnDestroy(),this._centeringSub.unsubscribe(),this._leavingSub.unsubscribe()}static ɵfac=(()=>{let t;return function(i){return(t||(t=ci$1(n)))(i||n)}})();static ɵdir=ee({type:n,selectors:[[``,`matTabBodyHost`,``]],features:[nt]})}return n})();var He=(()=>{class n{_elementRef=f(W$1);_dir=f(gr,{optional:!0});_ngZone=f(R);_injector=f(B);_renderer=f(We$1);_diAnimationsDisabled=Vn();_eventCleanups;_initialized=!1;_fallbackTimer;_positionIndex;_dirChangeSubscription=Y.EMPTY;_position;_previousPosition;_onCentering=new Z;_beforeCentering=new Z;_afterLeavingCenter=new Z;_onCentered=new Z(!0);_portalHost;_contentElement;_content;animationDuration=`500ms`;preserveContent=!1;set position(t){this._positionIndex=t,this._computePositionAnimationState()}constructor(){if(this._dir){let t=f(Bt);this._dirChangeSubscription=this._dir.change.subscribe(e=>{this._computePositionAnimationState(e),t.markForCheck()})}}ngOnInit(){this._bindTransitionEvents(),this._position===`center`&&(this._setActiveClass(!0),ht(()=>this._onCentering.emit(this._elementRef.nativeElement.clientHeight),{injector:this._injector})),this._initialized=!0}ngOnDestroy(){clearTimeout(this._fallbackTimer),this._eventCleanups?.forEach(t=>t()),this._dirChangeSubscription.unsubscribe()}_bindTransitionEvents(){this._ngZone.runOutsideAngular(()=>{let t=this._elementRef.nativeElement,e=i=>{i.target===this._contentElement?.nativeElement&&(this._elementRef.nativeElement.classList.remove(`mat-tab-body-animating`),i.type===`transitionend`&&this._transitionDone())};this._eventCleanups=[this._renderer.listen(t,`transitionstart`,i=>{i.target===this._contentElement?.nativeElement&&(this._elementRef.nativeElement.classList.add(`mat-tab-body-animating`),this._transitionStarted())}),this._renderer.listen(t,`transitionend`,e),this._renderer.listen(t,`transitioncancel`,e)]})}_transitionStarted(){clearTimeout(this._fallbackTimer);let t=this._position===`center`;this._beforeCentering.emit(t),t&&this._onCentering.emit(this._elementRef.nativeElement.clientHeight)}_transitionDone(){this._position===`center`?this._onCentered.emit():this._previousPosition===`center`&&this._afterLeavingCenter.emit()}_setActiveClass(t){this._elementRef.nativeElement.classList.toggle(`mat-mdc-tab-body-active`,t)}_getLayoutDirection(){return this._dir&&this._dir.value===`rtl`?`rtl`:`ltr`}_isCenterPosition(){return this._positionIndex===0}_computePositionAnimationState(t=this._getLayoutDirection()){this._previousPosition=this._position,this._positionIndex<0?this._position=t==`ltr`?`left`:`right`:this._positionIndex>0?this._position=t==`ltr`?`right`:`left`:this._position=`center`,this._animationsDisabled()?this._simulateTransitionEvents():this._initialized&&(this._position===`center`||this._previousPosition===`center`)&&(clearTimeout(this._fallbackTimer),this._fallbackTimer=this._ngZone.runOutsideAngular(()=>setTimeout(()=>this._simulateTransitionEvents(),100)))}_simulateTransitionEvents(){this._transitionStarted(),ht(()=>this._transitionDone(),{injector:this._injector})}_animationsDisabled(){return this._diAnimationsDisabled||this.animationDuration===`0ms`||this.animationDuration===`0s`}static ɵfac=function(e){return new(e||n)};static ɵcmp=(function(){let t=[`content`];function e(i,l){}return ge({type:n,selectors:[[`mat-tab-body`]],viewQuery:function(l,d){if(l&1&&Ws(da,5)(t,5),l&2){let m;ar(m=cr())&&(d._portalHost=m.first),ar(m=cr())&&(d._contentElement=m.first)}},hostAttrs:[1,`mat-mdc-tab-body`],hostVars:1,hostBindings:function(l,d){l&2&&rt$1(`inert`,d._position===`center`?null:``)},inputs:{_content:[0,`content`,`_content`],animationDuration:`animationDuration`,preserveContent:`preserveContent`,position:`position`},outputs:{_onCentering:`_onCentering`,_beforeCentering:`_beforeCentering`,_onCentered:`_onCentered`},decls:3,vars:6,consts:[[`content`,``],[`cdkScrollable`,``,1,`mat-mdc-tab-body-content`],[`matTabBodyHost`,``]],template:function(l,d){l&1&&(Qr(0,`div`,1,0),B_(2,e,0,0,`ng-template`,2),pi$1()),l&2&&qe$1(`mat-tab-body-content-left`,d._position===`left`)(`mat-tab-body-content-right`,d._position===`right`)(`mat-tab-body-content-can-animate`,d._position===`center`||d._previousPosition===`center`)},dependencies:[da,uC],styles:[`.mat-mdc-tab-body {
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
`],encapsulation:2,changeDetection:1})})()}return n})();var pa=(()=>{class n{_elementRef=f(W$1);_changeDetectorRef=f(Bt);_ngZone=f(R);_tabsSubscription=Y.EMPTY;_tabLabelSubscription=Y.EMPTY;_tabBodySubscription=Y.EMPTY;_diAnimationsDisabled=Vn();_bodyAnimationDuration;_headerAnimationDuration;_allTabs;_tabBodies;_tabBodyWrapper;_tabHeader;_tabs=new Nn;_indexToSelect=0;_lastFocusedTabIndex=null;_tabBodyWrapperHeight=0;color;get fitInkBarToContent(){return this._fitInkBarToContent}set fitInkBarToContent(t){this._fitInkBarToContent=t,this._changeDetectorRef.markForCheck()}_fitInkBarToContent=!1;stretchTabs=!0;alignTabs=null;dynamicHeight=!1;get selectedIndex(){return this._selectedIndex}set selectedIndex(t){this._indexToSelect=isNaN(t)?null:t}_selectedIndex=null;headerPosition=`above`;get animationDuration(){return this._animationDuration}set animationDuration(t){this._animationDuration=t,t&&typeof t==`object`?(this._bodyAnimationDuration=ze(t.body),this._headerAnimationDuration=ze(t.header)):this._headerAnimationDuration=this._bodyAnimationDuration=ze(t)}_animationDuration;get contentTabIndex(){return this._contentTabIndex}set contentTabIndex(t){this._contentTabIndex=isNaN(t)?null:t}_contentTabIndex=null;disablePagination=!1;disableRipple=!1;preserveContent=!1;get backgroundColor(){return this._backgroundColor}set backgroundColor(t){let e=this._elementRef.nativeElement.classList;e.remove(`mat-tabs-with-background`,`mat-background-${this.backgroundColor}`),t&&e.add(`mat-tabs-with-background`,`mat-background-${t}`),this._backgroundColor=t}_backgroundColor;ariaLabel;ariaLabelledby;selectedIndexChange=new Z;focusChange=new Z;animationDone=new Z;selectedTabChange=new Z(!0);_groupId;_isServer=!f(ye$1).isBrowser;constructor(){let t=f(ja,{optional:!0});this._groupId=f(Eo).getId(`mat-tab-group-`),this.animationDuration=t&&t.animationDuration?t.animationDuration:`500ms`,this.disablePagination=t&&t.disablePagination!=null?t.disablePagination:!1,this.dynamicHeight=t&&t.dynamicHeight!=null?t.dynamicHeight:!1,t?.contentTabIndex!=null&&(this.contentTabIndex=t.contentTabIndex),this.preserveContent=!!t?.preserveContent,this.fitInkBarToContent=t&&t.fitInkBarToContent!=null?t.fitInkBarToContent:!1,this.stretchTabs=t&&t.stretchTabs!=null?t.stretchTabs:!0,this.alignTabs=t&&t.alignTabs!=null?t.alignTabs:null}ngAfterContentChecked(){let t=this._indexToSelect=this._clampTabIndex(this._indexToSelect);if(this._selectedIndex!=t){let e=this._selectedIndex==null;if(!e){this.selectedTabChange.emit(this._createChangeEvent(t));let i=this._tabBodyWrapper.nativeElement;i.style.minHeight=i.clientHeight+`px`}Promise.resolve().then(()=>{this._tabs.forEach((i,l)=>i.isActive=l===t),e||(this.selectedIndexChange.emit(t),this._tabBodyWrapper.nativeElement.style.minHeight=``)})}this._tabs.forEach((e,i)=>{e.position=i-t,this._selectedIndex!=null&&e.position==0&&!e.origin&&(e.origin=t-this._selectedIndex)}),this._selectedIndex!==t&&(this._selectedIndex=t,this._lastFocusedTabIndex=null,this._changeDetectorRef.markForCheck())}ngAfterContentInit(){this._subscribeToAllTabChanges(),this._subscribeToTabLabels(),this._tabsSubscription=this._tabs.changes.subscribe(()=>{let t=this._clampTabIndex(this._indexToSelect);if(t===this._selectedIndex){let e=this._tabs.toArray(),i;for(let l=0;l<e.length;l++)if(e[l].isActive){this._indexToSelect=this._selectedIndex=l,this._lastFocusedTabIndex=null,i=e[l];break}!i&&e[t]&&Promise.resolve().then(()=>{e[t].isActive=!0,this.selectedTabChange.emit(this._createChangeEvent(t))})}this._changeDetectorRef.markForCheck()})}ngAfterViewInit(){this._tabBodySubscription=this._tabBodies.changes.subscribe(()=>this._bodyCentered(!0))}_subscribeToAllTabChanges(){this._allTabs.changes.pipe(Gt(this._allTabs)).subscribe(t=>{this._tabs.reset(t.filter(e=>e._closestTabGroup===this||!e._closestTabGroup)),this._tabs.notifyOnChanges()})}ngOnDestroy(){this._tabs.destroy(),this._tabsSubscription.unsubscribe(),this._tabLabelSubscription.unsubscribe(),this._tabBodySubscription.unsubscribe()}realignInkBar(){this._tabHeader&&this._tabHeader._alignInkBarToSelectedTab()}updatePagination(){this._tabHeader&&this._tabHeader.updatePagination()}focusTab(t){let e=this._tabHeader;e&&(e.focusIndex=t)}_focusChanged(t){this._lastFocusedTabIndex=t,this.focusChange.emit(this._createChangeEvent(t))}_createChangeEvent(t){let e=new je;return e.index=t,this._tabs&&this._tabs.length&&(e.tab=this._tabs.toArray()[t]),e}_subscribeToTabLabels(){this._tabLabelSubscription&&this._tabLabelSubscription.unsubscribe(),this._tabLabelSubscription=Qi$2(...this._tabs.map(t=>t._stateChanges)).subscribe(()=>this._changeDetectorRef.markForCheck())}_clampTabIndex(t){return Math.min(this._tabs.length-1,Math.max(t||0,0))}_getTabLabelId(t,e){return t.id||`${this._groupId}-label-${e}`}_getTabContentId(t){return`${this._groupId}-content-${t}`}_setTabBodyWrapperHeight(t){if(!this.dynamicHeight||!this._tabBodyWrapperHeight){this._tabBodyWrapperHeight=t;return}let e=this._tabBodyWrapper.nativeElement;e.style.height=this._tabBodyWrapperHeight+`px`,this._tabBodyWrapper.nativeElement.offsetHeight&&(e.style.height=t+`px`)}_removeTabBodyWrapperHeight(){let t=this._tabBodyWrapper.nativeElement;this._tabBodyWrapperHeight=t.clientHeight,t.style.height=``,this._ngZone.run(()=>this.animationDone.emit())}_handleClick(t,e,i){e.focusIndex=i,t.disabled||(this.selectedIndex=i)}_getTabIndex(t){return t===(this._lastFocusedTabIndex??this.selectedIndex)?0:-1}_tabFocusChanged(t,e){t&&t!==`mouse`&&t!==`touch`&&(this._tabHeader.focusIndex=e)}_bodyCentered(t){t&&this._tabBodies?.forEach((e,i)=>e._setActiveClass(i===this._selectedIndex))}_bodyAnimationsDisabled(){return this._diAnimationsDisabled||this._bodyAnimationDuration===`0`||this._bodyAnimationDuration===`0ms`}static ɵfac=function(e){return new(e||n)};static ɵcmp=(function(){let t=[`tabBodyWrapper`],e=[`tabHeader`],i=[`*`];function l(h,v){}function d(h,v){if(h&1&&B_(0,l,0,0,`ng-template`,12),h&2){let g=oo$1().$implicit;Pl(`cdkPortalOutlet`,g.templateLabel)}}function m(h,v){if(h&1&&Y0(0),h&2){let g=oo$1().$implicit;J_(g.textLabel)}}function _(h,v){if(h&1){let g=ch();Qr(0,`div`,7,2),ro$1(`click`,function(){let M=Ur(g),N=M.$implicit,Vt=M.$index,zt=oo$1(),en=M0(1);return Hr(zt._handleClick(N,en,Vt))})(`cdkFocusChange`,function(M){let N=Ur(g).$index,Vt=oo$1();return Hr(Vt._tabFocusChanged(M,N))}),no$1(2,`span`,8)(3,`div`,9),Qr(4,`span`,10)(5,`span`,11),ir(6,d,1,1,null,12)(7,m,1,1),pi$1()()()}if(h&2){let g=v.$implicit,E=v.$index,M=M0(1),N=oo$1();io$1(g.labelClass),qe$1(`mdc-tab--active`,N.selectedIndex===E),Pl(`id`,N._getTabLabelId(g,E))(`disabled`,g.disabled)(`fitInkBarToContent`,N.fitInkBarToContent),rt$1(`tabIndex`,N._getTabIndex(E))(`aria-posinset`,E+1)(`aria-setsize`,N._tabs.length)(`aria-controls`,N._getTabContentId(E))(`aria-selected`,N.selectedIndex===E)(`aria-label`,g.ariaLabel||null)(`aria-labelledby`,!g.ariaLabel&&g.ariaLabelledby?g.ariaLabelledby:null),on(3),Pl(`matRippleTrigger`,M)(`matRippleDisabled`,g.disabled||N.disableRipple),on(3),sr$1(g.templateLabel?6:7)}}function T(h,v){h&1&&Oe(0)}function p(h,v){if(h&1){let g=ch();Qr(0,`mat-tab-body`,13),ro$1(`_onCentered`,function(){Ur(g);let M=oo$1();return Hr(M._removeTabBodyWrapperHeight())})(`_onCentering`,function(M){Ur(g);let N=oo$1();return Hr(N._setTabBodyWrapperHeight(M))})(`_beforeCentering`,function(M){Ur(g);let N=oo$1();return Hr(N._bodyCentered(M))}),pi$1()}if(h&2){let g=v.$implicit,E=v.$index,M=oo$1();io$1(g.bodyClass),Pl(`id`,M._getTabContentId(E))(`content`,g.content)(`position`,g.position)(`animationDuration`,M._bodyAnimationDuration)(`preserveContent`,M.preserveContent),rt$1(`tabindex`,M.contentTabIndex!=null&&M.selectedIndex===E?M.contentTabIndex:null)(`aria-labelledby`,M._getTabLabelId(g,E))(`aria-hidden`,M.selectedIndex!==E)}}return ge({type:n,selectors:[[`mat-tab-group`]],contentQueries:function(v,g,E){if(v&1&&zs(E,$e,5),v&2){let M;ar(M=cr())&&(g._allTabs=M)}},viewQuery:function(v,g){if(v&1&&Ws(t,5)(e,5)(He,5),v&2){let E;ar(E=cr())&&(g._tabBodyWrapper=E.first),ar(E=cr())&&(g._tabHeader=E.first),ar(E=cr())&&(g._tabBodies=E)}},hostAttrs:[1,`mat-mdc-tab-group`],hostVars:13,hostBindings:function(v,g){v&2&&(rt$1(`mat-align-tabs`,g.alignTabs),io$1(`mat-`+(g.color||`primary`)),lh(`--%NS%mat-tab-body-animation-duration`,g._bodyAnimationDuration)(`--%NS%mat-tab-header-animation-duration`,g._headerAnimationDuration),qe$1(`mat-mdc-tab-group-dynamic-height`,g.dynamicHeight)(`mat-mdc-tab-group-inverted-header`,g.headerPosition===`below`)(`mat-mdc-tab-group-stretch-tabs`,g.stretchTabs))},inputs:{color:`color`,fitInkBarToContent:[2,`fitInkBarToContent`,`fitInkBarToContent`,Q],stretchTabs:[2,`mat-stretch-tabs`,`stretchTabs`,Q],alignTabs:[0,`mat-align-tabs`,`alignTabs`],dynamicHeight:[2,`dynamicHeight`,`dynamicHeight`,Q],selectedIndex:[2,`selectedIndex`,`selectedIndex`,Sh],headerPosition:`headerPosition`,animationDuration:`animationDuration`,contentTabIndex:[2,`contentTabIndex`,`contentTabIndex`,Sh],disablePagination:[2,`disablePagination`,`disablePagination`,Q],disableRipple:[2,`disableRipple`,`disableRipple`,Q],preserveContent:[2,`preserveContent`,`preserveContent`,Q],backgroundColor:`backgroundColor`,ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`]},outputs:{selectedIndexChange:`selectedIndexChange`,focusChange:`focusChange`,animationDone:`animationDone`,selectedTabChange:`selectedTabChange`},exportAs:[`matTabGroup`],features:[so$1([{provide:ma,useExisting:n}])],ngContentSelectors:i,decls:9,vars:8,consts:[[`tabHeader`,``],[`tabBodyWrapper`,``],[`tabNode`,``],[3,`indexFocused`,`selectFocusedIndex`,`selectedIndex`,`disableRipple`,`disablePagination`,`aria-label`,`aria-labelledby`],[`role`,`tab`,`matTabLabelWrapper`,``,`cdkMonitorElementFocus`,``,1,`mdc-tab`,`mat-mdc-tab`,`mat-focus-indicator`,3,`id`,`mdc-tab--active`,`class`,`disabled`,`fitInkBarToContent`],[1,`mat-mdc-tab-body-wrapper`],[`role`,`tabpanel`,3,`id`,`class`,`content`,`position`,`animationDuration`,`preserveContent`],[`role`,`tab`,`matTabLabelWrapper`,``,`cdkMonitorElementFocus`,``,1,`mdc-tab`,`mat-mdc-tab`,`mat-focus-indicator`,3,`click`,`cdkFocusChange`,`id`,`disabled`,`fitInkBarToContent`],[1,`mdc-tab__ripple`],[`mat-ripple`,``,1,`mat-mdc-tab-ripple`,3,`matRippleTrigger`,`matRippleDisabled`],[1,`mdc-tab__content`],[1,`mdc-tab__text-label`],[3,`cdkPortalOutlet`],[`role`,`tabpanel`,3,`_onCentered`,`_onCentering`,`_beforeCentering`,`id`,`content`,`position`,`animationDuration`,`preserveContent`]],template:function(v,g){v&1&&(It(),Qr(0,`mat-tab-header`,3,0),ro$1(`indexFocused`,function(M){return g._focusChanged(M)})(`selectFocusedIndex`,function(M){return g.selectedIndex=M}),b0(2,_,8,17,`div`,4,v0),pi$1(),ir(4,T,1,0),Qr(5,`div`,5,1),b0(7,p,1,10,`mat-tab-body`,6,v0),pi$1()),v&2&&(Pl(`selectedIndex`,g.selectedIndex||0)(`disableRipple`,g.disableRipple)(`disablePagination`,g.disablePagination),U_(`aria-label`,g.ariaLabel)(`aria-labelledby`,g.ariaLabelledby),on(2),y0(g._tabs),on(2),sr$1(g._isServer?4:-1),on(),qe$1(`_mat-animation-noopable`,g._bodyAnimationsDisabled()),on(2),y0(g._tabs))},dependencies:[Ha,ba,Zk,HD,z7,He],styles:[`.mdc-tab {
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
`],encapsulation:2,changeDetection:1})})()}return n})();var je=class{index;tab};var ua=(()=>{class n{static ɵfac=function(e){return new(e||n)};static ɵmod=ve({type:n});static ɵinj=fe$1({imports:[Un]})}return n})();var Ce=n=>(n.images??[]).filter(a=>a&&!/\.svg($|\?)/i.test(a));var Zt=n=>Math.round(n.price*(1-Math.min(Math.max(n.sale??n.discount??0,0),90)/100));function ga(n){let a=n.reduce((t,e)=>Math.max(t,Number(/^seed-(\d+)$/.exec(e.id)?.[1]??0)),0);return`seed-${String(a+1).padStart(3,`0`)}`}var ft=n=>`[
${n.map(a=>`  ${JSON.stringify(a)}`).join(`,
`)}
]
`;var xt=(n=/* @__PURE__ */ new Date)=>`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,`0`)}-${String(n.getDate()).padStart(2,`0`)}`;function Wa(n){if(!(n>900)||n%1e3===900)return n;let a=n-((n-900)%1e3+1e3)%1e3;if(n>=2e4){let t=a-((a-4900)%5e3+5e3)%5e3;if(n-t<=3e3)return t}return a}var ha=n=>n.map(a=>({row:a,from:a.price,to:Wa(a.price)})).filter(a=>a.from!==a.to);function _a(n,a=xt()){let t=n.filter(p=>p.sold),e=t.filter(p=>/^\d{4}-\d{2}-\d{2}$/.test(p.soldAt??``)),i=Array.from({length:7},()=>({count:0,value:0}));if(!e.length)return{days:[],best:null,withoutDate:t.length,weekdays:i};let l=/* @__PURE__ */ new Map;for(let p of e){let h=l.get(p.soldAt)??{date:p.soldAt,count:0,value:0};h.count++,h.value+=Zt(p),l.set(p.soldAt,h);let v=((/* @__PURE__ */ new Date(`${p.soldAt}T00:00:00Z`)).getUTCDay()+6)%7;i[v].count++,i[v].value+=Zt(p)}let d=[...l.keys()].sort(),m=d[d.length-1]>a?d[d.length-1]:a,_=[];for(let p=/* @__PURE__ */ new Date(`${d[0]}T00:00:00Z`);p.toISOString().slice(0,10)<=m;p.setUTCDate(p.getUTCDate()+1)){let h=p.toISOString().slice(0,10);_.push(l.get(h)??{date:h,count:0,value:0})}return{days:_,best:_.reduce((p,h)=>h.count>p.count?h:p),withoutDate:t.length-e.length,weekdays:i}}function fa(n,a=xt().slice(0,7)){let t=n.filter(d=>!d.sold),e=n.filter(d=>d.sold),i=d=>d.reduce((m,_)=>m+Zt(_),0),l=d=>{let m=/* @__PURE__ */ new Map;for(let _ of n){let T=_[d]||`Sin colección`,p=m.get(T)??{name:T,available:0,sold:0};p[_.sold?`sold`:`available`]++,m.set(T,p)}return[...m.values()].sort((_,T)=>T.available+T.sold-(_.available+_.sold)).slice(0,8)};return{total:n.length,available:t.length,sold:e.length,availableValue:i(t),soldValue:i(e),soldThisMonth:e.filter(d=>d.soldAt?.startsWith(a)).length,withoutPhoto:n.filter(d=>!Ce(d).length).length,categories:l(`category`),collections:l(`collection`)}}var qa=(n,a)=>a.y;function Qa(n,a){if(n&1&&(jc(),sn(0,`line`,4),mt(1,`text`,5),Y0(2),St()),n&2){let t=a.$implicit,e=oo$1();rt$1(`x1`,e.PAD.l)(`x2`,e.W-e.PAD.r)(`y1`,t.y)(`y2`,t.y),on(),rt$1(`x`,e.PAD.l-6)(`y`,t.y+4),on(),J_(t.label)}}function Ua(n,a){if(n&1&&(jc(),sn(0,`path`,9)),n&2){let t=oo$1(),e=t.$implicit,i=t.$index,l=oo$1();qe$1(`on`,l.hover()===i),rt$1(`d`,e.path)}}function Za(n,a){if(n&1&&(jc(),mt(0,`text`,7),Y0(1),St()),n&2){let t=oo$1().$implicit,e=oo$1();rt$1(`x`,t.cx)(`y`,e.H-8),on(),J_(t.label)}}function Xa(n,a){if(n&1){let t=ch();ir(0,Ua,1,3,`path`,6),ir(1,Za,2,3,`text`,7),jc(),mt(2,`rect`,8),Ll(`pointerenter`,function(){let i=Ur(t).$index,l=oo$1();return Hr(l.hover.set(i))})(`click`,function(){let i=Ur(t).$index,l=oo$1();return Hr(l.hover.set(i))}),St()}if(n&2){let t=a.$implicit,e=oo$1();sr$1(t.path?0:-1),on(),sr$1(t.tick?1:-1),on(),rt$1(`x`,t.slotX)(`y`,0)(`width`,t.slot)(`height`,e.H-e.PAD.b)}}function Ka(n,a){if(n&1&&(jc(),mt(0,`text`,2),Y0(1),St()),n&2){let t=a;rt$1(`x`,t.x)(`y`,t.y),on(),J_(t.text)}}function Ya(n,a){if(n&1&&(mt(0,`div`,10),Y0(1),St()),n&2){let t=a;lh(`left`,t.left,`%`)(`top`,t.top,`%`),on(),J_(t.text)}}function Ja(n,a){if(n&1&&(mt(0,`tr`)(1,`th`,11),Y0(2),St(),mt(3,`td`),Y0(4),St()()),n&2){let t=a.$implicit;on(2),J_(t.long),on(2),J_(t.text)}}var We=640;var qe=240;var rt={l:48,r:8,t:26,b:28};var we=class n{W=We;H=qe;PAD=rt;bars=ao$1.required();best=ao$1(-1);format=ao$1(a=>String(a));alt=ao$1(`Gráfica de barras`);hover=H(-1);geo=gt(()=>{let a=this.bars(),t=ti(Math.max(1,...a.map(v=>v.value))),e=qe-rt.t-rt.b,i=(We-rt.l-rt.r)/Math.max(a.length,1),l=Math.max(2,Math.min(28,i*.7)),d=Math.ceil(a.length/7),m=v=>rt.t+e-v/t*e,_=a.map((v,g)=>{let E=rt.l+i*(g+.5),M=v.value/t*e,N=Math.min(4,l/2,M),Vt=E-l/2,zt=rt.t+e;return{path:v.value>0?`M${Vt},${zt}V${zt-M+N}a${N},${N} 0 0 1 ${N},${-N}h${l-2*N}a${N},${N} 0 0 1 ${N},${N}V${zt}Z`:``,top:v.value>0?m(v.value):rt.t+e,cx:E,slotX:rt.l+i*g,slot:i,label:v.label,tick:g%d===0}}),T=this.best(),p=T>=0&&a[T]?.value>0?{x:_[T].cx,y:m(a[T].value)-6,text:this.format()(a[T].value)}:null;return{bars:_,ticks:[0,1,2,3,4].map(v=>({y:m(t/4*v),label:this.format()(t/4*v)})),best:p}});tip=gt(()=>{let a=this.hover(),t=this.bars()[a];if(!t)return null;let e=this.geo().bars[a].cx;return{text:`${t.long}: ${t.text}`,top:Math.max((this.geo().bars[a].top-44)/qe*100,0),left:Math.min(Math.max(e/We*100,16),84)}});static ɵfac=function(t){return new(t||n)};static ɵcmp=ge({type:n,selectors:[[`app-bars`]],inputs:{bars:[1,`bars`],best:[1,`best`],format:[1,`format`],alt:[1,`alt`]},decls:15,vars:4,consts:[[3,`mouseleave`],[`role`,`img`],[`text-anchor`,`middle`,1,`best`],[`role`,`status`,1,`tip`,3,`left`,`top`],[1,`grid`],[`text-anchor`,`end`,1,`axis`],[1,`bar`,3,`on`],[`text-anchor`,`middle`,1,`axis`],[1,`hit`,3,`pointerenter`,`click`],[1,`bar`],[`role`,`status`,1,`tip`],[`scope`,`row`]],template:function(t,e){if(t&1&&(mt(0,`figure`,0),Ll(`mouseleave`,function(){return e.hover.set(-1)}),jc(),mt(1,`svg`,1),b0(2,Qa,3,7,null,null,qa),b0(4,Xa,3,6,null,null,g0),ir(6,Ka,2,3,`text`,2),St(),ir(7,Ya,2,5,`div`,3),Sv(),mt(8,`details`)(9,`summary`),Y0(10,`Ver como tabla`),St(),mt(11,`table`)(12,`tbody`),b0(13,Ja,5,2,`tr`,null,g0),St()()()()),t&2){let i,l;on(),rt$1(`viewBox`,`0 0 `+e.W+` `+e.H)(`aria-label`,e.alt()),on(),y0(e.geo().ticks),on(2),y0(e.geo().bars),on(2),sr$1((i=e.geo().best)?6:-1,i),on(),sr$1((l=e.tip())?7:-1,l),on(6),y0(e.bars())}},styles:[`figure[_ngcontent-%COMP%]{position:relative;margin:0}svg[_ngcontent-%COMP%]{display:block;width:100%;height:auto;touch-action:pan-y}.grid[_ngcontent-%COMP%]{stroke:var(--%NS%line);stroke-width:1}.axis[_ngcontent-%COMP%]{fill:var(--%NS%muted);font:11px var(--%NS%font-body)}.bar[_ngcontent-%COMP%]{fill:var(--%NS%brand);transition:opacity .15s}.bar.on[_ngcontent-%COMP%]{filter:brightness(.85)}.best[_ngcontent-%COMP%]{fill:var(--%NS%ink);font:700 12px var(--%NS%font-body)}.hit[_ngcontent-%COMP%]{fill:transparent;cursor:default}.tip[_ngcontent-%COMP%]{position:absolute;transform:translate(-50%);pointer-events:none;white-space:nowrap;padding:6px 10px;border-radius:10px;background:var(--%NS%ink);color:var(--%NS%bg);font-size:.85rem;box-shadow:0 6px 18px #00000040}details[_ngcontent-%COMP%]{margin-top:8px;color:var(--%NS%muted);font-size:.9rem}summary[_ngcontent-%COMP%]{cursor:pointer;padding:6px 0}table[_ngcontent-%COMP%]{border-collapse:collapse;width:100%;max-height:240px;display:block;overflow:auto}th[_ngcontent-%COMP%], td[_ngcontent-%COMP%]{text-align:left;padding:4px 12px 4px 0;border-bottom:1px solid var(--%NS%line);font-weight:400;color:var(--%NS%ink)}@media(prefers-reduced-motion:reduce){.bar[_ngcontent-%COMP%]{transition:none}}`]})};function ti(n){if(n<=40)return Math.ceil(n/4)*4;let a=10**Math.floor(Math.log10(n));for(let t of[1,2,4,8,10])if(t*a>=n)return t*a;return 10*a}var xa=(()=>{class n{labelPosition=`after`;static ɵfac=function(e){return new(e||n)};static ɵcmp=(function(){return ge({type:n,selectors:[[``,`mat-internal-form-field`,``]],hostAttrs:[1,`mdc-form-field`,`mat-internal-form-field`],hostVars:2,hostBindings:function(i,l){i&2&&qe$1(`mdc-form-field--align-end`,l.labelPosition===`before`)},inputs:{labelPosition:`labelPosition`},ngContentSelectors:[`*`],decls:1,vars:0,template:function(i,l){i&1&&(It(),Oe(0))},styles:[`.mat-internal-form-field {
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
`],encapsulation:2})})()}return n})();var Qe={color:`accent`,clickAction:`check-indeterminate`,disabledInteractive:!1};var ei=new v(`mat-checkbox-default-options`,{providedIn:`root`,factory:()=>Qe});var W=(function(n){return n[n.Init=0]=`Init`,n[n.Checked=1]=`Checked`,n[n.Unchecked=2]=`Unchecked`,n[n.Indeterminate=3]=`Indeterminate`,n})(W||{});var Ue=class{source;checked};var Ze=(()=>{class n{_elementRef=f(W$1);_changeDetectorRef=f(Bt);_ngZone=f(R);_animationsDisabled=Vn();_options=f(ei,{optional:!0});_injector=f(B);_signalFormField=null;focus(){this._inputElement.nativeElement.focus()}_createChangeEvent(t){let e=new Ue;return e.source=this,e.checked=t,e}_getAnimationTargetElement(){return this._inputElement?.nativeElement}_animationClasses={uncheckedToChecked:`mdc-checkbox--anim-unchecked-checked`,uncheckedToIndeterminate:`mdc-checkbox--anim-unchecked-indeterminate`,checkedToUnchecked:`mdc-checkbox--anim-checked-unchecked`,checkedToIndeterminate:`mdc-checkbox--anim-checked-indeterminate`,indeterminateToChecked:`mdc-checkbox--anim-indeterminate-checked`,indeterminateToUnchecked:`mdc-checkbox--anim-indeterminate-unchecked`};ariaLabel=``;ariaLabelledby=null;ariaDescribedby;ariaExpanded;ariaControls;ariaOwns;_uniqueId;id;get inputId(){return`${this.id||this._uniqueId}-input`}required=!1;labelPosition=`after`;name=null;change=new Z;indeterminateChange=new Z;value;disableRipple=!1;_inputElement;tabIndex;color;disabledInteractive;_onTouched=()=>{};_currentAnimationClass=``;_currentCheckState=W.Init;_controlValueAccessorChangeFn=()=>{};_validatorChangeFn=()=>{};constructor(){f(it).load(zu);let t=f(new mi$1(`tabindex`),{optional:!0});this._options=this._options||Qe,this.color=this._options.color||Qe.color,this.tabIndex=t==null?0:parseInt(t)||0,this.id=this._uniqueId=f(Eo).getId(`mat-mdc-checkbox-`),this.disabledInteractive=this._options?.disabledInteractive??!1}ngOnChanges(t){t.required&&this._validatorChangeFn()}ngOnInit(){this._signalFormField=this._injector.get(Bn,void 0,{optional:!0,self:!0})}ngAfterViewInit(){this._syncIndeterminate(this.indeterminate)}get checked(){return this._checked}set checked(t){t!=this.checked&&(this._checked=t,this._changeDetectorRef.markForCheck())}_checked=!1;get disabled(){return this._disabled}set disabled(t){t!==this.disabled&&(this._disabled=t,this._changeDetectorRef.markForCheck())}_disabled=!1;get indeterminate(){return this._indeterminate()}set indeterminate(t){let e=t!=this._indeterminate();this._indeterminate.set(t),e&&(t?this._transitionCheckState(W.Indeterminate):this._transitionCheckState(this.checked?W.Checked:W.Unchecked),this.indeterminateChange.emit(t)),this._syncIndeterminate(t)}_indeterminate=H(!1);_isRippleDisabled(){return this.disableRipple||this.disabled}_onLabelTextChange(){this._changeDetectorRef.detectChanges()}writeValue(t){this.checked=!!t}registerOnChange(t){this._controlValueAccessorChangeFn=t}registerOnTouched(t){this._onTouched=t}setDisabledState(t){this.disabled=t}validate(t){return this.required&&t.value!==!0&&!this._signalFormField?{required:!0}:null}registerOnValidatorChange(t){this._validatorChangeFn=t}_transitionCheckState(t){let e=this._currentCheckState,i=this._getAnimationTargetElement();if(!(e===t||!i)&&(this._currentAnimationClass&&i.classList.remove(this._currentAnimationClass),this._currentAnimationClass=this._getAnimationClassForCheckStateTransition(e,t),this._currentCheckState=t,this._currentAnimationClass.length>0)){i.classList.add(this._currentAnimationClass);let l=this._currentAnimationClass;this._ngZone.runOutsideAngular(()=>{setTimeout(()=>{i.classList.remove(l)},1e3)})}}_emitChangeEvent(){this._controlValueAccessorChangeFn(this.checked),this.change.emit(this._createChangeEvent(this.checked)),this._inputElement&&(this._inputElement.nativeElement.checked=this.checked)}toggle(){this.checked=!this.checked,this._controlValueAccessorChangeFn(this.checked)}_handleInputClick(){let t=this._options?.clickAction;!this.disabled&&t!==`noop`?(this.indeterminate&&t!==`check`&&Promise.resolve().then(()=>{this._indeterminate.set(!1),this.indeterminateChange.emit(!1)}),this._checked=!this._checked,this._transitionCheckState(this._checked?W.Checked:W.Unchecked),this._emitChangeEvent()):(this.disabled&&this.disabledInteractive||!this.disabled&&t===`noop`)&&(this._inputElement.nativeElement.checked=this.checked,this._inputElement.nativeElement.indeterminate=this.indeterminate)}_onInteractionEvent(t){t.stopPropagation()}_onBlur(){Promise.resolve().then(()=>{this._onTouched(),this._changeDetectorRef.markForCheck()})}_getAnimationClassForCheckStateTransition(t,e){if(this._animationsDisabled)return``;switch(t){case W.Init:if(e===W.Checked)return this._animationClasses.uncheckedToChecked;if(e==W.Indeterminate)return this._checked?this._animationClasses.checkedToIndeterminate:this._animationClasses.uncheckedToIndeterminate;break;case W.Unchecked:return e===W.Checked?this._animationClasses.uncheckedToChecked:this._animationClasses.uncheckedToIndeterminate;case W.Checked:return e===W.Unchecked?this._animationClasses.checkedToUnchecked:this._animationClasses.checkedToIndeterminate;case W.Indeterminate:return e===W.Checked?this._animationClasses.indeterminateToChecked:this._animationClasses.indeterminateToUnchecked}return``}_syncIndeterminate(t){let e=this._inputElement;e&&(e.nativeElement.indeterminate=t)}_onInputClick(){this._handleInputClick()}_preventBubblingFromLabel(t){t.target&&this._inputElement&&t.target!==this._inputElement.nativeElement&&t.stopPropagation()}static ɵfac=function(e){return new(e||n)};static ɵcmp=(function(){let t=[`input`];return ge({type:n,selectors:[[`mat-checkbox`]],viewQuery:function(l,d){if(l&1&&Ws(t,5),l&2){let m;ar(m=cr())&&(d._inputElement=m.first)}},hostAttrs:[1,`mat-mdc-checkbox`],hostVars:16,hostBindings:function(l,d){l&2&&(Fl(`id`,d.id),rt$1(`tabindex`,null)(`aria-label`,null)(`aria-labelledby`,null),io$1(d.color?`mat-`+d.color:`mat-accent`),qe$1(`_mat-animation-noopable`,d._animationsDisabled)(`mdc-checkbox--disabled`,d.disabled)(`mat-mdc-checkbox-disabled`,d.disabled)(`mat-mdc-checkbox-checked`,d.checked)(`mat-mdc-checkbox-disabled-interactive`,d.disabledInteractive))},inputs:{ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`],ariaDescribedby:[0,`aria-describedby`,`ariaDescribedby`],ariaExpanded:[2,`aria-expanded`,`ariaExpanded`,Q],ariaControls:[0,`aria-controls`,`ariaControls`],ariaOwns:[0,`aria-owns`,`ariaOwns`],id:`id`,required:[2,`required`,`required`,Q],labelPosition:`labelPosition`,name:`name`,value:`value`,disableRipple:[2,`disableRipple`,`disableRipple`,Q],tabIndex:[2,`tabIndex`,`tabIndex`,i=>i==null?void 0:Sh(i)],color:`color`,disabledInteractive:[2,`disabledInteractive`,`disabledInteractive`,Q],checked:[2,`checked`,`checked`,Q],disabled:[2,`disabled`,`disabled`,Q],indeterminate:[2,`indeterminate`,`indeterminate`,Q]},outputs:{change:`change`,indeterminateChange:`indeterminateChange`},exportAs:[`matCheckbox`],features:[so$1([{provide:Se,useExisting:yc(()=>n),multi:!0},{provide:fe,useExisting:n,multi:!0}]),jt],ngContentSelectors:[`*`],decls:15,vars:23,consts:[[`checkbox`,``],[`input`,``],[`label`,``],[`mat-internal-form-field`,``,3,`click`,`labelPosition`,`for`],[1,`mdc-checkbox`],[`aria-hidden`,`true`,1,`mat-mdc-checkbox-touch-target`],[`type`,`checkbox`,1,`mdc-checkbox__native-control`,3,`blur`,`click`,`change`,`checked`,`indeterminate`,`disabled`,`id`,`required`,`tabIndex`],[`aria-hidden`,`true`,1,`mdc-checkbox__ripple`],[`aria-hidden`,`true`,1,`mdc-checkbox__background`],[`focusable`,`false`,`viewBox`,`0 0 24 24`,1,`mdc-checkbox__checkmark`],[`fill`,`none`,`d`,`M1.73,12.91 8.1,19.28 22.79,4.59`,1,`mdc-checkbox__checkmark-path`],[1,`mdc-checkbox__mixedmark`],[`mat-ripple`,``,`aria-hidden`,`true`,1,`mat-mdc-checkbox-ripple`,`mat-focus-indicator`,3,`matRippleTrigger`,`matRippleDisabled`,`matRippleCentered`],[1,`mat-internal-form-field-label`,`mdc-label`]],template:function(l,d){if(l&1&&(It(),Qr(0,`label`,3),ro$1(`click`,function(_){return d._preventBubblingFromLabel(_)}),Qr(1,`span`,4,0),no$1(3,`span`,5),Qr(4,`input`,6,1),ro$1(`blur`,function(){return d._onBlur()})(`click`,function(){return d._onInputClick()})(`change`,function(_){return d._onInteractionEvent(_)}),pi$1(),no$1(6,`span`,7),Qr(7,`span`,8),jc(),Qr(8,`svg`,9),no$1(9,`path`,10),pi$1(),Sv(),no$1(10,`span`,11),pi$1(),no$1(11,`span`,12),pi$1(),Qr(12,`span`,13,2),Oe(14),pi$1()()),l&2){let m=M0(2);Pl(`labelPosition`,d.labelPosition)(`for`,d.inputId),on(4),qe$1(`mdc-checkbox--selected`,d.checked),Pl(`checked`,d.checked)(`indeterminate`,d.indeterminate)(`disabled`,d.disabled&&!d.disabledInteractive)(`id`,d.inputId)(`required`,d.required)(`tabIndex`,d.disabled&&!d.disabledInteractive?-1:d.tabIndex),rt$1(`aria-label`,d.ariaLabel||null)(`aria-labelledby`,d.ariaLabelledby)(`aria-describedby`,d.ariaDescribedby)(`aria-checked`,d.indeterminate?`mixed`:null)(`aria-controls`,d.ariaControls)(`aria-disabled`,d.disabled&&d.disabledInteractive?!0:null)(`aria-expanded`,d.ariaExpanded)(`aria-owns`,d.ariaOwns)(`name`,d.name)(`value`,d.value),on(7),Pl(`matRippleTrigger`,m)(`matRippleDisabled`,d.disableRipple||d.disabled)(`matRippleCentered`,!0)}},dependencies:[HD,xa],styles:[`.mdc-checkbox {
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
`],encapsulation:2})})()}return n})();var va=(()=>{class n{static ɵfac=function(e){return new(e||n)};static ɵmod=ve({type:n});static ɵinj=fe$1({imports:[Ze,Un]})}return n})();function ri(n,a){if(n&1&&no$1(0,`option`,9),n&2){let t=a.$implicit;Pl(`value`,t)}}function ci(n,a){if(n&1&&no$1(0,`option`,9),n&2){let t=a.$implicit;Pl(`value`,t)}}var Te=class n{data=f($t);ref=f(A);model=F(g({},this.data.row),{sale:this.data.row.sale??this.data.row.discount});images=(this.data.row.images??[]).join(`
`);save(){let a=this.model,t=F(g({},a),{name:a.name.trim(),category:a.category.trim(),collection:a.collection?.trim()||null,images:this.images.split(`
`).map(e=>e.trim()).filter(Boolean).slice(0,10),sourceUrl:a.sourceUrl?.trim()||void 0,sale:a.sale?Math.min(Math.max(a.sale,0),90):void 0,discount:void 0,sold:a.sold||void 0,featured:a.featured||void 0,new:a.new||void 0,referenceImage:a.referenceImage||void 0,soldAt:a.sold?a.soldAt??xt():void 0});this.ref.close(t)}static ɵfac=function(t){return new(t||n)};static ɵcmp=ge({type:n,selectors:[[`app-edit-dialog`]],decls:54,vars:13,consts:[[`form`,`ngForm`],[`mat-dialog-title`,``],[3,`ngSubmit`],[1,`wide`],[`matInput`,``,`name`,`name`,`required`,``,3,`ngModelChange`,`ngModel`],[`matInput`,``,`type`,`number`,`name`,`price`,`required`,``,`min`,`0`,3,`ngModelChange`,`ngModel`],[`matInput`,``,`type`,`number`,`name`,`sale`,`min`,`0`,`max`,`90`,3,`ngModelChange`,`ngModel`],[`matInput`,``,`name`,`category`,`required`,``,`list`,`categorias`,3,`ngModelChange`,`ngModel`],[`id`,`categorias`],[3,`value`],[`matInput`,``,`name`,`collection`,`list`,`colecciones`,3,`ngModelChange`,`ngModel`],[`id`,`colecciones`],[`matInput`,``,`name`,`images`,`rows`,`4`,3,`ngModelChange`,`ngModel`],[`matInput`,``,`type`,`url`,`name`,`sourceUrl`,3,`ngModelChange`,`ngModel`],[`name`,`featured`,3,`ngModelChange`,`ngModel`],[`name`,`isnew`,3,`ngModelChange`,`ngModel`],[`name`,`sold`,3,`ngModelChange`,`ngModel`],[`name`,`reference`,3,`ngModelChange`,`ngModel`],[`align`,`end`],[`mat-button`,``,`type`,`button`,`mat-dialog-close`,``],[`mat-flat-button`,``,`type`,`submit`,3,`disabled`]],template:function(t,e){if(t&1){let i=ch();Qr(0,`h2`,1),Y0(1),pi$1(),Qr(2,`form`,2,0),ro$1(`ngSubmit`,function(){return e.save()}),Qr(4,`mat-dialog-content`)(5,`mat-form-field`,3)(6,`mat-label`),Y0(7,`Nombre`),pi$1(),Qr(8,`input`,4),Qx(),rw(`ngModelChange`,function(d){return Ur(i),J0(e.model.name,d)||(e.model.name=d),Hr(d)}),pi$1()(),Qr(9,`mat-form-field`)(10,`mat-label`),Y0(11,`Precio (COP)`),pi$1(),Qr(12,`input`,5),Qx(),rw(`ngModelChange`,function(d){return Ur(i),J0(e.model.price,d)||(e.model.price=d),Hr(d)}),pi$1()(),Qr(13,`mat-form-field`)(14,`mat-label`),Y0(15,`Descuento real (%)`),pi$1(),Qr(16,`input`,6),Qx(),rw(`ngModelChange`,function(d){return Ur(i),J0(e.model.sale,d)||(e.model.sale=d),Hr(d)}),pi$1(),Qr(17,`mat-hint`),Y0(18,`El cliente paga el precio menos este porcentaje`),pi$1()(),Qr(19,`mat-form-field`)(20,`mat-label`),Y0(21,`Categoría`),pi$1(),Qr(22,`input`,7),Qx(),rw(`ngModelChange`,function(d){return Ur(i),J0(e.model.category,d)||(e.model.category=d),Hr(d)}),pi$1(),Qr(23,`datalist`,8),b0(24,ri,1,1,`option`,9,v0),pi$1()(),Qr(26,`mat-form-field`)(27,`mat-label`),Y0(28,`Colección`),pi$1(),Qr(29,`input`,10),Qx(),rw(`ngModelChange`,function(d){return Ur(i),J0(e.model.collection,d)||(e.model.collection=d),Hr(d)}),pi$1(),Qr(30,`datalist`,11),b0(31,ci,1,1,`option`,9,v0),pi$1()(),Qr(33,`mat-form-field`,3)(34,`mat-label`),Y0(35,`Fotos (una URL por línea, máximo 10)`),pi$1(),Qr(36,`textarea`,12),Qx(),rw(`ngModelChange`,function(d){return Ur(i),J0(e.images,d)||(e.images=d),Hr(d)}),pi$1()(),Qr(37,`mat-form-field`,3)(38,`mat-label`),Y0(39,`Enlace del sitio oficial`),pi$1(),Qr(40,`input`,13),Qx(),rw(`ngModelChange`,function(d){return Ur(i),J0(e.model.sourceUrl,d)||(e.model.sourceUrl=d),Hr(d)}),pi$1()(),Qr(41,`mat-checkbox`,14),Qx(),rw(`ngModelChange`,function(d){return Ur(i),J0(e.model.featured,d)||(e.model.featured=d),Hr(d)}),Y0(42,`Destacado`),pi$1(),Qr(43,`mat-checkbox`,15),Qx(),rw(`ngModelChange`,function(d){return Ur(i),J0(e.model.new,d)||(e.model.new=d),Hr(d)}),Y0(44,`Nuevo`),pi$1(),Qr(45,`mat-checkbox`,16),Qx(),rw(`ngModelChange`,function(d){return Ur(i),J0(e.model.sold,d)||(e.model.sold=d),Hr(d)}),Y0(46,`Vendido`),pi$1(),Qr(47,`mat-checkbox`,17),Qx(),rw(`ngModelChange`,function(d){return Ur(i),J0(e.model.referenceImage,d)||(e.model.referenceImage=d),Hr(d)}),Y0(48,`Foto de referencia`),pi$1()(),Qr(49,`mat-dialog-actions`,18)(50,`button`,19),Y0(51,`Cancelar`),pi$1(),Qr(52,`button`,20),Y0(53,`Guardar`),pi$1()()()}if(t&2){let i=M0(3);on(),J_(e.data.isNew?`Nuevo producto`:`Editar producto`),on(7),nw(`ngModel`,e.model.name),eT(),on(4),nw(`ngModel`,e.model.price),eT(),on(4),nw(`ngModel`,e.model.sale),eT(),on(6),nw(`ngModel`,e.model.category),eT(),on(2),y0(e.data.categories),on(5),nw(`ngModel`,e.model.collection),eT(),on(2),y0(e.data.collections),on(5),nw(`ngModel`,e.images),eT(),on(4),nw(`ngModel`,e.model.sourceUrl),eT(),on(),nw(`ngModel`,e.model.featured),eT(),on(2),nw(`ngModel`,e.model.new),eT(),on(2),nw(`ngModel`,e.model.sold),eT(),on(2),nw(`ngModel`,e.model.referenceImage),eT(),on(5),Pl(`disabled`,i.invalid)}},dependencies:[jr,Pr,Lr,zr,mn,er,Rr,Or,kn,Ui$1,Hi$1,Qi$1,xt$1,YY,MO,va,Ze,He$1,Be,je$1,Ve$1,ze$1,Dt,Xn,Mt,Nt,qa$1,Ua$1],styles:[`mat-dialog-content[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px 12px;padding-top:8px!important}.wide[_ngcontent-%COMP%]{grid-column:1/-1}@media(max-width:560px){mat-dialog-content[_ngcontent-%COMP%]{grid-template-columns:minmax(0,1fr)}}`]})};var Xt={owner:`alobuuls`,name:`universo-coleccionista`,pagesBranch:`gh-pages`};var Ca=`https://api.github.com`;var Kt=class extends Error{constructor(t,e){super(e);this.status=t}status};var Xe=n=>({Authorization:`Bearer ${n}`,Accept:`application/vnd.github+json`,"X-GitHub-Api-Version":`2022-11-28`});function li(n){let a=new TextEncoder().encode(n),t=``;for(let e=0;e<a.length;e+=32768)t+=String.fromCharCode(...a.subarray(e,e+32768));return btoa(t)}function Ke(n){return n===401?`El token no es válido o venció. Crea uno nuevo y vuelve a conectarlo.`:n===403||n===404?`El token no tiene permiso para escribir en este repositorio (necesita "Contents: Read and write").`:n===409||n===422?`GitHub rechazó el cambio porque el archivo cambió a la vez. Vuelve a intentarlo.`:`GitHub respondi\xF3 con error ${n}.`}async function ya(n,a,t,e,i,l=fetch){let d=`${Ca}/repos/${Xt.owner}/${Xt.name}/contents/${t}`;for(let m=0;;m++){let _=await l(`${d}?ref=${encodeURIComponent(a)}`,{headers:Xe(n),cache:`no-store`});if(!_.ok&&_.status!==404)throw new Kt(_.status,Ke(_.status));let T=_.ok?(await _.json()).sha:void 0,p=await l(d,{method:`PUT`,headers:F(g({},Xe(n)),{"Content-Type":`application/json`}),body:JSON.stringify(g({message:i,content:li(e),branch:a},T?{sha:T}:{}))});if(p.ok)return;if(!(m===0&&(p.status===409||p.status===422)))throw new Kt(p.status,Ke(p.status))}}async function wa(n,a,t=fetch){let e=`Actualiza db.json desde el panel admin`;await ya(n,Xt.pagesBranch,`data/db.json`,a,e,t);try{let i=await t(`${Ca}/repos/${Xt.owner}/${Xt.name}`,{headers:Xe(n),cache:`no-store`});if(!i.ok)throw new Kt(i.status,Ke(i.status));let{default_branch:l}=await i.json();return await ya(n,l,`public/data/db.json`,a,e,t),{pages:!0,sourceError:null}}catch(i){return{pages:!0,sourceError:i instanceof Error?i.message:`No se pudo guardar en la rama principal.`}}}var di=(n,a)=>a.name;function si(n,a){if(n&1&&(mt(0,`li`)(1,`span`,4),Y0(2),St(),mt(3,`span`,5),sn(4,`i`),St(),mt(5,`span`,6),Y0(6),St()()),n&2){let t=a.$implicit,e=oo$1(2);on(),Fl(`title`,t.name),on(),J_(t.name),on(),lh(`width`,t.total/e.max()*100,`%`),on(),lh(`width`,t.total?t.sold/t.total*100:0,`%`),on(2),ew(``,t.sold,` de `,t.total)}}function mi(n,a){if(n&1&&(mt(0,`ol`),b0(1,si,7,8,`li`,null,di),St()),n&2){let t=oo$1();on(),y0(t.top())}}function bi(n,a){n&1&&(mt(0,`p`,3),Y0(1,`Todavía no hay ventas para mostrar.`),St())}var Me=class n{items=ao$1.required();limit=ao$1(8);top=gt(()=>this.items().filter(a=>a.sold>0).map(a=>F(g({},a),{total:a.sold+a.available})).sort((a,t)=>t.sold-a.sold||t.total-a.total).slice(0,this.limit()));max=gt(()=>Math.max(1,...this.top().map(a=>a.total)));static ɵfac=function(t){return new(t||n)};static ɵcmp=ge({type:n,selectors:[[`app-ranking`]],inputs:{items:[1,`items`],limit:[1,`limit`]},decls:7,vars:1,consts:[[`aria-hidden`,`true`,1,`legend`],[1,`sold`],[1,`all`],[1,`none`],[1,`name`,3,`title`],[1,`track`],[1,`num`]],template:function(t,e){t&1&&(mt(0,`div`,0)(1,`span`,1),Y0(2,`Vendidos`),St(),mt(3,`span`,2),Y0(4,`Del total`),St()(),ir(5,mi,3,0,`ol`)(6,bi,2,0,`p`,3)),t&2&&(on(5),sr$1(e.top().length?5:6))},styles:[`ol[_ngcontent-%COMP%]{list-style:none;margin:0;padding:0;display:grid;gap:10px}li[_ngcontent-%COMP%]{display:grid;grid-template-columns:minmax(80px,150px) 1fr auto;align-items:center;gap:4px 12px}.name[_ngcontent-%COMP%]{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:.9rem}.track[_ngcontent-%COMP%]{display:block;height:14px;min-width:6px;border-radius:0 4px 4px 0;background:var(--%NS%brand-soft);overflow:hidden}.track[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{display:block;height:100%;min-width:0;background:var(--%NS%brand);border-radius:0 4px 4px 0}.track[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]:not([style*="width: 0%"]){min-width:4px}.num[_ngcontent-%COMP%]{min-width:64px;text-align:right;font-size:.85rem;color:var(--%NS%muted);font-variant-numeric:tabular-nums}.legend[_ngcontent-%COMP%]{display:flex;gap:16px;margin-bottom:10px;color:var(--%NS%muted);font-size:.8rem}.legend[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]:before{content:"";display:inline-block;width:12px;height:12px;margin-right:6px;border-radius:3px;vertical-align:-1px}.legend[_ngcontent-%COMP%]   .sold[_ngcontent-%COMP%]:before{background:var(--%NS%brand)}.legend[_ngcontent-%COMP%]   .all[_ngcontent-%COMP%]:before{background:var(--%NS%brand-soft);border:1px solid var(--%NS%line)}.none[_ngcontent-%COMP%]{margin:0;color:var(--%NS%muted)}@media(max-width:520px){li[_ngcontent-%COMP%]{grid-template-columns:1fr auto}.track[_ngcontent-%COMP%]{grid-column:1/-1;grid-row:2}}`]})};function pi(n,a){if(n&1&&(Qr(0,`tr`)(1,`th`,7),Y0(2),pi$1(),Qr(3,`td`),Y0(4),lN(5,`currency`),pi$1(),Qr(6,`td`),Y0(7),lN(8,`currency`),pi$1()()),n&2){let t=a.$implicit;qe$1(`big`,t.from-t.to>3e3),on(2),J_(t.row.name),on(2),J_(dN(5,5,t.from,`COP`,`symbol-narrow`,`1.0-0`)),on(3),J_(dN(8,10,t.to,`COP`,`symbol-narrow`,`1.0-0`))}}var Ie=class n{changes=f($t);static ɵfac=function(t){return new(t||n)};static ɵcmp=ge({type:n,selectors:[[`app-round-dialog`]],decls:25,vars:3,consts:[[`mat-dialog-title`,``],[1,`intro`],[`scope`,`col`],[3,`big`],[`align`,`end`],[`mat-button`,``,`type`,`button`,`mat-dialog-close`,``],[`mat-flat-button`,``,`type`,`button`,3,`mat-dialog-close`],[`scope`,`row`]],template:function(t,e){t&1&&(Qr(0,`h2`,0),Y0(1,`Terminar precios en 900`),pi$1(),Qr(2,`mat-dialog-content`)(3,`p`,1),Y0(4,` Cambiarán `),Qr(5,`strong`),Y0(6),pi$1(),Y0(7,` precios. Los que ya terminan en 900 no se tocan. Un 25.000 pasa a 24.900 y, desde 20.000, un 51.765 pasa a 49.900 (si queda a 3.000 o menos de un 4.900 o 9.900). Los productos que bajan más de 3.000 aparecen marcados. `),pi$1(),Qr(8,`table`)(9,`thead`)(10,`tr`)(11,`th`,2),Y0(12,`Producto`),pi$1(),Qr(13,`th`,2),Y0(14,`Antes`),pi$1(),Qr(15,`th`,2),Y0(16,`Después`),pi$1()()(),Qr(17,`tbody`),b0(18,pi,9,15,`tr`,3,g0),pi$1()()(),Qr(20,`mat-dialog-actions`,4)(21,`button`,5),Y0(22,`Cancelar`),pi$1(),Qr(23,`button`,6),Y0(24),pi$1()()),t&2&&(on(6),J_(e.changes.length),on(12),y0(e.changes),on(5),Pl(`mat-dialog-close`,!0),on(),uh(`Cambiar `,e.changes.length,` precios`))},dependencies:[YY,MO,He$1,Be,je$1,Ve$1,ze$1,cR],styles:[`.intro[_ngcontent-%COMP%]{margin:0 0 12px;color:var(--%NS%muted)}table[_ngcontent-%COMP%]{width:100%;border-collapse:collapse}th[_ngcontent-%COMP%], td[_ngcontent-%COMP%]{padding:6px 8px;text-align:left;border-bottom:1px solid var(--%NS%line);font-weight:400}th[_ngcontent-%COMP%]{max-width:260px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}thead[_ngcontent-%COMP%]   th[_ngcontent-%COMP%]{color:var(--%NS%muted);font-size:.85rem}td[_ngcontent-%COMP%]{text-align:right;white-space:nowrap}td[_ngcontent-%COMP%]:last-child{font-weight:700}.big[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]:last-child{color:var(--%NS%danger)}`]})};var Sa=`123456`;var ui=n=>[`todos`,`Todos`,n];var gi=n=>[`disponibles`,`Disponibles`,n];var hi=n=>[`vendidos`,`Vendidos`,n];var _i=n=>[`sinfoto`,`Sin foto`,n];var fi=(n,a,t,e)=>[n,a,t,e];var xi=n=>({title:`Por categoría`,list:n});var vi=n=>({title:`Por colección`,list:n});var ki=(n,a)=>[n,a];var yi=n=>({row:n});var Ci=(n,a)=>a[0];var wi=(n,a)=>a.title;var Si=(n,a)=>a.name;function Ti(n,a){n&1&&(Qr(0,`p`,10),Y0(1,`La contraseña no es correcta.`),pi$1())}function Mi(n,a){if(n&1){let t=ch();Qr(0,`form`,8),ro$1(`submit`,function(i){Ur(t);let l=M0(7),d=oo$1();return Hr(d.login(i,l.value))}),Qr(1,`h1`),Y0(2,`Panel de la tienda`),pi$1(),Qr(3,`mat-form-field`)(4,`mat-label`),Y0(5,`Contraseña`),pi$1(),no$1(6,`input`,9,0),pi$1(),ir(8,Ti,2,0,`p`,10),Qr(9,`button`,11),Y0(10,`Entrar`),pi$1()()}if(n&2){let t=oo$1();on(8),sr$1(t.wrong()?8:-1)}}function Ii(n,a){n&1&&(Qr(0,`p`,7),Y0(1,`No se pudo leer public/data/db.json.`),pi$1())}function Ei(n,a){n&1&&Y0(0,` El db.json publicado cambió desde que empezaste este borrador. `)}function Ni(n,a){if(n&1){let t=ch();Qr(0,`button`,50),ro$1(`click`,function(){Ur(t);let i=oo$1(3);return Hr(i.publish())}),Qr(1,`mat-icon`),Y0(2),pi$1(),Y0(3),pi$1()}if(n&2){let t=oo$1(3);Pl(`disabled`,t.publishing()),on(2),J_(t.publishing()?`hourglass_top`:`rocket_launch`),on(),uh(` `,t.publishing()?`Publicando…`:`Publicar en la tienda`,` `)}}function Di(n,a){if(n&1){let t=ch();Qr(0,`button`,25),ro$1(`click`,function(){Ur(t);let i=oo$1(3);return Hr(i.showToken.set(!0))}),Qr(1,`mat-icon`),Y0(2,`link`),pi$1(),Y0(3,` Conectar GitHub para publicar`),pi$1()}}function Pi(n,a){if(n&1){let t=ch();Qr(0,`mat-icon`),Y0(1,`edit_note`),pi$1(),Qr(2,`p`)(3,`strong`),Y0(4,`Tienes cambios sin publicar`),pi$1(),Qr(5,`span`),Y0(6,` Solo tú los ves hasta que los publiques. `),ir(7,Ei,1,0),pi$1()(),Qr(8,`div`,46),ir(9,Ni,4,3,`button`,47)(10,Di,4,0,`button`,48),Qr(11,`button`,49),ro$1(`click`,function(){Ur(t);let i=oo$1(2);return Hr(i.download())}),Qr(12,`mat-icon`),Y0(13,`download`),pi$1(),Y0(14,` Descargar`),pi$1(),Qr(15,`button`,49),ro$1(`click`,function(){Ur(t);let i=oo$1(2);return Hr(i.discard())}),Y0(16,`Descartar`),pi$1()()}if(n&2){let t=oo$1(2);on(7),sr$1(t.stale()?7:-1),on(2),sr$1(t.token()?9:10),on(2),Pl(`disabled`,t.publishing()),on(4),Pl(`disabled`,t.publishing())}}function Ai(n,a){n&1&&Y0(0,` GitHub conectado. `)}function Ri(n,a){n&1&&Y0(0,` Para publicar con un clic, conecta GitHub. `)}function Bi(n,a){if(n&1){let t=ch();Qr(0,`mat-icon`,51),Y0(1,`check_circle`),pi$1(),Qr(2,`p`)(3,`strong`),Y0(4,`Todo está publicado`),pi$1(),Qr(5,`span`),ir(6,Ai,1,0)(7,Ri,1,0),pi$1()(),Qr(8,`div`,46)(9,`button`,16),ro$1(`click`,function(){Ur(t);let i=oo$1(2);return Hr(i.showToken.set(!i.showToken()))}),Qr(10,`mat-icon`),Y0(11,`settings`),pi$1(),Y0(12),pi$1()()}if(n&2){let t=oo$1(2);on(6),sr$1(t.token()?6:7),on(6),uh(` `,t.token()?`Conexión con GitHub`:`Conectar GitHub`)}}function Oi(n,a){if(n&1){let t=ch();Qr(0,`button`,16),ro$1(`click`,function(){Ur(t);let i=oo$1(3);return Hr(i.forgetToken())}),Y0(1,`Quitar token`),pi$1()}}function Li(n,a){if(n&1){let t=ch();Qr(0,`section`,18)(1,`h2`),Y0(2,`Publicar con un clic`),pi$1(),Qr(3,`ol`)(4,`li`),Y0(5,`En GitHub abre `),Qr(6,`strong`),Y0(7,`Settings → Developer settings → Fine-grained tokens`),pi$1(),Y0(8,` y crea un token.`),pi$1(),Qr(9,`li`),Y0(10,`Elige solo el repositorio `),Qr(11,`code`),Y0(12,`universo-coleccionista`),pi$1(),Y0(13,` y el permiso `),Qr(14,`strong`),Y0(15,`Contents: Read and write`),pi$1(),Y0(16,`.`),pi$1(),Qr(17,`li`),Y0(18,`Pégalo aquí. Se guarda solo en este navegador.`),pi$1()(),Qr(19,`div`,52)(20,`mat-form-field`,53)(21,`mat-label`),Y0(22,`Token de GitHub`),pi$1(),no$1(23,`input`,54,4),pi$1(),Qr(25,`button`,25),ro$1(`click`,function(){Ur(t);let i=M0(24),l=oo$1(2);return Hr(l.saveToken(i.value))}),Y0(26,`Guardar`),pi$1(),ir(27,Oi,2,0,`button`,55),Qr(28,`button`,16),ro$1(`click`,function(){Ur(t);let i=oo$1(2);return Hr(i.showToken.set(!1))}),Y0(29,`Cerrar`),pi$1()()()}if(n&2){let t=oo$1(2);on(23),Pl(`placeholder`,t.token()?`Ya hay uno guardado`:`github_pat_…`),on(4),sr$1(t.token()?27:-1)}}function Fi(n,a){if(n&1){let t=ch();Qr(0,`button`,56),ro$1(`click`,function(){let i=Ur(t).$implicit,l=oo$1(2);return l.filter.set(i[0]),Hr(l.limit.set(30))}),Y0(1),Qr(2,`span`),Y0(3),pi$1()()}if(n&2){let t=a.$implicit,e=oo$1(2);qe$1(`on`,e.filter()===t[0]),rt$1(`aria-pressed`,e.filter()===t[0]),on(),uh(` `,t[1],` `),on(2),J_(t[2])}}function Vi(n,a){if(n&1&&(Qr(0,`s`),Y0(1),lN(2,`currency`),pi$1()),n&2){let t=oo$1().$implicit;on(),J_(dN(2,1,t.price,`COP`,`symbol-narrow`,`1.0-0`))}}function zi(n,a){n&1&&(Qr(0,`span`,66),Y0(1,`Vendido`),pi$1())}function Gi(n,a){n&1&&(Qr(0,`span`,67)(1,`mat-icon`),Y0(2,`star`),pi$1(),Y0(3,` Destacado`),pi$1())}function Hi(n,a){n&1&&(Qr(0,`span`,68),Y0(1,`Nuevo`),pi$1())}function ji(n,a){if(n&1&&(Qr(0,`span`,69),Y0(1),pi$1()),n&2){let t=oo$1(2).$implicit;on(),uh(`-`,t.sale??t.discount,`%`)}}function $i(n,a){if(n&1&&(Qr(0,`div`,62),ir(1,zi,2,0,`span`,66),ir(2,Gi,4,0,`span`,67),ir(3,Hi,2,0,`span`,68),ir(4,ji,2,1,`span`,69),pi$1()),n&2){let t=oo$1().$implicit;on(),sr$1(t.sold?1:-1),on(),sr$1(t.featured?2:-1),on(),sr$1(t.new?3:-1),on(),sr$1(t.sale??t.discount?4:-1)}}function Wi(n,a){if(n&1){let t=ch();Qr(0,`li`),no$1(1,`img`,57),Qr(2,`div`,58)(3,`strong`),Y0(4),pi$1(),Qr(5,`div`,59)(6,`span`,60),Y0(7),lN(8,`currency`),pi$1(),ir(9,Vi,3,6,`s`),Qr(10,`span`),Y0(11),pi$1(),Qr(12,`span`,61),Y0(13),pi$1()(),ir(14,$i,5,4,`div`,62),pi$1(),Qr(15,`div`,63)(16,`button`,38),ro$1(`click`,function(){let i=Ur(t).$implicit,l=oo$1(2);return Hr(l.toggleSold(i))}),Y0(17),pi$1(),Qr(18,`button`,64),ro$1(`click`,function(){let i=Ur(t).$implicit,l=oo$1(2);return Hr(l.edit(i))}),Qr(19,`mat-icon`),Y0(20,`edit`),pi$1()(),Qr(21,`button`,65)(22,`mat-icon`),Y0(23,`more_vert`),pi$1()()()()}if(n&2){let t=a.$implicit;oo$1();let e=M0(54),i=oo$1();qe$1(`sold`,t.sold),on(),Pl(`src`,i.photo(t)),on(3),J_(t.name),on(3),J_(dN(8,14,i.price(t),`COP`,`symbol-narrow`,`1.0-0`)),on(2),sr$1(i.price(t)!==t.price?9:-1),on(2),J_(t.category),on(2),J_(t.id),on(),sr$1(t.sold||t.featured||t.new||(t.sale??t.discount)?14:-1),on(3),J_(t.sold?`Volver a vender`:`Marcar vendido`),on(),rt$1(`aria-label`,`Editar `+t.name),on(3),Pl(`matMenuTriggerFor`,e)(`matMenuTriggerData`,oN(19,yi,t)),rt$1(`aria-label`,`Más acciones de `+t.name)}}function qi(n,a){n&1&&(Qr(0,`li`,32)(1,`mat-icon`),Y0(2,`search_off`),pi$1(),Y0(3,` No hay productos con ese filtro.`),pi$1())}function Qi(n,a){if(n&1){let t=ch();Qr(0,`button`,27),ro$1(`click`,function(){let i=Ur(t).row,l=oo$1(2);return Hr(l.toggleFeatured(i))}),Qr(1,`mat-icon`),Y0(2),pi$1(),Y0(3),pi$1(),Qr(4,`button`,27),ro$1(`click`,function(){let i=Ur(t).row,l=oo$1(2);return Hr(l.toggleNew(i))}),Qr(5,`mat-icon`),Y0(6,`fiber_new`),pi$1(),Y0(7),pi$1(),Qr(8,`button`,70),ro$1(`click`,function(){let i=Ur(t).row,l=oo$1(2);return Hr(l.remove(i))}),Qr(9,`mat-icon`),Y0(10,`delete`),pi$1(),Y0(11,` Eliminar`),pi$1()}if(n&2){let t=a.row;on(2),J_(t.featured?`star`:`star_outline`),on(),uh(` `,t.featured?`Quitar destacado`:`Destacar`),on(4),uh(` `,t.new?`Quitar "Nuevo"`:`Marcar como nuevo`)}}function Ui(n,a){if(n&1){let t=ch();Qr(0,`div`,34)(1,`p`),Y0(2),pi$1(),Qr(3,`button`,38),ro$1(`click`,function(){Ur(t);let i=oo$1(2);return Hr(i.limit.set(i.limit()+30))}),Y0(4,`Ver 30 más`),pi$1()()}if(n&2){let t=oo$1(2);on(2),ew(`Mostrando `,t.limit(),` de `,t.filtered().length)}}function Zi(n,a){n&1&&(Y0(0,` Este navegador `),Qr(1,`strong`),Y0(2,`no cuenta`),pi$1(),Y0(3,` visitas. `))}function Xi(n,a){n&1&&(Y0(0,` Este navegador `),Qr(1,`strong`),Y0(2,`cuenta`),pi$1(),Y0(3,` visitas. `))}function Ki(n,a){if(n&1&&(Y0(0,` Las visitas se cuentan `),Qr(1,`strong`),Y0(2),pi$1(),Y0(3,`. `)),n&2){let t=oo$1(3);on(2),uh(`desde el `,t.longDate(t.since()))}}function Yi(n,a){n&1&&(Y0(0,` Se muestran `),Qr(1,`strong`),Y0(2,`todas`),pi$1(),Y0(3,` las visitas desde que empezó el contador. `))}function Ji(n,a){if(n&1){let t=ch();Qr(0,`button`,16),ro$1(`click`,function(){Ur(t);let i=oo$1(3);return Hr(i.resetVisits(!1))}),Y0(1,`Ver todas`),pi$1()}}function to(n,a){if(n&1){let t=ch();Qr(0,`p`,37)(1,`mat-icon`),Y0(2,`restart_alt`),pi$1(),Qr(3,`span`),ir(4,Ki,4,1)(5,Yi,4,0),pi$1(),Qr(6,`button`,38),ro$1(`click`,function(){Ur(t);let i=oo$1(2);return Hr(i.resetVisits(!0))}),Y0(7,`Poner en 0 desde hoy`),pi$1(),ir(8,Ji,2,0,`button`,55),pi$1()}if(n&2){let t=oo$1(2);on(4),sr$1(t.since()?4:5),on(4),sr$1(t.since()?8:-1)}}function eo(n,a){n&1&&Y0(0,` No se pudo leer el contador. Activa en GoatCounter la opción “Allow adding visitor counts on your website”. `)}function no(n,a){if(n&1&&(Qr(0,`p`),ir(1,eo,1,0),Qr(2,`a`,71),Y0(3,` Ver visitas por día y por producto `),pi$1()()),n&2){let t=oo$1(2);on(),sr$1(t.visitsError()?1:-1),on(),Pl(`href`,`https://`+t.analytics.code()+`.goatcounter.com`,gy)}}function ao(n,a){n&1&&(Qr(0,`p`),Y0(1,`Para contar visitas, crea una cuenta en goatcounter.com y escribe tu código en public/data/estadisticas.json.`),pi$1())}function io(n,a){if(n&1&&(Qr(0,`p`,41),Y0(1),Qr(2,`code`),Y0(3,`"soldAt": "2026-12-17"`),pi$1(),Y0(4,` en el db.json.`),pi$1()),n&2){let t=oo$1(3);on(),ew(``,t.sales().withoutDate,` `,t.sales().withoutDate===1?`vendido no tiene`:`vendidos no tienen`,` fecha de venta (se marcaron directo en db.json), por eso no salen aquí. Edita el producto y se le pone la de hoy, o agrega `)}}function oo(n,a){if(n&1){let t=ch();Qr(0,`div`,72)(1,`dl`,73)(2,`div`)(3,`dt`),Y0(4,`Día que más se vendió`),pi$1(),Qr(5,`dd`),Y0(6),pi$1(),Qr(7,`span`),Y0(8),pi$1()(),Qr(9,`div`)(10,`dt`),Y0(11,`Mejor día de la semana`),pi$1(),Qr(12,`dd`),Y0(13),pi$1(),Qr(14,`span`),Y0(15),pi$1()()(),Qr(16,`mat-button-toggle-group`,74),ro$1(`change`,function(i){Ur(t);let l=oo$1(2);return Hr(l.metric.set(i.value))}),Qr(17,`mat-button-toggle`,75),Y0(18,`Unidades`),pi$1(),Qr(19,`mat-button-toggle`,76),Y0(20,`Dinero`),pi$1()(),Qr(21,`mat-button-toggle-group`,77),ro$1(`change`,function(i){Ur(t);let l=oo$1(2);return Hr(l.range.set(i.value))}),Qr(22,`mat-button-toggle`,78),Y0(23,`Últimos 30 días`),pi$1(),Qr(24,`mat-button-toggle`,79),Y0(25,`Todo`),pi$1()()(),Qr(26,`div`,43)(27,`h3`),Y0(28),pi$1(),no$1(29,`app-bars`,80),pi$1(),Qr(30,`div`,43)(31,`h3`),Y0(32),pi$1(),no$1(33,`app-bars`,81),pi$1(),ir(34,io,5,2,`p`,41)}if(n&2){let t=oo$1(2);on(6),ew(``,t.sales().best.count,` `,t.sales().best.count===1?`vendido`:`vendidos`),on(2),J_(t.longDate(t.sales().best.date)),on(5),J_(t.weekBars()[t.bestWeekday()].long),on(2),uh(``,t.weekBars()[t.bestWeekday()].text,` en total`),on(),Pl(`value`,t.metric()),on(5),Pl(`value`,t.range()),on(7),J_(t.metric()===`dinero`?`Dinero vendido por día`:`Vendidos por día`),on(),Pl(`bars`,t.dayBars())(`best`,t.bestIndex())(`format`,t.axis),on(3),J_(t.metric()===`dinero`?`Dinero vendido por día de la semana`:`Vendidos por día de la semana`),on(),Pl(`bars`,t.weekBars())(`best`,t.bestWeekday())(`format`,t.axis),on(),sr$1(t.sales().withoutDate?34:-1)}}function ro(n,a){if(n&1&&(Y0(0),Qr(1,`code`),Y0(2,`"soldAt": "2026-12-17"`),pi$1(),Y0(3,` en el db.json. `)),n&2){let t=oo$1(3);uh(` Los `,t.sales().withoutDate,` vendidos que hay se marcaron sin fecha: agrega `)}}function co(n,a){n&1&&Y0(0,` Cuando marques un producto como vendido en este panel, aquí verás las gráficas. `)}function lo(n,a){if(n&1&&(Qr(0,`p`,41),Y0(1,` Todavía no hay ventas con fecha. `),ir(2,ro,4,1)(3,co,1,0),pi$1()),n&2){let t=oo$1(2);on(2),sr$1(t.sales().withoutDate?2:3)}}function so(n,a){if(n&1&&(Qr(0,`tr`)(1,`th`,83),Y0(2),pi$1(),Qr(3,`td`),Y0(4),pi$1(),Qr(5,`td`),Y0(6),pi$1()()),n&2){let t=a.$implicit;on(2),J_(t.name),on(2),J_(t.available),on(2),J_(t.sold)}}function mo(n,a){if(n&1&&(Qr(0,`table`)(1,`caption`),Y0(2),pi$1(),Qr(3,`thead`)(4,`tr`)(5,`th`,82),Y0(6,`Nombre`),pi$1(),Qr(7,`th`,82),Y0(8,`Disponibles`),pi$1(),Qr(9,`th`,82),Y0(10,`Vendidos`),pi$1()()(),Qr(11,`tbody`),b0(12,so,7,3,`tr`,null,Si),pi$1()()),n&2){let t=a.$implicit;on(2),J_(t.title),on(10),y0(t.list)}}function bo(n,a){if(n&1){let t=ch();Qr(0,`header`,12)(1,`div`)(2,`h1`),Y0(3,`Panel de la tienda`),pi$1(),Qr(4,`p`,13),Y0(5,`Marca ventas, edita productos y publica los cambios.`),pi$1()(),Qr(6,`div`,14)(7,`a`,15)(8,`mat-icon`),Y0(9,`storefront`),pi$1(),Y0(10,` Ver tienda`),pi$1(),Qr(11,`button`,16),ro$1(`click`,function(){Ur(t);let i=oo$1();return Hr(i.logout())}),Qr(12,`mat-icon`),Y0(13,`logout`),pi$1(),Y0(14,` Salir`),pi$1()()(),Qr(15,`div`,17),ir(16,Pi,17,4)(17,Bi,13,2),pi$1(),ir(18,Li,30,2,`section`,18),Qr(19,`mat-tab-group`,19)(20,`mat-tab`,20)(21,`div`,21)(22,`mat-form-field`,22)(23,`mat-icon`,23),Y0(24,`search`),pi$1(),Qr(25,`mat-label`),Y0(26,`Buscar por nombre, colección o id`),pi$1(),Qr(27,`input`,24,1),ro$1(`input`,function(){Ur(t);let i=M0(28),l=oo$1();return l.query.set(i.value),Hr(l.limit.set(30))}),pi$1()(),Qr(29,`button`,25),ro$1(`click`,function(){Ur(t);let i=oo$1();return Hr(i.edit())}),Qr(30,`mat-icon`),Y0(31,`add`),pi$1(),Y0(32,` Nuevo producto`),pi$1(),Qr(33,`button`,26)(34,`mat-icon`),Y0(35,`more_vert`),pi$1()(),Qr(36,`mat-menu`,null,2)(38,`button`,27),ro$1(`click`,function(){Ur(t);let i=oo$1();return Hr(i.roundPrices())}),Qr(39,`mat-icon`),Y0(40,`sell`),pi$1(),Y0(41,` Terminar precios en 900`),pi$1(),Qr(42,`button`,27),ro$1(`click`,function(){Ur(t);let i=oo$1();return Hr(i.download())}),Qr(43,`mat-icon`),Y0(44,`download`),pi$1(),Y0(45,` Descargar db.json`),pi$1()()(),Qr(46,`div`,28),b0(47,Fi,4,5,`button`,29,Ci),pi$1(),Qr(49,`ul`,30),b0(50,Wi,24,21,`li`,31,g0,!1,qi,4,0,`li`,32),pi$1(),Qr(53,`mat-menu`,null,3),B_(55,Qi,12,3,`ng-template`,33),pi$1(),ir(56,Ui,5,2,`div`,34),pi$1(),Qr(57,`mat-tab`,35)(58,`dl`,36)(59,`div`)(60,`dt`),Y0(61,`Productos`),pi$1(),Qr(62,`dd`),Y0(63),pi$1()(),Qr(64,`div`)(65,`dt`),Y0(66,`Disponibles`),pi$1(),Qr(67,`dd`),Y0(68),pi$1()(),Qr(69,`div`)(70,`dt`),Y0(71,`Vendidos`),pi$1(),Qr(72,`dd`),Y0(73),pi$1()(),Qr(74,`div`)(75,`dt`),Y0(76,`Vendidos este mes`),pi$1(),Qr(77,`dd`),Y0(78),pi$1()(),Qr(79,`div`)(80,`dt`),Y0(81,`Valor disponible`),pi$1(),Qr(82,`dd`),Y0(83),lN(84,`currency`),pi$1()(),Qr(85,`div`)(86,`dt`),Y0(87,`Total vendido`),pi$1(),Qr(88,`dd`),Y0(89),lN(90,`currency`),pi$1()(),Qr(91,`div`)(92,`dt`),Y0(93,`Sin foto`),pi$1(),Qr(94,`dd`),Y0(95),pi$1()(),Qr(96,`div`)(97,`dt`),Y0(98),pi$1(),Qr(99,`dd`),Y0(100),pi$1()()(),Qr(101,`p`,37)(102,`mat-icon`),Y0(103),pi$1(),Qr(104,`span`),ir(105,Zi,4,0)(106,Xi,4,0),pi$1(),Qr(107,`button`,38),ro$1(`click`,function(){Ur(t);let i=oo$1();return Hr(i.analytics.setIgnored(!i.analytics.ignored()))}),Y0(108),pi$1()(),ir(109,to,9,2,`p`,37),Qr(110,`p`,39),Y0(111,` Para el celular de otra persona, ábrela una vez con `),Qr(112,`code`),Y0(113,`?contar=no`),pi$1(),Y0(114,` al final del enlace de la tienda, por ejemplo `),Qr(115,`code`),Y0(116,`https://alobuuls.github.io/universo-coleccionista/?contar=no`),pi$1(),Y0(117,`. `),pi$1(),ir(118,no,4,2,`p`)(119,ao,2,0,`p`),Qr(120,`h2`,40),Y0(121,`Ventas por día`),pi$1(),ir(122,oo,35,16)(123,lo,4,1,`p`,41),Qr(124,`h2`,40),Y0(125,`Qué se vende más`),pi$1(),Qr(126,`div`,42)(127,`div`,43)(128,`h3`),Y0(129,`Vendidos por categoría`),pi$1(),no$1(130,`app-ranking`,44),pi$1(),Qr(131,`div`,43)(132,`h3`),Y0(133,`Vendidos por colección`),pi$1(),no$1(134,`app-ranking`,44),pi$1()(),Qr(135,`h2`,40),Y0(136,`Detalle en tablas`),pi$1(),Qr(137,`div`,45),b0(138,mo,14,1,`table`,null,wi),pi$1()()()}if(n&2){let t=M0(37),e=oo$1();on(15),qe$1(`pending`,e.pending()),on(),sr$1(e.pending()?16:17),on(2),sr$1(e.showToken()?18:-1);let i=e.counts();on(9),Pl(`value`,e.query()),on(6),Pl(`matMenuTriggerFor`,t),on(14),y0(sN(43,fi,oN(35,ui,i.todos),oN(37,gi,i.disponibles),oN(39,hi,i.vendidos),oN(41,_i,i.sinfoto))),on(3),y0(e.filtered().slice(0,e.limit())),on(6),sr$1(e.filtered().length>e.limit()?56:-1);let l=e.stats();on(7),J_(l.total),on(5),J_(l.available),on(5),J_(l.sold),on(5),J_(l.soldThisMonth),on(5),J_(dN(84,25,l.availableValue,`COP`,`symbol-narrow`,`1.0-0`)),on(6),J_(dN(90,30,l.soldValue,`COP`,`symbol-narrow`,`1.0-0`)),on(6),J_(l.withoutPhoto),on(3),uh(`Visitas a la tienda`,e.since()?` desde `+e.longDate(e.since()).split(`,`)[1].trim():``),on(2),J_(e.visits()??`—`),on(3),J_(e.analytics.ignored()?`visibility_off`:`visibility`),on(2),sr$1(e.analytics.ignored()?105:106),on(3),uh(` `,e.analytics.ignored()?`Volver a contar`:`No contar este navegador`,` `),on(),sr$1(e.analytics.code()?109:-1),on(9),sr$1(e.analytics.code()?118:119),on(4),sr$1(e.sales().days.length?122:123),on(8),Pl(`items`,l.categories),on(4),Pl(`items`,l.collections),on(4),y0(iN(52,ki,oN(48,xi,l.categories),oN(50,vi,l.collections)))}}var Ft=`admin-borrador`;var Ye=`admin-sesion`;var Je=`admin-github`;var Ta=`admin-publicado`;var Ma=`admin-visitas-desde`;var q={get(n,a){try{return window[n].getItem(a)}catch{return null}},set(n,a,t){try{return t===null?window[n].removeItem(a):window[n].setItem(a,t),!0}catch{return!1}}};var tn=class n{http=f(uo);dialog=f(tt);snack=f(Vt);analytics=f(cC);logged=H(q.get(`sessionStorage`,Ye)===`si`);wrong=H(!1);rows=H([]);ready=H(!1);failed=H(!1);stale=H(!1);published=H(``);pending=gt(()=>this.ready()&&ft(this.rows())!==this.published());query=H(``);filter=H(`todos`);limit=H(30);filtered=gt(()=>{let a=Co(this.query()),t=this.filter();return this.rows().filter(e=>(t===`todos`||(t===`vendidos`?e.sold:t===`disponibles`?!e.sold:!Ce(e).length))&&Co(`${e.id} ${e.name} ${e.collection??``} ${e.category}`).includes(a))});counts=gt(()=>{let a=this.rows();return{todos:a.length,disponibles:a.filter(t=>!t.sold).length,vendidos:a.filter(t=>t.sold).length,sinfoto:a.filter(t=>!Ce(t).length).length}});stats=gt(()=>fa(this.rows()));sales=gt(()=>_a(this.rows()));range=H(`30`);metric=H(`unidades`);cop=new Intl.NumberFormat(`es-CO`,{style:`currency`,currency:`COP`,maximumFractionDigits:0});compact=new Intl.NumberFormat(`es-CO`,{notation:`compact`,maximumFractionDigits:1});short=new Intl.DateTimeFormat(`es-CO`,{day:`numeric`,month:`short`,timeZone:`UTC`});long=new Intl.DateTimeFormat(`es-CO`,{weekday:`long`,day:`numeric`,month:`long`,year:`numeric`,timeZone:`UTC`});axis=a=>this.metric()===`dinero`?a?`$${this.compact.format(a)}`:`0`:String(a);money=a=>this.cop.format(a);longDate=a=>this.long.format(/* @__PURE__ */ new Date(`${a}T00:00:00Z`));text=(a,t)=>this.metric()===`dinero`?this.cop.format(t):`${a} ${a===1?`vendido`:`vendidos`}`;dayBars=gt(()=>{let a=this.range()===`30`?this.sales().days.slice(-30):this.sales().days,t=this.metric()===`dinero`;return a.map(e=>({label:this.short.format(/* @__PURE__ */ new Date(`${e.date}T00:00:00Z`)),long:this.longDate(e.date),value:t?e.value:e.count,text:this.text(e.count,e.value)}))});bestIndex=gt(()=>{let a=this.dayBars(),t=Math.max(0,...a.map(e=>e.value));return t?a.findIndex(e=>e.value===t):-1});weekBars=gt(()=>{let a=[`Lunes`,`Martes`,`Miércoles`,`Jueves`,`Viernes`,`Sábado`,`Domingo`],t=this.metric()===`dinero`;return this.sales().weekdays.map((i,l)=>({label:a[l].slice(0,3),long:a[l],value:t?i.value:i.count,text:this.text(i.count,i.value)}))});bestWeekday=gt(()=>{let a=this.weekBars(),t=Math.max(0,...a.map(e=>e.value));return t?a.findIndex(e=>e.value===t):-1});visits=H(null);since=H(q.get(`localStorage`,Ma));resetVisits(a){let t=a?xt():null;q.set(`localStorage`,Ma,t),this.since.set(t),this.visits.set(null),this.loadVisits()}visitsError=H(!1);token=H(q.get(`localStorage`,Je)??``);showToken=H(!1);publishing=H(!1);saveToken(a){let t=a.trim();t&&(q.set(`localStorage`,Je,t),this.token.set(t),this.showToken.set(!1),this.snack.open(`GitHub conectado en este navegador`,void 0,{duration:3e3}))}forgetToken(){q.set(`localStorage`,Je,null),this.token.set(``)}async publish(){if(this.publishing())return;this.publishing.set(!0);let a=ft(this.rows());try{let{sourceError:t}=await wa(this.token(),a);q.set(`localStorage`,Ta,JSON.stringify({at:Date.now(),file:a})),q.set(`localStorage`,Ft,null),this.published.set(a),this.stale.set(!1),this.snack.open(t?`Publicado en la tienda. No se guard\xF3 en el c\xF3digo fuente: ${t}`:`Publicado. En 1 o 2 minutos todos verán los cambios.`,`Entendido`)}catch(t){this.snack.open(t instanceof Error?t.message:`No se pudo publicar. Revisa tu conexión.`,`Entendido`)}finally{this.publishing.set(!1)}}price=Zt;photo=a=>a.images?.[0]||`img/sin-foto.svg`;constructor(){this.logged()&&this.load()}login(a,t){if(a.preventDefault(),t!==Sa)return this.wrong.set(!0);q.set(`sessionStorage`,Ye,`si`),this.analytics.setIgnored(!0),this.logged.set(!0),this.load()}logout(){q.set(`sessionStorage`,Ye,null),this.logged.set(!1)}load(){this.failed.set(!1),this.http.get(`data/db.json`,{headers:{"Cache-Control":`no-cache`}}).subscribe({next:a=>{let t=a;try{let l=JSON.parse(q.get(`localStorage`,Ta)??`null`);l&&Date.now()-l.at<9e5&&l.file!==ft(a)&&(t=JSON.parse(l.file))}catch{}let e=ft(t);this.published.set(e);let i=t;try{let l=JSON.parse(q.get(`localStorage`,Ft)??`null`);l&&ft(l.rows)!==e?(i=l.rows,this.stale.set(l.base!==e)):q.set(`localStorage`,Ft,null)}catch{q.set(`localStorage`,Ft,null)}this.rows.set(i),this.ready.set(!0)},error:()=>this.failed.set(!0)}),this.loadVisits()}loadVisits(){this.http.get(`data/estadisticas.json`).subscribe({next:({goatcounter:a})=>{if(!a)return;let t=this.since(),e=t?`?start=${t}`:``;this.http.get(`https://${a}.goatcounter.com/counter/TOTAL.json${e}`).subscribe({next:i=>this.visits.set(i.count),error:()=>this.visitsError.set(!0)})},error:()=>{}})}commit(a){this.rows.set(a);let t=this.published(),e=ft(a)===t?null:JSON.stringify({base:t,rows:a});q.set(`localStorage`,Ft,e)||this.snack.open(`No se pudo guardar el borrador: descarga el db.json antes de cerrar.`,`Entendido`)}undoable(a,t){let e=this.rows();this.commit(t),this.snack.open(a,`Deshacer`,{duration:5e3}).onAction().subscribe(()=>this.commit(e))}toggleSold(a){let t=!a.sold,e=F(g({},a),{sold:t||void 0,soldAt:t?xt():void 0});this.undoable(t?`Marcado como vendido`:`Disponible de nuevo`,this.rows().map(i=>i===a?e:i))}toggleFeatured(a){let t=F(g({},a),{featured:a.featured?void 0:!0});this.undoable(t.featured?`Marcado como destacado`:`Ya no es destacado`,this.rows().map(e=>e===a?t:e))}toggleNew(a){let t=F(g({},a),{new:a.new?void 0:!0});this.undoable(t.new?`Marcado como nuevo`:`Ya no es nuevo`,this.rows().map(e=>e===a?t:e))}roundPrices(){let a=ha(this.rows());if(!a.length){this.snack.open(`Todos los precios ya terminan en 900.`,void 0,{duration:3e3});return}this.dialog.open(Ie,{data:a,width:`560px`,maxWidth:`95vw`}).afterClosed().subscribe(t=>{if(!t)return;let e=new Map(a.map(i=>[i.row,i.to]));this.undoable(`${a.length} precios ahora terminan en 900`,this.rows().map(i=>e.has(i)?F(g({},i),{price:e.get(i)}):i))})}remove(a){this.undoable(`Producto eliminado`,this.rows().filter(t=>t!==a))}edit(a){let t=this.rows(),e=l=>[...new Set(l.filter(Boolean))].sort(),i={isNew:!a,row:a??{id:ga(t),name:``,price:0,category:``,collection:null,store:``,weight:null,images:[],date:xt(),person:`Admin`},categories:e(t.map(l=>l.category)),collections:e(t.map(l=>l.collection))};this.dialog.open(Te,{data:i,width:`640px`,maxWidth:`95vw`}).afterClosed().subscribe(l=>{l&&this.commit(a?this.rows().map(d=>d===a?l:d):[l,...this.rows()])})}download(){let a=URL.createObjectURL(new Blob([ft(this.rows())],{type:`application/json`})),t=document.createElement(`a`);t.href=a,t.download=`db.json`,t.click(),setTimeout(()=>URL.revokeObjectURL(a),1e3)}discard(){confirm(`¿Descartar todos los cambios que no has publicado?`)&&(q.set(`localStorage`,Ft,null),this.stale.set(!1),this.ready.set(!1),this.load())}static ɵfac=function(t){return new(t||n)};static ɵcmp=ge({type:n,selectors:[[`app-admin`]],decls:4,vars:1,consts:[[`pass`,``],[`q`,``],[`more`,``],[`rowMenu`,``],[`tk`,``],[1,`page`],[1,`login`],[`role`,`alert`],[1,`login`,3,`submit`],[`matInput`,``,`type`,`password`,`autocomplete`,`current-password`,`autofocus`,``],[`role`,`alert`,1,`error`],[`mat-flat-button`,``,`type`,`submit`],[1,`top`],[1,`sub`],[1,`top-actions`],[`mat-stroked-button`,``,`href`,`./`,`target`,`_blank`,`rel`,`noopener`],[`mat-button`,``,`type`,`button`,3,`click`],[`role`,`status`,1,`status`],[1,`github`],[`animationDuration`,`0ms`],[`label`,`Productos`],[1,`tools`],[`subscriptSizing`,`dynamic`,1,`search`],[`matPrefix`,``],[`matInput`,``,`type`,`search`,3,`input`,`value`],[`mat-flat-button`,``,`type`,`button`,3,`click`],[`mat-icon-button`,``,`type`,`button`,`aria-label`,`Más acciones`,3,`matMenuTriggerFor`],[`mat-menu-item`,``,`type`,`button`,3,`click`],[`role`,`group`,`aria-label`,`Filtrar productos`,1,`filters`],[`type`,`button`,1,`pill`,3,`on`],[1,`rows`],[3,`sold`],[1,`empty`],[`matMenuContent`,``],[1,`more`],[`label`,`Estadísticas`],[1,`cards`],[1,`mine`],[`mat-stroked-button`,``,`type`,`button`,3,`click`],[1,`hint`],[1,`sales-title`],[1,`count`],[1,`groups`,`charts`],[1,`panel`],[3,`items`],[1,`groups`],[1,`status-actions`],[`mat-flat-button`,``,`type`,`button`,3,`disabled`],[`mat-flat-button`,``,`type`,`button`],[`mat-button`,``,`type`,`button`,3,`click`,`disabled`],[`mat-flat-button`,``,`type`,`button`,3,`click`,`disabled`],[1,`ok`],[1,`github-row`],[`subscriptSizing`,`dynamic`],[`matInput`,``,`type`,`password`,`autocomplete`,`off`,3,`placeholder`],[`mat-button`,``,`type`,`button`],[`type`,`button`,1,`pill`,3,`click`],[`alt`,``,`loading`,`lazy`,`referrerpolicy`,`no-referrer`,3,`src`],[1,`data`],[1,`meta`],[1,`price`],[1,`id`],[1,`chips`],[1,`actions`],[`mat-icon-button`,``,`type`,`button`,3,`click`],[`mat-icon-button`,``,`type`,`button`,3,`matMenuTriggerFor`,`matMenuTriggerData`],[1,`chip`,`gone`],[1,`chip`,`star`],[1,`chip`,`fresh`],[1,`chip`,`deal`],[`mat-menu-item`,``,`type`,`button`,1,`danger`,3,`click`],[`mat-stroked-button`,``,`target`,`_blank`,`rel`,`noopener`,3,`href`],[1,`sales-head`],[1,`cards`,`best`],[`aria-label`,`Medir en`,3,`change`,`value`],[`value`,`unidades`],[`value`,`dinero`],[`aria-label`,`Periodo`,3,`change`,`value`],[`value`,`30`],[`value`,`todo`],[`alt`,`Barras con lo vendido en cada día`,3,`bars`,`best`,`format`],[`alt`,`Barras con lo vendido cada día de la semana`,3,`bars`,`best`,`format`],[`scope`,`col`],[`scope`,`row`]],template:function(t,e){t&1&&(Qr(0,`div`,5),ir(1,Mi,11,1,`form`,6)(2,Ii,2,0,`p`,7)(3,bo,140,55),pi$1()),t&2&&(on(),sr$1(e.logged()?e.failed()?2:e.ready()?3:-1:1))},dependencies:[YY,MO,TO,ra,Fe,ye,Dt,Xn,Mt,sr,g7,BO,qa$1,Ua$1,IK,od,Km,CK,SK,ua,$e,pa,we,Me,cR],styles:[`@charset "UTF-8";.login[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:8px;width:min(340px,100%);margin:48px auto;padding:28px;background:var(--%NS%surface);border-radius:var(--%NS%radius)}.login[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%]{font-size:1.5rem;margin-bottom:8px}.error[_ngcontent-%COMP%]{margin:0;color:var(--%NS%danger)}.top[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;margin-bottom:16px}.top[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%]{margin:0;font-size:1.8rem}.sub[_ngcontent-%COMP%]{margin:2px 0 0;color:var(--%NS%muted)}.top-actions[_ngcontent-%COMP%]{display:flex;align-items:center;gap:8px}.status[_ngcontent-%COMP%]{position:sticky;top:0;z-index:5;display:flex;flex-wrap:wrap;align-items:center;gap:12px;margin-bottom:16px;padding:12px 16px;border-radius:16px;background:var(--%NS%surface);border:1px solid var(--%NS%line)}.status.pending[_ngcontent-%COMP%]{background:var(--%NS%warning);border-color:transparent;box-shadow:0 6px 20px #0000001f}.status[_ngcontent-%COMP%] > mat-icon[_ngcontent-%COMP%]{flex:none}.status[_ngcontent-%COMP%]   .ok[_ngcontent-%COMP%]{color:#1a7f4b}.status[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{flex:1;min-width:200px;margin:0;display:grid;gap:2px}.status[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{color:var(--%NS%muted);font-size:.9rem}.status.pending[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{color:inherit;opacity:.8}.status-actions[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:4px}.github[_ngcontent-%COMP%]{display:grid;gap:10px;margin-bottom:16px;padding:18px;border-radius:16px;background:var(--%NS%surface)}.github[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]{margin:0;font-size:1.1rem}.github[_ngcontent-%COMP%]   ol[_ngcontent-%COMP%]{margin:0;padding-left:20px;color:var(--%NS%muted);display:grid;gap:4px;max-width:64ch}.github-row[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;align-items:center;gap:8px}.github[_ngcontent-%COMP%]   mat-form-field[_ngcontent-%COMP%]{flex:1;min-width:240px;max-width:420px}.tools[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding-top:16px}.search[_ngcontent-%COMP%]{flex:1;min-width:220px}.filters[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0 16px}.pill[_ngcontent-%COMP%]{display:inline-flex;align-items:center;gap:8px;padding:6px 14px;border:1px solid var(--%NS%line);border-radius:999px;background:var(--%NS%surface);color:var(--%NS%ink);font:600 .9rem var(--%NS%font-body);cursor:pointer;transition:background .15s,border-color .15s}.pill[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{padding:0 7px;border-radius:999px;background:var(--%NS%brand-soft);font-size:.8rem}.pill[_ngcontent-%COMP%]:hover{border-color:var(--%NS%brand)}.pill.on[_ngcontent-%COMP%]{background:var(--%NS%brand);border-color:var(--%NS%brand);color:var(--%NS%on-brand)}.pill.on[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{background:#ffffff38;color:inherit}.pill[_ngcontent-%COMP%]:focus-visible{outline:2px solid var(--%NS%brand);outline-offset:2px}.rows[_ngcontent-%COMP%]{list-style:none;margin:0;padding:0;display:grid;gap:8px}.rows[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;align-items:center;gap:12px;padding:10px 12px;background:var(--%NS%surface);border-radius:14px;border:1px solid transparent;transition:border-color .15s}.rows[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]:hover{border-color:var(--%NS%line)}.rows[_ngcontent-%COMP%]   img[_ngcontent-%COMP%]{width:64px;height:64px;flex:none;object-fit:contain;border-radius:10px;background:#fff}.data[_ngcontent-%COMP%]{flex:1;min-width:200px;display:grid;gap:4px}.data[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;line-height:1.3}.meta[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 12px;color:var(--%NS%muted);font-size:.85rem}.meta[_ngcontent-%COMP%]   .price[_ngcontent-%COMP%]{color:var(--%NS%ink);font-weight:700;font-size:.95rem}.meta[_ngcontent-%COMP%]   s[_ngcontent-%COMP%]{opacity:.7}.meta[_ngcontent-%COMP%]   .id[_ngcontent-%COMP%]{font-variant-numeric:tabular-nums;opacity:.7}.chips[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:6px}.chip[_ngcontent-%COMP%]{display:inline-flex;align-items:center;gap:4px;padding:2px 10px;border-radius:999px;font:700 .75rem var(--%NS%font-body);background:var(--%NS%brand-soft);color:var(--%NS%ink)}.chip[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%]{width:14px;height:14px;font-size:14px}.chip.gone[_ngcontent-%COMP%]{background:var(--%NS%ink);color:var(--%NS%bg)}.chip.star[_ngcontent-%COMP%]{background:#fde4f3;color:#9b0a63}.chip.fresh[_ngcontent-%COMP%]{background:#d9f5e6;color:#11663b}.chip.deal[_ngcontent-%COMP%]{background:#fde2e4;color:#9d1330}.sold[_ngcontent-%COMP%]   img[_ngcontent-%COMP%], .sold[_ngcontent-%COMP%]   .data[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], .sold[_ngcontent-%COMP%]   .meta[_ngcontent-%COMP%]{opacity:.55}.actions[_ngcontent-%COMP%]{display:flex;align-items:center;gap:4px;margin-left:auto}.empty[_ngcontent-%COMP%]{justify-content:center;color:var(--%NS%muted);padding:32px 12px!important}.more[_ngcontent-%COMP%]{display:flex;align-items:center;justify-content:center;gap:16px;margin:16px 0;color:var(--%NS%muted)}.more[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{margin:0}  .mat-mdc-menu-item.danger{color:var(--%NS%danger)}@media(max-width:640px){.actions[_ngcontent-%COMP%]{width:100%;justify-content:flex-end;border-top:1px solid var(--%NS%line);padding-top:8px}}.count[_ngcontent-%COMP%]{color:var(--%NS%muted)}.mine[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin:16px 0 4px}.mine[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{flex:1;min-width:200px}.hint[_ngcontent-%COMP%]{margin:0 0 12px;color:var(--%NS%muted);font-size:.9rem}.hint[_ngcontent-%COMP%]   code[_ngcontent-%COMP%]{word-break:break-all}.cards[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:12px;padding-top:16px;margin:0}.cards[_ngcontent-%COMP%]   div[_ngcontent-%COMP%]{background:var(--%NS%surface);border-radius:16px;padding:16px}.cards[_ngcontent-%COMP%]   dt[_ngcontent-%COMP%]{color:var(--%NS%muted);font-size:.85rem}.cards[_ngcontent-%COMP%]   dd[_ngcontent-%COMP%]{margin:4px 0 0;font:800 1.5rem var(--%NS%font-display)}.sales-title[_ngcontent-%COMP%]{margin:28px 0 12px;font:700 1.3rem var(--%NS%font-display)}.sales-head[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;align-items:flex-start;gap:12px;margin-bottom:12px}.sales-head[_ngcontent-%COMP%]   .best[_ngcontent-%COMP%]{flex:1 1 100%;margin:0;padding-top:0}.cards.best[_ngcontent-%COMP%]   div[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{display:block;color:var(--%NS%muted);font-size:.9rem}.cards.best[_ngcontent-%COMP%]   div[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]:first-letter{text-transform:uppercase}.groups.charts[_ngcontent-%COMP%]{margin-top:0}.groups.charts[_ngcontent-%COMP%]   .panel[_ngcontent-%COMP%]{margin-bottom:0}.panel[_ngcontent-%COMP%]{margin-bottom:16px;padding:16px;background:var(--%NS%surface);border-radius:16px}.panel[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%]{margin:0 0 8px;font:600 1rem var(--%NS%font-body)}.groups[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(320px,100%),1fr));gap:16px;margin-top:16px}table[_ngcontent-%COMP%]{width:100%;border-collapse:collapse;background:var(--%NS%surface);border-radius:16px;overflow:hidden}caption[_ngcontent-%COMP%]{text-align:left;font:700 1.1rem var(--%NS%font-display);padding:8px 0}th[_ngcontent-%COMP%], td[_ngcontent-%COMP%]{text-align:left;padding:8px 12px;border-bottom:1px solid var(--%NS%line);font-weight:400}thead[_ngcontent-%COMP%]   th[_ngcontent-%COMP%]{color:var(--%NS%muted);font-size:.85rem}td[_ngcontent-%COMP%]{text-align:right}`]})};export{tn as default};