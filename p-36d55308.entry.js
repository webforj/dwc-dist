/*!
 * Built by BASIS
 * Copyright BASIS International Ltd.
 */
import{r as t,h as r,H as s}from"./p-CiUv_2bi.js";import{N as i}from"./p-CT50qSTH.js";import"./p-CkXXbFtM.js";const e=class{constructor(r){new.target===e&&t(this,r),this.value=0,this.mask="",this.groupSeparator=",",this.decimalSeparator=".",this.forceTrailingZeros=!1}format(){if(!this.mask)return String(this.value);try{return i.mask(this.value,this.mask,this.groupSeparator,this.decimalSeparator,this.forceTrailingZeros,!0,!0,!0,!1)}catch(t){return String(this.value)}}render(){return r(s,{key:"e66d1b5c7fb8100232f924330552547edf4987a7"},r("span",{key:"3bff968a4521b3630ce3cf4df3ea1c1ea726cb94",part:"value"},this.format()))}};export{e as dwc_format_number}