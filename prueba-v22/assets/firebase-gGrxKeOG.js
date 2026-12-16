const _r=()=>{};var zt={};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Tn=function(n){const e=[];let t=0;for(let r=0;r<n.length;r++){let i=n.charCodeAt(r);i<128?e[t++]=i:i<2048?(e[t++]=i>>6|192,e[t++]=i&63|128):(i&64512)===55296&&r+1<n.length&&(n.charCodeAt(r+1)&64512)===56320?(i=65536+((i&1023)<<10)+(n.charCodeAt(++r)&1023),e[t++]=i>>18|240,e[t++]=i>>12&63|128,e[t++]=i>>6&63|128,e[t++]=i&63|128):(e[t++]=i>>12|224,e[t++]=i>>6&63|128,e[t++]=i&63|128)}return e},yr=function(n){const e=[];let t=0,r=0;for(;t<n.length;){const i=n[t++];if(i<128)e[r++]=String.fromCharCode(i);else if(i>191&&i<224){const s=n[t++];e[r++]=String.fromCharCode((i&31)<<6|s&63)}else if(i>239&&i<365){const s=n[t++],a=n[t++],p=n[t++],m=((i&7)<<18|(s&63)<<12|(a&63)<<6|p&63)-65536;e[r++]=String.fromCharCode(55296+(m>>10)),e[r++]=String.fromCharCode(56320+(m&1023))}else{const s=n[t++],a=n[t++];e[r++]=String.fromCharCode((i&15)<<12|(s&63)<<6|a&63)}}return e.join("")},An={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(n,e){if(!Array.isArray(n))throw Error("encodeByteArray takes an array as a parameter");this.init_();const t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,r=[];for(let i=0;i<n.length;i+=3){const s=n[i],a=i+1<n.length,p=a?n[i+1]:0,m=i+2<n.length,g=m?n[i+2]:0,y=s>>2,E=(s&3)<<4|p>>4;let _=(p&15)<<2|g>>6,I=g&63;m||(I=64,a||(_=64)),r.push(t[y],t[E],t[_],t[I])}return r.join("")},encodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(n):this.encodeByteArray(Tn(n),e)},decodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(n):yr(this.decodeStringToByteArray(n,e))},decodeStringToByteArray(n,e){this.init_();const t=e?this.charToByteMapWebSafe_:this.charToByteMap_,r=[];for(let i=0;i<n.length;){const s=t[n.charAt(i++)],p=i<n.length?t[n.charAt(i)]:0;++i;const g=i<n.length?t[n.charAt(i)]:64;++i;const E=i<n.length?t[n.charAt(i)]:64;if(++i,s==null||p==null||g==null||E==null)throw new vr;const _=s<<2|p>>4;if(r.push(_),g!==64){const I=p<<4&240|g>>2;if(r.push(I),E!==64){const T=g<<6&192|E;r.push(T)}}}return r},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let n=0;n<this.ENCODED_VALS.length;n++)this.byteToCharMap_[n]=this.ENCODED_VALS.charAt(n),this.charToByteMap_[this.byteToCharMap_[n]]=n,this.byteToCharMapWebSafe_[n]=this.ENCODED_VALS_WEBSAFE.charAt(n),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[n]]=n,n>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(n)]=n,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(n)]=n)}}};class vr extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const Er=function(n){const e=Tn(n);return An.encodeByteArray(e,!0)},je=function(n){return Er(n).replace(/\./g,"")},br=function(n){try{return An.decodeString(n,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function wr(){if(typeof self!="undefined")return self;if(typeof window!="undefined")return window;if(typeof global!="undefined")return global;throw new Error("Unable to locate global object.")}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ir=()=>wr().__FIREBASE_DEFAULTS__,Tr=()=>{if(typeof process=="undefined"||typeof zt=="undefined")return;const n=zt.__FIREBASE_DEFAULTS__;if(n)return JSON.parse(n)},Ar=()=>{if(typeof document=="undefined")return;let n;try{n=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const e=n&&br(n[1]);return e&&JSON.parse(e)},St=()=>{try{return _r()||Ir()||Tr()||Ar()}catch(n){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${n}`);return}},Sr=n=>{var e,t;return(t=(e=St())===null||e===void 0?void 0:e.emulatorHosts)===null||t===void 0?void 0:t[n]},Vr=n=>{const e=Sr(n);if(!e)return;const t=e.lastIndexOf(":");if(t<=0||t+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);const r=parseInt(e.substring(t+1),10);return e[0]==="["?[e.substring(1,t-1),r]:[e.substring(0,t),r]},Sn=()=>{var n;return(n=St())===null||n===void 0?void 0:n.config},wo=n=>{var e;return(e=St())===null||e===void 0?void 0:e[`_${n}`]};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Pr{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,r)=>{t?this.reject(t):this.resolve(r),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,r))}}}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Vt(n){try{return(n.startsWith("http://")||n.startsWith("https://")?new URL(n).hostname:n).endsWith(".cloudworkstations.dev")}catch{return!1}}async function Rr(n){return(await fetch(n,{credentials:"include"})).ok}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Cr(n,e){if(n.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');const t={alg:"none",type:"JWT"},r=e||"demo-project",i=n.iat||0,s=n.sub||n.user_id;if(!s)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");const a=Object.assign({iss:`https://securetoken.google.com/${r}`,aud:r,iat:i,exp:i+3600,auth_time:i,sub:s,user_id:s,firebase:{sign_in_provider:"custom",identities:{}}},n);return[je(JSON.stringify(t)),je(JSON.stringify(a)),""].join(".")}const Ee={};function Dr(){const n={prod:[],emulator:[]};for(const e of Object.keys(Ee))Ee[e]?n.emulator.push(e):n.prod.push(e);return n}function kr(n){let e=document.getElementById(n),t=!1;return e||(e=document.createElement("div"),e.setAttribute("id",n),t=!0),{created:t,element:e}}let Ht=!1;function Nr(n,e){if(typeof window=="undefined"||typeof document=="undefined"||!Vt(window.location.host)||Ee[n]===e||Ee[n]||Ht)return;Ee[n]=e;function t(_){return`__firebase__banner__${_}`}const r="__firebase__banner",s=Dr().prod.length>0;function a(){const _=document.getElementById(r);_&&_.remove()}function p(_){_.style.display="flex",_.style.background="#7faaf0",_.style.position="fixed",_.style.bottom="5px",_.style.left="5px",_.style.padding=".5em",_.style.borderRadius="5px",_.style.alignItems="center"}function m(_,I){_.setAttribute("width","24"),_.setAttribute("id",I),_.setAttribute("height","24"),_.setAttribute("viewBox","0 0 24 24"),_.setAttribute("fill","none"),_.style.marginLeft="-6px"}function g(){const _=document.createElement("span");return _.style.cursor="pointer",_.style.marginLeft="16px",_.style.fontSize="24px",_.innerHTML=" &times;",_.onclick=()=>{Ht=!0,a()},_}function y(_,I){_.setAttribute("id",I),_.innerText="Learn more",_.href="https://firebase.google.com/docs/studio/preview-apps#preview-backend",_.setAttribute("target","__blank"),_.style.paddingLeft="5px",_.style.textDecoration="underline"}function E(){const _=kr(r),I=t("text"),T=document.getElementById(I)||document.createElement("span"),R=t("learnmore"),S=document.getElementById(R)||document.createElement("a"),re=t("preprendIcon"),K=document.getElementById(re)||document.createElementNS("http://www.w3.org/2000/svg","svg");if(_.created){const J=_.element;p(J),y(S,R);const ce=g();m(K,re),J.append(K,T,S,ce),document.body.appendChild(J)}s?(T.innerText="Preview backend disconnected.",K.innerHTML=`<g clip-path="url(#clip0_6013_33858)">
<path d="M4.8 17.6L12 5.6L19.2 17.6H4.8ZM6.91667 16.4H17.0833L12 7.93333L6.91667 16.4ZM12 15.6C12.1667 15.6 12.3056 15.5444 12.4167 15.4333C12.5389 15.3111 12.6 15.1667 12.6 15C12.6 14.8333 12.5389 14.6944 12.4167 14.5833C12.3056 14.4611 12.1667 14.4 12 14.4C11.8333 14.4 11.6889 14.4611 11.5667 14.5833C11.4556 14.6944 11.4 14.8333 11.4 15C11.4 15.1667 11.4556 15.3111 11.5667 15.4333C11.6889 15.5444 11.8333 15.6 12 15.6ZM11.4 13.6H12.6V10.4H11.4V13.6Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6013_33858">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`):(K.innerHTML=`<g clip-path="url(#clip0_6083_34804)">
<path d="M11.4 15.2H12.6V11.2H11.4V15.2ZM12 10C12.1667 10 12.3056 9.94444 12.4167 9.83333C12.5389 9.71111 12.6 9.56667 12.6 9.4C12.6 9.23333 12.5389 9.09444 12.4167 8.98333C12.3056 8.86111 12.1667 8.8 12 8.8C11.8333 8.8 11.6889 8.86111 11.5667 8.98333C11.4556 9.09444 11.4 9.23333 11.4 9.4C11.4 9.56667 11.4556 9.71111 11.5667 9.83333C11.6889 9.94444 11.8333 10 12 10ZM12 18.4C11.1222 18.4 10.2944 18.2333 9.51667 17.9C8.73889 17.5667 8.05556 17.1111 7.46667 16.5333C6.88889 15.9444 6.43333 15.2611 6.1 14.4833C5.76667 13.7056 5.6 12.8778 5.6 12C5.6 11.1111 5.76667 10.2833 6.1 9.51667C6.43333 8.73889 6.88889 8.06111 7.46667 7.48333C8.05556 6.89444 8.73889 6.43333 9.51667 6.1C10.2944 5.76667 11.1222 5.6 12 5.6C12.8889 5.6 13.7167 5.76667 14.4833 6.1C15.2611 6.43333 15.9389 6.89444 16.5167 7.48333C17.1056 8.06111 17.5667 8.73889 17.9 9.51667C18.2333 10.2833 18.4 11.1111 18.4 12C18.4 12.8778 18.2333 13.7056 17.9 14.4833C17.5667 15.2611 17.1056 15.9444 16.5167 16.5333C15.9389 17.1111 15.2611 17.5667 14.4833 17.9C13.7167 18.2333 12.8889 18.4 12 18.4ZM12 17.2C13.4444 17.2 14.6722 16.6944 15.6833 15.6833C16.6944 14.6722 17.2 13.4444 17.2 12C17.2 10.5556 16.6944 9.32778 15.6833 8.31667C14.6722 7.30555 13.4444 6.8 12 6.8C10.5556 6.8 9.32778 7.30555 8.31667 8.31667C7.30556 9.32778 6.8 10.5556 6.8 12C6.8 13.4444 7.30556 14.6722 8.31667 15.6833C9.32778 16.6944 10.5556 17.2 12 17.2Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6083_34804">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`,T.innerText="Preview backend running in this workspace."),T.setAttribute("id",I)}document.readyState==="loading"?window.addEventListener("DOMContentLoaded",E):E()}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Vn(){return typeof navigator!="undefined"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function Io(){return typeof window!="undefined"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(Vn())}function To(){return typeof navigator!="undefined"&&navigator.userAgent==="Cloudflare-Workers"}function Ao(){const n=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof n=="object"&&n.id!==void 0}function So(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function Vo(){const n=Vn();return n.indexOf("MSIE ")>=0||n.indexOf("Trident/")>=0}function Or(){try{return typeof indexedDB=="object"}catch{return!1}}function Fr(){return new Promise((n,e)=>{try{let t=!0;const r="validate-browser-context-for-indexeddb-analytics-module",i=self.indexedDB.open(r);i.onsuccess=()=>{i.result.close(),t||self.indexedDB.deleteDatabase(r),n(!0)},i.onupgradeneeded=()=>{t=!1},i.onerror=()=>{var s;e(((s=i.error)===null||s===void 0?void 0:s.message)||"")}}catch(t){e(t)}})}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const xr="FirebaseError";class ge extends Error{constructor(e,t,r){super(t),this.code=e,this.customData=r,this.name=xr,Object.setPrototypeOf(this,ge.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,Pn.prototype.create)}}class Pn{constructor(e,t,r){this.service=e,this.serviceName=t,this.errors=r}create(e,...t){const r=t[0]||{},i=`${this.service}/${e}`,s=this.errors[e],a=s?Mr(s,r):"Error",p=`${this.serviceName}: ${a} (${i}).`;return new ge(i,p,r)}}function Mr(n,e){return n.replace(Br,(t,r)=>{const i=e[r];return i!=null?String(i):`<${r}?>`})}const Br=/\{\$([^}]+)}/g;function pe(n,e){if(n===e)return!0;const t=Object.keys(n),r=Object.keys(e);for(const i of t){if(!r.includes(i))return!1;const s=n[i],a=e[i];if(qt(s)&&qt(a)){if(!pe(s,a))return!1}else if(s!==a)return!1}for(const i of r)if(!t.includes(i))return!1;return!0}function qt(n){return n!==null&&typeof n=="object"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Po(n){const e=[];for(const[t,r]of Object.entries(n))Array.isArray(r)?r.forEach(i=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(i))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(r));return e.length?"&"+e.join("&"):""}function Ro(n){const e={};return n.replace(/^\?/,"").split("&").forEach(r=>{if(r){const[i,s]=r.split("=");e[decodeURIComponent(i)]=decodeURIComponent(s)}}),e}function Co(n){const e=n.indexOf("?");if(!e)return"";const t=n.indexOf("#",e);return n.substring(e,t>0?t:void 0)}function Do(n,e){const t=new Lr(n,e);return t.subscribe.bind(t)}class Lr{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(r=>{this.error(r)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,r){let i;if(e===void 0&&t===void 0&&r===void 0)throw new Error("Missing Observer.");$r(e,["next","error","complete"])?i=e:i={next:e,error:t,complete:r},i.next===void 0&&(i.next=st),i.error===void 0&&(i.error=st),i.complete===void 0&&(i.complete=st);const s=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?i.error(this.finalError):i.complete()}catch{}}),this.observers.push(i),s}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{t(this.observers[e])}catch(r){typeof console!="undefined"&&console.error&&console.error(r)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}function $r(n,e){if(typeof n!="object"||n===null)return!1;for(const t of e)if(t in n&&typeof n[t]=="function")return!0;return!1}function st(){}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Y(n){return n&&n._delegate?n._delegate:n}class Ae{constructor(e,t,r){this.name=e,this.instanceFactory=t,this.type=r,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const se="[DEFAULT]";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ur{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){const t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){const r=new Pr;if(this.instancesDeferred.set(t,r),this.isInitialized(t)||this.shouldAutoInitialize())try{const i=this.getOrInitializeService({instanceIdentifier:t});i&&r.resolve(i)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){var t;const r=this.normalizeInstanceIdentifier(e==null?void 0:e.identifier),i=(t=e==null?void 0:e.optional)!==null&&t!==void 0?t:!1;if(this.isInitialized(r)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:r})}catch(s){if(i)return null;throw s}else{if(i)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(zr(e))try{this.getOrInitializeService({instanceIdentifier:se})}catch{}for(const[t,r]of this.instancesDeferred.entries()){const i=this.normalizeInstanceIdentifier(t);try{const s=this.getOrInitializeService({instanceIdentifier:i});r.resolve(s)}catch{}}}}clearInstance(e=se){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=se){return this.instances.has(e)}getOptions(e=se){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:t={}}=e,r=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(r))throw Error(`${this.name}(${r}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const i=this.getOrInitializeService({instanceIdentifier:r,options:t});for(const[s,a]of this.instancesDeferred.entries()){const p=this.normalizeInstanceIdentifier(s);r===p&&a.resolve(i)}return i}onInit(e,t){var r;const i=this.normalizeInstanceIdentifier(t),s=(r=this.onInitCallbacks.get(i))!==null&&r!==void 0?r:new Set;s.add(e),this.onInitCallbacks.set(i,s);const a=this.instances.get(i);return a&&e(a,i),()=>{s.delete(e)}}invokeOnInitCallbacks(e,t){const r=this.onInitCallbacks.get(t);if(r)for(const i of r)try{i(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let r=this.instances.get(e);if(!r&&this.component&&(r=this.component.instanceFactory(this.container,{instanceIdentifier:jr(e),options:t}),this.instances.set(e,r),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(r,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,r)}catch{}return r||null}normalizeInstanceIdentifier(e=se){return this.component?this.component.multipleInstances?e:se:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function jr(n){return n===se?void 0:n}function zr(n){return n.instantiationMode==="EAGER"}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Hr{constructor(e){this.name=e,this.providers=new Map}addComponent(e){const t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const t=new Ur(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var A;(function(n){n[n.DEBUG=0]="DEBUG",n[n.VERBOSE=1]="VERBOSE",n[n.INFO=2]="INFO",n[n.WARN=3]="WARN",n[n.ERROR=4]="ERROR",n[n.SILENT=5]="SILENT"})(A||(A={}));const qr={debug:A.DEBUG,verbose:A.VERBOSE,info:A.INFO,warn:A.WARN,error:A.ERROR,silent:A.SILENT},Wr=A.INFO,Gr={[A.DEBUG]:"log",[A.VERBOSE]:"log",[A.INFO]:"info",[A.WARN]:"warn",[A.ERROR]:"error"},Kr=(n,e,...t)=>{if(e<n.logLevel)return;const r=new Date().toISOString(),i=Gr[e];if(i)console[i](`[${r}]  ${n.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)};class Rn{constructor(e){this.name=e,this._logLevel=Wr,this._logHandler=Kr,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in A))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?qr[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,A.DEBUG,...e),this._logHandler(this,A.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,A.VERBOSE,...e),this._logHandler(this,A.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,A.INFO,...e),this._logHandler(this,A.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,A.WARN,...e),this._logHandler(this,A.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,A.ERROR,...e),this._logHandler(this,A.ERROR,...e)}}const Jr=(n,e)=>e.some(t=>n instanceof t);let Wt,Gt;function Qr(){return Wt||(Wt=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function Yr(){return Gt||(Gt=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const Cn=new WeakMap,ft=new WeakMap,Dn=new WeakMap,ot=new WeakMap,Pt=new WeakMap;function Xr(n){const e=new Promise((t,r)=>{const i=()=>{n.removeEventListener("success",s),n.removeEventListener("error",a)},s=()=>{t(ee(n.result)),i()},a=()=>{r(n.error),i()};n.addEventListener("success",s),n.addEventListener("error",a)});return e.then(t=>{t instanceof IDBCursor&&Cn.set(t,n)}).catch(()=>{}),Pt.set(e,n),e}function Zr(n){if(ft.has(n))return;const e=new Promise((t,r)=>{const i=()=>{n.removeEventListener("complete",s),n.removeEventListener("error",a),n.removeEventListener("abort",a)},s=()=>{t(),i()},a=()=>{r(n.error||new DOMException("AbortError","AbortError")),i()};n.addEventListener("complete",s),n.addEventListener("error",a),n.addEventListener("abort",a)});ft.set(n,e)}let pt={get(n,e,t){if(n instanceof IDBTransaction){if(e==="done")return ft.get(n);if(e==="objectStoreNames")return n.objectStoreNames||Dn.get(n);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return ee(n[e])},set(n,e,t){return n[e]=t,!0},has(n,e){return n instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in n}};function ei(n){pt=n(pt)}function ti(n){return n===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){const r=n.call(at(this),e,...t);return Dn.set(r,e.sort?e.sort():[e]),ee(r)}:Yr().includes(n)?function(...e){return n.apply(at(this),e),ee(Cn.get(this))}:function(...e){return ee(n.apply(at(this),e))}}function ni(n){return typeof n=="function"?ti(n):(n instanceof IDBTransaction&&Zr(n),Jr(n,Qr())?new Proxy(n,pt):n)}function ee(n){if(n instanceof IDBRequest)return Xr(n);if(ot.has(n))return ot.get(n);const e=ni(n);return e!==n&&(ot.set(n,e),Pt.set(e,n)),e}const at=n=>Pt.get(n);function ri(n,e,{blocked:t,upgrade:r,blocking:i,terminated:s}={}){const a=indexedDB.open(n,e),p=ee(a);return r&&a.addEventListener("upgradeneeded",m=>{r(ee(a.result),m.oldVersion,m.newVersion,ee(a.transaction),m)}),t&&a.addEventListener("blocked",m=>t(m.oldVersion,m.newVersion,m)),p.then(m=>{s&&m.addEventListener("close",()=>s()),i&&m.addEventListener("versionchange",g=>i(g.oldVersion,g.newVersion,g))}).catch(()=>{}),p}const ii=["get","getKey","getAll","getAllKeys","count"],si=["put","add","delete","clear"],ut=new Map;function Kt(n,e){if(!(n instanceof IDBDatabase&&!(e in n)&&typeof e=="string"))return;if(ut.get(e))return ut.get(e);const t=e.replace(/FromIndex$/,""),r=e!==t,i=si.includes(t);if(!(t in(r?IDBIndex:IDBObjectStore).prototype)||!(i||ii.includes(t)))return;const s=async function(a,...p){const m=this.transaction(a,i?"readwrite":"readonly");let g=m.store;return r&&(g=g.index(p.shift())),(await Promise.all([g[t](...p),i&&m.done]))[0]};return ut.set(e,s),s}ei(n=>({...n,get:(e,t,r)=>Kt(e,t)||n.get(e,t,r),has:(e,t)=>!!Kt(e,t)||n.has(e,t)}));/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class oi{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(ai(t)){const r=t.getImmediate();return`${r.library}/${r.version}`}else return null}).filter(t=>t).join(" ")}}function ai(n){const e=n.getComponent();return(e==null?void 0:e.type)==="VERSION"}const mt="@firebase/app",Jt="0.13.2";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const X=new Rn("@firebase/app"),ui="@firebase/app-compat",li="@firebase/analytics-compat",ci="@firebase/analytics",hi="@firebase/app-check-compat",di="@firebase/app-check",fi="@firebase/auth",pi="@firebase/auth-compat",mi="@firebase/database",gi="@firebase/data-connect",_i="@firebase/database-compat",yi="@firebase/functions",vi="@firebase/functions-compat",Ei="@firebase/installations",bi="@firebase/installations-compat",wi="@firebase/messaging",Ii="@firebase/messaging-compat",Ti="@firebase/performance",Ai="@firebase/performance-compat",Si="@firebase/remote-config",Vi="@firebase/remote-config-compat",Pi="@firebase/storage",Ri="@firebase/storage-compat",Ci="@firebase/firestore",Di="@firebase/ai",ki="@firebase/firestore-compat",Ni="firebase",Oi="11.10.0";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const gt="[DEFAULT]",Fi={[mt]:"fire-core",[ui]:"fire-core-compat",[ci]:"fire-analytics",[li]:"fire-analytics-compat",[di]:"fire-app-check",[hi]:"fire-app-check-compat",[fi]:"fire-auth",[pi]:"fire-auth-compat",[mi]:"fire-rtdb",[gi]:"fire-data-connect",[_i]:"fire-rtdb-compat",[yi]:"fire-fn",[vi]:"fire-fn-compat",[Ei]:"fire-iid",[bi]:"fire-iid-compat",[wi]:"fire-fcm",[Ii]:"fire-fcm-compat",[Ti]:"fire-perf",[Ai]:"fire-perf-compat",[Si]:"fire-rc",[Vi]:"fire-rc-compat",[Pi]:"fire-gcs",[Ri]:"fire-gcs-compat",[Ci]:"fire-fst",[ki]:"fire-fst-compat",[Di]:"fire-vertex","fire-js":"fire-js",[Ni]:"fire-js-all"};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ze=new Map,xi=new Map,_t=new Map;function Qt(n,e){try{n.container.addComponent(e)}catch(t){X.debug(`Component ${e.name} failed to register with FirebaseApp ${n.name}`,t)}}function He(n){const e=n.name;if(_t.has(e))return X.debug(`There were multiple attempts to register component ${e}.`),!1;_t.set(e,n);for(const t of ze.values())Qt(t,n);for(const t of xi.values())Qt(t,n);return!0}function Mi(n,e){const t=n.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),n.container.getProvider(e)}function Bi(n){return n==null?!1:n.settings!==void 0}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Li={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},te=new Pn("app","Firebase",Li);/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class $i{constructor(e,t,r){this._isDeleted=!1,this._options=Object.assign({},e),this._config=Object.assign({},t),this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=r,this.container.addComponent(new Ae("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw te.create("app-deleted",{appName:this._name})}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ui=Oi;function ji(n,e={}){let t=n;typeof e!="object"&&(e={name:e});const r=Object.assign({name:gt,automaticDataCollectionEnabled:!0},e),i=r.name;if(typeof i!="string"||!i)throw te.create("bad-app-name",{appName:String(i)});if(t||(t=Sn()),!t)throw te.create("no-options");const s=ze.get(i);if(s){if(pe(t,s.options)&&pe(r,s.config))return s;throw te.create("duplicate-app",{appName:i})}const a=new Hr(i);for(const m of _t.values())a.addComponent(m);const p=new $i(t,r,a);return ze.set(i,p),p}function zi(n=gt){const e=ze.get(n);if(!e&&n===gt&&Sn())return ji();if(!e)throw te.create("no-app",{appName:n});return e}function fe(n,e,t){var r;let i=(r=Fi[n])!==null&&r!==void 0?r:n;t&&(i+=`-${t}`);const s=i.match(/\s|\//),a=e.match(/\s|\//);if(s||a){const p=[`Unable to register library "${i}" with version "${e}":`];s&&p.push(`library name "${i}" contains illegal characters (whitespace or "/")`),s&&a&&p.push("and"),a&&p.push(`version name "${e}" contains illegal characters (whitespace or "/")`),X.warn(p.join(" "));return}He(new Ae(`${i}-version`,()=>({library:i,version:e}),"VERSION"))}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Hi="firebase-heartbeat-database",qi=1,Se="firebase-heartbeat-store";let lt=null;function kn(){return lt||(lt=ri(Hi,qi,{upgrade:(n,e)=>{switch(e){case 0:try{n.createObjectStore(Se)}catch(t){console.warn(t)}}}}).catch(n=>{throw te.create("idb-open",{originalErrorMessage:n.message})})),lt}async function Wi(n){try{const t=(await kn()).transaction(Se),r=await t.objectStore(Se).get(Nn(n));return await t.done,r}catch(e){if(e instanceof ge)X.warn(e.message);else{const t=te.create("idb-get",{originalErrorMessage:e==null?void 0:e.message});X.warn(t.message)}}}async function Yt(n,e){try{const r=(await kn()).transaction(Se,"readwrite");await r.objectStore(Se).put(e,Nn(n)),await r.done}catch(t){if(t instanceof ge)X.warn(t.message);else{const r=te.create("idb-set",{originalErrorMessage:t==null?void 0:t.message});X.warn(r.message)}}}function Nn(n){return`${n.name}!${n.options.appId}`}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Gi=1024,Ki=30;class Ji{constructor(e){this.container=e,this._heartbeatsCache=null;const t=this.container.getProvider("app").getImmediate();this._storage=new Yi(t),this._heartbeatsCachePromise=this._storage.read().then(r=>(this._heartbeatsCache=r,r))}async triggerHeartbeat(){var e,t;try{const i=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),s=Xt();if(((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((t=this._heartbeatsCache)===null||t===void 0?void 0:t.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===s||this._heartbeatsCache.heartbeats.some(a=>a.date===s))return;if(this._heartbeatsCache.heartbeats.push({date:s,agent:i}),this._heartbeatsCache.heartbeats.length>Ki){const a=Xi(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(a,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(r){X.warn(r)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";const t=Xt(),{heartbeatsToSend:r,unsentEntries:i}=Qi(this._heartbeatsCache.heartbeats),s=je(JSON.stringify({version:2,heartbeats:r}));return this._heartbeatsCache.lastSentHeartbeatDate=t,i.length>0?(this._heartbeatsCache.heartbeats=i,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),s}catch(t){return X.warn(t),""}}}function Xt(){return new Date().toISOString().substring(0,10)}function Qi(n,e=Gi){const t=[];let r=n.slice();for(const i of n){const s=t.find(a=>a.agent===i.agent);if(s){if(s.dates.push(i.date),Zt(t)>e){s.dates.pop();break}}else if(t.push({agent:i.agent,dates:[i.date]}),Zt(t)>e){t.pop();break}r=r.slice(1)}return{heartbeatsToSend:t,unsentEntries:r}}class Yi{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return Or()?Fr().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const t=await Wi(this.app);return t!=null&&t.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){var t;if(await this._canUseIndexedDBPromise){const i=await this.read();return Yt(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:i.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){var t;if(await this._canUseIndexedDBPromise){const i=await this.read();return Yt(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:i.lastSentHeartbeatDate,heartbeats:[...i.heartbeats,...e.heartbeats]})}else return}}function Zt(n){return je(JSON.stringify({version:2,heartbeats:n})).length}function Xi(n){if(n.length===0)return-1;let e=0,t=n[0].date;for(let r=1;r<n.length;r++)n[r].date<t&&(t=n[r].date,e=r);return e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Zi(n){He(new Ae("platform-logger",e=>new oi(e),"PRIVATE")),He(new Ae("heartbeat",e=>new Ji(e),"PRIVATE")),fe(mt,Jt,n),fe(mt,Jt,"esm2017"),fe("fire-js","")}Zi("");var es="firebase",ts="11.10.0";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */fe(es,ts,"app");var en=typeof globalThis!="undefined"?globalThis:typeof window!="undefined"?window:typeof global!="undefined"?global:typeof self!="undefined"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var On;(function(){var n;/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/function e(d,o){function l(){}l.prototype=o.prototype,d.D=o.prototype,d.prototype=new l,d.prototype.constructor=d,d.C=function(c,h,f){for(var u=Array(arguments.length-2),ie=2;ie<arguments.length;ie++)u[ie-2]=arguments[ie];return o.prototype[h].apply(c,u)}}function t(){this.blockSize=-1}function r(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.B=Array(this.blockSize),this.o=this.h=0,this.s()}e(r,t),r.prototype.s=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function i(d,o,l){l||(l=0);var c=Array(16);if(typeof o=="string")for(var h=0;16>h;++h)c[h]=o.charCodeAt(l++)|o.charCodeAt(l++)<<8|o.charCodeAt(l++)<<16|o.charCodeAt(l++)<<24;else for(h=0;16>h;++h)c[h]=o[l++]|o[l++]<<8|o[l++]<<16|o[l++]<<24;o=d.g[0],l=d.g[1],h=d.g[2];var f=d.g[3],u=o+(f^l&(h^f))+c[0]+3614090360&4294967295;o=l+(u<<7&4294967295|u>>>25),u=f+(h^o&(l^h))+c[1]+3905402710&4294967295,f=o+(u<<12&4294967295|u>>>20),u=h+(l^f&(o^l))+c[2]+606105819&4294967295,h=f+(u<<17&4294967295|u>>>15),u=l+(o^h&(f^o))+c[3]+3250441966&4294967295,l=h+(u<<22&4294967295|u>>>10),u=o+(f^l&(h^f))+c[4]+4118548399&4294967295,o=l+(u<<7&4294967295|u>>>25),u=f+(h^o&(l^h))+c[5]+1200080426&4294967295,f=o+(u<<12&4294967295|u>>>20),u=h+(l^f&(o^l))+c[6]+2821735955&4294967295,h=f+(u<<17&4294967295|u>>>15),u=l+(o^h&(f^o))+c[7]+4249261313&4294967295,l=h+(u<<22&4294967295|u>>>10),u=o+(f^l&(h^f))+c[8]+1770035416&4294967295,o=l+(u<<7&4294967295|u>>>25),u=f+(h^o&(l^h))+c[9]+2336552879&4294967295,f=o+(u<<12&4294967295|u>>>20),u=h+(l^f&(o^l))+c[10]+4294925233&4294967295,h=f+(u<<17&4294967295|u>>>15),u=l+(o^h&(f^o))+c[11]+2304563134&4294967295,l=h+(u<<22&4294967295|u>>>10),u=o+(f^l&(h^f))+c[12]+1804603682&4294967295,o=l+(u<<7&4294967295|u>>>25),u=f+(h^o&(l^h))+c[13]+4254626195&4294967295,f=o+(u<<12&4294967295|u>>>20),u=h+(l^f&(o^l))+c[14]+2792965006&4294967295,h=f+(u<<17&4294967295|u>>>15),u=l+(o^h&(f^o))+c[15]+1236535329&4294967295,l=h+(u<<22&4294967295|u>>>10),u=o+(h^f&(l^h))+c[1]+4129170786&4294967295,o=l+(u<<5&4294967295|u>>>27),u=f+(l^h&(o^l))+c[6]+3225465664&4294967295,f=o+(u<<9&4294967295|u>>>23),u=h+(o^l&(f^o))+c[11]+643717713&4294967295,h=f+(u<<14&4294967295|u>>>18),u=l+(f^o&(h^f))+c[0]+3921069994&4294967295,l=h+(u<<20&4294967295|u>>>12),u=o+(h^f&(l^h))+c[5]+3593408605&4294967295,o=l+(u<<5&4294967295|u>>>27),u=f+(l^h&(o^l))+c[10]+38016083&4294967295,f=o+(u<<9&4294967295|u>>>23),u=h+(o^l&(f^o))+c[15]+3634488961&4294967295,h=f+(u<<14&4294967295|u>>>18),u=l+(f^o&(h^f))+c[4]+3889429448&4294967295,l=h+(u<<20&4294967295|u>>>12),u=o+(h^f&(l^h))+c[9]+568446438&4294967295,o=l+(u<<5&4294967295|u>>>27),u=f+(l^h&(o^l))+c[14]+3275163606&4294967295,f=o+(u<<9&4294967295|u>>>23),u=h+(o^l&(f^o))+c[3]+4107603335&4294967295,h=f+(u<<14&4294967295|u>>>18),u=l+(f^o&(h^f))+c[8]+1163531501&4294967295,l=h+(u<<20&4294967295|u>>>12),u=o+(h^f&(l^h))+c[13]+2850285829&4294967295,o=l+(u<<5&4294967295|u>>>27),u=f+(l^h&(o^l))+c[2]+4243563512&4294967295,f=o+(u<<9&4294967295|u>>>23),u=h+(o^l&(f^o))+c[7]+1735328473&4294967295,h=f+(u<<14&4294967295|u>>>18),u=l+(f^o&(h^f))+c[12]+2368359562&4294967295,l=h+(u<<20&4294967295|u>>>12),u=o+(l^h^f)+c[5]+4294588738&4294967295,o=l+(u<<4&4294967295|u>>>28),u=f+(o^l^h)+c[8]+2272392833&4294967295,f=o+(u<<11&4294967295|u>>>21),u=h+(f^o^l)+c[11]+1839030562&4294967295,h=f+(u<<16&4294967295|u>>>16),u=l+(h^f^o)+c[14]+4259657740&4294967295,l=h+(u<<23&4294967295|u>>>9),u=o+(l^h^f)+c[1]+2763975236&4294967295,o=l+(u<<4&4294967295|u>>>28),u=f+(o^l^h)+c[4]+1272893353&4294967295,f=o+(u<<11&4294967295|u>>>21),u=h+(f^o^l)+c[7]+4139469664&4294967295,h=f+(u<<16&4294967295|u>>>16),u=l+(h^f^o)+c[10]+3200236656&4294967295,l=h+(u<<23&4294967295|u>>>9),u=o+(l^h^f)+c[13]+681279174&4294967295,o=l+(u<<4&4294967295|u>>>28),u=f+(o^l^h)+c[0]+3936430074&4294967295,f=o+(u<<11&4294967295|u>>>21),u=h+(f^o^l)+c[3]+3572445317&4294967295,h=f+(u<<16&4294967295|u>>>16),u=l+(h^f^o)+c[6]+76029189&4294967295,l=h+(u<<23&4294967295|u>>>9),u=o+(l^h^f)+c[9]+3654602809&4294967295,o=l+(u<<4&4294967295|u>>>28),u=f+(o^l^h)+c[12]+3873151461&4294967295,f=o+(u<<11&4294967295|u>>>21),u=h+(f^o^l)+c[15]+530742520&4294967295,h=f+(u<<16&4294967295|u>>>16),u=l+(h^f^o)+c[2]+3299628645&4294967295,l=h+(u<<23&4294967295|u>>>9),u=o+(h^(l|~f))+c[0]+4096336452&4294967295,o=l+(u<<6&4294967295|u>>>26),u=f+(l^(o|~h))+c[7]+1126891415&4294967295,f=o+(u<<10&4294967295|u>>>22),u=h+(o^(f|~l))+c[14]+2878612391&4294967295,h=f+(u<<15&4294967295|u>>>17),u=l+(f^(h|~o))+c[5]+4237533241&4294967295,l=h+(u<<21&4294967295|u>>>11),u=o+(h^(l|~f))+c[12]+1700485571&4294967295,o=l+(u<<6&4294967295|u>>>26),u=f+(l^(o|~h))+c[3]+2399980690&4294967295,f=o+(u<<10&4294967295|u>>>22),u=h+(o^(f|~l))+c[10]+4293915773&4294967295,h=f+(u<<15&4294967295|u>>>17),u=l+(f^(h|~o))+c[1]+2240044497&4294967295,l=h+(u<<21&4294967295|u>>>11),u=o+(h^(l|~f))+c[8]+1873313359&4294967295,o=l+(u<<6&4294967295|u>>>26),u=f+(l^(o|~h))+c[15]+4264355552&4294967295,f=o+(u<<10&4294967295|u>>>22),u=h+(o^(f|~l))+c[6]+2734768916&4294967295,h=f+(u<<15&4294967295|u>>>17),u=l+(f^(h|~o))+c[13]+1309151649&4294967295,l=h+(u<<21&4294967295|u>>>11),u=o+(h^(l|~f))+c[4]+4149444226&4294967295,o=l+(u<<6&4294967295|u>>>26),u=f+(l^(o|~h))+c[11]+3174756917&4294967295,f=o+(u<<10&4294967295|u>>>22),u=h+(o^(f|~l))+c[2]+718787259&4294967295,h=f+(u<<15&4294967295|u>>>17),u=l+(f^(h|~o))+c[9]+3951481745&4294967295,d.g[0]=d.g[0]+o&4294967295,d.g[1]=d.g[1]+(h+(u<<21&4294967295|u>>>11))&4294967295,d.g[2]=d.g[2]+h&4294967295,d.g[3]=d.g[3]+f&4294967295}r.prototype.u=function(d,o){o===void 0&&(o=d.length);for(var l=o-this.blockSize,c=this.B,h=this.h,f=0;f<o;){if(h==0)for(;f<=l;)i(this,d,f),f+=this.blockSize;if(typeof d=="string"){for(;f<o;)if(c[h++]=d.charCodeAt(f++),h==this.blockSize){i(this,c),h=0;break}}else for(;f<o;)if(c[h++]=d[f++],h==this.blockSize){i(this,c),h=0;break}}this.h=h,this.o+=o},r.prototype.v=function(){var d=Array((56>this.h?this.blockSize:2*this.blockSize)-this.h);d[0]=128;for(var o=1;o<d.length-8;++o)d[o]=0;var l=8*this.o;for(o=d.length-8;o<d.length;++o)d[o]=l&255,l/=256;for(this.u(d),d=Array(16),o=l=0;4>o;++o)for(var c=0;32>c;c+=8)d[l++]=this.g[o]>>>c&255;return d};function s(d,o){var l=p;return Object.prototype.hasOwnProperty.call(l,d)?l[d]:l[d]=o(d)}function a(d,o){this.h=o;for(var l=[],c=!0,h=d.length-1;0<=h;h--){var f=d[h]|0;c&&f==o||(l[h]=f,c=!1)}this.g=l}var p={};function m(d){return-128<=d&&128>d?s(d,function(o){return new a([o|0],0>o?-1:0)}):new a([d|0],0>d?-1:0)}function g(d){if(isNaN(d)||!isFinite(d))return E;if(0>d)return S(g(-d));for(var o=[],l=1,c=0;d>=l;c++)o[c]=d/l|0,l*=4294967296;return new a(o,0)}function y(d,o){if(d.length==0)throw Error("number format error: empty string");if(o=o||10,2>o||36<o)throw Error("radix out of range: "+o);if(d.charAt(0)=="-")return S(y(d.substring(1),o));if(0<=d.indexOf("-"))throw Error('number format error: interior "-" character');for(var l=g(Math.pow(o,8)),c=E,h=0;h<d.length;h+=8){var f=Math.min(8,d.length-h),u=parseInt(d.substring(h,h+f),o);8>f?(f=g(Math.pow(o,f)),c=c.j(f).add(g(u))):(c=c.j(l),c=c.add(g(u)))}return c}var E=m(0),_=m(1),I=m(16777216);n=a.prototype,n.m=function(){if(R(this))return-S(this).m();for(var d=0,o=1,l=0;l<this.g.length;l++){var c=this.i(l);d+=(0<=c?c:4294967296+c)*o,o*=4294967296}return d},n.toString=function(d){if(d=d||10,2>d||36<d)throw Error("radix out of range: "+d);if(T(this))return"0";if(R(this))return"-"+S(this).toString(d);for(var o=g(Math.pow(d,6)),l=this,c="";;){var h=ce(l,o).g;l=re(l,h.j(o));var f=((0<l.g.length?l.g[0]:l.h)>>>0).toString(d);if(l=h,T(l))return f+c;for(;6>f.length;)f="0"+f;c=f+c}},n.i=function(d){return 0>d?0:d<this.g.length?this.g[d]:this.h};function T(d){if(d.h!=0)return!1;for(var o=0;o<d.g.length;o++)if(d.g[o]!=0)return!1;return!0}function R(d){return d.h==-1}n.l=function(d){return d=re(this,d),R(d)?-1:T(d)?0:1};function S(d){for(var o=d.g.length,l=[],c=0;c<o;c++)l[c]=~d.g[c];return new a(l,~d.h).add(_)}n.abs=function(){return R(this)?S(this):this},n.add=function(d){for(var o=Math.max(this.g.length,d.g.length),l=[],c=0,h=0;h<=o;h++){var f=c+(this.i(h)&65535)+(d.i(h)&65535),u=(f>>>16)+(this.i(h)>>>16)+(d.i(h)>>>16);c=u>>>16,f&=65535,u&=65535,l[h]=u<<16|f}return new a(l,l[l.length-1]&-2147483648?-1:0)};function re(d,o){return d.add(S(o))}n.j=function(d){if(T(this)||T(d))return E;if(R(this))return R(d)?S(this).j(S(d)):S(S(this).j(d));if(R(d))return S(this.j(S(d)));if(0>this.l(I)&&0>d.l(I))return g(this.m()*d.m());for(var o=this.g.length+d.g.length,l=[],c=0;c<2*o;c++)l[c]=0;for(c=0;c<this.g.length;c++)for(var h=0;h<d.g.length;h++){var f=this.i(c)>>>16,u=this.i(c)&65535,ie=d.i(h)>>>16,jt=d.i(h)&65535;l[2*c+2*h]+=u*jt,K(l,2*c+2*h),l[2*c+2*h+1]+=f*jt,K(l,2*c+2*h+1),l[2*c+2*h+1]+=u*ie,K(l,2*c+2*h+1),l[2*c+2*h+2]+=f*ie,K(l,2*c+2*h+2)}for(c=0;c<o;c++)l[c]=l[2*c+1]<<16|l[2*c];for(c=o;c<2*o;c++)l[c]=0;return new a(l,0)};function K(d,o){for(;(d[o]&65535)!=d[o];)d[o+1]+=d[o]>>>16,d[o]&=65535,o++}function J(d,o){this.g=d,this.h=o}function ce(d,o){if(T(o))throw Error("division by zero");if(T(d))return new J(E,E);if(R(d))return o=ce(S(d),o),new J(S(o.g),S(o.h));if(R(o))return o=ce(d,S(o)),new J(S(o.g),o.h);if(30<d.g.length){if(R(d)||R(o))throw Error("slowDivide_ only works with positive integers.");for(var l=_,c=o;0>=c.l(d);)l=Ut(l),c=Ut(c);var h=he(l,1),f=he(c,1);for(c=he(c,2),l=he(l,2);!T(c);){var u=f.add(c);0>=u.l(d)&&(h=h.add(l),f=u),c=he(c,1),l=he(l,1)}return o=re(d,h.j(o)),new J(h,o)}for(h=E;0<=d.l(o);){for(l=Math.max(1,Math.floor(d.m()/o.m())),c=Math.ceil(Math.log(l)/Math.LN2),c=48>=c?1:Math.pow(2,c-48),f=g(l),u=f.j(o);R(u)||0<u.l(d);)l-=c,f=g(l),u=f.j(o);T(f)&&(f=_),h=h.add(f),d=re(d,u)}return new J(h,d)}n.A=function(d){return ce(this,d).h},n.and=function(d){for(var o=Math.max(this.g.length,d.g.length),l=[],c=0;c<o;c++)l[c]=this.i(c)&d.i(c);return new a(l,this.h&d.h)},n.or=function(d){for(var o=Math.max(this.g.length,d.g.length),l=[],c=0;c<o;c++)l[c]=this.i(c)|d.i(c);return new a(l,this.h|d.h)},n.xor=function(d){for(var o=Math.max(this.g.length,d.g.length),l=[],c=0;c<o;c++)l[c]=this.i(c)^d.i(c);return new a(l,this.h^d.h)};function Ut(d){for(var o=d.g.length+1,l=[],c=0;c<o;c++)l[c]=d.i(c)<<1|d.i(c-1)>>>31;return new a(l,d.h)}function he(d,o){var l=o>>5;o%=32;for(var c=d.g.length-l,h=[],f=0;f<c;f++)h[f]=0<o?d.i(f+l)>>>o|d.i(f+l+1)<<32-o:d.i(f+l);return new a(h,d.h)}r.prototype.digest=r.prototype.v,r.prototype.reset=r.prototype.s,r.prototype.update=r.prototype.u,a.prototype.add=a.prototype.add,a.prototype.multiply=a.prototype.j,a.prototype.modulo=a.prototype.A,a.prototype.compare=a.prototype.l,a.prototype.toNumber=a.prototype.m,a.prototype.toString=a.prototype.toString,a.prototype.getBits=a.prototype.i,a.fromNumber=g,a.fromString=y,On=a}).apply(typeof en!="undefined"?en:typeof self!="undefined"?self:typeof window!="undefined"?window:{});const tn="4.8.0";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class M{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}}M.UNAUTHENTICATED=new M(null),M.GOOGLE_CREDENTIALS=new M("google-credentials-uid"),M.FIRST_PARTY=new M("first-party-uid"),M.MOCK_USER=new M("mock-user");/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let _e="11.10.0";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const me=new Rn("@firebase/firestore");function qe(n,...e){if(me.logLevel<=A.DEBUG){const t=e.map(Ct);me.debug(`Firestore (${_e}): ${n}`,...t)}}function Rt(n,...e){if(me.logLevel<=A.ERROR){const t=e.map(Ct);me.error(`Firestore (${_e}): ${n}`,...t)}}function Fn(n,...e){if(me.logLevel<=A.WARN){const t=e.map(Ct);me.warn(`Firestore (${_e}): ${n}`,...t)}}function Ct(n){if(typeof n=="string")return n;try{/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/return(function(t){return JSON.stringify(t)})(n)}catch{return n}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function P(n,e,t){let r="Unexpected state";typeof e=="string"?r=e:t=e,xn(n,r,t)}function xn(n,e,t){let r=`FIRESTORE (${_e}) INTERNAL ASSERTION FAILED: ${e} (ID: ${n.toString(16)})`;if(t!==void 0)try{r+=" CONTEXT: "+JSON.stringify(t)}catch{r+=" CONTEXT: "+t}throw Rt(r),new Error(r)}function $(n,e,t,r){let i="Unexpected state";typeof t=="string"?i=t:r=t,n||xn(e,i,r)}function ke(n,e){return n}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const nn="ok",ns="cancelled",be="unknown",b="invalid-argument",rs="deadline-exceeded",is="not-found",ss="permission-denied",yt="unauthenticated",os="resource-exhausted",oe="failed-precondition",as="aborted",us="out-of-range",Mn="unimplemented",ls="internal",cs="unavailable";class v extends ge{constructor(e,t){super(e,t),this.code=e,this.message=t,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Bn{constructor(e,t){this.user=t,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}}class hs{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,t){e.enqueueRetryable((()=>t(M.UNAUTHENTICATED)))}shutdown(){}}class ds{constructor(e){this.token=e,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(e,t){this.changeListener=t,e.enqueueRetryable((()=>t(this.token.user)))}shutdown(){this.changeListener=null}}class fs{constructor(e){this.auth=null,e.onInit((t=>{this.auth=t}))}getToken(){return this.auth?this.auth.getToken().then((e=>e?($(typeof e.accessToken=="string",42297,{t:e}),new Bn(e.accessToken,new M(this.auth.getUid()))):null)):Promise.resolve(null)}invalidateToken(){}start(e,t){}shutdown(){}}class ps{constructor(e,t,r){this.i=e,this.o=t,this.u=r,this.type="FirstParty",this.user=M.FIRST_PARTY,this.l=new Map}h(){return this.u?this.u():null}get headers(){this.l.set("X-Goog-AuthUser",this.i);const e=this.h();return e&&this.l.set("Authorization",e),this.o&&this.l.set("X-Goog-Iam-Authorization-Token",this.o),this.l}}class ms{constructor(e,t,r){this.i=e,this.o=t,this.u=r}getToken(){return Promise.resolve(new ps(this.i,this.o,this.u))}start(e,t){e.enqueueRetryable((()=>t(M.FIRST_PARTY)))}shutdown(){}invalidateToken(){}}class rn{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}}class gs{constructor(e,t){this.m=t,this.appCheck=null,this.T=null,Bi(e)&&e.settings.appCheckToken&&(this.T=e.settings.appCheckToken),t.onInit((r=>{this.appCheck=r}))}getToken(){return this.T?Promise.resolve(new rn(this.T)):this.appCheck?this.appCheck.getToken().then((e=>e?($(typeof e.token=="string",3470,{tokenResult:e}),new rn(e.token)):null)):Promise.resolve(null)}invalidateToken(){}start(e,t){}shutdown(){}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class _s{constructor(e,t,r,i,s,a,p,m,g,y){this.databaseId=e,this.appId=t,this.persistenceKey=r,this.host=i,this.ssl=s,this.forceLongPolling=a,this.autoDetectLongPolling=p,this.longPollingOptions=m,this.useFetchStreams=g,this.isUsingEmulator=y}}const vt="(default)";class Ve{constructor(e,t){this.projectId=e,this.database=t||vt}static empty(){return new Ve("","")}get isDefaultDatabase(){return this.database===vt}isEqual(e){return e instanceof Ve&&e.projectId===this.projectId&&e.database===this.database}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ys(n){const e=typeof self!="undefined"&&(self.crypto||self.msCrypto),t=new Uint8Array(n);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(t);else for(let r=0;r<n;r++)t[r]=Math.floor(256*Math.random());return t}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class vs{static newId(){const e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",t=62*Math.floor(4.129032258064516);let r="";for(;r.length<20;){const i=ys(40);for(let s=0;s<i.length;++s)r.length<20&&i[s]<t&&(r+=e.charAt(i[s]%62))}return r}}function V(n,e){return n<e?-1:n>e?1:0}function Et(n,e){let t=0;for(;t<n.length&&t<e.length;){const r=n.codePointAt(t),i=e.codePointAt(t);if(r!==i){if(r<128&&i<128)return V(r,i);{const s=new TextEncoder,a=Es(s.encode(sn(n,t)),s.encode(sn(e,t)));return a!==0?a:V(r,i)}}t+=r>65535?2:1}return V(n.length,e.length)}function sn(n,e){return n.codePointAt(e)>65535?n.substring(e,e+2):n.substring(e,e+1)}function Es(n,e){for(let t=0;t<n.length&&t<e.length;++t)if(n[t]!==e[t])return V(n[t],e[t]);return V(n.length,e.length)}function Ln(n,e,t){return n.length===e.length&&n.every(((r,i)=>t(r,e[i])))}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const on="__name__";class z{constructor(e,t,r){t===void 0?t=0:t>e.length&&P(637,{offset:t,range:e.length}),r===void 0?r=e.length-t:r>e.length-t&&P(1746,{length:r,range:e.length-t}),this.segments=e,this.offset=t,this.len=r}get length(){return this.len}isEqual(e){return z.comparator(this,e)===0}child(e){const t=this.segments.slice(this.offset,this.limit());return e instanceof z?e.forEach((r=>{t.push(r)})):t.push(e),this.construct(t)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}forEach(e){for(let t=this.offset,r=this.limit();t<r;t++)e(this.segments[t])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,t){const r=Math.min(e.length,t.length);for(let i=0;i<r;i++){const s=z.compareSegments(e.get(i),t.get(i));if(s!==0)return s}return V(e.length,t.length)}static compareSegments(e,t){const r=z.isNumericId(e),i=z.isNumericId(t);return r&&!i?-1:!r&&i?1:r&&i?z.extractNumericId(e).compare(z.extractNumericId(t)):Et(e,t)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return On.fromString(e.substring(4,e.length-2))}}class D extends z{construct(e,t,r){return new D(e,t,r)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){const t=[];for(const r of e){if(r.indexOf("//")>=0)throw new v(b,`Invalid segment (${r}). Paths must not contain // in them.`);t.push(...r.split("/").filter((i=>i.length>0)))}return new D(t)}static emptyPath(){return new D([])}}const bs=/^[_a-zA-Z][_a-zA-Z0-9]*$/;class B extends z{construct(e,t,r){return new B(e,t,r)}static isValidIdentifier(e){return bs.test(e)}canonicalString(){return this.toArray().map((e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),B.isValidIdentifier(e)||(e="`"+e+"`"),e))).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===on}static keyField(){return new B([on])}static fromServerFormat(e){const t=[];let r="",i=0;const s=()=>{if(r.length===0)throw new v(b,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);t.push(r),r=""};let a=!1;for(;i<e.length;){const p=e[i];if(p==="\\"){if(i+1===e.length)throw new v(b,"Path has trailing escape character: "+e);const m=e[i+1];if(m!=="\\"&&m!=="."&&m!=="`")throw new v(b,"Path has invalid escape sequence: "+e);r+=m,i+=2}else p==="`"?(a=!a,i++):p!=="."||a?(r+=p,i++):(s(),i++)}if(s(),a)throw new v(b,"Unterminated ` in path: "+e);return new B(t)}static emptyPath(){return new B([])}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class x{constructor(e){this.path=e}static fromPath(e){return new x(D.fromString(e))}static fromName(e){return new x(D.fromString(e).popFirst(5))}static empty(){return new x(D.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&D.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,t){return D.comparator(e.path,t.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new x(new D(e.slice()))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function $n(n,e,t){if(!t)throw new v(b,`Function ${n}() cannot be called with an empty ${e}.`)}function an(n){if(!x.isDocumentKey(n))throw new v(b,`Invalid document reference. Document references must have an even number of segments, but ${n} has ${n.length}.`)}function un(n){if(x.isDocumentKey(n))throw new v(b,`Invalid collection reference. Collection references must have an odd number of segments, but ${n} has ${n.length}.`)}function Un(n){return typeof n=="object"&&n!==null&&(Object.getPrototypeOf(n)===Object.prototype||Object.getPrototypeOf(n)===null)}function Dt(n){if(n===void 0)return"undefined";if(n===null)return"null";if(typeof n=="string")return n.length>20&&(n=`${n.substring(0,20)}...`),JSON.stringify(n);if(typeof n=="number"||typeof n=="boolean")return""+n;if(typeof n=="object"){if(n instanceof Array)return"an array";{const e=(function(r){return r.constructor?r.constructor.name:null})(n);return e?`a custom ${e} object`:"an object"}}return typeof n=="function"?"a function":P(12329,{type:typeof n})}function ye(n,e){if("_delegate"in n&&(n=n._delegate),!(n instanceof e)){if(e.name===n.constructor.name)throw new v(b,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{const t=Dt(n);throw new v(b,`Expected type '${e.name}', but it was: ${t}`)}}return n}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function jn(n){const e={};return n.timeoutSeconds!==void 0&&(e.timeoutSeconds=n.timeoutSeconds),e}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Le=null;function ws(){return Le===null?Le=(function(){return 268435456+Math.round(2147483648*Math.random())})():Le++,"0x"+Le.toString(16)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Is(n){return n==null}function We(n){return n===0&&1/n==-1/0}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ct="RestConnection",Ts={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"};class As{get P(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;const t=e.ssl?"https":"http",r=encodeURIComponent(this.databaseId.projectId),i=encodeURIComponent(this.databaseId.database);this.A=t+"://"+e.host,this.R=`projects/${r}/databases/${i}`,this.V=this.databaseId.database===vt?`project_id=${r}`:`project_id=${r}&database_id=${i}`}I(e,t,r,i,s){const a=ws(),p=this.p(e,t.toUriEncodedString());qe(ct,`Sending RPC '${e}' ${a}:`,p,r);const m={"google-cloud-resource-prefix":this.R,"x-goog-request-params":this.V};this.v(m,i,s);const{host:g}=new URL(p),y=Vt(g);return this.F(e,p,m,r,y).then((E=>(qe(ct,`Received RPC '${e}' ${a}: `,E),E)),(E=>{throw Fn(ct,`RPC '${e}' ${a} failed with error: `,E,"url: ",p,"request:",r),E}))}D(e,t,r,i,s,a){return this.I(e,t,r,i,s)}v(e,t,r){e["X-Goog-Api-Client"]=(function(){return"gl-js/ fire/"+_e})(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),t&&t.headers.forEach(((i,s)=>e[s]=i)),r&&r.headers.forEach(((i,s)=>e[s]=i))}p(e,t){const r=Ts[e];return`${this.A}/v1/${t}:${r}`}terminate(){}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ln,w;function cn(n){if(n===void 0)return Rt("RPC_ERROR","HTTP error has no status"),be;switch(n){case 200:return nn;case 400:return oe;case 401:return yt;case 403:return ss;case 404:return is;case 409:return as;case 416:return us;case 429:return os;case 499:return ns;case 500:return be;case 501:return Mn;case 503:return cs;case 504:return rs;default:return n>=200&&n<300?nn:n>=400&&n<500?oe:n>=500&&n<600?ls:be}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */(w=ln||(ln={}))[w.OK=0]="OK",w[w.CANCELLED=1]="CANCELLED",w[w.UNKNOWN=2]="UNKNOWN",w[w.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",w[w.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",w[w.NOT_FOUND=5]="NOT_FOUND",w[w.ALREADY_EXISTS=6]="ALREADY_EXISTS",w[w.PERMISSION_DENIED=7]="PERMISSION_DENIED",w[w.UNAUTHENTICATED=16]="UNAUTHENTICATED",w[w.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",w[w.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",w[w.ABORTED=10]="ABORTED",w[w.OUT_OF_RANGE=11]="OUT_OF_RANGE",w[w.UNIMPLEMENTED=12]="UNIMPLEMENTED",w[w.INTERNAL=13]="INTERNAL",w[w.UNAVAILABLE=14]="UNAVAILABLE",w[w.DATA_LOSS=15]="DATA_LOSS";class Ss extends As{S(e,t){throw new Error("Not supported by FetchConnection")}async F(e,t,r,i,s){var a;const p=JSON.stringify(i);let m;try{const g={method:"POST",headers:r,body:p};s&&(g.credentials="include"),m=await fetch(t,g)}catch(g){const y=g;throw new v(cn(y.status),"Request failed with error: "+y.statusText)}if(!m.ok){let g=await m.json();Array.isArray(g)&&(g=g[0]);const y=(a=g==null?void 0:g.error)===null||a===void 0?void 0:a.message;throw new v(cn(m.status),`Request failed with error: ${y!=null?y:m.statusText}`)}return m.json()}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function hn(n){let e=0;for(const t in n)Object.prototype.hasOwnProperty.call(n,t)&&e++;return e}function Ne(n,e){for(const t in n)Object.prototype.hasOwnProperty.call(n,t)&&e(t,n[t])}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Vs extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Z{constructor(e){this.binaryString=e}static fromBase64String(e){const t=(function(i){try{return atob(i)}catch(s){throw typeof DOMException!="undefined"&&s instanceof DOMException?new Vs("Invalid base64 string: "+s):s}})(e);return new Z(t)}static fromUint8Array(e){const t=(function(i){let s="";for(let a=0;a<i.length;++a)s+=String.fromCharCode(i[a]);return s})(e);return new Z(t)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return(function(t){return btoa(t)})(this.binaryString)}toUint8Array(){return(function(t){const r=new Uint8Array(t.length);for(let i=0;i<t.length;i++)r[i]=t.charCodeAt(i);return r})(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return V(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}}Z.EMPTY_BYTE_STRING=new Z("");const Ps=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function ae(n){if($(!!n,39018),typeof n=="string"){let e=0;const t=Ps.exec(n);if($(!!t,46558,{timestamp:n}),t[1]){let i=t[1];i=(i+"000000000").substr(0,9),e=Number(i)}const r=new Date(n);return{seconds:Math.floor(r.getTime()/1e3),nanos:e}}return{seconds:C(n.seconds),nanos:C(n.nanos)}}function C(n){return typeof n=="number"?n:typeof n=="string"?Number(n):0}function Pe(n){return typeof n=="string"?Z.fromBase64String(n):Z.fromUint8Array(n)}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function j(n,e){const t={typeString:n};return e&&(t.value=e),t}function Oe(n,e){if(!Un(n))throw new v(b,"JSON must be an object");let t;for(const r in e)if(e[r]){const i=e[r].typeString,s="value"in e[r]?{value:e[r].value}:void 0;if(!(r in n)){t=`JSON missing required field: '${r}'`;break}const a=n[r];if(i&&typeof a!==i){t=`JSON field '${r}' must be a ${i}.`;break}if(s!==void 0&&a!==s.value){t=`Expected '${r}' field to equal '${s.value}'`;break}}if(t)throw new v(b,t);return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const dn=-62135596800,fn=1e6;class N{static now(){return N.fromMillis(Date.now())}static fromDate(e){return N.fromMillis(e.getTime())}static fromMillis(e){const t=Math.floor(e/1e3),r=Math.floor((e-1e3*t)*fn);return new N(t,r)}constructor(e,t){if(this.seconds=e,this.nanoseconds=t,t<0)throw new v(b,"Timestamp nanoseconds out of range: "+t);if(t>=1e9)throw new v(b,"Timestamp nanoseconds out of range: "+t);if(e<dn)throw new v(b,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new v(b,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/fn}_compareTo(e){return this.seconds===e.seconds?V(this.nanoseconds,e.nanoseconds):V(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:N._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(Oe(e,N._jsonSchema))return new N(e.seconds,e.nanoseconds)}valueOf(){const e=this.seconds-dn;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}}N._jsonSchemaVersion="firestore/timestamp/1.0",N._jsonSchema={type:j("string",N._jsonSchemaVersion),seconds:j("number"),nanoseconds:j("number")};function zn(n){var e,t;return((t=(((e=n==null?void 0:n.mapValue)===null||e===void 0?void 0:e.fields)||{}).__type__)===null||t===void 0?void 0:t.stringValue)==="server_timestamp"}function Hn(n){const e=n.mapValue.fields.__previous_value__;return zn(e)?Hn(e):e}function Re(n){const e=ae(n.mapValue.fields.__local_write_time__.timestampValue);return new N(e.seconds,e.nanos)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const qn="__type__",Rs="__max__",$e={},Wn="__vector__",Ge="value";function ue(n){return"nullValue"in n?0:"booleanValue"in n?1:"integerValue"in n||"doubleValue"in n?2:"timestampValue"in n?3:"stringValue"in n?5:"bytesValue"in n?6:"referenceValue"in n?7:"geoPointValue"in n?8:"arrayValue"in n?9:"mapValue"in n?zn(n)?4:(function(t){return(((t.mapValue||{}).fields||{}).__type__||{}).stringValue===Rs})(n)?9007199254740991:(function(t){var r,i;return((i=(((r=t==null?void 0:t.mapValue)===null||r===void 0?void 0:r.fields)||{})[qn])===null||i===void 0?void 0:i.stringValue)===Wn})(n)?10:11:P(28295,{value:n})}function Ke(n,e){if(n===e)return!0;const t=ue(n);if(t!==ue(e))return!1;switch(t){case 0:case 9007199254740991:return!0;case 1:return n.booleanValue===e.booleanValue;case 4:return Re(n).isEqual(Re(e));case 3:return(function(i,s){if(typeof i.timestampValue=="string"&&typeof s.timestampValue=="string"&&i.timestampValue.length===s.timestampValue.length)return i.timestampValue===s.timestampValue;const a=ae(i.timestampValue),p=ae(s.timestampValue);return a.seconds===p.seconds&&a.nanos===p.nanos})(n,e);case 5:return n.stringValue===e.stringValue;case 6:return(function(i,s){return Pe(i.bytesValue).isEqual(Pe(s.bytesValue))})(n,e);case 7:return n.referenceValue===e.referenceValue;case 8:return(function(i,s){return C(i.geoPointValue.latitude)===C(s.geoPointValue.latitude)&&C(i.geoPointValue.longitude)===C(s.geoPointValue.longitude)})(n,e);case 2:return(function(i,s){if("integerValue"in i&&"integerValue"in s)return C(i.integerValue)===C(s.integerValue);if("doubleValue"in i&&"doubleValue"in s){const a=C(i.doubleValue),p=C(s.doubleValue);return a===p?We(a)===We(p):isNaN(a)&&isNaN(p)}return!1})(n,e);case 9:return Ln(n.arrayValue.values||[],e.arrayValue.values||[],Ke);case 10:case 11:return(function(i,s){const a=i.mapValue.fields||{},p=s.mapValue.fields||{};if(hn(a)!==hn(p))return!1;for(const m in a)if(a.hasOwnProperty(m)&&(p[m]===void 0||!Ke(a[m],p[m])))return!1;return!0})(n,e);default:return P(52216,{left:n})}}function Ce(n,e){return(n.values||[]).find((t=>Ke(t,e)))!==void 0}function Je(n,e){if(n===e)return 0;const t=ue(n),r=ue(e);if(t!==r)return V(t,r);switch(t){case 0:case 9007199254740991:return 0;case 1:return V(n.booleanValue,e.booleanValue);case 2:return(function(s,a){const p=C(s.integerValue||s.doubleValue),m=C(a.integerValue||a.doubleValue);return p<m?-1:p>m?1:p===m?0:isNaN(p)?isNaN(m)?0:-1:1})(n,e);case 3:return pn(n.timestampValue,e.timestampValue);case 4:return pn(Re(n),Re(e));case 5:return Et(n.stringValue,e.stringValue);case 6:return(function(s,a){const p=Pe(s),m=Pe(a);return p.compareTo(m)})(n.bytesValue,e.bytesValue);case 7:return(function(s,a){const p=s.split("/"),m=a.split("/");for(let g=0;g<p.length&&g<m.length;g++){const y=V(p[g],m[g]);if(y!==0)return y}return V(p.length,m.length)})(n.referenceValue,e.referenceValue);case 8:return(function(s,a){const p=V(C(s.latitude),C(a.latitude));return p!==0?p:V(C(s.longitude),C(a.longitude))})(n.geoPointValue,e.geoPointValue);case 9:return mn(n.arrayValue,e.arrayValue);case 10:return(function(s,a){var p,m,g,y;const E=s.fields||{},_=a.fields||{},I=(p=E[Ge])===null||p===void 0?void 0:p.arrayValue,T=(m=_[Ge])===null||m===void 0?void 0:m.arrayValue,R=V(((g=I==null?void 0:I.values)===null||g===void 0?void 0:g.length)||0,((y=T==null?void 0:T.values)===null||y===void 0?void 0:y.length)||0);return R!==0?R:mn(I,T)})(n.mapValue,e.mapValue);case 11:return(function(s,a){if(s===$e&&a===$e)return 0;if(s===$e)return 1;if(a===$e)return-1;const p=s.fields||{},m=Object.keys(p),g=a.fields||{},y=Object.keys(g);m.sort(),y.sort();for(let E=0;E<m.length&&E<y.length;++E){const _=Et(m[E],y[E]);if(_!==0)return _;const I=Je(p[m[E]],g[y[E]]);if(I!==0)return I}return V(m.length,y.length)})(n.mapValue,e.mapValue);default:throw P(23264,{C:t})}}function pn(n,e){if(typeof n=="string"&&typeof e=="string"&&n.length===e.length)return V(n,e);const t=ae(n),r=ae(e),i=V(t.seconds,r.seconds);return i!==0?i:V(t.nanos,r.nanos)}function mn(n,e){const t=n.values||[],r=e.values||[];for(let i=0;i<t.length&&i<r.length;++i){const s=Je(t[i],r[i]);if(s)return s}return V(t.length,r.length)}function Gn(n){return!!n&&"arrayValue"in n}function gn(n){return!!n&&"nullValue"in n}function _n(n){return!!n&&"doubleValue"in n&&isNaN(Number(n.doubleValue))}function ht(n){return!!n&&"mapValue"in n}function we(n){if(n.geoPointValue)return{geoPointValue:Object.assign({},n.geoPointValue)};if(n.timestampValue&&typeof n.timestampValue=="object")return{timestampValue:Object.assign({},n.timestampValue)};if(n.mapValue){const e={mapValue:{fields:{}}};return Ne(n.mapValue.fields,((t,r)=>e.mapValue.fields[t]=we(r))),e}if(n.arrayValue){const e={arrayValue:{values:[]}};for(let t=0;t<(n.arrayValue.values||[]).length;++t)e.arrayValue.values[t]=we(n.arrayValue.values[t]);return e}return Object.assign({},n)}class yn{constructor(e,t){this.position=e,this.inclusive=t}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Kn{}class G extends Kn{constructor(e,t,r){super(),this.field=e,this.op=t,this.value=r}static create(e,t,r){return e.isKeyField()?t==="in"||t==="not-in"?this.createKeyFieldInFilter(e,t,r):new Cs(e,t,r):t==="array-contains"?new Ns(e,r):t==="in"?new Os(e,r):t==="not-in"?new Fs(e,r):t==="array-contains-any"?new xs(e,r):new G(e,t,r)}static createKeyFieldInFilter(e,t,r){return t==="in"?new Ds(e,r):new ks(e,r)}matches(e){const t=e.data.field(this.field);return this.op==="!="?t!==null&&t.nullValue===void 0&&this.matchesComparison(Je(t,this.value)):t!==null&&ue(this.value)===ue(t)&&this.matchesComparison(Je(t,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return P(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}}class Ze extends Kn{constructor(e,t){super(),this.filters=e,this.op=t,this.N=null}static create(e,t){return new Ze(e,t)}matches(e){return(function(r){return r.op==="and"})(this)?this.filters.find((t=>!t.matches(e)))===void 0:this.filters.find((t=>t.matches(e)))!==void 0}getFlattenedFilters(){return this.N!==null||(this.N=this.filters.reduce(((e,t)=>e.concat(t.getFlattenedFilters())),[])),this.N}getFilters(){return Object.assign([],this.filters)}}class Cs extends G{constructor(e,t,r){super(e,t,r),this.key=x.fromName(r.referenceValue)}matches(e){const t=x.comparator(e.key,this.key);return this.matchesComparison(t)}}class Ds extends G{constructor(e,t){super(e,"in",t),this.keys=Jn("in",t)}matches(e){return this.keys.some((t=>t.isEqual(e.key)))}}class ks extends G{constructor(e,t){super(e,"not-in",t),this.keys=Jn("not-in",t)}matches(e){return!this.keys.some((t=>t.isEqual(e.key)))}}function Jn(n,e){var t;return(((t=e.arrayValue)===null||t===void 0?void 0:t.values)||[]).map((r=>x.fromName(r.referenceValue)))}class Ns extends G{constructor(e,t){super(e,"array-contains",t)}matches(e){const t=e.data.field(this.field);return Gn(t)&&Ce(t.arrayValue,this.value)}}class Os extends G{constructor(e,t){super(e,"in",t)}matches(e){const t=e.data.field(this.field);return t!==null&&Ce(this.value.arrayValue,t)}}class Fs extends G{constructor(e,t){super(e,"not-in",t)}matches(e){if(Ce(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;const t=e.data.field(this.field);return t!==null&&t.nullValue===void 0&&!Ce(this.value.arrayValue,t)}}class xs extends G{constructor(e,t){super(e,"array-contains-any",t)}matches(e){const t=e.data.field(this.field);return!(!Gn(t)||!t.arrayValue.values)&&t.arrayValue.values.some((r=>Ce(this.value.arrayValue,r)))}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class bt{constructor(e,t="asc"){this.field=e,this.dir=t}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class O{static fromTimestamp(e){return new O(e)}static min(){return new O(new N(0,0))}static max(){return new O(new N(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Qe{constructor(e,t){this.comparator=e,this.root=t||F.EMPTY}insert(e,t){return new Qe(this.comparator,this.root.insert(e,t,this.comparator).copy(null,null,F.BLACK,null,null))}remove(e){return new Qe(this.comparator,this.root.remove(e,this.comparator).copy(null,null,F.BLACK,null,null))}get(e){let t=this.root;for(;!t.isEmpty();){const r=this.comparator(e,t.key);if(r===0)return t.value;r<0?t=t.left:r>0&&(t=t.right)}return null}indexOf(e){let t=0,r=this.root;for(;!r.isEmpty();){const i=this.comparator(e,r.key);if(i===0)return t+r.left.size;i<0?r=r.left:(t+=r.left.size+1,r=r.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal(((t,r)=>(e(t,r),!1)))}toString(){const e=[];return this.inorderTraversal(((t,r)=>(e.push(`${t}:${r}`),!1))),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new Ue(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new Ue(this.root,e,this.comparator,!1)}getReverseIterator(){return new Ue(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new Ue(this.root,e,this.comparator,!0)}}class Ue{constructor(e,t,r,i){this.isReverse=i,this.nodeStack=[];let s=1;for(;!e.isEmpty();)if(s=t?r(e.key,t):1,t&&i&&(s*=-1),s<0)e=this.isReverse?e.left:e.right;else{if(s===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop();const t={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return t}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;const e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}}class F{constructor(e,t,r,i,s){this.key=e,this.value=t,this.color=r!=null?r:F.RED,this.left=i!=null?i:F.EMPTY,this.right=s!=null?s:F.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,t,r,i,s){return new F(e!=null?e:this.key,t!=null?t:this.value,r!=null?r:this.color,i!=null?i:this.left,s!=null?s:this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,r){let i=this;const s=r(e,i.key);return i=s<0?i.copy(null,null,null,i.left.insert(e,t,r),null):s===0?i.copy(null,t,null,null,null):i.copy(null,null,null,null,i.right.insert(e,t,r)),i.fixUp()}removeMin(){if(this.left.isEmpty())return F.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,t){let r,i=this;if(t(e,i.key)<0)i.left.isEmpty()||i.left.isRed()||i.left.left.isRed()||(i=i.moveRedLeft()),i=i.copy(null,null,null,i.left.remove(e,t),null);else{if(i.left.isRed()&&(i=i.rotateRight()),i.right.isEmpty()||i.right.isRed()||i.right.left.isRed()||(i=i.moveRedRight()),t(e,i.key)===0){if(i.right.isEmpty())return F.EMPTY;r=i.right.min(),i=i.copy(r.key,r.value,null,null,i.right.removeMin())}i=i.copy(null,null,null,null,i.right.remove(e,t))}return i.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){const e=this.copy(null,null,F.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){const e=this.copy(null,null,F.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){const e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth(){const e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw P(43730,{key:this.key,value:this.value});if(this.right.isRed())throw P(14113,{key:this.key,value:this.value});const e=this.left.check();if(e!==this.right.check())throw P(27949);return e+(this.isRed()?0:1)}}F.EMPTY=null,F.RED=!0,F.BLACK=!1;F.EMPTY=new class{constructor(){this.size=0}get key(){throw P(57766)}get value(){throw P(16141)}get color(){throw P(16727)}get left(){throw P(29726)}get right(){throw P(36894)}copy(e,t,r,i,s){return this}insert(e,t,r){return new F(e,t)}remove(e,t){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class De{constructor(e){this.comparator=e,this.data=new Qe(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal(((t,r)=>(e(t),!1)))}forEachInRange(e,t){const r=this.data.getIteratorFrom(e[0]);for(;r.hasNext();){const i=r.getNext();if(this.comparator(i.key,e[1])>=0)return;t(i.key)}}forEachWhile(e,t){let r;for(r=t!==void 0?this.data.getIteratorFrom(t):this.data.getIterator();r.hasNext();)if(!e(r.getNext().key))return}firstAfterOrEqual(e){const t=this.data.getIteratorFrom(e);return t.hasNext()?t.getNext().key:null}getIterator(){return new vn(this.data.getIterator())}getIteratorFrom(e){return new vn(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let t=this;return t.size<e.size&&(t=e,e=this),e.forEach((r=>{t=t.add(r)})),t}isEqual(e){if(!(e instanceof De)||this.size!==e.size)return!1;const t=this.data.getIterator(),r=e.data.getIterator();for(;t.hasNext();){const i=t.getNext().key,s=r.getNext().key;if(this.comparator(i,s)!==0)return!1}return!0}toArray(){const e=[];return this.forEach((t=>{e.push(t)})),e}toString(){const e=[];return this.forEach((t=>e.push(t))),"SortedSet("+e.toString()+")"}copy(e){const t=new De(this.comparator);return t.data=e,t}}class vn{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class le{constructor(e){this.fields=e,e.sort(B.comparator)}static empty(){return new le([])}unionWith(e){let t=new De(B.comparator);for(const r of this.fields)t=t.add(r);for(const r of e)t=t.add(r);return new le(t.toArray())}covers(e){for(const t of this.fields)if(t.isPrefixOf(e))return!0;return!1}isEqual(e){return Ln(this.fields,e.fields,((t,r)=>t.isEqual(r)))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class L{constructor(e){this.value=e}static empty(){return new L({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let t=this.value;for(let r=0;r<e.length-1;++r)if(t=(t.mapValue.fields||{})[e.get(r)],!ht(t))return null;return t=(t.mapValue.fields||{})[e.lastSegment()],t||null}}set(e,t){this.getFieldsMap(e.popLast())[e.lastSegment()]=we(t)}setAll(e){let t=B.emptyPath(),r={},i=[];e.forEach(((a,p)=>{if(!t.isImmediateParentOf(p)){const m=this.getFieldsMap(t);this.applyChanges(m,r,i),r={},i=[],t=p.popLast()}a?r[p.lastSegment()]=we(a):i.push(p.lastSegment())}));const s=this.getFieldsMap(t);this.applyChanges(s,r,i)}delete(e){const t=this.field(e.popLast());ht(t)&&t.mapValue.fields&&delete t.mapValue.fields[e.lastSegment()]}isEqual(e){return Ke(this.value,e.value)}getFieldsMap(e){let t=this.value;t.mapValue.fields||(t.mapValue={fields:{}});for(let r=0;r<e.length;++r){let i=t.mapValue.fields[e.get(r)];ht(i)&&i.mapValue.fields||(i={mapValue:{fields:{}}},t.mapValue.fields[e.get(r)]=i),t=i}return t.mapValue.fields}applyChanges(e,t,r){Ne(t,((i,s)=>e[i]=s));for(const i of r)delete e[i]}clone(){return new L(we(this.value))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class H{constructor(e,t,r,i,s,a,p){this.key=e,this.documentType=t,this.version=r,this.readTime=i,this.createTime=s,this.data=a,this.documentState=p}static newInvalidDocument(e){return new H(e,0,O.min(),O.min(),O.min(),L.empty(),0)}static newFoundDocument(e,t,r,i){return new H(e,1,t,O.min(),r,i,0)}static newNoDocument(e,t){return new H(e,2,t,O.min(),O.min(),L.empty(),0)}static newUnknownDocument(e,t){return new H(e,3,t,O.min(),O.min(),L.empty(),2)}convertToFoundDocument(e,t){return!this.createTime.isEqual(O.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=t,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=L.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=L.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=O.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof H&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new H(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ms{constructor(e,t=null,r=[],i=[],s=null,a=null,p=null){this.path=e,this.collectionGroup=t,this.orderBy=r,this.filters=i,this.limit=s,this.startAt=a,this.endAt=p,this.O=null}}function En(n,e=null,t=[],r=[],i=null,s=null,a=null){return new Ms(n,e,t,r,i,s,a)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Bs{constructor(e,t=null,r=[],i=[],s=null,a="F",p=null,m=null){this.path=e,this.collectionGroup=t,this.explicitOrderBy=r,this.filters=i,this.limit=s,this.limitType=a,this.startAt=p,this.endAt=m,this.q=null,this.B=null,this.$=null,this.startAt,this.endAt}}function Ls(n){const e=ke(n);if(e.q===null){e.q=[];const t=new Set;for(const s of e.explicitOrderBy)e.q.push(s),t.add(s.field.canonicalString());const r=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(a){let p=new De(B.comparator);return a.filters.forEach((m=>{m.getFlattenedFilters().forEach((g=>{g.isInequality()&&(p=p.add(g.field))}))})),p})(e).forEach((s=>{t.has(s.canonicalString())||s.isKeyField()||e.q.push(new bt(s,r))})),t.has(B.keyField().canonicalString())||e.q.push(new bt(B.keyField(),r))}return e.q}function $s(n){const e=ke(n);return e.B||(e.B=Us(e,Ls(n))),e.B}function Us(n,e){if(n.limitType==="F")return En(n.path,n.collectionGroup,e,n.filters,n.limit,n.startAt,n.endAt);{e=e.map((i=>{const s=i.dir==="desc"?"asc":"desc";return new bt(i.field,s)}));const t=n.endAt?new yn(n.endAt.position,n.endAt.inclusive):null,r=n.startAt?new yn(n.startAt.position,n.startAt.inclusive):null;return En(n.path,n.collectionGroup,e,n.filters,n.limit,t,r)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Qn(n,e){if(n.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:We(e)?"-0":e}}function js(n,e){return(function(r){return typeof r=="number"&&Number.isInteger(r)&&!We(r)&&r<=Number.MAX_SAFE_INTEGER&&r>=Number.MIN_SAFE_INTEGER})(e)?(function(r){return{integerValue:""+r}})(e):Qn(n,e)}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class et{constructor(){this._=void 0}}class zs extends et{}class Yn extends et{constructor(e){super(),this.elements=e}}class Xn extends et{constructor(e){super(),this.elements=e}}class Hs extends et{constructor(e,t){super(),this.serializer=e,this.k=t}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Zn{constructor(e,t){this.field=e,this.transform=t}}class Q{constructor(e,t){this.updateTime=e,this.exists=t}static none(){return new Q}static exists(e){return new Q(void 0,e)}static updateTime(e){return new Q(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}}class tt{}class er extends tt{constructor(e,t,r,i=[]){super(),this.key=e,this.value=t,this.precondition=r,this.fieldTransforms=i,this.type=0}getFieldMask(){return null}}class kt extends tt{constructor(e,t,r,i,s=[]){super(),this.key=e,this.data=t,this.fieldMask=r,this.precondition=i,this.fieldTransforms=s,this.type=1}getFieldMask(){return this.fieldMask}}class Nt extends tt{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}}class qs extends tt{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ws={asc:"ASCENDING",desc:"DESCENDING"},Gs={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},Ks={and:"AND",or:"OR"};class Js{constructor(e,t){this.databaseId=e,this.useProto3Json=t}}function wt(n,e){return n.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function Qs(n,e){return n.useProto3Json?e.toBase64():e.toUint8Array()}function Ys(n,e){return wt(n,e.toTimestamp())}function Ie(n){return $(!!n,49232),O.fromTimestamp((function(t){const r=ae(t);return new N(r.seconds,r.nanos)})(n))}function Ot(n,e){return It(n,e).canonicalString()}function It(n,e){const t=(function(i){return new D(["projects",i.projectId,"databases",i.database])})(n).child("documents");return e===void 0?t:t.child(e)}function Ye(n,e){return Ot(n.databaseId,e.path)}function Tt(n,e){const t=(function(i){const s=D.fromString(i);return $(nr(s),10190,{key:s.toString()}),s})(e);if(t.get(1)!==n.databaseId.projectId)throw new v(b,"Tried to deserialize key from different project: "+t.get(1)+" vs "+n.databaseId.projectId);if(t.get(3)!==n.databaseId.database)throw new v(b,"Tried to deserialize key from different database: "+t.get(3)+" vs "+n.databaseId.database);return new x((function(i){return $(i.length>4&&i.get(4)==="documents",29091,{key:i.toString()}),i.popFirst(5)})(t))}function bn(n,e,t){return{name:Ye(n,e),fields:t.value.mapValue.fields}}function Xs(n,e){return"found"in e?(function(r,i){$(!!i.found,43571),i.found.name,i.found.updateTime;const s=Tt(r,i.found.name),a=Ie(i.found.updateTime),p=i.found.createTime?Ie(i.found.createTime):O.min(),m=new L({mapValue:{fields:i.found.fields}});return H.newFoundDocument(s,a,p,m)})(n,e):"missing"in e?(function(r,i){$(!!i.missing,3894),$(!!i.readTime,22933);const s=Tt(r,i.missing),a=Ie(i.readTime);return H.newNoDocument(s,a)})(n,e):P(7234,{result:e})}function Zs(n,e){let t;if(e instanceof er)t={update:bn(n,e.key,e.value)};else if(e instanceof Nt)t={delete:Ye(n,e.key)};else if(e instanceof kt)t={update:bn(n,e.key,e.data),updateMask:io(e.fieldMask)};else{if(!(e instanceof qs))return P(16599,{L:e.type});t={verify:Ye(n,e.key)}}return e.fieldTransforms.length>0&&(t.updateTransforms=e.fieldTransforms.map((r=>(function(s,a){const p=a.transform;if(p instanceof zs)return{fieldPath:a.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(p instanceof Yn)return{fieldPath:a.field.canonicalString(),appendMissingElements:{values:p.elements}};if(p instanceof Xn)return{fieldPath:a.field.canonicalString(),removeAllFromArray:{values:p.elements}};if(p instanceof Hs)return{fieldPath:a.field.canonicalString(),increment:p.k};throw P(20930,{transform:a.transform})})(0,r)))),e.precondition.isNone||(t.currentDocument=(function(i,s){return s.updateTime!==void 0?{updateTime:Ys(i,s.updateTime)}:s.exists!==void 0?{exists:s.exists}:P(27497)})(n,e.precondition)),t}function eo(n,e){const t={structuredQuery:{}},r=e.path;let i;e.collectionGroup!==null?(i=r,t.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(i=r.popLast(),t.structuredQuery.from=[{collectionId:r.lastSegment()}]),t.parent=(function(g,y){return Ot(g.databaseId,y)})(n,i);const s=(function(g){if(g.length!==0)return tr(Ze.create(g,"and"))})(e.filters);s&&(t.structuredQuery.where=s);const a=(function(g){if(g.length!==0)return g.map((y=>(function(_){return{field:de(_.field),direction:to(_.dir)}})(y)))})(e.orderBy);a&&(t.structuredQuery.orderBy=a);const p=(function(g,y){return g.useProto3Json||Is(y)?y:{value:y}})(n,e.limit);return p!==null&&(t.structuredQuery.limit=p),e.startAt&&(t.structuredQuery.startAt=(function(g){return{before:g.inclusive,values:g.position}})(e.startAt)),e.endAt&&(t.structuredQuery.endAt=(function(g){return{before:!g.inclusive,values:g.position}})(e.endAt)),{M:t,parent:i}}function to(n){return Ws[n]}function no(n){return Gs[n]}function ro(n){return Ks[n]}function de(n){return{fieldPath:n.canonicalString()}}function tr(n){return n instanceof G?(function(t){if(t.op==="=="){if(_n(t.value))return{unaryFilter:{field:de(t.field),op:"IS_NAN"}};if(gn(t.value))return{unaryFilter:{field:de(t.field),op:"IS_NULL"}}}else if(t.op==="!="){if(_n(t.value))return{unaryFilter:{field:de(t.field),op:"IS_NOT_NAN"}};if(gn(t.value))return{unaryFilter:{field:de(t.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:de(t.field),op:no(t.op),value:t.value}}})(n):n instanceof Ze?(function(t){const r=t.getFilters().map((i=>tr(i)));return r.length===1?r[0]:{compositeFilter:{op:ro(t.op),filters:r}}})(n):P(54877,{filter:n})}function io(n){const e=[];return n.fields.forEach((t=>e.push(t.canonicalString()))),{fieldPaths:e}}function nr(n){return n.length>=4&&n.get(0)==="projects"&&n.get(2)==="databases"}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ft(n){return new Js(n,!0)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class so{}class oo extends so{constructor(e,t,r,i){super(),this.authCredentials=e,this.appCheckCredentials=t,this.connection=r,this.serializer=i,this.et=!1}rt(){if(this.et)throw new v(oe,"The client has already been terminated.")}I(e,t,r,i){return this.rt(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([s,a])=>this.connection.I(e,It(t,r),i,s,a))).catch((s=>{throw s.name==="FirebaseError"?(s.code===yt&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),s):new v(be,s.toString())}))}D(e,t,r,i,s){return this.rt(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([a,p])=>this.connection.D(e,It(t,r),i,a,p,s))).catch((a=>{throw a.name==="FirebaseError"?(a.code===yt&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),a):new v(be,a.toString())}))}terminate(){this.et=!0,this.connection.terminate()}}async function xt(n,e){const t=ke(n),r={writes:e.map((i=>Zs(t.serializer,i)))};await t.I("Commit",t.serializer.databaseId,D.emptyPath(),r)}async function ao(n,e){const t=ke(n),r={documents:e.map((p=>Ye(t.serializer,p)))},i=await t.D("BatchGetDocuments",t.serializer.databaseId,D.emptyPath(),r,e.length),s=new Map;i.forEach((p=>{const m=Xs(t.serializer,p);s.set(m.key.toString(),m)}));const a=[];return e.forEach((p=>{const m=s.get(p.toString());$(!!m,55234,{key:p}),a.push(m)})),a}async function uo(n,e){const t=ke(n),{M:r,parent:i}=eo(t.serializer,$s(e));return(await t.D("RunQuery",t.serializer.databaseId,i,{structuredQuery:r.structuredQuery})).filter((s=>!!s.document)).map((s=>(function(p,m,g){const y=Tt(p,m.name),E=Ie(m.updateTime),_=m.createTime?Ie(m.createTime):O.min(),I=new L({mapValue:{fields:m.fields}}),T=H.newFoundDocument(y,E,_,I);return g?T.setHasCommittedMutations():T})(t.serializer,s.document,void 0)))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const rr="ComponentProvider",Te=new Map;function Fe(n){if(n._terminated)throw new v(oe,"The client has already been terminated.");if(!Te.has(n)){qe(rr,"Initializing Datastore");const e=(function(s){return new Ss(s)})((function(s,a,p,m){return new _s(s,a,p,m.host,m.ssl,m.experimentalForceLongPolling,m.experimentalAutoDetectLongPolling,jn(m.experimentalLongPollingOptions),m.useFetchStreams,m.isUsingEmulator)})(n._databaseId,n.app.options.appId||"",n._persistenceKey,n._freezeSettings())),t=Ft(n._databaseId),r=(function(s,a,p,m){return new oo(s,a,p,m)})(n._authCredentials,n._appCheckCredentials,e,t);Te.set(n,r)}return Te.get(n)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const lo=1048576,ir="firestore.googleapis.com",wn=!0;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class In{constructor(e){var t,r;if(e.host===void 0){if(e.ssl!==void 0)throw new v(b,"Can't provide ssl option if host option is not set");this.host=ir,this.ssl=wn}else this.host=e.host,this.ssl=(t=e.ssl)!==null&&t!==void 0?t:wn;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e.cacheSizeBytes===void 0)this.cacheSizeBytes=41943040;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<lo)throw new v(b,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}(function(s,a,p,m){if(a===!0&&m===!0)throw new v(b,`${s} and ${p} cannot be used together.`)})("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=jn((r=e.experimentalLongPollingOptions)!==null&&r!==void 0?r:{}),(function(s){if(s.timeoutSeconds!==void 0){if(isNaN(s.timeoutSeconds))throw new v(b,`invalid long polling timeout: ${s.timeoutSeconds} (must not be NaN)`);if(s.timeoutSeconds<5)throw new v(b,`invalid long polling timeout: ${s.timeoutSeconds} (minimum allowed value is 5)`);if(s.timeoutSeconds>30)throw new v(b,`invalid long polling timeout: ${s.timeoutSeconds} (maximum allowed value is 30)`)}})(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&(function(r,i){return r.timeoutSeconds===i.timeoutSeconds})(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams}}class xe{constructor(e,t,r,i){this._authCredentials=e,this._appCheckCredentials=t,this._databaseId=r,this._app=i,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new In({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new v(oe,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new v(oe,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new In(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=(function(r){if(!r)return new hs;switch(r.type){case"firstParty":return new ms(r.sessionIndex||"0",r.iamToken||null,r.authTokenFactory||null);case"provider":return r.client;default:throw new v(b,"makeAuthCredentialsProvider failed due to invalid credential type")}})(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return(function(t){const r=Te.get(t);r&&(qe(rr,"Removing Datastore"),Te.delete(t),r.terminate())})(this),Promise.resolve()}}function No(n,e){const t=typeof n=="object"?n:zi(),r=typeof n=="string"?n:"(default)",i=Mi(t,"firestore/lite").getImmediate({identifier:r});if(!i._initialized){const s=Vr("firestore");s&&co(i,...s)}return i}function co(n,e,t,r={}){var i;n=ye(n,xe);const s=Vt(e),a=n._getSettings(),p=Object.assign(Object.assign({},a),{emulatorOptions:n._getEmulatorOptions()}),m=`${e}:${t}`;s&&(Rr(`https://${m}`),Nr("Firestore",!0)),a.host!==ir&&a.host!==m&&Fn("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used.");const g=Object.assign(Object.assign({},a),{host:m,ssl:s,emulatorOptions:r});if(!pe(g,p)&&(n._setSettings(g),r.mockUserToken)){let y,E;if(typeof r.mockUserToken=="string")y=r.mockUserToken,E=M.MOCK_USER;else{y=Cr(r.mockUserToken,(i=n._app)===null||i===void 0?void 0:i.options.projectId);const _=r.mockUserToken.sub||r.mockUserToken.user_id;if(!_)throw new v(b,"mockUserToken must contain 'sub' or 'user_id' field!");E=new M(_)}n._authCredentials=new ds(new Bn(y,E))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class nt{constructor(e,t,r){this.converter=t,this._query=r,this.type="query",this.firestore=e}withConverter(e){return new nt(this.firestore,e,this._query)}}class k{constructor(e,t,r){this.converter=t,this._key=r,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new ne(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new k(this.firestore,e,this._key)}toJSON(){return{type:k._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,t,r){if(Oe(t,k._jsonSchema))return new k(e,r||null,new x(D.fromString(t.referencePath)))}}k._jsonSchemaVersion="firestore/documentReference/1.0",k._jsonSchema={type:j("string",k._jsonSchemaVersion),referencePath:j("string")};class ne extends nt{constructor(e,t,r){super(e,t,(function(s){return new Bs(s)})(r)),this._path=r,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){const e=this._path.popLast();return e.isEmpty()?null:new k(this.firestore,null,new x(e))}withConverter(e){return new ne(this.firestore,e,this._path)}}function Oo(n,e,...t){if(n=Y(n),$n("collection","path",e),n instanceof xe){const r=D.fromString(e,...t);return un(r),new ne(n,null,r)}{if(!(n instanceof k||n instanceof ne))throw new v(b,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const r=n._path.child(D.fromString(e,...t));return un(r),new ne(n.firestore,null,r)}}function Fo(n,e,...t){if(n=Y(n),arguments.length===1&&(e=vs.newId()),$n("doc","path",e),n instanceof xe){const r=D.fromString(e,...t);return an(r),new k(n,null,new x(r))}{if(!(n instanceof k||n instanceof ne))throw new v(b,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const r=n._path.child(D.fromString(e,...t));return an(r),new k(n.firestore,n instanceof ne?n.converter:null,new x(r))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class U{constructor(e){this._byteString=e}static fromBase64String(e){try{return new U(Z.fromBase64String(e))}catch(t){throw new v(b,"Failed to construct data from Base64 string: "+t)}}static fromUint8Array(e){return new U(Z.fromUint8Array(e))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(e){return this._byteString.isEqual(e._byteString)}toJSON(){return{type:U._jsonSchemaVersion,bytes:this.toBase64()}}static fromJSON(e){if(Oe(e,U._jsonSchema))return U.fromBase64String(e.bytes)}}U._jsonSchemaVersion="firestore/bytes/1.0",U._jsonSchema={type:j("string",U._jsonSchemaVersion),bytes:j("string")};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class rt{constructor(...e){for(let t=0;t<e.length;++t)if(e[t].length===0)throw new v(b,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new B(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Me{constructor(e){this._methodName=e}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class q{constructor(e,t){if(!isFinite(e)||e<-90||e>90)throw new v(b,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(t)||t<-180||t>180)throw new v(b,"Longitude must be a number between -180 and 180, but was: "+t);this._lat=e,this._long=t}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return V(this._lat,e._lat)||V(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:q._jsonSchemaVersion}}static fromJSON(e){if(Oe(e,q._jsonSchema))return new q(e.latitude,e.longitude)}}q._jsonSchemaVersion="firestore/geoPoint/1.0",q._jsonSchema={type:j("string",q._jsonSchemaVersion),latitude:j("number"),longitude:j("number")};/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class W{constructor(e){this._values=(e||[]).map((t=>t))}toArray(){return this._values.map((e=>e))}isEqual(e){/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/return(function(r,i){if(r.length!==i.length)return!1;for(let s=0;s<r.length;++s)if(r[s]!==i[s])return!1;return!0})(this._values,e._values)}toJSON(){return{type:W._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(Oe(e,W._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every((t=>typeof t=="number")))return new W(e.vectorValues);throw new v(b,"Expected 'vectorValues' field to be a number array")}}}W._jsonSchemaVersion="firestore/vectorValue/1.0",W._jsonSchema={type:j("string",W._jsonSchemaVersion),vectorValues:j("object")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ho=/^__.*__$/;class fo{constructor(e,t,r){this.data=e,this.fieldMask=t,this.fieldTransforms=r}toMutation(e,t){return this.fieldMask!==null?new kt(e,this.data,this.fieldMask,t,this.fieldTransforms):new er(e,this.data,t,this.fieldTransforms)}}class sr{constructor(e,t,r){this.data=e,this.fieldMask=t,this.fieldTransforms=r}toMutation(e,t){return new kt(e,this.data,this.fieldMask,t,this.fieldTransforms)}}function or(n){switch(n){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw P(40011,{it:n})}}class it{constructor(e,t,r,i,s,a){this.settings=e,this.databaseId=t,this.serializer=r,this.ignoreUndefinedProperties=i,s===void 0&&this.st(),this.fieldTransforms=s||[],this.fieldMask=a||[]}get path(){return this.settings.path}get it(){return this.settings.it}ot(e){return new it(Object.assign(Object.assign({},this.settings),e),this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}ut(e){var t;const r=(t=this.path)===null||t===void 0?void 0:t.child(e),i=this.ot({path:r,_t:!1});return i.ct(e),i}lt(e){var t;const r=(t=this.path)===null||t===void 0?void 0:t.child(e),i=this.ot({path:r,_t:!1});return i.st(),i}ht(e){return this.ot({path:void 0,_t:!0})}ft(e){return Xe(e,this.settings.methodName,this.settings.dt||!1,this.path,this.settings.Et)}contains(e){return this.fieldMask.find((t=>e.isPrefixOf(t)))!==void 0||this.fieldTransforms.find((t=>e.isPrefixOf(t.field)))!==void 0}st(){if(this.path)for(let e=0;e<this.path.length;e++)this.ct(this.path.get(e))}ct(e){if(e.length===0)throw this.ft("Document fields must not be empty");if(or(this.it)&&ho.test(e))throw this.ft('Document fields cannot begin and end with "__"')}}class po{constructor(e,t,r){this.databaseId=e,this.ignoreUndefinedProperties=t,this.serializer=r||Ft(e)}Tt(e,t,r,i=!1){return new it({it:e,methodName:t,Et:r,path:B.emptyPath(),_t:!1,dt:i},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}}function ar(n){const e=n._freezeSettings(),t=Ft(n._databaseId);return new po(n._databaseId,!!e.ignoreUndefinedProperties,t)}function ur(n,e,t,r,i,s={}){const a=n.Tt(s.merge||s.mergeFields?2:0,e,t,i);Lt("Data must be an object, but it was:",a,r);const p=cr(r,a);let m,g;if(s.merge)m=new le(a.fieldMask),g=a.fieldTransforms;else if(s.mergeFields){const y=[];for(const E of s.mergeFields){const _=At(e,E,t);if(!a.contains(_))throw new v(b,`Field '${_}' is specified in your field mask but missing from your input data.`);dr(y,_)||y.push(_)}m=new le(y),g=a.fieldTransforms.filter((E=>m.covers(E.field)))}else m=null,g=a.fieldTransforms;return new fo(new L(p),m,g)}class Be extends Me{_toFieldTransform(e){if(e.it!==2)throw e.it===1?e.ft(`${this._methodName}() can only appear at the top level of your update data`):e.ft(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof Be}}function lr(n,e,t){return new it({it:3,Et:e.settings.Et,methodName:n._methodName,_t:t},e.databaseId,e.serializer,e.ignoreUndefinedProperties)}class Mt extends Me{constructor(e,t){super(e),this.Pt=t}_toFieldTransform(e){const t=lr(this,e,!0),r=this.Pt.map((s=>ve(s,t))),i=new Yn(r);return new Zn(e.path,i)}isEqual(e){return e instanceof Mt&&pe(this.Pt,e.Pt)}}class Bt extends Me{constructor(e,t){super(e),this.Pt=t}_toFieldTransform(e){const t=lr(this,e,!0),r=this.Pt.map((s=>ve(s,t))),i=new Xn(r);return new Zn(e.path,i)}isEqual(e){return e instanceof Bt&&pe(this.Pt,e.Pt)}}function mo(n,e,t,r){const i=n.Tt(1,e,t);Lt("Data must be an object, but it was:",i,r);const s=[],a=L.empty();Ne(r,((m,g)=>{const y=$t(e,m,t);g=Y(g);const E=i.lt(y);if(g instanceof Be)s.push(y);else{const _=ve(g,E);_!=null&&(s.push(y),a.set(y,_))}}));const p=new le(s);return new sr(a,p,i.fieldTransforms)}function go(n,e,t,r,i,s){const a=n.Tt(1,e,t),p=[At(e,r,t)],m=[i];if(s.length%2!=0)throw new v(b,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let _=0;_<s.length;_+=2)p.push(At(e,s[_])),m.push(s[_+1]);const g=[],y=L.empty();for(let _=p.length-1;_>=0;--_)if(!dr(g,p[_])){const I=p[_];let T=m[_];T=Y(T);const R=a.lt(I);if(T instanceof Be)g.push(I);else{const S=ve(T,R);S!=null&&(g.push(I),y.set(I,S))}}const E=new le(g);return new sr(y,E,a.fieldTransforms)}function ve(n,e){if(hr(n=Y(n)))return Lt("Unsupported field value:",e,n),cr(n,e);if(n instanceof Me)return(function(r,i){if(!or(i.it))throw i.ft(`${r._methodName}() can only be used with update() and set()`);if(!i.path)throw i.ft(`${r._methodName}() is not currently supported inside arrays`);const s=r._toFieldTransform(i);s&&i.fieldTransforms.push(s)})(n,e),null;if(n===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),n instanceof Array){if(e.settings._t&&e.it!==4)throw e.ft("Nested arrays are not supported");return(function(r,i){const s=[];let a=0;for(const p of r){let m=ve(p,i.ht(a));m==null&&(m={nullValue:"NULL_VALUE"}),s.push(m),a++}return{arrayValue:{values:s}}})(n,e)}return(function(r,i){if((r=Y(r))===null)return{nullValue:"NULL_VALUE"};if(typeof r=="number")return js(i.serializer,r);if(typeof r=="boolean")return{booleanValue:r};if(typeof r=="string")return{stringValue:r};if(r instanceof Date){const s=N.fromDate(r);return{timestampValue:wt(i.serializer,s)}}if(r instanceof N){const s=new N(r.seconds,1e3*Math.floor(r.nanoseconds/1e3));return{timestampValue:wt(i.serializer,s)}}if(r instanceof q)return{geoPointValue:{latitude:r.latitude,longitude:r.longitude}};if(r instanceof U)return{bytesValue:Qs(i.serializer,r._byteString)};if(r instanceof k){const s=i.databaseId,a=r.firestore._databaseId;if(!a.isEqual(s))throw i.ft(`Document reference is for database ${a.projectId}/${a.database} but should be for database ${s.projectId}/${s.database}`);return{referenceValue:Ot(r.firestore._databaseId||i.databaseId,r._key.path)}}if(r instanceof W)return(function(a,p){return{mapValue:{fields:{[qn]:{stringValue:Wn},[Ge]:{arrayValue:{values:a.toArray().map((g=>{if(typeof g!="number")throw p.ft("VectorValues must only contain numeric values.");return Qn(p.serializer,g)}))}}}}}})(r,i);throw i.ft(`Unsupported field value: ${Dt(r)}`)})(n,e)}function cr(n,e){const t={};return(function(i){for(const s in i)if(Object.prototype.hasOwnProperty.call(i,s))return!1;return!0})(n)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):Ne(n,((r,i)=>{const s=ve(i,e.ut(r));s!=null&&(t[r]=s)})),{mapValue:{fields:t}}}function hr(n){return!(typeof n!="object"||n===null||n instanceof Array||n instanceof Date||n instanceof N||n instanceof q||n instanceof U||n instanceof k||n instanceof Me||n instanceof W)}function Lt(n,e,t){if(!hr(t)||!Un(t)){const r=Dt(t);throw r==="an object"?e.ft(n+" a custom object"):e.ft(n+" "+r)}}function At(n,e,t){if((e=Y(e))instanceof rt)return e._internalPath;if(typeof e=="string")return $t(n,e);throw Xe("Field path arguments must be of type string or ",n,!1,void 0,t)}const _o=new RegExp("[~\\*/\\[\\]]");function $t(n,e,t){if(e.search(_o)>=0)throw Xe(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,n,!1,void 0,t);try{return new rt(...e.split("."))._internalPath}catch{throw Xe(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,n,!1,void 0,t)}}function Xe(n,e,t,r,i){const s=r&&!r.isEmpty(),a=i!==void 0;let p=`Function ${e}() called with invalid data`;t&&(p+=" (via `toFirestore()`)"),p+=". ";let m="";return(s||a)&&(m+=" (found",s&&(m+=` in field ${r}`),a&&(m+=` in document ${i}`),m+=")"),new v(b,p+n+m)}function dr(n,e){return n.some((t=>t.isEqual(e)))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class fr{constructor(e,t,r,i,s){this._firestore=e,this._userDataWriter=t,this._key=r,this._document=i,this._converter=s}get id(){return this._key.path.lastSegment()}get ref(){return new k(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){const e=new pr(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}get(e){if(this._document){const t=this._document.data.field(vo("DocumentSnapshot.get",e));if(t!==null)return this._userDataWriter.convertValue(t)}}}class pr extends fr{data(){return super.data()}}class yo{constructor(e,t){this._docs=t,this.query=e}get docs(){return[...this._docs]}get size(){return this.docs.length}get empty(){return this.docs.length===0}forEach(e,t){this._docs.forEach(e,t)}}function vo(n,e){return typeof e=="string"?$t(n,e):e instanceof rt?e._internalPath:e._delegate._internalPath}class Eo{convertValue(e,t="none"){switch(ue(e)){case 0:return null;case 1:return e.booleanValue;case 2:return C(e.integerValue||e.doubleValue);case 3:return this.convertTimestamp(e.timestampValue);case 4:return this.convertServerTimestamp(e,t);case 5:return e.stringValue;case 6:return this.convertBytes(Pe(e.bytesValue));case 7:return this.convertReference(e.referenceValue);case 8:return this.convertGeoPoint(e.geoPointValue);case 9:return this.convertArray(e.arrayValue,t);case 11:return this.convertObject(e.mapValue,t);case 10:return this.convertVectorValue(e.mapValue);default:throw P(62114,{value:e})}}convertObject(e,t){return this.convertObjectMap(e.fields,t)}convertObjectMap(e,t="none"){const r={};return Ne(e,((i,s)=>{r[i]=this.convertValue(s,t)})),r}convertVectorValue(e){var t,r,i;const s=(i=(r=(t=e.fields)===null||t===void 0?void 0:t[Ge].arrayValue)===null||r===void 0?void 0:r.values)===null||i===void 0?void 0:i.map((a=>C(a.doubleValue)));return new W(s)}convertGeoPoint(e){return new q(C(e.latitude),C(e.longitude))}convertArray(e,t){return(e.values||[]).map((r=>this.convertValue(r,t)))}convertServerTimestamp(e,t){switch(t){case"previous":const r=Hn(e);return r==null?null:this.convertValue(r,t);case"estimate":return this.convertTimestamp(Re(e));default:return null}}convertTimestamp(e){const t=ae(e);return new N(t.seconds,t.nanos)}convertDocumentKey(e,t){const r=D.fromString(e);$(nr(r),9688,{name:e});const i=new Ve(r.get(1),r.get(3)),s=new x(r.popFirst(5));return i.isEqual(t)||Rt(`Document ${s} contains a document reference within a different database (${i.projectId}/${i.database}) which is not supported. It will be treated as a reference in the current database (${t.projectId}/${t.database}) instead.`),s}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function mr(n,e,t){let r;return r=n?t&&(t.merge||t.mergeFields)?n.toFirestore(e,t):n.toFirestore(e):e,r}class gr extends Eo{constructor(e){super(),this.firestore=e}convertBytes(e){return new U(e)}convertReference(e){const t=this.convertDocumentKey(e,this.firestore._databaseId);return new k(this.firestore,null,t)}}function xo(n){const e=Fe((n=ye(n,k)).firestore),t=new gr(n.firestore);return ao(e,[n._key]).then((r=>{$(r.length===1,15618);const i=r[0];return new fr(n.firestore,t,n._key,i.isFoundDocument()?i:null,n.converter)}))}function Mo(n){(function(i){if(i.limitType==="L"&&i.explicitOrderBy.length===0)throw new v(Mn,"limitToLast() queries require specifying at least one orderBy() clause")})((n=ye(n,nt))._query);const e=Fe(n.firestore),t=new gr(n.firestore);return uo(e,n._query).then((r=>{const i=r.map((s=>new pr(n.firestore,t,s.key,s,n.converter)));return n._query.limitType==="L"&&i.reverse(),new yo(n,i)}))}function Bo(n,e,t){const r=mr((n=ye(n,k)).converter,e,t),i=ur(ar(n.firestore),"setDoc",n._key,r,n.converter!==null,t);return xt(Fe(n.firestore),[i.toMutation(n._key,Q.none())])}function Lo(n){return xt(Fe((n=ye(n,k)).firestore),[new Nt(n._key,Q.none())])}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function $o(){return new Be("deleteField")}function Uo(...n){return new Mt("arrayUnion",n)}function jo(...n){return new Bt("arrayRemove",n)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class bo{constructor(e,t){this._firestore=e,this._commitHandler=t,this._mutations=[],this._committed=!1,this._dataReader=ar(e)}set(e,t,r){this._verifyNotCommitted();const i=dt(e,this._firestore),s=mr(i.converter,t,r),a=ur(this._dataReader,"WriteBatch.set",i._key,s,i.converter!==null,r);return this._mutations.push(a.toMutation(i._key,Q.none())),this}update(e,t,r,...i){this._verifyNotCommitted();const s=dt(e,this._firestore);let a;return a=typeof(t=Y(t))=="string"||t instanceof rt?go(this._dataReader,"WriteBatch.update",s._key,t,r,i):mo(this._dataReader,"WriteBatch.update",s._key,t),this._mutations.push(a.toMutation(s._key,Q.exists(!0))),this}delete(e){this._verifyNotCommitted();const t=dt(e,this._firestore);return this._mutations=this._mutations.concat(new Nt(t._key,Q.none())),this}commit(){return this._verifyNotCommitted(),this._committed=!0,this._mutations.length>0?this._commitHandler(this._mutations):Promise.resolve()}_verifyNotCommitted(){if(this._committed)throw new v(oe,"A write batch can no longer be used after commit() has been called.")}}function dt(n,e){if((n=Y(n)).firestore!==e)throw new v(b,"Provided document reference is from a different Firestore instance.");return n}function zo(n){const e=Fe(n=ye(n,xe));return new bo(n,(t=>xt(e,t)))}(function(){(function(t){_e=t})(`${Ui}_lite`),He(new Ae("firestore/lite",((e,{instanceIdentifier:t,options:r})=>{const i=e.getProvider("app").getImmediate(),s=new xe(new fs(e.getProvider("auth-internal")),new gs(i,e.getProvider("app-check-internal")),(function(p,m){if(!Object.prototype.hasOwnProperty.apply(p.options,["projectId"]))throw new v(b,'"projectId" not provided in firebase.initializeApp.');return new Ve(p.options.projectId,m)})(i,t),i);return r&&s._setSettings(r),s}),"PUBLIC").setMultipleInstances(!0)),fe("firestore-lite",tn,""),fe("firestore-lite",tn,"esm2017")})();export{zo as A,Lo as B,Ae as C,Bo as D,Pn as E,ge as F,Mo as G,xo as H,Rn as L,Ui as S,Mi as _,Bi as a,A as b,br as c,pe as d,Co as e,Po as f,Y as g,Io as h,Vt as i,So as j,Ao as k,To as l,wo as m,He as n,Vn as o,Vo as p,Ro as q,fe as r,Do as s,ji as t,No as u,jo as v,Uo as w,$o as x,Fo as y,Oo as z};
