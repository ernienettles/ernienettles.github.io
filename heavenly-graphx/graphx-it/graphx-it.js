var Bp=Object.create;var Gu=Object.defineProperty;var Up=Object.getOwnPropertyDescriptor;var kp=Object.getOwnPropertyNames;var zp=Object.getPrototypeOf,Gp=Object.prototype.hasOwnProperty;var Vp=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(n){throw t=0,n}};var Hp=(e,t,n,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of kp(t))!Gp.call(e,s)&&s!==n&&Gu(e,s,{get:()=>t[s],enumerable:!(i=Up(t,s))||i.enumerable});return e};var ua=(e,t,n)=>(n=e!=null?Bp(zp(e)):{},Hp(t||!e||!e.__esModule?Gu(n,"default",{value:e,enumerable:!0}):n,e));var Jo=Vp((yb,xc)=>{(function(){"use strict";var e={};e.version="6.4.2.2",e.use_lines=!0,e.use_xyz=!1;var t=!1;typeof xc<"u"&&xc.exports?(xc.exports=e,t=!0):(typeof define=="function"&&define.amd&&define(e),typeof document<"u"?window.ClipperLib=e:self.ClipperLib=e);var n;if(t){var i="chrome";n="Netscape"}else{var i=navigator.userAgent.toString().toLowerCase();n=navigator.appName}var s={};i.indexOf("chrome")!=-1&&i.indexOf("chromium")==-1?s.chrome=1:s.chrome=0,i.indexOf("chromium")!=-1?s.chromium=1:s.chromium=0,i.indexOf("safari")!=-1&&i.indexOf("chrome")==-1&&i.indexOf("chromium")==-1?s.safari=1:s.safari=0,i.indexOf("firefox")!=-1?s.firefox=1:s.firefox=0,i.indexOf("firefox/17")!=-1?s.firefox17=1:s.firefox17=0,i.indexOf("firefox/15")!=-1?s.firefox15=1:s.firefox15=0,i.indexOf("firefox/3")!=-1?s.firefox3=1:s.firefox3=0,i.indexOf("opera")!=-1?s.opera=1:s.opera=0,i.indexOf("msie 10")!=-1?s.msie10=1:s.msie10=0,i.indexOf("msie 9")!=-1?s.msie9=1:s.msie9=0,i.indexOf("msie 8")!=-1?s.msie8=1:s.msie8=0,i.indexOf("msie 7")!=-1?s.msie7=1:s.msie7=0,i.indexOf("msie ")!=-1?s.msie=1:s.msie=0,e.biginteger_used=null;var r,a=0xdeadbeefcafe,c=(a&16777215)==15715070;function h(o,l,f){e.biginteger_used=1,o!=null&&(typeof o=="number"&&typeof l>"u"?this.fromInt(o):typeof o=="number"?this.fromNumber(o,l,f):l==null&&typeof o!="string"?this.fromString(o,256):this.fromString(o,l))}function u(){return new h(null,void 0,void 0)}function d(o,l,f,g,v,A){for(;--A>=0;){var L=l*this[o++]+f[g]+v;v=Math.floor(L/67108864),f[g++]=L&67108863}return v}function p(o,l,f,g,v,A){for(var L=l&32767,H=l>>15;--A>=0;){var G=this[o]&32767,ct=this[o++]>>15,Dt=H*G+ct*L;G=L*G+((Dt&32767)<<15)+f[g]+(v&1073741823),v=(G>>>30)+(Dt>>>15)+H*ct+(v>>>30),f[g++]=G&1073741823}return v}function m(o,l,f,g,v,A){for(var L=l&16383,H=l>>14;--A>=0;){var G=this[o]&16383,ct=this[o++]>>14,Dt=H*G+ct*L;G=L*G+((Dt&16383)<<14)+f[g]+v,v=(G>>28)+(Dt>>14)+H*ct,f[g++]=G&268435455}return v}c&&n=="Microsoft Internet Explorer"?(h.prototype.am=p,r=30):c&&n!="Netscape"?(h.prototype.am=d,r=26):(h.prototype.am=m,r=28),h.prototype.DB=r,h.prototype.DM=(1<<r)-1,h.prototype.DV=1<<r;var _=52;h.prototype.FV=Math.pow(2,_),h.prototype.F1=_-r,h.prototype.F2=2*r-_;var y="0123456789abcdefghijklmnopqrstuvwxyz",b=new Array,x,S;for(x=48,S=0;S<=9;++S)b[x++]=S;for(x=97,S=10;S<36;++S)b[x++]=S;for(x=65,S=10;S<36;++S)b[x++]=S;function T(o){return y.charAt(o)}function E(o,l){var f=b[o.charCodeAt(l)];return f??-1}function I(o){for(var l=this.t-1;l>=0;--l)o[l]=this[l];o.t=this.t,o.s=this.s}function D(o){this.t=1,this.s=o<0?-1:0,o>0?this[0]=o:o<-1?this[0]=o+this.DV:this.t=0}function P(o){var l=u();return l.fromInt(o),l}function M(o,l){var f;if(l==16)f=4;else if(l==8)f=3;else if(l==256)f=8;else if(l==2)f=1;else if(l==32)f=5;else if(l==4)f=2;else{this.fromRadix(o,l);return}this.t=0,this.s=0;for(var g=o.length,v=!1,A=0;--g>=0;){var L=f==8?o[g]&255:E(o,g);if(L<0){o.charAt(g)=="-"&&(v=!0);continue}v=!1,A==0?this[this.t++]=L:A+f>this.DB?(this[this.t-1]|=(L&(1<<this.DB-A)-1)<<A,this[this.t++]=L>>this.DB-A):this[this.t-1]|=L<<A,A+=f,A>=this.DB&&(A-=this.DB)}f==8&&(o[0]&128)!=0&&(this.s=-1,A>0&&(this[this.t-1]|=(1<<this.DB-A)-1<<A)),this.clamp(),v&&h.ZERO.subTo(this,this)}function w(){for(var o=this.s&this.DM;this.t>0&&this[this.t-1]==o;)--this.t}function B(o){if(this.s<0)return"-"+this.negate().toString(o);var l;if(o==16)l=4;else if(o==8)l=3;else if(o==2)l=1;else if(o==32)l=5;else if(o==4)l=2;else return this.toRadix(o);var f=(1<<l)-1,g,v=!1,A="",L=this.t,H=this.DB-L*this.DB%l;if(L-- >0)for(H<this.DB&&(g=this[L]>>H)>0&&(v=!0,A=T(g));L>=0;)H<l?(g=(this[L]&(1<<H)-1)<<l-H,g|=this[--L]>>(H+=this.DB-l)):(g=this[L]>>(H-=l)&f,H<=0&&(H+=this.DB,--L)),g>0&&(v=!0),v&&(A+=T(g));return v?A:"0"}function F(){var o=u();return h.ZERO.subTo(this,o),o}function U(){return this.s<0?this.negate():this}function Y(o){var l=this.s-o.s;if(l!=0)return l;var f=this.t;if(l=f-o.t,l!=0)return this.s<0?-l:l;for(;--f>=0;)if((l=this[f]-o[f])!=0)return l;return 0}function z(o){var l=1,f;return(f=o>>>16)!=0&&(o=f,l+=16),(f=o>>8)!=0&&(o=f,l+=8),(f=o>>4)!=0&&(o=f,l+=4),(f=o>>2)!=0&&(o=f,l+=2),(f=o>>1)!=0&&(o=f,l+=1),l}function q(){return this.t<=0?0:this.DB*(this.t-1)+z(this[this.t-1]^this.s&this.DM)}function Z(o,l){var f;for(f=this.t-1;f>=0;--f)l[f+o]=this[f];for(f=o-1;f>=0;--f)l[f]=0;l.t=this.t+o,l.s=this.s}function Q(o,l){for(var f=o;f<this.t;++f)l[f-o]=this[f];l.t=Math.max(this.t-o,0),l.s=this.s}function $(o,l){var f=o%this.DB,g=this.DB-f,v=(1<<g)-1,A=Math.floor(o/this.DB),L=this.s<<f&this.DM,H;for(H=this.t-1;H>=0;--H)l[H+A+1]=this[H]>>g|L,L=(this[H]&v)<<f;for(H=A-1;H>=0;--H)l[H]=0;l[A]=L,l.t=this.t+A+1,l.s=this.s,l.clamp()}function ht(o,l){l.s=this.s;var f=Math.floor(o/this.DB);if(f>=this.t){l.t=0;return}var g=o%this.DB,v=this.DB-g,A=(1<<g)-1;l[0]=this[f]>>g;for(var L=f+1;L<this.t;++L)l[L-f-1]|=(this[L]&A)<<v,l[L-f]=this[L]>>g;g>0&&(l[this.t-f-1]|=(this.s&A)<<v),l.t=this.t-f,l.clamp()}function it(o,l){for(var f=0,g=0,v=Math.min(o.t,this.t);f<v;)g+=this[f]-o[f],l[f++]=g&this.DM,g>>=this.DB;if(o.t<this.t){for(g-=o.s;f<this.t;)g+=this[f],l[f++]=g&this.DM,g>>=this.DB;g+=this.s}else{for(g+=this.s;f<o.t;)g-=o[f],l[f++]=g&this.DM,g>>=this.DB;g-=o.s}l.s=g<0?-1:0,g<-1?l[f++]=this.DV+g:g>0&&(l[f++]=g),l.t=f,l.clamp()}function ot(o,l){var f=this.abs(),g=o.abs(),v=f.t;for(l.t=v+g.t;--v>=0;)l[v]=0;for(v=0;v<g.t;++v)l[v+f.t]=f.am(0,g[v],l,v,0,f.t);l.s=0,l.clamp(),this.s!=o.s&&h.ZERO.subTo(l,l)}function vt(o){for(var l=this.abs(),f=o.t=2*l.t;--f>=0;)o[f]=0;for(f=0;f<l.t-1;++f){var g=l.am(f,l[f],o,2*f,0,1);(o[f+l.t]+=l.am(f+1,2*l[f],o,2*f+1,g,l.t-f-1))>=l.DV&&(o[f+l.t]-=l.DV,o[f+l.t+1]=1)}o.t>0&&(o[o.t-1]+=l.am(f,l[f],o,2*f,0,1)),o.s=0,o.clamp()}function Ct(o,l,f){var g=o.abs();if(!(g.t<=0)){var v=this.abs();if(v.t<g.t){l?.fromInt(0),f!=null&&this.copyTo(f);return}f==null&&(f=u());var A=u(),L=this.s,H=o.s,G=this.DB-z(g[g.t-1]);G>0?(g.lShiftTo(G,A),v.lShiftTo(G,f)):(g.copyTo(A),v.copyTo(f));var ct=A.t,Dt=A[ct-1];if(Dt!=0){var wt=Dt*(1<<this.F1)+(ct>1?A[ct-2]>>this.F2:0),Rt=this.FV/wt,re=(1<<this.F1)/wt,Me=1<<this.F2,le=f.t,Ae=le-ct,Qe=l??u();for(A.dlShiftTo(Ae,Qe),f.compareTo(Qe)>=0&&(f[f.t++]=1,f.subTo(Qe,f)),h.ONE.dlShiftTo(ct,Qe),Qe.subTo(A,A);A.t<ct;)A[A.t++]=0;for(;--Ae>=0;){var kn=f[--le]==Dt?this.DM:Math.floor(f[le]*Rt+(f[le-1]+Me)*re);if((f[le]+=A.am(0,kn,f,Ae,0,ct))<kn)for(A.dlShiftTo(Ae,Qe),f.subTo(Qe,f);f[le]<--kn;)f.subTo(Qe,f)}l!=null&&(f.drShiftTo(ct,l),L!=H&&h.ZERO.subTo(l,l)),f.t=ct,f.clamp(),G>0&&f.rShiftTo(G,f),L<0&&h.ZERO.subTo(f,f)}}}function nt(o){var l=u();return this.abs().divRemTo(o,null,l),this.s<0&&l.compareTo(h.ZERO)>0&&o.subTo(l,l),l}function J(o){this.m=o}function yt(o){return o.s<0||o.compareTo(this.m)>=0?o.mod(this.m):o}function Et(o){return o}function Xt(o){o.divRemTo(this.m,null,o)}function At(o,l,f){o.multiplyTo(l,f),this.reduce(f)}function zt(o,l){o.squareTo(l),this.reduce(l)}J.prototype.convert=yt,J.prototype.revert=Et,J.prototype.reduce=Xt,J.prototype.mulTo=At,J.prototype.sqrTo=zt;function ne(){if(this.t<1)return 0;var o=this[0];if((o&1)==0)return 0;var l=o&3;return l=l*(2-(o&15)*l)&15,l=l*(2-(o&255)*l)&255,l=l*(2-((o&65535)*l&65535))&65535,l=l*(2-o*l%this.DV)%this.DV,l>0?this.DV-l:-l}function Ut(o){this.m=o,this.mp=o.invDigit(),this.mpl=this.mp&32767,this.mph=this.mp>>15,this.um=(1<<o.DB-15)-1,this.mt2=2*o.t}function Zt(o){var l=u();return o.abs().dlShiftTo(this.m.t,l),l.divRemTo(this.m,null,l),o.s<0&&l.compareTo(h.ZERO)>0&&this.m.subTo(l,l),l}function Jt(o){var l=u();return o.copyTo(l),this.reduce(l),l}function ut(o){for(;o.t<=this.mt2;)o[o.t++]=0;for(var l=0;l<this.m.t;++l){var f=o[l]&32767,g=f*this.mpl+((f*this.mph+(o[l]>>15)*this.mpl&this.um)<<15)&o.DM;for(f=l+this.m.t,o[f]+=this.m.am(0,g,o,l,0,this.m.t);o[f]>=o.DV;)o[f]-=o.DV,o[++f]++}o.clamp(),o.drShiftTo(this.m.t,o),o.compareTo(this.m)>=0&&o.subTo(this.m,o)}function lt(o,l){o.squareTo(l),this.reduce(l)}function gt(o,l,f){o.multiplyTo(l,f),this.reduce(f)}Ut.prototype.convert=Zt,Ut.prototype.revert=Jt,Ut.prototype.reduce=ut,Ut.prototype.mulTo=gt,Ut.prototype.sqrTo=lt;function Wt(){return(this.t>0?this[0]&1:this.s)==0}function Tt(o,l){if(o>4294967295||o<1)return h.ONE;var f=u(),g=u(),v=l.convert(this),A=z(o)-1;for(v.copyTo(f);--A>=0;)if(l.sqrTo(f,g),(o&1<<A)>0)l.mulTo(g,v,f);else{var L=f;f=g,g=L}return l.revert(f)}function se(o,l){var f;return o<256||l.isEven()?f=new J(l):f=new Ut(l),this.exp(o,f)}h.prototype.copyTo=I,h.prototype.fromInt=D,h.prototype.fromString=M,h.prototype.clamp=w,h.prototype.dlShiftTo=Z,h.prototype.drShiftTo=Q,h.prototype.lShiftTo=$,h.prototype.rShiftTo=ht,h.prototype.subTo=it,h.prototype.multiplyTo=ot,h.prototype.squareTo=vt,h.prototype.divRemTo=Ct,h.prototype.invDigit=ne,h.prototype.isEven=Wt,h.prototype.exp=Tt,h.prototype.toString=B,h.prototype.negate=F,h.prototype.abs=U,h.prototype.compareTo=Y,h.prototype.bitLength=q,h.prototype.mod=nt,h.prototype.modPowInt=se,h.ZERO=P(0),h.ONE=P(1);function qt(){var o=u();return this.copyTo(o),o}function me(){if(this.s<0){if(this.t==1)return this[0]-this.DV;if(this.t==0)return-1}else{if(this.t==1)return this[0];if(this.t==0)return 0}return(this[1]&(1<<32-this.DB)-1)<<this.DB|this[0]}function ge(){return this.t==0?this.s:this[0]<<24>>24}function be(){return this.t==0?this.s:this[0]<<16>>16}function O(o){return Math.floor(Math.LN2*this.DB/Math.log(o))}function Mt(){return this.s<0?-1:this.t<=0||this.t==1&&this[0]<=0?0:1}function X(o){if(o==null&&(o=10),this.signum()==0||o<2||o>36)return"0";var l=this.chunkSize(o),f=Math.pow(o,l),g=P(f),v=u(),A=u(),L="";for(this.divRemTo(g,v,A);v.signum()>0;)L=(f+A.intValue()).toString(o).substr(1)+L,v.divRemTo(g,v,A);return A.intValue().toString(o)+L}function j(o,l){this.fromInt(0),l==null&&(l=10);for(var f=this.chunkSize(l),g=Math.pow(l,f),v=!1,A=0,L=0,H=0;H<o.length;++H){var G=E(o,H);if(G<0){o.charAt(H)=="-"&&this.signum()==0&&(v=!0);continue}L=l*L+G,++A>=f&&(this.dMultiply(g),this.dAddOffset(L,0),A=0,L=0)}A>0&&(this.dMultiply(Math.pow(l,A)),this.dAddOffset(L,0)),v&&h.ZERO.subTo(this,this)}function et(o,l,f){if(typeof l=="number")if(o<2)this.fromInt(1);else for(this.fromNumber(o,f),this.testBit(o-1)||this.bitwiseTo(h.ONE.shiftLeft(o-1),ft,this),this.isEven()&&this.dAddOffset(1,0);!this.isProbablePrime(l);)this.dAddOffset(2,0),this.bitLength()>o&&this.subTo(h.ONE.shiftLeft(o-1),this);else{var g=new Array,v=o&7;g.length=(o>>3)+1,l.nextBytes(g),v>0?g[0]&=(1<<v)-1:g[0]=0,this.fromString(g,256)}}function kt(){var o=this.t,l=new Array;l[0]=this.s;var f=this.DB-o*this.DB%8,g,v=0;if(o-- >0)for(f<this.DB&&(g=this[o]>>f)!=(this.s&this.DM)>>f&&(l[v++]=g|this.s<<this.DB-f);o>=0;)f<8?(g=(this[o]&(1<<f)-1)<<8-f,g|=this[--o]>>(f+=this.DB-8)):(g=this[o]>>(f-=8)&255,f<=0&&(f+=this.DB,--o)),(g&128)!=0&&(g|=-256),v==0&&(this.s&128)!=(g&128)&&++v,(v>0||g!=this.s)&&(l[v++]=g);return l}function St(o){return this.compareTo(o)==0}function Gt(o){return this.compareTo(o)<0?this:o}function R(o){return this.compareTo(o)>0?this:o}function C(o,l,f){var g,v,A=Math.min(o.t,this.t);for(g=0;g<A;++g)f[g]=l(this[g],o[g]);if(o.t<this.t){for(v=o.s&this.DM,g=A;g<this.t;++g)f[g]=l(this[g],v);f.t=this.t}else{for(v=this.s&this.DM,g=A;g<o.t;++g)f[g]=l(v,o[g]);f.t=o.t}f.s=l(this.s,o.s),f.clamp()}function tt(o,l){return o&l}function xt(o){var l=u();return this.bitwiseTo(o,tt,l),l}function ft(o,l){return o|l}function Bt(o){var l=u();return this.bitwiseTo(o,ft,l),l}function Nt(o,l){return o^l}function mt(o){var l=u();return this.bitwiseTo(o,Nt,l),l}function dt(o,l){return o&~l}function Vt(o){var l=u();return this.bitwiseTo(o,dt,l),l}function ie(){for(var o=u(),l=0;l<this.t;++l)o[l]=this.DM&~this[l];return o.t=this.t,o.s=~this.s,o}function V(o){var l=u();return o<0?this.rShiftTo(-o,l):this.lShiftTo(o,l),l}function _t(o){var l=u();return o<0?this.lShiftTo(-o,l):this.rShiftTo(o,l),l}function Lt(o){if(o==0)return-1;var l=0;return(o&65535)==0&&(o>>=16,l+=16),(o&255)==0&&(o>>=8,l+=8),(o&15)==0&&(o>>=4,l+=4),(o&3)==0&&(o>>=2,l+=2),(o&1)==0&&++l,l}function Yt(){for(var o=0;o<this.t;++o)if(this[o]!=0)return o*this.DB+Lt(this[o]);return this.s<0?this.t*this.DB:-1}function $t(o){for(var l=0;o!=0;)o&=o-1,++l;return l}function Kt(){for(var o=0,l=this.s&this.DM,f=0;f<this.t;++f)o+=$t(this[f]^l);return o}function pe(o){var l=Math.floor(o/this.DB);return l>=this.t?this.s!=0:(this[l]&1<<o%this.DB)!=0}function Ft(o,l){var f=h.ONE.shiftLeft(o);return this.bitwiseTo(f,l,f),f}function Ee(o){return this.changeBit(o,ft)}function oe(o){return this.changeBit(o,dt)}function k(o){return this.changeBit(o,Nt)}function st(o,l){for(var f=0,g=0,v=Math.min(o.t,this.t);f<v;)g+=this[f]+o[f],l[f++]=g&this.DM,g>>=this.DB;if(o.t<this.t){for(g+=o.s;f<this.t;)g+=this[f],l[f++]=g&this.DM,g>>=this.DB;g+=this.s}else{for(g+=this.s;f<o.t;)g+=o[f],l[f++]=g&this.DM,g>>=this.DB;g+=o.s}l.s=g<0?-1:0,g>0?l[f++]=g:g<-1&&(l[f++]=this.DV+g),l.t=f,l.clamp()}function bt(o){var l=u();return this.addTo(o,l),l}function Ot(o){var l=u();return this.subTo(o,l),l}function Ht(o){var l=u();return this.multiplyTo(o,l),l}function te(){var o=u();return this.squareTo(o),o}function fe(o){var l=u();return this.divRemTo(o,l,null),l}function _e(o){var l=u();return this.divRemTo(o,null,l),l}function De(o){var l=u(),f=u();return this.divRemTo(o,l,f),new Array(l,f)}function Ue(o){this[this.t]=this.am(0,o-1,this,0,0,this.t),++this.t,this.clamp()}function ke(o,l){if(o!=0){for(;this.t<=l;)this[this.t++]=0;for(this[l]+=o;this[l]>=this.DV;)this[l]-=this.DV,++l>=this.t&&(this[this.t++]=0),++this[l]}}function en(){}function ei(o){return o}function ni(o,l,f){o.multiplyTo(l,f)}function Jn(o,l){o.squareTo(l)}en.prototype.convert=ei,en.prototype.revert=ei,en.prototype.mulTo=ni,en.prototype.sqrTo=Jn;function $e(o){return this.exp(o,new en)}function nn(o,l,f){var g=Math.min(this.t+o.t,l);for(f.s=0,f.t=g;g>0;)f[--g]=0;var v;for(v=f.t-this.t;g<v;++g)f[g+this.t]=this.am(0,o[g],f,g,0,this.t);for(v=Math.min(o.t,l);g<v;++g)this.am(0,o[g],f,g,0,l-g);f.clamp()}function $s(o,l,f){--l;var g=f.t=this.t+o.t-l;for(f.s=0;--g>=0;)f[g]=0;for(g=Math.max(l-this.t,0);g<o.t;++g)f[this.t+g-l]=this.am(l-g,o[g],f,0,0,this.t+g-l);f.clamp(),f.drShiftTo(1,f)}function Li(o){this.r2=u(),this.q3=u(),h.ONE.dlShiftTo(2*o.t,this.r2),this.mu=this.r2.divide(o),this.m=o}function ca(o){if(o.s<0||o.t>2*this.m.t)return o.mod(this.m);if(o.compareTo(this.m)<0)return o;var l=u();return o.copyTo(l),this.reduce(l),l}function Vc(o){return o}function Hc(o){for(o.drShiftTo(this.m.t-1,this.r2),o.t>this.m.t+1&&(o.t=this.m.t+1,o.clamp()),this.mu.multiplyUpperTo(this.r2,this.m.t+1,this.q3),this.m.multiplyLowerTo(this.q3,this.m.t+1,this.r2);o.compareTo(this.r2)<0;)o.dAddOffset(1,this.m.t+1);for(o.subTo(this.r2,o);o.compareTo(this.m)>=0;)o.subTo(this.m,o)}function Xc(o,l){o.squareTo(l),this.reduce(l)}function ha(o,l,f){o.multiplyTo(l,f),this.reduce(f)}Li.prototype.convert=ca,Li.prototype.revert=Vc,Li.prototype.reduce=Hc,Li.prototype.mulTo=ha,Li.prototype.sqrTo=Xc;function N(o,l){var f=o.bitLength(),g,v=P(1),A;if(f<=0)return v;f<18?g=1:f<48?g=3:f<144?g=4:f<768?g=5:g=6,f<8?A=new J(l):l.isEven()?A=new Li(l):A=new Ut(l);var L=new Array,H=3,G=g-1,ct=(1<<g)-1;if(L[1]=A.convert(this),g>1){var Dt=u();for(A.sqrTo(L[1],Dt);H<=ct;)L[H]=u(),A.mulTo(Dt,L[H-2],L[H]),H+=2}var wt=o.t-1,Rt,re=!0,Me=u(),le;for(f=z(o[wt])-1;wt>=0;){for(f>=G?Rt=o[wt]>>f-G&ct:(Rt=(o[wt]&(1<<f+1)-1)<<G-f,wt>0&&(Rt|=o[wt-1]>>this.DB+f-G)),H=g;(Rt&1)==0;)Rt>>=1,--H;if((f-=H)<0&&(f+=this.DB,--wt),re)L[Rt].copyTo(v),re=!1;else{for(;H>1;)A.sqrTo(v,Me),A.sqrTo(Me,v),H-=2;H>0?A.sqrTo(v,Me):(le=v,v=Me,Me=le),A.mulTo(Me,L[Rt],v)}for(;wt>=0&&(o[wt]&1<<f)==0;)A.sqrTo(v,Me),le=v,v=Me,Me=le,--f<0&&(f=this.DB-1,--wt)}return A.revert(v)}function K(o){var l=this.s<0?this.negate():this.clone(),f=o.s<0?o.negate():o.clone();if(l.compareTo(f)<0){var g=l;l=f,f=g}var v=l.getLowestSetBit(),A=f.getLowestSetBit();if(A<0)return l;for(v<A&&(A=v),A>0&&(l.rShiftTo(A,l),f.rShiftTo(A,f));l.signum()>0;)(v=l.getLowestSetBit())>0&&l.rShiftTo(v,l),(v=f.getLowestSetBit())>0&&f.rShiftTo(v,f),l.compareTo(f)>=0?(l.subTo(f,l),l.rShiftTo(1,l)):(f.subTo(l,f),f.rShiftTo(1,f));return A>0&&f.lShiftTo(A,f),f}function pt(o){if(o<=0)return 0;var l=this.DV%o,f=this.s<0?o-1:0;if(this.t>0)if(l==0)f=this[0]%o;else for(var g=this.t-1;g>=0;--g)f=(l*f+this[g])%o;return f}function at(o){var l=o.isEven();if(this.isEven()&&l||o.signum()==0)return h.ZERO;for(var f=o.clone(),g=this.clone(),v=P(1),A=P(0),L=P(0),H=P(1);f.signum()!=0;){for(;f.isEven();)f.rShiftTo(1,f),l?((!v.isEven()||!A.isEven())&&(v.addTo(this,v),A.subTo(o,A)),v.rShiftTo(1,v)):A.isEven()||A.subTo(o,A),A.rShiftTo(1,A);for(;g.isEven();)g.rShiftTo(1,g),l?((!L.isEven()||!H.isEven())&&(L.addTo(this,L),H.subTo(o,H)),L.rShiftTo(1,L)):H.isEven()||H.subTo(o,H),H.rShiftTo(1,H);f.compareTo(g)>=0?(f.subTo(g,f),l&&v.subTo(L,v),A.subTo(H,A)):(g.subTo(f,g),l&&L.subTo(v,L),H.subTo(A,H))}if(g.compareTo(h.ONE)!=0)return h.ZERO;if(H.compareTo(o)>=0)return H.subtract(o);if(H.signum()<0)H.addTo(o,H);else return H;return H.signum()<0?H.add(o):H}var rt=[2,3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97,101,103,107,109,113,127,131,137,139,149,151,157,163,167,173,179,181,191,193,197,199,211,223,227,229,233,239,241,251,257,263,269,271,277,281,283,293,307,311,313,317,331,337,347,349,353,359,367,373,379,383,389,397,401,409,419,421,431,433,439,443,449,457,461,463,467,479,487,491,499,503,509,521,523,541,547,557,563,569,571,577,587,593,599,601,607,613,617,619,631,641,643,647,653,659,661,673,677,683,691,701,709,719,727,733,739,743,751,757,761,769,773,787,797,809,811,821,823,827,829,839,853,857,859,863,877,881,883,887,907,911,919,929,937,941,947,953,967,971,977,983,991,997],jt=(1<<26)/rt[rt.length-1];function ae(o){var l,f=this.abs();if(f.t==1&&f[0]<=rt[rt.length-1]){for(l=0;l<rt.length;++l)if(f[0]==rt[l])return!0;return!1}if(f.isEven())return!1;for(l=1;l<rt.length;){for(var g=rt[l],v=l+1;v<rt.length&&g<jt;)g*=rt[v++];for(g=f.modInt(g);l<v;)if(g%rt[l++]==0)return!1}return f.millerRabin(o)}function Qt(o){var l=this.subtract(h.ONE),f=l.getLowestSetBit();if(f<=0)return!1;var g=l.shiftRight(f);o=o+1>>1,o>rt.length&&(o=rt.length);for(var v=u(),A=0;A<o;++A){v.fromInt(rt[Math.floor(Math.random()*rt.length)]);var L=v.modPow(g,this);if(L.compareTo(h.ONE)!=0&&L.compareTo(l)!=0){for(var H=1;H++<f&&L.compareTo(l)!=0;)if(L=L.modPowInt(2,this),L.compareTo(h.ONE)==0)return!1;if(L.compareTo(l)!=0)return!1}}return!0}h.prototype.chunkSize=O,h.prototype.toRadix=X,h.prototype.fromRadix=j,h.prototype.fromNumber=et,h.prototype.bitwiseTo=C,h.prototype.changeBit=Ft,h.prototype.addTo=st,h.prototype.dMultiply=Ue,h.prototype.dAddOffset=ke,h.prototype.multiplyLowerTo=nn,h.prototype.multiplyUpperTo=$s,h.prototype.modInt=pt,h.prototype.millerRabin=Qt,h.prototype.clone=qt,h.prototype.intValue=me,h.prototype.byteValue=ge,h.prototype.shortValue=be,h.prototype.signum=Mt,h.prototype.toByteArray=kt,h.prototype.equals=St,h.prototype.min=Gt,h.prototype.max=R,h.prototype.and=xt,h.prototype.or=Bt,h.prototype.xor=mt,h.prototype.andNot=Vt,h.prototype.not=ie,h.prototype.shiftLeft=V,h.prototype.shiftRight=_t,h.prototype.getLowestSetBit=Yt,h.prototype.bitCount=Kt,h.prototype.testBit=pe,h.prototype.setBit=Ee,h.prototype.clearBit=oe,h.prototype.flipBit=k,h.prototype.add=bt,h.prototype.subtract=Ot,h.prototype.multiply=Ht,h.prototype.divide=fe,h.prototype.remainder=_e,h.prototype.divideAndRemainder=De,h.prototype.modPow=N,h.prototype.modInverse=at,h.prototype.pow=$e,h.prototype.gcd=K,h.prototype.isProbablePrime=ae,h.prototype.square=te;var It=h;It.prototype.IsNegative=function(){return this.compareTo(It.ZERO)==-1},It.op_Equality=function(o,l){return o.compareTo(l)==0},It.op_Inequality=function(o,l){return o.compareTo(l)!=0},It.op_GreaterThan=function(o,l){return o.compareTo(l)>0},It.op_LessThan=function(o,l){return o.compareTo(l)<0},It.op_Addition=function(o,l){return new It(o,void 0,void 0).add(new It(l,void 0,void 0))},It.op_Subtraction=function(o,l){return new It(o,void 0,void 0).subtract(new It(l,void 0,void 0))},It.Int128Mul=function(o,l){return new It(o,void 0,void 0).multiply(new It(l,void 0,void 0))},It.op_Division=function(o,l){return o.divide(l)},It.prototype.ToDouble=function(){return parseFloat(this.toString())};var de=function(o,l){var f;if(typeof Object.getOwnPropertyNames>"u"){for(f in l.prototype)(typeof o.prototype[f]>"u"||o.prototype[f]===Object.prototype[f])&&(o.prototype[f]=l.prototype[f]);for(f in l)typeof o[f]>"u"&&(o[f]=l[f]);o.$baseCtor=l}else{for(var g=Object.getOwnPropertyNames(l.prototype),v=0;v<g.length;v++)typeof Object.getOwnPropertyDescriptor(o.prototype,g[v])>"u"&&Object.defineProperty(o.prototype,g[v],Object.getOwnPropertyDescriptor(l.prototype,g[v]));for(f in l)typeof o[f]>"u"&&(o[f]=l[f]);o.$baseCtor=l}};e.Path=function(){return[]},e.Path.prototype.push=Array.prototype.push,e.Paths=function(){return[]},e.Paths.prototype.push=Array.prototype.push,e.DoublePoint=function(){var o=arguments;this.X=0,this.Y=0,o.length===1?(this.X=o[0].X,this.Y=o[0].Y):o.length===2&&(this.X=o[0],this.Y=o[1])},e.DoublePoint0=function(){this.X=0,this.Y=0},e.DoublePoint0.prototype=e.DoublePoint.prototype,e.DoublePoint1=function(o){this.X=o.X,this.Y=o.Y},e.DoublePoint1.prototype=e.DoublePoint.prototype,e.DoublePoint2=function(o,l){this.X=o,this.Y=l},e.DoublePoint2.prototype=e.DoublePoint.prototype,e.PolyNode=function(){this.m_Parent=null,this.m_polygon=new e.Path,this.m_Index=0,this.m_jointype=0,this.m_endtype=0,this.m_Childs=[],this.IsOpen=!1},e.PolyNode.prototype.IsHoleNode=function(){for(var o=!0,l=this.m_Parent;l!==null;)o=!o,l=l.m_Parent;return o},e.PolyNode.prototype.ChildCount=function(){return this.m_Childs.length},e.PolyNode.prototype.Contour=function(){return this.m_polygon},e.PolyNode.prototype.AddChild=function(o){var l=this.m_Childs.length;this.m_Childs.push(o),o.m_Parent=this,o.m_Index=l},e.PolyNode.prototype.GetNext=function(){return this.m_Childs.length>0?this.m_Childs[0]:this.GetNextSiblingUp()},e.PolyNode.prototype.GetNextSiblingUp=function(){return this.m_Parent===null?null:this.m_Index===this.m_Parent.m_Childs.length-1?this.m_Parent.GetNextSiblingUp():this.m_Parent.m_Childs[this.m_Index+1]},e.PolyNode.prototype.Childs=function(){return this.m_Childs},e.PolyNode.prototype.Parent=function(){return this.m_Parent},e.PolyNode.prototype.IsHole=function(){return this.IsHoleNode()},e.PolyTree=function(){this.m_AllPolys=[],e.PolyNode.call(this)},e.PolyTree.prototype.Clear=function(){for(var o=0,l=this.m_AllPolys.length;o<l;o++)this.m_AllPolys[o]=null;this.m_AllPolys.length=0,this.m_Childs.length=0},e.PolyTree.prototype.GetFirst=function(){return this.m_Childs.length>0?this.m_Childs[0]:null},e.PolyTree.prototype.Total=function(){var o=this.m_AllPolys.length;return o>0&&this.m_Childs[0]!==this.m_AllPolys[0]&&o--,o},de(e.PolyTree,e.PolyNode),e.Math_Abs_Int64=e.Math_Abs_Int32=e.Math_Abs_Double=function(o){return Math.abs(o)},e.Math_Max_Int32_Int32=function(o,l){return Math.max(o,l)},s.msie||s.opera||s.safari?e.Cast_Int32=function(o){return o|0}:e.Cast_Int32=function(o){return~~o},typeof Number.toInteger>"u"&&(Number.toInteger=null),s.chrome?e.Cast_Int64=function(o){return o<-2147483648||o>2147483647?o<0?Math.ceil(o):Math.floor(o):~~o}:s.firefox&&typeof Number.toInteger=="function"?e.Cast_Int64=function(o){return Number.toInteger(o)}:s.msie7||s.msie8?e.Cast_Int64=function(o){return parseInt(o,10)}:s.msie?e.Cast_Int64=function(o){return o<-2147483648||o>2147483647?o<0?Math.ceil(o):Math.floor(o):o|0}:e.Cast_Int64=function(o){return o<0?Math.ceil(o):Math.floor(o)},e.Clear=function(o){o.length=0},e.PI=3.141592653589793,e.PI2=2*3.141592653589793,e.IntPoint=function(){var o=arguments,l=o.length;if(this.X=0,this.Y=0,e.use_xyz)if(this.Z=0,l===3)this.X=o[0],this.Y=o[1],this.Z=o[2];else if(l===2)this.X=o[0],this.Y=o[1],this.Z=0;else if(l===1)if(o[0]instanceof e.DoublePoint){var f=o[0];this.X=e.Clipper.Round(f.X),this.Y=e.Clipper.Round(f.Y),this.Z=0}else{var g=o[0];typeof g.Z>"u"&&(g.Z=0),this.X=g.X,this.Y=g.Y,this.Z=g.Z}else this.X=0,this.Y=0,this.Z=0;else if(l===2)this.X=o[0],this.Y=o[1];else if(l===1)if(o[0]instanceof e.DoublePoint){var f=o[0];this.X=e.Clipper.Round(f.X),this.Y=e.Clipper.Round(f.Y)}else{var g=o[0];this.X=g.X,this.Y=g.Y}else this.X=0,this.Y=0},e.IntPoint.op_Equality=function(o,l){return o.X===l.X&&o.Y===l.Y},e.IntPoint.op_Inequality=function(o,l){return o.X!==l.X||o.Y!==l.Y},e.IntPoint0=function(){this.X=0,this.Y=0,e.use_xyz&&(this.Z=0)},e.IntPoint0.prototype=e.IntPoint.prototype,e.IntPoint1=function(o){this.X=o.X,this.Y=o.Y,e.use_xyz&&(typeof o.Z>"u"?this.Z=0:this.Z=o.Z)},e.IntPoint1.prototype=e.IntPoint.prototype,e.IntPoint1dp=function(o){this.X=e.Clipper.Round(o.X),this.Y=e.Clipper.Round(o.Y),e.use_xyz&&(this.Z=0)},e.IntPoint1dp.prototype=e.IntPoint.prototype,e.IntPoint2=function(o,l,f){this.X=o,this.Y=l,e.use_xyz&&(typeof f>"u"?this.Z=0:this.Z=f)},e.IntPoint2.prototype=e.IntPoint.prototype,e.IntRect=function(){var o=arguments,l=o.length;if(l===4)this.left=o[0],this.top=o[1],this.right=o[2],this.bottom=o[3];else if(l===1){var f=o[0];this.left=f.left,this.top=f.top,this.right=f.right,this.bottom=f.bottom}else this.left=0,this.top=0,this.right=0,this.bottom=0},e.IntRect0=function(){this.left=0,this.top=0,this.right=0,this.bottom=0},e.IntRect0.prototype=e.IntRect.prototype,e.IntRect1=function(o){this.left=o.left,this.top=o.top,this.right=o.right,this.bottom=o.bottom},e.IntRect1.prototype=e.IntRect.prototype,e.IntRect4=function(o,l,f,g){this.left=o,this.top=l,this.right=f,this.bottom=g},e.IntRect4.prototype=e.IntRect.prototype,e.ClipType={ctIntersection:0,ctUnion:1,ctDifference:2,ctXor:3},e.PolyType={ptSubject:0,ptClip:1},e.PolyFillType={pftEvenOdd:0,pftNonZero:1,pftPositive:2,pftNegative:3},e.JoinType={jtSquare:0,jtRound:1,jtMiter:2},e.EndType={etOpenSquare:0,etOpenRound:1,etOpenButt:2,etClosedLine:3,etClosedPolygon:4},e.EdgeSide={esLeft:0,esRight:1},e.Direction={dRightToLeft:0,dLeftToRight:1},e.TEdge=function(){this.Bot=new e.IntPoint0,this.Curr=new e.IntPoint0,this.Top=new e.IntPoint0,this.Delta=new e.IntPoint0,this.Dx=0,this.PolyTyp=e.PolyType.ptSubject,this.Side=e.EdgeSide.esLeft,this.WindDelta=0,this.WindCnt=0,this.WindCnt2=0,this.OutIdx=0,this.Next=null,this.Prev=null,this.NextInLML=null,this.NextInAEL=null,this.PrevInAEL=null,this.NextInSEL=null,this.PrevInSEL=null},e.IntersectNode=function(){this.Edge1=null,this.Edge2=null,this.Pt=new e.IntPoint0},e.MyIntersectNodeSort=function(){},e.MyIntersectNodeSort.Compare=function(o,l){var f=l.Pt.Y-o.Pt.Y;return f>0?1:f<0?-1:0},e.LocalMinima=function(){this.Y=0,this.LeftBound=null,this.RightBound=null,this.Next=null},e.Scanbeam=function(){this.Y=0,this.Next=null},e.Maxima=function(){this.X=0,this.Next=null,this.Prev=null},e.OutRec=function(){this.Idx=0,this.IsHole=!1,this.IsOpen=!1,this.FirstLeft=null,this.Pts=null,this.BottomPt=null,this.PolyNode=null},e.OutPt=function(){this.Idx=0,this.Pt=new e.IntPoint0,this.Next=null,this.Prev=null},e.Join=function(){this.OutPt1=null,this.OutPt2=null,this.OffPt=new e.IntPoint0},e.ClipperBase=function(){this.m_MinimaList=null,this.m_CurrentLM=null,this.m_edges=new Array,this.m_UseFullRange=!1,this.m_HasOpenPaths=!1,this.PreserveCollinear=!1,this.m_Scanbeam=null,this.m_PolyOuts=null,this.m_ActiveEdges=null},e.ClipperBase.horizontal=-9007199254740992,e.ClipperBase.Skip=-2,e.ClipperBase.Unassigned=-1,e.ClipperBase.tolerance=1e-20,e.ClipperBase.loRange=47453132,e.ClipperBase.hiRange=0xfffffffffffff,e.ClipperBase.near_zero=function(o){return o>-e.ClipperBase.tolerance&&o<e.ClipperBase.tolerance},e.ClipperBase.IsHorizontal=function(o){return o.Delta.Y===0},e.ClipperBase.prototype.PointIsVertex=function(o,l){var f=l;do{if(e.IntPoint.op_Equality(f.Pt,o))return!0;f=f.Next}while(f!==l);return!1},e.ClipperBase.prototype.PointOnLineSegment=function(o,l,f,g){return g?o.X===l.X&&o.Y===l.Y||o.X===f.X&&o.Y===f.Y||o.X>l.X==o.X<f.X&&o.Y>l.Y==o.Y<f.Y&&It.op_Equality(It.Int128Mul(o.X-l.X,f.Y-l.Y),It.Int128Mul(f.X-l.X,o.Y-l.Y)):o.X===l.X&&o.Y===l.Y||o.X===f.X&&o.Y===f.Y||o.X>l.X==o.X<f.X&&o.Y>l.Y==o.Y<f.Y&&(o.X-l.X)*(f.Y-l.Y)===(f.X-l.X)*(o.Y-l.Y)},e.ClipperBase.prototype.PointOnPolygon=function(o,l,f){for(var g=l;;){if(this.PointOnLineSegment(o,g.Pt,g.Next.Pt,f))return!0;if(g=g.Next,g===l)break}return!1},e.ClipperBase.prototype.SlopesEqual=e.ClipperBase.SlopesEqual=function(){var o=arguments,l=o.length,f,g,v,A,L,H,G;return l===3?(f=o[0],g=o[1],G=o[2],G?It.op_Equality(It.Int128Mul(f.Delta.Y,g.Delta.X),It.Int128Mul(f.Delta.X,g.Delta.Y)):e.Cast_Int64(f.Delta.Y*g.Delta.X)===e.Cast_Int64(f.Delta.X*g.Delta.Y)):l===4?(v=o[0],A=o[1],L=o[2],G=o[3],G?It.op_Equality(It.Int128Mul(v.Y-A.Y,A.X-L.X),It.Int128Mul(v.X-A.X,A.Y-L.Y)):e.Cast_Int64((v.Y-A.Y)*(A.X-L.X))-e.Cast_Int64((v.X-A.X)*(A.Y-L.Y))===0):(v=o[0],A=o[1],L=o[2],H=o[3],G=o[4],G?It.op_Equality(It.Int128Mul(v.Y-A.Y,L.X-H.X),It.Int128Mul(v.X-A.X,L.Y-H.Y)):e.Cast_Int64((v.Y-A.Y)*(L.X-H.X))-e.Cast_Int64((v.X-A.X)*(L.Y-H.Y))===0)},e.ClipperBase.SlopesEqual3=function(o,l,f){return f?It.op_Equality(It.Int128Mul(o.Delta.Y,l.Delta.X),It.Int128Mul(o.Delta.X,l.Delta.Y)):e.Cast_Int64(o.Delta.Y*l.Delta.X)===e.Cast_Int64(o.Delta.X*l.Delta.Y)},e.ClipperBase.SlopesEqual4=function(o,l,f,g){return g?It.op_Equality(It.Int128Mul(o.Y-l.Y,l.X-f.X),It.Int128Mul(o.X-l.X,l.Y-f.Y)):e.Cast_Int64((o.Y-l.Y)*(l.X-f.X))-e.Cast_Int64((o.X-l.X)*(l.Y-f.Y))===0},e.ClipperBase.SlopesEqual5=function(o,l,f,g,v){return v?It.op_Equality(It.Int128Mul(o.Y-l.Y,f.X-g.X),It.Int128Mul(o.X-l.X,f.Y-g.Y)):e.Cast_Int64((o.Y-l.Y)*(f.X-g.X))-e.Cast_Int64((o.X-l.X)*(f.Y-g.Y))===0},e.ClipperBase.prototype.Clear=function(){this.DisposeLocalMinimaList();for(var o=0,l=this.m_edges.length;o<l;++o){for(var f=0,g=this.m_edges[o].length;f<g;++f)this.m_edges[o][f]=null;e.Clear(this.m_edges[o])}e.Clear(this.m_edges),this.m_UseFullRange=!1,this.m_HasOpenPaths=!1},e.ClipperBase.prototype.DisposeLocalMinimaList=function(){for(;this.m_MinimaList!==null;){var o=this.m_MinimaList.Next;this.m_MinimaList=null,this.m_MinimaList=o}this.m_CurrentLM=null},e.ClipperBase.prototype.RangeTest=function(o,l){l.Value?(o.X>e.ClipperBase.hiRange||o.Y>e.ClipperBase.hiRange||-o.X>e.ClipperBase.hiRange||-o.Y>e.ClipperBase.hiRange)&&e.Error("Coordinate outside allowed range in RangeTest()."):(o.X>e.ClipperBase.loRange||o.Y>e.ClipperBase.loRange||-o.X>e.ClipperBase.loRange||-o.Y>e.ClipperBase.loRange)&&(l.Value=!0,this.RangeTest(o,l))},e.ClipperBase.prototype.InitEdge=function(o,l,f,g){o.Next=l,o.Prev=f,o.Curr.X=g.X,o.Curr.Y=g.Y,e.use_xyz&&(o.Curr.Z=g.Z),o.OutIdx=-1},e.ClipperBase.prototype.InitEdge2=function(o,l){o.Curr.Y>=o.Next.Curr.Y?(o.Bot.X=o.Curr.X,o.Bot.Y=o.Curr.Y,e.use_xyz&&(o.Bot.Z=o.Curr.Z),o.Top.X=o.Next.Curr.X,o.Top.Y=o.Next.Curr.Y,e.use_xyz&&(o.Top.Z=o.Next.Curr.Z)):(o.Top.X=o.Curr.X,o.Top.Y=o.Curr.Y,e.use_xyz&&(o.Top.Z=o.Curr.Z),o.Bot.X=o.Next.Curr.X,o.Bot.Y=o.Next.Curr.Y,e.use_xyz&&(o.Bot.Z=o.Next.Curr.Z)),this.SetDx(o),o.PolyTyp=l},e.ClipperBase.prototype.FindNextLocMin=function(o){for(var l;;){for(;e.IntPoint.op_Inequality(o.Bot,o.Prev.Bot)||e.IntPoint.op_Equality(o.Curr,o.Top);)o=o.Next;if(o.Dx!==e.ClipperBase.horizontal&&o.Prev.Dx!==e.ClipperBase.horizontal)break;for(;o.Prev.Dx===e.ClipperBase.horizontal;)o=o.Prev;for(l=o;o.Dx===e.ClipperBase.horizontal;)o=o.Next;if(o.Top.Y!==o.Prev.Bot.Y){l.Prev.Bot.X<o.Bot.X&&(o=l);break}}return o},e.ClipperBase.prototype.ProcessBound=function(o,l){var f,g=o,v;if(g.OutIdx===e.ClipperBase.Skip){if(o=g,l){for(;o.Top.Y===o.Next.Bot.Y;)o=o.Next;for(;o!==g&&o.Dx===e.ClipperBase.horizontal;)o=o.Prev}else{for(;o.Top.Y===o.Prev.Bot.Y;)o=o.Prev;for(;o!==g&&o.Dx===e.ClipperBase.horizontal;)o=o.Next}if(o===g)l?g=o.Next:g=o.Prev;else{l?o=g.Next:o=g.Prev;var A=new e.LocalMinima;A.Next=null,A.Y=o.Bot.Y,A.LeftBound=null,A.RightBound=o,o.WindDelta=0,g=this.ProcessBound(o,l),this.InsertLocalMinima(A)}return g}if(o.Dx===e.ClipperBase.horizontal&&(l?f=o.Prev:f=o.Next,f.Dx===e.ClipperBase.horizontal?f.Bot.X!==o.Bot.X&&f.Top.X!==o.Bot.X&&this.ReverseHorizontal(o):f.Bot.X!==o.Bot.X&&this.ReverseHorizontal(o)),f=o,l){for(;g.Top.Y===g.Next.Bot.Y&&g.Next.OutIdx!==e.ClipperBase.Skip;)g=g.Next;if(g.Dx===e.ClipperBase.horizontal&&g.Next.OutIdx!==e.ClipperBase.Skip){for(v=g;v.Prev.Dx===e.ClipperBase.horizontal;)v=v.Prev;v.Prev.Top.X>g.Next.Top.X&&(g=v.Prev)}for(;o!==g;)o.NextInLML=o.Next,o.Dx===e.ClipperBase.horizontal&&o!==f&&o.Bot.X!==o.Prev.Top.X&&this.ReverseHorizontal(o),o=o.Next;o.Dx===e.ClipperBase.horizontal&&o!==f&&o.Bot.X!==o.Prev.Top.X&&this.ReverseHorizontal(o),g=g.Next}else{for(;g.Top.Y===g.Prev.Bot.Y&&g.Prev.OutIdx!==e.ClipperBase.Skip;)g=g.Prev;if(g.Dx===e.ClipperBase.horizontal&&g.Prev.OutIdx!==e.ClipperBase.Skip){for(v=g;v.Next.Dx===e.ClipperBase.horizontal;)v=v.Next;(v.Next.Top.X===g.Prev.Top.X||v.Next.Top.X>g.Prev.Top.X)&&(g=v.Next)}for(;o!==g;)o.NextInLML=o.Prev,o.Dx===e.ClipperBase.horizontal&&o!==f&&o.Bot.X!==o.Next.Top.X&&this.ReverseHorizontal(o),o=o.Prev;o.Dx===e.ClipperBase.horizontal&&o!==f&&o.Bot.X!==o.Next.Top.X&&this.ReverseHorizontal(o),g=g.Prev}return g},e.ClipperBase.prototype.AddPath=function(o,l,f){e.use_lines?!f&&l===e.PolyType.ptClip&&e.Error("AddPath: Open paths must be subject."):f||e.Error("AddPath: Open paths have been disabled.");var g=o.length-1;if(f)for(;g>0&&e.IntPoint.op_Equality(o[g],o[0]);)--g;for(;g>0&&e.IntPoint.op_Equality(o[g],o[g-1]);)--g;if(f&&g<2||!f&&g<1)return!1;for(var v=new Array,A=0;A<=g;A++)v.push(new e.TEdge);var L=!0;v[1].Curr.X=o[1].X,v[1].Curr.Y=o[1].Y,e.use_xyz&&(v[1].Curr.Z=o[1].Z);var H={Value:this.m_UseFullRange};this.RangeTest(o[0],H),this.m_UseFullRange=H.Value,H.Value=this.m_UseFullRange,this.RangeTest(o[g],H),this.m_UseFullRange=H.Value,this.InitEdge(v[0],v[1],v[g],o[0]),this.InitEdge(v[g],v[0],v[g-1],o[g]);for(var A=g-1;A>=1;--A)H.Value=this.m_UseFullRange,this.RangeTest(o[A],H),this.m_UseFullRange=H.Value,this.InitEdge(v[A],v[A+1],v[A-1],o[A]);for(var G=v[0],ct=G,Dt=G;;){if(ct.Curr===ct.Next.Curr&&(f||ct.Next!==G)){if(ct===ct.Next)break;ct===G&&(G=ct.Next),ct=this.RemoveEdge(ct),Dt=ct;continue}if(ct.Prev===ct.Next)break;if(f&&e.ClipperBase.SlopesEqual4(ct.Prev.Curr,ct.Curr,ct.Next.Curr,this.m_UseFullRange)&&(!this.PreserveCollinear||!this.Pt2IsBetweenPt1AndPt3(ct.Prev.Curr,ct.Curr,ct.Next.Curr))){ct===G&&(G=ct.Next),ct=this.RemoveEdge(ct),ct=ct.Prev,Dt=ct;continue}if(ct=ct.Next,ct===Dt||!f&&ct.Next===G)break}if(!f&&ct===ct.Next||f&&ct.Prev===ct.Next)return!1;f||(this.m_HasOpenPaths=!0,G.Prev.OutIdx=e.ClipperBase.Skip),ct=G;do this.InitEdge2(ct,l),ct=ct.Next,L&&ct.Curr.Y!==G.Curr.Y&&(L=!1);while(ct!==G);if(L){if(f)return!1;ct.Prev.OutIdx=e.ClipperBase.Skip;var wt=new e.LocalMinima;for(wt.Next=null,wt.Y=ct.Bot.Y,wt.LeftBound=null,wt.RightBound=ct,wt.RightBound.Side=e.EdgeSide.esRight,wt.RightBound.WindDelta=0;ct.Bot.X!==ct.Prev.Top.X&&this.ReverseHorizontal(ct),ct.Next.OutIdx!==e.ClipperBase.Skip;)ct.NextInLML=ct.Next,ct=ct.Next;return this.InsertLocalMinima(wt),this.m_edges.push(v),!0}this.m_edges.push(v);var Rt,re=null;for(e.IntPoint.op_Equality(ct.Prev.Bot,ct.Prev.Top)&&(ct=ct.Next);ct=this.FindNextLocMin(ct),ct!==re;){re===null&&(re=ct);var wt=new e.LocalMinima;wt.Next=null,wt.Y=ct.Bot.Y,ct.Dx<ct.Prev.Dx?(wt.LeftBound=ct.Prev,wt.RightBound=ct,Rt=!1):(wt.LeftBound=ct,wt.RightBound=ct.Prev,Rt=!0),wt.LeftBound.Side=e.EdgeSide.esLeft,wt.RightBound.Side=e.EdgeSide.esRight,f?wt.LeftBound.Next===wt.RightBound?wt.LeftBound.WindDelta=-1:wt.LeftBound.WindDelta=1:wt.LeftBound.WindDelta=0,wt.RightBound.WindDelta=-wt.LeftBound.WindDelta,ct=this.ProcessBound(wt.LeftBound,Rt),ct.OutIdx===e.ClipperBase.Skip&&(ct=this.ProcessBound(ct,Rt));var Me=this.ProcessBound(wt.RightBound,!Rt);Me.OutIdx===e.ClipperBase.Skip&&(Me=this.ProcessBound(Me,!Rt)),wt.LeftBound.OutIdx===e.ClipperBase.Skip?wt.LeftBound=null:wt.RightBound.OutIdx===e.ClipperBase.Skip&&(wt.RightBound=null),this.InsertLocalMinima(wt),Rt||(ct=Me)}return!0},e.ClipperBase.prototype.AddPaths=function(o,l,f){for(var g=!1,v=0,A=o.length;v<A;++v)this.AddPath(o[v],l,f)&&(g=!0);return g},e.ClipperBase.prototype.Pt2IsBetweenPt1AndPt3=function(o,l,f){return e.IntPoint.op_Equality(o,f)||e.IntPoint.op_Equality(o,l)||e.IntPoint.op_Equality(f,l)?!1:o.X!==f.X?l.X>o.X==l.X<f.X:l.Y>o.Y==l.Y<f.Y},e.ClipperBase.prototype.RemoveEdge=function(o){o.Prev.Next=o.Next,o.Next.Prev=o.Prev;var l=o.Next;return o.Prev=null,l},e.ClipperBase.prototype.SetDx=function(o){o.Delta.X=o.Top.X-o.Bot.X,o.Delta.Y=o.Top.Y-o.Bot.Y,o.Delta.Y===0?o.Dx=e.ClipperBase.horizontal:o.Dx=o.Delta.X/o.Delta.Y},e.ClipperBase.prototype.InsertLocalMinima=function(o){if(this.m_MinimaList===null)this.m_MinimaList=o;else if(o.Y>=this.m_MinimaList.Y)o.Next=this.m_MinimaList,this.m_MinimaList=o;else{for(var l=this.m_MinimaList;l.Next!==null&&o.Y<l.Next.Y;)l=l.Next;o.Next=l.Next,l.Next=o}},e.ClipperBase.prototype.PopLocalMinima=function(o,l){return l.v=this.m_CurrentLM,this.m_CurrentLM!==null&&this.m_CurrentLM.Y===o?(this.m_CurrentLM=this.m_CurrentLM.Next,!0):!1},e.ClipperBase.prototype.ReverseHorizontal=function(o){var l=o.Top.X;o.Top.X=o.Bot.X,o.Bot.X=l,e.use_xyz&&(l=o.Top.Z,o.Top.Z=o.Bot.Z,o.Bot.Z=l)},e.ClipperBase.prototype.Reset=function(){if(this.m_CurrentLM=this.m_MinimaList,this.m_CurrentLM!==null){this.m_Scanbeam=null;for(var o=this.m_MinimaList;o!==null;){this.InsertScanbeam(o.Y);var l=o.LeftBound;l!==null&&(l.Curr.X=l.Bot.X,l.Curr.Y=l.Bot.Y,e.use_xyz&&(l.Curr.Z=l.Bot.Z),l.OutIdx=e.ClipperBase.Unassigned),l=o.RightBound,l!==null&&(l.Curr.X=l.Bot.X,l.Curr.Y=l.Bot.Y,e.use_xyz&&(l.Curr.Z=l.Bot.Z),l.OutIdx=e.ClipperBase.Unassigned),o=o.Next}this.m_ActiveEdges=null}},e.ClipperBase.prototype.InsertScanbeam=function(o){if(this.m_Scanbeam===null)this.m_Scanbeam=new e.Scanbeam,this.m_Scanbeam.Next=null,this.m_Scanbeam.Y=o;else if(o>this.m_Scanbeam.Y){var l=new e.Scanbeam;l.Y=o,l.Next=this.m_Scanbeam,this.m_Scanbeam=l}else{for(var f=this.m_Scanbeam;f.Next!==null&&o<=f.Next.Y;)f=f.Next;if(o===f.Y)return;var g=new e.Scanbeam;g.Y=o,g.Next=f.Next,f.Next=g}},e.ClipperBase.prototype.PopScanbeam=function(o){return this.m_Scanbeam===null?(o.v=0,!1):(o.v=this.m_Scanbeam.Y,this.m_Scanbeam=this.m_Scanbeam.Next,!0)},e.ClipperBase.prototype.LocalMinimaPending=function(){return this.m_CurrentLM!==null},e.ClipperBase.prototype.CreateOutRec=function(){var o=new e.OutRec;return o.Idx=e.ClipperBase.Unassigned,o.IsHole=!1,o.IsOpen=!1,o.FirstLeft=null,o.Pts=null,o.BottomPt=null,o.PolyNode=null,this.m_PolyOuts.push(o),o.Idx=this.m_PolyOuts.length-1,o},e.ClipperBase.prototype.DisposeOutRec=function(o){var l=this.m_PolyOuts[o];l.Pts=null,l=null,this.m_PolyOuts[o]=null},e.ClipperBase.prototype.UpdateEdgeIntoAEL=function(o){o.NextInLML===null&&e.Error("UpdateEdgeIntoAEL: invalid call");var l=o.PrevInAEL,f=o.NextInAEL;return o.NextInLML.OutIdx=o.OutIdx,l!==null?l.NextInAEL=o.NextInLML:this.m_ActiveEdges=o.NextInLML,f!==null&&(f.PrevInAEL=o.NextInLML),o.NextInLML.Side=o.Side,o.NextInLML.WindDelta=o.WindDelta,o.NextInLML.WindCnt=o.WindCnt,o.NextInLML.WindCnt2=o.WindCnt2,o=o.NextInLML,o.Curr.X=o.Bot.X,o.Curr.Y=o.Bot.Y,o.PrevInAEL=l,o.NextInAEL=f,e.ClipperBase.IsHorizontal(o)||this.InsertScanbeam(o.Top.Y),o},e.ClipperBase.prototype.SwapPositionsInAEL=function(o,l){if(!(o.NextInAEL===o.PrevInAEL||l.NextInAEL===l.PrevInAEL)){if(o.NextInAEL===l){var f=l.NextInAEL;f!==null&&(f.PrevInAEL=o);var g=o.PrevInAEL;g!==null&&(g.NextInAEL=l),l.PrevInAEL=g,l.NextInAEL=o,o.PrevInAEL=l,o.NextInAEL=f}else if(l.NextInAEL===o){var v=o.NextInAEL;v!==null&&(v.PrevInAEL=l);var A=l.PrevInAEL;A!==null&&(A.NextInAEL=o),o.PrevInAEL=A,o.NextInAEL=l,l.PrevInAEL=o,l.NextInAEL=v}else{var L=o.NextInAEL,H=o.PrevInAEL;o.NextInAEL=l.NextInAEL,o.NextInAEL!==null&&(o.NextInAEL.PrevInAEL=o),o.PrevInAEL=l.PrevInAEL,o.PrevInAEL!==null&&(o.PrevInAEL.NextInAEL=o),l.NextInAEL=L,l.NextInAEL!==null&&(l.NextInAEL.PrevInAEL=l),l.PrevInAEL=H,l.PrevInAEL!==null&&(l.PrevInAEL.NextInAEL=l)}o.PrevInAEL===null?this.m_ActiveEdges=o:l.PrevInAEL===null&&(this.m_ActiveEdges=l)}},e.ClipperBase.prototype.DeleteFromAEL=function(o){var l=o.PrevInAEL,f=o.NextInAEL;l===null&&f===null&&o!==this.m_ActiveEdges||(l!==null?l.NextInAEL=f:this.m_ActiveEdges=f,f!==null&&(f.PrevInAEL=l),o.NextInAEL=null,o.PrevInAEL=null)},e.Clipper=function(o){typeof o>"u"&&(o=0),this.m_PolyOuts=null,this.m_ClipType=e.ClipType.ctIntersection,this.m_Scanbeam=null,this.m_Maxima=null,this.m_ActiveEdges=null,this.m_SortedEdges=null,this.m_IntersectList=null,this.m_IntersectNodeComparer=null,this.m_ExecuteLocked=!1,this.m_ClipFillType=e.PolyFillType.pftEvenOdd,this.m_SubjFillType=e.PolyFillType.pftEvenOdd,this.m_Joins=null,this.m_GhostJoins=null,this.m_UsingPolyTree=!1,this.ReverseSolution=!1,this.StrictlySimple=!1,e.ClipperBase.call(this),this.m_Scanbeam=null,this.m_Maxima=null,this.m_ActiveEdges=null,this.m_SortedEdges=null,this.m_IntersectList=new Array,this.m_IntersectNodeComparer=e.MyIntersectNodeSort.Compare,this.m_ExecuteLocked=!1,this.m_UsingPolyTree=!1,this.m_PolyOuts=new Array,this.m_Joins=new Array,this.m_GhostJoins=new Array,this.ReverseSolution=(1&o)!==0,this.StrictlySimple=(2&o)!==0,this.PreserveCollinear=(4&o)!==0,e.use_xyz&&(this.ZFillFunction=null)},e.Clipper.ioReverseSolution=1,e.Clipper.ioStrictlySimple=2,e.Clipper.ioPreserveCollinear=4,e.Clipper.prototype.Clear=function(){this.m_edges.length!==0&&(this.DisposeAllPolyPts(),e.ClipperBase.prototype.Clear.call(this))},e.Clipper.prototype.InsertMaxima=function(o){var l=new e.Maxima;if(l.X=o,this.m_Maxima===null)this.m_Maxima=l,this.m_Maxima.Next=null,this.m_Maxima.Prev=null;else if(o<this.m_Maxima.X)l.Next=this.m_Maxima,l.Prev=null,this.m_Maxima=l;else{for(var f=this.m_Maxima;f.Next!==null&&o>=f.Next.X;)f=f.Next;if(o===f.X)return;l.Next=f.Next,l.Prev=f,f.Next!==null&&(f.Next.Prev=l),f.Next=l}},e.Clipper.prototype.Execute=function(){var o=arguments,l=o.length,f=o[1]instanceof e.PolyTree;if(l===4&&!f){var g=o[0],v=o[1],A=o[2],L=o[3];if(this.m_ExecuteLocked)return!1;this.m_HasOpenPaths&&e.Error("Error: PolyTree struct is needed for open path clipping."),this.m_ExecuteLocked=!0,e.Clear(v),this.m_SubjFillType=A,this.m_ClipFillType=L,this.m_ClipType=g,this.m_UsingPolyTree=!1;try{var H=this.ExecuteInternal();H&&this.BuildResult(v)}finally{this.DisposeAllPolyPts(),this.m_ExecuteLocked=!1}return H}else if(l===4&&f){var g=o[0],G=o[1],A=o[2],L=o[3];if(this.m_ExecuteLocked)return!1;this.m_ExecuteLocked=!0,this.m_SubjFillType=A,this.m_ClipFillType=L,this.m_ClipType=g,this.m_UsingPolyTree=!0;try{var H=this.ExecuteInternal();H&&this.BuildResult2(G)}finally{this.DisposeAllPolyPts(),this.m_ExecuteLocked=!1}return H}else if(l===2&&!f){var g=o[0],v=o[1];return this.Execute(g,v,e.PolyFillType.pftEvenOdd,e.PolyFillType.pftEvenOdd)}else if(l===2&&f){var g=o[0],G=o[1];return this.Execute(g,G,e.PolyFillType.pftEvenOdd,e.PolyFillType.pftEvenOdd)}},e.Clipper.prototype.FixHoleLinkage=function(o){if(!(o.FirstLeft===null||o.IsHole!==o.FirstLeft.IsHole&&o.FirstLeft.Pts!==null)){for(var l=o.FirstLeft;l!==null&&(l.IsHole===o.IsHole||l.Pts===null);)l=l.FirstLeft;o.FirstLeft=l}},e.Clipper.prototype.ExecuteInternal=function(){try{this.Reset(),this.m_SortedEdges=null,this.m_Maxima=null;var o={},l={};if(!this.PopScanbeam(o))return!1;for(this.InsertLocalMinimaIntoAEL(o.v);this.PopScanbeam(l)||this.LocalMinimaPending();){if(this.ProcessHorizontals(),this.m_GhostJoins.length=0,!this.ProcessIntersections(l.v))return!1;this.ProcessEdgesAtTopOfScanbeam(l.v),o.v=l.v,this.InsertLocalMinimaIntoAEL(o.v)}var f,g,v;for(g=0,v=this.m_PolyOuts.length;g<v;g++)f=this.m_PolyOuts[g],!(f.Pts===null||f.IsOpen)&&(f.IsHole^this.ReverseSolution)==this.Area$1(f)>0&&this.ReversePolyPtLinks(f.Pts);for(this.JoinCommonEdges(),g=0,v=this.m_PolyOuts.length;g<v;g++)f=this.m_PolyOuts[g],f.Pts!==null&&(f.IsOpen?this.FixupOutPolyline(f):this.FixupOutPolygon(f));return this.StrictlySimple&&this.DoSimplePolygons(),!0}finally{this.m_Joins.length=0,this.m_GhostJoins.length=0}},e.Clipper.prototype.DisposeAllPolyPts=function(){for(var o=0,l=this.m_PolyOuts.length;o<l;++o)this.DisposeOutRec(o);e.Clear(this.m_PolyOuts)},e.Clipper.prototype.AddJoin=function(o,l,f){var g=new e.Join;g.OutPt1=o,g.OutPt2=l,g.OffPt.X=f.X,g.OffPt.Y=f.Y,e.use_xyz&&(g.OffPt.Z=f.Z),this.m_Joins.push(g)},e.Clipper.prototype.AddGhostJoin=function(o,l){var f=new e.Join;f.OutPt1=o,f.OffPt.X=l.X,f.OffPt.Y=l.Y,e.use_xyz&&(f.OffPt.Z=l.Z),this.m_GhostJoins.push(f)},e.Clipper.prototype.SetZ=function(o,l,f){if(this.ZFillFunction!==null){if(o.Z!==0||this.ZFillFunction===null)return;e.IntPoint.op_Equality(o,l.Bot)?o.Z=l.Bot.Z:e.IntPoint.op_Equality(o,l.Top)?o.Z=l.Top.Z:e.IntPoint.op_Equality(o,f.Bot)?o.Z=f.Bot.Z:e.IntPoint.op_Equality(o,f.Top)?o.Z=f.Top.Z:this.ZFillFunction(l.Bot,l.Top,f.Bot,f.Top,o)}},e.Clipper.prototype.InsertLocalMinimaIntoAEL=function(o){for(var l={},f,g;this.PopLocalMinima(o,l);){f=l.v.LeftBound,g=l.v.RightBound;var v=null;if(f===null?(this.InsertEdgeIntoAEL(g,null),this.SetWindingCount(g),this.IsContributing(g)&&(v=this.AddOutPt(g,g.Bot))):g===null?(this.InsertEdgeIntoAEL(f,null),this.SetWindingCount(f),this.IsContributing(f)&&(v=this.AddOutPt(f,f.Bot)),this.InsertScanbeam(f.Top.Y)):(this.InsertEdgeIntoAEL(f,null),this.InsertEdgeIntoAEL(g,f),this.SetWindingCount(f),g.WindCnt=f.WindCnt,g.WindCnt2=f.WindCnt2,this.IsContributing(f)&&(v=this.AddLocalMinPoly(f,g,f.Bot)),this.InsertScanbeam(f.Top.Y)),g!==null&&(e.ClipperBase.IsHorizontal(g)?(g.NextInLML!==null&&this.InsertScanbeam(g.NextInLML.Top.Y),this.AddEdgeToSEL(g)):this.InsertScanbeam(g.Top.Y)),!(f===null||g===null)){if(v!==null&&e.ClipperBase.IsHorizontal(g)&&this.m_GhostJoins.length>0&&g.WindDelta!==0)for(var A=0,L=this.m_GhostJoins.length;A<L;A++){var H=this.m_GhostJoins[A];this.HorzSegmentsOverlap(H.OutPt1.Pt.X,H.OffPt.X,g.Bot.X,g.Top.X)&&this.AddJoin(H.OutPt1,v,H.OffPt)}if(f.OutIdx>=0&&f.PrevInAEL!==null&&f.PrevInAEL.Curr.X===f.Bot.X&&f.PrevInAEL.OutIdx>=0&&e.ClipperBase.SlopesEqual5(f.PrevInAEL.Curr,f.PrevInAEL.Top,f.Curr,f.Top,this.m_UseFullRange)&&f.WindDelta!==0&&f.PrevInAEL.WindDelta!==0){var G=this.AddOutPt(f.PrevInAEL,f.Bot);this.AddJoin(v,G,f.Top)}if(f.NextInAEL!==g){if(g.OutIdx>=0&&g.PrevInAEL.OutIdx>=0&&e.ClipperBase.SlopesEqual5(g.PrevInAEL.Curr,g.PrevInAEL.Top,g.Curr,g.Top,this.m_UseFullRange)&&g.WindDelta!==0&&g.PrevInAEL.WindDelta!==0){var G=this.AddOutPt(g.PrevInAEL,g.Bot);this.AddJoin(v,G,g.Top)}var ct=f.NextInAEL;if(ct!==null)for(;ct!==g;)this.IntersectEdges(g,ct,f.Curr),ct=ct.NextInAEL}}}},e.Clipper.prototype.InsertEdgeIntoAEL=function(o,l){if(this.m_ActiveEdges===null)o.PrevInAEL=null,o.NextInAEL=null,this.m_ActiveEdges=o;else if(l===null&&this.E2InsertsBeforeE1(this.m_ActiveEdges,o))o.PrevInAEL=null,o.NextInAEL=this.m_ActiveEdges,this.m_ActiveEdges.PrevInAEL=o,this.m_ActiveEdges=o;else{for(l===null&&(l=this.m_ActiveEdges);l.NextInAEL!==null&&!this.E2InsertsBeforeE1(l.NextInAEL,o);)l=l.NextInAEL;o.NextInAEL=l.NextInAEL,l.NextInAEL!==null&&(l.NextInAEL.PrevInAEL=o),o.PrevInAEL=l,l.NextInAEL=o}},e.Clipper.prototype.E2InsertsBeforeE1=function(o,l){return l.Curr.X===o.Curr.X?l.Top.Y>o.Top.Y?l.Top.X<e.Clipper.TopX(o,l.Top.Y):o.Top.X>e.Clipper.TopX(l,o.Top.Y):l.Curr.X<o.Curr.X},e.Clipper.prototype.IsEvenOddFillType=function(o){return o.PolyTyp===e.PolyType.ptSubject?this.m_SubjFillType===e.PolyFillType.pftEvenOdd:this.m_ClipFillType===e.PolyFillType.pftEvenOdd},e.Clipper.prototype.IsEvenOddAltFillType=function(o){return o.PolyTyp===e.PolyType.ptSubject?this.m_ClipFillType===e.PolyFillType.pftEvenOdd:this.m_SubjFillType===e.PolyFillType.pftEvenOdd},e.Clipper.prototype.IsContributing=function(o){var l,f;switch(o.PolyTyp===e.PolyType.ptSubject?(l=this.m_SubjFillType,f=this.m_ClipFillType):(l=this.m_ClipFillType,f=this.m_SubjFillType),l){case e.PolyFillType.pftEvenOdd:if(o.WindDelta===0&&o.WindCnt!==1)return!1;break;case e.PolyFillType.pftNonZero:if(Math.abs(o.WindCnt)!==1)return!1;break;case e.PolyFillType.pftPositive:if(o.WindCnt!==1)return!1;break;default:if(o.WindCnt!==-1)return!1;break}switch(this.m_ClipType){case e.ClipType.ctIntersection:switch(f){case e.PolyFillType.pftEvenOdd:case e.PolyFillType.pftNonZero:return o.WindCnt2!==0;case e.PolyFillType.pftPositive:return o.WindCnt2>0;default:return o.WindCnt2<0}case e.ClipType.ctUnion:switch(f){case e.PolyFillType.pftEvenOdd:case e.PolyFillType.pftNonZero:return o.WindCnt2===0;case e.PolyFillType.pftPositive:return o.WindCnt2<=0;default:return o.WindCnt2>=0}case e.ClipType.ctDifference:if(o.PolyTyp===e.PolyType.ptSubject)switch(f){case e.PolyFillType.pftEvenOdd:case e.PolyFillType.pftNonZero:return o.WindCnt2===0;case e.PolyFillType.pftPositive:return o.WindCnt2<=0;default:return o.WindCnt2>=0}else switch(f){case e.PolyFillType.pftEvenOdd:case e.PolyFillType.pftNonZero:return o.WindCnt2!==0;case e.PolyFillType.pftPositive:return o.WindCnt2>0;default:return o.WindCnt2<0}case e.ClipType.ctXor:if(o.WindDelta===0)switch(f){case e.PolyFillType.pftEvenOdd:case e.PolyFillType.pftNonZero:return o.WindCnt2===0;case e.PolyFillType.pftPositive:return o.WindCnt2<=0;default:return o.WindCnt2>=0}else return!0}return!0},e.Clipper.prototype.SetWindingCount=function(o){for(var l=o.PrevInAEL;l!==null&&(l.PolyTyp!==o.PolyTyp||l.WindDelta===0);)l=l.PrevInAEL;if(l===null){var f=o.PolyTyp===e.PolyType.ptSubject?this.m_SubjFillType:this.m_ClipFillType;o.WindDelta===0?o.WindCnt=f===e.PolyFillType.pftNegative?-1:1:o.WindCnt=o.WindDelta,o.WindCnt2=0,l=this.m_ActiveEdges}else if(o.WindDelta===0&&this.m_ClipType!==e.ClipType.ctUnion)o.WindCnt=1,o.WindCnt2=l.WindCnt2,l=l.NextInAEL;else if(this.IsEvenOddFillType(o)){if(o.WindDelta===0){for(var g=!0,v=l.PrevInAEL;v!==null;)v.PolyTyp===l.PolyTyp&&v.WindDelta!==0&&(g=!g),v=v.PrevInAEL;o.WindCnt=g?0:1}else o.WindCnt=o.WindDelta;o.WindCnt2=l.WindCnt2,l=l.NextInAEL}else l.WindCnt*l.WindDelta<0?Math.abs(l.WindCnt)>1?l.WindDelta*o.WindDelta<0?o.WindCnt=l.WindCnt:o.WindCnt=l.WindCnt+o.WindDelta:o.WindCnt=o.WindDelta===0?1:o.WindDelta:o.WindDelta===0?o.WindCnt=l.WindCnt<0?l.WindCnt-1:l.WindCnt+1:l.WindDelta*o.WindDelta<0?o.WindCnt=l.WindCnt:o.WindCnt=l.WindCnt+o.WindDelta,o.WindCnt2=l.WindCnt2,l=l.NextInAEL;if(this.IsEvenOddAltFillType(o))for(;l!==o;)l.WindDelta!==0&&(o.WindCnt2=o.WindCnt2===0?1:0),l=l.NextInAEL;else for(;l!==o;)o.WindCnt2+=l.WindDelta,l=l.NextInAEL},e.Clipper.prototype.AddEdgeToSEL=function(o){this.m_SortedEdges===null?(this.m_SortedEdges=o,o.PrevInSEL=null,o.NextInSEL=null):(o.NextInSEL=this.m_SortedEdges,o.PrevInSEL=null,this.m_SortedEdges.PrevInSEL=o,this.m_SortedEdges=o)},e.Clipper.prototype.PopEdgeFromSEL=function(o){if(o.v=this.m_SortedEdges,o.v===null)return!1;var l=o.v;return this.m_SortedEdges=o.v.NextInSEL,this.m_SortedEdges!==null&&(this.m_SortedEdges.PrevInSEL=null),l.NextInSEL=null,l.PrevInSEL=null,!0},e.Clipper.prototype.CopyAELToSEL=function(){var o=this.m_ActiveEdges;for(this.m_SortedEdges=o;o!==null;)o.PrevInSEL=o.PrevInAEL,o.NextInSEL=o.NextInAEL,o=o.NextInAEL},e.Clipper.prototype.SwapPositionsInSEL=function(o,l){if(!(o.NextInSEL===null&&o.PrevInSEL===null)&&!(l.NextInSEL===null&&l.PrevInSEL===null)){if(o.NextInSEL===l){var f=l.NextInSEL;f!==null&&(f.PrevInSEL=o);var g=o.PrevInSEL;g!==null&&(g.NextInSEL=l),l.PrevInSEL=g,l.NextInSEL=o,o.PrevInSEL=l,o.NextInSEL=f}else if(l.NextInSEL===o){var f=o.NextInSEL;f!==null&&(f.PrevInSEL=l);var g=l.PrevInSEL;g!==null&&(g.NextInSEL=o),o.PrevInSEL=g,o.NextInSEL=l,l.PrevInSEL=o,l.NextInSEL=f}else{var f=o.NextInSEL,g=o.PrevInSEL;o.NextInSEL=l.NextInSEL,o.NextInSEL!==null&&(o.NextInSEL.PrevInSEL=o),o.PrevInSEL=l.PrevInSEL,o.PrevInSEL!==null&&(o.PrevInSEL.NextInSEL=o),l.NextInSEL=f,l.NextInSEL!==null&&(l.NextInSEL.PrevInSEL=l),l.PrevInSEL=g,l.PrevInSEL!==null&&(l.PrevInSEL.NextInSEL=l)}o.PrevInSEL===null?this.m_SortedEdges=o:l.PrevInSEL===null&&(this.m_SortedEdges=l)}},e.Clipper.prototype.AddLocalMaxPoly=function(o,l,f){this.AddOutPt(o,f),l.WindDelta===0&&this.AddOutPt(l,f),o.OutIdx===l.OutIdx?(o.OutIdx=-1,l.OutIdx=-1):o.OutIdx<l.OutIdx?this.AppendPolygon(o,l):this.AppendPolygon(l,o)},e.Clipper.prototype.AddLocalMinPoly=function(o,l,f){var g,v,A;if(e.ClipperBase.IsHorizontal(l)||o.Dx>l.Dx?(g=this.AddOutPt(o,f),l.OutIdx=o.OutIdx,o.Side=e.EdgeSide.esLeft,l.Side=e.EdgeSide.esRight,v=o,v.PrevInAEL===l?A=l.PrevInAEL:A=v.PrevInAEL):(g=this.AddOutPt(l,f),o.OutIdx=l.OutIdx,o.Side=e.EdgeSide.esRight,l.Side=e.EdgeSide.esLeft,v=l,v.PrevInAEL===o?A=o.PrevInAEL:A=v.PrevInAEL),A!==null&&A.OutIdx>=0&&A.Top.Y<f.Y&&v.Top.Y<f.Y){var L=e.Clipper.TopX(A,f.Y),H=e.Clipper.TopX(v,f.Y);if(L===H&&v.WindDelta!==0&&A.WindDelta!==0&&e.ClipperBase.SlopesEqual5(new e.IntPoint2(L,f.Y),A.Top,new e.IntPoint2(H,f.Y),v.Top,this.m_UseFullRange)){var G=this.AddOutPt(A,f);this.AddJoin(g,G,v.Top)}}return g},e.Clipper.prototype.AddOutPt=function(o,l){if(o.OutIdx<0){var f=this.CreateOutRec();f.IsOpen=o.WindDelta===0;var g=new e.OutPt;return f.Pts=g,g.Idx=f.Idx,g.Pt.X=l.X,g.Pt.Y=l.Y,e.use_xyz&&(g.Pt.Z=l.Z),g.Next=g,g.Prev=g,f.IsOpen||this.SetHoleState(o,f),o.OutIdx=f.Idx,g}else{var f=this.m_PolyOuts[o.OutIdx],v=f.Pts,A=o.Side===e.EdgeSide.esLeft;if(A&&e.IntPoint.op_Equality(l,v.Pt))return v;if(!A&&e.IntPoint.op_Equality(l,v.Prev.Pt))return v.Prev;var g=new e.OutPt;return g.Idx=f.Idx,g.Pt.X=l.X,g.Pt.Y=l.Y,e.use_xyz&&(g.Pt.Z=l.Z),g.Next=v,g.Prev=v.Prev,g.Prev.Next=g,v.Prev=g,A&&(f.Pts=g),g}},e.Clipper.prototype.GetLastOutPt=function(o){var l=this.m_PolyOuts[o.OutIdx];return o.Side===e.EdgeSide.esLeft?l.Pts:l.Pts.Prev},e.Clipper.prototype.SwapPoints=function(o,l){var f=new e.IntPoint1(o.Value);o.Value.X=l.Value.X,o.Value.Y=l.Value.Y,e.use_xyz&&(o.Value.Z=l.Value.Z),l.Value.X=f.X,l.Value.Y=f.Y,e.use_xyz&&(l.Value.Z=f.Z)},e.Clipper.prototype.HorzSegmentsOverlap=function(o,l,f,g){var v;return o>l&&(v=o,o=l,l=v),f>g&&(v=f,f=g,g=v),o<g&&f<l},e.Clipper.prototype.SetHoleState=function(o,l){for(var f=o.PrevInAEL,g=null;f!==null;)f.OutIdx>=0&&f.WindDelta!==0&&(g===null?g=f:g.OutIdx===f.OutIdx&&(g=null)),f=f.PrevInAEL;g===null?(l.FirstLeft=null,l.IsHole=!1):(l.FirstLeft=this.m_PolyOuts[g.OutIdx],l.IsHole=!l.FirstLeft.IsHole)},e.Clipper.prototype.GetDx=function(o,l){return o.Y===l.Y?e.ClipperBase.horizontal:(l.X-o.X)/(l.Y-o.Y)},e.Clipper.prototype.FirstIsBottomPt=function(o,l){for(var f=o.Prev;e.IntPoint.op_Equality(f.Pt,o.Pt)&&f!==o;)f=f.Prev;var g=Math.abs(this.GetDx(o.Pt,f.Pt));for(f=o.Next;e.IntPoint.op_Equality(f.Pt,o.Pt)&&f!==o;)f=f.Next;var v=Math.abs(this.GetDx(o.Pt,f.Pt));for(f=l.Prev;e.IntPoint.op_Equality(f.Pt,l.Pt)&&f!==l;)f=f.Prev;var A=Math.abs(this.GetDx(l.Pt,f.Pt));for(f=l.Next;e.IntPoint.op_Equality(f.Pt,l.Pt)&&f!==l;)f=f.Next;var L=Math.abs(this.GetDx(l.Pt,f.Pt));return Math.max(g,v)===Math.max(A,L)&&Math.min(g,v)===Math.min(A,L)?this.Area(o)>0:g>=A&&g>=L||v>=A&&v>=L},e.Clipper.prototype.GetBottomPt=function(o){for(var l=null,f=o.Next;f!==o;)f.Pt.Y>o.Pt.Y?(o=f,l=null):f.Pt.Y===o.Pt.Y&&f.Pt.X<=o.Pt.X&&(f.Pt.X<o.Pt.X?(l=null,o=f):f.Next!==o&&f.Prev!==o&&(l=f)),f=f.Next;if(l!==null)for(;l!==f;)for(this.FirstIsBottomPt(f,l)||(o=l),l=l.Next;e.IntPoint.op_Inequality(l.Pt,o.Pt);)l=l.Next;return o},e.Clipper.prototype.GetLowermostRec=function(o,l){o.BottomPt===null&&(o.BottomPt=this.GetBottomPt(o.Pts)),l.BottomPt===null&&(l.BottomPt=this.GetBottomPt(l.Pts));var f=o.BottomPt,g=l.BottomPt;return f.Pt.Y>g.Pt.Y?o:f.Pt.Y<g.Pt.Y?l:f.Pt.X<g.Pt.X?o:f.Pt.X>g.Pt.X||f.Next===f?l:g.Next===g||this.FirstIsBottomPt(f,g)?o:l},e.Clipper.prototype.OutRec1RightOfOutRec2=function(o,l){do if(o=o.FirstLeft,o===l)return!0;while(o!==null);return!1},e.Clipper.prototype.GetOutRec=function(o){for(var l=this.m_PolyOuts[o];l!==this.m_PolyOuts[l.Idx];)l=this.m_PolyOuts[l.Idx];return l},e.Clipper.prototype.AppendPolygon=function(o,l){var f=this.m_PolyOuts[o.OutIdx],g=this.m_PolyOuts[l.OutIdx],v;this.OutRec1RightOfOutRec2(f,g)?v=g:this.OutRec1RightOfOutRec2(g,f)?v=f:v=this.GetLowermostRec(f,g);var A=f.Pts,L=A.Prev,H=g.Pts,G=H.Prev;o.Side===e.EdgeSide.esLeft?l.Side===e.EdgeSide.esLeft?(this.ReversePolyPtLinks(H),H.Next=A,A.Prev=H,L.Next=G,G.Prev=L,f.Pts=G):(G.Next=A,A.Prev=G,H.Prev=L,L.Next=H,f.Pts=H):l.Side===e.EdgeSide.esRight?(this.ReversePolyPtLinks(H),L.Next=G,G.Prev=L,H.Next=A,A.Prev=H):(L.Next=H,H.Prev=L,A.Prev=G,G.Next=A),f.BottomPt=null,v===g&&(g.FirstLeft!==f&&(f.FirstLeft=g.FirstLeft),f.IsHole=g.IsHole),g.Pts=null,g.BottomPt=null,g.FirstLeft=f;var ct=o.OutIdx,Dt=l.OutIdx;o.OutIdx=-1,l.OutIdx=-1;for(var wt=this.m_ActiveEdges;wt!==null;){if(wt.OutIdx===Dt){wt.OutIdx=ct,wt.Side=o.Side;break}wt=wt.NextInAEL}g.Idx=f.Idx},e.Clipper.prototype.ReversePolyPtLinks=function(o){if(o!==null){var l,f;l=o;do f=l.Next,l.Next=l.Prev,l.Prev=f,l=f;while(l!==o)}},e.Clipper.SwapSides=function(o,l){var f=o.Side;o.Side=l.Side,l.Side=f},e.Clipper.SwapPolyIndexes=function(o,l){var f=o.OutIdx;o.OutIdx=l.OutIdx,l.OutIdx=f},e.Clipper.prototype.IntersectEdges=function(o,l,f){var g=o.OutIdx>=0,v=l.OutIdx>=0;if(e.use_xyz&&this.SetZ(f,o,l),e.use_lines&&(o.WindDelta===0||l.WindDelta===0)){if(o.WindDelta===0&&l.WindDelta===0)return;o.PolyTyp===l.PolyTyp&&o.WindDelta!==l.WindDelta&&this.m_ClipType===e.ClipType.ctUnion?o.WindDelta===0?v&&(this.AddOutPt(o,f),g&&(o.OutIdx=-1)):g&&(this.AddOutPt(l,f),v&&(l.OutIdx=-1)):o.PolyTyp!==l.PolyTyp&&(o.WindDelta===0&&Math.abs(l.WindCnt)===1&&(this.m_ClipType!==e.ClipType.ctUnion||l.WindCnt2===0)?(this.AddOutPt(o,f),g&&(o.OutIdx=-1)):l.WindDelta===0&&Math.abs(o.WindCnt)===1&&(this.m_ClipType!==e.ClipType.ctUnion||o.WindCnt2===0)&&(this.AddOutPt(l,f),v&&(l.OutIdx=-1)));return}if(o.PolyTyp===l.PolyTyp)if(this.IsEvenOddFillType(o)){var A=o.WindCnt;o.WindCnt=l.WindCnt,l.WindCnt=A}else o.WindCnt+l.WindDelta===0?o.WindCnt=-o.WindCnt:o.WindCnt+=l.WindDelta,l.WindCnt-o.WindDelta===0?l.WindCnt=-l.WindCnt:l.WindCnt-=o.WindDelta;else this.IsEvenOddFillType(l)?o.WindCnt2=o.WindCnt2===0?1:0:o.WindCnt2+=l.WindDelta,this.IsEvenOddFillType(o)?l.WindCnt2=l.WindCnt2===0?1:0:l.WindCnt2-=o.WindDelta;var L,H,G,ct;o.PolyTyp===e.PolyType.ptSubject?(L=this.m_SubjFillType,G=this.m_ClipFillType):(L=this.m_ClipFillType,G=this.m_SubjFillType),l.PolyTyp===e.PolyType.ptSubject?(H=this.m_SubjFillType,ct=this.m_ClipFillType):(H=this.m_ClipFillType,ct=this.m_SubjFillType);var Dt,wt;switch(L){case e.PolyFillType.pftPositive:Dt=o.WindCnt;break;case e.PolyFillType.pftNegative:Dt=-o.WindCnt;break;default:Dt=Math.abs(o.WindCnt);break}switch(H){case e.PolyFillType.pftPositive:wt=l.WindCnt;break;case e.PolyFillType.pftNegative:wt=-l.WindCnt;break;default:wt=Math.abs(l.WindCnt);break}if(g&&v)Dt!==0&&Dt!==1||wt!==0&&wt!==1||o.PolyTyp!==l.PolyTyp&&this.m_ClipType!==e.ClipType.ctXor?this.AddLocalMaxPoly(o,l,f):(this.AddOutPt(o,f),this.AddOutPt(l,f),e.Clipper.SwapSides(o,l),e.Clipper.SwapPolyIndexes(o,l));else if(g)(wt===0||wt===1)&&(this.AddOutPt(o,f),e.Clipper.SwapSides(o,l),e.Clipper.SwapPolyIndexes(o,l));else if(v)(Dt===0||Dt===1)&&(this.AddOutPt(l,f),e.Clipper.SwapSides(o,l),e.Clipper.SwapPolyIndexes(o,l));else if((Dt===0||Dt===1)&&(wt===0||wt===1)){var Rt,re;switch(G){case e.PolyFillType.pftPositive:Rt=o.WindCnt2;break;case e.PolyFillType.pftNegative:Rt=-o.WindCnt2;break;default:Rt=Math.abs(o.WindCnt2);break}switch(ct){case e.PolyFillType.pftPositive:re=l.WindCnt2;break;case e.PolyFillType.pftNegative:re=-l.WindCnt2;break;default:re=Math.abs(l.WindCnt2);break}if(o.PolyTyp!==l.PolyTyp)this.AddLocalMinPoly(o,l,f);else if(Dt===1&&wt===1)switch(this.m_ClipType){case e.ClipType.ctIntersection:Rt>0&&re>0&&this.AddLocalMinPoly(o,l,f);break;case e.ClipType.ctUnion:Rt<=0&&re<=0&&this.AddLocalMinPoly(o,l,f);break;case e.ClipType.ctDifference:(o.PolyTyp===e.PolyType.ptClip&&Rt>0&&re>0||o.PolyTyp===e.PolyType.ptSubject&&Rt<=0&&re<=0)&&this.AddLocalMinPoly(o,l,f);break;case e.ClipType.ctXor:this.AddLocalMinPoly(o,l,f);break}else e.Clipper.SwapSides(o,l)}},e.Clipper.prototype.DeleteFromSEL=function(o){var l=o.PrevInSEL,f=o.NextInSEL;l===null&&f===null&&o!==this.m_SortedEdges||(l!==null?l.NextInSEL=f:this.m_SortedEdges=f,f!==null&&(f.PrevInSEL=l),o.NextInSEL=null,o.PrevInSEL=null)},e.Clipper.prototype.ProcessHorizontals=function(){for(var o={};this.PopEdgeFromSEL(o);)this.ProcessHorizontal(o.v)},e.Clipper.prototype.GetHorzDirection=function(o,l){o.Bot.X<o.Top.X?(l.Left=o.Bot.X,l.Right=o.Top.X,l.Dir=e.Direction.dLeftToRight):(l.Left=o.Top.X,l.Right=o.Bot.X,l.Dir=e.Direction.dRightToLeft)},e.Clipper.prototype.ProcessHorizontal=function(o){var l={Dir:null,Left:null,Right:null};this.GetHorzDirection(o,l);for(var f=l.Dir,g=l.Left,v=l.Right,A=o.WindDelta===0,L=o,H=null;L.NextInLML!==null&&e.ClipperBase.IsHorizontal(L.NextInLML);)L=L.NextInLML;L.NextInLML===null&&(H=this.GetMaximaPair(L));var G=this.m_Maxima;if(G!==null)if(f===e.Direction.dLeftToRight){for(;G!==null&&G.X<=o.Bot.X;)G=G.Next;G!==null&&G.X>=L.Top.X&&(G=null)}else{for(;G.Next!==null&&G.Next.X<o.Bot.X;)G=G.Next;G.X<=L.Top.X&&(G=null)}for(var ct=null;;){for(var Dt=o===L,wt=this.GetNextInAEL(o,f);wt!==null;){if(G!==null)if(f===e.Direction.dLeftToRight)for(;G!==null&&G.X<wt.Curr.X;)o.OutIdx>=0&&!A&&this.AddOutPt(o,new e.IntPoint2(G.X,o.Bot.Y)),G=G.Next;else for(;G!==null&&G.X>wt.Curr.X;)o.OutIdx>=0&&!A&&this.AddOutPt(o,new e.IntPoint2(G.X,o.Bot.Y)),G=G.Prev;if(f===e.Direction.dLeftToRight&&wt.Curr.X>v||f===e.Direction.dRightToLeft&&wt.Curr.X<g||wt.Curr.X===o.Top.X&&o.NextInLML!==null&&wt.Dx<o.NextInLML.Dx)break;if(o.OutIdx>=0&&!A){e.use_xyz&&(f===e.Direction.dLeftToRight?this.SetZ(wt.Curr,o,wt):this.SetZ(wt.Curr,wt,o)),ct=this.AddOutPt(o,wt.Curr);for(var Rt=this.m_SortedEdges;Rt!==null;){if(Rt.OutIdx>=0&&this.HorzSegmentsOverlap(o.Bot.X,o.Top.X,Rt.Bot.X,Rt.Top.X)){var re=this.GetLastOutPt(Rt);this.AddJoin(re,ct,Rt.Top)}Rt=Rt.NextInSEL}this.AddGhostJoin(ct,o.Bot)}if(wt===H&&Dt){o.OutIdx>=0&&this.AddLocalMaxPoly(o,H,o.Top),this.DeleteFromAEL(o),this.DeleteFromAEL(H);return}if(f===e.Direction.dLeftToRight){var Me=new e.IntPoint2(wt.Curr.X,o.Curr.Y);this.IntersectEdges(o,wt,Me)}else{var Me=new e.IntPoint2(wt.Curr.X,o.Curr.Y);this.IntersectEdges(wt,o,Me)}var le=this.GetNextInAEL(wt,f);this.SwapPositionsInAEL(o,wt),wt=le}if(o.NextInLML===null||!e.ClipperBase.IsHorizontal(o.NextInLML))break;o=this.UpdateEdgeIntoAEL(o),o.OutIdx>=0&&this.AddOutPt(o,o.Bot),l={Dir:f,Left:g,Right:v},this.GetHorzDirection(o,l),f=l.Dir,g=l.Left,v=l.Right}if(o.OutIdx>=0&&ct===null){ct=this.GetLastOutPt(o);for(var Rt=this.m_SortedEdges;Rt!==null;){if(Rt.OutIdx>=0&&this.HorzSegmentsOverlap(o.Bot.X,o.Top.X,Rt.Bot.X,Rt.Top.X)){var re=this.GetLastOutPt(Rt);this.AddJoin(re,ct,Rt.Top)}Rt=Rt.NextInSEL}this.AddGhostJoin(ct,o.Top)}if(o.NextInLML!==null)if(o.OutIdx>=0){if(ct=this.AddOutPt(o,o.Top),o=this.UpdateEdgeIntoAEL(o),o.WindDelta===0)return;var Ae=o.PrevInAEL,le=o.NextInAEL;if(Ae!==null&&Ae.Curr.X===o.Bot.X&&Ae.Curr.Y===o.Bot.Y&&Ae.WindDelta===0&&Ae.OutIdx>=0&&Ae.Curr.Y>Ae.Top.Y&&e.ClipperBase.SlopesEqual3(o,Ae,this.m_UseFullRange)){var re=this.AddOutPt(Ae,o.Bot);this.AddJoin(ct,re,o.Top)}else if(le!==null&&le.Curr.X===o.Bot.X&&le.Curr.Y===o.Bot.Y&&le.WindDelta!==0&&le.OutIdx>=0&&le.Curr.Y>le.Top.Y&&e.ClipperBase.SlopesEqual3(o,le,this.m_UseFullRange)){var re=this.AddOutPt(le,o.Bot);this.AddJoin(ct,re,o.Top)}}else o=this.UpdateEdgeIntoAEL(o);else o.OutIdx>=0&&this.AddOutPt(o,o.Top),this.DeleteFromAEL(o)},e.Clipper.prototype.GetNextInAEL=function(o,l){return l===e.Direction.dLeftToRight?o.NextInAEL:o.PrevInAEL},e.Clipper.prototype.IsMinima=function(o){return o!==null&&o.Prev.NextInLML!==o&&o.Next.NextInLML!==o},e.Clipper.prototype.IsMaxima=function(o,l){return o!==null&&o.Top.Y===l&&o.NextInLML===null},e.Clipper.prototype.IsIntermediate=function(o,l){return o.Top.Y===l&&o.NextInLML!==null},e.Clipper.prototype.GetMaximaPair=function(o){return e.IntPoint.op_Equality(o.Next.Top,o.Top)&&o.Next.NextInLML===null?o.Next:e.IntPoint.op_Equality(o.Prev.Top,o.Top)&&o.Prev.NextInLML===null?o.Prev:null},e.Clipper.prototype.GetMaximaPairEx=function(o){var l=this.GetMaximaPair(o);return l===null||l.OutIdx===e.ClipperBase.Skip||l.NextInAEL===l.PrevInAEL&&!e.ClipperBase.IsHorizontal(l)?null:l},e.Clipper.prototype.ProcessIntersections=function(o){if(this.m_ActiveEdges===null)return!0;try{if(this.BuildIntersectList(o),this.m_IntersectList.length===0)return!0;if(this.m_IntersectList.length===1||this.FixupIntersectionOrder())this.ProcessIntersectList();else return!1}catch{this.m_SortedEdges=null,this.m_IntersectList.length=0,e.Error("ProcessIntersections error")}return this.m_SortedEdges=null,!0},e.Clipper.prototype.BuildIntersectList=function(o){if(this.m_ActiveEdges!==null){var l=this.m_ActiveEdges;for(this.m_SortedEdges=l;l!==null;)l.PrevInSEL=l.PrevInAEL,l.NextInSEL=l.NextInAEL,l.Curr.X=e.Clipper.TopX(l,o),l=l.NextInAEL;for(var f=!0;f&&this.m_SortedEdges!==null;){for(f=!1,l=this.m_SortedEdges;l.NextInSEL!==null;){var g=l.NextInSEL,v=new e.IntPoint0;if(l.Curr.X>g.Curr.X){this.IntersectPoint(l,g,v),v.Y<o&&(v=new e.IntPoint2(e.Clipper.TopX(l,o),o));var A=new e.IntersectNode;A.Edge1=l,A.Edge2=g,A.Pt.X=v.X,A.Pt.Y=v.Y,e.use_xyz&&(A.Pt.Z=v.Z),this.m_IntersectList.push(A),this.SwapPositionsInSEL(l,g),f=!0}else l=g}if(l.PrevInSEL!==null)l.PrevInSEL.NextInSEL=null;else break}this.m_SortedEdges=null}},e.Clipper.prototype.EdgesAdjacent=function(o){return o.Edge1.NextInSEL===o.Edge2||o.Edge1.PrevInSEL===o.Edge2},e.Clipper.IntersectNodeSort=function(o,l){return l.Pt.Y-o.Pt.Y},e.Clipper.prototype.FixupIntersectionOrder=function(){this.m_IntersectList.sort(this.m_IntersectNodeComparer),this.CopyAELToSEL();for(var o=this.m_IntersectList.length,l=0;l<o;l++){if(!this.EdgesAdjacent(this.m_IntersectList[l])){for(var f=l+1;f<o&&!this.EdgesAdjacent(this.m_IntersectList[f]);)f++;if(f===o)return!1;var g=this.m_IntersectList[l];this.m_IntersectList[l]=this.m_IntersectList[f],this.m_IntersectList[f]=g}this.SwapPositionsInSEL(this.m_IntersectList[l].Edge1,this.m_IntersectList[l].Edge2)}return!0},e.Clipper.prototype.ProcessIntersectList=function(){for(var o=0,l=this.m_IntersectList.length;o<l;o++){var f=this.m_IntersectList[o];this.IntersectEdges(f.Edge1,f.Edge2,f.Pt),this.SwapPositionsInAEL(f.Edge1,f.Edge2)}this.m_IntersectList.length=0};var ve=function(o){return o<0?Math.ceil(o-.5):Math.round(o)},Fe=function(o){return o<0?Math.ceil(o-.5):Math.floor(o+.5)},ce=function(o){return o<0?-Math.round(Math.abs(o)):Math.round(o)},Re=function(o){return o<0?(o-=.5,o<-2147483648?Math.ceil(o):o|0):(o+=.5,o>2147483647?Math.floor(o):o|0)};s.msie?e.Clipper.Round=ve:s.chromium?e.Clipper.Round=ce:s.safari?e.Clipper.Round=Re:e.Clipper.Round=Fe,e.Clipper.TopX=function(o,l){return l===o.Top.Y?o.Top.X:o.Bot.X+e.Clipper.Round(o.Dx*(l-o.Bot.Y))},e.Clipper.prototype.IntersectPoint=function(o,l,f){f.X=0,f.Y=0;var g,v;if(o.Dx===l.Dx){f.Y=o.Curr.Y,f.X=e.Clipper.TopX(o,f.Y);return}if(o.Delta.X===0)f.X=o.Bot.X,e.ClipperBase.IsHorizontal(l)?f.Y=l.Bot.Y:(v=l.Bot.Y-l.Bot.X/l.Dx,f.Y=e.Clipper.Round(f.X/l.Dx+v));else if(l.Delta.X===0)f.X=l.Bot.X,e.ClipperBase.IsHorizontal(o)?f.Y=o.Bot.Y:(g=o.Bot.Y-o.Bot.X/o.Dx,f.Y=e.Clipper.Round(f.X/o.Dx+g));else{g=o.Bot.X-o.Bot.Y*o.Dx,v=l.Bot.X-l.Bot.Y*l.Dx;var A=(v-g)/(o.Dx-l.Dx);f.Y=e.Clipper.Round(A),Math.abs(o.Dx)<Math.abs(l.Dx)?f.X=e.Clipper.Round(o.Dx*A+g):f.X=e.Clipper.Round(l.Dx*A+v)}if(f.Y<o.Top.Y||f.Y<l.Top.Y){if(o.Top.Y>l.Top.Y)return f.Y=o.Top.Y,f.X=e.Clipper.TopX(l,o.Top.Y),f.X<o.Top.X;f.Y=l.Top.Y,Math.abs(o.Dx)<Math.abs(l.Dx)?f.X=e.Clipper.TopX(o,f.Y):f.X=e.Clipper.TopX(l,f.Y)}f.Y>o.Curr.Y&&(f.Y=o.Curr.Y,Math.abs(o.Dx)>Math.abs(l.Dx)?f.X=e.Clipper.TopX(l,f.Y):f.X=e.Clipper.TopX(o,f.Y))},e.Clipper.prototype.ProcessEdgesAtTopOfScanbeam=function(o){for(var l=this.m_ActiveEdges;l!==null;){var f=this.IsMaxima(l,o);if(f){var g=this.GetMaximaPairEx(l);f=g===null||!e.ClipperBase.IsHorizontal(g)}if(f){this.StrictlySimple&&this.InsertMaxima(l.Top.X);var v=l.PrevInAEL;this.DoMaxima(l),v===null?l=this.m_ActiveEdges:l=v.NextInAEL}else{if(this.IsIntermediate(l,o)&&e.ClipperBase.IsHorizontal(l.NextInLML)?(l=this.UpdateEdgeIntoAEL(l),l.OutIdx>=0&&this.AddOutPt(l,l.Bot),this.AddEdgeToSEL(l)):(l.Curr.X=e.Clipper.TopX(l,o),l.Curr.Y=o),e.use_xyz&&(l.Top.Y===o?l.Curr.Z=l.Top.Z:l.Bot.Y===o?l.Curr.Z=l.Bot.Z:l.Curr.Z=0),this.StrictlySimple){var v=l.PrevInAEL;if(l.OutIdx>=0&&l.WindDelta!==0&&v!==null&&v.OutIdx>=0&&v.Curr.X===l.Curr.X&&v.WindDelta!==0){var A=new e.IntPoint1(l.Curr);e.use_xyz&&this.SetZ(A,v,l);var L=this.AddOutPt(v,A),H=this.AddOutPt(l,A);this.AddJoin(L,H,A)}}l=l.NextInAEL}}for(this.ProcessHorizontals(),this.m_Maxima=null,l=this.m_ActiveEdges;l!==null;){if(this.IsIntermediate(l,o)){var L=null;l.OutIdx>=0&&(L=this.AddOutPt(l,l.Top)),l=this.UpdateEdgeIntoAEL(l);var v=l.PrevInAEL,G=l.NextInAEL;if(v!==null&&v.Curr.X===l.Bot.X&&v.Curr.Y===l.Bot.Y&&L!==null&&v.OutIdx>=0&&v.Curr.Y===v.Top.Y&&e.ClipperBase.SlopesEqual5(l.Curr,l.Top,v.Curr,v.Top,this.m_UseFullRange)&&l.WindDelta!==0&&v.WindDelta!==0){var H=this.AddOutPt(ePrev2,l.Bot);this.AddJoin(L,H,l.Top)}else if(G!==null&&G.Curr.X===l.Bot.X&&G.Curr.Y===l.Bot.Y&&L!==null&&G.OutIdx>=0&&G.Curr.Y===G.Top.Y&&e.ClipperBase.SlopesEqual5(l.Curr,l.Top,G.Curr,G.Top,this.m_UseFullRange)&&l.WindDelta!==0&&G.WindDelta!==0){var H=this.AddOutPt(G,l.Bot);this.AddJoin(L,H,l.Top)}}l=l.NextInAEL}},e.Clipper.prototype.DoMaxima=function(o){var l=this.GetMaximaPairEx(o);if(l===null){o.OutIdx>=0&&this.AddOutPt(o,o.Top),this.DeleteFromAEL(o);return}for(var f=o.NextInAEL;f!==null&&f!==l;)this.IntersectEdges(o,f,o.Top),this.SwapPositionsInAEL(o,f),f=o.NextInAEL;o.OutIdx===-1&&l.OutIdx===-1?(this.DeleteFromAEL(o),this.DeleteFromAEL(l)):o.OutIdx>=0&&l.OutIdx>=0?(o.OutIdx>=0&&this.AddLocalMaxPoly(o,l,o.Top),this.DeleteFromAEL(o),this.DeleteFromAEL(l)):e.use_lines&&o.WindDelta===0?(o.OutIdx>=0&&(this.AddOutPt(o,o.Top),o.OutIdx=e.ClipperBase.Unassigned),this.DeleteFromAEL(o),l.OutIdx>=0&&(this.AddOutPt(l,o.Top),l.OutIdx=e.ClipperBase.Unassigned),this.DeleteFromAEL(l)):e.Error("DoMaxima error")},e.Clipper.ReversePaths=function(o){for(var l=0,f=o.length;l<f;l++)o[l].reverse()},e.Clipper.Orientation=function(o){return e.Clipper.Area(o)>=0},e.Clipper.prototype.PointCount=function(o){if(o===null)return 0;var l=0,f=o;do l++,f=f.Next;while(f!==o);return l},e.Clipper.prototype.BuildResult=function(o){e.Clear(o);for(var l=0,f=this.m_PolyOuts.length;l<f;l++){var g=this.m_PolyOuts[l];if(g.Pts!==null){var v=g.Pts.Prev,A=this.PointCount(v);if(!(A<2)){for(var L=new Array(A),H=0;H<A;H++)L[H]=v.Pt,v=v.Prev;o.push(L)}}}},e.Clipper.prototype.BuildResult2=function(o){o.Clear();for(var l=0,f=this.m_PolyOuts.length;l<f;l++){var g=this.m_PolyOuts[l],v=this.PointCount(g.Pts);if(!(g.IsOpen&&v<2||!g.IsOpen&&v<3)){this.FixHoleLinkage(g);var A=new e.PolyNode;o.m_AllPolys.push(A),g.PolyNode=A,A.m_polygon.length=v;for(var L=g.Pts.Prev,H=0;H<v;H++)A.m_polygon[H]=L.Pt,L=L.Prev}}for(var l=0,f=this.m_PolyOuts.length;l<f;l++){var g=this.m_PolyOuts[l];g.PolyNode!==null&&(g.IsOpen?(g.PolyNode.IsOpen=!0,o.AddChild(g.PolyNode)):g.FirstLeft!==null&&g.FirstLeft.PolyNode!==null?g.FirstLeft.PolyNode.AddChild(g.PolyNode):o.AddChild(g.PolyNode))}},e.Clipper.prototype.FixupOutPolyline=function(o){for(var l=o.Pts,f=l.Prev;l!==f;)if(l=l.Next,e.IntPoint.op_Equality(l.Pt,l.Prev.Pt)){l===f&&(f=l.Prev);var g=l.Prev;g.Next=l.Next,l.Next.Prev=g,l=g}l===l.Prev&&(o.Pts=null)},e.Clipper.prototype.FixupOutPolygon=function(o){var l=null;o.BottomPt=null;for(var f=o.Pts,g=this.PreserveCollinear||this.StrictlySimple;;){if(f.Prev===f||f.Prev===f.Next){o.Pts=null;return}if(e.IntPoint.op_Equality(f.Pt,f.Next.Pt)||e.IntPoint.op_Equality(f.Pt,f.Prev.Pt)||e.ClipperBase.SlopesEqual4(f.Prev.Pt,f.Pt,f.Next.Pt,this.m_UseFullRange)&&(!g||!this.Pt2IsBetweenPt1AndPt3(f.Prev.Pt,f.Pt,f.Next.Pt)))l=null,f.Prev.Next=f.Next,f.Next.Prev=f.Prev,f=f.Prev;else{if(f===l)break;l===null&&(l=f),f=f.Next}}o.Pts=f},e.Clipper.prototype.DupOutPt=function(o,l){var f=new e.OutPt;return f.Pt.X=o.Pt.X,f.Pt.Y=o.Pt.Y,e.use_xyz&&(f.Pt.Z=o.Pt.Z),f.Idx=o.Idx,l?(f.Next=o.Next,f.Prev=o,o.Next.Prev=f,o.Next=f):(f.Prev=o.Prev,f.Next=o,o.Prev.Next=f,o.Prev=f),f},e.Clipper.prototype.GetOverlap=function(o,l,f,g,v){return o<l?f<g?(v.Left=Math.max(o,f),v.Right=Math.min(l,g)):(v.Left=Math.max(o,g),v.Right=Math.min(l,f)):f<g?(v.Left=Math.max(l,f),v.Right=Math.min(o,g)):(v.Left=Math.max(l,g),v.Right=Math.min(o,f)),v.Left<v.Right},e.Clipper.prototype.JoinHorz=function(o,l,f,g,v,A){var L=o.Pt.X>l.Pt.X?e.Direction.dRightToLeft:e.Direction.dLeftToRight,H=f.Pt.X>g.Pt.X?e.Direction.dRightToLeft:e.Direction.dLeftToRight;if(L===H)return!1;if(L===e.Direction.dLeftToRight){for(;o.Next.Pt.X<=v.X&&o.Next.Pt.X>=o.Pt.X&&o.Next.Pt.Y===v.Y;)o=o.Next;A&&o.Pt.X!==v.X&&(o=o.Next),l=this.DupOutPt(o,!A),e.IntPoint.op_Inequality(l.Pt,v)&&(o=l,o.Pt.X=v.X,o.Pt.Y=v.Y,e.use_xyz&&(o.Pt.Z=v.Z),l=this.DupOutPt(o,!A))}else{for(;o.Next.Pt.X>=v.X&&o.Next.Pt.X<=o.Pt.X&&o.Next.Pt.Y===v.Y;)o=o.Next;!A&&o.Pt.X!==v.X&&(o=o.Next),l=this.DupOutPt(o,A),e.IntPoint.op_Inequality(l.Pt,v)&&(o=l,o.Pt.X=v.X,o.Pt.Y=v.Y,e.use_xyz&&(o.Pt.Z=v.Z),l=this.DupOutPt(o,A))}if(H===e.Direction.dLeftToRight){for(;f.Next.Pt.X<=v.X&&f.Next.Pt.X>=f.Pt.X&&f.Next.Pt.Y===v.Y;)f=f.Next;A&&f.Pt.X!==v.X&&(f=f.Next),g=this.DupOutPt(f,!A),e.IntPoint.op_Inequality(g.Pt,v)&&(f=g,f.Pt.X=v.X,f.Pt.Y=v.Y,e.use_xyz&&(f.Pt.Z=v.Z),g=this.DupOutPt(f,!A))}else{for(;f.Next.Pt.X>=v.X&&f.Next.Pt.X<=f.Pt.X&&f.Next.Pt.Y===v.Y;)f=f.Next;!A&&f.Pt.X!==v.X&&(f=f.Next),g=this.DupOutPt(f,A),e.IntPoint.op_Inequality(g.Pt,v)&&(f=g,f.Pt.X=v.X,f.Pt.Y=v.Y,e.use_xyz&&(f.Pt.Z=v.Z),g=this.DupOutPt(f,A))}return L===e.Direction.dLeftToRight===A?(o.Prev=f,f.Next=o,l.Next=g,g.Prev=l):(o.Next=f,f.Prev=o,l.Prev=g,g.Next=l),!0},e.Clipper.prototype.JoinPoints=function(o,l,f){var g=o.OutPt1,v=new e.OutPt,A=o.OutPt2,L=new e.OutPt,H=o.OutPt1.Pt.Y===o.OffPt.Y;if(H&&e.IntPoint.op_Equality(o.OffPt,o.OutPt1.Pt)&&e.IntPoint.op_Equality(o.OffPt,o.OutPt2.Pt)){if(l!==f)return!1;for(v=o.OutPt1.Next;v!==g&&e.IntPoint.op_Equality(v.Pt,o.OffPt);)v=v.Next;var G=v.Pt.Y>o.OffPt.Y;for(L=o.OutPt2.Next;L!==A&&e.IntPoint.op_Equality(L.Pt,o.OffPt);)L=L.Next;var ct=L.Pt.Y>o.OffPt.Y;return G===ct?!1:G?(v=this.DupOutPt(g,!1),L=this.DupOutPt(A,!0),g.Prev=A,A.Next=g,v.Next=L,L.Prev=v,o.OutPt1=g,o.OutPt2=v,!0):(v=this.DupOutPt(g,!0),L=this.DupOutPt(A,!1),g.Next=A,A.Prev=g,v.Prev=L,L.Next=v,o.OutPt1=g,o.OutPt2=v,!0)}else if(H){for(v=g;g.Prev.Pt.Y===g.Pt.Y&&g.Prev!==v&&g.Prev!==A;)g=g.Prev;for(;v.Next.Pt.Y===v.Pt.Y&&v.Next!==g&&v.Next!==A;)v=v.Next;if(v.Next===g||v.Next===A)return!1;for(L=A;A.Prev.Pt.Y===A.Pt.Y&&A.Prev!==L&&A.Prev!==v;)A=A.Prev;for(;L.Next.Pt.Y===L.Pt.Y&&L.Next!==A&&L.Next!==g;)L=L.Next;if(L.Next===A||L.Next===g)return!1;var Dt={Left:null,Right:null};if(!this.GetOverlap(g.Pt.X,v.Pt.X,A.Pt.X,L.Pt.X,Dt))return!1;var wt=Dt.Left,Rt=Dt.Right,re=new e.IntPoint0,Me;return g.Pt.X>=wt&&g.Pt.X<=Rt?(re.X=g.Pt.X,re.Y=g.Pt.Y,e.use_xyz&&(re.Z=g.Pt.Z),Me=g.Pt.X>v.Pt.X):A.Pt.X>=wt&&A.Pt.X<=Rt?(re.X=A.Pt.X,re.Y=A.Pt.Y,e.use_xyz&&(re.Z=A.Pt.Z),Me=A.Pt.X>L.Pt.X):v.Pt.X>=wt&&v.Pt.X<=Rt?(re.X=v.Pt.X,re.Y=v.Pt.Y,e.use_xyz&&(re.Z=v.Pt.Z),Me=v.Pt.X>g.Pt.X):(re.X=L.Pt.X,re.Y=L.Pt.Y,e.use_xyz&&(re.Z=L.Pt.Z),Me=L.Pt.X>A.Pt.X),o.OutPt1=g,o.OutPt2=A,this.JoinHorz(g,v,A,L,re,Me)}else{for(v=g.Next;e.IntPoint.op_Equality(v.Pt,g.Pt)&&v!==g;)v=v.Next;var le=v.Pt.Y>g.Pt.Y||!e.ClipperBase.SlopesEqual4(g.Pt,v.Pt,o.OffPt,this.m_UseFullRange);if(le){for(v=g.Prev;e.IntPoint.op_Equality(v.Pt,g.Pt)&&v!==g;)v=v.Prev;if(v.Pt.Y>g.Pt.Y||!e.ClipperBase.SlopesEqual4(g.Pt,v.Pt,o.OffPt,this.m_UseFullRange))return!1}for(L=A.Next;e.IntPoint.op_Equality(L.Pt,A.Pt)&&L!==A;)L=L.Next;var Ae=L.Pt.Y>A.Pt.Y||!e.ClipperBase.SlopesEqual4(A.Pt,L.Pt,o.OffPt,this.m_UseFullRange);if(Ae){for(L=A.Prev;e.IntPoint.op_Equality(L.Pt,A.Pt)&&L!==A;)L=L.Prev;if(L.Pt.Y>A.Pt.Y||!e.ClipperBase.SlopesEqual4(A.Pt,L.Pt,o.OffPt,this.m_UseFullRange))return!1}return v===g||L===A||v===L||l===f&&le===Ae?!1:le?(v=this.DupOutPt(g,!1),L=this.DupOutPt(A,!0),g.Prev=A,A.Next=g,v.Next=L,L.Prev=v,o.OutPt1=g,o.OutPt2=v,!0):(v=this.DupOutPt(g,!0),L=this.DupOutPt(A,!1),g.Next=A,A.Prev=g,v.Prev=L,L.Next=v,o.OutPt1=g,o.OutPt2=v,!0)}},e.Clipper.GetBounds=function(o){for(var l=0,f=o.length;l<f&&o[l].length===0;)l++;if(l===f)return new e.IntRect(0,0,0,0);var g=new e.IntRect;for(g.left=o[l][0].X,g.right=g.left,g.top=o[l][0].Y,g.bottom=g.top;l<f;l++)for(var v=0,A=o[l].length;v<A;v++)o[l][v].X<g.left?g.left=o[l][v].X:o[l][v].X>g.right&&(g.right=o[l][v].X),o[l][v].Y<g.top?g.top=o[l][v].Y:o[l][v].Y>g.bottom&&(g.bottom=o[l][v].Y);return g},e.Clipper.prototype.GetBounds2=function(o){var l=o,f=new e.IntRect;for(f.left=o.Pt.X,f.right=o.Pt.X,f.top=o.Pt.Y,f.bottom=o.Pt.Y,o=o.Next;o!==l;)o.Pt.X<f.left&&(f.left=o.Pt.X),o.Pt.X>f.right&&(f.right=o.Pt.X),o.Pt.Y<f.top&&(f.top=o.Pt.Y),o.Pt.Y>f.bottom&&(f.bottom=o.Pt.Y),o=o.Next;return f},e.Clipper.PointInPolygon=function(o,l){var f=0,g=l.length;if(g<3)return 0;for(var v=l[0],A=1;A<=g;++A){var L=A===g?l[0]:l[A];if(L.Y===o.Y&&(L.X===o.X||v.Y===o.Y&&L.X>o.X==v.X<o.X))return-1;if(v.Y<o.Y!=L.Y<o.Y){if(v.X>=o.X)if(L.X>o.X)f=1-f;else{var H=(v.X-o.X)*(L.Y-o.Y)-(L.X-o.X)*(v.Y-o.Y);if(H===0)return-1;H>0==L.Y>v.Y&&(f=1-f)}else if(L.X>o.X){var H=(v.X-o.X)*(L.Y-o.Y)-(L.X-o.X)*(v.Y-o.Y);if(H===0)return-1;H>0==L.Y>v.Y&&(f=1-f)}}v=L}return f},e.Clipper.prototype.PointInPolygon=function(o,l){var f=0,g=l,v=o.X,A=o.Y,L=l.Pt.X,H=l.Pt.Y;do{l=l.Next;var G=l.Pt.X,ct=l.Pt.Y;if(ct===A&&(G===v||H===A&&G>v==L<v))return-1;if(H<A!=ct<A){if(L>=v)if(G>v)f=1-f;else{var Dt=(L-v)*(ct-A)-(G-v)*(H-A);if(Dt===0)return-1;Dt>0==ct>H&&(f=1-f)}else if(G>v){var Dt=(L-v)*(ct-A)-(G-v)*(H-A);if(Dt===0)return-1;Dt>0==ct>H&&(f=1-f)}}L=G,H=ct}while(g!==l);return f},e.Clipper.prototype.Poly2ContainsPoly1=function(o,l){var f=o;do{var g=this.PointInPolygon(f.Pt,l);if(g>=0)return g>0;f=f.Next}while(f!==o);return!0},e.Clipper.prototype.FixupFirstLefts1=function(o,l){for(var f,g,v=0,A=this.m_PolyOuts.length;v<A;v++)f=this.m_PolyOuts[v],g=e.Clipper.ParseFirstLeft(f.FirstLeft),f.Pts!==null&&g===o&&this.Poly2ContainsPoly1(f.Pts,l.Pts)&&(f.FirstLeft=l)},e.Clipper.prototype.FixupFirstLefts2=function(o,l){for(var f=l.FirstLeft,g,v,A=0,L=this.m_PolyOuts.length;A<L;A++)g=this.m_PolyOuts[A],!(g.Pts===null||g===l||g===o)&&(v=e.Clipper.ParseFirstLeft(g.FirstLeft),!(v!==f&&v!==o&&v!==l)&&(this.Poly2ContainsPoly1(g.Pts,o.Pts)?g.FirstLeft=o:this.Poly2ContainsPoly1(g.Pts,l.Pts)?g.FirstLeft=l:(g.FirstLeft===o||g.FirstLeft===l)&&(g.FirstLeft=f)))},e.Clipper.prototype.FixupFirstLefts3=function(o,l){for(var f,g,v=0,A=this.m_PolyOuts.length;v<A;v++)f=this.m_PolyOuts[v],g=e.Clipper.ParseFirstLeft(f.FirstLeft),f.Pts!==null&&g===o&&(f.FirstLeft=l)},e.Clipper.ParseFirstLeft=function(o){for(;o!==null&&o.Pts===null;)o=o.FirstLeft;return o},e.Clipper.prototype.JoinCommonEdges=function(){for(var o=0,l=this.m_Joins.length;o<l;o++){var f=this.m_Joins[o],g=this.GetOutRec(f.OutPt1.Idx),v=this.GetOutRec(f.OutPt2.Idx);if(!(g.Pts===null||v.Pts===null)&&!(g.IsOpen||v.IsOpen)){var A;g===v?A=g:this.OutRec1RightOfOutRec2(g,v)?A=v:this.OutRec1RightOfOutRec2(v,g)?A=g:A=this.GetLowermostRec(g,v),this.JoinPoints(f,g,v)&&(g===v?(g.Pts=f.OutPt1,g.BottomPt=null,v=this.CreateOutRec(),v.Pts=f.OutPt2,this.UpdateOutPtIdxs(v),this.Poly2ContainsPoly1(v.Pts,g.Pts)?(v.IsHole=!g.IsHole,v.FirstLeft=g,this.m_UsingPolyTree&&this.FixupFirstLefts2(v,g),(v.IsHole^this.ReverseSolution)==this.Area$1(v)>0&&this.ReversePolyPtLinks(v.Pts)):this.Poly2ContainsPoly1(g.Pts,v.Pts)?(v.IsHole=g.IsHole,g.IsHole=!v.IsHole,v.FirstLeft=g.FirstLeft,g.FirstLeft=v,this.m_UsingPolyTree&&this.FixupFirstLefts2(g,v),(g.IsHole^this.ReverseSolution)==this.Area$1(g)>0&&this.ReversePolyPtLinks(g.Pts)):(v.IsHole=g.IsHole,v.FirstLeft=g.FirstLeft,this.m_UsingPolyTree&&this.FixupFirstLefts1(g,v))):(v.Pts=null,v.BottomPt=null,v.Idx=g.Idx,g.IsHole=A.IsHole,A===v&&(g.FirstLeft=v.FirstLeft),v.FirstLeft=g,this.m_UsingPolyTree&&this.FixupFirstLefts3(v,g)))}}},e.Clipper.prototype.UpdateOutPtIdxs=function(o){var l=o.Pts;do l.Idx=o.Idx,l=l.Prev;while(l!==o.Pts)},e.Clipper.prototype.DoSimplePolygons=function(){for(var o=0;o<this.m_PolyOuts.length;){var l=this.m_PolyOuts[o++],f=l.Pts;if(!(f===null||l.IsOpen))do{for(var g=f.Next;g!==l.Pts;){if(e.IntPoint.op_Equality(f.Pt,g.Pt)&&g.Next!==f&&g.Prev!==f){var v=f.Prev,A=g.Prev;f.Prev=A,A.Next=f,g.Prev=v,v.Next=g,l.Pts=f;var L=this.CreateOutRec();L.Pts=g,this.UpdateOutPtIdxs(L),this.Poly2ContainsPoly1(L.Pts,l.Pts)?(L.IsHole=!l.IsHole,L.FirstLeft=l,this.m_UsingPolyTree&&this.FixupFirstLefts2(L,l)):this.Poly2ContainsPoly1(l.Pts,L.Pts)?(L.IsHole=l.IsHole,l.IsHole=!L.IsHole,L.FirstLeft=l.FirstLeft,l.FirstLeft=L,this.m_UsingPolyTree&&this.FixupFirstLefts2(l,L)):(L.IsHole=l.IsHole,L.FirstLeft=l.FirstLeft,this.m_UsingPolyTree&&this.FixupFirstLefts1(l,L)),g=f}g=g.Next}f=f.Next}while(f!==l.Pts)}},e.Clipper.Area=function(o){if(!Array.isArray(o))return 0;var l=o.length;if(l<3)return 0;for(var f=0,g=0,v=l-1;g<l;++g)f+=(o[v].X+o[g].X)*(o[v].Y-o[g].Y),v=g;return-f*.5},e.Clipper.prototype.Area=function(o){var l=o;if(o===null)return 0;var f=0;do f=f+(o.Prev.Pt.X+o.Pt.X)*(o.Prev.Pt.Y-o.Pt.Y),o=o.Next;while(o!==l);return f*.5},e.Clipper.prototype.Area$1=function(o){return this.Area(o.Pts)},e.Clipper.SimplifyPolygon=function(o,l){var f=new Array,g=new e.Clipper(0);return g.StrictlySimple=!0,g.AddPath(o,e.PolyType.ptSubject,!0),g.Execute(e.ClipType.ctUnion,f,l,l),f},e.Clipper.SimplifyPolygons=function(o,l){typeof l>"u"&&(l=e.PolyFillType.pftEvenOdd);var f=new Array,g=new e.Clipper(0);return g.StrictlySimple=!0,g.AddPaths(o,e.PolyType.ptSubject,!0),g.Execute(e.ClipType.ctUnion,f,l,l),f},e.Clipper.DistanceSqrd=function(o,l){var f=o.X-l.X,g=o.Y-l.Y;return f*f+g*g},e.Clipper.DistanceFromLineSqrd=function(o,l,f){var g=l.Y-f.Y,v=f.X-l.X,A=g*l.X+v*l.Y;return A=g*o.X+v*o.Y-A,A*A/(g*g+v*v)},e.Clipper.SlopesNearCollinear=function(o,l,f,g){return Math.abs(o.X-l.X)>Math.abs(o.Y-l.Y)?o.X>l.X==o.X<f.X?e.Clipper.DistanceFromLineSqrd(o,l,f)<g:l.X>o.X==l.X<f.X?e.Clipper.DistanceFromLineSqrd(l,o,f)<g:e.Clipper.DistanceFromLineSqrd(f,o,l)<g:o.Y>l.Y==o.Y<f.Y?e.Clipper.DistanceFromLineSqrd(o,l,f)<g:l.Y>o.Y==l.Y<f.Y?e.Clipper.DistanceFromLineSqrd(l,o,f)<g:e.Clipper.DistanceFromLineSqrd(f,o,l)<g},e.Clipper.PointsAreClose=function(o,l,f){var g=o.X-l.X,v=o.Y-l.Y;return g*g+v*v<=f},e.Clipper.ExcludeOp=function(o){var l=o.Prev;return l.Next=o.Next,o.Next.Prev=l,l.Idx=0,l},e.Clipper.CleanPolygon=function(o,l){typeof l>"u"&&(l=1.415);var f=o.length;if(f===0)return new Array;for(var g=new Array(f),v=0;v<f;++v)g[v]=new e.OutPt;for(var v=0;v<f;++v)g[v].Pt=o[v],g[v].Next=g[(v+1)%f],g[v].Next.Prev=g[v],g[v].Idx=0;for(var A=l*l,L=g[0];L.Idx===0&&L.Next!==L.Prev;)e.Clipper.PointsAreClose(L.Pt,L.Prev.Pt,A)?(L=e.Clipper.ExcludeOp(L),f--):e.Clipper.PointsAreClose(L.Prev.Pt,L.Next.Pt,A)?(e.Clipper.ExcludeOp(L.Next),L=e.Clipper.ExcludeOp(L),f-=2):e.Clipper.SlopesNearCollinear(L.Prev.Pt,L.Pt,L.Next.Pt,A)?(L=e.Clipper.ExcludeOp(L),f--):(L.Idx=1,L=L.Next);f<3&&(f=0);for(var H=new Array(f),v=0;v<f;++v)H[v]=new e.IntPoint1(L.Pt),L=L.Next;return g=null,H},e.Clipper.CleanPolygons=function(o,l){for(var f=new Array(o.length),g=0,v=o.length;g<v;g++)f[g]=e.Clipper.CleanPolygon(o[g],l);return f},e.Clipper.Minkowski=function(o,l,f,g){var v=g?1:0,A=o.length,L=l.length,H=new Array;if(f)for(var G=0;G<L;G++){for(var ct=new Array(A),Dt=0,wt=o.length,Rt=o[Dt];Dt<wt;Dt++,Rt=o[Dt])ct[Dt]=new e.IntPoint2(l[G].X+Rt.X,l[G].Y+Rt.Y);H.push(ct)}else for(var G=0;G<L;G++){for(var ct=new Array(A),Dt=0,wt=o.length,Rt=o[Dt];Dt<wt;Dt++,Rt=o[Dt])ct[Dt]=new e.IntPoint2(l[G].X-Rt.X,l[G].Y-Rt.Y);H.push(ct)}for(var re=new Array,G=0;G<L-1+v;G++)for(var Dt=0;Dt<A;Dt++){var Me=new Array;Me.push(H[G%L][Dt%A]),Me.push(H[(G+1)%L][Dt%A]),Me.push(H[(G+1)%L][(Dt+1)%A]),Me.push(H[G%L][(Dt+1)%A]),e.Clipper.Orientation(Me)||Me.reverse(),re.push(Me)}return re},e.Clipper.MinkowskiSum=function(o,l,f){if(l[0]instanceof Array){for(var v=l,L=new e.Paths,A=new e.Clipper,H=0;H<v.length;++H){var G=e.Clipper.Minkowski(o,v[H],!0,f);if(A.AddPaths(G,e.PolyType.ptSubject,!0),f){var g=e.Clipper.TranslatePath(v[H],o[0]);A.AddPath(g,e.PolyType.ptClip,!0)}}return A.Execute(e.ClipType.ctUnion,L,e.PolyFillType.pftNonZero,e.PolyFillType.pftNonZero),L}else{var g=l,v=e.Clipper.Minkowski(o,g,!0,f),A=new e.Clipper;return A.AddPaths(v,e.PolyType.ptSubject,!0),A.Execute(e.ClipType.ctUnion,v,e.PolyFillType.pftNonZero,e.PolyFillType.pftNonZero),v}},e.Clipper.TranslatePath=function(o,l){for(var f=new e.Path,g=0;g<o.length;g++)f.push(new e.IntPoint2(o[g].X+l.X,o[g].Y+l.Y));return f},e.Clipper.MinkowskiDiff=function(o,l){var f=e.Clipper.Minkowski(o,l,!1,!0),g=new e.Clipper;return g.AddPaths(f,e.PolyType.ptSubject,!0),g.Execute(e.ClipType.ctUnion,f,e.PolyFillType.pftNonZero,e.PolyFillType.pftNonZero),f},e.Clipper.PolyTreeToPaths=function(o){var l=new Array;return e.Clipper.AddPolyNodeToPaths(o,e.Clipper.NodeType.ntAny,l),l},e.Clipper.AddPolyNodeToPaths=function(o,l,f){var g=!0;switch(l){case e.Clipper.NodeType.ntOpen:return;case e.Clipper.NodeType.ntClosed:g=!o.IsOpen;break;default:break}o.m_polygon.length>0&&g&&f.push(o.m_polygon);for(var v=0,A=o.Childs(),L=A.length,H=A[v];v<L;v++,H=A[v])e.Clipper.AddPolyNodeToPaths(H,l,f)},e.Clipper.OpenPathsFromPolyTree=function(o){for(var l=new e.Paths,f=0,g=o.ChildCount();f<g;f++)o.Childs()[f].IsOpen&&l.push(o.Childs()[f].m_polygon);return l},e.Clipper.ClosedPathsFromPolyTree=function(o){var l=new e.Paths;return e.Clipper.AddPolyNodeToPaths(o,e.Clipper.NodeType.ntClosed,l),l},de(e.Clipper,e.ClipperBase),e.Clipper.NodeType={ntAny:0,ntOpen:1,ntClosed:2},e.ClipperOffset=function(o,l){typeof o>"u"&&(o=2),typeof l>"u"&&(l=e.ClipperOffset.def_arc_tolerance),this.m_destPolys=new e.Paths,this.m_srcPoly=new e.Path,this.m_destPoly=new e.Path,this.m_normals=new Array,this.m_delta=0,this.m_sinA=0,this.m_sin=0,this.m_cos=0,this.m_miterLim=0,this.m_StepsPerRad=0,this.m_lowest=new e.IntPoint0,this.m_polyNodes=new e.PolyNode,this.MiterLimit=o,this.ArcTolerance=l,this.m_lowest.X=-1},e.ClipperOffset.two_pi=6.28318530717959,e.ClipperOffset.def_arc_tolerance=.25,e.ClipperOffset.prototype.Clear=function(){e.Clear(this.m_polyNodes.Childs()),this.m_lowest.X=-1},e.ClipperOffset.Round=e.Clipper.Round,e.ClipperOffset.prototype.AddPath=function(o,l,f){var g=o.length-1;if(!(g<0)){var v=new e.PolyNode;if(v.m_jointype=l,v.m_endtype=f,f===e.EndType.etClosedLine||f===e.EndType.etClosedPolygon)for(;g>0&&e.IntPoint.op_Equality(o[0],o[g]);)g--;v.m_polygon.push(o[0]);for(var A=0,L=0,H=1;H<=g;H++)e.IntPoint.op_Inequality(v.m_polygon[A],o[H])&&(A++,v.m_polygon.push(o[H]),(o[H].Y>v.m_polygon[L].Y||o[H].Y===v.m_polygon[L].Y&&o[H].X<v.m_polygon[L].X)&&(L=A));if(!(f===e.EndType.etClosedPolygon&&A<2)&&(this.m_polyNodes.AddChild(v),f===e.EndType.etClosedPolygon))if(this.m_lowest.X<0)this.m_lowest=new e.IntPoint2(this.m_polyNodes.ChildCount()-1,L);else{var G=this.m_polyNodes.Childs()[this.m_lowest.X].m_polygon[this.m_lowest.Y];(v.m_polygon[L].Y>G.Y||v.m_polygon[L].Y===G.Y&&v.m_polygon[L].X<G.X)&&(this.m_lowest=new e.IntPoint2(this.m_polyNodes.ChildCount()-1,L))}}},e.ClipperOffset.prototype.AddPaths=function(o,l,f){for(var g=0,v=o.length;g<v;g++)this.AddPath(o[g],l,f)},e.ClipperOffset.prototype.FixOrientations=function(){if(this.m_lowest.X>=0&&!e.Clipper.Orientation(this.m_polyNodes.Childs()[this.m_lowest.X].m_polygon))for(var o=0;o<this.m_polyNodes.ChildCount();o++){var l=this.m_polyNodes.Childs()[o];(l.m_endtype===e.EndType.etClosedPolygon||l.m_endtype===e.EndType.etClosedLine&&e.Clipper.Orientation(l.m_polygon))&&l.m_polygon.reverse()}else for(var o=0;o<this.m_polyNodes.ChildCount();o++){var l=this.m_polyNodes.Childs()[o];l.m_endtype===e.EndType.etClosedLine&&!e.Clipper.Orientation(l.m_polygon)&&l.m_polygon.reverse()}},e.ClipperOffset.GetUnitNormal=function(o,l){var f=l.X-o.X,g=l.Y-o.Y;if(f===0&&g===0)return new e.DoublePoint2(0,0);var v=1/Math.sqrt(f*f+g*g);return f*=v,g*=v,new e.DoublePoint2(g,-f)},e.ClipperOffset.prototype.DoOffset=function(o){if(this.m_destPolys=new Array,this.m_delta=o,e.ClipperBase.near_zero(o)){for(var l=0;l<this.m_polyNodes.ChildCount();l++){var f=this.m_polyNodes.Childs()[l];f.m_endtype===e.EndType.etClosedPolygon&&this.m_destPolys.push(f.m_polygon)}return}this.MiterLimit>2?this.m_miterLim=2/(this.MiterLimit*this.MiterLimit):this.m_miterLim=.5;var g;this.ArcTolerance<=0?g=e.ClipperOffset.def_arc_tolerance:this.ArcTolerance>Math.abs(o)*e.ClipperOffset.def_arc_tolerance?g=Math.abs(o)*e.ClipperOffset.def_arc_tolerance:g=this.ArcTolerance;var v=3.14159265358979/Math.acos(1-g/Math.abs(o));this.m_sin=Math.sin(e.ClipperOffset.two_pi/v),this.m_cos=Math.cos(e.ClipperOffset.two_pi/v),this.m_StepsPerRad=v/e.ClipperOffset.two_pi,o<0&&(this.m_sin=-this.m_sin);for(var l=0;l<this.m_polyNodes.ChildCount();l++){var f=this.m_polyNodes.Childs()[l];this.m_srcPoly=f.m_polygon;var A=this.m_srcPoly.length;if(!(A===0||o<=0&&(A<3||f.m_endtype!==e.EndType.etClosedPolygon))){if(this.m_destPoly=new Array,A===1){if(f.m_jointype===e.JoinType.jtRound)for(var L=1,H=0,G=1;G<=v;G++){this.m_destPoly.push(new e.IntPoint2(e.ClipperOffset.Round(this.m_srcPoly[0].X+L*o),e.ClipperOffset.Round(this.m_srcPoly[0].Y+H*o)));var ct=L;L=L*this.m_cos-this.m_sin*H,H=ct*this.m_sin+H*this.m_cos}else for(var L=-1,H=-1,G=0;G<4;++G)this.m_destPoly.push(new e.IntPoint2(e.ClipperOffset.Round(this.m_srcPoly[0].X+L*o),e.ClipperOffset.Round(this.m_srcPoly[0].Y+H*o))),L<0?L=1:H<0?H=1:L=-1;this.m_destPolys.push(this.m_destPoly);continue}this.m_normals.length=0;for(var G=0;G<A-1;G++)this.m_normals.push(e.ClipperOffset.GetUnitNormal(this.m_srcPoly[G],this.m_srcPoly[G+1]));if(f.m_endtype===e.EndType.etClosedLine||f.m_endtype===e.EndType.etClosedPolygon?this.m_normals.push(e.ClipperOffset.GetUnitNormal(this.m_srcPoly[A-1],this.m_srcPoly[0])):this.m_normals.push(new e.DoublePoint1(this.m_normals[A-2])),f.m_endtype===e.EndType.etClosedPolygon){for(var Dt=A-1,G=0;G<A;G++)Dt=this.OffsetPoint(G,Dt,f.m_jointype);this.m_destPolys.push(this.m_destPoly)}else if(f.m_endtype===e.EndType.etClosedLine){for(var Dt=A-1,G=0;G<A;G++)Dt=this.OffsetPoint(G,Dt,f.m_jointype);this.m_destPolys.push(this.m_destPoly),this.m_destPoly=new Array;for(var wt=this.m_normals[A-1],G=A-1;G>0;G--)this.m_normals[G]=new e.DoublePoint2(-this.m_normals[G-1].X,-this.m_normals[G-1].Y);this.m_normals[0]=new e.DoublePoint2(-wt.X,-wt.Y),Dt=0;for(var G=A-1;G>=0;G--)Dt=this.OffsetPoint(G,Dt,f.m_jointype);this.m_destPolys.push(this.m_destPoly)}else{for(var Dt=0,G=1;G<A-1;++G)Dt=this.OffsetPoint(G,Dt,f.m_jointype);var Rt;if(f.m_endtype===e.EndType.etOpenButt){var G=A-1;Rt=new e.IntPoint2(e.ClipperOffset.Round(this.m_srcPoly[G].X+this.m_normals[G].X*o),e.ClipperOffset.Round(this.m_srcPoly[G].Y+this.m_normals[G].Y*o)),this.m_destPoly.push(Rt),Rt=new e.IntPoint2(e.ClipperOffset.Round(this.m_srcPoly[G].X-this.m_normals[G].X*o),e.ClipperOffset.Round(this.m_srcPoly[G].Y-this.m_normals[G].Y*o)),this.m_destPoly.push(Rt)}else{var G=A-1;Dt=A-2,this.m_sinA=0,this.m_normals[G]=new e.DoublePoint2(-this.m_normals[G].X,-this.m_normals[G].Y),f.m_endtype===e.EndType.etOpenSquare?this.DoSquare(G,Dt):this.DoRound(G,Dt)}for(var G=A-1;G>0;G--)this.m_normals[G]=new e.DoublePoint2(-this.m_normals[G-1].X,-this.m_normals[G-1].Y);this.m_normals[0]=new e.DoublePoint2(-this.m_normals[1].X,-this.m_normals[1].Y),Dt=A-1;for(var G=Dt-1;G>0;--G)Dt=this.OffsetPoint(G,Dt,f.m_jointype);f.m_endtype===e.EndType.etOpenButt?(Rt=new e.IntPoint2(e.ClipperOffset.Round(this.m_srcPoly[0].X-this.m_normals[0].X*o),e.ClipperOffset.Round(this.m_srcPoly[0].Y-this.m_normals[0].Y*o)),this.m_destPoly.push(Rt),Rt=new e.IntPoint2(e.ClipperOffset.Round(this.m_srcPoly[0].X+this.m_normals[0].X*o),e.ClipperOffset.Round(this.m_srcPoly[0].Y+this.m_normals[0].Y*o)),this.m_destPoly.push(Rt)):(Dt=1,this.m_sinA=0,f.m_endtype===e.EndType.etOpenSquare?this.DoSquare(0,1):this.DoRound(0,1)),this.m_destPolys.push(this.m_destPoly)}}}},e.ClipperOffset.prototype.Execute=function(){var o=arguments,l=o[0]instanceof e.PolyTree;if(l){var f=o[0],g=o[1];f.Clear(),this.FixOrientations(),this.DoOffset(g);var v=new e.Clipper(0);if(v.AddPaths(this.m_destPolys,e.PolyType.ptSubject,!0),g>0)v.Execute(e.ClipType.ctUnion,f,e.PolyFillType.pftPositive,e.PolyFillType.pftPositive);else{var A=e.Clipper.GetBounds(this.m_destPolys),L=new e.Path;if(L.push(new e.IntPoint2(A.left-10,A.bottom+10)),L.push(new e.IntPoint2(A.right+10,A.bottom+10)),L.push(new e.IntPoint2(A.right+10,A.top-10)),L.push(new e.IntPoint2(A.left-10,A.top-10)),v.AddPath(L,e.PolyType.ptSubject,!0),v.ReverseSolution=!0,v.Execute(e.ClipType.ctUnion,f,e.PolyFillType.pftNegative,e.PolyFillType.pftNegative),f.ChildCount()===1&&f.Childs()[0].ChildCount()>0){var H=f.Childs()[0];f.Childs()[0]=H.Childs()[0],f.Childs()[0].m_Parent=f;for(var G=1;G<H.ChildCount();G++)f.AddChild(H.Childs()[G])}else f.Clear()}}else{var f=o[0],g=o[1];e.Clear(f),this.FixOrientations(),this.DoOffset(g);var v=new e.Clipper(0);if(v.AddPaths(this.m_destPolys,e.PolyType.ptSubject,!0),g>0)v.Execute(e.ClipType.ctUnion,f,e.PolyFillType.pftPositive,e.PolyFillType.pftPositive);else{var A=e.Clipper.GetBounds(this.m_destPolys),L=new e.Path;L.push(new e.IntPoint2(A.left-10,A.bottom+10)),L.push(new e.IntPoint2(A.right+10,A.bottom+10)),L.push(new e.IntPoint2(A.right+10,A.top-10)),L.push(new e.IntPoint2(A.left-10,A.top-10)),v.AddPath(L,e.PolyType.ptSubject,!0),v.ReverseSolution=!0,v.Execute(e.ClipType.ctUnion,f,e.PolyFillType.pftNegative,e.PolyFillType.pftNegative),f.length>0&&f.splice(0,1)}}},e.ClipperOffset.prototype.OffsetPoint=function(o,l,f){if(this.m_sinA=this.m_normals[l].X*this.m_normals[o].Y-this.m_normals[o].X*this.m_normals[l].Y,Math.abs(this.m_sinA*this.m_delta)<1){var g=this.m_normals[l].X*this.m_normals[o].X+this.m_normals[o].Y*this.m_normals[l].Y;if(g>0)return this.m_destPoly.push(new e.IntPoint2(e.ClipperOffset.Round(this.m_srcPoly[o].X+this.m_normals[l].X*this.m_delta),e.ClipperOffset.Round(this.m_srcPoly[o].Y+this.m_normals[l].Y*this.m_delta))),l}else this.m_sinA>1?this.m_sinA=1:this.m_sinA<-1&&(this.m_sinA=-1);if(this.m_sinA*this.m_delta<0)this.m_destPoly.push(new e.IntPoint2(e.ClipperOffset.Round(this.m_srcPoly[o].X+this.m_normals[l].X*this.m_delta),e.ClipperOffset.Round(this.m_srcPoly[o].Y+this.m_normals[l].Y*this.m_delta))),this.m_destPoly.push(new e.IntPoint1(this.m_srcPoly[o])),this.m_destPoly.push(new e.IntPoint2(e.ClipperOffset.Round(this.m_srcPoly[o].X+this.m_normals[o].X*this.m_delta),e.ClipperOffset.Round(this.m_srcPoly[o].Y+this.m_normals[o].Y*this.m_delta)));else switch(f){case e.JoinType.jtMiter:{var v=1+(this.m_normals[o].X*this.m_normals[l].X+this.m_normals[o].Y*this.m_normals[l].Y);v>=this.m_miterLim?this.DoMiter(o,l,v):this.DoSquare(o,l);break}case e.JoinType.jtSquare:this.DoSquare(o,l);break;case e.JoinType.jtRound:this.DoRound(o,l);break}return l=o,l},e.ClipperOffset.prototype.DoSquare=function(o,l){var f=Math.tan(Math.atan2(this.m_sinA,this.m_normals[l].X*this.m_normals[o].X+this.m_normals[l].Y*this.m_normals[o].Y)/4);this.m_destPoly.push(new e.IntPoint2(e.ClipperOffset.Round(this.m_srcPoly[o].X+this.m_delta*(this.m_normals[l].X-this.m_normals[l].Y*f)),e.ClipperOffset.Round(this.m_srcPoly[o].Y+this.m_delta*(this.m_normals[l].Y+this.m_normals[l].X*f)))),this.m_destPoly.push(new e.IntPoint2(e.ClipperOffset.Round(this.m_srcPoly[o].X+this.m_delta*(this.m_normals[o].X+this.m_normals[o].Y*f)),e.ClipperOffset.Round(this.m_srcPoly[o].Y+this.m_delta*(this.m_normals[o].Y-this.m_normals[o].X*f))))},e.ClipperOffset.prototype.DoMiter=function(o,l,f){var g=this.m_delta/f;this.m_destPoly.push(new e.IntPoint2(e.ClipperOffset.Round(this.m_srcPoly[o].X+(this.m_normals[l].X+this.m_normals[o].X)*g),e.ClipperOffset.Round(this.m_srcPoly[o].Y+(this.m_normals[l].Y+this.m_normals[o].Y)*g)))},e.ClipperOffset.prototype.DoRound=function(o,l){for(var f=Math.atan2(this.m_sinA,this.m_normals[l].X*this.m_normals[o].X+this.m_normals[l].Y*this.m_normals[o].Y),g=Math.max(e.Cast_Int32(e.ClipperOffset.Round(this.m_StepsPerRad*Math.abs(f))),1),v=this.m_normals[l].X,A=this.m_normals[l].Y,L,H=0;H<g;++H)this.m_destPoly.push(new e.IntPoint2(e.ClipperOffset.Round(this.m_srcPoly[o].X+v*this.m_delta),e.ClipperOffset.Round(this.m_srcPoly[o].Y+A*this.m_delta))),L=v,v=v*this.m_cos-this.m_sin*A,A=L*this.m_sin+A*this.m_cos;this.m_destPoly.push(new e.IntPoint2(e.ClipperOffset.Round(this.m_srcPoly[o].X+this.m_normals[o].X*this.m_delta),e.ClipperOffset.Round(this.m_srcPoly[o].Y+this.m_normals[o].Y*this.m_delta)))},e.Error=function(o){try{throw new Error(o)}catch(l){alert(l.message)}},e.JS={},e.JS.AreaOfPolygon=function(o,l){return l||(l=1),e.Clipper.Area(o)/(l*l)},e.JS.AreaOfPolygons=function(o,l){l||(l=1);for(var f=0,g=0;g<o.length;g++)f+=e.Clipper.Area(o[g]);return f/(l*l)},e.JS.BoundsOfPath=function(o,l){return e.JS.BoundsOfPaths([o],l)},e.JS.BoundsOfPaths=function(o,l){l||(l=1);var f=e.Clipper.GetBounds(o);return f.left/=l,f.bottom/=l,f.right/=l,f.top/=l,f},e.JS.Clean=function(g,l){if(!(g instanceof Array))return[];var f=g[0]instanceof Array,g=e.JS.Clone(g);if(typeof l!="number"||l===null)return e.Error("Delta is not a number in Clean()."),g;if(g.length===0||g.length===1&&g[0].length===0||l<0)return g;f||(g=[g]);for(var v=g.length,A,L,H,G,ct,Dt,wt,Rt=[],re=0;re<v;re++)if(L=g[re],A=L.length,A!==0){if(A<3){H=L,Rt.push(H);continue}for(H=L,G=l*l,ct=L[0],Dt=1,wt=1;wt<A;wt++)(L[wt].X-ct.X)*(L[wt].X-ct.X)+(L[wt].Y-ct.Y)*(L[wt].Y-ct.Y)<=G||(H[Dt]=L[wt],ct=L[wt],Dt++);ct=L[Dt-1],(L[0].X-ct.X)*(L[0].X-ct.X)+(L[0].Y-ct.Y)*(L[0].Y-ct.Y)<=G&&Dt--,Dt<A&&H.splice(Dt,A-Dt),H.length&&Rt.push(H)}return!f&&Rt.length?Rt=Rt[0]:!f&&Rt.length===0?Rt=[]:f&&Rt.length===0&&(Rt=[[]]),Rt},e.JS.Clone=function(o){if(!(o instanceof Array))return[];if(o.length===0)return[];if(o.length===1&&o[0].length===0)return[[]];var l=o[0]instanceof Array;l||(o=[o]);var f=o.length,g,v,A,L,H=new Array(f);for(v=0;v<f;v++){for(g=o[v].length,L=new Array(g),A=0;A<g;A++)L[A]={X:o[v][A].X,Y:o[v][A].Y};H[v]=L}return l||(H=H[0]),H},e.JS.Lighten=function(o,l){if(!(o instanceof Array))return[];if(typeof l!="number"||l===null)return e.Error("Tolerance is not a number in Lighten()."),e.JS.Clone(o);if(o.length===0||o.length===1&&o[0].length===0||l<0)return e.JS.Clone(o);var f=o[0]instanceof Array;f||(o=[o]);var g,v,A,L,H,G,ct,Dt,wt,Rt,re,Me,le,Ae,Qe,kn,Ks,Fp=o.length,Op=l*l,js=[];for(g=0;g<Fp;g++)if(A=o[g],G=A.length,G!==0){for(L=0;L<1e6;L++){for(H=[],G=A.length,A[G-1].X!==A[0].X||A[G-1].Y!==A[0].Y?(Me=1,A.push({X:A[0].X,Y:A[0].Y}),G=A.length):Me=0,re=[],v=0;v<G-2;v++)ct=A[v],wt=A[v+1],Dt=A[v+2],kn=ct.X,Ks=ct.Y,le=Dt.X-kn,Ae=Dt.Y-Ks,(le!==0||Ae!==0)&&(Qe=((wt.X-kn)*le+(wt.Y-Ks)*Ae)/(le*le+Ae*Ae),Qe>1?(kn=Dt.X,Ks=Dt.Y):Qe>0&&(kn+=le*Qe,Ks+=Ae*Qe)),le=wt.X-kn,Ae=wt.Y-Ks,Rt=le*le+Ae*Ae,Rt<=Op&&(re[v+1]=1,v++);for(H.push({X:A[0].X,Y:A[0].Y}),v=1;v<G-1;v++)re[v]||H.push({X:A[v].X,Y:A[v].Y});if(H.push({X:A[G-1].X,Y:A[G-1].Y}),Me&&A.pop(),re.length)A=H;else break}G=H.length,H[G-1].X===H[0].X&&H[G-1].Y===H[0].Y&&H.pop(),H.length>2&&js.push(H)}return f||(js=js[0]),typeof js>"u"&&(js=[]),js},e.JS.PerimeterOfPath=function(o,l,f){if(typeof o>"u")return 0;var g=Math.sqrt,v=0,A,L,H=0,G=0,ct=0,Dt=0,wt=o.length;if(wt<2)return 0;for(l&&(o[wt]=o[0],wt++);--wt;)A=o[wt],H=A.X,G=A.Y,L=o[wt-1],ct=L.X,Dt=L.Y,v+=g((H-ct)*(H-ct)+(G-Dt)*(G-Dt));return l&&o.pop(),v/f},e.JS.PerimeterOfPaths=function(o,l,f){f||(f=1);for(var g=0,v=0;v<o.length;v++)g+=e.JS.PerimeterOfPath(o[v],l,f);return g},e.JS.ScaleDownPath=function(o,l){var f,g;for(l||(l=1),f=o.length;f--;)g=o[f],g.X=g.X/l,g.Y=g.Y/l},e.JS.ScaleDownPaths=function(o,l){var f,g,v;for(l||(l=1),f=o.length;f--;)for(g=o[f].length;g--;)v=o[f][g],v.X=v.X/l,v.Y=v.Y/l},e.JS.ScaleUpPath=function(o,l){var f,g,v=Math.round;for(l||(l=1),f=o.length;f--;)g=o[f],g.X=v(g.X*l),g.Y=v(g.Y*l)},e.JS.ScaleUpPaths=function(o,l){var f,g,v,A=Math.round;for(l||(l=1),f=o.length;f--;)for(g=o[f].length;g--;)v=o[f][g],v.X=A(v.X*l),v.Y=A(v.Y*l)},e.ExPolygons=function(){return[]},e.ExPolygon=function(){this.outer=null,this.holes=null},e.JS.AddOuterPolyNodeToExPolygons=function(o,l){var f=new e.ExPolygon;f.outer=o.Contour();var g=o.Childs(),v=g.length;f.holes=new Array(v);var A,L,H,G,ct,Dt;for(H=0;H<v;H++)for(A=g[H],f.holes[H]=A.Contour(),G=0,ct=A.Childs(),Dt=ct.length;G<Dt;G++)L=ct[G],e.JS.AddOuterPolyNodeToExPolygons(L,l);l.push(f)},e.JS.ExPolygonsToPaths=function(o){var l,f,g,v,A=new e.Paths;for(l=0,g=o.length;l<g;l++)for(A.push(o[l].outer),f=0,v=o[l].holes.length;f<v;f++)A.push(o[l].holes[f]);return A},e.JS.PolyTreeToExPolygons=function(o){var l=new e.ExPolygons,f,g,v,A;for(g=0,v=o.Childs(),A=v.length;g<A;g++)f=v[g],e.JS.AddOuterPolyNodeToExPolygons(f,l);return l}})()});var cs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},hs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Af=0,Ph=1,Ef=2;var Rs=1,Pf=2,Ir=3,Mi=0,xn=1,vn=2,Vi=0,Rr=1,Ch=2,Ih=3,Rh=4,Ml=5;var Ls=100,Cf=101,If=102,Rf=103,Lf=104,Df=200,Ds=201,Nf=202,Ff=203,Lh=204,Dh=205,Of=206,Bf=207,Uf=208,kf=209,zf=210,Gf=211,Vf=212,Hf=213,Xf=214,Va=0,Ha=1,Xa=2,pr=3,Wa=4,Ya=5,qa=6,Za=7,Sl=0,Wf=1,Yf=2,Si=0,Nh=1,Fh=2,Oh=3,Bh=4,Uh=5,kh=6,Fo=7;var zh=300,Hi=301,us=302,Oo=303,Bo=304,ns=1e3,pi=1001,Ja=1002,rn=1003,bl=1004;var Gh=1005;var Cn=1006,qf=1007;var Ns=1008;var Fn=1009,Vh=1010,Hh=1011,Lr=1012,Tl=1013,hi=1014,On=1015,Zn=1016,wl=1017,Al=1018,Fs=1020,Xh=35902,Wh=35899,Yh=1021,qh=1022,ui=1023,gi=1026,bi=1027,El=1028,Pl=1029,fs=1030,Cl=1031;var Il=1033,Uo=33776,ko=33777,zo=33778,Go=33779,Rl=35840,Ll=35841,Dl=35842,Nl=35843,Fl=36196,Ol=37492,Bl=37496,Ul=37488,kl=37489,Vo=37490,zl=37491,Gl=37808,Vl=37809,Hl=37810,Xl=37811,Wl=37812,Yl=37813,ql=37814,Zl=37815,Jl=37816,$l=37817,Kl=37818,jl=37819,Ql=37820,tc=37821,ec=36492,nc=36494,ic=36495,sc=36283,rc=36284,Ho=36285,oc=36286;var so=2300,$a=2301,za=2302,gh=2303,_h=2400,yh=2401,xh=2402;var Zf=3200;var Xo=0,Jf=1,Xi="",un="srgb",ro="srgb-linear",oo="linear",Ye="srgb";var Ga=7680;var $f=519,Kf=512,jf=513,Qf=514,Zh=515,td=516,ed=517,Jh=518,$h=519,nd=35044;var Kh="300 es",Kn=2e3,mr=2001;function Xp(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}var Wp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Wp.Float16Array=Float16Array);function Yp(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function ao(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function id(){let e=ao("canvas");return e.style.display="block",e}var Vu={},gr=null;function jh(...e){let t="THREE."+e.shift();gr?gr("log",t,...e):console.log(t,...e)}function sd(e){let t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){let n=e[1];n&&n.isStackTrace?e[0]+=" "+n.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function Se(...e){e=sd(e);let t="THREE."+e.shift();if(gr)gr("warn",t,...e);else{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function xe(...e){e=sd(e);let t="THREE."+e.shift();if(gr)gr("error",t,...e);else{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function mi(...e){let t=e.join(" ");t in Vu||(Vu[t]=!0,Se(...e))}function rd(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var od={[Va]:Va,[Xa]:qa,[Wa]:Wa,[pr]:Ya,[Ha]:Ha,[qa]:Xa,[Za]:Za,[Ya]:pr},ai=class{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(n)===-1&&i[t].push(n)}hasEventListener(t,n){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(n)!==-1}removeEventListener(t,n){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(n);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let n=this._listeners;if(n===void 0)return;let i=n[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Hu=1234567,to=Math.PI/180,_r=180/Math.PI;function Os(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Mn[e&255]+Mn[e>>8&255]+Mn[e>>16&255]+Mn[e>>24&255]+"-"+Mn[t&255]+Mn[t>>8&255]+"-"+Mn[t>>16&15|64]+Mn[t>>24&255]+"-"+Mn[n&63|128]+Mn[n>>8&255]+"-"+Mn[n>>16&255]+Mn[n>>24&255]+Mn[i&255]+Mn[i>>8&255]+Mn[i>>16&255]+Mn[i>>24&255]).toLowerCase()}function Ie(e,t,n){return Math.max(t,Math.min(n,e))}function Qh(e,t){return(e%t+t)%t}function qp(e,t,n,i,s){return i+(e-t)*(s-i)/(n-t)}function Zp(e,t,n){return e!==t?(n-e)/(t-e):0}function eo(e,t,n){return(1-n)*e+n*t}function Jp(e,t,n,i){return eo(e,t,1-Math.exp(-n*i))}function $p(e,t=1){return t-Math.abs(Qh(e,t*2)-t)}function Kp(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function jp(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function Qp(e,t){return e+Math.floor(Math.random()*(t-e+1))}function tm(e,t){return e+Math.random()*(t-e)}function em(e){return e*(.5-Math.random())}function nm(e){e!==void 0&&(Hu=e);let t=Hu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function im(e){return e*to}function sm(e){return e*_r}function rm(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function om(e){return Math.pow(2,Math.ceil(Math.log2(e)))}function Wo(e){return Math.pow(2,Math.floor(Math.log2(e)))}function am(e,t,n,i,s){let r=Math.cos,a=Math.sin,c=r(n/2),h=a(n/2),u=r((t+i)/2),d=a((t+i)/2),p=r((t-i)/2),m=a((t-i)/2),_=r((i-t)/2),y=a((i-t)/2);switch(s){case"XYX":e.set(c*d,h*p,h*m,c*u);break;case"YZY":e.set(h*m,c*d,h*p,c*u);break;case"ZXZ":e.set(h*p,h*m,c*d,c*u);break;case"XZX":e.set(c*d,h*y,h*_,c*u);break;case"YXY":e.set(h*_,c*d,h*y,c*u);break;case"ZYZ":e.set(h*y,h*_,c*d,c*u);break;default:Se("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function tu(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ad(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=tu(t);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(e/n,-1)}function ld(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=tu(t);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(e*n)}var ac={DEG2RAD:to,RAD2DEG:_r,generateUUID:Os,clamp:Ie,euclideanModulo:Qh,mapLinear:qp,inverseLerp:Zp,lerp:eo,damp:Jp,pingpong:$p,smoothstep:Kp,smootherstep:jp,randInt:Qp,randFloat:tm,randFloatSpread:em,seededRandom:nm,degToRad:im,radToDeg:sm,isPowerOfTwo:rm,ceilPowerOfTwo:om,floorPowerOfTwo:Wo,setQuaternionFromProperEuler:am,normalize:ld,denormalize:ad},Pt=class{static{this.prototype.isVector2=!0}constructor(t=0,n=0){this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let n=this.x,i=this.y,s=t.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=Ie(this.x,t.x,n.x),this.y=Ie(this.y,t.y,n.y),this}clampScalar(t,n){return this.x=Ie(this.x,t,n),this.y=Ie(this.y,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ie(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(Ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){let i=Math.cos(n),s=Math.sin(n),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},In=class{constructor(t=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=i,this._w=s}static slerpFlat(t,n,i,s,r,a,c){let h=i[s+0],u=i[s+1],d=i[s+2],p=i[s+3],m=r[a+0],_=r[a+1],y=r[a+2],b=r[a+3];if(p!==b||h!==m||u!==_||d!==y){let x=h*m+u*_+d*y+p*b;x<0&&(m=-m,_=-_,y=-y,b=-b,x=-x);let S=1-c;if(x<.9995){let T=Math.acos(x),E=Math.sin(T);S=Math.sin(S*T)/E,c=Math.sin(c*T)/E,h=h*S+m*c,u=u*S+_*c,d=d*S+y*c,p=p*S+b*c}else{h=h*S+m*c,u=u*S+_*c,d=d*S+y*c,p=p*S+b*c;let T=1/Math.sqrt(h*h+u*u+d*d+p*p);h*=T,u*=T,d*=T,p*=T}}t[n]=h,t[n+1]=u,t[n+2]=d,t[n+3]=p}static multiplyQuaternionsFlat(t,n,i,s,r,a){let c=i[s],h=i[s+1],u=i[s+2],d=i[s+3],p=r[a],m=r[a+1],_=r[a+2],y=r[a+3];return t[n]=c*y+d*p+h*_-u*m,t[n+1]=h*y+d*m+u*p-c*_,t[n+2]=u*y+d*_+c*m-h*p,t[n+3]=d*y-c*p-h*m-u*_,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,i,s){return this._x=t,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){let i=t._x,s=t._y,r=t._z,a=t._order,c=Math.cos,h=Math.sin,u=c(i/2),d=c(s/2),p=c(r/2),m=h(i/2),_=h(s/2),y=h(r/2);switch(a){case"XYZ":this._x=m*d*p+u*_*y,this._y=u*_*p-m*d*y,this._z=u*d*y+m*_*p,this._w=u*d*p-m*_*y;break;case"YXZ":this._x=m*d*p+u*_*y,this._y=u*_*p-m*d*y,this._z=u*d*y-m*_*p,this._w=u*d*p+m*_*y;break;case"ZXY":this._x=m*d*p-u*_*y,this._y=u*_*p+m*d*y,this._z=u*d*y+m*_*p,this._w=u*d*p-m*_*y;break;case"ZYX":this._x=m*d*p-u*_*y,this._y=u*_*p+m*d*y,this._z=u*d*y-m*_*p,this._w=u*d*p+m*_*y;break;case"YZX":this._x=m*d*p+u*_*y,this._y=u*_*p+m*d*y,this._z=u*d*y-m*_*p,this._w=u*d*p-m*_*y;break;case"XZY":this._x=m*d*p-u*_*y,this._y=u*_*p-m*d*y,this._z=u*d*y+m*_*p,this._w=u*d*p+m*_*y;break;default:Se("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){let i=n/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let n=t.elements,i=n[0],s=n[4],r=n[8],a=n[1],c=n[5],h=n[9],u=n[2],d=n[6],p=n[10],m=i+c+p;if(m>0){let _=.5/Math.sqrt(m+1);this._w=.25/_,this._x=(d-h)*_,this._y=(r-u)*_,this._z=(a-s)*_}else if(i>c&&i>p){let _=2*Math.sqrt(1+i-c-p);this._w=(d-h)/_,this._x=.25*_,this._y=(s+a)/_,this._z=(r+u)/_}else if(c>p){let _=2*Math.sqrt(1+c-i-p);this._w=(r-u)/_,this._x=(s+a)/_,this._y=.25*_,this._z=(h+d)/_}else{let _=2*Math.sqrt(1+p-i-c);this._w=(a-s)/_,this._x=(r+u)/_,this._y=(h+d)/_,this._z=.25*_}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let i=t.dot(n)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ie(this.dot(t),-1,1)))}rotateTowards(t,n){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,n/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){let i=t._x,s=t._y,r=t._z,a=t._w,c=n._x,h=n._y,u=n._z,d=n._w;return this._x=i*d+a*c+s*u-r*h,this._y=s*d+a*h+r*c-i*u,this._z=r*d+a*u+i*h-s*c,this._w=a*d-i*c-s*h-r*u,this._onChangeCallback(),this}slerp(t,n){let i=t._x,s=t._y,r=t._z,a=t._w,c=this.dot(t);c<0&&(i=-i,s=-s,r=-r,a=-a,c=-c);let h=1-n;if(c<.9995){let u=Math.acos(c),d=Math.sin(u);h=Math.sin(h*u)/d,n=Math.sin(n*u)/d,this._x=this._x*h+i*n,this._y=this._y*h+s*n,this._z=this._z*h+r*n,this._w=this._w*h+a*n,this._onChangeCallback()}else this._x=this._x*h+i*n,this._y=this._y*h+s*n,this._z=this._z*h+r*n,this._w=this._w*h+a*n,this.normalize();return this}slerpQuaternions(t,n,i){return this.copy(t).slerp(n,i)}random(){let t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(n),r*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class{static{this.prototype.isVector3=!0}constructor(t=0,n=0,i=0){this.x=t,this.y=n,this.z=i}set(t,n,i){return i===void 0&&(i=this.z),this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(Xu.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(Xu.setFromAxisAngle(t,n))}applyMatrix3(t){let n=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*n+r[3]*i+r[6]*s,this.y=r[1]*n+r[4]*i+r[7]*s,this.z=r[2]*n+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*n+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*n+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*n+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*n+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let n=this.x,i=this.y,s=this.z,r=t.x,a=t.y,c=t.z,h=t.w,u=2*(a*s-c*i),d=2*(c*n-r*s),p=2*(r*i-a*n);return this.x=n+h*u+a*p-c*d,this.y=i+h*d+c*u-r*p,this.z=s+h*p+r*d-a*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let n=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*n+r[4]*i+r[8]*s,this.y=r[1]*n+r[5]*i+r[9]*s,this.z=r[2]*n+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=Ie(this.x,t.x,n.x),this.y=Ie(this.y,t.y,n.y),this.z=Ie(this.z,t.z,n.z),this}clampScalar(t,n){return this.x=Ie(this.x,t,n),this.y=Ie(this.y,t,n),this.z=Ie(this.z,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ie(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){let i=t.x,s=t.y,r=t.z,a=n.x,c=n.y,h=n.z;return this.x=s*h-r*c,this.y=r*a-i*h,this.z=i*c-s*a,this}projectOnVector(t){let n=t.lengthSq();if(n===0)return this.set(0,0,0);let i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Wc.copy(this).projectOnVector(t),this.sub(Wc)}reflect(t){return this.sub(Wc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(Ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return n*n+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){let s=Math.sin(n)*t;return this.x=s*Math.sin(i),this.y=Math.cos(n)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){let n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(t),this.y=n,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Wc=new W,Xu=new In,Pe=class{static{this.prototype.isMatrix3=!0}constructor(t,n,i,s,r,a,c,h,u){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,i,s,r,a,c,h,u)}set(t,n,i,s,r,a,c,h,u){let d=this.elements;return d[0]=t,d[1]=s,d[2]=c,d[3]=n,d[4]=r,d[5]=h,d[6]=i,d[7]=a,d[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,r=this.elements,a=i[0],c=i[3],h=i[6],u=i[1],d=i[4],p=i[7],m=i[2],_=i[5],y=i[8],b=s[0],x=s[3],S=s[6],T=s[1],E=s[4],I=s[7],D=s[2],P=s[5],M=s[8];return r[0]=a*b+c*T+h*D,r[3]=a*x+c*E+h*P,r[6]=a*S+c*I+h*M,r[1]=u*b+d*T+p*D,r[4]=u*x+d*E+p*P,r[7]=u*S+d*I+p*M,r[2]=m*b+_*T+y*D,r[5]=m*x+_*E+y*P,r[8]=m*S+_*I+y*M,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],a=t[4],c=t[5],h=t[6],u=t[7],d=t[8];return n*a*d-n*c*u-i*r*d+i*c*h+s*r*u-s*a*h}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],a=t[4],c=t[5],h=t[6],u=t[7],d=t[8],p=d*a-c*u,m=c*h-d*r,_=u*r-a*h,y=n*p+i*m+s*_;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/y;return t[0]=p*b,t[1]=(s*u-d*i)*b,t[2]=(c*i-s*a)*b,t[3]=m*b,t[4]=(d*n-s*h)*b,t[5]=(s*r-c*n)*b,t[6]=_*b,t[7]=(i*h-u*n)*b,t[8]=(a*n-i*r)*b,this}transpose(){let t,n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,s,r,a,c){let h=Math.cos(r),u=Math.sin(r);return this.set(i*h,i*u,-i*(h*a+u*c)+a+t,-s*u,s*h,-s*(-u*a+h*c)+c+n,0,0,1),this}scale(t,n){return mi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Yc.makeScale(t,n)),this}rotate(t){return mi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Yc.makeRotation(-t)),this}translate(t,n){return mi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Yc.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Yc=new Pe,Wu=new Pe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yu=new Pe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function lm(){let e={enabled:!0,workingColorSpace:ro,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ye&&(s.r=Ui(s.r),s.g=Ui(s.g),s.b=Ui(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ye&&(s.r=dr(s.r),s.g=dr(s.g),s.b=dr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Xi?oo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return e.define({[ro]:{primaries:t,whitePoint:i,transfer:oo,toXYZ:Wu,fromXYZ:Yu,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:un},outputColorSpaceConfig:{drawingBufferColorSpace:un}},[un]:{primaries:t,whitePoint:i,transfer:Ye,toXYZ:Wu,fromXYZ:Yu,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:un}}}),e}var Be=lm();function Ui(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function dr(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var Qs,Ka=class{static getDataURL(t,n="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Qs===void 0&&(Qs=ao("canvas")),Qs.width=t.width,Qs.height=t.height;let s=Qs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Qs}return i.toDataURL(n)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let n=ao("canvas");n.width=t.width,n.height=t.height;let i=n.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ui(r[a]/255)*255;return i.putImageData(s,0,0),n}else if(t.data){let n=t.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(Ui(n[i]/255)*255):n[i]=Ui(n[i]);return{data:n,width:t.width,height:t.height}}else return Se("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},cm=0,yr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:cm++}),this.uuid=Os(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?t.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?t.set(n.displayWidth,n.displayHeight,0):n!==null?t.set(n.width||0,n.height||0,n.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,c=s.length;a<c;a++)s[a].isDataTexture?r.push(qc(s[a].image)):r.push(qc(s[a]))}else r=qc(s);i.url=r}return n||(t.images[this.uuid]=i),i}};function qc(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?Ka.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(Se("Texture: Unable to serialize Texture."),{})}var hm=0,Zc=new W,Rn=class e extends ai{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,i=pi,s=pi,r=Cn,a=Ns,c=ui,h=Fn,u=e.DEFAULT_ANISOTROPY,d=Xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hm++}),this.uuid=Os(),this.name="",this.source=new yr(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=u,this.format=c,this.internalFormat=null,this.type=h,this.offset=new Pt(0,0),this.repeat=new Pt(1,1),this.center=new Pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Pe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Zc).x}get height(){return this.source.getSize(Zc).y}get depth(){return this.source.getSize(Zc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let n in t){let i=t[n];if(i===void 0){Se(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){Se(`Texture.setValues(): property '${n}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==zh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ns:t.x=t.x-Math.floor(t.x);break;case pi:t.x=t.x<0?0:1;break;case Ja:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ns:t.y=t.y-Math.floor(t.y);break;case pi:t.y=t.y<0?0:1;break;case Ja:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Rn.DEFAULT_IMAGE=null;Rn.DEFAULT_MAPPING=zh;Rn.DEFAULT_ANISOTROPY=1;var Je=class{static{this.prototype.isVector4=!0}constructor(t=0,n=0,i=0,s=1){this.x=t,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,i,s){return this.x=t,this.y=n,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*n+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*n+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*n+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*n+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let n=Ie(t.w,-1,1);this.w=2*Math.acos(n);let i=Math.sqrt(1-n*n);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let n,i,s,r,h=t.elements,u=h[0],d=h[4],p=h[8],m=h[1],_=h[5],y=h[9],b=h[2],x=h[6],S=h[10];if(Math.abs(d-m)<.01&&Math.abs(p-b)<.01&&Math.abs(y-x)<.01){if(Math.abs(d+m)<.1&&Math.abs(p+b)<.1&&Math.abs(y+x)<.1&&Math.abs(u+_+S-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let E=(u+1)/2,I=(_+1)/2,D=(S+1)/2,P=(d+m)/4,M=(p+b)/4,w=(y+x)/4;return E>I&&E>D?E<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(E),s=P/i,r=M/i):I>D?I<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(I),i=P/s,r=w/s):D<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),i=M/r,s=w/r),this.set(i,s,r,n),this}let T=Math.sqrt((x-y)*(x-y)+(p-b)*(p-b)+(m-d)*(m-d));return Math.abs(T)<.001&&(T=1),this.x=(x-y)/T,this.y=(p-b)/T,this.z=(m-d)/T,this.w=Math.acos((u+_+S-1)/2),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=Ie(this.x,t.x,n.x),this.y=Ie(this.y,t.y,n.y),this.z=Ie(this.z,t.z,n.z),this.w=Ie(this.w,t.w,n.w),this}clampScalar(t,n){return this.x=Ie(this.x,t,n),this.y=Ie(this.y,t,n),this.z=Ie(this.z,t,n),this.w=Ie(this.w,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ie(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this.w=t.w+(n.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ja=class extends ai{constructor(t=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Cn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=i.depth,this.scissor=new Je(0,0,t,n),this.scissorTest=!1,this.viewport=new Je(0,0,t,n),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Rn({width:t,height:n,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let n={minFilter:Cn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(n.mapping=t.mapping),t.wrapS!==void 0&&(n.wrapS=t.wrapS),t.wrapT!==void 0&&(n.wrapT=t.wrapT),t.wrapR!==void 0&&(n.wrapR=t.wrapR),t.magFilter!==void 0&&(n.magFilter=t.magFilter),t.minFilter!==void 0&&(n.minFilter=t.minFilter),t.format!==void 0&&(n.format=t.format),t.type!==void 0&&(n.type=t.type),t.anisotropy!==void 0&&(n.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(n.colorSpace=t.colorSpace),t.flipY!==void 0&&(n.flipY=t.flipY),t.generateMipmaps!==void 0&&(n.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(n.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,n,i=1){if(this.width!==t||this.height!==n||this.depth!==i){this.width=t,this.height=n,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let c=this.textures[r],h=c.images?c.images[0]:c.image;h.width=t,h.height=n,h.depth=i,c.isData3DTexture!==!0&&(c.isArrayTexture=h.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=n,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++){this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let s=Object.assign({},t.textures[n].image);this.textures[n].source=new yr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let n=t.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},yn=class extends ja{constructor(t=1,n=1,i={}){super(t,n,i),this.isWebGLRenderTarget=!0}},lo=class extends Rn{constructor(t=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Qa=class extends Rn{constructor(t=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var He=class e{static{this.prototype.isMatrix4=!0}constructor(t,n,i,s,r,a,c,h,u,d,p,m,_,y,b,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,i,s,r,a,c,h,u,d,p,m,_,y,b,x)}set(t,n,i,s,r,a,c,h,u,d,p,m,_,y,b,x){let S=this.elements;return S[0]=t,S[4]=n,S[8]=i,S[12]=s,S[1]=r,S[5]=a,S[9]=c,S[13]=h,S[2]=u,S[6]=d,S[10]=p,S[14]=m,S[3]=_,S[7]=y,S[11]=b,S[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){let n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){let n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return this.determinantAffine()===0?(t.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let n=this.elements,i=t.elements,s=1/tr.setFromMatrixColumn(t,0).length(),r=1/tr.setFromMatrixColumn(t,1).length(),a=1/tr.setFromMatrixColumn(t,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*r,n[5]=i[5]*r,n[6]=i[6]*r,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){let n=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s),d=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let m=a*d,_=a*p,y=c*d,b=c*p;n[0]=h*d,n[4]=-h*p,n[8]=u,n[1]=_+y*u,n[5]=m-b*u,n[9]=-c*h,n[2]=b-m*u,n[6]=y+_*u,n[10]=a*h}else if(t.order==="YXZ"){let m=h*d,_=h*p,y=u*d,b=u*p;n[0]=m+b*c,n[4]=y*c-_,n[8]=a*u,n[1]=a*p,n[5]=a*d,n[9]=-c,n[2]=_*c-y,n[6]=b+m*c,n[10]=a*h}else if(t.order==="ZXY"){let m=h*d,_=h*p,y=u*d,b=u*p;n[0]=m-b*c,n[4]=-a*p,n[8]=y+_*c,n[1]=_+y*c,n[5]=a*d,n[9]=b-m*c,n[2]=-a*u,n[6]=c,n[10]=a*h}else if(t.order==="ZYX"){let m=a*d,_=a*p,y=c*d,b=c*p;n[0]=h*d,n[4]=y*u-_,n[8]=m*u+b,n[1]=h*p,n[5]=b*u+m,n[9]=_*u-y,n[2]=-u,n[6]=c*h,n[10]=a*h}else if(t.order==="YZX"){let m=a*h,_=a*u,y=c*h,b=c*u;n[0]=h*d,n[4]=b-m*p,n[8]=y*p+_,n[1]=p,n[5]=a*d,n[9]=-c*d,n[2]=-u*d,n[6]=_*p+y,n[10]=m-b*p}else if(t.order==="XZY"){let m=a*h,_=a*u,y=c*h,b=c*u;n[0]=h*d,n[4]=-p,n[8]=u*d,n[1]=m*p+b,n[5]=a*d,n[9]=_*p-y,n[2]=y*p-_,n[6]=c*d,n[10]=b*p+m}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(um,t,fm)}lookAt(t,n,i){let s=this.elements;return zn.subVectors(t,n),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),ji.crossVectors(i,zn),ji.lengthSq()===0&&(Math.abs(i.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),ji.crossVectors(i,zn)),ji.normalize(),fa.crossVectors(zn,ji),s[0]=ji.x,s[4]=fa.x,s[8]=zn.x,s[1]=ji.y,s[5]=fa.y,s[9]=zn.y,s[2]=ji.z,s[6]=fa.z,s[10]=zn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,r=this.elements,a=i[0],c=i[4],h=i[8],u=i[12],d=i[1],p=i[5],m=i[9],_=i[13],y=i[2],b=i[6],x=i[10],S=i[14],T=i[3],E=i[7],I=i[11],D=i[15],P=s[0],M=s[4],w=s[8],B=s[12],F=s[1],U=s[5],Y=s[9],z=s[13],q=s[2],Z=s[6],Q=s[10],$=s[14],ht=s[3],it=s[7],ot=s[11],vt=s[15];return r[0]=a*P+c*F+h*q+u*ht,r[4]=a*M+c*U+h*Z+u*it,r[8]=a*w+c*Y+h*Q+u*ot,r[12]=a*B+c*z+h*$+u*vt,r[1]=d*P+p*F+m*q+_*ht,r[5]=d*M+p*U+m*Z+_*it,r[9]=d*w+p*Y+m*Q+_*ot,r[13]=d*B+p*z+m*$+_*vt,r[2]=y*P+b*F+x*q+S*ht,r[6]=y*M+b*U+x*Z+S*it,r[10]=y*w+b*Y+x*Q+S*ot,r[14]=y*B+b*z+x*$+S*vt,r[3]=T*P+E*F+I*q+D*ht,r[7]=T*M+E*U+I*Z+D*it,r[11]=T*w+E*Y+I*Q+D*ot,r[15]=T*B+E*z+I*$+D*vt,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[4],s=t[8],r=t[12],a=t[1],c=t[5],h=t[9],u=t[13],d=t[2],p=t[6],m=t[10],_=t[14],y=t[3],b=t[7],x=t[11],S=t[15],T=h*_-u*m,E=c*_-u*p,I=c*m-h*p,D=a*_-u*d,P=a*m-h*d,M=a*p-c*d;return n*(b*T-x*E+S*I)-i*(y*T-x*D+S*P)+s*(y*E-b*D+S*M)-r*(y*I-b*P+x*M)}determinantAffine(){let t=this.elements,n=t[0],i=t[4],s=t[8],r=t[1],a=t[5],c=t[9],h=t[2],u=t[6],d=t[10];return n*(a*d-c*u)-i*(r*d-c*h)+s*(r*u-a*h)}transpose(){let t=this.elements,n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=n,s[14]=i),this}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],a=t[4],c=t[5],h=t[6],u=t[7],d=t[8],p=t[9],m=t[10],_=t[11],y=t[12],b=t[13],x=t[14],S=t[15],T=n*c-i*a,E=n*h-s*a,I=n*u-r*a,D=i*h-s*c,P=i*u-r*c,M=s*u-r*h,w=d*b-p*y,B=d*x-m*y,F=d*S-_*y,U=p*x-m*b,Y=p*S-_*b,z=m*S-_*x,q=T*z-E*Y+I*U+D*F-P*B+M*w;if(q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Z=1/q;return t[0]=(c*z-h*Y+u*U)*Z,t[1]=(s*Y-i*z-r*U)*Z,t[2]=(b*M-x*P+S*D)*Z,t[3]=(m*P-p*M-_*D)*Z,t[4]=(h*F-a*z-u*B)*Z,t[5]=(n*z-s*F+r*B)*Z,t[6]=(x*I-y*M-S*E)*Z,t[7]=(d*M-m*I+_*E)*Z,t[8]=(a*Y-c*F+u*w)*Z,t[9]=(i*F-n*Y-r*w)*Z,t[10]=(y*P-b*I+S*T)*Z,t[11]=(p*I-d*P-_*T)*Z,t[12]=(c*B-a*U-h*w)*Z,t[13]=(n*U-i*B+s*w)*Z,t[14]=(b*E-y*D-x*T)*Z,t[15]=(d*D-p*E+m*T)*Z,this}scale(t){let n=this.elements,i=t.x,s=t.y,r=t.z;return n[0]*=i,n[4]*=s,n[8]*=r,n[1]*=i,n[5]*=s,n[9]*=r,n[2]*=i,n[6]*=s,n[10]*=r,n[3]*=i,n[7]*=s,n[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(t,n,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(t){let n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){let i=Math.cos(n),s=Math.sin(n),r=1-i,a=t.x,c=t.y,h=t.z,u=r*a,d=r*c;return this.set(u*a+i,u*c-s*h,u*h+s*c,0,u*c+s*h,d*c+i,d*h-s*a,0,u*h-s*c,d*h+s*a,r*h*h+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,n,s,1,0,0,0,0,1),this}compose(t,n,i){let s=this.elements,r=n._x,a=n._y,c=n._z,h=n._w,u=r+r,d=a+a,p=c+c,m=r*u,_=r*d,y=r*p,b=a*d,x=a*p,S=c*p,T=h*u,E=h*d,I=h*p,D=i.x,P=i.y,M=i.z;return s[0]=(1-(b+S))*D,s[1]=(_+I)*D,s[2]=(y-E)*D,s[3]=0,s[4]=(_-I)*P,s[5]=(1-(m+S))*P,s[6]=(x+T)*P,s[7]=0,s[8]=(y+E)*M,s[9]=(x-T)*M,s[10]=(1-(m+b))*M,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,n,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),n.identity(),this;let a=tr.set(s[0],s[1],s[2]).length(),c=tr.set(s[4],s[5],s[6]).length(),h=tr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ii.copy(this);let u=1/a,d=1/c,p=1/h;return ii.elements[0]*=u,ii.elements[1]*=u,ii.elements[2]*=u,ii.elements[4]*=d,ii.elements[5]*=d,ii.elements[6]*=d,ii.elements[8]*=p,ii.elements[9]*=p,ii.elements[10]*=p,n.setFromRotationMatrix(ii),i.x=a,i.y=c,i.z=h,this}makePerspective(t,n,i,s,r,a,c=Kn,h=!1){let u=this.elements,d=2*r/(n-t),p=2*r/(i-s),m=(n+t)/(n-t),_=(i+s)/(i-s),y,b;if(h)y=r/(a-r),b=a*r/(a-r);else if(c===Kn)y=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(c===mr)y=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return u[0]=d,u[4]=0,u[8]=m,u[12]=0,u[1]=0,u[5]=p,u[9]=_,u[13]=0,u[2]=0,u[6]=0,u[10]=y,u[14]=b,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(t,n,i,s,r,a,c=Kn,h=!1){let u=this.elements,d=2/(n-t),p=2/(i-s),m=-(n+t)/(n-t),_=-(i+s)/(i-s),y,b;if(h)y=1/(a-r),b=a/(a-r);else if(c===Kn)y=-2/(a-r),b=-(a+r)/(a-r);else if(c===mr)y=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return u[0]=d,u[4]=0,u[8]=0,u[12]=m,u[1]=0,u[5]=p,u[9]=0,u[13]=_,u[2]=0,u[6]=0,u[10]=y,u[14]=b,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}},tr=new W,ii=new He,um=new W(0,0,0),fm=new W(1,1,1),ji=new W,fa=new W,zn=new W,qu=new He,Zu=new In,jn=class e{constructor(t=0,n=0,i=0,s=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,s=this._order){return this._x=t,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],c=s[8],h=s[1],u=s[5],d=s[9],p=s[2],m=s[6],_=s[10];switch(n){case"XYZ":this._y=Math.asin(Ie(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,_),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(m,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Ie(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(c,_),this._z=Math.atan2(h,u)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ie(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-p,_),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-Ie(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(m,_),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(Ie(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-d,u),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(c,_));break;case"XZY":this._z=Math.asin(-Ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(m,u),this._y=Math.atan2(c,r)):(this._x=Math.atan2(-d,_),this._y=0);break;default:Se("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,i){return qu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(qu,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return Zu.setFromEuler(this),this.setFromQuaternion(Zu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};jn.DEFAULT_ORDER="XYZ";var xr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},dm=0,Ju=new W,er=new In,Di=new He,da=new W,qr=new W,pm=new W,mm=new In,$u=new W(1,0,0),Ku=new W(0,1,0),ju=new W(0,0,1),Qu={type:"added"},gm={type:"removed"},nr={type:"childadded",child:null},Jc={type:"childremoved",child:null},$c=!0,Kc=!0,Ln=class e extends ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dm++}),this.uuid=Os(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new W,n=new jn,i=new In,s=new W(1,1,1);function r(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new He},normalMatrix:{value:new Pe}}),this.matrix=new He,this.matrixWorld=new He,this.matrixAutoUpdate=$c,this.matrixWorldAutoUpdate=Kc,this.matrixWorldNeedsUpdate=!1,this.layers=new xr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return er.setFromAxisAngle(t,n),this.quaternion.multiply(er),this}rotateOnWorldAxis(t,n){return er.setFromAxisAngle(t,n),this.quaternion.premultiply(er),this}rotateX(t){return this.rotateOnAxis($u,t)}rotateY(t){return this.rotateOnAxis(Ku,t)}rotateZ(t){return this.rotateOnAxis(ju,t)}translateOnAxis(t,n){return Ju.copy(t).applyQuaternion(this.quaternion),this.position.add(Ju.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis($u,t)}translateY(t){return this.translateOnAxis(Ku,t)}translateZ(t){return this.translateOnAxis(ju,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Di.copy(this.matrixWorld).invert())}lookAt(t,n,i){t.isVector3?da.copy(t):da.set(t,n,i);let s=this.parent;this.updateWorldMatrix(!0,!1),qr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Di.lookAt(qr,da,this.up):Di.lookAt(da,qr,this.up),this.quaternion.setFromRotationMatrix(Di),s&&(Di.extractRotation(s.matrixWorld),er.setFromRotationMatrix(Di),this.quaternion.premultiply(er.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(xe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Qu),nr.child=t,this.dispatchEvent(nr),nr.child=null):xe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(gm),Jc.child=t,this.dispatchEvent(Jc),Jc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Di.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Di.multiply(t.parent.matrixWorld)),t.applyMatrix4(Di),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Qu),nr.child=t,this.dispatchEvent(nr),nr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,n);if(a!==void 0)return a}}getObjectsByProperty(t,n,i=[]){this[t]===n&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qr,t,pm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qr,mm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(t)}traverseAncestors(t){let n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let n=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=n-r[0]*n-r[4]*i-r[8]*s,r[13]+=i-r[1]*n-r[5]*i-r[9]*s,r[14]+=s-r[2]*n-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(t)}updateWorldMatrix(t,n,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){let r=this.children;for(let a=0,c=r.length;a<c;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let n=t===void 0||typeof t=="string",i={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(c=>({...c})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(c,h){return c[h.uuid]===void 0&&(c[h.uuid]=h.toJSON(t)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let h=c.shapes;if(Array.isArray(h))for(let u=0,d=h.length;u<d;u++){let p=h[u];r(t.shapes,p)}else r(t.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let h=0,u=this.material.length;h<u;h++)c.push(r(t.materials,this.material[h]));s.material=c}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let c=0;c<this.children.length;c++)s.children.push(this.children[c].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let c=0;c<this.animations.length;c++){let h=this.animations[c];s.animations.push(r(t.animations,h))}}if(n){let c=a(t.geometries),h=a(t.materials),u=a(t.textures),d=a(t.images),p=a(t.shapes),m=a(t.skeletons),_=a(t.animations),y=a(t.nodes);c.length>0&&(i.geometries=c),h.length>0&&(i.materials=h),u.length>0&&(i.textures=u),d.length>0&&(i.images=d),p.length>0&&(i.shapes=p),m.length>0&&(i.skeletons=m),_.length>0&&(i.animations=_),y.length>0&&(i.nodes=y)}return i.object=s,i;function a(c){let h=[];for(let u in c){let d=c[u];delete d.metadata,h.push(d)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return mi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),$c}static set DEFAULT_MATRIX_AUTO_UPDATE(t){mi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),$c=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return mi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Kc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){mi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Kc=t}};Ln.DEFAULT_UP=new W(0,1,0);var We=class extends Ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},_m={type:"move"},vr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new We,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new We,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new We,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let n=this._hand;if(n)for(let i of t.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,i){let s=null,r=null,a=null,c=this._targetRay,h=this._grip,u=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(u&&t.hand){a=!0;for(let b of t.hand.values()){let x=n.getJointPose(b,i),S=this._getHandJoint(u,b);x!==null&&(S.matrix.fromArray(x.transform.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale),S.matrixWorldNeedsUpdate=!0,S.jointRadius=x.radius),S.visible=x!==null}let d=u.joints["index-finger-tip"],p=u.joints["thumb-tip"],m=d.position.distanceTo(p.position),_=.02,y=.005;u.inputState.pinching&&m>_+y?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!u.inputState.pinching&&m<=_-y&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else h!==null&&t.gripSpace&&(r=n.getPose(t.gripSpace,i),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1,h.eventsEnabled&&h.dispatchEvent({type:"gripUpdated",data:t,target:this})));c!==null&&(s=n.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(_m)))}return c!==null&&(c.visible=s!==null),h!==null&&(h.visible=r!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){let i=new We;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[n.jointName]=i,t.add(i)}return t.joints[n.jointName]}},cd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},si={h:0,s:0,l:0},Ms={h:0,s:0,l:0};function jc(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var Te=class{constructor(t,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,i)}set(t,n,i){if(n===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,n,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=un){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Be.colorSpaceToWorking(this,n),this}setRGB(t,n,i,s=Be.workingColorSpace){return this.r=t,this.g=n,this.b=i,Be.colorSpaceToWorking(this,s),this}setHSL(t,n,i,s=Be.workingColorSpace){if(t=Qh(t,1),n=Ie(n,0,1),i=Ie(i,0,1),n===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+n):i+n-i*n,a=2*i-r;this.r=jc(a,r,t+1/3),this.g=jc(a,r,t),this.b=jc(a,r,t-1/3)}return Be.colorSpaceToWorking(this,s),this}setStyle(t,n=un){function i(r){r!==void 0&&parseFloat(r)<1&&Se("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],c=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,n);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,n);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,n);break;default:Se("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(r,16),n);Se("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=un){let i=cd[t.toLowerCase()];return i!==void 0?this.setHex(i,n):Se("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ui(t.r),this.g=Ui(t.g),this.b=Ui(t.b),this}copyLinearToSRGB(t){return this.r=dr(t.r),this.g=dr(t.g),this.b=dr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=un){return Be.workingToColorSpace(Sn.copy(this),t),Math.round(Ie(Sn.r*255,0,255))*65536+Math.round(Ie(Sn.g*255,0,255))*256+Math.round(Ie(Sn.b*255,0,255))}getHexString(t=un){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=Be.workingColorSpace){Be.workingToColorSpace(Sn.copy(this),n);let i=Sn.r,s=Sn.g,r=Sn.b,a=Math.max(i,s,r),c=Math.min(i,s,r),h,u,d=(c+a)/2;if(c===a)h=0,u=0;else{let p=a-c;switch(u=d<=.5?p/(a+c):p/(2-a-c),a){case i:h=(s-r)/p+(s<r?6:0);break;case s:h=(r-i)/p+2;break;case r:h=(i-s)/p+4;break}h/=6}return t.h=h,t.s=u,t.l=d,t}getRGB(t,n=Be.workingColorSpace){return Be.workingToColorSpace(Sn.copy(this),n),t.r=Sn.r,t.g=Sn.g,t.b=Sn.b,t}getStyle(t=un){Be.workingToColorSpace(Sn.copy(this),t);let n=Sn.r,i=Sn.g,s=Sn.b;return t!==un?`color(${t} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,n,i){return this.getHSL(si),this.setHSL(si.h+t,si.s+n,si.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,i){return this.r=t.r+(n.r-t.r)*i,this.g=t.g+(n.g-t.g)*i,this.b=t.b+(n.b-t.b)*i,this}lerpHSL(t,n){this.getHSL(si),t.getHSL(Ms),si.s===0&&(si.h=Ms.h),Ms.s===0&&(Ms.h=si.h);let i=eo(si.h,Ms.h,n),s=eo(si.s,Ms.s,n),r=eo(si.l,Ms.l,n);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let n=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*n+r[3]*i+r[6]*s,this.g=r[1]*n+r[4]*i+r[7]*s,this.b=r[2]*n+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Sn=new Te;Te.NAMES=cd;var is=class extends Ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jn,this.environmentIntensity=1,this.environmentRotation=new jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}},ri=new W,Ni=new W,Qc=new W,Fi=new W,ir=new W,sr=new W,tf=new W,th=new W,eh=new W,nh=new W,ih=new Je,sh=new Je,rh=new Je,co=class e{constructor(t=new W,n=new W,i=new W){this.a=t,this.b=n,this.c=i}static getNormal(t,n,i,s){s.subVectors(i,n),ri.subVectors(t,n),s.cross(ri);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,n,i,s,r){ri.subVectors(s,n),Ni.subVectors(i,n),Qc.subVectors(t,n);let a=ri.dot(ri),c=ri.dot(Ni),h=ri.dot(Qc),u=Ni.dot(Ni),d=Ni.dot(Qc),p=a*u-c*c;if(p===0)return r.set(0,0,0),null;let m=1/p,_=(u*h-c*d)*m,y=(a*d-c*h)*m;return r.set(1-_-y,y,_)}static containsPoint(t,n,i,s){return this.getBarycoord(t,n,i,s,Fi)===null?!1:Fi.x>=0&&Fi.y>=0&&Fi.x+Fi.y<=1}static getInterpolation(t,n,i,s,r,a,c,h){return this.getBarycoord(t,n,i,s,Fi)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,Fi.x),h.addScaledVector(a,Fi.y),h.addScaledVector(c,Fi.z),h)}static getInterpolatedAttribute(t,n,i,s,r,a){return ih.setScalar(0),sh.setScalar(0),rh.setScalar(0),ih.fromBufferAttribute(t,n),sh.fromBufferAttribute(t,i),rh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(ih,r.x),a.addScaledVector(sh,r.y),a.addScaledVector(rh,r.z),a}static isFrontFacing(t,n,i,s){return ri.subVectors(i,n),Ni.subVectors(t,n),ri.cross(Ni).dot(s)<0}set(t,n,i){return this.a.copy(t),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(t,n,i,s){return this.a.copy(t[n]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,n,i,s){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ri.subVectors(this.c,this.b),Ni.subVectors(this.a,this.b),ri.cross(Ni).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,i,s,r){return e.getInterpolation(t,this.a,this.b,this.c,n,i,s,r)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){let i=this.a,s=this.b,r=this.c,a,c;ir.subVectors(s,i),sr.subVectors(r,i),th.subVectors(t,i);let h=ir.dot(th),u=sr.dot(th);if(h<=0&&u<=0)return n.copy(i);eh.subVectors(t,s);let d=ir.dot(eh),p=sr.dot(eh);if(d>=0&&p<=d)return n.copy(s);let m=h*p-d*u;if(m<=0&&h>=0&&d<=0&&h-d>0)return a=h/(h-d),n.copy(i).addScaledVector(ir,a);nh.subVectors(t,r);let _=ir.dot(nh),y=sr.dot(nh);if(y>=0&&_<=y)return n.copy(r);let b=_*u-h*y;if(b<=0&&u>=0&&y<=0)return c=u/(u-y),n.copy(i).addScaledVector(sr,c);let x=d*y-_*p;if(x<=0&&p-d>=0&&_-y>=0)return tf.subVectors(r,s),c=(p-d)/(p-d+(_-y)),n.copy(s).addScaledVector(tf,c);let S=1/(x+b+m);return a=b*S,c=m*S,n.copy(i).addScaledVector(ir,a).addScaledVector(sr,c)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},_i=class{constructor(t=new W(1/0,1/0,1/0),n=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n+=3)this.expandByPoint(oi.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,i=t.count;n<i;n++)this.expandByPoint(oi.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){let i=oi.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(n===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,c=r.count;a<c;a++)t.isMesh===!0?t.getVertexPosition(a,oi):oi.fromBufferAttribute(r,a),oi.applyMatrix4(t.matrixWorld),this.expandByPoint(oi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),pa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),pa.copy(i.boundingBox)),pa.applyMatrix4(t.matrixWorld),this.union(pa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,oi),oi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let n,i;return t.normal.x>0?(n=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),n<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Zr),ma.subVectors(this.max,Zr),rr.subVectors(t.a,Zr),or.subVectors(t.b,Zr),ar.subVectors(t.c,Zr),!oh(ym,rr,or,ar,ma)))return!1;Qi.subVectors(or,rr),ts.subVectors(ar,or),Ss.subVectors(rr,ar);let n=[0,-Qi.z,Qi.y,0,-ts.z,ts.y,0,-Ss.z,Ss.y,Qi.z,0,-Qi.x,ts.z,0,-ts.x,Ss.z,0,-Ss.x,-Qi.y,Qi.x,0,-ts.y,ts.x,0,-Ss.y,Ss.x,0];return oh(n,rr,or,ar,ma)?(ga.crossVectors(Qi,ts),n=[ga.x,ga.y,ga.z],oh(n,rr,or,ar,ma)):!1}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,oi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(oi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Oi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Oi=[new W,new W,new W,new W,new W,new W,new W,new W],oi=new W,pa=new _i,rr=new W,or=new W,ar=new W,Qi=new W,ts=new W,Ss=new W,Zr=new W,ma=new W,ga=new W,bs=new W,ym=[1,0,0,0,1,0,0,0,1];function oh(e,t,n,i,s){for(let r=0,a=e.length-3;r<=a;r+=3){bs.fromArray(e,r);let c=s.x*Math.abs(bs.x)+s.y*Math.abs(bs.y)+s.z*Math.abs(bs.z),h=t.dot(bs),u=n.dot(bs),d=i.dot(bs);if(Math.max(-Math.max(h,u,d),Math.min(h,u,d))>c)return!1}return!0}var hn=new W,_a=new Pt,xm=0,Pn=class extends ai{constructor(t,n,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xm++}),this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=i,this.usage=nd,this.updateRanges=[],this.gpuType=On,this.version=0,this._normalizationScale=t!==void 0?tu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,n,i){t*=this.itemSize,i*=n.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=n.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)_a.fromBufferAttribute(this,n),_a.applyMatrix3(t),this.setXY(n,_a.x,_a.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)hn.fromBufferAttribute(this,n),hn.applyMatrix3(t),this.setXYZ(n,hn.x,hn.y,hn.z);return this}applyMatrix4(t){for(let n=0,i=this.count;n<i;n++)hn.fromBufferAttribute(this,n),hn.applyMatrix4(t),this.setXYZ(n,hn.x,hn.y,hn.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)hn.fromBufferAttribute(this,n),hn.applyNormalMatrix(t),this.setXYZ(n,hn.x,hn.y,hn.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)hn.fromBufferAttribute(this,n),hn.transformDirection(t),this.setXYZ(n,hn.x,hn.y,hn.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let i=this.array[t*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,n,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+n]=i,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,i){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=n,this.array[t+1]=i,this}setXYZ(t,n,i,s){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,n,i,s,r){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let n=this._normalizationScale;return n!==void 0?Math.max(t/n,-1):ad(t,this.array)}_normalize(t){let n=this._normalizationScale;return n!==void 0?Math.round(t*n):ld(t,this.array)}};var Mr=class extends Pn{constructor(t,n,i){super(new Uint16Array(t),n,i)}};var Sr=class extends Pn{constructor(t,n,i){super(new Uint32Array(t),n,i)}};var we=class extends Pn{constructor(t,n,i){super(new Float32Array(t),n,i)}},vm=new _i,Jr=new W,ah=new W,ss=class{constructor(t=new W,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){let i=this.center;n!==void 0?i.copy(n):vm.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){let i=this.center.distanceToSquared(t);return n.copy(t),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Jr.subVectors(t,this.center);let n=Jr.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(Jr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ah.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Jr.copy(t.center).add(ah)),this.expandByPoint(Jr.copy(t.center).sub(ah))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Mm=0,$n=new He,lh=new Ln,lr=new W,Gn=new _i,$r=new _i,fi=new W,ya=new W,xa=new W,on=class e extends ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Mm++}),this.uuid=Os(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Xp(t)?Sr:Mr)(t,1):this.index=t,this}setIndirect(t,n=0){return this.indirect=t,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,i=0){this.groups.push({start:t,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Pe().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return $n.makeRotationFromQuaternion(t),this.applyMatrix4($n),this}rotateX(t){return $n.makeRotationX(t),this.applyMatrix4($n),this}rotateY(t){return $n.makeRotationY(t),this.applyMatrix4($n),this}rotateZ(t){return $n.makeRotationZ(t),this.applyMatrix4($n),this}translate(t,n,i){return $n.makeTranslation(t,n,i),this.applyMatrix4($n),this}scale(t,n,i){return $n.makeScale(t,n,i),this.applyMatrix4($n),this}lookAt(t){return lh.lookAt(t),lh.updateMatrix(),this.applyMatrix4(lh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(lr).negate(),this.translate(lr.x,lr.y,lr.z),this}setFromPoints(t){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new we(i,3))}else{let i=Math.min(t.length,n.count);for(let s=0;s<i;s++){let r=t[s];n.setXYZ(s,r.x,r.y,r.z||0)}t.length>n.count&&Se("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _i);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){xe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let i=0,s=n.length;i<s;i++){let r=n[i];Gn.setFromBufferAttribute(r),this.morphTargetsRelative?(ya.addVectors(this.boundingBox.min,Gn.min),xa.addVectors(this.boundingBox.max,Gn.max),this.boundingBox.expandByPoint(ya),this.boundingBox.expandByPoint(xa)):(this.boundingBox.expandByPoint(Gn.min),this.boundingBox.expandByPoint(Gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&xe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ss);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){xe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){let i=this.boundingSphere.center;if(Gn.setFromBufferAttribute(t),n)for(let r=0,a=n.length;r<a;r++){let c=n[r];$r.setFromBufferAttribute(c),this.morphTargetsRelative?(ya.addVectors(Gn.min,$r.min),xa.addVectors(Gn.max,$r.max),Gn.expandByPoint(ya),Gn.expandByPoint(xa)):(Gn.expandByPoint($r.min),Gn.expandByPoint($r.max))}Gn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)fi.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(fi));if(n)for(let r=0,a=n.length;r<a;r++){let c=n[r],h=this.morphTargetsRelative;for(let u=0,d=c.count;u<d;u++)fi.fromBufferAttribute(c,u),h&&(lr.fromBufferAttribute(t,u),fi.add(lr)),s=Math.max(s,i.distanceToSquared(fi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&xe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){xe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,s=n.normal,r=n.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Pn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let c=[],h=[],u=new Uint8Array(i.count);for(let B=0;B<i.count;B++)c[B]=new W,h[B]=new W;let d=new W,p=new W,m=new W,_=new Pt,y=new Pt,b=new Pt,x=new W,S=new W;function T(B,F,U){u[B]=u[F]=u[U]=1,d.fromBufferAttribute(i,B),p.fromBufferAttribute(i,F),m.fromBufferAttribute(i,U),_.fromBufferAttribute(r,B),y.fromBufferAttribute(r,F),b.fromBufferAttribute(r,U),p.sub(d),m.sub(d),y.sub(_),b.sub(_);let Y=1/(y.x*b.y-b.x*y.y);isFinite(Y)&&(x.copy(p).multiplyScalar(b.y).addScaledVector(m,-y.y).multiplyScalar(Y),S.copy(m).multiplyScalar(y.x).addScaledVector(p,-b.x).multiplyScalar(Y),c[B].add(x),c[F].add(x),c[U].add(x),h[B].add(S),h[F].add(S),h[U].add(S))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let B=0,F=E.length;B<F;++B){let U=E[B],Y=U.start,z=U.count;for(let q=Y,Z=Math.min(t.count,Y+z);q<Z;q+=3)T(t.getX(q+0),t.getX(q+1),t.getX(q+2))}let I=new W,D=new W,P=new W,M=new W;function w(B){P.fromBufferAttribute(s,B),M.copy(P);let F=c[B];I.copy(F),I.sub(P.multiplyScalar(P.dot(F))).normalize(),I.lengthSq()===0&&(Math.abs(M.x)<.9?I.set(1,0,0):I.set(0,1,0),I.crossVectors(M,I).normalize()),D.crossVectors(M,F);let Y=D.dot(h[B])<0?-1:1;a.setXYZW(B,I.x,I.y,I.z,Y)}for(let B=0,F=i.count;B<F;++B)u[B]&&w(B);this._transformed=!0}computeVertexNormals(){let t=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new Pn(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let m=0,_=i.count;m<_;m++)i.setXYZ(m,0,0,0);let s=new W,r=new W,a=new W,c=new W,h=new W,u=new W,d=new W,p=new W;if(t)for(let m=0,_=t.count;m<_;m+=3){let y=t.getX(m+0),b=t.getX(m+1),x=t.getX(m+2);s.fromBufferAttribute(n,y),r.fromBufferAttribute(n,b),a.fromBufferAttribute(n,x),d.subVectors(a,r),p.subVectors(s,r),d.cross(p),c.fromBufferAttribute(i,y),h.fromBufferAttribute(i,b),u.fromBufferAttribute(i,x),c.add(d),h.add(d),u.add(d),i.setXYZ(y,c.x,c.y,c.z),i.setXYZ(b,h.x,h.y,h.z),i.setXYZ(x,u.x,u.y,u.z)}else for(let m=0,_=n.count;m<_;m+=3)s.fromBufferAttribute(n,m+0),r.fromBufferAttribute(n,m+1),a.fromBufferAttribute(n,m+2),d.subVectors(a,r),p.subVectors(s,r),d.cross(p),i.setXYZ(m+0,d.x,d.y,d.z),i.setXYZ(m+1,d.x,d.y,d.z),i.setXYZ(m+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let n=0,i=t.count;n<i;n++)fi.fromBufferAttribute(t,n),fi.normalize(),t.setXYZ(n,fi.x,fi.y,fi.z)}toNonIndexed(){function t(c,h){let u=c.array,d=c.itemSize,p=c.normalized,m=new u.constructor(h.length*d),_=0,y=0;for(let b=0,x=h.length;b<x;b++){c.isInterleavedBufferAttribute?_=h[b]*c.data.stride+c.offset:_=h[b]*d;for(let S=0;S<d;S++)m[y++]=u[_++]}return new Pn(m,d,p)}if(this.index===null)return Se("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new e,i=this.index.array,s=this.attributes;for(let c in s){let h=s[c],u=t(h,i);n.setAttribute(c,u)}let r=this.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++){let m=u[d],_=t(m,i);h.push(_)}n.morphAttributes[c]=h}n.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];n.addGroup(u.start,u.count,u.materialIndex)}return n}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let h=this.parameters;for(let u in h)h[u]!==void 0&&(t[u]=h[u]);return t}t.data={attributes:{}};let n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let h in i){let u=i[h];t.data.attributes[h]=u.toJSON(t.data)}let s={},r=!1;for(let h in this.morphAttributes){let u=this.morphAttributes[h],d=[];for(let p=0,m=u.length;p<m;p++){let _=u[p];d.push(_.toJSON(t.data))}d.length>0&&(s[h]=d,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let c=this.boundingSphere;return c!==null&&(t.data.boundingSphere=c.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let u in s){let d=s[u];this.setAttribute(u,d.clone(n))}let r=t.morphAttributes;for(let u in r){let d=[],p=r[u];for(let m=0,_=p.length;m<_;m++)d.push(p[m].clone(n));this.morphAttributes[u]=d}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let u=0,d=a.length;u<d;u++){let p=a[u];this.addGroup(p.start,p.count,p.materialIndex)}let c=t.boundingBox;c!==null&&(this.boundingBox=c.clone());let h=t.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ch=new W,Sm=new W,bm=new Pe,En=class{constructor(t=new W(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,i,s){return this.normal.set(t,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,i){let s=ch.subVectors(i,n).cross(Sm.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n,i=!0){let s=t.delta(ch),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:n.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let n=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return n<0&&i>0||i<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){let i=n||bm.getNormalMatrix(t),s=this.coplanarPoint(ch).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Tm=0,yi=class extends ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Tm++}),this.uuid=Os(),this.name="",this.type="Material",this.blending=Rr,this.side=Mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Lh,this.blendDst=Dh,this.blendEquation=Ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Te(0,0,0),this.blendAlpha=0,this.depthFunc=pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$f,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ga,this.stencilZFail=Ga,this.stencilZPass=Ga,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let n in t){let i=t[n];if(i===void 0){Se(`Material: parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){Se(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let c in r){let h=r[c];delete h.metadata,a.push(h)}return a}if(n){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,n){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Te().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new En().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=n[t.map]||null),t.matcap!==void 0&&(this.matcap=n[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=n[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=n[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=n[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Pt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=n[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=n[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=n[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=n[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=n[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=n[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=n[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=n[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=n[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=n[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=n[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Pt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=n[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=n[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=n[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=n[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=n[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let n=t.clippingPlanes,i=null;if(n!==null){let s=n.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=n[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Bi=new W,hh=new W,va=new W,Ma=new W,Es=class{constructor(t=new W,n=new W(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Bi)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let n=Bi.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(Bi.copy(this.origin).addScaledVector(this.direction,n),Bi.distanceToSquared(t))}distanceSqToSegment(t,n,i,s){hh.copy(t).add(n).multiplyScalar(.5),va.copy(n).sub(t).normalize(),Ma.copy(this.origin).sub(hh);let r=t.distanceTo(n)*.5,a=-this.direction.dot(va),c=Ma.dot(this.direction),h=-Ma.dot(va),u=Ma.lengthSq(),d=Math.abs(1-a*a),p,m,_,y;if(d>0)if(p=a*h-c,m=a*c-h,y=r*d,p>=0)if(m>=-y)if(m<=y){let b=1/d;p*=b,m*=b,_=p*(p+a*m+2*c)+m*(a*p+m+2*h)+u}else m=r,p=Math.max(0,-(a*m+c)),_=-p*p+m*(m+2*h)+u;else m=-r,p=Math.max(0,-(a*m+c)),_=-p*p+m*(m+2*h)+u;else m<=-y?(p=Math.max(0,-(-a*r+c)),m=p>0?-r:Math.min(Math.max(-r,-h),r),_=-p*p+m*(m+2*h)+u):m<=y?(p=0,m=Math.min(Math.max(-r,-h),r),_=m*(m+2*h)+u):(p=Math.max(0,-(a*r+c)),m=p>0?r:Math.min(Math.max(-r,-h),r),_=-p*p+m*(m+2*h)+u);else m=a>0?-r:r,p=Math.max(0,-(a*m+c)),_=-p*p+m*(m+2*h)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(hh).addScaledVector(va,m),_}intersectSphere(t,n){if(t.radius<0)return null;Bi.subVectors(t.center,this.origin);let i=Bi.dot(this.direction),s=Bi.dot(Bi)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),c=i-a,h=i+a;return h<0?null:c<0?this.at(h,n):this.at(c,n)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/n;return i>=0?i:null}intersectPlane(t,n){let i=this.distanceToPlane(t);return i===null?null:this.at(i,n)}intersectsPlane(t){let n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let i,s,r,a,c,h,u=1/this.direction.x,d=1/this.direction.y,p=1/this.direction.z,m=this.origin;return u>=0?(i=(t.min.x-m.x)*u,s=(t.max.x-m.x)*u):(i=(t.max.x-m.x)*u,s=(t.min.x-m.x)*u),d>=0?(r=(t.min.y-m.y)*d,a=(t.max.y-m.y)*d):(r=(t.max.y-m.y)*d,a=(t.min.y-m.y)*d),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),p>=0?(c=(t.min.z-m.z)*p,h=(t.max.z-m.z)*p):(c=(t.max.z-m.z)*p,h=(t.min.z-m.z)*p),i>h||c>s)||((c>i||i!==i)&&(i=c),(h<s||s!==s)&&(s=h),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(t){return this.intersectBox(t,Bi)!==null}intersectTriangle(t,n,i,s,r){let a=this.origin,c=this.direction,h=c.x,u=c.y,d=c.z,p=t.x-a.x,m=t.y-a.y,_=t.z-a.z,y=n.x-a.x,b=n.y-a.y,x=n.z-a.z,S=i.x-a.x,T=i.y-a.y,E=i.z-a.z,I=Math.abs(h),D=Math.abs(u),P=Math.abs(d),M,w,B,F,U,Y,z,q,Z,Q,$,ht;if(I>=D&&I>=P?(B=h,Y=p,Z=y,ht=S,h>=0?(M=u,w=d,F=m,U=_,z=b,q=x,Q=T,$=E):(M=d,w=u,F=_,U=m,z=x,q=b,Q=E,$=T)):D>=P?(B=u,Y=m,Z=b,ht=T,u>=0?(M=d,w=h,F=_,U=p,z=x,q=y,Q=E,$=S):(M=h,w=d,F=p,U=_,z=y,q=x,Q=S,$=E)):(B=d,Y=_,Z=x,ht=E,d>=0?(M=h,w=u,F=p,U=m,z=y,q=b,Q=S,$=T):(M=u,w=h,F=m,U=p,z=b,q=y,Q=T,$=S)),B===0)return null;let it=M/B,ot=w/B,vt=1/B,Ct=F-it*Y,nt=U-ot*Y,J=z-it*Z,yt=q-ot*Z,Et=Q-it*ht,Xt=$-ot*ht,At=Et*yt-Xt*J,zt=Ct*Xt-nt*Et,ne=J*nt-yt*Ct;if(s){if(At<0||zt<0||ne<0)return null}else if((At<0||zt<0||ne<0)&&(At>0||zt>0||ne>0))return null;let Ut=At+zt+ne;if(Ut===0)return null;let Zt=vt*(At*Y+zt*Z+ne*ht);return(Ut>0?Zt<0:Zt>0)?null:this.at(Zt/Ut,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},tl=class extends yi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=Sl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ef=new He,Ts=new Es,Sa=new ss,nf=new W,ba=new W,Ta=new W,wa=new W,sf=new W,rf=new W,of=new W,Aa=new Pt,Ea=new Pt,Pa=new Pt,uh=new Je,Ca=new Je,af=new W,Ia=new W,Ge=class extends Ln{constructor(t=new on,n=new tl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let c=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}getVertexPosition(t,n){return this.getVertexAttribute("position",t,n)}getVertexAttribute(t,n,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],c=s.morphTargetsRelative;i.fromBufferAttribute(r,n);let h=this.morphTargetInfluences;if(a&&h){Ca.setScalar(0);for(let u=0,d=a.length;u<d;u++){let p=h[u];p!==0&&(uh.fromBufferAttribute(a[u],n),c?Ca.addScaledVector(uh,p):Ca.addScaledVector(uh.sub(i),p))}i.add(Ca)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,n){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Sa.copy(i.boundingSphere),Sa.applyMatrix4(r),Ts.copy(t.ray).recast(t.near),!(Sa.containsPoint(Ts.origin)===!1&&(Ts.intersectSphere(Sa,nf)===null||Ts.origin.distanceToSquared(nf)>(t.far-t.near)**2))&&(ef.copy(r).invert(),Ts.copy(t.ray).applyMatrix4(ef),!(i.boundingBox!==null&&Ts.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,n,Ts)))}_computeIntersections(t,n,i){let s,r=this.geometry,a=this.material,c=r.index,h=r.attributes.position,u=r.attributes.uv,d=r.attributes.uv1,p=r.attributes.normal,m=r.groups,_=r.drawRange;if(c!==null)if(Array.isArray(a))for(let y=0,b=m.length;y<b;y++){let x=m[y],S=a[x.materialIndex],T=Math.max(x.start,_.start),E=Math.min(c.count,Math.min(x.start+x.count,_.start+_.count));for(let I=T,D=E;I<D;I+=3){let P=c.getX(I),M=c.getX(I+1),w=c.getX(I+2);s=Ra(this,S,t,i,u,d,p,P,M,w),s&&(s.faceIndex=Math.floor(I/3),s.face.materialIndex=x.materialIndex,n.push(s))}}else{let y=Math.max(0,_.start),b=Math.min(c.count,_.start+_.count);for(let x=y,S=b;x<S;x+=3){let T=c.getX(x),E=c.getX(x+1),I=c.getX(x+2);s=Ra(this,a,t,i,u,d,p,T,E,I),s&&(s.faceIndex=Math.floor(x/3),n.push(s))}}else if(h!==void 0)if(Array.isArray(a))for(let y=0,b=m.length;y<b;y++){let x=m[y],S=a[x.materialIndex],T=Math.max(x.start,_.start),E=Math.min(h.count,Math.min(x.start+x.count,_.start+_.count));for(let I=T,D=E;I<D;I+=3){let P=I,M=I+1,w=I+2;s=Ra(this,S,t,i,u,d,p,P,M,w),s&&(s.faceIndex=Math.floor(I/3),s.face.materialIndex=x.materialIndex,n.push(s))}}else{let y=Math.max(0,_.start),b=Math.min(h.count,_.start+_.count);for(let x=y,S=b;x<S;x+=3){let T=x,E=x+1,I=x+2;s=Ra(this,a,t,i,u,d,p,T,E,I),s&&(s.faceIndex=Math.floor(x/3),n.push(s))}}}};function wm(e,t,n,i,s,r,a,c){let h;if(t.side===xn?h=i.intersectTriangle(a,r,s,!0,c):h=i.intersectTriangle(s,r,a,t.side===Mi,c),h===null)return null;Ia.copy(c),Ia.applyMatrix4(e.matrixWorld);let u=n.ray.origin.distanceTo(Ia);return u<n.near||u>n.far?null:{distance:u,point:Ia.clone(),object:e}}function Ra(e,t,n,i,s,r,a,c,h,u){e.getVertexAttribute("position",c,ba),e.getVertexAttribute("position",h,Ta),e.getVertexAttribute("position",u,wa);let d=wm(e,t,n,i,ba,Ta,wa,af);if(d){let p=new W;co.getBarycoord(af,ba,Ta,wa,p),s&&(e.getVertexAttribute("uv",c,Aa),e.getVertexAttribute("uv",h,Ea),e.getVertexAttribute("uv",u,Pa),d.uv=new Pt().addScaledVector(Aa,p.x).addScaledVector(Ea,p.y).addScaledVector(Pa,p.z)),r&&(e.getVertexAttribute("uv1",c,Aa),e.getVertexAttribute("uv1",h,Ea),e.getVertexAttribute("uv1",u,Pa),d.uv1=new Pt().addScaledVector(Aa,p.x).addScaledVector(Ea,p.y).addScaledVector(Pa,p.z)),a&&(e.getVertexAttribute("normal",c,sf),e.getVertexAttribute("normal",h,rf),e.getVertexAttribute("normal",u,of),d.normal=new W().addScaledVector(sf,p.x).addScaledVector(rf,p.y).addScaledVector(of,p.z),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));let m={a:c,b:h,c:u,normal:new W,materialIndex:0};co.getNormal(ba,Ta,wa,m.normal),d.face=m,d.barycoord=p}return d}var ho=class extends Rn{constructor(t=null,n=1,i=1,s,r,a,c,h,u=rn,d=rn,p,m){super(null,a,c,h,u,d,s,r,p,m),this.isDataTexture=!0,this.image={data:t,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var br=class extends Pn{constructor(t,n,i,s=1){super(t,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},cr=new He,lf=new He,La=[],cf=new _i,Am=new He,Kr=new Ge,jr=new ss,Ps=class extends Ge{constructor(t,n,i){super(t,n),this.isInstancedMesh=!0,this.instanceMatrix=new br(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Am)}computeBoundingBox(){let t=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new _i),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,cr),cf.copy(t.boundingBox).applyMatrix4(cr),this.boundingBox.union(cf)}computeBoundingSphere(){let t=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new ss),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,cr),jr.copy(t.boundingSphere).applyMatrix4(cr),this.boundingSphere.union(jr)}copy(t,n){return super.copy(t,n),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,n){return this.instanceColor===null?n.setRGB(1,1,1):n.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,n){return n.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,n){let i=n.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let c=0;c<i.length;c++)i[c]=s[a+c]}raycast(t,n){let i=this.matrixWorld,s=this.count;if(Kr.geometry=this.geometry,Kr.material=this.material,Kr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),jr.copy(this.boundingSphere),jr.applyMatrix4(i),t.ray.intersectsSphere(jr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,cr),lf.multiplyMatrices(i,cr),Kr.matrixWorld=lf,Kr.raycast(t,La);for(let a=0,c=La.length;a<c;a++){let h=La[a];h.instanceId=r,h.object=this,n.push(h)}La.length=0}}setColorAt(t,n){return this.instanceColor===null&&(this.instanceColor=new br(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,n){return n.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,n){let i=n.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ho(new Float32Array(s*this.count),s,this.count,El,On));let r=this.morphTexture.source.data.data,a=0;for(let u=0;u<i.length;u++)a+=i[u];let c=this.geometry.morphTargetsRelative?1:1-a,h=s*t;return r[h]=c,r.set(i,h+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ws=new ss,Em=new Pt(.5,.5),Da=new W,rs=class{constructor(t=new En,n=new En,i=new En,s=new En,r=new En,a=new En){this.planes=[t,n,i,s,r,a]}set(t,n,i,s,r,a){let c=this.planes;return c[0].copy(t),c[1].copy(n),c[2].copy(i),c[3].copy(s),c[4].copy(r),c[5].copy(a),this}copy(t){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,n=Kn,i=!1){let s=this.planes,r=t.elements,a=r[0],c=r[1],h=r[2],u=r[3],d=r[4],p=r[5],m=r[6],_=r[7],y=r[8],b=r[9],x=r[10],S=r[11],T=r[12],E=r[13],I=r[14],D=r[15];if(s[0].setComponents(u-a,_-d,S-y,D-T).normalize(),s[1].setComponents(u+a,_+d,S+y,D+T).normalize(),s[2].setComponents(u+c,_+p,S+b,D+E).normalize(),s[3].setComponents(u-c,_-p,S-b,D-E).normalize(),i)s[4].setComponents(h,m,x,I).normalize(),s[5].setComponents(u-h,_-m,S-x,D-I).normalize();else if(s[4].setComponents(u-h,_-m,S-x,D-I).normalize(),n===Kn)s[5].setComponents(u+h,_+m,S+x,D+I).normalize();else if(n===mr)s[5].setComponents(h,m,x,I).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ws.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),ws.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ws)}intersectsSprite(t){ws.center.set(0,0,0);let n=Em.distanceTo(t.center);return ws.radius=.7071067811865476+n,ws.applyMatrix4(t.matrixWorld),this.intersectsSphere(ws)}intersectsSphere(t){let n=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(n[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let n=this.planes;for(let i=0;i<6;i++){let s=n[i];if(Da.x=s.normal.x>0?t.max.x:t.min.x,Da.y=s.normal.y>0?t.max.y:t.min.y,Da.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Da)<0)return!1}return!0}containsPoint(t){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},hf=new He,el=class e{constructor(){this.coordinateSystem=Kn,this._frustums=[],this._count=0}setFromArrayCamera(t){let n=t.cameras,i=this._frustums;for(let s=0;s<n.length;s++){let r=n[s];hf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new rs),i[s].setFromProjectionMatrix(hf,r.coordinateSystem,r.reversedDepth)}return this._count=n.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(t))return!0;return!1}containsPoint(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let n=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)n[s]===void 0&&(n[s]=new rs),n[s].copy(i[s]);return this._count=t._count,this}clone(){return new e().copy(this)}};var uo=class extends Rn{constructor(t=[],n=Hi,i,s,r,a,c,h,u,d){super(t,n,i,s,r,a,c,h,u,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ki=class extends Rn{constructor(t,n,i,s,r,a,c,h,u){super(t,n,i,s,r,a,c,h,u),this.isCanvasTexture=!0,this.needsUpdate=!0}};var zi=class extends Rn{constructor(t,n,i=hi,s,r,a,c=rn,h=rn,u,d=gi,p=1){if(d!==gi&&d!==bi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:t,height:n,depth:p};super(m,s,r,a,c,h,d,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new yr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let n=super.toJSON(t);return n.compareFunction=this.compareFunction,n}},fo=class extends zi{constructor(t,n=hi,i=Hi,s,r,a=rn,c=rn,h,u=gi){let d={width:t,height:t,depth:1},p=[d,d,d,d,d,d];super(t,t,n,i,s,r,a,c,h,u),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},po=class extends Rn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},li=class e extends on{constructor(t=1,n=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let c=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let h=[],u=[],d=[],p=[],m=0,_=0;y("z","y","x",-1,-1,i,n,t,a,r,0),y("z","y","x",1,-1,i,n,-t,a,r,1),y("x","z","y",1,1,t,i,n,s,a,2),y("x","z","y",1,-1,t,i,-n,s,a,3),y("x","y","z",1,-1,t,n,i,s,r,4),y("x","y","z",-1,-1,t,n,-i,s,r,5),this.setIndex(h),this.setAttribute("position",new we(u,3)),this.setAttribute("normal",new we(d,3)),this.setAttribute("uv",new we(p,2));function y(b,x,S,T,E,I,D,P,M,w,B){let F=I/M,U=D/w,Y=I/2,z=D/2,q=P/2,Z=M+1,Q=w+1,$=0,ht=0,it=new W;for(let ot=0;ot<Q;ot++){let vt=ot*U-z;for(let Ct=0;Ct<Z;Ct++){let nt=Ct*F-Y;it[b]=nt*T,it[x]=vt*E,it[S]=q,u.push(it.x,it.y,it.z),it[b]=0,it[x]=0,it[S]=P>0?1:-1,d.push(it.x,it.y,it.z),p.push(Ct/M),p.push(1-ot/w),$+=1}}for(let ot=0;ot<w;ot++)for(let vt=0;vt<M;vt++){let Ct=m+vt+Z*ot,nt=m+vt+Z*(ot+1),J=m+(vt+1)+Z*(ot+1),yt=m+(vt+1)+Z*ot;h.push(Ct,nt,yt),h.push(nt,J,yt),ht+=6}c.addGroup(_,ht,B),_+=ht,m+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},mo=class e extends on{constructor(t=1,n=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:n,capSegments:i,radialSegments:s,heightSegments:r},n=Math.max(0,n),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],c=[],h=[],u=[],d=n/2,p=Math.PI/2*t,m=n,_=2*p+m,y=i*2+r,b=s+1,x=new W,S=new W;for(let T=0;T<=y;T++){let E=0,I=0,D=0,P=0;if(T<=i){let B=T/i,F=B*Math.PI/2;I=-d-t*Math.cos(F),D=t*Math.sin(F),P=-t*Math.cos(F),E=B*p}else if(T<=i+r){let B=(T-i)/r;I=-d+B*n,D=t,P=0,E=p+B*m}else{let B=(T-i-r)/i,F=B*Math.PI/2;I=d+t*Math.sin(F),D=t*Math.cos(F),P=t*Math.sin(F),E=p+m+B*p}let M=Math.max(0,Math.min(1,E/_)),w=0;T===0?w=-.5/s:T===y&&(w=.5/s);for(let B=0;B<=s;B++){let F=B/s,U=F*Math.PI*2,Y=Math.sin(U),z=Math.cos(U);S.x=-D*z,S.y=I,S.z=D*Y,c.push(S.x,S.y,S.z),x.set(-D*z,P,D*Y),x.normalize(),h.push(x.x,x.y,x.z),u.push(F+w,M)}if(T>0){let B=(T-1)*b;for(let F=0;F<s;F++){let U=B+F,Y=B+F+1,z=T*b+F,q=T*b+F+1;a.push(U,Y,z),a.push(Y,q,z)}}}this.setIndex(a),this.setAttribute("position",new we(c,3)),this.setAttribute("normal",new we(h,3)),this.setAttribute("uv",new we(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},go=class e extends on{constructor(t=1,n=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:n,thetaStart:i,thetaLength:s},n=Math.max(3,n);let r=[],a=[],c=[],h=[],u=new W,d=new Pt;a.push(0,0,0),c.push(0,0,1),h.push(.5,.5);for(let p=0,m=3;p<=n;p++,m+=3){let _=i+p/n*s;u.x=t*Math.cos(_),u.y=t*Math.sin(_),a.push(u.x,u.y,u.z),c.push(0,0,1),d.x=(a[m]/t+1)/2,d.y=(a[m+1]/t+1)/2,h.push(d.x,d.y)}for(let p=1;p<=n;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new we(a,3)),this.setAttribute("normal",new we(c,3)),this.setAttribute("uv",new we(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Vn=class e extends on{constructor(t=1,n=1,i=1,s=32,r=1,a=!1,c=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:n,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:c,thetaLength:h};let u=this;s=Math.floor(s),r=Math.floor(r);let d=[],p=[],m=[],_=[],y=0,b=[],x=i/2,S=0;T(),a===!1&&(t>0&&E(!0),n>0&&E(!1)),this.setIndex(d),this.setAttribute("position",new we(p,3)),this.setAttribute("normal",new we(m,3)),this.setAttribute("uv",new we(_,2));function T(){let I=new W,D=new W,P=0,M=(n-t)/i;for(let w=0;w<=r;w++){let B=[],F=w/r,U=F*(n-t)+t;for(let Y=0;Y<=s;Y++){let z=Y/s,q=z*h+c,Z=Math.sin(q),Q=Math.cos(q);D.x=U*Z,D.y=-F*i+x,D.z=U*Q,p.push(D.x,D.y,D.z),I.set(Z,M,Q).normalize(),m.push(I.x,I.y,I.z),_.push(z,1-F),B.push(y++)}b.push(B)}for(let w=0;w<s;w++)for(let B=0;B<r;B++){let F=b[B][w],U=b[B+1][w],Y=b[B+1][w+1],z=b[B][w+1];(t>0||B!==0)&&(d.push(F,U,z),P+=3),(n>0||B!==r-1)&&(d.push(U,Y,z),P+=3)}u.addGroup(S,P,0),S+=P}function E(I){let D=y,P=new Pt,M=new W,w=0,B=I===!0?t:n,F=I===!0?1:-1;for(let Y=1;Y<=s;Y++)p.push(0,x*F,0),m.push(0,F,0),_.push(.5,.5),y++;let U=y;for(let Y=0;Y<=s;Y++){let q=Y/s*h+c,Z=Math.cos(q),Q=Math.sin(q);M.x=B*Q,M.y=x*F,M.z=B*Z,p.push(M.x,M.y,M.z),m.push(0,F,0),P.x=Z*.5+.5,P.y=Q*.5*F+.5,_.push(P.x,P.y),y++}for(let Y=0;Y<s;Y++){let z=D+Y,q=U+Y;I===!0?d.push(q,q+1,z):d.push(q+1,q,z),w+=3}u.addGroup(S,w,I===!0?1:2),S+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Hn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Se("Curve: .getPoint() not implemented.")}getPointAt(t,n){let i=this.getUtoTmapping(t);return this.getPoint(i,n)}getPoints(t=5){let n=[];for(let i=0;i<=t;i++)n.push(this.getPoint(i/t));return n}getSpacedPoints(t=5){let n=[];for(let i=0;i<=t;i++)n.push(this.getPointAt(i/t));return n}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let n=[],i,s=this.getPoint(0),r=0;n.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),n.push(r),s=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,n=null){let i=this.getLengths(),s=0,r=i.length,a;n?a=n:a=t*i[r-1];let c=0,h=r-1,u;for(;c<=h;)if(s=Math.floor(c+(h-c)/2),u=i[s]-a,u<0)c=s+1;else if(u>0)h=s-1;else{h=s;break}if(s=h,i[s]===a)return s/(r-1);let d=i[s],m=i[s+1]-d,_=(a-d)/m;return(s+_)/(r-1)}getTangent(t,n){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),c=this.getPoint(r),h=n||(a.isVector2?new Pt:new W);return h.copy(c).sub(a).normalize(),h}getTangentAt(t,n){let i=this.getUtoTmapping(t);return this.getTangent(i,n)}computeFrenetFrames(t,n=!1){let i=new W,s=[],r=[],a=[],c=new W,h=new He;for(let _=0;_<=t;_++){let y=_/t;s[_]=this.getTangentAt(y,new W)}r[0]=new W,a[0]=new W;let u=Number.MAX_VALUE,d=Math.abs(s[0].x),p=Math.abs(s[0].y),m=Math.abs(s[0].z);d<=u&&(u=d,i.set(1,0,0)),p<=u&&(u=p,i.set(0,1,0)),m<=u&&i.set(0,0,1),c.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],c),a[0].crossVectors(s[0],r[0]);for(let _=1;_<=t;_++){if(r[_]=r[_-1].clone(),a[_]=a[_-1].clone(),c.crossVectors(s[_-1],s[_]),c.length()>Number.EPSILON){c.normalize();let y=Math.acos(Ie(s[_-1].dot(s[_]),-1,1));r[_].applyMatrix4(h.makeRotationAxis(c,y))}a[_].crossVectors(s[_],r[_])}if(n===!0){let _=Math.acos(Ie(r[0].dot(r[t]),-1,1));_/=t,s[0].dot(c.crossVectors(r[0],r[t]))>0&&(_=-_);for(let y=1;y<=t;y++)r[y].applyMatrix4(h.makeRotationAxis(s[y],_*y)),a[y].crossVectors(s[y],r[y])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Tr=class extends Hn{constructor(t=0,n=0,i=1,s=1,r=0,a=Math.PI*2,c=!1,h=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=n,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=c,this.aRotation=h}getPoint(t,n=new Pt){let i=n,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let c=this.aStartAngle+t*r,h=this.aX+this.xRadius*Math.cos(c),u=this.aY+this.yRadius*Math.sin(c);if(this.aRotation!==0){let d=Math.cos(this.aRotation),p=Math.sin(this.aRotation),m=h-this.aX,_=u-this.aY;h=m*d-_*p+this.aX,u=m*p+_*d+this.aY}return i.set(h,u)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},nl=class extends Tr{constructor(t,n,i,s,r,a){super(t,n,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function eu(){let e=0,t=0,n=0,i=0;function s(r,a,c,h){e=r,t=c,n=-3*r+3*a-2*c-h,i=2*r-2*a+c+h}return{initCatmullRom:function(r,a,c,h,u){s(a,c,u*(c-r),u*(h-a))},initNonuniformCatmullRom:function(r,a,c,h,u,d,p){let m=(a-r)/u-(c-r)/(u+d)+(c-a)/d,_=(c-a)/d-(h-a)/(d+p)+(h-c)/p;m*=d,_*=d,s(a,c,m,_)},calc:function(r){let a=r*r,c=a*r;return e+t*r+n*a+i*c}}}var uf=new W,ff=new W,fh=new eu,dh=new eu,ph=new eu,ci=class extends Hn{constructor(t=[],n=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=n,this.curveType=i,this.tension=s}getPoint(t,n=new W){let i=n,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,c=Math.floor(a),h=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/r)+1)*r:h===0&&c===r-1&&(c=r-2,h=1);let u,d;this.closed||c>0?u=s[(c-1)%r]:(ff.subVectors(s[0],s[1]).add(s[0]),u=ff);let p=s[c%r],m=s[(c+1)%r];if(this.closed||c+2<r?d=s[(c+2)%r]:(uf.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=uf),this.curveType==="centripetal"||this.curveType==="chordal"){let _=this.curveType==="chordal"?.5:.25,y=Math.pow(u.distanceToSquared(p),_),b=Math.pow(p.distanceToSquared(m),_),x=Math.pow(m.distanceToSquared(d),_);b<1e-4&&(b=1),y<1e-4&&(y=b),x<1e-4&&(x=b),fh.initNonuniformCatmullRom(u.x,p.x,m.x,d.x,y,b,x),dh.initNonuniformCatmullRom(u.y,p.y,m.y,d.y,y,b,x),ph.initNonuniformCatmullRom(u.z,p.z,m.z,d.z,y,b,x)}else this.curveType==="catmullrom"&&(fh.initCatmullRom(u.x,p.x,m.x,d.x,this.tension),dh.initCatmullRom(u.y,p.y,m.y,d.y,this.tension),ph.initCatmullRom(u.z,p.z,m.z,d.z,this.tension));return i.set(fh.calc(h),dh.calc(h),ph.calc(h)),i}copy(t){super.copy(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let n=0,i=this.points.length;n<i;n++){let s=this.points[n];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(new W().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function df(e,t,n,i,s){let r=(i-t)*.5,a=(s-n)*.5,c=e*e,h=e*c;return(2*n-2*i+r+a)*h+(-3*n+3*i-2*r-a)*c+r*e+n}function Pm(e,t){let n=1-e;return n*n*t}function Cm(e,t){return 2*(1-e)*e*t}function Im(e,t){return e*e*t}function no(e,t,n,i){return Pm(e,t)+Cm(e,n)+Im(e,i)}function Rm(e,t){let n=1-e;return n*n*n*t}function Lm(e,t){let n=1-e;return 3*n*n*e*t}function Dm(e,t){return 3*(1-e)*e*e*t}function Nm(e,t){return e*e*e*t}function io(e,t,n,i,s){return Rm(e,t)+Lm(e,n)+Dm(e,i)+Nm(e,s)}var _o=class extends Hn{constructor(t=new Pt,n=new Pt,i=new Pt,s=new Pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=n,this.v2=i,this.v3=s}getPoint(t,n=new Pt){let i=n,s=this.v0,r=this.v1,a=this.v2,c=this.v3;return i.set(io(t,s.x,r.x,a.x,c.x),io(t,s.y,r.y,a.y,c.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},il=class extends Hn{constructor(t=new W,n=new W,i=new W,s=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=n,this.v2=i,this.v3=s}getPoint(t,n=new W){let i=n,s=this.v0,r=this.v1,a=this.v2,c=this.v3;return i.set(io(t,s.x,r.x,a.x,c.x),io(t,s.y,r.y,a.y,c.y),io(t,s.z,r.z,a.z,c.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},yo=class extends Hn{constructor(t=new Pt,n=new Pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=n}getPoint(t,n=new Pt){let i=n;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new Pt){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},sl=class extends Hn{constructor(t=new W,n=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=n}getPoint(t,n=new W){let i=n;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new W){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xo=class extends Hn{constructor(t=new Pt,n=new Pt,i=new Pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=n,this.v2=i}getPoint(t,n=new Pt){let i=n,s=this.v0,r=this.v1,a=this.v2;return i.set(no(t,s.x,r.x,a.x),no(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vo=class extends Hn{constructor(t=new W,n=new W,i=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=n,this.v2=i}getPoint(t,n=new W){let i=n,s=this.v0,r=this.v1,a=this.v2;return i.set(no(t,s.x,r.x,a.x),no(t,s.y,r.y,a.y),no(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Mo=class extends Hn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,n=new Pt){let i=n,s=this.points,r=(s.length-1)*t,a=Math.floor(r),c=r-a,h=s[a===0?a:a-1],u=s[a],d=s[a>s.length-2?s.length-1:a+1],p=s[a>s.length-3?s.length-1:a+2];return i.set(df(c,h.x,u.x,d.x,p.x),df(c,h.y,u.y,d.y,p.y)),i}copy(t){super.copy(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let n=0,i=this.points.length;n<i;n++){let s=this.points[n];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(new Pt().fromArray(s))}return this}},rl=Object.freeze({__proto__:null,ArcCurve:nl,CatmullRomCurve3:ci,CubicBezierCurve:_o,CubicBezierCurve3:il,EllipseCurve:Tr,LineCurve:yo,LineCurve3:sl,QuadraticBezierCurve:xo,QuadraticBezierCurve3:vo,SplineCurve:Mo}),ol=class extends Hn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),n=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(n)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new rl[i](n,t))}return this}getPoint(t,n){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,c=this.curves[r],h=c.getLength(),u=h===0?0:1-a/h;return c.getPointAt(u,n)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],n=0;for(let i=0,s=this.curves.length;i<s;i++)n+=this.curves[i].getLength(),t.push(n);return this.cacheLengths=t,t}getSpacedPoints(t=40){let n=[];for(let i=0;i<=t;i++)n.push(this.getPoint(i/t));return this.autoClose&&n.push(n[0]),n}getPoints(t=12){let n=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],c=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,h=a.getPoints(c);for(let u=0;u<h.length;u++){let d=h[u];i&&i.equals(d)||(n.push(d),i=d)}}return this.autoClose&&n.length>1&&!n[n.length-1].equals(n[0])&&n.push(n[0]),n}copy(t){super.copy(t),this.curves=[];for(let n=0,i=t.curves.length;n<i;n++){let s=t.curves[n];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let n=0,i=this.curves.length;n<i;n++){let s=this.curves[n];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let n=0,i=t.curves.length;n<i;n++){let s=t.curves[n];this.curves.push(new rl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Gi=class extends ol{constructor(t){super(),this.type="Path",this.currentPoint=new Pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let n=1,i=t.length;n<i;n++)this.lineTo(t[n].x,t[n].y);return this}moveTo(t,n){return this.currentPoint.set(t,n),this}lineTo(t,n){let i=new yo(this.currentPoint.clone(),new Pt(t,n));return this.curves.push(i),this.currentPoint.set(t,n),this}quadraticCurveTo(t,n,i,s){let r=new xo(this.currentPoint.clone(),new Pt(t,n),new Pt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,n,i,s,r,a){let c=new _o(this.currentPoint.clone(),new Pt(t,n),new Pt(i,s),new Pt(r,a));return this.curves.push(c),this.currentPoint.set(r,a),this}splineThru(t){let n=[this.currentPoint.clone()].concat(t),i=new Mo(n);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,n,i,s,r,a){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absarc(t+c,n+h,i,s,r,a),this}absarc(t,n,i,s,r,a){return this.absellipse(t,n,i,i,s,r,a),this}ellipse(t,n,i,s,r,a,c,h){let u=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(t+u,n+d,i,s,r,a,c,h),this}absellipse(t,n,i,s,r,a,c,h){let u=new Tr(t,n,i,s,r,a,c,h);if(this.curves.length>0){let p=u.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(u);let d=u.getPoint(1);return this.currentPoint.copy(d),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Xn=class extends Gi{constructor(t){super(t),this.uuid=Os(),this.type="Shape",this.holes=[]}getPointsHoles(t){let n=[];for(let i=0,s=this.holes.length;i<s;i++)n[i]=this.holes[i].getPoints(t);return n}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let n=0,i=t.holes.length;n<i;n++){let s=t.holes[n];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let n=0,i=this.holes.length;n<i;n++){let s=this.holes[n];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let n=0,i=t.holes.length;n<i;n++){let s=t.holes[n];this.holes.push(new Gi().fromJSON(s))}return this}};function Fm(e,t,n=2){let i=t&&t.length,s=i?t[0]*n:e.length,r=hd(e,0,s,n,!0),a=[];if(!r||r.next===r.prev)return a;let c,h,u;if(i&&(r=zm(e,t,r,n)),e.length>80*n){c=e[0],h=e[1];let d=c,p=h;for(let m=n;m<s;m+=n){let _=e[m],y=e[m+1];_<c&&(c=_),y<h&&(h=y),_>d&&(d=_),y>p&&(p=y)}u=Math.max(d-c,p-h),u=u!==0?32767/u:0}return So(r,a,n,c,h,u,0),a}function hd(e,t,n,i,s){let r;if(s===Km(e,t,n,i)>0)for(let a=t;a<n;a+=i)r=pf(a/i|0,e[a],e[a+1],r);else for(let a=n-i;a>=t;a-=i)r=pf(a/i|0,e[a],e[a+1],r);return r&&wr(r,r.next)&&(To(r),r=r.next),r}function Cs(e,t){if(!e)return e;t||(t=e);let n=e,i;do if(i=!1,!n.steiner&&(wr(n,n.next)||sn(n.prev,n,n.next)===0)){if(To(n),n=t=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==t);return t}function So(e,t,n,i,s,r,a){if(!e)return;!a&&r&&Wm(e,i,s,r);let c=e;for(;e.prev!==e.next;){let h=e.prev,u=e.next;if(r?Bm(e,i,s,r):Om(e)){t.push(h.i,e.i,u.i),To(e),e=u.next,c=u.next;continue}if(e=u,e===c){a?a===1?(e=Um(Cs(e),t),So(e,t,n,i,s,r,2)):a===2&&km(e,t,n,i,s,r):So(Cs(e),t,n,i,s,r,1);break}}}function Om(e){let t=e.prev,n=e,i=e.next;if(sn(t,n,i)>=0)return!1;let s=t.x,r=n.x,a=i.x,c=t.y,h=n.y,u=i.y,d=Math.min(s,r,a),p=Math.min(c,h,u),m=Math.max(s,r,a),_=Math.max(c,h,u),y=i.next;for(;y!==t;){if(y.x>=d&&y.x<=m&&y.y>=p&&y.y<=_&&Qr(s,c,r,h,a,u,y.x,y.y)&&sn(y.prev,y,y.next)>=0)return!1;y=y.next}return!0}function Bm(e,t,n,i){let s=e.prev,r=e,a=e.next;if(sn(s,r,a)>=0)return!1;let c=s.x,h=r.x,u=a.x,d=s.y,p=r.y,m=a.y,_=Math.min(c,h,u),y=Math.min(d,p,m),b=Math.max(c,h,u),x=Math.max(d,p,m),S=vh(_,y,t,n,i),T=vh(b,x,t,n,i),E=e.prevZ,I=e.nextZ;for(;E&&E.z>=S&&I&&I.z<=T;){if(E.x>=_&&E.x<=b&&E.y>=y&&E.y<=x&&E!==s&&E!==a&&Qr(c,d,h,p,u,m,E.x,E.y)&&sn(E.prev,E,E.next)>=0||(E=E.prevZ,I.x>=_&&I.x<=b&&I.y>=y&&I.y<=x&&I!==s&&I!==a&&Qr(c,d,h,p,u,m,I.x,I.y)&&sn(I.prev,I,I.next)>=0))return!1;I=I.nextZ}for(;E&&E.z>=S;){if(E.x>=_&&E.x<=b&&E.y>=y&&E.y<=x&&E!==s&&E!==a&&Qr(c,d,h,p,u,m,E.x,E.y)&&sn(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;I&&I.z<=T;){if(I.x>=_&&I.x<=b&&I.y>=y&&I.y<=x&&I!==s&&I!==a&&Qr(c,d,h,p,u,m,I.x,I.y)&&sn(I.prev,I,I.next)>=0)return!1;I=I.nextZ}return!0}function Um(e,t){let n=e;do{let i=n.prev,s=n.next.next;!wr(i,s)&&fd(i,n,n.next,s)&&bo(i,s)&&bo(s,i)&&(t.push(i.i,n.i,s.i),To(n),To(n.next),n=e=s),n=n.next}while(n!==e);return Cs(n)}function km(e,t,n,i,s,r){let a=e;do{let c=a.next.next;for(;c!==a.prev;){if(a.i!==c.i&&Zm(a,c)){let h=dd(a,c);a=Cs(a,a.next),h=Cs(h,h.next),So(a,t,n,i,s,r,0),So(h,t,n,i,s,r,0);return}c=c.next}a=a.next}while(a!==e)}function zm(e,t,n,i){let s=[];for(let r=0,a=t.length;r<a;r++){let c=t[r]*i,h=r<a-1?t[r+1]*i:e.length,u=hd(e,c,h,i,!1);u===u.next&&(u.steiner=!0),s.push(qm(u))}s.sort(Gm);for(let r=0;r<s.length;r++)n=Vm(s[r],n);return n}function Gm(e,t){let n=e.x-t.x;if(n===0&&(n=e.y-t.y,n===0)){let i=(e.next.y-e.y)/(e.next.x-e.x),s=(t.next.y-t.y)/(t.next.x-t.x);n=i-s}return n}function Vm(e,t){let n=Hm(e,t);if(!n)return t;let i=dd(n,e);return Cs(i,i.next),Cs(n,n.next)}function Hm(e,t){let n=t,i=e.x,s=e.y,r=-1/0,a;if(wr(e,n))return n;do{if(wr(e,n.next))return n.next;if(s<=n.y&&s>=n.next.y&&n.next.y!==n.y){let p=n.x+(s-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(p<=i&&p>r&&(r=p,a=n.x<n.next.x?n:n.next,p===i))return a}n=n.next}while(n!==t);if(!a)return null;let c=a,h=a.x,u=a.y,d=1/0;n=a;do{if(i>=n.x&&n.x>=h&&i!==n.x&&ud(s<u?i:r,s,h,u,s<u?r:i,s,n.x,n.y)){let p=Math.abs(s-n.y)/(i-n.x);bo(n,e)&&(p<d||p===d&&(n.x>a.x||n.x===a.x&&Xm(a,n)))&&(a=n,d=p)}n=n.next}while(n!==c);return a}function Xm(e,t){return sn(e.prev,e,t.prev)<0&&sn(t.next,e,e.next)<0}function Wm(e,t,n,i){let s=e;do s.z===0&&(s.z=vh(s.x,s.y,t,n,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==e);s.prevZ.nextZ=null,s.prevZ=null,Ym(s)}function Ym(e){let t,n=1;do{let i=e,s;e=null;let r=null;for(t=0;i;){t++;let a=i,c=0;for(let u=0;u<n&&(c++,a=a.nextZ,!!a);u++);let h=n;for(;c>0||h>0&&a;)c!==0&&(h===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,c--):(s=a,a=a.nextZ,h--),r?r.nextZ=s:e=s,s.prevZ=r,r=s;i=a}r.nextZ=null,n*=2}while(t>1);return e}function vh(e,t,n,i,s){return e=(e-n)*s|0,t=(t-i)*s|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function qm(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function ud(e,t,n,i,s,r,a,c){return(s-a)*(t-c)>=(e-a)*(r-c)&&(e-a)*(i-c)>=(n-a)*(t-c)&&(n-a)*(r-c)>=(s-a)*(i-c)}function Qr(e,t,n,i,s,r,a,c){return!(e===a&&t===c)&&ud(e,t,n,i,s,r,a,c)}function Zm(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Jm(e,t)&&(bo(e,t)&&bo(t,e)&&$m(e,t)&&(sn(e.prev,e,t.prev)||sn(e,t.prev,t))||wr(e,t)&&sn(e.prev,e,e.next)>0&&sn(t.prev,t,t.next)>0)}function sn(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function wr(e,t){return e.x===t.x&&e.y===t.y}function fd(e,t,n,i){let s=Fa(sn(e,t,n)),r=Fa(sn(e,t,i)),a=Fa(sn(n,i,e)),c=Fa(sn(n,i,t));return!!(s!==r&&a!==c||s===0&&Na(e,n,t)||r===0&&Na(e,i,t)||a===0&&Na(n,e,i)||c===0&&Na(n,t,i))}function Na(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Fa(e){return e>0?1:e<0?-1:0}function Jm(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&fd(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function bo(e,t){return sn(e.prev,e,e.next)<0?sn(e,t,e.next)>=0&&sn(e,e.prev,t)>=0:sn(e,t,e.prev)<0||sn(e,e.next,t)<0}function $m(e,t){let n=e,i=!1,s=(e.x+t.x)/2,r=(e.y+t.y)/2;do n.y>r!=n.next.y>r&&n.next.y!==n.y&&s<(n.next.x-n.x)*(r-n.y)/(n.next.y-n.y)+n.x&&(i=!i),n=n.next;while(n!==e);return i}function dd(e,t){let n=Mh(e.i,e.x,e.y),i=Mh(t.i,t.x,t.y),s=e.next,r=t.prev;return e.next=t,t.prev=e,n.next=s,s.prev=n,i.next=n,n.prev=i,r.next=i,i.prev=r,i}function pf(e,t,n,i){let s=Mh(e,t,n);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function To(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Mh(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Km(e,t,n,i){let s=0;for(let r=t,a=n-i;r<n;r+=i)s+=(e[a]-e[r])*(e[r+1]+e[a+1]),a=r;return s}var Sh=class{static triangulate(t,n,i=2){return Fm(t,n,i)}},As=class e{static area(t){let n=t.length,i=0;for(let s=n-1,r=0;r<n;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(t,n){let i=[],s=[],r=[];mf(t),gf(i,t);let a=t.length;n.forEach(mf);for(let h=0;h<n.length;h++)s.push(a),a+=n[h].length,gf(i,n[h]);let c=Sh.triangulate(i,s);for(let h=0;h<c.length;h+=3)r.push(c.slice(h,h+3));return r}};function mf(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function gf(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var Wn=class e extends on{constructor(t=new Xn([new Pt(.5,.5),new Pt(-.5,.5),new Pt(-.5,-.5),new Pt(.5,-.5)]),n={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:n},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let c=0,h=t.length;c<h;c++){let u=t[c];a(u)}this.setAttribute("position",new we(s,3)),this.setAttribute("uv",new we(r,2)),this.computeVertexNormals();function a(c){let h=[],u=n.curveSegments!==void 0?n.curveSegments:12,d=n.steps!==void 0?n.steps:1,p=n.depth!==void 0?n.depth:1,m=n.bevelEnabled!==void 0?n.bevelEnabled:!0,_=n.bevelThickness!==void 0?n.bevelThickness:.2,y=n.bevelSize!==void 0?n.bevelSize:_-.1,b=n.bevelOffset!==void 0?n.bevelOffset:0,x=n.bevelSegments!==void 0?n.bevelSegments:3,S=n.extrudePath,T=n.UVGenerator!==void 0?n.UVGenerator:jm,E,I=!1,D,P,M,w;if(S){E=S.getSpacedPoints(d),I=!0,m=!1;let ut=S.isCatmullRomCurve3?S.closed:!1;D=S.computeFrenetFrames(d,ut),P=new W,M=new W,w=new W}m||(x=0,_=0,y=0,b=0);let B=c.extractPoints(u),F=B.shape,U=B.holes;!As.isClockWise(F)&&(F=F.reverse());for(let ut=0,lt=U.length;ut<lt;ut++){let gt=U[ut];As.isClockWise(gt)&&(U[ut]=gt.reverse())}function z(ut){let gt=10000000000000001e-36,Wt=ut[0];for(let Tt=1;Tt<=ut.length;Tt++){let se=Tt%ut.length,qt=ut[se],me=qt.x-Wt.x,ge=qt.y-Wt.y,be=me*me+ge*ge,O=Math.max(Math.abs(qt.x),Math.abs(qt.y),Math.abs(Wt.x),Math.abs(Wt.y)),Mt=gt*O*O;if(be<=Mt){ut.splice(se,1),Tt--;continue}Wt=qt}}z(F),U.forEach(z);let q=U.length,Z=F;for(let ut=0;ut<q;ut++){let lt=U[ut];F=F.concat(lt)}function Q(ut,lt,gt){return lt||xe("ExtrudeGeometry: vec does not exist"),ut.clone().addScaledVector(lt,gt)}let $=F.length;function ht(ut,lt,gt){let Wt,Tt,se,qt=ut.x-lt.x,me=ut.y-lt.y,ge=gt.x-ut.x,be=gt.y-ut.y,O=qt*qt+me*me,Mt=qt*be-me*ge;if(Math.abs(Mt)>Number.EPSILON){let X=Math.sqrt(O),j=Math.sqrt(ge*ge+be*be),et=lt.x-me/X,kt=lt.y+qt/X,St=gt.x-be/j,Gt=gt.y+ge/j,R=((St-et)*be-(Gt-kt)*ge)/(qt*be-me*ge);Wt=et+qt*R-ut.x,Tt=kt+me*R-ut.y;let C=Wt*Wt+Tt*Tt;if(C<=2)return new Pt(Wt,Tt);se=Math.sqrt(C/2)}else{let X=!1;qt>Number.EPSILON?ge>Number.EPSILON&&(X=!0):qt<-Number.EPSILON?ge<-Number.EPSILON&&(X=!0):Math.sign(me)===Math.sign(be)&&(X=!0),X?(Wt=-me,Tt=qt,se=Math.sqrt(O)):(Wt=qt,Tt=me,se=Math.sqrt(O/2))}return new Pt(Wt/se,Tt/se)}let it=[];for(let ut=0,lt=Z.length,gt=lt-1,Wt=ut+1;ut<lt;ut++,gt++,Wt++)gt===lt&&(gt=0),Wt===lt&&(Wt=0),it[ut]=ht(Z[ut],Z[gt],Z[Wt]);let ot=[],vt,Ct=it.concat();for(let ut=0,lt=q;ut<lt;ut++){let gt=U[ut];vt=[];for(let Wt=0,Tt=gt.length,se=Tt-1,qt=Wt+1;Wt<Tt;Wt++,se++,qt++)se===Tt&&(se=0),qt===Tt&&(qt=0),vt[Wt]=ht(gt[Wt],gt[se],gt[qt]);ot.push(vt),Ct=Ct.concat(vt)}let nt;if(x===0)nt=As.triangulateShape(Z,U);else{let ut=[],lt=[];for(let gt=0;gt<x;gt++){let Wt=gt/x,Tt=_*Math.cos(Wt*Math.PI/2),se=y*Math.sin(Wt*Math.PI/2)+b;for(let qt=0,me=Z.length;qt<me;qt++){let ge=Q(Z[qt],it[qt],se);zt(ge.x,ge.y,-Tt),Wt===0&&ut.push(ge)}for(let qt=0,me=q;qt<me;qt++){let ge=U[qt];vt=ot[qt];let be=[];for(let O=0,Mt=ge.length;O<Mt;O++){let X=Q(ge[O],vt[O],se);zt(X.x,X.y,-Tt),Wt===0&&be.push(X)}Wt===0&&lt.push(be)}}nt=As.triangulateShape(ut,lt)}let J=nt.length,yt=y+b;for(let ut=0;ut<$;ut++){let lt=m?Q(F[ut],Ct[ut],yt):F[ut];I?(M.copy(D.normals[0]).multiplyScalar(lt.x),P.copy(D.binormals[0]).multiplyScalar(lt.y),w.copy(E[0]).add(M).add(P),zt(w.x,w.y,w.z)):zt(lt.x,lt.y,0)}for(let ut=1;ut<=d;ut++)for(let lt=0;lt<$;lt++){let gt=m?Q(F[lt],Ct[lt],yt):F[lt];I?(M.copy(D.normals[ut]).multiplyScalar(gt.x),P.copy(D.binormals[ut]).multiplyScalar(gt.y),w.copy(E[ut]).add(M).add(P),zt(w.x,w.y,w.z)):zt(gt.x,gt.y,p/d*ut)}for(let ut=x-1;ut>=0;ut--){let lt=ut/x,gt=_*Math.cos(lt*Math.PI/2),Wt=y*Math.sin(lt*Math.PI/2)+b;for(let Tt=0,se=Z.length;Tt<se;Tt++){let qt=Q(Z[Tt],it[Tt],Wt);zt(qt.x,qt.y,p+gt)}for(let Tt=0,se=U.length;Tt<se;Tt++){let qt=U[Tt];vt=ot[Tt];for(let me=0,ge=qt.length;me<ge;me++){let be=Q(qt[me],vt[me],Wt);I?zt(be.x,be.y+E[d-1].y,E[d-1].x+gt):zt(be.x,be.y,p+gt)}}}Et(),Xt();function Et(){let ut=s.length/3;if(m){let lt=0,gt=$*lt;for(let Wt=0;Wt<J;Wt++){let Tt=nt[Wt];ne(Tt[2]+gt,Tt[1]+gt,Tt[0]+gt)}lt=d+x*2,gt=$*lt;for(let Wt=0;Wt<J;Wt++){let Tt=nt[Wt];ne(Tt[0]+gt,Tt[1]+gt,Tt[2]+gt)}}else{for(let lt=0;lt<J;lt++){let gt=nt[lt];ne(gt[2],gt[1],gt[0])}for(let lt=0;lt<J;lt++){let gt=nt[lt];ne(gt[0]+$*d,gt[1]+$*d,gt[2]+$*d)}}i.addGroup(ut,s.length/3-ut,0)}function Xt(){let ut=s.length/3,lt=0;At(Z,lt),lt+=Z.length;for(let gt=0,Wt=U.length;gt<Wt;gt++){let Tt=U[gt];At(Tt,lt),lt+=Tt.length}i.addGroup(ut,s.length/3-ut,1)}function At(ut,lt){let gt=ut.length;for(;--gt>=0;){let Wt=gt,Tt=gt-1;Tt<0&&(Tt=ut.length-1);for(let se=0,qt=d+x*2;se<qt;se++){let me=$*se,ge=$*(se+1),be=lt+Wt+me,O=lt+Tt+me,Mt=lt+Tt+ge,X=lt+Wt+ge;Ut(be,O,Mt,X)}}}function zt(ut,lt,gt){h.push(ut),h.push(lt),h.push(gt)}function ne(ut,lt,gt){Zt(ut),Zt(lt),Zt(gt);let Wt=s.length/3,Tt=T.generateTopUV(i,s,Wt-3,Wt-2,Wt-1);Jt(Tt[0]),Jt(Tt[1]),Jt(Tt[2])}function Ut(ut,lt,gt,Wt){Zt(ut),Zt(lt),Zt(Wt),Zt(lt),Zt(gt),Zt(Wt);let Tt=s.length/3,se=T.generateSideWallUV(i,s,Tt-6,Tt-3,Tt-2,Tt-1);Jt(se[0]),Jt(se[1]),Jt(se[3]),Jt(se[1]),Jt(se[2]),Jt(se[3])}function Zt(ut){s.push(h[ut*3+0]),s.push(h[ut*3+1]),s.push(h[ut*3+2])}function Jt(ut){r.push(ut.x),r.push(ut.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),n=this.parameters.shapes,i=this.parameters.options;return Qm(n,i,t)}static fromJSON(t,n){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let c=n[t.shapes[r]];i.push(c)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new rl[s.type]().fromJSON(s)),new e(i,t.options)}},jm={generateTopUV:function(e,t,n,i,s){let r=t[n*3],a=t[n*3+1],c=t[i*3],h=t[i*3+1],u=t[s*3],d=t[s*3+1];return[new Pt(r,a),new Pt(c,h),new Pt(u,d)]},generateSideWallUV:function(e,t,n,i,s,r){let a=t[n*3],c=t[n*3+1],h=t[n*3+2],u=t[i*3],d=t[i*3+1],p=t[i*3+2],m=t[s*3],_=t[s*3+1],y=t[s*3+2],b=t[r*3],x=t[r*3+1],S=t[r*3+2];return Math.abs(c-d)<Math.abs(a-u)?[new Pt(a,1-h),new Pt(u,1-p),new Pt(m,1-y),new Pt(b,1-S)]:[new Pt(c,1-h),new Pt(d,1-p),new Pt(_,1-y),new Pt(x,1-S)]}};function Qm(e,t,n){if(n.shapes=[],Array.isArray(e))for(let i=0,s=e.length;i<s;i++){let r=e[i];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var wo=class e extends on{constructor(t=[new Pt(0,-.5),new Pt(.5,0),new Pt(0,.5)],n=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:n,phiStart:i,phiLength:s},n=Math.floor(n),s=Ie(s,0,Math.PI*2);let r=[],a=[],c=[],h=[],u=[],d=1/n,p=new W,m=new Pt,_=new W,y=new W,b=new W,x=0,S=0;for(let T=0;T<=t.length-1;T++)switch(T){case 0:x=t[T+1].x-t[T].x,S=t[T+1].y-t[T].y,_.x=S*1,_.y=-x,_.z=S*0,b.copy(_),_.normalize(),h.push(_.x,_.y,_.z);break;case t.length-1:b.normalize(),h.push(b.x,b.y,b.z);break;default:x=t[T+1].x-t[T].x,S=t[T+1].y-t[T].y,_.x=S*1,_.y=-x,_.z=S*0,y.copy(_),_.x+=b.x,_.y+=b.y,_.z+=b.z,_.normalize(),h.push(_.x,_.y,_.z),b.copy(y)}for(let T=0;T<=n;T++){let E=i+T*d*s,I=Math.sin(E),D=Math.cos(E);for(let P=0;P<=t.length-1;P++){p.x=t[P].x*I,p.y=t[P].y,p.z=t[P].x*D,a.push(p.x,p.y,p.z),m.x=T/n,m.y=P/(t.length-1),c.push(m.x,m.y);let M=h[3*P+0]*I,w=h[3*P+1],B=h[3*P+0]*D;u.push(M,w,B)}}for(let T=0;T<n;T++)for(let E=0;E<t.length-1;E++){let I=E+T*t.length,D=I,P=I+t.length,M=I+t.length+1,w=I+1;r.push(D,P,w),r.push(M,w,P)}this.setIndex(r),this.setAttribute("position",new we(a,3)),this.setAttribute("uv",new we(c,2)),this.setAttribute("normal",new we(u,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}};var xi=class e extends on{constructor(t=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:i,heightSegments:s};let r=t/2,a=n/2,c=Math.floor(i),h=Math.floor(s),u=c+1,d=h+1,p=t/c,m=n/h,_=[],y=[],b=[],x=[];for(let S=0;S<d;S++){let T=S*m-a;for(let E=0;E<u;E++){let I=E*p-r;y.push(I,-T,0),b.push(0,0,1),x.push(E/c),x.push(1-S/h)}}for(let S=0;S<h;S++)for(let T=0;T<c;T++){let E=T+u*S,I=T+u*(S+1),D=T+1+u*(S+1),P=T+1+u*S;_.push(E,I,P),_.push(I,D,P)}this.setIndex(_),this.setAttribute("position",new we(y,3)),this.setAttribute("normal",new we(b,3)),this.setAttribute("uv",new we(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}};var Nn=class e extends on{constructor(t=1,n=32,i=16,s=0,r=Math.PI*2,a=0,c=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:n,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:c},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));let h=Math.min(a+c,Math.PI),u=0,d=[],p=new W,m=new W,_=[],y=[],b=[],x=[];for(let S=0;S<=i;S++){let T=[],E=S/i,I=a+E*c,D=t*Math.cos(I),P=Math.sqrt(t*t-D*D),M=0;S===0&&a===0?M=.5/n:S===i&&h===Math.PI&&(M=-.5/n);for(let w=0;w<=n;w++){let B=w/n,F=s+B*r;p.x=-P*Math.cos(F),p.y=D,p.z=P*Math.sin(F),y.push(p.x,p.y,p.z),m.copy(p).normalize(),b.push(m.x,m.y,m.z),x.push(B+M,1-E),T.push(u++)}d.push(T)}for(let S=0;S<i;S++)for(let T=0;T<n;T++){let E=d[S][T+1],I=d[S][T],D=d[S+1][T],P=d[S+1][T+1];(S!==0||a>0)&&_.push(E,I,P),(S!==i-1||h<Math.PI)&&_.push(I,D,P)}this.setIndex(_),this.setAttribute("position",new we(y,3)),this.setAttribute("normal",new we(b,3)),this.setAttribute("uv",new we(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ar=class e extends on{constructor(t=1,n=.4,i=12,s=48,r=Math.PI*2,a=0,c=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:n,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:c},i=Math.floor(i),s=Math.floor(s);let h=[],u=[],d=[],p=[],m=new W,_=new W,y=new W;for(let b=0;b<=i;b++){let x=a+b/i*c;for(let S=0;S<=s;S++){let T=S/s*r;_.x=(t+n*Math.cos(x))*Math.cos(T),_.y=(t+n*Math.cos(x))*Math.sin(T),_.z=n*Math.sin(x),u.push(_.x,_.y,_.z),m.x=t*Math.cos(T),m.y=t*Math.sin(T),y.subVectors(_,m).normalize(),d.push(y.x,y.y,y.z),p.push(S/s),p.push(b/i)}}for(let b=1;b<=i;b++)for(let x=1;x<=s;x++){let S=(s+1)*b+x-1,T=(s+1)*(b-1)+x-1,E=(s+1)*(b-1)+x,I=(s+1)*b+x;h.push(S,T,I),h.push(T,E,I)}this.setIndex(h),this.setAttribute("position",new we(u,3)),this.setAttribute("normal",new we(d,3)),this.setAttribute("uv",new we(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var vi=class e extends on{constructor(t=new vo(new W(-1,-1,0),new W(-1,1,0),new W(1,1,0)),n=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:n,radius:i,radialSegments:s,closed:r};let a=t.computeFrenetFrames(n,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let c=new W,h=new W,u=new Pt,d=new W,p=[],m=[],_=[],y=[];b(),this.setIndex(y),this.setAttribute("position",new we(p,3)),this.setAttribute("normal",new we(m,3)),this.setAttribute("uv",new we(_,2));function b(){for(let E=0;E<n;E++)x(E);x(r===!1?n:0),T(),S()}function x(E){d=t.getPointAt(E/n,d);let I=a.normals[E],D=a.binormals[E];for(let P=0;P<=s;P++){let M=P/s*Math.PI*2,w=Math.sin(M),B=-Math.cos(M);h.x=B*I.x+w*D.x,h.y=B*I.y+w*D.y,h.z=B*I.z+w*D.z,h.normalize(),m.push(h.x,h.y,h.z),c.x=d.x+i*h.x,c.y=d.y+i*h.y,c.z=d.z+i*h.z,p.push(c.x,c.y,c.z)}}function S(){for(let E=1;E<=n;E++)for(let I=1;I<=s;I++){let D=(s+1)*(E-1)+(I-1),P=(s+1)*E+(I-1),M=(s+1)*E+I,w=(s+1)*(E-1)+I;y.push(D,P,w),y.push(P,M,w)}}function T(){for(let E=0;E<=n;E++)for(let I=0;I<=s;I++)u.x=E/n,u.y=I/s,_.push(u.x,u.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new e(new rl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Ao=class extends yi{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Te(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function Bs(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(_f(s))s.isRenderTargetTexture?(Se("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=s.clone();else if(Array.isArray(s))if(_f(s[0])){let r=[];for(let a=0,c=s.length;a<c;a++)r[a]=s[a].clone();t[n][i]=r}else t[n][i]=s.slice();else t[n][i]=s}}return t}function Tn(e){let t={};for(let n=0;n<e.length;n++){let i=Bs(e[n]);for(let s in i)t[s]=i[s]}return t}function _f(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function t0(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function nu(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Be.workingColorSpace}var pd={clone:Bs,merge:Tn},e0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,n0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Yn=class extends yi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=e0,this.fragmentShader=n0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Bs(t.uniforms),this.uniformsGroups=t0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?n.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?n.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[s]={type:"m4",value:a.toArray()}:n.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(t,n){if(super.fromJSON(t,n),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=n[s.value]||null;break;case"c":this.uniforms[i].value=new Te().setHex(s.value);break;case"v2":this.uniforms[i].value=new Pt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new W().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Je().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Pe().fromArray(s.value);break;case"m4":this.uniforms[i].value=new He().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},al=class extends Yn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ze=class extends yi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xo,this.normalScale=new Pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Eo=class extends yi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xo,this.normalScale=new Pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=Sl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ll=class extends yi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},cl=class extends yi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function hr(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function Oa(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var os=class{constructor(t,n,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let n=this.parameterPositions,i=this._cachedIndex,s=n[i],r=n[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let c=i+2;;){if(s===void 0){if(t<r)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===c)break;if(r=s,s=n[++i],t<s)break t}a=n.length;break e}if(!(t>=r)){let c=n[1];t<c&&(i=2,r=c);for(let h=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===h)break;if(s=r,r=n[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let c=i+a>>>1;t<n[c]?a=c:i=c+1}if(s=n[i],r=n[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let n=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)n[a]=i[r+a];return n}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},hl=class extends os{constructor(t,n,i,s){super(t,n,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_h,endingEnd:_h}}intervalChanged_(t,n,i){let s=this.parameterPositions,r=t-2,a=t+1,c=s[r],h=s[a];if(c===void 0)switch(this.getSettings_().endingStart){case yh:r=t,c=2*n-i;break;case xh:r=s.length-2,c=n+s[r]-s[r+1];break;default:r=t,c=i}if(h===void 0)switch(this.getSettings_().endingEnd){case yh:a=t,h=2*i-n;break;case xh:a=1,h=i+s[1]-s[0];break;default:a=t-1,h=n}let u=(i-n)*.5,d=this.valueSize;this._weightPrev=u/(n-c),this._weightNext=u/(h-i),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(t,n,i,s){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,h=t*c,u=h-c,d=this._offsetPrev,p=this._offsetNext,m=this._weightPrev,_=this._weightNext,y=(i-n)/(s-n),b=y*y,x=b*y,S=-m*x+2*m*b-m*y,T=(1+m)*x+(-1.5-2*m)*b+(-.5+m)*y+1,E=(-1-_)*x+(1.5+_)*b+.5*y,I=_*x-_*b;for(let D=0;D!==c;++D)r[D]=S*a[d+D]+T*a[u+D]+E*a[h+D]+I*a[p+D];return r}},ul=class extends os{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,h=t*c,u=h-c,d=(i-n)/(s-n),p=1-d;for(let m=0;m!==c;++m)r[m]=a[u+m]*p+a[h+m]*d;return r}},fl=class extends os{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},dl=class extends os{interpolate_(t,n,i,s){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,h=t*c,u=h-c,d=this.inTangents,p=this.outTangents;if(!d||!p){let y=(i-n)/(s-n),b=1-y;for(let x=0;x!==c;++x)r[x]=a[u+x]*b+a[h+x]*y;return r}let m=c*2,_=t-1;for(let y=0;y!==c;++y){let b=a[u+y],x=a[h+y],S=_*m+y*2,T=p[S],E=p[S+1],I=t*m+y*2,D=d[I],P=d[I+1],M=s0(i,n,T,D,s);r[y]=md(M,b,E,P,x)}return r}};function md(e,t,n,i,s){let r=1-e;return r*r*r*t+3*r*r*e*n+3*r*e*e*i+e*e*e*s}function i0(e,t,n,i,s){let r=1-e;return 3*r*r*(n-t)+6*r*e*(i-n)+3*e*e*(s-i)}function s0(e,t,n,i,s){let r=(e-t)/(s-t);for(let a=0;a<8;a++){let c=md(r,t,n,i,s)-e;if(Math.abs(c)<1e-10)break;let h=i0(r,t,n,i,s);if(Math.abs(h)<1e-10)break;r=Math.max(0,Math.min(1,r-c/h))}return r}var qn=class{constructor(t,n,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=hr(n,this.TimeBufferType),this.values=hr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let n=t.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(t);else{i={name:t.name,times:hr(t.times,Array),values:hr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Oa(t.settings)&&(i.settings={inTangents:hr(t.settings.inTangents,Array),outTangents:hr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new fl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ul(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new hl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let n=new dl(this.times,this.values,this.getValueSize(),t);return this.settings&&(n.inTangents=this.settings.inTangents,n.outTangents=this.settings.outTangents),n}setInterpolation(t){let n;switch(t){case so:n=this.InterpolantFactoryMethodDiscrete;break;case $a:n=this.InterpolantFactoryMethodLinear;break;case za:n=this.InterpolantFactoryMethodSmooth;break;case gh:n=this.InterpolantFactoryMethodBezier;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Se("KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return so;case this.InterpolantFactoryMethodLinear:return $a;case this.InterpolantFactoryMethodSmooth:return za;case this.InterpolantFactoryMethodBezier:return gh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]+=t;Oa(this.settings)&&(yf(this.settings.inTangents,t),yf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]*=t;Oa(this.settings)&&(xf(this.settings.inTangents,t),xf(this.settings.outTangents,t))}return this}trim(t,n){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>n;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let c=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*c,a*c)}return this}validate(){let t=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(xe("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(xe("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let c=0;c!==r;c++){let h=i[c];if(typeof h=="number"&&isNaN(h)){xe("KeyframeTrack: Time is not a valid number.",this,c,h),t=!1;break}if(a!==null&&a>h){xe("KeyframeTrack: Out of order keys.",this,c,h,a),t=!1;break}a=h}if(s!==void 0&&Yp(s))for(let c=0,h=s.length;c!==h;++c){let u=s[c];if(isNaN(u)){xe("KeyframeTrack: Value is not a valid number.",this,c,u),t=!1;break}}return t}optimize(){let t=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===za,r=t.length-1,a=1;for(let c=1;c<r;++c){let h=!1,u=t[c],d=t[c+1];if(u!==d&&(c!==1||u!==t[0]))if(s)h=!0;else{let p=c*i,m=p-i,_=p+i;for(let y=0;y!==i;++y){let b=n[p+y];if(b!==n[m+y]||b!==n[_+y]){h=!0;break}}}if(h){if(c!==a){t[a]=t[c];let p=c*i,m=a*i;for(let _=0;_!==i;++_)n[m+_]=n[p+_]}++a}}if(r>0){t[a]=t[r];for(let c=r*i,h=a*i,u=0;u!==i;++u)n[h+u]=n[c+u];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=n.slice(0,a*i)):(this.times=t,this.values=n),this}clone(){let t=this.times.slice(),n=this.values.slice(),i=this.constructor,s=new i(this.name,t,n);return s.createInterpolant=this.createInterpolant,Oa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function yf(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]+=t}function xf(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]*=t}qn.prototype.ValueTypeName="";qn.prototype.TimeBufferType=Float32Array;qn.prototype.ValueBufferType=Float32Array;qn.prototype.DefaultInterpolation=$a;var as=class extends qn{constructor(t,n,i){super(t,n,i)}};as.prototype.ValueTypeName="bool";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=so;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var pl=class extends qn{constructor(t,n,i,s){super(t,n,i,s)}};pl.prototype.ValueTypeName="color";var ml=class extends qn{constructor(t,n,i,s){super(t,n,i,s)}};ml.prototype.ValueTypeName="number";var gl=class extends os{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,h=(i-n)/(s-n),u=t*c;for(let d=u+c;u!==d;u+=4)In.slerpFlat(r,0,a,u-c,a,u,h);return r}},Po=class extends qn{constructor(t,n,i,s){super(t,n,i,s)}InterpolantFactoryMethodLinear(t){return new gl(this.times,this.values,this.getValueSize(),t)}};Po.prototype.ValueTypeName="quaternion";Po.prototype.InterpolantFactoryMethodSmooth=void 0;var ls=class extends qn{constructor(t,n,i){super(t,n,i)}};ls.prototype.ValueTypeName="string";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=so;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var _l=class extends qn{constructor(t,n,i,s){super(t,n,i,s)}};_l.prototype.ValueTypeName="vector";var yl=class{constructor(t,n,i){let s=this,r=!1,a=0,c=0,h,u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=n,this.onError=i,this._abortController=null,this.itemStart=function(d){c++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,c),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,c),a===c&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),h?h(d):d},this.setURLModifier=function(d){return h=d,this},this.addHandler=function(d,p){return u.push(d,p),this},this.removeHandler=function(d){let p=u.indexOf(d);return p!==-1&&u.splice(p,2),this},this.getHandler=function(d){for(let p=0,m=u.length;p<m;p+=2){let _=u[p],y=u[p+1];if(_.global&&(_.lastIndex=0),_.test(d))return y}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},gd=new yl,xl=class{constructor(t){this.manager=t!==void 0?t:gd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,n){let i=this;return new Promise(function(s,r){i.load(t,s,n,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};xl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Co=class extends Ln{static registerNode(t){this.prototype._lightNode=t}constructor(t,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Te(t),this.intensity=n}copy(t,n){return super.copy(t,n),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let n=super.toJSON(t);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}};var mh=new He,vf=new W,Mf=new W,Io=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pt(512,512),this.mapType=Fn,this.map=null,this.mapPass=null,this.matrix=new He,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rs,this._frameExtents=new Pt(1,1),this._viewportCount=1,this._viewports=[new Je(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let n=this.camera;vf.setFromMatrixPosition(t.matrixWorld),n.position.copy(vf),Mf.setFromMatrixPosition(t.target.matrixWorld),n.lookAt(Mf),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(t,n,i,s){mh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(mh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,c=s?s.w/r.y:1,h=s?s.x/r.x:0,u=s?s.y/r.y:0;t.coordinateSystem===mr||t.reversedDepth?n.set(.5*a,0,0,.5*a+h,0,.5*c,0,.5*c+u,0,0,1,0,0,0,0,1):n.set(.5*a,0,0,.5*a+h,0,.5*c,0,.5*c+u,0,0,.5,.5,0,0,0,1),n.multiply(mh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ba=new W,Ua=new In,di=new W,Ro=class extends Ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new He,this.projectionMatrix=new He,this.projectionMatrixInverse=new He,this.coordinateSystem=Kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ba,Ua,di),di.x===1&&di.y===1&&di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ba,Ua,di.set(1,1,1)).invert()}updateWorldMatrix(t,n,i=!1){let s=super.updateWorldMatrix(t,n,i);return this.matrixWorld.decompose(Ba,Ua,di),di.x===1&&di.y===1&&di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ba,Ua,di.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},es=new W,Sf=new Pt,bf=new Pt,bn=class extends Ro{constructor(t=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let n=.5*this.getFilmHeight()/t;this.fov=_r*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(to*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return _r*2*Math.atan(Math.tan(to*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,i){es.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(es.x,es.y).multiplyScalar(-t/es.z),es.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(es.x,es.y).multiplyScalar(-t/es.z)}getViewSize(t,n){return this.getViewBounds(t,Sf,bf),n.subVectors(bf,Sf)}setViewOffset(t,n,i,s,r,a){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,n=t*Math.tan(to*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let h=a.fullWidth,u=a.fullHeight;r+=a.offsetX*s/h,n-=a.offsetY*i/u,s*=a.width/h,i*=a.height/u}let c=this.filmOffset;c!==0&&(r+=t*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,n,n-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}};var bh=class extends Io{constructor(){super(new bn(90,1,.5,500)),this.isPointLightShadow=!0}},Lo=class extends Co{constructor(t,n,i=0,s=2){super(t,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new bh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,n){return super.copy(t,n),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let n=super.toJSON(t);return n.object.distance=this.distance,n.object.decay=this.decay,n.object.shadow=this.shadow.toJSON(),n}},Is=class extends Ro{constructor(t=-1,n=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,c=s+n,h=s-n;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,a=r+u*this.view.width,c-=d*this.view.offsetY,h=c-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,c,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},Th=class extends Io{constructor(){super(new Is(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Er=class extends Co{constructor(t,n){super(t,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ln.DEFAULT_UP),this.updateMatrix(),this.target=new Ln,this.shadow=new Th}dispose(){super.dispose(),this.shadow.dispose()}copy(t,n){return super.copy(t,n),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let n=super.toJSON(t);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}};var ur=-90,fr=1,Pr=class extends Ln{constructor(t,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new bn(ur,fr,t,n);s.layers=this.layers,this.add(s);let r=new bn(ur,fr,t,n);r.layers=this.layers,this.add(r);let a=new bn(ur,fr,t,n);a.layers=this.layers,this.add(a);let c=new bn(ur,fr,t,n);c.layers=this.layers,this.add(c);let h=new bn(ur,fr,t,n);h.layers=this.layers,this.add(h);let u=new bn(ur,fr,t,n);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let t=this.coordinateSystem,n=this.children.concat(),[i,s,r,a,c,h]=n;for(let u of n)this.remove(u);if(t===Kn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(t===mr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let u of n)this.add(u),u.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,c,h,u,d]=this.children,p=t.getRenderTarget(),m=t.getActiveCubeFace(),_=t.getActiveMipmapLevel(),y=t.xr.enabled;t.xr.enabled=!1;let b=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let x=!1;t.isWebGLRenderer===!0?x=t.state.buffers.depth.getReversed():x=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(n,r),t.setRenderTarget(i,1,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(n,a),t.setRenderTarget(i,2,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(n,c),t.setRenderTarget(i,3,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(n,h),t.setRenderTarget(i,4,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(n,u),i.texture.mipmapsAutoUpdate=b,t.setRenderTarget(i,5,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(n,d),t.setRenderTarget(p,m,_),t.xr.enabled=y,i.texture.needsPMREMUpdate=!0}},vl=class extends bn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var iu="\\[\\]\\.:\\/",r0=new RegExp("["+iu+"]","g"),su="[^"+iu+"]",o0="[^"+iu.replace("\\.","")+"]",a0=/((?:WC+[\/:])*)/.source.replace("WC",su),l0=/(WCOD+)?/.source.replace("WCOD",o0),c0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",su),h0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",su),u0=new RegExp("^"+a0+l0+c0+h0+"$"),f0=["material","materials","bones","map"],ka=["__proto__","constructor","prototype"],wh=class{constructor(t,n,i){let s=i||tn.parseTrackName(n);this._targetGroup=t,this._bindings=t.subscribe_(n,s)}getValue(t,n){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,n)}setValue(t,n){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,n)}bind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].bind()}unbind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].unbind()}},tn=class e{constructor(t,n,i){this.path=n,this.parsedPath=i||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,i){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,i):new e(t,n,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(r0,"")}static parseTrackName(t){let n=u0.exec(t);if(n===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);f0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,n){if(n===void 0||n===""||n==="."||n===-1||n===t.name||n===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(n);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let c=r[a];if(c.name===n||c.uuid===n)return c;let h=i(c.children);if(h)return h}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,n){t[n]=this.targetObject[this.propertyName]}_getValue_array(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[n++]=i[s]}_getValue_arrayElement(t,n){t[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,n){this.resolvedProperty.toArray(t,n)}_setValue_direct(t,n){this.targetObject[this.propertyName]=t[n]}_setValue_direct_setNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[n++]}_setValue_array_setNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,n){this.resolvedProperty[this.propertyIndex]=t[n]}_setValue_arrayElement_setNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,n){this.resolvedProperty.fromArray(t,n)}_setValue_fromArray_setNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,n){this.bind(),this.getValue(t,n)}_setValue_unbound(t,n){this.bind(),this.setValue(t,n)}bind(){let t=this.node,n=this.parsedPath,i=n.objectName,s=n.propertyName,r=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Se("PropertyBinding: No target node found for track: "+this.path+".");return}if(ka.includes(i)||ka.includes(n.objectIndex)||ka.includes(s)||ka.includes(r)){xe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let u=n.objectIndex;switch(i){case"materials":if(!t.material){xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){xe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){xe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===u){u=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){xe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){xe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(u!==void 0){if(t[u]===void 0){xe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let a=t[s];if(a===void 0){let u=n.nodeName;xe("PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",t);return}let c=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?c=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){xe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}h=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(h=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};tn.Composite=wh;tn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};tn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};tn.prototype.GetterByBindingType=[tn.prototype._getValue_direct,tn.prototype._getValue_array,tn.prototype._getValue_arrayElement,tn.prototype._getValue_toArray];tn.prototype.SetterByBindingTypeAndVersioning=[[tn.prototype._setValue_direct,tn.prototype._setValue_direct_setNeedsUpdate,tn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_array,tn.prototype._setValue_array_setNeedsUpdate,tn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_arrayElement,tn.prototype._setValue_arrayElement_setNeedsUpdate,tn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_fromArray,tn.prototype._setValue_fromArray_setNeedsUpdate,tn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var uM=new Float32Array(1);var Tf=new He,Do=class{constructor(t,n,i=0,s=1/0){this.ray=new Es(t,n),this.near=i,this.far=s,this.camera=null,this.layers=new xr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,n){this.ray.set(t,n)}setFromCamera(t,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,n.projectionMatrix.elements[14]).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):xe("Raycaster: Unsupported camera type: "+n.type)}setFromXRController(t){return Tf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Tf),this}intersectObject(t,n=!0,i=[]){return Ah(t,this,i,n),i.sort(wf),i}intersectObjects(t,n=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Ah(t[s],this,i,n);return i.sort(wf),i}};function wf(e,t){return e.distance-t.distance}function Ah(e,t,n,i){let s=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(s=!1),s===!0&&i===!0){let r=e.children;for(let a=0,c=r.length;a<c;a++)Ah(r[a],t,n,!0)}}var Cr=class{constructor(t=1,n=0,i=0){this.radius=t,this.phi=n,this.theta=i}set(t,n,i){return this.radius=t,this.phi=n,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Ie(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,n,i){return this.radius=Math.sqrt(t*t+n*n+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(Ie(n/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Eh=class{static{this.prototype.isMatrix2=!0}constructor(t,n,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,n,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,n=0){for(let i=0;i<4;i++)this.elements[i]=t[i+n];return this}set(t,n,i,s){let r=this.elements;return r[0]=t,r[2]=n,r[1]=i,r[3]=s,this}};var No=class extends ai{constructor(t,n=null){super(),this.object=t,this.domElement=n,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function ru(e,t,n,i){let s=d0(i);switch(n){case Yh:return e*t;case El:return e*t/s.components*s.byteLength;case Pl:return e*t/s.components*s.byteLength;case fs:return e*t*2/s.components*s.byteLength;case Cl:return e*t*2/s.components*s.byteLength;case qh:return e*t*3/s.components*s.byteLength;case ui:return e*t*4/s.components*s.byteLength;case Il:return e*t*4/s.components*s.byteLength;case Uo:case ko:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case zo:case Go:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Ll:case Nl:return Math.max(e,16)*Math.max(t,8)/4;case Rl:case Dl:return Math.max(e,8)*Math.max(t,8)/2;case Fl:case Ol:case Ul:case kl:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Bl:case Vo:case zl:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Gl:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Vl:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Hl:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Xl:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Wl:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Yl:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ql:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Zl:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Jl:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case $l:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Kl:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case jl:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Ql:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case tc:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case ec:case nc:case ic:return Math.ceil(e/4)*Math.ceil(t/4)*16;case sc:case rc:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Ho:case oc:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function d0(e){switch(e){case Fn:case Vh:return{byteLength:1,components:1};case Lr:case Hh:case Zn:return{byteLength:2,components:1};case wl:case Al:return{byteLength:2,components:4};case hi:case Tl:case On:return{byteLength:4,components:1};case Xh:case Wh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Se("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Ud(){let e=null,t=!1,n=null,i=null;function s(r,a){i=e.requestAnimationFrame(s),n(r,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(i=e.requestAnimationFrame(s),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function v0(e){let t=new WeakMap;function n(h,u){let d=h.array,p=h.usage,m=d.byteLength,_=e.createBuffer();e.bindBuffer(u,_),e.bufferData(u,d,p),h.onUploadCallback();let y;if(d instanceof Float32Array)y=e.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)y=e.HALF_FLOAT;else if(d instanceof Uint16Array)y=e.UNSIGNED_SHORT;else if(d instanceof Int16Array)y=e.SHORT;else if(d instanceof Uint32Array)y=e.UNSIGNED_INT;else if(d instanceof Int32Array)y=e.INT;else if(d instanceof Int8Array)y=e.BYTE;else if(d instanceof Uint8Array)y=e.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)y=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:_,type:y,bytesPerElement:d.BYTES_PER_ELEMENT,version:h.version,size:m}}function i(h,u,d){let p=u.array,m=u.updateRanges;if(e.bindBuffer(d,h),m.length===0)e.bufferSubData(d,0,p);else{m.sort(s);let _=0;for(let y=1;y<m.length;y++){let b=m[_],x=m[y];x.start<=b.start+b.count+1?b.count=Math.max(b.count,x.start+x.count-b.start):(++_,m[_]=x)}m.length=_+1;for(let y=0,b=m.length;y<b;y++){let x=m[y];e.bufferSubData(d,x.start*p.BYTES_PER_ELEMENT,p,x.start,x.count)}u.clearUpdateRanges()}u.onUploadCallback()}function s(h,u){return h.start-u.start}function r(h){return h.isInterleavedBufferAttribute&&(h=h.data),t.get(h)}function a(h){h.isInterleavedBufferAttribute&&(h=h.data);let u=t.get(h);u&&(e.deleteBuffer(u.buffer),t.delete(h))}function c(h,u){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){let p=t.get(h);(!p||p.version<h.version)&&t.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}let d=t.get(h);if(d===void 0)t.set(h,n(h,u));else if(d.version<h.version){if(d.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(d.buffer,h,u),d.version=h.version}}return{get:r,remove:a,update:c}}var M0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,S0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,b0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,T0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,w0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,A0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,E0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,P0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,C0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,I0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,R0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,L0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,D0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,N0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,F0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,O0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,B0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,U0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,k0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,z0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,G0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,V0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,H0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,X0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,W0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Y0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,q0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Z0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,J0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$0="gl_FragColor = linearToOutputTexel( gl_FragColor );",K0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,j0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Q0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,tg=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,eg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ng=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,ig=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,rg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,og=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ag=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hg=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ug=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,fg=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,dg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pg=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gg=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_g=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,yg=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,xg=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,vg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Mg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Sg=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,bg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Tg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ag=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Eg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Pg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Ig=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Lg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Dg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ng=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Fg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Og=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Bg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ug=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,kg=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,zg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Hg=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Xg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Wg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Yg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Zg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Jg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,$g=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Kg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,t_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,e_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,n_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,i_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,s_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,r_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,o_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,a_=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,l_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,c_=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,h_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,u_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,f_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,d_=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,p_=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,m_=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,g_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,__=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,y_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,x_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,v_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,M_=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,S_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,b_=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,T_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,w_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,A_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,E_=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,P_=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,C_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,I_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,R_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,L_=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,D_=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,N_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,F_=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,O_=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,B_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,U_=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,k_=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,z_=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,G_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,V_=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,H_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,X_=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,W_=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Y_=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,q_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Z_=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,J_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,$_=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,K_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,j_=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Q_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Le={alphahash_fragment:M0,alphahash_pars_fragment:S0,alphamap_fragment:b0,alphamap_pars_fragment:T0,alphatest_fragment:w0,alphatest_pars_fragment:A0,aomap_fragment:E0,aomap_pars_fragment:P0,batching_pars_vertex:C0,batching_vertex:I0,begin_vertex:R0,beginnormal_vertex:L0,bsdfs:D0,iridescence_fragment:N0,bumpmap_pars_fragment:F0,clipping_planes_fragment:O0,clipping_planes_pars_fragment:B0,clipping_planes_pars_vertex:U0,clipping_planes_vertex:k0,color_fragment:z0,color_pars_fragment:G0,color_pars_vertex:V0,color_vertex:H0,common:X0,defaultnormal_vertex:W0,displacementmap_pars_vertex:Y0,displacementmap_vertex:q0,emissivemap_fragment:Z0,emissivemap_pars_fragment:J0,colorspace_fragment:$0,colorspace_pars_fragment:K0,envmap_fragment:j0,envmap_common_pars_fragment:Q0,envmap_pars_fragment:tg,envmap_pars_vertex:eg,envmap_physical_pars_fragment:fg,envmap_vertex:ng,fog_vertex:ig,fog_pars_vertex:sg,fog_fragment:rg,fog_pars_fragment:og,gradientmap_pars_fragment:ag,lightmap_pars_fragment:lg,lights_lambert_fragment:cg,lights_lambert_pars_fragment:hg,lights_pars_begin:ug,lights_toon_fragment:dg,lights_toon_pars_fragment:pg,lights_phong_fragment:mg,lights_phong_pars_fragment:gg,lights_physical_fragment:_g,lights_physical_pars_fragment:yg,lights_fragment_begin:xg,lights_fragment_maps:vg,lights_fragment_end:Mg,lightprobes_pars_fragment:Sg,logdepthbuf_fragment:bg,logdepthbuf_pars_fragment:Tg,logdepthbuf_pars_vertex:wg,logdepthbuf_vertex:Ag,map_fragment:Eg,map_pars_fragment:Pg,map_particle_fragment:Cg,map_particle_pars_fragment:Ig,metalnessmap_fragment:Rg,metalnessmap_pars_fragment:Lg,morphinstance_vertex:Dg,morphcolor_vertex:Ng,morphnormal_vertex:Fg,morphtarget_pars_vertex:Og,morphtarget_vertex:Bg,normal_fragment_begin:Ug,normal_fragment_maps:kg,normal_pars_fragment:zg,normal_pars_vertex:Gg,normal_vertex:Vg,normalmap_pars_fragment:Hg,clearcoat_normal_fragment_begin:Xg,clearcoat_normal_fragment_maps:Wg,clearcoat_pars_fragment:Yg,iridescence_pars_fragment:qg,opaque_fragment:Zg,packing:Jg,premultiplied_alpha_fragment:$g,project_vertex:Kg,dithering_fragment:jg,dithering_pars_fragment:Qg,roughnessmap_fragment:t_,roughnessmap_pars_fragment:e_,shadowmap_pars_fragment:n_,shadowmap_pars_vertex:i_,shadowmap_vertex:s_,shadowmask_pars_fragment:r_,skinbase_vertex:o_,skinning_pars_vertex:a_,skinning_vertex:l_,skinnormal_vertex:c_,specularmap_fragment:h_,specularmap_pars_fragment:u_,tonemapping_fragment:f_,tonemapping_pars_fragment:d_,transmission_fragment:p_,transmission_pars_fragment:m_,uv_pars_fragment:g_,uv_pars_vertex:__,uv_vertex:y_,worldpos_vertex:x_,background_vert:v_,background_frag:M_,backgroundCube_vert:S_,backgroundCube_frag:b_,cube_vert:T_,cube_frag:w_,depth_vert:A_,depth_frag:E_,distance_vert:P_,distance_frag:C_,equirect_vert:I_,equirect_frag:R_,linedashed_vert:L_,linedashed_frag:D_,meshbasic_vert:N_,meshbasic_frag:F_,meshlambert_vert:O_,meshlambert_frag:B_,meshmatcap_vert:U_,meshmatcap_frag:k_,meshnormal_vert:z_,meshnormal_frag:G_,meshphong_vert:V_,meshphong_frag:H_,meshphysical_vert:X_,meshphysical_frag:W_,meshtoon_vert:Y_,meshtoon_frag:q_,points_vert:Z_,points_frag:J_,shadow_vert:$_,shadow_frag:K_,sprite_vert:j_,sprite_frag:Q_},Zo=class extends yn{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new uo(s),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new li(5,5,5),r=new Yn({name:"CubemapFromEquirect",uniforms:Bs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:xn,blending:Vi});r.uniforms.tEquirect.value=n;let a=new Ge(s,r),c=n.minFilter;return n.minFilter===Ns&&(n.minFilter=Cn),new Pr(1,10,this).update(t,a),n.minFilter=c,a.geometry.dispose(),a.material.dispose(),this}clear(t,n=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(n,i,s);t.setRenderTarget(r)}},hc=class{constructor(t,n){this._renderer=t,this._name=n,this._cubeCamera=new Pr(1,10,null),this._boxMesh=new Ge(new li(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,n){let i;return t.mapping===Hi||t.mapping===us?(this._cubemapMaterial===null&&(this._cubemapMaterial=yd(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=_d(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(n,0,i),n}render(t,n,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=n;let a=t.width>>n;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_d(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function uc(e,t,n){return new Zo(e,{minFilter:Ns,generateMipmaps:t,type:Zn,colorSpace:ro,depthBuffer:n})}function Fr(e,t,n){return new Yn({name:e,uniforms:t,vertexShader:Le.cube_vert,fragmentShader:n,side:xn,blending:Vi,depthTest:!1,depthWrite:!1})}function _d(e){return Fr(e+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function yd(e){return Fr(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var ty=256,xd=256,ey=512,lu=class{constructor(t){this._cubeMapGenerator=new hc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,n,i=null){let s=n*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Wo(6/r),16),ty),c=Math.min(2*a,xd),h=2/c,u=2/a,d=Math.max(Math.sqrt(Math.max(r*r-u*u/3-h*h/6,0)),.25*u);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=uc(a,!1,!1),i.texture.minFilter=Cn);let p=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=ny());let m=this._blurMaterial.uniforms;return m.envMap.value=p.texture,m.falloff.value=-.5/(d*d),m.level.value=Math.log2(p.width/c),m.sourceSize.value=c,m.radius.value=a>16?Math.ceil(4*d/h):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let n=t.image,s=t.mapping===Hi||t.mapping===us?n[0].width||n[0].image.width:n.width/8,r=Math.min(Math.max(Wo(s),xd),ey);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=uc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function ny(){return Fr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var ee={common:{diffuse:{value:new Te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Pe},alphaMap:{value:null},alphaMapTransform:{value:new Pe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Pe}},envmap:{envMap:{value:null},envMapRotation:{value:new Pe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Pe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Pe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Pe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Pe},normalScale:{value:new Pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Pe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Pe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Pe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Pe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Te(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Pe},alphaTest:{value:0},uvTransform:{value:new Pe}},sprite:{diffuse:{value:new Te(16777215)},opacity:{value:1},center:{value:new Pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Pe},alphaMap:{value:null},alphaMapTransform:{value:new Pe},alphaTest:{value:0}}},wi={basic:{uniforms:Tn([ee.common,ee.specularmap,ee.envmap,ee.aomap,ee.lightmap,ee.fog]),vertexShader:Le.meshbasic_vert,fragmentShader:Le.meshbasic_frag},lambert:{uniforms:Tn([ee.common,ee.specularmap,ee.envmap,ee.aomap,ee.lightmap,ee.emissivemap,ee.bumpmap,ee.normalmap,ee.displacementmap,ee.fog,ee.lights,{emissive:{value:new Te(0)},envMapIntensity:{value:1}}]),vertexShader:Le.meshlambert_vert,fragmentShader:Le.meshlambert_frag},phong:{uniforms:Tn([ee.common,ee.specularmap,ee.envmap,ee.aomap,ee.lightmap,ee.emissivemap,ee.bumpmap,ee.normalmap,ee.displacementmap,ee.fog,ee.lights,{emissive:{value:new Te(0)},specular:{value:new Te(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Le.meshphong_vert,fragmentShader:Le.meshphong_frag},standard:{uniforms:Tn([ee.common,ee.envmap,ee.aomap,ee.lightmap,ee.emissivemap,ee.bumpmap,ee.normalmap,ee.displacementmap,ee.roughnessmap,ee.metalnessmap,ee.fog,ee.lights,{emissive:{value:new Te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Le.meshphysical_vert,fragmentShader:Le.meshphysical_frag},toon:{uniforms:Tn([ee.common,ee.aomap,ee.lightmap,ee.emissivemap,ee.bumpmap,ee.normalmap,ee.displacementmap,ee.gradientmap,ee.fog,ee.lights,{emissive:{value:new Te(0)}}]),vertexShader:Le.meshtoon_vert,fragmentShader:Le.meshtoon_frag},matcap:{uniforms:Tn([ee.common,ee.bumpmap,ee.normalmap,ee.displacementmap,ee.fog,{matcap:{value:null}}]),vertexShader:Le.meshmatcap_vert,fragmentShader:Le.meshmatcap_frag},points:{uniforms:Tn([ee.points,ee.fog]),vertexShader:Le.points_vert,fragmentShader:Le.points_frag},dashed:{uniforms:Tn([ee.common,ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Le.linedashed_vert,fragmentShader:Le.linedashed_frag},depth:{uniforms:Tn([ee.common,ee.displacementmap]),vertexShader:Le.depth_vert,fragmentShader:Le.depth_frag},normal:{uniforms:Tn([ee.common,ee.bumpmap,ee.normalmap,ee.displacementmap,{opacity:{value:1}}]),vertexShader:Le.meshnormal_vert,fragmentShader:Le.meshnormal_frag},sprite:{uniforms:Tn([ee.sprite,ee.fog]),vertexShader:Le.sprite_vert,fragmentShader:Le.sprite_frag},background:{uniforms:{uvTransform:{value:new Pe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Le.background_vert,fragmentShader:Le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Pe}},vertexShader:Le.backgroundCube_vert,fragmentShader:Le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Le.cube_vert,fragmentShader:Le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Le.equirect_vert,fragmentShader:Le.equirect_frag},distance:{uniforms:Tn([ee.common,ee.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Le.distance_vert,fragmentShader:Le.distance_frag},shadow:{uniforms:Tn([ee.lights,ee.fog,{color:{value:new Te(0)},opacity:{value:1}}]),vertexShader:Le.shadow_vert,fragmentShader:Le.shadow_frag}};wi.physical={uniforms:Tn([wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Pe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Pe},clearcoatNormalScale:{value:new Pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Pe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Pe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Pe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Pe},sheen:{value:0},sheenColor:{value:new Te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Pe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Pe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Pe},transmissionSamplerSize:{value:new Pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Pe},attenuationDistance:{value:0},attenuationColor:{value:new Te(0)},specularColor:{value:new Te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Pe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Pe},anisotropyVector:{value:new Pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Pe}}]),vertexShader:Le.meshphysical_vert,fragmentShader:Le.meshphysical_frag};var lc={r:0,b:0,g:0},iy=new He,kd=new Pe;kd.set(-1,0,0,0,1,0,0,0,1);function sy(e,t,n,i,s,r){let a=new Te(0),c=s===!0?0:1,h,u,d=null,p=0,m=null,_=new WeakMap,y=null;function b(D){let P=D.isScene===!0?D.background:null;if(P&&P.isTexture){let M=P.mapping;(M===Hi||M===us||M===Oo||M===Bo)&&D.backgroundBlurriness>0&&P.isPMREMTexture===!1?P=x(D):P=t.get(P)}return P}function x(D){let P=D.background,M=_.get(D);M===void 0&&(M={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){M.texture.removeEventListener("dispose",M.onTextureDispose),M.texture=null,M.renderTarget.dispose(),M.renderTarget=null}},_.set(D,M));let w=D.backgroundBlurriness;if(M.texture!==P||M.version!==P.pmremVersion||M.blurriness!==w){let B=P.image;if(!(B&&(P.isCubeTexture===!0?B.length===6&&B.includes(void 0)===!1:B.height>0)))return null;y===null&&(y=new lu(e)),M.renderTarget=y.fromTexture(P,w,M.renderTarget),M.texture!==P&&(M.texture!==null&&M.texture.removeEventListener("dispose",M.onTextureDispose),P.addEventListener("dispose",M.onTextureDispose),M.texture=P),M.version=P.pmremVersion,M.blurriness=w}return M.renderTarget.texture}function S(D){let P=!1,M=b(D);M===null?E(a,c):M&&M.isColor&&(E(M,1),P=!0);let w=e.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(e.autoClear||P)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function T(D,P){let M=b(P);M&&M.isCubeTexture?(u===void 0&&(u=new Ge(new li(1,1,1),new Yn({name:"BackgroundCubeMaterial",uniforms:Bs(wi.backgroundCube.uniforms),vertexShader:wi.backgroundCube.vertexShader,fragmentShader:wi.backgroundCube.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,B,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=M,u.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(iy.makeRotationFromEuler(P.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(kd),u.material.toneMapped=Be.getTransfer(M.colorSpace)!==Ye,(d!==M||p!==M.version||m!==e.toneMapping)&&(u.material.needsUpdate=!0,d=M,p=M.version,m=e.toneMapping),u.layers.enableAll(),D.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(h===void 0&&(h=new Ge(new xi(2,2),new Yn({name:"BackgroundMaterial",uniforms:Bs(wi.background.uniforms),vertexShader:wi.background.vertexShader,fragmentShader:wi.background.fragmentShader,side:Mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(h)),h.material.uniforms.t2D.value=M,h.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,h.material.toneMapped=Be.getTransfer(M.colorSpace)!==Ye,M.matrixAutoUpdate===!0&&M.updateMatrix(),h.material.uniforms.uvTransform.value.copy(M.matrix),(d!==M||p!==M.version||m!==e.toneMapping)&&(h.material.needsUpdate=!0,d=M,p=M.version,m=e.toneMapping),h.layers.enableAll(),D.unshift(h,h.geometry,h.material,0,0,null))}function E(D,P){D.getRGB(lc,nu(e)),n.buffers.color.setClear(lc.r,lc.g,lc.b,P,r)}function I(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),_=new WeakMap,y!==null&&(y.dispose(),y=null)}return{getClearColor:function(){return a},setClearColor:function(D,P=1){a.set(D),c=P,E(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(D){c=D,E(a,c)},render:S,addToRenderList:T,dispose:I}}function ry(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=m(null),r=s,a=!1;function c(U,Y,z,q,Z){let Q=!1,$=p(U,q,z,Y);r!==$&&(r=$,u(r.object)),Q=_(U,q,z,Z),Q&&y(U,q,z,Z),Z!==null&&t.update(Z,e.ELEMENT_ARRAY_BUFFER),(Q||a)&&(a=!1,I(U,Y,z,q),Z!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(Z).buffer))}function h(){return e.createVertexArray()}function u(U){return e.bindVertexArray(U)}function d(U){return e.deleteVertexArray(U)}function p(U,Y,z,q){let Z=q.wireframe===!0,Q=i[Y.id];Q===void 0&&(Q={},i[Y.id]=Q);let $=U.isInstancedMesh===!0?U.id:0,ht=Q[$];ht===void 0&&(ht={},Q[$]=ht);let it=ht[z.id];it===void 0&&(it={},ht[z.id]=it);let ot=it[Z];return ot===void 0&&(ot=m(h()),it[Z]=ot),ot}function m(U){let Y=[],z=[],q=[];for(let Z=0;Z<n;Z++)Y[Z]=0,z[Z]=0,q[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Y,enabledAttributes:z,attributeDivisors:q,object:U,attributes:{},index:null}}function _(U,Y,z,q){let Z=r.attributes,Q=Y.attributes,$=0,ht=z.getAttributes();for(let it in ht)if(ht[it].location>=0){let vt=Z[it],Ct=Q[it];if(Ct===void 0&&(it==="instanceMatrix"&&U.instanceMatrix&&(Ct=U.instanceMatrix),it==="instanceColor"&&U.instanceColor&&(Ct=U.instanceColor)),vt===void 0||vt.attribute!==Ct||Ct&&vt.data!==Ct.data)return!0;$++}return r.attributesNum!==$||r.index!==q}function y(U,Y,z,q){let Z={},Q=Y.attributes,$=0,ht=z.getAttributes();for(let it in ht)if(ht[it].location>=0){let vt=Q[it];vt===void 0&&(it==="instanceMatrix"&&U.instanceMatrix&&(vt=U.instanceMatrix),it==="instanceColor"&&U.instanceColor&&(vt=U.instanceColor));let Ct={};Ct.attribute=vt,vt&&vt.data&&(Ct.data=vt.data),Z[it]=Ct,$++}r.attributes=Z,r.attributesNum=$,r.index=q}function b(){let U=r.newAttributes;for(let Y=0,z=U.length;Y<z;Y++)U[Y]=0}function x(U){S(U,0)}function S(U,Y){let z=r.newAttributes,q=r.enabledAttributes,Z=r.attributeDivisors;z[U]=1,q[U]===0&&(e.enableVertexAttribArray(U),q[U]=1),Z[U]!==Y&&(e.vertexAttribDivisor(U,Y),Z[U]=Y)}function T(){let U=r.newAttributes,Y=r.enabledAttributes;for(let z=0,q=Y.length;z<q;z++)Y[z]!==U[z]&&(e.disableVertexAttribArray(z),Y[z]=0)}function E(U,Y,z,q,Z,Q,$){$===!0?e.vertexAttribIPointer(U,Y,z,Z,Q):e.vertexAttribPointer(U,Y,z,q,Z,Q)}function I(U,Y,z,q){b();let Z=q.attributes,Q=z.getAttributes(),$=Y.defaultAttributeValues;for(let ht in Q){let it=Q[ht];if(it.location>=0){let ot=Z[ht];if(ot===void 0&&(ht==="instanceMatrix"&&U.instanceMatrix&&(ot=U.instanceMatrix),ht==="instanceColor"&&U.instanceColor&&(ot=U.instanceColor)),ot!==void 0){let vt=ot.normalized,Ct=ot.itemSize,nt=t.get(ot);if(nt===void 0)continue;let J=nt.buffer,yt=nt.type,Et=nt.bytesPerElement,Xt=yt===e.INT||yt===e.UNSIGNED_INT||ot.gpuType===Tl;if(ot.isInterleavedBufferAttribute){let At=ot.data,zt=At.isInterleavedBuffer===!0?At.stride:At.itemSize,ne=ot.offset;if(At.isInstancedInterleavedBuffer||At.isInstancedBufferAttribute){for(let Ut=0;Ut<it.locationSize;Ut++)S(it.location+Ut,At.meshPerAttribute);U.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=At.meshPerAttribute*At.count)}else for(let Ut=0;Ut<it.locationSize;Ut++)x(it.location+Ut);e.bindBuffer(e.ARRAY_BUFFER,J);for(let Ut=0;Ut<it.locationSize;Ut++)E(it.location+Ut,Ct/it.locationSize,yt,vt,zt*Et,(ne+Ct/it.locationSize*Ut)*Et,Xt)}else{if(ot.isInstancedBufferAttribute){for(let At=0;At<it.locationSize;At++)S(it.location+At,ot.meshPerAttribute);U.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let At=0;At<it.locationSize;At++)x(it.location+At);e.bindBuffer(e.ARRAY_BUFFER,J);for(let At=0;At<it.locationSize;At++)E(it.location+At,Ct/it.locationSize,yt,vt,Ct*Et,Ct/it.locationSize*At*Et,Xt)}}else if($!==void 0){let vt=$[ht];if(vt!==void 0)switch(vt.length){case 2:e.vertexAttrib2fv(it.location,vt);break;case 3:e.vertexAttrib3fv(it.location,vt);break;case 4:e.vertexAttrib4fv(it.location,vt);break;default:e.vertexAttrib1fv(it.location,vt)}}}}T()}function D(){B();for(let U in i){let Y=i[U];for(let z in Y){let q=Y[z];for(let Z in q){let Q=q[Z];for(let $ in Q)d(Q[$].object),delete Q[$];delete q[Z]}}delete i[U]}}function P(U){if(i[U.id]===void 0)return;let Y=i[U.id];for(let z in Y){let q=Y[z];for(let Z in q){let Q=q[Z];for(let $ in Q)d(Q[$].object),delete Q[$];delete q[Z]}}delete i[U.id]}function M(U){for(let Y in i){let z=i[Y];for(let q in z){let Z=z[q];if(Z[U.id]===void 0)continue;let Q=Z[U.id];for(let $ in Q)d(Q[$].object),delete Q[$];delete Z[U.id]}}}function w(U){for(let Y in i){let z=i[Y],q=U.isInstancedMesh===!0?U.id:0,Z=z[q];if(Z!==void 0){for(let Q in Z){let $=Z[Q];for(let ht in $)d($[ht].object),delete $[ht];delete Z[Q]}delete z[q],Object.keys(z).length===0&&delete i[Y]}}}function B(){F(),a=!0,r!==s&&(r=s,u(r.object))}function F(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:c,reset:B,resetDefaultState:F,dispose:D,releaseStatesOfGeometry:P,releaseStatesOfObject:w,releaseStatesOfProgram:M,initAttributes:b,enableAttribute:x,disableUnusedAttributes:T}}function oy(e,t,n){let i;function s(h){i=h}function r(h,u){e.drawArrays(i,h,u),n.update(u,i,1)}function a(h,u,d){d!==0&&(e.drawArraysInstanced(i,h,u,d),n.update(u,i,d))}function c(h,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,u,0,d);let m=0;for(let _=0;_<d;_++)m+=u[_];n.update(m,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=c}function ay(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let M=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(M){return!(M!==ui&&i.convert(M)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(M){let w=M===Zn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(M!==Fn&&M!==On&&!w&&i.convert(M)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function h(M){if(M==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=n.precision!==void 0?n.precision:"highp",d=h(u);d!==u&&(Se("WebGLRenderer:",u,"not supported, using",d,"instead."),u=d);let p=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=n.logarithmicDepthBuffer===!0&&p===!1;n.reversedDepthBuffer===!0&&p===!1&&Se("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&p===!0&&Se("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let _=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),y=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=e.getParameter(e.MAX_TEXTURE_SIZE),x=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),S=e.getParameter(e.MAX_VERTEX_ATTRIBS),T=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),E=e.getParameter(e.MAX_VARYING_VECTORS),I=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),D=e.getParameter(e.MAX_SAMPLES),P=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:a,textureTypeReadable:c,precision:u,logarithmicDepthBuffer:m,reversedDepthBuffer:p,maxTextures:_,maxVertexTextures:y,maxTextureSize:b,maxCubemapSize:x,maxAttributes:S,maxVertexUniforms:T,maxVaryings:E,maxFragmentUniforms:I,maxSamples:D,samples:P}}function ly(e){let t=this,n=null,i=0,s=!1,r=!1,a=new En,c=new Pe,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(p,m){let _=p.length!==0||m||i!==0||s;return s=m,i=p.length,_},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,m){n=d(p,m,0)},this.setState=function(p,m,_){let y=p.clippingPlanes,b=p.clipIntersection,x=p.clipShadows,S=e.get(p);if(!s||y===null||y.length===0||r&&!x)r?d(null):u();else{let T=r?0:i,E=T*4,I=S.clippingState||null;h.value=I,I=d(y,m,E,_);for(let D=0;D!==E;++D)I[D]=n[D];S.clippingState=I,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=T}};function u(){h.value!==n&&(h.value=n,h.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function d(p,m,_,y){let b=p!==null?p.length:0,x=null;if(b!==0){if(x=h.value,y!==!0||x===null){let S=_+b*4,T=m.matrixWorldInverse;c.getNormalMatrix(T),(x===null||x.length<S)&&(x=new Float32Array(S));for(let E=0,I=_;E!==b;++E,I+=4)a.copy(p[E]).applyMatrix4(T,c),a.normal.toArray(x,I),x[I+3]=a.constant}h.value=x,h.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,x}}var vd=256,cy=3,hy=20,zd=256,Gd=16,uy=3,fy=new W,dy=new Te,Nr=class e{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new hc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,n=0,i=.1,s=100,r={}){let{size:a=256,position:c=fy}=r,h=this._renderer;this._setSize(a);let u=this._allocateTarget(),d=this._getSourceTarget(!0);n>0&&(d.texture.mipmapsAutoUpdate=!1);let p=h.autoClear,m=h.autoClearColor,_=h.autoClearDepth,y=h.autoClearStencil,b=t.background;h.autoClear=!0,h.autoClearColor=!0,h.autoClearDepth=!0,h.autoClearStencil=!0,b===null&&(t.background=h.getClearColor(dy));let x=new Pr(i,s,d);return x.position.copy(c),x.update(h,t),h.autoClear=p,h.autoClearColor=m,h.autoClearDepth=_,h.autoClearStencil=y,t.background=b,n>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(u,n)),this._applyPMREM(u),u}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,n){return n>0?1-Math.sqrt(1-t/n):0}_setSize(t){this._cubeSize=Math.max(vd,Wo(t))}_fromTexture(t,n){t.mapping===Hi||t.mapping===us?this._setSize(t.image.length===0?vd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=n||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,n=uc(t,!1,!1),i=Math.log2(t)-cy;for(let s=0;s<=i;s++)n.texture.mipmaps.push({width:t>>s,height:t>>s});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(t=!1){let n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=uc(n,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=py(),this._integrationMaterial=my());let n=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(n/Gd);for(let a=0;a<=i;a++){let c=e.lodToRoughness(a,i);if(a>i-uy)r.roughness.value=c,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let h=c>0?Math.log2(n)+.5*Math.log2(6/(zd*Math.pow(c,4)))+.5:0;s.roughness.value=c,s.lodBias.value=h,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,n){this._blurMaterial===null&&(this._blurMaterial=gy());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function py(){return Fr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${zd}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function my(){return Fr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Gd}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function gy(){return Fr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${hy}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function _y(e){let t=new WeakMap,n=new WeakMap,i=null;function s(m,_=!1){return m==null?null:_?a(m):r(m)}function r(m){if(m&&m.isTexture){let _=m.mapping;if(_===Oo||_===Bo)if(t.has(m)){let y=t.get(m).texture;return c(y,m.mapping)}else{let y=m.image;if(y&&y.height>0){let b=new Zo(y.height);return b.fromEquirectangularTexture(e,m),t.set(m,b),m.addEventListener("dispose",u),c(b.texture,m.mapping)}else return null}}return m}function a(m){if(m&&m.isTexture&&m.isPMREMTexture!==!0){let _=m.mapping,y=_===Oo||_===Bo,b=_===Hi||_===us;if(y||b){let x=n.get(m),S=x!==void 0?x.texture.pmremVersion:0;if(m.isRenderTargetTexture&&m.pmremVersion!==S)return i===null&&(i=new Nr(e)),x=y?i.fromEquirectangular(m,x):i.fromCubemap(m,x),x.texture.pmremVersion=m.pmremVersion,n.set(m,x),x.texture;if(x!==void 0)return x.texture;{let T=m.image;return y&&T&&T.height>0||b&&T&&h(T)?(i===null&&(i=new Nr(e)),x=y?i.fromEquirectangular(m):i.fromCubemap(m),x.texture.pmremVersion=m.pmremVersion,n.set(m,x),m.addEventListener("dispose",d),x.texture):null}}}return m}function c(m,_){return _===Oo?m.mapping=Hi:_===Bo&&(m.mapping=us),m}function h(m){let _=0,y=6;for(let b=0;b<y;b++)m[b]!==void 0&&_++;return _===y}function u(m){let _=m.target;_.removeEventListener("dispose",u);let y=t.get(_);y!==void 0&&(t.delete(_),y.dispose())}function d(m){let _=m.target;_.removeEventListener("dispose",d);let y=n.get(_);y!==void 0&&(n.delete(_),y.dispose())}function p(){t=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:p}}function yy(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s=e.getExtension(i);return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);return s===null&&mi("WebGLRenderer: "+i+" extension not supported."),s}}}function xy(e,t,n,i){let s={},r=new WeakMap,a=new FinalizationRegistry(y=>delete s[y]);function c(y){h(y.target)}function h(y){y.index!==null&&t.remove(y.index);for(let x in y.attributes)t.remove(y.attributes[x]);y.removeEventListener("dispose",c),delete s[y.id],a.unregister(y);let b=r.get(y);b&&(t.remove(b),r.delete(y)),i.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,n.memory.geometries--}function u(y,b){return s[b.id]!==void 0||(b.addEventListener("dispose",c),s[b.id]=new WeakRef(b),a.register(b,b.id,b),n.memory.geometries++),b}function d(y){let b=y.attributes;for(let x in b)t.update(b[x],e.ARRAY_BUFFER)}function p(y){let b=y.index,x=y.attributes.position,S=0;if(x===void 0)return;let T=b!==null?b.count:x.count-1,E=x.count>=65535?Sr:Mr,I=new E(Math.ceil(T/3)*6,1),D=I.array;if(b!==null){let M=b.array;S=b.version;for(let w=0,B=0;w<T;w+=3){let F=M[w+0],U=M[w+1],Y=M[w+2];D[B++]=F,D[B++]=U,D[B++]=U,D[B++]=Y,D[B++]=Y,D[B++]=F}}else{S=x.version;for(let M=0,w=0;M<T;M+=3){let B=M+0,F=M+1,U=M+2;D[w++]=B,D[w++]=F,D[w++]=F,D[w++]=U,D[w++]=U,D[w++]=B}}I.version=S;let P=r.get(y);P&&t.remove(P),r.set(y,I)}function m(y){let b=r.get(y);if(b){let x=y.index;x!==null&&b.version<x.version&&p(y)}else p(y);return r.get(y)}function _(){for(let y in s){let b=s[y].deref();b!==void 0&&h(b)}}return{get:u,update:d,getWireframeAttribute:m,dispose:_}}function vy(e,t,n){let i;function s(p){i=p}let r,a;function c(p){r=p.type,a=p.bytesPerElement}function h(p,m){e.drawElements(i,m,r,p*a),n.update(m,i,1)}function u(p,m,_){_!==0&&(e.drawElementsInstanced(i,m,r,p*a,_),n.update(m,i,_))}function d(p,m,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,r,p,0,_);let b=0;for(let x=0;x<_;x++)b+=m[x];n.update(b,i,1)}this.setMode=s,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=d}function My(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,c){switch(n.calls++,a){case e.TRIANGLES:n.triangles+=c*(r/3);break;case e.LINES:n.lines+=c*(r/2);break;case e.LINE_STRIP:n.lines+=c*(r-1);break;case e.LINE_LOOP:n.lines+=c*r;break;case e.POINTS:n.points+=c*r;break;default:xe("WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function Sy(e,t,n){let i=new WeakMap,s=new Je;function r(a,c,h){let u=a.morphTargetInfluences,d=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,p=d!==void 0?d.length:0,m=i.get(c);if(m===void 0||m.count!==p){let B=function(){M.dispose(),i.delete(c),c.removeEventListener("dispose",B)};m!==void 0&&m.texture.dispose();let _=c.morphAttributes.position!==void 0,y=c.morphAttributes.normal!==void 0,b=c.morphAttributes.color!==void 0,x=c.morphAttributes.position||[],S=c.morphAttributes.normal||[],T=c.morphAttributes.color||[],E=0;_===!0&&(E=1),y===!0&&(E=2),b===!0&&(E=3);let I=c.attributes.position.count*E,D=1;I>t.maxTextureSize&&(D=Math.ceil(I/t.maxTextureSize),I=t.maxTextureSize);let P=new Float32Array(I*D*4*p),M=new lo(P,I,D,p);M.type=On,M.needsUpdate=!0;let w=E*4;for(let F=0;F<p;F++){let U=x[F],Y=S[F],z=T[F],q=I*D*4*F;for(let Z=0;Z<U.count;Z++){let Q=Z*w;_===!0&&(s.fromBufferAttribute(U,Z),P[q+Q+0]=s.x,P[q+Q+1]=s.y,P[q+Q+2]=s.z,P[q+Q+3]=0),y===!0&&(s.fromBufferAttribute(Y,Z),P[q+Q+4]=s.x,P[q+Q+5]=s.y,P[q+Q+6]=s.z,P[q+Q+7]=0),b===!0&&(s.fromBufferAttribute(z,Z),P[q+Q+8]=s.x,P[q+Q+9]=s.y,P[q+Q+10]=s.z,P[q+Q+11]=z.itemSize===4?s.w:1)}}m={count:p,texture:M,size:new Pt(I,D)},i.set(c,m),c.addEventListener("dispose",B)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)h.getUniforms().setValue(e,"morphTexture",a.morphTexture,n);else{let _=0;for(let b=0;b<u.length;b++)_+=u[b];let y=c.morphTargetsRelative?1:1-_;h.getUniforms().setValue(e,"morphTargetBaseInfluence",y),h.getUniforms().setValue(e,"morphTargetInfluences",u)}h.getUniforms().setValue(e,"morphTargetsTexture",m.texture,n),h.getUniforms().setValue(e,"morphTargetsTextureSize",m.size)}return{update:r}}function by(e,t,n,i,s){let r=new WeakMap;function a(u){let d=s.render.frame,p=u.geometry,m=t.get(u,p);if(r.get(m)!==d&&(t.update(m),r.set(m,d)),u.isInstancedMesh&&(u.hasEventListener("dispose",h)===!1&&u.addEventListener("dispose",h),r.get(u)!==d&&(n.update(u.instanceMatrix,e.ARRAY_BUFFER),u.instanceColor!==null&&n.update(u.instanceColor,e.ARRAY_BUFFER),r.set(u,d))),u.isSkinnedMesh){let _=u.skeleton;r.get(_)!==d&&(_.update(),r.set(_,d))}return m}function c(){r=new WeakMap}function h(u){let d=u.target;d.removeEventListener("dispose",h),i.releaseStatesOfObject(d),n.remove(d.instanceMatrix),d.instanceColor!==null&&n.remove(d.instanceColor)}return{update:a,dispose:c}}var Ty={[Nh]:"LINEAR_TONE_MAPPING",[Fh]:"REINHARD_TONE_MAPPING",[Oh]:"CINEON_TONE_MAPPING",[Bh]:"ACES_FILMIC_TONE_MAPPING",[kh]:"AGX_TONE_MAPPING",[Fo]:"NEUTRAL_TONE_MAPPING",[Uh]:"CUSTOM_TONE_MAPPING"};function wy(e,t,n,i,s,r){let a=new yn(t,n,{type:e,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),c=null,h=null,u=null,d=new on;d.setAttribute("position",new we([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new we([0,2,0,0,2,0],2));let p=new al({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),m=new Ge(d,p),_=new Is(-1,1,1,-1,0,1),y=null,b=null,x=!1,S,T=null,E=[],I=!1,D=performance.now();this.setSize=function(P,M){a.setSize(P,M),c!==null&&c.setSize(P,M),h!==null&&h.setSize(P,M);for(let w=0;w<E.length;w++){let B=E[w];B.setSize&&B.setSize(P,M)}},this.setEffects=function(P){E=P,I=E.length>0&&E[0].isRenderPass===!0;let M=a.width,w=a.height;E.length>0&&c===null&&(c=new yn(M,w,{type:Zn,depthBuffer:!1,stencilBuffer:!1}),h=new yn(M,w,{type:Zn,depthBuffer:!1,stencilBuffer:!1}));let B=s===!0&&E.some(F=>F.needsDepthTexture===!0);B!==(a.depthTexture!==null)&&(B===!0&&u===null&&(u=new zi(M,w),r===!0&&(u.format=bi,u.type=Fs)),a.dispose(),a.depthTexture=B?u:null,a.resolveDepthBuffer=B,a.storeMultisampledDepthBuffer=B);for(let F=0;F<E.length;F++){let U=E[F];U.setSize&&U.setSize(M,w),B&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(u)}},this.begin=function(P,M){if(x||P.toneMapping===Si&&E.length===0)return!1;if(T=M,M!==null){let w=M.width,B=M.height;(a.width!==w||a.height!==B)&&this.setSize(w,B)}return I===!1&&P.setRenderTarget(a),S=P.toneMapping,P.toneMapping=Si,!0},this.hasRenderPass=function(){return I},this.end=function(P){P.toneMapping=S,x=!0;let M=performance.now(),w=(M-D)/1e3;D=M;let B=a,F=c;for(let U=0;U<E.length;U++){let Y=E[U];Y.enabled!==!1&&(Y.render(P,F,B,w),Y.needsSwap!==!1&&(B=F,F=F===c?h:c))}if(y!==P.outputColorSpace||b!==P.toneMapping){y=P.outputColorSpace,b=P.toneMapping,p.defines={},Be.getTransfer(y)===Ye&&(p.defines.SRGB_TRANSFER="");let U=Ty[b];U&&(p.defines[U]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=B.texture,P.setRenderTarget(T),P.render(m,_),T=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),c!==null&&c.dispose(),h!==null&&h.dispose(),u!==null&&u.dispose(),d.dispose(),p.dispose()}}var Vd=new Rn,Hd=new zi(1,1),Xd=new fo(1),Wd=new lo,Yd=new Qa,qd=new uo,Md=[],Sd=[],bd=new Float32Array(16),Td=new Float32Array(9),wd=new Float32Array(4);function Or(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=Md[s];if(r===void 0&&(r=new Float32Array(s),Md[s]=r),t!==0){i.toArray(r,0);for(let a=1,c=0;a!==t;++a)c+=n,e[a].toArray(r,c)}return r}function fn(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function dn(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function dc(e,t){let n=Sd[t];n===void 0&&(n=new Int32Array(t),Sd[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function Ay(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Ey(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(fn(n,t))return;e.uniform2fv(this.addr,t),dn(n,t)}}function Py(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(fn(n,t))return;e.uniform3fv(this.addr,t),dn(n,t)}}function Cy(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(fn(n,t))return;e.uniform4fv(this.addr,t),dn(n,t)}}function Iy(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(fn(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),dn(n,t)}else{if(fn(n,i))return;wd.set(i),e.uniformMatrix2fv(this.addr,!1,wd),dn(n,i)}}function Ry(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(fn(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),dn(n,t)}else{if(fn(n,i))return;Td.set(i),e.uniformMatrix3fv(this.addr,!1,Td),dn(n,i)}}function Ly(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(fn(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),dn(n,t)}else{if(fn(n,i))return;bd.set(i),e.uniformMatrix4fv(this.addr,!1,bd),dn(n,i)}}function Dy(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Ny(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(fn(n,t))return;e.uniform2iv(this.addr,t),dn(n,t)}}function Fy(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(fn(n,t))return;e.uniform3iv(this.addr,t),dn(n,t)}}function Oy(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(fn(n,t))return;e.uniform4iv(this.addr,t),dn(n,t)}}function By(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Uy(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(fn(n,t))return;e.uniform2uiv(this.addr,t),dn(n,t)}}function ky(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(fn(n,t))return;e.uniform3uiv(this.addr,t),dn(n,t)}}function zy(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(fn(n,t))return;e.uniform4uiv(this.addr,t),dn(n,t)}}function pc(e){return e.version===0&&(e.compareFunction=$h,e.needsUpdate=!0),e}function Gy(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let r;this.type===e.SAMPLER_2D_SHADOW?r=pc(Hd):r=Vd,n.setTexture2D(t||r,s)}function Vy(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(t||Yd,s)}function Hy(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let r;this.type===e.SAMPLER_CUBE_SHADOW?r=pc(Xd):r=qd,n.setTextureCube(t||r,s)}function Xy(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(t||Wd,s)}function Wy(e){switch(e){case 5126:return Ay;case 35664:return Ey;case 35665:return Py;case 35666:return Cy;case 35674:return Iy;case 35675:return Ry;case 35676:return Ly;case 5124:case 35670:return Dy;case 35667:case 35671:return Ny;case 35668:case 35672:return Fy;case 35669:case 35673:return Oy;case 5125:return By;case 36294:return Uy;case 36295:return ky;case 36296:return zy;case 35678:case 36198:case 36298:case 36306:case 35682:return Gy;case 35679:case 36299:case 36307:return Vy;case 35680:case 36300:case 36308:case 36293:return Hy;case 36289:case 36303:case 36311:case 36292:return Xy}}function Yy(e,t){e.uniform1fv(this.addr,t)}function qy(e,t){let n=Or(t,this.size,2);e.uniform2fv(this.addr,n)}function Zy(e,t){let n=Or(t,this.size,3);e.uniform3fv(this.addr,n)}function Jy(e,t){let n=Or(t,this.size,4);e.uniform4fv(this.addr,n)}function $y(e,t){let n=Or(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Ky(e,t){let n=Or(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function jy(e,t){let n=Or(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Qy(e,t){e.uniform1iv(this.addr,t)}function tx(e,t){e.uniform2iv(this.addr,t)}function ex(e,t){e.uniform3iv(this.addr,t)}function nx(e,t){e.uniform4iv(this.addr,t)}function ix(e,t){e.uniform1uiv(this.addr,t)}function sx(e,t){e.uniform2uiv(this.addr,t)}function rx(e,t){e.uniform3uiv(this.addr,t)}function ox(e,t){e.uniform4uiv(this.addr,t)}function ax(e,t,n){let i=this.cache,s=t.length,r=dc(n,s);fn(i,r)||(e.uniform1iv(this.addr,r),dn(i,r));let a;this.type===e.SAMPLER_2D_SHADOW?a=pc(Hd):a=Vd;for(let c=0;c!==s;++c)n.setTexture2D(t[c]||a,r[c])}function lx(e,t,n){let i=this.cache,s=t.length,r=dc(n,s);fn(i,r)||(e.uniform1iv(this.addr,r),dn(i,r));for(let a=0;a!==s;++a)n.setTexture3D(t[a]||Yd,r[a])}function cx(e,t,n){let i=this.cache,s=t.length,r=dc(n,s);fn(i,r)||(e.uniform1iv(this.addr,r),dn(i,r));let a;this.type===e.SAMPLER_CUBE_SHADOW?a=pc(Xd):a=qd;for(let c=0;c!==s;++c)n.setTextureCube(t[c]||a,r[c])}function hx(e,t,n){let i=this.cache,s=t.length,r=dc(n,s);fn(i,r)||(e.uniform1iv(this.addr,r),dn(i,r));for(let a=0;a!==s;++a)n.setTexture2DArray(t[a]||Wd,r[a])}function ux(e){switch(e){case 5126:return Yy;case 35664:return qy;case 35665:return Zy;case 35666:return Jy;case 35674:return $y;case 35675:return Ky;case 35676:return jy;case 5124:case 35670:return Qy;case 35667:case 35671:return tx;case 35668:case 35672:return ex;case 35669:case 35673:return nx;case 5125:return ix;case 36294:return sx;case 36295:return rx;case 36296:return ox;case 35678:case 36198:case 36298:case 36306:case 35682:return ax;case 35679:case 36299:case 36307:return lx;case 35680:case 36300:case 36308:case 36293:return cx;case 36289:case 36303:case 36311:case 36292:return hx}}var cu=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=Wy(n.type)}},hu=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=ux(n.type)}},uu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let c=s[r];c.setValue(t,n[c.id],i)}}},ou=/(\w+)(\])?(\[|\.)?/g;function Ad(e,t){e.seq.push(t),e.map[t.id]=t}function fx(e,t,n){let i=e.name,s=i.length;for(ou.lastIndex=0;;){let r=ou.exec(i),a=ou.lastIndex,c=r[1],h=r[2]==="]",u=r[3];if(h&&(c=c|0),u===void 0||u==="["&&a+2===s){Ad(n,u===void 0?new cu(c,e,t):new hu(c,e,t));break}else{let p=n.map[c];p===void 0&&(p=new uu(c),Ad(n,p)),n=p}}}var Dr=class{constructor(t,n){this.seq=[],this.map={};let i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let c=t.getActiveUniform(n,a),h=t.getUniformLocation(n,c.name);fx(c,h,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,n,i,s){let r=this.map[n];r!==void 0&&r.setValue(t,i,s)}setOptional(t,n,i){let s=n[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,n,i,s){for(let r=0,a=n.length;r!==a;++r){let c=n[r],h=i[c.id];h.needsUpdate!==!1&&c.setValue(t,h.value,s)}}static seqWithValue(t,n){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in n&&i.push(a)}return i}};function Ed(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var dx=37297,px=0;function mx(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let a=s;a<r;a++){let c=a+1;i.push(`${c===t?">":" "} ${c}: ${n[a]}`)}return i.join(`
`)}var Pd=new Pe;function gx(e){Be._getMatrix(Pd,Be.workingColorSpace,e);let t=`mat3( ${Pd.elements.map(n=>n.toFixed(4))} )`;switch(Be.getTransfer(e)){case oo:return[t,"LinearTransferOETF"];case Ye:return[t,"sRGBTransferOETF"];default:return Se("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Cd(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let c=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+mx(e.getShaderSource(t),c)}else return r}function _x(e,t){let n=gx(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var yx={[Nh]:"Linear",[Fh]:"Reinhard",[Oh]:"Cineon",[Bh]:"ACESFilmic",[kh]:"AgX",[Fo]:"Neutral",[Uh]:"Custom"};function xx(e,t){let n=yx[t];return n===void 0?(Se("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var cc=new W;function vx(){Be.getLuminanceCoefficients(cc);let e=cc.x.toFixed(4),t=cc.y.toFixed(4),n=cc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Mx(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qo).join(`
`)}function Sx(e){let t=[];for(let n in e){let i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function bx(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),a=r.name,c=1;r.type===e.FLOAT_MAT2&&(c=2),r.type===e.FLOAT_MAT3&&(c=3),r.type===e.FLOAT_MAT4&&(c=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:c}}return n}function qo(e){return e!==""}function Id(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Rd(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Tx=/^[ \t]*#include +<([\w\d./]+)>/gm;function fu(e){return e.replace(Tx,wx)}function wx(e,t){let n=Le[t];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return fu(n)}var Ax=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ld(e){return e.replace(Ax,Ex)}function Ex(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Dd(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Px={[Rs]:"SHADOWMAP_TYPE_PCF",[Ir]:"SHADOWMAP_TYPE_VSM"};function Cx(e){return Px[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ix={[us]:"ENVMAP_MODE_REFRACTION"};function Rx(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":Ix[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Lx={[Sl]:"ENVMAP_BLENDING_MULTIPLY",[Wf]:"ENVMAP_BLENDING_MIX",[Yf]:"ENVMAP_BLENDING_ADD"};function Dx(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":Lx[e.combine]||"ENVMAP_BLENDING_NONE"}function Nx(e,t,n,i){let s=e.getContext(),r=n.defines,a=n.vertexShader,c=n.fragmentShader,h=Cx(n),u=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=Rx(n),p=Dx(n),m=Mx(n),_=Sx(r),y=s.createProgram(),b,x,S=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(b=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_].filter(qo).join(`
`),b.length>0&&(b+=`
`),x=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_].filter(qo).join(`
`),x.length>0&&(x+=`
`)):(b=[Dd(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+d:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+h:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qo).join(`
`),x=[Dd(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.envMap?"#define "+d:"",n.envMap?"#define "+p:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+h:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Si?"#define TONE_MAPPING":"",n.toneMapping!==Si?Le.tonemapping_pars_fragment:"",n.toneMapping!==Si?xx("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Le.colorspace_pars_fragment,_x("linearToOutputTexel",n.outputColorSpace),vx(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(qo).join(`
`)),a=fu(a),a=Id(a,n),a=Rd(a,n),c=fu(c),c=Id(c,n),c=Rd(c,n),a=Ld(a),c=Ld(c),n.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,b=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,x=["#define varying in",n.glslVersion===Kh?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Kh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let T=S+b+a,E=S+x+c,I=Ed(s,s.VERTEX_SHADER,T),D=Ed(s,s.FRAGMENT_SHADER,E);s.attachShader(y,I),s.attachShader(y,D),n.index0AttributeName!==void 0?s.bindAttribLocation(y,0,n.index0AttributeName):n.hasPositionAttribute===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function P(F){if(e.debug.checkShaderErrors){let U=s.getProgramInfoLog(y)||"",Y=s.getShaderInfoLog(I)||"",z=s.getShaderInfoLog(D)||"",q=U.trim(),Z=Y.trim(),Q=z.trim(),$=!0,ht=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if($=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(s,y,I,D);else{let it=Cd(s,I,"vertex"),ot=Cd(s,D,"fragment");xe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+q+`
`+it+`
`+ot)}else q!==""?Se("WebGLProgram: Program Info Log:",q):(Z===""||Q==="")&&(ht=!1);ht&&(F.diagnostics={runnable:$,programLog:q,vertexShader:{log:Z,prefix:b},fragmentShader:{log:Q,prefix:x}})}s.deleteShader(I),s.deleteShader(D),M=new Dr(s,y),w=bx(s,y)}let M;this.getUniforms=function(){return M===void 0&&P(this),M};let w;this.getAttributes=function(){return w===void 0&&P(this),w};let B=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=s.getProgramParameter(y,dx)),B},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=px++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=I,this.fragmentShader=D,this}var Fx=0,du=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,n,i){let s=this._getShaderCacheForMaterial(t);return s.has(n)===!1&&(s.add(n),n.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let n=this.materialCache.get(t);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let n=this.materialCache,i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){let n=this.shaderCache,i=n.get(t);return i===void 0&&(i=new pu(t),n.set(t,i)),i}},pu=class{constructor(t){this.id=Fx++,this.code=t,this.usedTimes=0}};function Ox(e){return e===fs||e===Vo||e===Ho}function Bx(e,t,n,i,s,r){let a=new xr,c=new du,h=new Set,u=[],d=new Map,p=i.logarithmicDepthBuffer,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return h.add(M),M===0?"uv":`uv${M}`}function y(M,w,B,F,U,Y){let z=F.fog,q=U.geometry,Z=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?F.environment:null,Q=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,$=t.get(M.envMap||Z,Q),ht=m[M.type],it=i.precision;M.precision!==null&&(it=i.getMaxPrecision(M.precision),it!==M.precision&&Se("WebGLProgram.getParameters:",M.precision,"not supported, using",it,"instead."));let ot=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,vt=ot!==void 0?ot.length:0,Ct=0;q.morphAttributes.position!==void 0&&(Ct=1),q.morphAttributes.normal!==void 0&&(Ct=2),q.morphAttributes.color!==void 0&&(Ct=3);let nt,J,yt,Et;if(ht){let k=wi[ht];nt=k.vertexShader,J=k.fragmentShader}else{nt=M.vertexShader,J=M.fragmentShader;let k=c.getVertexShaderStage(M),st=c.getFragmentShaderStage(M);c.update(M,k,st),yt=k.id,Et=st.id}let Xt=e.getRenderTarget(),At=e.state.buffers.depth.getReversed(),zt=U.isInstancedMesh===!0,ne=U.isBatchedMesh===!0,Ut=!!M.map,Zt=!!M.matcap,Jt=!!$,ut=Jt&&$.isPMREMTexture===!0,lt=!!M.aoMap,gt=!!M.lightMap,Wt=!!M.bumpMap&&M.wireframe===!1,Tt=!!M.normalMap,se=!!M.displacementMap,qt=!!M.emissiveMap,me=!!M.metalnessMap,ge=!!M.roughnessMap,be=M.anisotropy>0,O=M.clearcoat>0,Mt=M.diffuseRoughness>0,X=M.dispersion>0,j=M.retroreflectivity>0,et=M.iridescence>0,kt=M.sheen>0,St=M.transmission>0,Gt=be&&!!M.anisotropyMap,R=O&&!!M.clearcoatMap,C=O&&!!M.clearcoatNormalMap,tt=O&&!!M.clearcoatRoughnessMap,xt=Mt&&!!M.diffuseRoughnessMap,ft=et&&!!M.iridescenceMap,Bt=et&&!!M.iridescenceThicknessMap,Nt=kt&&!!M.sheenColorMap,mt=kt&&!!M.sheenRoughnessMap,dt=!!M.specularMap,Vt=!!M.specularColorMap,ie=!!M.specularIntensityMap,V=St&&!!M.transmissionMap,_t=St&&!!M.thicknessMap,Lt=!!M.gradientMap,Yt=!!M.alphaMap,$t=M.alphaTest>0,Kt=!!M.alphaHash,pe=!!M.extensions,Ft=Si;M.toneMapped&&(Xt===null||Xt.isXRRenderTarget===!0)&&(Ft=e.toneMapping);let Ee=ut?$.isCompressedCubeTexture?$.image[0].mipmaps:$.mipmaps:null,oe={shaderID:ht,shaderType:M.type,shaderName:M.name,vertexShader:nt,fragmentShader:J,defines:M.defines,customVertexShaderID:yt,customFragmentShaderID:Et,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:it,batching:ne,batchingColor:ne&&U._colorsTexture!==null,instancing:zt,instancingColor:zt&&U.instanceColor!==null,instancingMorph:zt&&U.morphTexture!==null,outputColorSpace:Xt===null?e.outputColorSpace:Xt.isXRRenderTarget===!0?Xt.texture.colorSpace:Be.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:Ut,matcap:Zt,envMap:Jt,envMapMode:Jt&&$.mapping,envMapPMREM:ut,envMapMaxLod:ut?Ee.length-1:null,envMapSize:ut?Ee[0].width:null,aoMap:lt,lightMap:gt,bumpMap:Wt,normalMap:Tt,displacementMap:se,emissiveMap:qt,normalMapObjectSpace:Tt&&M.normalMapType===Jf,normalMapTangentSpace:Tt&&M.normalMapType===Xo,packedNormalMap:Tt&&M.normalMapType===Xo&&Ox(M.normalMap.format),metalnessMap:me,roughnessMap:ge,anisotropy:be,anisotropyMap:Gt,clearcoat:O,clearcoatMap:R,clearcoatNormalMap:C,clearcoatRoughnessMap:tt,diffuseRoughness:Mt,diffuseRoughnessMap:xt,dispersion:X,retroreflection:j,iridescence:et,iridescenceMap:ft,iridescenceThicknessMap:Bt,sheen:kt,sheenColorMap:Nt,sheenRoughnessMap:mt,specularMap:dt,specularColorMap:Vt,specularIntensityMap:ie,transmission:St,transmissionMap:V,thicknessMap:_t,gradientMap:Lt,opaque:M.transparent===!1&&M.blending===Rr&&M.alphaToCoverage===!1,alphaMap:Yt,alphaTest:$t,alphaHash:Kt,combine:M.combine,mapUv:Ut&&_(M.map.channel),aoMapUv:lt&&_(M.aoMap.channel),lightMapUv:gt&&_(M.lightMap.channel),bumpMapUv:Wt&&_(M.bumpMap.channel),normalMapUv:Tt&&_(M.normalMap.channel),displacementMapUv:se&&_(M.displacementMap.channel),emissiveMapUv:qt&&_(M.emissiveMap.channel),metalnessMapUv:me&&_(M.metalnessMap.channel),roughnessMapUv:ge&&_(M.roughnessMap.channel),anisotropyMapUv:Gt&&_(M.anisotropyMap.channel),clearcoatMapUv:R&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:C&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:tt&&_(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:xt&&_(M.diffuseRoughnessMap.channel),iridescenceMapUv:ft&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:Bt&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:Nt&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:mt&&_(M.sheenRoughnessMap.channel),specularMapUv:dt&&_(M.specularMap.channel),specularColorMapUv:Vt&&_(M.specularColorMap.channel),specularIntensityMapUv:ie&&_(M.specularIntensityMap.channel),transmissionMapUv:V&&_(M.transmissionMap.channel),thicknessMapUv:_t&&_(M.thicknessMap.channel),alphaMapUv:Yt&&_(M.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Tt||be),vertexNormals:!!q.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!q.attributes.uv&&(Ut||Yt),fog:!!z,useFog:M.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||q.attributes.normal===void 0&&Tt===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:At,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:q.attributes.position!==void 0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:Ct,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:Y.filter(k=>k.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:e.shadowMap.enabled&&B.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ft,decodeVideoTexture:Ut&&M.map.isVideoTexture===!0&&Be.getTransfer(M.map.colorSpace)===Ye,decodeVideoTextureEmissive:qt&&M.emissiveMap.isVideoTexture===!0&&Be.getTransfer(M.emissiveMap.colorSpace)===Ye,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===vn,flipSided:M.side===xn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:pe&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(pe&&M.extensions.multiDraw===!0||ne)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return oe.vertexUv1s=h.has(1),oe.vertexUv2s=h.has(2),oe.vertexUv3s=h.has(3),h.clear(),oe}function b(M){let w=[];if(M.shaderID?w.push(M.shaderID):(w.push(M.customVertexShaderID),w.push(M.customFragmentShaderID)),M.defines!==void 0)for(let B in M.defines)w.push(B),w.push(M.defines[B]);return M.isRawShaderMaterial===!1&&(x(w,M),S(w,M)),w.push(M.customProgramCacheKey),w.join()}function x(M,w){M.push(w.precision),M.push(w.outputColorSpace),M.push(w.envMapMode),M.push(w.envMapPMREM),M.push(w.envMapMaxLod),M.push(w.envMapSize),M.push(w.mapUv),M.push(w.alphaMapUv),M.push(w.lightMapUv),M.push(w.aoMapUv),M.push(w.bumpMapUv),M.push(w.normalMapUv),M.push(w.displacementMapUv),M.push(w.emissiveMapUv),M.push(w.metalnessMapUv),M.push(w.roughnessMapUv),M.push(w.anisotropyMapUv),M.push(w.clearcoatMapUv),M.push(w.clearcoatNormalMapUv),M.push(w.clearcoatRoughnessMapUv),M.push(w.diffuseRoughnessMapUv),M.push(w.iridescenceMapUv),M.push(w.iridescenceThicknessMapUv),M.push(w.sheenColorMapUv),M.push(w.sheenRoughnessMapUv),M.push(w.specularMapUv),M.push(w.specularColorMapUv),M.push(w.specularIntensityMapUv),M.push(w.transmissionMapUv),M.push(w.thicknessMapUv),M.push(w.combine),M.push(w.fogExp2),M.push(w.sizeAttenuation),M.push(w.morphTargetsCount),M.push(w.numSunLights),M.push(w.numDirLights),M.push(w.numPointLights),M.push(w.numSpotLights),M.push(w.numSpotLightMaps),M.push(w.numHemiLights),M.push(w.numRectAreaLights),M.push(w.numSunLightShadows),M.push(w.numDirLightShadows),M.push(w.numPointLightShadows),M.push(w.numSpotLightShadows),M.push(w.numSpotLightShadowsWithMaps),M.push(w.numLightProbeGrids),M.push(w.shadowMapType),M.push(w.toneMapping),M.push(w.numClippingPlanes),M.push(w.numClipIntersection),M.push(w.depthPacking)}function S(M,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),M.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),M.push(a.mask)}function T(M){let w=m[M.type],B;if(w){let F=wi[w];B=pd.clone(F.uniforms)}else B=M.uniforms;return B}function E(M,w){let B=d.get(w);return B!==void 0?++B.usedTimes:(B=new Nx(e,w,M,s),u.push(B),d.set(w,B)),B}function I(M){if(--M.usedTimes===0){let w=u.indexOf(M);u[w]=u[u.length-1],u.pop(),d.delete(M.cacheKey),M.destroy()}}function D(M){c.remove(M)}function P(){c.dispose()}return{getParameters:y,getProgramCacheKey:b,getUniforms:T,acquireProgram:E,releaseProgram:I,releaseShaderCache:D,programs:u,dispose:P}}function Ux(){let e=new WeakMap;function t(a){return e.has(a)}function n(a){let c=e.get(a);return c===void 0&&(c={},e.set(a,c)),c}function i(a){e.delete(a)}function s(a,c,h){e.get(a)[c]=h}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function kx(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.materialVariant!==t.materialVariant?e.materialVariant-t.materialVariant:e.z!==t.z?e.z-t.z:e.id-t.id}function Nd(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function Fd(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function a(m){let _=0;return m.isInstancedMesh&&(_+=2),m.isSkinnedMesh&&(_+=1),_}function c(m,_,y,b,x,S){let T=e[t];return T===void 0?(T={id:m.id,object:m,geometry:_,material:y,materialVariant:a(m),groupOrder:b,renderOrder:m.renderOrder,z:x,group:S},e[t]=T):(T.id=m.id,T.object=m,T.geometry=_,T.material=y,T.materialVariant=a(m),T.groupOrder=b,T.renderOrder=m.renderOrder,T.z=x,T.group=S),t++,T}function h(m,_,y,b,x,S,T){T.reversedDepth===!0&&(x=-x);let E=c(m,_,y,b,x,S);y.transmission>0?i.push(E):y.transparent===!0?s.push(E):n.push(E)}function u(m,_,y,b,x,S){let T=c(m,_,y,b,x,S);y.transmission>0?i.unshift(T):y.transparent===!0?s.unshift(T):n.unshift(T)}function d(m,_){n.length>1&&n.sort(m||kx),i.length>1&&i.sort(_||Nd),s.length>1&&s.sort(_||Nd)}function p(){for(let m=t,_=e.length;m<_;m++){let y=e[m];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:h,unshift:u,finish:p,sort:d}}function zx(){let e=new WeakMap;function t(i,s){let r=e.get(i),a;return r===void 0?(a=new Fd,e.set(i,[a])):s>=r.length?(a=new Fd,r.push(a)):a=r[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}function Gx(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new W,color:new Te};break;case"SpotLight":n={position:new W,direction:new W,color:new Te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new W,color:new Te,distance:0,decay:0};break;case"HemisphereLight":n={direction:new W,skyColor:new Te,groundColor:new Te};break;case"RectAreaLight":n={color:new Te,position:new W,halfWidth:new W,halfHeight:new W};break}return e[t.id]=n,n}}}function Vx(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}var Hx=0;function Xx(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function Wx(e){let t=new Gx,n=Vx(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new W,r=new He,a=new He;function c(u){let d=0,p=0,m=0,_=0,y=0,b=0,x=0,S=0,T=0,E=0,I=0,D=0,P=0,M=0,w=0,B=0;u.sort(Xx);for(let U=0,Y=u.length;U<Y;U++){let z=u[U],q=z.color,Z=z.intensity,Q=z.distance,$=null;if(z.shadow&&z.shadow.map&&(z.shadow.map.texture.format===fs?$=z.shadow.map.texture:$=z.shadow.map.depthTexture||z.shadow.map.texture),z.isAmbientLight)d+=q.r*Z,p+=q.g*Z,m+=q.b*Z;else if(z.isSunLight){let ht=t.get(z);if(ht.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let it=z.shadow,ot=n.get(z);ot.shadowIntensity=it.intensity,ot.shadowBias=it.bias,ot.shadowNormalBias=it.normalBias,ot.shadowRadius=it.radius,ot.shadowMapSize.copy(it.mapSize).multiply(it.getFrameExtents()),i.sunShadow[y]=ot,i.sunShadowMap[y]=$;let vt=it.getViewportCount();for(let Ct=0;Ct<vt;Ct++)i.sunShadowMatrix[b+Ct]=it.getMatrix(Ct),i.sunShadowCascade[b+Ct]=it._cascadeData[Ct];b+=vt,y++}i.sun[_]=ht,_++}else if(z.isDirectionalLight){let ht=t.get(z);if(ht.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let it=z.shadow,ot=n.get(z);ot.shadowIntensity=it.intensity,ot.shadowBias=it.bias,ot.shadowNormalBias=it.normalBias,ot.shadowRadius=it.radius,ot.shadowMapSize=it.mapSize,i.directionalShadow[x]=ot,i.directionalShadowMap[x]=$,i.directionalShadowMatrix[x]=z.shadow.matrix,D++}i.directional[x]=ht,x++}else if(z.isSpotLight){let ht=t.get(z);ht.position.setFromMatrixPosition(z.matrixWorld),ht.color.copy(q).multiplyScalar(Z),ht.distance=Q,ht.coneCos=Math.cos(z.angle),ht.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),ht.decay=z.decay,i.spot[T]=ht;let it=z.shadow;if(z.map&&(i.spotLightMap[w]=z.map,w++,it.updateMatrices(z),z.castShadow&&B++),i.spotLightMatrix[T]=it.matrix,z.castShadow){let ot=n.get(z);ot.shadowIntensity=it.intensity,ot.shadowBias=it.bias,ot.shadowNormalBias=it.normalBias,ot.shadowRadius=it.radius,ot.shadowMapSize=it.mapSize,i.spotShadow[T]=ot,i.spotShadowMap[T]=$,M++}T++}else if(z.isRectAreaLight){let ht=t.get(z);ht.color.copy(q).multiplyScalar(Z),ht.halfWidth.set(z.width*.5,0,0),ht.halfHeight.set(0,z.height*.5,0),i.rectArea[E]=ht,E++}else if(z.isPointLight){let ht=t.get(z);if(ht.color.copy(z.color).multiplyScalar(z.intensity),ht.distance=z.distance,ht.decay=z.decay,z.castShadow){let it=z.shadow,ot=n.get(z);ot.shadowIntensity=it.intensity,ot.shadowBias=it.bias,ot.shadowNormalBias=it.normalBias,ot.shadowRadius=it.radius,ot.shadowMapSize=it.mapSize,ot.shadowCameraNear=it.camera.near,ot.shadowCameraFar=it.camera.far,i.pointShadow[S]=ot,i.pointShadowMap[S]=$,i.pointShadowMatrix[S]=z.shadow.matrix,P++}i.point[S]=ht,S++}else if(z.isHemisphereLight){let ht=t.get(z);ht.skyColor.copy(z.color).multiplyScalar(Z),ht.groundColor.copy(z.groundColor).multiplyScalar(Z),i.hemi[I]=ht,I++}}E>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ee.LTC_FLOAT_1,i.rectAreaLTC2=ee.LTC_FLOAT_2):(i.rectAreaLTC1=ee.LTC_HALF_1,i.rectAreaLTC2=ee.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=p,i.ambient[2]=m;let F=i.hash;(F.sunLength!==_||F.directionalLength!==x||F.pointLength!==S||F.spotLength!==T||F.rectAreaLength!==E||F.hemiLength!==I||F.numSunShadows!==y||F.numDirectionalShadows!==D||F.numPointShadows!==P||F.numSpotShadows!==M||F.numSpotMaps!==w)&&(i.sun.length=_,i.directional.length=x,i.spot.length=T,i.rectArea.length=E,i.point.length=S,i.hemi.length=I,i.sunShadow.length=y,i.sunShadowMap.length=y,i.sunShadowMatrix.length=b,i.sunShadowCascade.length=b,i.directionalShadow.length=D,i.directionalShadowMap.length=D,i.directionalShadowMatrix.length=D,i.pointShadow.length=P,i.pointShadowMap.length=P,i.pointShadowMatrix.length=P,i.spotShadow.length=M,i.spotShadowMap.length=M,i.spotLightMatrix.length=M+w-B,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=B,F.sunLength=_,F.directionalLength=x,F.pointLength=S,F.spotLength=T,F.rectAreaLength=E,F.hemiLength=I,F.numSunShadows=y,F.numDirectionalShadows=D,F.numPointShadows=P,F.numSpotShadows=M,F.numSpotMaps=w,i.version=Hx++)}function h(u,d){let p=0,m=0,_=0,y=0,b=0,x=0,S=d.matrixWorldInverse;for(let T=0,E=u.length;T<E;T++){let I=u[T];if(I.isSunLight){let D=i.sun[p];D.direction.setFromMatrixPosition(I.matrixWorld),D.direction.transformDirection(S),p++}else if(I.isDirectionalLight){let D=i.directional[m];D.direction.setFromMatrixPosition(I.matrixWorld),s.setFromMatrixPosition(I.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(S),m++}else if(I.isSpotLight){let D=i.spot[y];D.position.setFromMatrixPosition(I.matrixWorld),D.position.applyMatrix4(S),D.direction.setFromMatrixPosition(I.matrixWorld),s.setFromMatrixPosition(I.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(S),y++}else if(I.isRectAreaLight){let D=i.rectArea[b];D.position.setFromMatrixPosition(I.matrixWorld),D.position.applyMatrix4(S),a.identity(),r.copy(I.matrixWorld),r.premultiply(S),a.extractRotation(r),D.halfWidth.set(I.width*.5,0,0),D.halfHeight.set(0,I.height*.5,0),D.halfWidth.applyMatrix4(a),D.halfHeight.applyMatrix4(a),b++}else if(I.isPointLight){let D=i.point[_];D.position.setFromMatrixPosition(I.matrixWorld),D.position.applyMatrix4(S),_++}else if(I.isHemisphereLight){let D=i.hemi[x];D.direction.setFromMatrixPosition(I.matrixWorld),D.direction.transformDirection(S),x++}}}return{setup:c,setupView:h,state:i}}function Od(e){let t=new Wx(e),n=[],i=[],s=[];function r(p){d.camera=p,n.length=0,i.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):n.push(p)}function c(p){i.push(p)}function h(){t.setup(n),s.sort((p,m)=>p.priority-m.priority||p.id-m.id)}function u(p){t.setupView(n,p)}let d={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:h,setupLightsView:u,pushLight:a,pushShadow:c}}function Yx(e){let t=new WeakMap;function n(s,r=0){let a=t.get(s),c;return a===void 0?(c=new Od(e),t.set(s,[c])):r>=a.length?(c=new Od(e),a.push(c)):c=a[r],c}function i(){t=new WeakMap}return{get:n,dispose:i}}var qx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Zx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Jx=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],$x=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],Bd=new He,Yo=new W,au=new W;function Kx(e,t,n){let i=new rs,s=new Pt,r=new Pt,a=new Je,c=new ll,h=new cl,u={},d=n.maxTextureSize,p={[Mi]:xn,[xn]:Mi,[vn]:vn},m=new Yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pt},radius:{value:4}},vertexShader:qx,fragmentShader:Zx}),_=m.clone();_.defines.HORIZONTAL_PASS=1;let y=new on;y.setAttribute("position",new Pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Ge(y,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rs;let S=this.type;this.render=function(P,M,w){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||P.length===0)return;this.type===Pf&&(Se("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Rs);let B=e.getRenderTarget(),F=e.getActiveCubeFace(),U=e.getActiveMipmapLevel(),Y=e.state;Y.setBlending(Vi),Y.buffers.depth.getReversed()===!0?Y.buffers.color.setClear(0,0,0,0):Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let z=S!==this.type;z&&M.traverse(function(q){q.material&&(Array.isArray(q.material)?q.material.forEach(Z=>Z.needsUpdate=!0):q.material.needsUpdate=!0)});for(let q=0,Z=P.length;q<Z;q++){let Q=P[q],$=Q.shadow;if($===void 0){Se("WebGLShadowMap:",Q,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);let ht=$.getFrameExtents();s.multiply(ht),r.copy($.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/ht.x),s.x=r.x*ht.x,$.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/ht.y),s.y=r.y*ht.y,$.mapSize.y=r.y));let it=e.state.buffers.depth.getReversed();if($.camera._reversedDepth=it,$.map===null||z===!0){if($.map!==null&&($.map.depthTexture!==null&&($.map.depthTexture.dispose(),$.map.depthTexture=null),$.map.dispose()),this.type===Ir){if(Q.isPointLight){Se("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}$.map=new yn(s.x,s.y,{format:fs,type:Zn,minFilter:Cn,magFilter:Cn,generateMipmaps:!1}),$.map.texture.name=Q.name+".shadowMap",$.map.depthTexture=new zi(s.x,s.y,On),$.map.depthTexture.name=Q.name+".shadowMapDepth",$.map.depthTexture.format=gi,$.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=rn,$.map.depthTexture.magFilter=rn}else Q.isPointLight?($.map=new Zo(s.x),$.map.depthTexture=new fo(s.x,hi)):($.map=new yn(s.x,s.y),$.map.depthTexture=new zi(s.x,s.y,hi)),$.map.depthTexture.name=Q.name+".shadowMap",$.map.depthTexture.format=gi,this.type===Rs?($.map.depthTexture.compareFunction=it?Jh:Zh,$.map.depthTexture.minFilter=Cn,$.map.depthTexture.magFilter=Cn):($.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=rn,$.map.depthTexture.magFilter=rn);$.camera.updateProjectionMatrix()}$.map.isWebGLCubeRenderTarget!==!0&&($.map.width!==s.x||$.map.height!==s.y)&&$.map.setSize(s.x,s.y);let ot=$.map.isWebGLCubeRenderTarget?6:$.getViewportCount();Q.isPointLight!==!0&&$.updateMatrices(Q,w);let vt=($.camera.layers.mask&4294967294)!==0?$.camera.layers:w.layers;for(let Ct=0;Ct<ot;Ct++){let nt=$.getCamera(Ct);if(Q.isPointLight){let J=$.camera,yt=$.matrix,Et=Q.distance||J.far;Et!==J.far&&(J.far=Et,J.updateProjectionMatrix()),Yo.setFromMatrixPosition(Q.matrixWorld),J.position.copy(Yo),au.copy(J.position),au.add(Jx[Ct]),J.up.copy($x[Ct]),J.lookAt(au),J.updateMatrixWorld(),yt.makeTranslation(-Yo.x,-Yo.y,-Yo.z),Bd.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),$._frustum.setFromProjectionMatrix(Bd,J.coordinateSystem,J.reversedDepth)}if($.map.isWebGLCubeRenderTarget)e.setRenderTarget($.map,Ct),e.clear();else{Ct===0&&(e.setRenderTarget($.map),e.clear());let J=$.getViewport(Ct);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),Y.viewport(a)}i=$.getFrustum(Ct),I(M,w,nt,Q,vt,this.type)}$.isPointLightShadow!==!0&&this.type===Ir&&T($,w),$.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(B,F,U)};function T(P,M){let w=t.update(b);m.defines.VSM_SAMPLES!==P.blurSamples&&(m.defines.VSM_SAMPLES=P.blurSamples,_.defines.VSM_SAMPLES=P.blurSamples,m.needsUpdate=!0,_.needsUpdate=!0),P.mapPass===null?P.mapPass=new yn(s.x,s.y,{format:fs,type:Zn}):(P.mapPass.width!==P.map.width||P.mapPass.height!==P.map.height)&&P.mapPass.setSize(P.map.width,P.map.height),m.uniforms.shadow_pass.value=P.map.depthTexture,m.uniforms.resolution.value.set(P.map.width,P.map.height),m.uniforms.radius.value=P.radius,e.setRenderTarget(P.mapPass),e.clear(),e.renderBufferDirect(M,null,w,m,b,null),_.uniforms.shadow_pass.value=P.mapPass.texture,_.uniforms.resolution.value.set(P.map.width,P.map.height),_.uniforms.radius.value=P.radius,e.setRenderTarget(P.map),e.clear(),e.renderBufferDirect(M,null,w,_,b,null)}function E(P,M,w,B){let F=null,U=w.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(U!==void 0)F=U;else if(F=w.isPointLight===!0?h:c,e.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){let Y=F.uuid,z=M.uuid,q=u[Y];q===void 0&&(q={},u[Y]=q);let Z=q[z];Z===void 0&&(Z=F.clone(),q[z]=Z,M.addEventListener("dispose",D)),F=Z}if(F.visible=M.visible,F.wireframe=M.wireframe,B===Ir?F.side=M.shadowSide!==null?M.shadowSide:M.side:F.side=M.shadowSide!==null?M.shadowSide:p[M.side],F.alphaMap=M.alphaMap,F.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,F.map=M.map,F.clipShadows=M.clipShadows,F.clippingPlanes=M.clippingPlanes,F.clipIntersection=M.clipIntersection,F.displacementMap=M.displacementMap,F.displacementScale=M.displacementScale,F.displacementBias=M.displacementBias,F.wireframeLinewidth=M.wireframeLinewidth,F.linewidth=M.linewidth,w.isPointLight===!0&&F.isMeshDistanceMaterial===!0){let Y=e.properties.get(F);Y.light=w}return F}function I(P,M,w,B,F,U){if(P.visible===!1)return;if(P.layers.test(F)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&U===Ir)&&(!P.frustumCulled||P.intersectsFrustum(i))){P.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,P.matrixWorld);let q=t.update(P),Z=P.material;if(Array.isArray(Z)){let Q=q.groups;for(let $=0,ht=Q.length;$<ht;$++){let it=Q[$],ot=Z[it.materialIndex];if(ot&&ot.visible){let vt=E(P,ot,B,U);P.onBeforeShadow(e,P,M,w,q,vt,it),e.renderBufferDirect(w,null,q,vt,P,it),P.onAfterShadow(e,P,M,w,q,vt,it)}}}else if(Z.visible){let Q=E(P,Z,B,U);P.onBeforeShadow(e,P,M,w,q,Q,null),e.renderBufferDirect(w,null,q,Q,P,null),P.onAfterShadow(e,P,M,w,q,Q,null)}}let z=P.children;for(let q=0,Z=z.length;q<Z;q++)I(z[q],M,w,B,F,U)}function D(P){P.target.removeEventListener("dispose",D);for(let w in u){let B=u[w],F=P.target.uuid;F in B&&(B[F].dispose(),delete B[F])}}}function jx(e,t){function n(){let V=!1,_t=new Je,Lt=null,Yt=new Je(0,0,0,0);return{setMask:function($t){Lt!==$t&&!V&&(e.colorMask($t,$t,$t,$t),Lt=$t)},setLocked:function($t){V=$t},setClear:function($t,Kt,pe,Ft,Ee){Ee===!0&&($t*=Ft,Kt*=Ft,pe*=Ft),_t.set($t,Kt,pe,Ft),Yt.equals(_t)===!1&&(e.clearColor($t,Kt,pe,Ft),Yt.copy(_t))},reset:function(){V=!1,Lt=null,Yt.set(-1,0,0,0)}}}function i(){let V=!1,_t=!1,Lt=null,Yt=null,$t=null;return{setReversed:function(Kt){if(_t!==Kt){let pe=t.get("EXT_clip_control");Kt?pe.clipControlEXT(pe.LOWER_LEFT_EXT,pe.ZERO_TO_ONE_EXT):pe.clipControlEXT(pe.LOWER_LEFT_EXT,pe.NEGATIVE_ONE_TO_ONE_EXT),_t=Kt;let Ft=$t;$t=null,this.setClear(Ft)}},getReversed:function(){return _t},setTest:function(Kt){Kt?At(e.DEPTH_TEST):zt(e.DEPTH_TEST)},setMask:function(Kt){Lt!==Kt&&!V&&(e.depthMask(Kt),Lt=Kt)},setFunc:function(Kt){if(_t&&(Kt=od[Kt]),Yt!==Kt){switch(Kt){case Va:e.depthFunc(e.NEVER);break;case Ha:e.depthFunc(e.ALWAYS);break;case Xa:e.depthFunc(e.LESS);break;case pr:e.depthFunc(e.LEQUAL);break;case Wa:e.depthFunc(e.EQUAL);break;case Ya:e.depthFunc(e.GEQUAL);break;case qa:e.depthFunc(e.GREATER);break;case Za:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}Yt=Kt}},setLocked:function(Kt){V=Kt},setClear:function(Kt){$t!==Kt&&($t=Kt,_t&&(Kt=1-Kt),e.clearDepth(Kt))},reset:function(){V=!1,Lt=null,Yt=null,$t=null,_t=!1}}}function s(){let V=!1,_t=null,Lt=null,Yt=null,$t=null,Kt=null,pe=null,Ft=null,Ee=null;return{setTest:function(oe){V||(oe?At(e.STENCIL_TEST):zt(e.STENCIL_TEST))},setMask:function(oe){_t!==oe&&!V&&(e.stencilMask(oe),_t=oe)},setFunc:function(oe,k,st){(Lt!==oe||Yt!==k||$t!==st)&&(e.stencilFunc(oe,k,st),Lt=oe,Yt=k,$t=st)},setOp:function(oe,k,st){(Kt!==oe||pe!==k||Ft!==st)&&(e.stencilOp(oe,k,st),Kt=oe,pe=k,Ft=st)},setLocked:function(oe){V=oe},setClear:function(oe){Ee!==oe&&(e.clearStencil(oe),Ee=oe)},reset:function(){V=!1,_t=null,Lt=null,Yt=null,$t=null,Kt=null,pe=null,Ft=null,Ee=null}}}let r=new n,a=new i,c=new s,h={},u=new WeakMap,d={},p={},m={},_=new WeakMap,y=[],b=null,x=!1,S=null,T=null,E=null,I=null,D=null,P=null,M=null,w=new Te(0,0,0),B=0,F=!1,U=null,Y=null,z=null,q=null,Z=null,Q=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,ht=0,it=e.getParameter(e.VERSION);it.indexOf("WebGL")!==-1?(ht=parseFloat(/^WebGL (\d)/.exec(it)[1]),$=ht>=1):it.indexOf("OpenGL ES")!==-1&&(ht=parseFloat(/^OpenGL ES (\d)/.exec(it)[1]),$=ht>=2);let ot=null,vt={},Ct=e.getParameter(e.SCISSOR_BOX),nt=e.getParameter(e.VIEWPORT),J=new Je().fromArray(Ct),yt=new Je().fromArray(nt);function Et(V,_t,Lt,Yt){let $t=new Uint8Array(4),Kt=e.createTexture();e.bindTexture(V,Kt),e.texParameteri(V,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(V,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let pe=0;pe<Lt;pe++)V===e.TEXTURE_3D||V===e.TEXTURE_2D_ARRAY?e.texImage3D(_t,0,e.RGBA,1,1,Yt,0,e.RGBA,e.UNSIGNED_BYTE,$t):e.texImage2D(_t+pe,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,$t);return Kt}let Xt={};Xt[e.TEXTURE_2D]=Et(e.TEXTURE_2D,e.TEXTURE_2D,1),Xt[e.TEXTURE_CUBE_MAP]=Et(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Xt[e.TEXTURE_2D_ARRAY]=Et(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Xt[e.TEXTURE_3D]=Et(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),c.setClear(0),At(e.DEPTH_TEST),a.setFunc(pr),Tt(!1),se(Ph),At(e.CULL_FACE),gt(Vi);function At(V){d[V]!==!0&&(e.enable(V),d[V]=!0)}function zt(V){d[V]!==!1&&(e.disable(V),d[V]=!1)}function ne(V,_t){return V===e.FRAMEBUFFER?m[e.DRAW_FRAMEBUFFER]===_t&&m[e.READ_FRAMEBUFFER]===_t?!1:(e.bindFramebuffer(e.FRAMEBUFFER,_t),m[e.DRAW_FRAMEBUFFER]=_t,m[e.READ_FRAMEBUFFER]=_t,!0):m[V]===_t?!1:(e.bindFramebuffer(V,_t),m[V]=_t,!0)}function Ut(V){return V===e.FRAMEBUFFER&&(V=e.DRAW_FRAMEBUFFER),m[V]||null}function Zt(V,_t){let Lt=y,Yt=!1;if(V){Lt=_.get(_t),Lt===void 0&&(Lt=[],_.set(_t,Lt));let $t=V.textures;if(Lt.length!==$t.length||Lt[0]!==e.COLOR_ATTACHMENT0){for(let Kt=0,pe=$t.length;Kt<pe;Kt++)Lt[Kt]=e.COLOR_ATTACHMENT0+Kt;Lt.length=$t.length,Yt=!0}}else Lt[0]!==e.BACK&&(Lt[0]=e.BACK,Yt=!0);Yt&&e.drawBuffers(Lt)}function Jt(V){return b!==V?(e.useProgram(V),b=V,!0):!1}let ut={[Ls]:e.FUNC_ADD,[Cf]:e.FUNC_SUBTRACT,[If]:e.FUNC_REVERSE_SUBTRACT};ut[Rf]=e.MIN,ut[Lf]=e.MAX;let lt={[Df]:e.ZERO,[Ds]:e.ONE,[Nf]:e.SRC_COLOR,[Lh]:e.SRC_ALPHA,[zf]:e.SRC_ALPHA_SATURATE,[Uf]:e.DST_COLOR,[Of]:e.DST_ALPHA,[Ff]:e.ONE_MINUS_SRC_COLOR,[Dh]:e.ONE_MINUS_SRC_ALPHA,[kf]:e.ONE_MINUS_DST_COLOR,[Bf]:e.ONE_MINUS_DST_ALPHA,[Gf]:e.CONSTANT_COLOR,[Vf]:e.ONE_MINUS_CONSTANT_COLOR,[Hf]:e.CONSTANT_ALPHA,[Xf]:e.ONE_MINUS_CONSTANT_ALPHA};function gt(V,_t,Lt,Yt,$t,Kt,pe,Ft,Ee,oe){if(V===Vi){x===!0&&(zt(e.BLEND),x=!1);return}if(x===!1&&(At(e.BLEND),x=!0),V!==Ml){if(V!==S||oe!==F){if((T!==Ls||D!==Ls)&&(e.blendEquation(e.FUNC_ADD),T=Ls,D=Ls),oe)switch(V){case Rr:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ch:e.blendFunc(e.ONE,e.ONE);break;case Ih:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Rh:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:xe("WebGLState: Invalid blending: ",V);break}else switch(V){case Rr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ch:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Ih:xe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Rh:xe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:xe("WebGLState: Invalid blending: ",V);break}E=null,I=null,P=null,M=null,w.set(0,0,0),B=0,S=V,F=oe}return}$t=$t||_t,Kt=Kt||Lt,pe=pe||Yt,(_t!==T||$t!==D)&&(e.blendEquationSeparate(ut[_t],ut[$t]),T=_t,D=$t),(Lt!==E||Yt!==I||Kt!==P||pe!==M)&&(e.blendFuncSeparate(lt[Lt],lt[Yt],lt[Kt],lt[pe]),E=Lt,I=Yt,P=Kt,M=pe),(Ft.equals(w)===!1||Ee!==B)&&(e.blendColor(Ft.r,Ft.g,Ft.b,Ee),w.copy(Ft),B=Ee),S=V,F=!1}function Wt(V,_t){V.side===vn?zt(e.CULL_FACE):At(e.CULL_FACE);let Lt=V.side===xn;_t&&(Lt=!Lt),Tt(Lt),V.blending===Rr&&V.transparent===!1?gt(Vi):gt(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),a.setFunc(V.depthFunc),a.setTest(V.depthTest),a.setMask(V.depthWrite),r.setMask(V.colorWrite);let Yt=V.stencilWrite;c.setTest(Yt),Yt&&(c.setMask(V.stencilWriteMask),c.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),c.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),me(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?At(e.SAMPLE_ALPHA_TO_COVERAGE):zt(e.SAMPLE_ALPHA_TO_COVERAGE)}function Tt(V){U!==V&&(V?e.frontFace(e.CW):e.frontFace(e.CCW),U=V)}function se(V){V!==Af?(At(e.CULL_FACE),V!==Y&&(V===Ph?e.cullFace(e.BACK):V===Ef?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):zt(e.CULL_FACE),Y=V}function qt(V){V!==z&&($&&e.lineWidth(V),z=V)}function me(V,_t,Lt){V?(At(e.POLYGON_OFFSET_FILL),(q!==_t||Z!==Lt)&&(q=_t,Z=Lt,a.getReversed()&&(_t=-_t,Lt=-Lt),e.polygonOffset(_t,Lt))):zt(e.POLYGON_OFFSET_FILL)}function ge(V){V?At(e.SCISSOR_TEST):zt(e.SCISSOR_TEST)}function be(V){V===void 0&&(V=e.TEXTURE0+Q-1),ot!==V&&(e.activeTexture(V),ot=V)}function O(V,_t,Lt){Lt===void 0&&(ot===null?Lt=e.TEXTURE0+Q-1:Lt=ot);let Yt=vt[Lt];Yt===void 0&&(Yt={type:void 0,texture:void 0},vt[Lt]=Yt),(Yt.type!==V||Yt.texture!==_t)&&(ot!==Lt&&(e.activeTexture(Lt),ot=Lt),e.bindTexture(V,_t||Xt[V]),Yt.type=V,Yt.texture=_t)}function Mt(){let V=vt[ot];V!==void 0&&V.type!==void 0&&(e.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function X(){try{e.compressedTexImage2D(...arguments)}catch(V){xe("WebGLState:",V)}}function j(){try{e.compressedTexImage3D(...arguments)}catch(V){xe("WebGLState:",V)}}function et(){try{e.texSubImage2D(...arguments)}catch(V){xe("WebGLState:",V)}}function kt(){try{e.texSubImage3D(...arguments)}catch(V){xe("WebGLState:",V)}}function St(){try{e.compressedTexSubImage2D(...arguments)}catch(V){xe("WebGLState:",V)}}function Gt(){try{e.compressedTexSubImage3D(...arguments)}catch(V){xe("WebGLState:",V)}}function R(){try{e.texStorage2D(...arguments)}catch(V){xe("WebGLState:",V)}}function C(){try{e.texStorage3D(...arguments)}catch(V){xe("WebGLState:",V)}}function tt(){try{e.texImage2D(...arguments)}catch(V){xe("WebGLState:",V)}}function xt(){try{e.texImage3D(...arguments)}catch(V){xe("WebGLState:",V)}}function ft(V){return p[V]!==void 0?p[V]:e.getParameter(V)}function Bt(V,_t){p[V]!==_t&&(e.pixelStorei(V,_t),p[V]=_t)}function Nt(V){J.equals(V)===!1&&(e.scissor(V.x,V.y,V.z,V.w),J.copy(V))}function mt(V){yt.equals(V)===!1&&(e.viewport(V.x,V.y,V.z,V.w),yt.copy(V))}function dt(V,_t){let Lt=u.get(_t);Lt===void 0&&(Lt=new WeakMap,u.set(_t,Lt));let Yt=Lt.get(V);Yt===void 0&&(Yt=e.getUniformBlockIndex(_t,V.name),e.uniformBlockBinding(_t,Yt,Yt),Lt.set(V,Yt))}function Vt(V,_t,Lt){let $t=u.get(_t).get(V);h[$t]!==Lt&&(e.bindBufferBase(e.UNIFORM_BUFFER,$t,Lt),h[$t]=Lt)}function ie(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),a.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),d={},p={},ot=null,vt={},m={},h={},_=new WeakMap,y=[],b=null,x=!1,S=null,T=null,E=null,I=null,D=null,P=null,M=null,w=new Te(0,0,0),B=0,F=!1,U=null,Y=null,z=null,q=null,Z=null,J.set(0,0,e.canvas.width,e.canvas.height),yt.set(0,0,e.canvas.width,e.canvas.height),r.reset(),a.reset(),c.reset()}return{buffers:{color:r,depth:a,stencil:c},enable:At,disable:zt,bindFramebuffer:ne,getBoundFramebuffer:Ut,drawBuffers:Zt,useProgram:Jt,setBlending:gt,setMaterial:Wt,setFlipSided:Tt,setCullFace:se,setLineWidth:qt,setPolygonOffset:me,setScissorTest:ge,activeTexture:be,bindTexture:O,unbindTexture:Mt,compressedTexImage2D:X,compressedTexImage3D:j,texImage2D:tt,texImage3D:xt,pixelStorei:Bt,getParameter:ft,updateUBOMapping:dt,uniformBlockBinding:Vt,texStorage2D:R,texStorage3D:C,texSubImage2D:et,texSubImage3D:kt,compressedTexSubImage2D:St,compressedTexSubImage3D:Gt,scissor:Nt,viewport:mt,reset:ie}}function Qx(e,t,n,i,s,r,a){let c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Pt,d=new WeakMap,p=new Set,m,_=new WeakMap,y=new Set,b=new FinalizationRegistry(R=>y.delete(R)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function S(R,C){return x?new OffscreenCanvas(R,C):ao("canvas")}function T(R,C,tt){let xt=1,ft=Gt(R);if((ft.width>tt||ft.height>tt)&&(xt=tt/Math.max(ft.width,ft.height)),xt<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let Bt=Math.floor(xt*ft.width),Nt=Math.floor(xt*ft.height);m===void 0&&(m=S(Bt,Nt));let mt=C?S(Bt,Nt):m;return mt.width=Bt,mt.height=Nt,mt.getContext("2d").drawImage(R,0,0,Bt,Nt),Se("WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+Bt+"x"+Nt+")."),mt}else return"data"in R&&Se("WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),R;return R}function E(R){return R.type===On&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function I(R){e.generateMipmap(R)}function D(R){return R.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?e.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function P(R,C,tt,xt,ft,Bt=!1){if(R!==null){if(e[R]!==void 0)return e[R];Se("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Nt;xt&&(Nt=t.get("EXT_texture_norm16"),Nt||Se("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let mt=C;if(C===e.RED&&(tt===e.FLOAT&&(mt=e.R32F),tt===e.HALF_FLOAT&&(mt=e.R16F),tt===e.UNSIGNED_BYTE&&(mt=e.R8),tt===e.UNSIGNED_SHORT&&Nt&&(mt=Nt.R16_EXT),tt===e.SHORT&&Nt&&(mt=Nt.R16_SNORM_EXT)),C===e.RED_INTEGER&&(tt===e.UNSIGNED_BYTE&&(mt=e.R8UI),tt===e.UNSIGNED_SHORT&&(mt=e.R16UI),tt===e.UNSIGNED_INT&&(mt=e.R32UI),tt===e.BYTE&&(mt=e.R8I),tt===e.SHORT&&(mt=e.R16I),tt===e.INT&&(mt=e.R32I)),C===e.RG&&(tt===e.FLOAT&&(mt=e.RG32F),tt===e.HALF_FLOAT&&(mt=e.RG16F),tt===e.UNSIGNED_BYTE&&(mt=e.RG8),tt===e.UNSIGNED_SHORT&&Nt&&(mt=Nt.RG16_EXT),tt===e.SHORT&&Nt&&(mt=Nt.RG16_SNORM_EXT)),C===e.RG_INTEGER&&(tt===e.UNSIGNED_BYTE&&(mt=e.RG8UI),tt===e.UNSIGNED_SHORT&&(mt=e.RG16UI),tt===e.UNSIGNED_INT&&(mt=e.RG32UI),tt===e.BYTE&&(mt=e.RG8I),tt===e.SHORT&&(mt=e.RG16I),tt===e.INT&&(mt=e.RG32I)),C===e.RGB_INTEGER&&(tt===e.UNSIGNED_BYTE&&(mt=e.RGB8UI),tt===e.UNSIGNED_SHORT&&(mt=e.RGB16UI),tt===e.UNSIGNED_INT&&(mt=e.RGB32UI),tt===e.BYTE&&(mt=e.RGB8I),tt===e.SHORT&&(mt=e.RGB16I),tt===e.INT&&(mt=e.RGB32I)),C===e.RGBA_INTEGER&&(tt===e.UNSIGNED_BYTE&&(mt=e.RGBA8UI),tt===e.UNSIGNED_SHORT&&(mt=e.RGBA16UI),tt===e.UNSIGNED_INT&&(mt=e.RGBA32UI),tt===e.BYTE&&(mt=e.RGBA8I),tt===e.SHORT&&(mt=e.RGBA16I),tt===e.INT&&(mt=e.RGBA32I)),C===e.RGB&&(tt===e.UNSIGNED_SHORT&&Nt&&(mt=Nt.RGB16_EXT),tt===e.SHORT&&Nt&&(mt=Nt.RGB16_SNORM_EXT),tt===e.UNSIGNED_INT_5_9_9_9_REV&&(mt=e.RGB9_E5),tt===e.UNSIGNED_INT_10F_11F_11F_REV&&(mt=e.R11F_G11F_B10F)),C===e.RGBA){let dt=Bt?oo:Be.getTransfer(ft);tt===e.FLOAT&&(mt=e.RGBA32F),tt===e.HALF_FLOAT&&(mt=e.RGBA16F),tt===e.UNSIGNED_BYTE&&(mt=dt===Ye?e.SRGB8_ALPHA8:e.RGBA8),tt===e.UNSIGNED_SHORT&&Nt&&(mt=Nt.RGBA16_EXT),tt===e.SHORT&&Nt&&(mt=Nt.RGBA16_SNORM_EXT),tt===e.UNSIGNED_SHORT_4_4_4_4&&(mt=e.RGBA4),tt===e.UNSIGNED_SHORT_5_5_5_1&&(mt=e.RGB5_A1)}return(mt===e.R16F||mt===e.R32F||mt===e.RG16F||mt===e.RG32F||mt===e.RGBA16F||mt===e.RGBA32F)&&t.get("EXT_color_buffer_float"),mt}function M(R,C){let tt;return R?C===null||C===hi||C===Fs?tt=e.DEPTH24_STENCIL8:C===On?tt=e.DEPTH32F_STENCIL8:C===Lr&&(tt=e.DEPTH24_STENCIL8,Se("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===hi||C===Fs?tt=e.DEPTH_COMPONENT24:C===On?tt=e.DEPTH_COMPONENT32F:C===Lr&&(tt=e.DEPTH_COMPONENT16),tt}function w(R,C){return E(R)===!0||R.isFramebufferTexture&&R.minFilter!==rn&&R.minFilter!==Cn?Math.log2(Math.max(C.width,C.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?C.mipmaps.length:1}function B(R){let C=new WeakRef(R);i.get(R).__ref=C,y.add(C),b.register(R,C,C)}function F(R){let C=i.get(R).__ref;C!==void 0&&(y.delete(C),b.unregister(C))}function U(R){z(R.target)}function Y(R){q(R.target)}function z(R){R.removeEventListener("dispose",U),F(R),Q(R),R.isVideoTexture&&d.delete(R),R.isHTMLTexture&&p.delete(R)}function q(R){R.removeEventListener("dispose",Y),F(R),ht(R)}function Z(){for(let R of y){let C=R.deref();C!==void 0&&(C.isRenderTarget===!0?q(C):z(C))}y.clear(),p.clear()}function Q(R){let C=i.get(R);if(C.__webglInit===void 0)return;let tt=R.source,xt=_.get(tt);if(xt){let ft=xt[C.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&$(R),Object.keys(xt).length===0&&_.delete(tt)}i.remove(R)}function $(R){let C=i.get(R);e.deleteTexture(C.__webglTexture);let tt=R.source,xt=_.get(tt);delete xt[C.__cacheKey],a.memory.textures--}function ht(R){let C=i.get(R);C.__depthDisposeCallback&&C.__depthDisposeCallback();let tt=R.depthTexture;if(tt&&tt.renderTarget===R&&z(tt),R.isWebGLCubeRenderTarget)for(let ft=0;ft<6;ft++){if(Array.isArray(C.__webglFramebuffer[ft]))for(let Bt=0;Bt<C.__webglFramebuffer[ft].length;Bt++)e.deleteFramebuffer(C.__webglFramebuffer[ft][Bt]);else e.deleteFramebuffer(C.__webglFramebuffer[ft]);C.__webglDepthbuffer&&e.deleteRenderbuffer(C.__webglDepthbuffer[ft])}else{if(Array.isArray(C.__webglFramebuffer))for(let ft=0;ft<C.__webglFramebuffer.length;ft++)e.deleteFramebuffer(C.__webglFramebuffer[ft]);else e.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&e.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&e.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let ft=0;ft<C.__webglColorRenderbuffer.length;ft++)C.__webglColorRenderbuffer[ft]&&e.deleteRenderbuffer(C.__webglColorRenderbuffer[ft]);C.__webglDepthRenderbuffer&&e.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let xt=R.textures;for(let ft=0,Bt=xt.length;ft<Bt;ft++){let Nt=i.get(xt[ft]);Nt.__webglTexture&&(e.deleteTexture(Nt.__webglTexture),a.memory.textures--),i.remove(xt[ft])}i.remove(R)}let it=0;function ot(){it=0}function vt(){return it}function Ct(R){it=R}function nt(){let R=it;return R>=s.maxTextures&&Se("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),it+=1,R}function J(R){let C=[];return C.push(R.wrapS),C.push(R.wrapT),C.push(R.wrapR||0),C.push(R.magFilter),C.push(R.minFilter),C.push(R.anisotropy),C.push(R.internalFormat),C.push(R.format),C.push(R.type),C.push(R.generateMipmaps),C.push(R.mipmapsAutoUpdate),C.push(R.premultiplyAlpha),C.push(R.flipY),C.push(R.unpackAlignment),C.push(R.colorSpace),C.join()}function yt(R,C){let tt=i.get(R);if(R.isVideoTexture&&kt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&tt.__version!==R.version){let xt=R.image;if(xt===null)Se("WebGLRenderer: Texture marked for update but no image data found.");else if(xt.complete===!1)Se("WebGLRenderer: Texture marked for update but image is incomplete");else{gt(tt,R,C);return}}else R.isExternalTexture&&(tt.__webglTexture=R.sourceTexture?R.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,tt.__webglTexture,e.TEXTURE0+C)}function Et(R,C){let tt=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&tt.__version!==R.version){gt(tt,R,C);return}else R.isExternalTexture&&(tt.__webglTexture=R.sourceTexture?R.sourceTexture:null);n.bindTexture(e.TEXTURE_2D_ARRAY,tt.__webglTexture,e.TEXTURE0+C)}function Xt(R,C){let tt=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&tt.__version!==R.version){gt(tt,R,C);return}n.bindTexture(e.TEXTURE_3D,tt.__webglTexture,e.TEXTURE0+C)}function At(R,C){let tt=i.get(R);if(R.version>0&&tt.__version!==R.version){Wt(tt,R,C);return}n.bindTexture(e.TEXTURE_CUBE_MAP,tt.__webglTexture,e.TEXTURE0+C)}let zt={[ns]:e.REPEAT,[pi]:e.CLAMP_TO_EDGE,[Ja]:e.MIRRORED_REPEAT},ne={[rn]:e.NEAREST,[bl]:e.NEAREST_MIPMAP_NEAREST,[Gh]:e.NEAREST_MIPMAP_LINEAR,[Cn]:e.LINEAR,[qf]:e.LINEAR_MIPMAP_NEAREST,[Ns]:e.LINEAR_MIPMAP_LINEAR},Ut={[Kf]:e.NEVER,[$h]:e.ALWAYS,[jf]:e.LESS,[Zh]:e.LEQUAL,[Qf]:e.EQUAL,[Jh]:e.GEQUAL,[td]:e.GREATER,[ed]:e.NOTEQUAL};function Zt(R,C){let tt=C.magFilter,xt=C.minFilter;if(C.type===On&&C.format!==gi&&C.format!==bi&&t.has("OES_texture_float_linear")===!1&&((tt!==rn||xt!==rn&&xt!==bl)&&mi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),tt=rn,xt=xt!==rn&&xt!==Cn&&C.mipmaps.length>0?bl:rn),e.texParameteri(R,e.TEXTURE_WRAP_S,zt[C.wrapS]),e.texParameteri(R,e.TEXTURE_WRAP_T,zt[C.wrapT]),(R===e.TEXTURE_3D||R===e.TEXTURE_2D_ARRAY)&&e.texParameteri(R,e.TEXTURE_WRAP_R,zt[C.wrapR]),e.texParameteri(R,e.TEXTURE_MAG_FILTER,ne[tt]),e.texParameteri(R,e.TEXTURE_MIN_FILTER,ne[xt]),C.compareFunction&&(e.texParameteri(R,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(R,e.TEXTURE_COMPARE_FUNC,Ut[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===rn||C.minFilter!==Gh&&C.minFilter!==Ns||C.type===On&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){let ft=t.get("EXT_texture_filter_anisotropic");e.texParameterf(R,ft.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function Jt(R,C){let tt=!1;R.__webglInit===void 0&&(R.__webglInit=!0,C.addEventListener("dispose",U),B(C));let xt=C.source,ft=_.get(xt);ft===void 0&&(ft={},_.set(xt,ft));let Bt=J(C);if(Bt!==R.__cacheKey){ft[Bt]===void 0&&(ft[Bt]={texture:e.createTexture(),usedTimes:0},a.memory.textures++,tt=!0),ft[Bt].usedTimes++;let Nt=ft[R.__cacheKey];Nt!==void 0&&(ft[R.__cacheKey].usedTimes--,Nt.usedTimes===0&&$(C)),R.__cacheKey=Bt,R.__webglTexture=ft[Bt].texture}return tt}function ut(R,C,tt){return Math.floor(Math.floor(R/tt)/C)}function lt(R,C,tt,xt){let Bt=R.updateRanges;if(Bt.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,C.width,C.height,tt,xt,C.data);else{Bt.sort((ie,V)=>ie.start-V.start);let Nt=0;for(let ie=1;ie<Bt.length;ie++){let V=Bt[Nt],_t=Bt[ie],Lt=V.start+V.count,Yt=ut(_t.start,C.width,4),$t=ut(V.start,C.width,4);_t.start<=Lt+1&&Yt===$t&&ut(_t.start+_t.count-1,C.width,4)===Yt?V.count=Math.max(V.count,_t.start+_t.count-V.start):(++Nt,Bt[Nt]=_t)}Bt.length=Nt+1;let mt=n.getParameter(e.UNPACK_ROW_LENGTH),dt=n.getParameter(e.UNPACK_SKIP_PIXELS),Vt=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,C.width);for(let ie=0,V=Bt.length;ie<V;ie++){let _t=Bt[ie],Lt=Math.floor(_t.start/4),Yt=Math.ceil(_t.count/4),$t=Lt%C.width,Kt=Math.floor(Lt/C.width),pe=Yt,Ft=1;n.pixelStorei(e.UNPACK_SKIP_PIXELS,$t),n.pixelStorei(e.UNPACK_SKIP_ROWS,Kt),n.texSubImage2D(e.TEXTURE_2D,0,$t,Kt,pe,Ft,tt,xt,C.data)}R.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,mt),n.pixelStorei(e.UNPACK_SKIP_PIXELS,dt),n.pixelStorei(e.UNPACK_SKIP_ROWS,Vt)}}function gt(R,C,tt){let xt=e.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(xt=e.TEXTURE_2D_ARRAY),C.isData3DTexture&&(xt=e.TEXTURE_3D);let ft=Jt(R,C),Bt=C.source;n.bindTexture(xt,R.__webglTexture,e.TEXTURE0+tt);let Nt=i.get(Bt);if(Bt.version!==Nt.__version||ft===!0){if(n.activeTexture(e.TEXTURE0+tt),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let Ft=Be.getPrimaries(Be.workingColorSpace),Ee=C.colorSpace===Xi?null:Be.getPrimaries(C.colorSpace),oe=C.colorSpace===Xi||Ft===Ee?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,C.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe)}n.pixelStorei(e.UNPACK_ALIGNMENT,C.unpackAlignment);let dt=T(C.image,!1,s.maxTextureSize);dt=St(C,dt);let Vt=r.convert(C.format,C.colorSpace),ie=r.convert(C.type),V=P(C.internalFormat,Vt,ie,C.normalized,C.colorSpace,C.isVideoTexture);Zt(xt,C);let _t,Lt=C.mipmaps,Yt=C.isVideoTexture!==!0,$t=Nt.__version===void 0||ft===!0,Kt=Bt.dataReady,pe=w(C,dt);if(C.isDepthTexture)V=M(C.format===bi,C.type),$t&&(Yt?n.texStorage2D(e.TEXTURE_2D,1,V,dt.width,dt.height):n.texImage2D(e.TEXTURE_2D,0,V,dt.width,dt.height,0,Vt,ie,null));else if(C.isDataTexture)if(Lt.length>0){Yt&&$t&&n.texStorage2D(e.TEXTURE_2D,pe,V,Lt[0].width,Lt[0].height);for(let Ft=0,Ee=Lt.length;Ft<Ee;Ft++)_t=Lt[Ft],Yt?Kt&&n.texSubImage2D(e.TEXTURE_2D,Ft,0,0,_t.width,_t.height,Vt,ie,_t.data):n.texImage2D(e.TEXTURE_2D,Ft,V,_t.width,_t.height,0,Vt,ie,_t.data);C.generateMipmaps=!1}else Yt?($t&&n.texStorage2D(e.TEXTURE_2D,pe,V,dt.width,dt.height),Kt&&lt(C,dt,Vt,ie)):n.texImage2D(e.TEXTURE_2D,0,V,dt.width,dt.height,0,Vt,ie,dt.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){Yt&&$t&&n.texStorage3D(e.TEXTURE_2D_ARRAY,pe,V,Lt[0].width,Lt[0].height,dt.depth);for(let Ft=0,Ee=Lt.length;Ft<Ee;Ft++)if(_t=Lt[Ft],C.format!==ui)if(Vt!==null)if(Yt){if(Kt)if(C.layerUpdates.size>0){let oe=ru(_t.width,_t.height,C.format,C.type);for(let k of C.layerUpdates){let st=_t.data.subarray(k*oe/_t.data.BYTES_PER_ELEMENT,(k+1)*oe/_t.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Ft,0,0,k,_t.width,_t.height,1,Vt,st)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Ft,0,0,0,_t.width,_t.height,dt.depth,Vt,_t.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,Ft,V,_t.width,_t.height,dt.depth,0,_t.data,0,0);else Se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Yt?Kt&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,Ft,0,0,0,_t.width,_t.height,dt.depth,Vt,ie,_t.data):n.texImage3D(e.TEXTURE_2D_ARRAY,Ft,V,_t.width,_t.height,dt.depth,0,Vt,ie,_t.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{Yt&&$t&&n.texStorage2D(e.TEXTURE_2D,pe,V,Lt[0].width,Lt[0].height);for(let Ft=0,Ee=Lt.length;Ft<Ee;Ft++)_t=Lt[Ft],C.format!==ui?Vt!==null?Yt?Kt&&n.compressedTexSubImage2D(e.TEXTURE_2D,Ft,0,0,_t.width,_t.height,Vt,_t.data):n.compressedTexImage2D(e.TEXTURE_2D,Ft,V,_t.width,_t.height,0,_t.data):Se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Yt?Kt&&n.texSubImage2D(e.TEXTURE_2D,Ft,0,0,_t.width,_t.height,Vt,ie,_t.data):n.texImage2D(e.TEXTURE_2D,Ft,V,_t.width,_t.height,0,Vt,ie,_t.data)}else if(C.isDataArrayTexture)if(Yt){if($t&&n.texStorage3D(e.TEXTURE_2D_ARRAY,pe,V,dt.width,dt.height,dt.depth),Kt)if(C.layerUpdates.size>0){let Ft=ru(dt.width,dt.height,C.format,C.type);for(let Ee of C.layerUpdates){let oe=dt.data.subarray(Ee*Ft/dt.data.BYTES_PER_ELEMENT,(Ee+1)*Ft/dt.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Ee,dt.width,dt.height,1,Vt,ie,oe)}C.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,Vt,ie,dt.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,V,dt.width,dt.height,dt.depth,0,Vt,ie,dt.data);else if(C.isData3DTexture)Yt?($t&&n.texStorage3D(e.TEXTURE_3D,pe,V,dt.width,dt.height,dt.depth),Kt&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,Vt,ie,dt.data)):n.texImage3D(e.TEXTURE_3D,0,V,dt.width,dt.height,dt.depth,0,Vt,ie,dt.data);else if(C.isFramebufferTexture){if($t)if(Yt)n.texStorage2D(e.TEXTURE_2D,pe,V,dt.width,dt.height);else{let Ft=dt.width,Ee=dt.height;for(let oe=0;oe<pe;oe++)n.texImage2D(e.TEXTURE_2D,oe,V,Ft,Ee,0,Vt,ie,null),Ft>>=1,Ee>>=1}}else if(C.isHTMLTexture){if(typeof e.texElementSubImage2D=="function"){let Ft=e.canvas;if(Ft.getAttribute("content")!=="drawable"&&Ft.setAttribute("content","drawable"),dt.hasAttribute("drawable")||dt.setAttribute("drawable",""),dt.parentNode!==Ft){Ft.appendChild(dt),p.add(C),Ft.onpaint=st=>{let bt=st.changedElements;for(let Ot of p)bt.includes(Ot.image)&&(Ot.needsUpdate=!0)},Ft.requestPaint();return}let Ee;try{Ee=Ft.getElementImageDefaultSize(dt)}catch(st){if(st.name!=="InvalidStateError")throw st;Ft.requestPaint();return}let oe=Math.ceil(Ee.width),k=Math.ceil(Ee.height);if(oe===0||k===0)return;($t||R.__width!==oe||R.__height!==k)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,oe,k,0,e.RGBA,e.UNSIGNED_BYTE,null),R.__width=oe,R.__height=k),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,dt,{width:oe,height:k}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(Lt.length>0){if(Yt&&$t){let Ft=Gt(Lt[0]);n.texStorage2D(e.TEXTURE_2D,pe,V,Ft.width,Ft.height)}for(let Ft=0,Ee=Lt.length;Ft<Ee;Ft++)_t=Lt[Ft],Yt?Kt&&n.texSubImage2D(e.TEXTURE_2D,Ft,0,0,Vt,ie,_t):n.texImage2D(e.TEXTURE_2D,Ft,V,Vt,ie,_t);C.generateMipmaps=!1}else if(Yt){if($t){let Ft=Gt(dt);n.texStorage2D(e.TEXTURE_2D,pe,V,Ft.width,Ft.height)}Kt&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,Vt,ie,dt)}else n.texImage2D(e.TEXTURE_2D,0,V,Vt,ie,dt);E(C)&&C.mipmapsAutoUpdate===!0&&I(xt),Nt.__version=Bt.version,C.onUpdate&&C.onUpdate(C)}R.__version=C.version}function Wt(R,C,tt){if(C.image.length!==6)return;let xt=Jt(R,C),ft=C.source;n.bindTexture(e.TEXTURE_CUBE_MAP,R.__webglTexture,e.TEXTURE0+tt);let Bt=i.get(ft);if(ft.version!==Bt.__version||xt===!0){n.activeTexture(e.TEXTURE0+tt);let Nt=Be.getPrimaries(Be.workingColorSpace),mt=C.colorSpace===Xi?null:Be.getPrimaries(C.colorSpace),dt=C.colorSpace===Xi||Nt===mt?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,C.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,C.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt);let Vt=C.isCompressedTexture||C.image[0].isCompressedTexture,ie=C.image[0]&&C.image[0].isDataTexture,V=[];for(let k=0;k<6;k++)!Vt&&!ie?V[k]=T(C.image[k],!0,s.maxCubemapSize):V[k]=ie?C.image[k].image:C.image[k],V[k]=St(C,V[k]);let _t=V[0],Lt=r.convert(C.format,C.colorSpace),Yt=r.convert(C.type),$t=P(C.internalFormat,Lt,Yt,C.normalized,C.colorSpace),Kt=C.isVideoTexture!==!0,pe=Bt.__version===void 0||xt===!0,Ft=ft.dataReady,Ee=w(C,_t);Zt(e.TEXTURE_CUBE_MAP,C);let oe;if(C.isDepthTexture){if($t=M(C.format===bi,C.type),pe)if(Kt)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,$t,_t.width,_t.height);else for(let k=0;k<6;k++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,$t,_t.width,_t.height,0,Lt,Yt,null)}else if(Vt){Kt&&pe&&n.texStorage2D(e.TEXTURE_CUBE_MAP,Ee,$t,_t.width,_t.height);for(let k=0;k<6;k++){oe=V[k].mipmaps;for(let st=0;st<oe.length;st++){let bt=oe[st];C.format!==ui?Lt!==null?Kt?Ft&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+k,st,0,0,bt.width,bt.height,Lt,bt.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+k,st,$t,bt.width,bt.height,0,bt.data):Se("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Kt?Ft&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+k,st,0,0,bt.width,bt.height,Lt,Yt,bt.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+k,st,$t,bt.width,bt.height,0,Lt,Yt,bt.data)}}}else{if(oe=C.mipmaps,Kt&&pe){oe.length>0&&Ee++;let k=Gt(V[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,Ee,$t,k.width,k.height)}for(let k=0;k<6;k++)if(ie){Kt?Ft&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,0,0,V[k].width,V[k].height,Lt,Yt,V[k].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,$t,V[k].width,V[k].height,0,Lt,Yt,V[k].data);for(let st=0;st<oe.length;st++){let Ot=oe[st].image[k].image;Kt?Ft&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+k,st+1,0,0,Ot.width,Ot.height,Lt,Yt,Ot.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+k,st+1,$t,Ot.width,Ot.height,0,Lt,Yt,Ot.data)}}else{Kt?Ft&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,0,0,Lt,Yt,V[k]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,$t,Lt,Yt,V[k]);for(let st=0;st<oe.length;st++){let bt=oe[st];Kt?Ft&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+k,st+1,0,0,Lt,Yt,bt.image[k]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+k,st+1,$t,Lt,Yt,bt.image[k])}}}E(C)&&C.mipmapsAutoUpdate===!0&&I(e.TEXTURE_CUBE_MAP),Bt.__version=ft.version,C.onUpdate&&C.onUpdate(C)}R.__version=C.version}function Tt(R,C,tt,xt,ft,Bt){let Nt=r.convert(tt.format,tt.colorSpace),mt=r.convert(tt.type),dt=P(tt.internalFormat,Nt,mt,tt.normalized,tt.colorSpace),Vt=i.get(C),ie=i.get(tt);if(ie.__renderTarget=C,!Vt.__hasExternalTextures){let V=Math.max(1,C.width>>Bt),_t=Math.max(1,C.height>>Bt);ft===e.TEXTURE_3D||ft===e.TEXTURE_2D_ARRAY?n.texImage3D(ft,Bt,dt,V,_t,C.depth,0,Nt,mt,null):n.texImage2D(ft,Bt,dt,V,_t,0,Nt,mt,null)}n.bindFramebuffer(e.FRAMEBUFFER,R),et(C)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,xt,ft,ie.__webglTexture,0,j(C)):(ft===e.TEXTURE_2D||ft>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,xt,ft,ie.__webglTexture,Bt),n.bindFramebuffer(e.FRAMEBUFFER,null)}function se(R,C,tt){if(e.bindRenderbuffer(e.RENDERBUFFER,R),C.depthBuffer){let xt=C.depthTexture,ft=xt&&xt.isDepthTexture?xt.type:null,Bt=M(C.stencilBuffer,ft),Nt=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;et(C)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,j(C),Bt,C.width,C.height):tt?e.renderbufferStorageMultisample(e.RENDERBUFFER,j(C),Bt,C.width,C.height):e.renderbufferStorage(e.RENDERBUFFER,Bt,C.width,C.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,Nt,e.RENDERBUFFER,R)}else{let xt=C.textures;for(let ft=0;ft<xt.length;ft++){let Bt=xt[ft],Nt=r.convert(Bt.format,Bt.colorSpace),mt=r.convert(Bt.type),dt=P(Bt.internalFormat,Nt,mt,Bt.normalized,Bt.colorSpace);et(C)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,j(C),dt,C.width,C.height):tt?e.renderbufferStorageMultisample(e.RENDERBUFFER,j(C),dt,C.width,C.height):e.renderbufferStorage(e.RENDERBUFFER,dt,C.width,C.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function qt(R,C,tt){let xt=C.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,R),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ft=i.get(C.depthTexture);ft.__renderTarget=C;let Bt=xt?C.depthTexture.image[0]:C.depthTexture.image;(!ft.__webglTexture||Bt.width!==C.width||Bt.height!==C.height)&&(Bt.width=C.width,Bt.height=C.height,C.depthTexture.needsUpdate=!0),xt?At(C.depthTexture,0):yt(C.depthTexture,0);let Nt=ft.__webglTexture,mt=j(C),dt=xt?e.TEXTURE_CUBE_MAP_POSITIVE_X+tt:e.TEXTURE_2D,Vt=C.depthTexture.format===bi?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(C.depthTexture.format===gi)et(C)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Vt,dt,Nt,0,mt):e.framebufferTexture2D(e.FRAMEBUFFER,Vt,dt,Nt,0);else if(C.depthTexture.format===bi)et(C)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Vt,dt,Nt,0,mt):e.framebufferTexture2D(e.FRAMEBUFFER,Vt,dt,Nt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function me(R){let C=i.get(R),tt=R.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==R.depthTexture){let xt=R.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),xt){let ft=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,xt.removeEventListener("dispose",ft)};xt.addEventListener("dispose",ft),C.__depthDisposeCallback=ft}C.__boundDepthTexture=xt}if(R.depthTexture&&!C.__autoAllocateDepthBuffer)if(tt)for(let xt=0;xt<6;xt++)qt(C.__webglFramebuffer[xt],R,xt);else R.texture.mipmaps.length>0?qt(C.__webglFramebuffer[0],R,0):qt(C.__webglFramebuffer,R,0);else if(tt){C.__webglDepthbuffer=[];for(let xt=0;xt<6;xt++)if(n.bindFramebuffer(e.FRAMEBUFFER,C.__webglFramebuffer[xt]),C.__webglDepthbuffer[xt]===void 0)C.__webglDepthbuffer[xt]=e.createRenderbuffer(),se(C.__webglDepthbuffer[xt],R,!1);else{let ft=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Bt=C.__webglDepthbuffer[xt];e.bindRenderbuffer(e.RENDERBUFFER,Bt),e.framebufferRenderbuffer(e.FRAMEBUFFER,ft,e.RENDERBUFFER,Bt)}}else if(R.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,C.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=e.createRenderbuffer(),se(C.__webglDepthbuffer,R,!1);else{let ft=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Bt=C.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,Bt),e.framebufferRenderbuffer(e.FRAMEBUFFER,ft,e.RENDERBUFFER,Bt)}n.bindFramebuffer(e.FRAMEBUFFER,null)}function ge(R,C,tt){let xt=i.get(R);C!==void 0&&Tt(xt.__webglFramebuffer,R,R.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),tt!==void 0&&me(R)}function be(R){let C=R.texture,tt=i.get(R),xt=i.get(C);R.addEventListener("dispose",Y),B(R);let ft=R.textures,Bt=R.isWebGLCubeRenderTarget===!0,Nt=ft.length>1;if(Nt||(xt.__webglTexture===void 0&&(xt.__webglTexture=e.createTexture()),xt.__version=C.version,a.memory.textures++),Bt){tt.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(C.mipmaps.length>0){tt.__webglFramebuffer[mt]=[];for(let dt=0;dt<C.mipmaps.length;dt++)tt.__webglFramebuffer[mt][dt]=e.createFramebuffer()}else tt.__webglFramebuffer[mt]=e.createFramebuffer()}else{if(C.mipmaps.length>0){tt.__webglFramebuffer=[];for(let mt=0;mt<C.mipmaps.length;mt++)tt.__webglFramebuffer[mt]=e.createFramebuffer()}else tt.__webglFramebuffer=e.createFramebuffer();if(Nt)for(let mt=0,dt=ft.length;mt<dt;mt++){let Vt=i.get(ft[mt]);Vt.__webglTexture===void 0&&(Vt.__webglTexture=e.createTexture(),a.memory.textures++)}if(R.samples>0&&et(R)===!1){tt.__webglMultisampledFramebuffer=e.createFramebuffer(),tt.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,tt.__webglMultisampledFramebuffer);for(let mt=0;mt<ft.length;mt++){let dt=ft[mt];tt.__webglColorRenderbuffer[mt]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,tt.__webglColorRenderbuffer[mt]);let Vt=r.convert(dt.format,dt.colorSpace),ie=r.convert(dt.type),V=P(dt.internalFormat,Vt,ie,dt.normalized,dt.colorSpace,R.isXRRenderTarget===!0),_t=j(R);e.renderbufferStorageMultisample(e.RENDERBUFFER,_t,V,R.width,R.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+mt,e.RENDERBUFFER,tt.__webglColorRenderbuffer[mt])}e.bindRenderbuffer(e.RENDERBUFFER,null),R.depthBuffer&&(tt.__webglDepthRenderbuffer=e.createRenderbuffer(),se(tt.__webglDepthRenderbuffer,R,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(Bt){n.bindTexture(e.TEXTURE_CUBE_MAP,xt.__webglTexture),Zt(e.TEXTURE_CUBE_MAP,C);for(let mt=0;mt<6;mt++)if(C.mipmaps.length>0)for(let dt=0;dt<C.mipmaps.length;dt++)Tt(tt.__webglFramebuffer[mt][dt],R,C,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+mt,dt);else Tt(tt.__webglFramebuffer[mt],R,C,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);E(C)?I(e.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),n.unbindTexture()}else if(Nt){for(let mt=0,dt=ft.length;mt<dt;mt++){let Vt=ft[mt],ie=i.get(Vt),V=e.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(V=R.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(V,ie.__webglTexture),Zt(V,Vt),Tt(tt.__webglFramebuffer,R,Vt,e.COLOR_ATTACHMENT0+mt,V,0),E(Vt)&&I(V)}n.unbindTexture()}else{let mt=e.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(mt=R.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(mt,xt.__webglTexture),Zt(mt,C),C.mipmaps.length>0)for(let dt=0;dt<C.mipmaps.length;dt++)Tt(tt.__webglFramebuffer[dt],R,C,e.COLOR_ATTACHMENT0,mt,dt);else Tt(tt.__webglFramebuffer,R,C,e.COLOR_ATTACHMENT0,mt,0);E(C)?I(mt):C.mipmaps.length>0&&e.texParameteri(mt,e.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),n.unbindTexture()}R.depthBuffer&&me(R)}function O(R){let C=R.textures;for(let tt=0,xt=C.length;tt<xt;tt++){let ft=C[tt];if(E(ft)&&ft.mipmapsAutoUpdate===!0){let Bt=D(R),Nt=i.get(ft).__webglTexture;n.bindTexture(Bt,Nt),I(Bt),n.unbindTexture()}}}let Mt=[];function X(R){if(R.samples>0){if(et(R)===!1){let C=R.textures,tt=R.width,xt=R.height,ft=e.COLOR_BUFFER_BIT,Bt=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Nt=i.get(R),mt=C.length>1;if(mt)for(let Vt=0;Vt<C.length;Vt++)n.bindFramebuffer(e.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Vt,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,Nt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Vt,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let Vt=0;Vt<C.length;Vt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ft|=e.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ft|=e.STENCIL_BUFFER_BIT)),mt){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Nt.__webglColorRenderbuffer[Vt]);let ie=i.get(C[Vt]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,ie,0)}e.blitFramebuffer(0,0,tt,xt,0,0,tt,xt,ft,e.NEAREST),h===!0&&(Mt.length=0,Mt.push(e.COLOR_ATTACHMENT0+Vt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Mt.push(Bt),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Mt))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),mt)for(let Vt=0;Vt<C.length;Vt++){n.bindFramebuffer(e.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Vt,e.RENDERBUFFER,Nt.__webglColorRenderbuffer[Vt]);let ie=i.get(C[Vt]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,Nt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Vt,e.TEXTURE_2D,ie,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&h){let C=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[C])}}}function j(R){return Math.min(s.maxSamples,R.samples)}function et(R){let C=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function kt(R){let C=a.render.frame;d.get(R)!==C&&(d.set(R,C),R.update())}function St(R,C){let tt=R.colorSpace,xt=R.format,ft=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||tt!==ro&&tt!==Xi&&(Be.getTransfer(tt)===Ye?(xt!==ui||ft!==Fn)&&Se("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):xe("WebGLTextures: Unsupported texture color space:",tt)),C}function Gt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(u.width=R.naturalWidth||R.width,u.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(u.width=R.displayWidth,u.height=R.displayHeight):(u.width=R.width,u.height=R.height),u}this.allocateTextureUnit=nt,this.resetTextureUnits=ot,this.getTextureUnits=vt,this.setTextureUnits=Ct,this.setTexture2D=yt,this.setTexture2DArray=Et,this.setTexture3D=Xt,this.setTextureCube=At,this.rebindTextures=ge,this.setupRenderTarget=be,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=X,this.setupDepthRenderbuffer=me,this.setupFrameBufferTexture=Tt,this.useMultisampledRTT=et,this.dispose=Z}function tv(e,t){function n(i,s=Xi){let r,a=Be.getTransfer(s);if(i===Fn)return e.UNSIGNED_BYTE;if(i===wl)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Al)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Xh)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Wh)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===Vh)return e.BYTE;if(i===Hh)return e.SHORT;if(i===Lr)return e.UNSIGNED_SHORT;if(i===Tl)return e.INT;if(i===hi)return e.UNSIGNED_INT;if(i===On)return e.FLOAT;if(i===Zn)return e.HALF_FLOAT;if(i===Yh)return e.ALPHA;if(i===qh)return e.RGB;if(i===ui)return e.RGBA;if(i===gi)return e.DEPTH_COMPONENT;if(i===bi)return e.DEPTH_STENCIL;if(i===El)return e.RED;if(i===Pl)return e.RED_INTEGER;if(i===fs)return e.RG;if(i===Cl)return e.RG_INTEGER;if(i===Il)return e.RGBA_INTEGER;if(i===Uo||i===ko||i===zo||i===Go)if(a===Ye)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Uo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Uo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ko)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===zo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Go)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Rl||i===Ll||i===Dl||i===Nl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Rl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ll)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Dl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Nl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Fl||i===Ol||i===Bl||i===Ul||i===kl||i===Vo||i===zl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Fl||i===Ol)return a===Ye?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Bl)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ul)return r.COMPRESSED_R11_EAC;if(i===kl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Vo)return r.COMPRESSED_RG11_EAC;if(i===zl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Gl||i===Vl||i===Hl||i===Xl||i===Wl||i===Yl||i===ql||i===Zl||i===Jl||i===$l||i===Kl||i===jl||i===Ql||i===tc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Gl)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Vl)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Hl)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Xl)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Wl)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Yl)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ql)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Zl)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Jl)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===$l)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Kl)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===jl)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ql)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===tc)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ec||i===nc||i===ic)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===ec)return a===Ye?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===nc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ic)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===sc||i===rc||i===Ho||i===oc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===sc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===rc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ho)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===oc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Fs?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:n}}var ev=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,nv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,mu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){let i=new po(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let n=t.cameras[0].viewport,i=new Yn({vertexShader:ev,fragmentShader:nv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Ge(new xi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gu=class extends ai{constructor(t,n){super();let i=this,s=null,r=1,a=null,c="local-floor",h=1,u=null,d=null,p=null,m=null,_=null,y=null,b=typeof XRWebGLBinding<"u",x=new mu,S={},T=n.getContextAttributes(),E=null,I=null,D=[],P=[],M=new Pt,w=null,B=null,F=new bn;F.viewport=new Je;let U=new bn;U.viewport=new Je;let Y=[F,U],z=new vl,q=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let yt=D[J];return yt===void 0&&(yt=new vr,D[J]=yt),yt.getTargetRaySpace()},this.getControllerGrip=function(J){let yt=D[J];return yt===void 0&&(yt=new vr,D[J]=yt),yt.getGripSpace()},this.getHand=function(J){let yt=D[J];return yt===void 0&&(yt=new vr,D[J]=yt),yt.getHandSpace()};function Q(J){let yt=P.indexOf(J.inputSource);if(yt===-1)return;let Et=D[yt];Et!==void 0&&(Et.update(J.inputSource,J.frame,u||a),Et.dispatchEvent({type:J.type,data:J.inputSource}))}function $(){s.removeEventListener("select",Q),s.removeEventListener("selectstart",Q),s.removeEventListener("selectend",Q),s.removeEventListener("squeeze",Q),s.removeEventListener("squeezestart",Q),s.removeEventListener("squeezeend",Q),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",ht);for(let J=0;J<D.length;J++){let yt=P[J];yt!==null&&(P[J]=null,D[J].disconnect(yt))}q=null,Z=null,x.reset();for(let J in S)delete S[J];if(t.setRenderTarget(E),_=null,m=null,p=null,s=null,I=null,nt.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(M.width,M.height,!1),B!==null){let J=B.camera;J.fov=B.fov,J.zoom=B.zoom,J.updateProjectionMatrix(),B=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&Se("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){c=J,i.isPresenting===!0&&Se("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(J){u=J},this.getBaseLayer=function(){return m!==null?m:_},this.getBinding=function(){return p===null&&b&&(p=new XRWebGLBinding(s,n)),p},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",Q),s.addEventListener("selectstart",Q),s.addEventListener("selectend",Q),s.addEventListener("squeeze",Q),s.addEventListener("squeezestart",Q),s.addEventListener("squeezeend",Q),s.addEventListener("end",$),s.addEventListener("inputsourceschange",ht),T.xrCompatible!==!0&&await n.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(M),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let Et=null,Xt=null,At=null;T.depth&&(At=T.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,Et=T.stencil?bi:gi,Xt=T.stencil?Fs:hi);let zt={colorFormat:n.RGBA8,depthFormat:At,scaleFactor:r};p=this.getBinding(),m=p.createProjectionLayer(zt),s.updateRenderState({layers:[m]}),t.setPixelRatio(1),t.setSize(m.textureWidth,m.textureHeight,!1),I=new yn(m.textureWidth,m.textureHeight,{format:ui,type:Fn,depthTexture:new zi(m.textureWidth,m.textureHeight,Xt,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:T.stencil,colorSpace:t.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{let Et={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:r};_=new XRWebGLLayer(s,n,Et),s.updateRenderState({baseLayer:_}),t.setPixelRatio(1),t.setSize(_.framebufferWidth,_.framebufferHeight,!1),I=new yn(_.framebufferWidth,_.framebufferHeight,{format:ui,type:Fn,colorSpace:t.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}I.isXRRenderTarget=!0,this.setFoveation(h),u=null,a=await s.requestReferenceSpace(c),nt.setContext(s),nt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function ht(J){for(let yt=0;yt<J.removed.length;yt++){let Et=J.removed[yt],Xt=P.indexOf(Et);Xt>=0&&(P[Xt]=null,D[Xt].disconnect(Et))}for(let yt=0;yt<J.added.length;yt++){let Et=J.added[yt],Xt=P.indexOf(Et);if(Xt===-1){for(let zt=0;zt<D.length;zt++)if(zt>=P.length){P.push(Et),Xt=zt;break}else if(P[zt]===null){P[zt]=Et,Xt=zt;break}if(Xt===-1)break}let At=D[Xt];At&&At.connect(Et)}}function it(J,yt){yt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(yt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let yt=J.near,Et=J.far;x.texture!==null&&(x.depthNear>0&&(yt=x.depthNear),x.depthFar>0&&(Et=x.depthFar)),z.near=U.near=F.near=yt,z.far=U.far=F.far=Et,(q!==z.near||Z!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),q=z.near,Z=z.far),z.layers.mask=J.layers.mask|6,F.layers.mask=z.layers.mask&-5,U.layers.mask=z.layers.mask&-3;let Xt=J.parent,At=z.cameras;it(z,Xt);for(let zt=0;zt<At.length;zt++)it(At[zt],Xt);z.projectionMatrix.copy(F.projectionMatrix),z.projectionMatrixInverse.copy(F.projectionMatrixInverse),B===null&&J.isPerspectiveCamera&&(B={camera:J,fov:J.fov,zoom:J.zoom}),ot(J,z,Xt)};function ot(J,yt,Et){Et===null?J.matrix.copy(yt.matrixWorld):(J.matrix.copy(Et.matrixWorld),J.matrix.invert(),J.matrix.multiply(yt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(yt.projectionMatrix),J.projectionMatrixInverse.copy(yt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=_r*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(m===null&&_===null))return h},this.setFoveation=function(J){h=J,m!==null&&(m.fixedFoveation=J),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=J)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(z)},this.getCameraTexture=function(J){return S[J]};let vt=null;function Ct(J,yt){if(d=yt.getViewerPose(u||a),y=yt,d!==null){let Et=d.views;_!==null&&(t.setRenderTargetFramebuffer(I,_.framebuffer),t.setRenderTarget(I));let Xt=!1;Et.length!==z.cameras.length&&(z.cameras.length=0,Xt=!0);for(let Ut=0;Ut<Et.length;Ut++){let Zt=Et[Ut],Jt=null;if(_!==null)Jt=_.getViewport(Zt);else{let lt=p.getViewSubImage(m,Zt);Jt=lt.viewport,Ut===0&&(t.setRenderTargetTextures(I,lt.colorTexture,lt.depthStencilTexture),t.setRenderTarget(I))}let ut=Y[Ut];ut===void 0&&(ut=new bn,ut.layers.enable(Ut),ut.viewport=new Je,Y[Ut]=ut),ut.matrix.fromArray(Zt.transform.matrix),ut.matrix.decompose(ut.position,ut.quaternion,ut.scale),ut.projectionMatrix.fromArray(Zt.projectionMatrix),ut.projectionMatrixInverse.copy(ut.projectionMatrix).invert(),ut.viewport.set(Jt.x,Jt.y,Jt.width,Jt.height),Ut===0&&(z.matrix.copy(ut.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Xt===!0&&z.cameras.push(ut)}let At=s.enabledFeatures;if(At&&At.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){p=i.getBinding();let Ut=p.getDepthInformation(Et[0]);Ut&&Ut.isValid&&Ut.texture&&x.init(Ut,s.renderState)}if(At&&At.includes("camera-access")&&b){t.state.unbindTexture(),p=i.getBinding();for(let Ut=0;Ut<Et.length;Ut++){let Zt=Et[Ut].camera;if(Zt){let Jt=S[Zt];Jt||(Jt=new po,S[Zt]=Jt);let ut=p.getCameraImage(Zt);Jt.sourceTexture=ut}}}}for(let Et=0;Et<D.length;Et++){let Xt=P[Et],At=D[Et];Xt!==null&&At!==void 0&&At.update(Xt,yt,u||a)}vt&&vt(J,yt),yt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:yt}),y=null}let nt=new Ud;nt.setAnimationLoop(Ct),this.setAnimationLoop=function(J){vt=J},this.dispose=function(){}}},iv=new He,Zd=new Pe;Zd.set(-1,0,0,0,1,0,0,0,1);function sv(e,t){function n(x,S){x.matrixAutoUpdate===!0&&x.updateMatrix(),S.value.copy(x.matrix)}function i(x,S){S.color.getRGB(x.fogColor.value,nu(e)),S.isFog?(x.fogNear.value=S.near,x.fogFar.value=S.far):S.isFogExp2&&(x.fogDensity.value=S.density)}function s(x,S,T,E,I){S.isNodeMaterial?S.uniformsNeedUpdate=!1:S.isMeshBasicMaterial?r(x,S):S.isMeshLambertMaterial?(r(x,S),S.envMap&&(x.envMapIntensity.value=S.envMapIntensity)):S.isMeshToonMaterial?(r(x,S),p(x,S)):S.isMeshPhongMaterial?(r(x,S),d(x,S),S.envMap&&(x.envMapIntensity.value=S.envMapIntensity)):S.isMeshStandardMaterial?(r(x,S),m(x,S),S.isMeshPhysicalMaterial&&_(x,S,I)):S.isMeshMatcapMaterial?(r(x,S),y(x,S)):S.isMeshDepthMaterial?r(x,S):S.isMeshDistanceMaterial?(r(x,S),b(x,S)):S.isMeshNormalMaterial?r(x,S):S.isLineBasicMaterial?(a(x,S),S.isLineDashedMaterial&&c(x,S)):S.isPointsMaterial?h(x,S,T,E):S.isSpriteMaterial?u(x,S):S.isShadowMaterial?(x.color.value.copy(S.color),x.opacity.value=S.opacity):S.isShaderMaterial&&(S.uniformsNeedUpdate=!1)}function r(x,S){x.opacity.value=S.opacity,S.color&&x.diffuse.value.copy(S.color),S.emissive&&x.emissive.value.copy(S.emissive).multiplyScalar(S.emissiveIntensity),S.map&&(x.map.value=S.map,n(S.map,x.mapTransform)),S.alphaMap&&(x.alphaMap.value=S.alphaMap,n(S.alphaMap,x.alphaMapTransform)),S.bumpMap&&(x.bumpMap.value=S.bumpMap,n(S.bumpMap,x.bumpMapTransform),x.bumpScale.value=S.bumpScale,S.side===xn&&(x.bumpScale.value*=-1)),S.normalMap&&(x.normalMap.value=S.normalMap,n(S.normalMap,x.normalMapTransform),x.normalScale.value.copy(S.normalScale),S.side===xn&&x.normalScale.value.negate()),S.displacementMap&&(x.displacementMap.value=S.displacementMap,n(S.displacementMap,x.displacementMapTransform),x.displacementScale.value=S.displacementScale,x.displacementBias.value=S.displacementBias),S.emissiveMap&&(x.emissiveMap.value=S.emissiveMap,n(S.emissiveMap,x.emissiveMapTransform)),S.specularMap&&(x.specularMap.value=S.specularMap,n(S.specularMap,x.specularMapTransform)),S.alphaTest>0&&(x.alphaTest.value=S.alphaTest);let T=t.get(S),E=T.envMap,I=T.envMapRotation;E&&(x.envMap.value=E,x.envMapRotation.value.setFromMatrix4(iv.makeRotationFromEuler(I)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(Zd),x.reflectivity.value=S.reflectivity,x.ior.value=S.ior,x.refractionRatio.value=S.refractionRatio),S.lightMap&&(x.lightMap.value=S.lightMap,x.lightMapIntensity.value=S.lightMapIntensity,n(S.lightMap,x.lightMapTransform)),S.aoMap&&(x.aoMap.value=S.aoMap,x.aoMapIntensity.value=S.aoMapIntensity,n(S.aoMap,x.aoMapTransform))}function a(x,S){x.diffuse.value.copy(S.color),x.opacity.value=S.opacity,S.map&&(x.map.value=S.map,n(S.map,x.mapTransform))}function c(x,S){x.dashSize.value=S.dashSize,x.totalSize.value=S.dashSize+S.gapSize,x.scale.value=S.scale}function h(x,S,T,E){x.diffuse.value.copy(S.color),x.opacity.value=S.opacity,x.size.value=S.size*T,x.scale.value=E*.5,S.map&&(x.map.value=S.map,n(S.map,x.uvTransform)),S.alphaMap&&(x.alphaMap.value=S.alphaMap,n(S.alphaMap,x.alphaMapTransform)),S.alphaTest>0&&(x.alphaTest.value=S.alphaTest)}function u(x,S){x.diffuse.value.copy(S.color),x.opacity.value=S.opacity,x.rotation.value=S.rotation,S.map&&(x.map.value=S.map,n(S.map,x.mapTransform)),S.alphaMap&&(x.alphaMap.value=S.alphaMap,n(S.alphaMap,x.alphaMapTransform)),S.alphaTest>0&&(x.alphaTest.value=S.alphaTest)}function d(x,S){x.specular.value.copy(S.specular),x.shininess.value=Math.max(S.shininess,1e-4)}function p(x,S){S.gradientMap&&(x.gradientMap.value=S.gradientMap)}function m(x,S){x.metalness.value=S.metalness,S.metalnessMap&&(x.metalnessMap.value=S.metalnessMap,n(S.metalnessMap,x.metalnessMapTransform)),x.roughness.value=S.roughness,S.roughnessMap&&(x.roughnessMap.value=S.roughnessMap,n(S.roughnessMap,x.roughnessMapTransform)),S.envMap&&(x.envMapIntensity.value=S.envMapIntensity)}function _(x,S,T){x.ior.value=S.ior,S.diffuseRoughness>0&&(x.diffuseRoughness.value=S.diffuseRoughness,S.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=S.diffuseRoughnessMap,n(S.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),S.sheen>0&&(x.sheenColor.value.copy(S.sheenColor).multiplyScalar(S.sheen),x.sheenRoughness.value=S.sheenRoughness,S.sheenColorMap&&(x.sheenColorMap.value=S.sheenColorMap,n(S.sheenColorMap,x.sheenColorMapTransform)),S.sheenRoughnessMap&&(x.sheenRoughnessMap.value=S.sheenRoughnessMap,n(S.sheenRoughnessMap,x.sheenRoughnessMapTransform))),S.clearcoat>0&&(x.clearcoat.value=S.clearcoat,x.clearcoatRoughness.value=S.clearcoatRoughness,S.clearcoatMap&&(x.clearcoatMap.value=S.clearcoatMap,n(S.clearcoatMap,x.clearcoatMapTransform)),S.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=S.clearcoatRoughnessMap,n(S.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),S.clearcoatNormalMap&&(x.clearcoatNormalMap.value=S.clearcoatNormalMap,n(S.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(S.clearcoatNormalScale),S.side===xn&&x.clearcoatNormalScale.value.negate())),S.dispersion>0&&(x.dispersion.value=S.dispersion),S.retroreflectivity>0&&(x.retroreflectivity.value=S.retroreflectivity),S.iridescence>0&&(x.iridescence.value=S.iridescence,x.iridescenceIOR.value=S.iridescenceIOR,x.iridescenceThicknessMinimum.value=S.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=S.iridescenceThicknessMaximum,S.iridescenceMap&&(x.iridescenceMap.value=S.iridescenceMap,n(S.iridescenceMap,x.iridescenceMapTransform)),S.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=S.iridescenceThicknessMap,n(S.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),S.transmission>0&&(x.transmission.value=S.transmission,x.transmissionSamplerMap.value=T.texture,x.transmissionSamplerSize.value.set(T.width,T.height),S.transmissionMap&&(x.transmissionMap.value=S.transmissionMap,n(S.transmissionMap,x.transmissionMapTransform)),x.thickness.value=S.thickness,S.thicknessMap&&(x.thicknessMap.value=S.thicknessMap,n(S.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=S.attenuationDistance,x.attenuationColor.value.copy(S.attenuationColor)),S.anisotropy>0&&(x.anisotropyVector.value.set(S.anisotropy*Math.cos(S.anisotropyRotation),S.anisotropy*Math.sin(S.anisotropyRotation)),S.anisotropyMap&&(x.anisotropyMap.value=S.anisotropyMap,n(S.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=S.specularIntensity,x.specularColor.value.copy(S.specularColor),S.specularColorMap&&(x.specularColorMap.value=S.specularColorMap,n(S.specularColorMap,x.specularColorMapTransform)),S.specularIntensityMap&&(x.specularIntensityMap.value=S.specularIntensityMap,n(S.specularIntensityMap,x.specularIntensityMapTransform))}function y(x,S){S.matcap&&(x.matcap.value=S.matcap)}function b(x,S){let T=t.get(S).light;x.referencePosition.value.setFromMatrixPosition(T.matrixWorld),x.nearDistance.value=T.shadow.camera.near,x.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function rv(e,t,n,i){let s={},r={};function a(T,E){let I=E.program;i.uniformBlockBinding(T,I,s[T.id])}function c(T,E){let I=s[T.id];I===void 0&&(y(T),I=h(T),s[T.id]=I,T.addEventListener("dispose",x));let D=E.program;i.updateUBOMapping(T,D);let P=t.render.frame;r[T.id]!==P&&(u(T),r[T.id]=P)}function h(T){let E=e.createBuffer(),I=T.__size,D=T.usage;return e.bindBuffer(e.UNIFORM_BUFFER,E),e.bufferData(e.UNIFORM_BUFFER,I,D),e.bindBuffer(e.UNIFORM_BUFFER,null),E}function u(T){let E=s[T.id],I=T.uniforms,D=T.__cache;e.bindBuffer(e.UNIFORM_BUFFER,E);for(let P=0,M=I.length;P<M;P++){let w=I[P];if(Array.isArray(w))for(let B=0,F=w.length;B<F;B++)d(w[B],P,B,D);else d(w,P,0,D)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function d(T,E,I,D){if(m(T,E,I,D)===!0){let P=T.__offset,M=T.value;if(Array.isArray(M)){let w=0;for(let B=0;B<M.length;B++){let F=M[B],U=b(F,!0);p(F,T.__data,w),w+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else p(M,T.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,P,T.__data)}}function p(T,E,I){typeof T=="number"||typeof T=="boolean"?E[I]=T:T.isMatrix3?(E[I]=T.elements[0],E[I+1]=T.elements[1],E[I+2]=T.elements[2],E[I+3]=0,E[I+4]=T.elements[3],E[I+5]=T.elements[4],E[I+6]=T.elements[5],E[I+7]=0,E[I+8]=T.elements[6],E[I+9]=T.elements[7],E[I+10]=T.elements[8],E[I+11]=0):ArrayBuffer.isView(T)?E.set(T.subarray(0,E.length-I),I):T.toArray(E,I)}function m(T,E,I,D){let P=T.value,M=E+"_"+I;if(Array.isArray(P)){D[M]===void 0&&(D[M]=[]);let w=D[M],B=!1;for(let F=0;F<P.length;F++)_(P[F],w,F)===!0&&(B=!0);return B}return _(P,D,M)}function _(T,E,I){if(E[I]===void 0)return typeof T=="number"||typeof T=="boolean"?E[I]=T:ArrayBuffer.isView(T)?E[I]=T.slice():E[I]=T.clone(),!0;{let D=E[I];if(typeof T=="number"||typeof T=="boolean"){if(D!==T)return E[I]=T,!0}else{if(ArrayBuffer.isView(T))return!0;if(D.equals(T)===!1)return D.copy(T),!0}}return!1}function y(T){let E=T.uniforms,I=0,D=16;for(let M=0,w=E.length;M<w;M++){let B=Array.isArray(E[M])?E[M]:[E[M]];for(let F=0,U=B.length;F<U;F++){let Y=B[F],z=Array.isArray(Y.value)?Y.value:[Y.value],q=Array.isArray(E[M])||Array.isArray(Y.value),Z=I;for(let $=0,ht=z.length;$<ht;$++){let it=z[$],ot=b(it,q),vt=I%D,Ct=vt%ot.boundary,nt=vt+Ct;I+=Ct,nt!==0&&D-nt<ot.storage&&(I+=D-nt),$===0&&(Z=I),I+=ot.storage}let Q=Y.type==="int"?Int32Array:Y.type==="uint"?Uint32Array:Float32Array;Y.__data=new Q((I-Z)/Float32Array.BYTES_PER_ELEMENT),Y.__offset=Z}}let P=I%D;return P>0&&(I+=D-P),T.__size=I,T.__cache={},this}function b(T,E){let I={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(I.boundary=4,I.storage=4):T.isVector2?(I.boundary=8,I.storage=8):T.isVector3||T.isColor?(I.boundary=16,I.storage=12):T.isVector4?(I.boundary=16,I.storage=16):T.isMatrix3?(I.boundary=16,I.storage=48):T.isMatrix4?(I.boundary=16,I.storage=64):T.isTexture?Se("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(T)?(I.boundary=16,I.storage=T.byteLength):Se("WebGLRenderer: Unsupported uniform value type.",T),E===!0&&(I.boundary=16,I.storage=Math.ceil(I.storage/16)*16),I}function x(T){let E=T.target;E.removeEventListener("dispose",x),e.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function S(){for(let T in s)e.deleteBuffer(s[T]);s={},r={}}return{bind:a,update:c,dispose:S}}var ov=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ti=null;function av(){return Ti===null&&(Ti=new ho(ov,16,16,fs,Zn),Ti.name="DFG_LUT",Ti.minFilter=Cn,Ti.magFilter=Cn,Ti.wrapS=pi,Ti.wrapT=pi,Ti.generateMipmaps=!1,Ti.needsUpdate=!0),Ti}var fc=class{constructor(t={}){let{canvas:n=id(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:c=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:u=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:m=!1,outputBufferType:_=Fn}=t;this.isWebGLRenderer=!0;let y;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=i.getContextAttributes().alpha}else y=a;let b=_,x=new Set([Il,Cl,Pl]),S=new Set([Fn,hi,Lr,Fs,wl,Al]),T=new Uint32Array(4),E=new Int32Array(4),I={textures:[],min:[],max:[],resolution:[],intensity:[]},D=null,P=null,M=[],w=[],B=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let F=this,U=!1,Y=null,z=null,q=null,Z=null;this._outputColorSpace=un;let Q=0,$=0,ht=null,it=-1,ot=null,vt=new Je,Ct=new Je,nt=null,J=new Te(0),yt=0,Et=n.width,Xt=n.height,At=1,zt=null,ne=null,Ut=new Je(0,0,Et,Xt),Zt=new Je(0,0,Et,Xt),Jt=!1,ut=new rs,lt=new el,gt=!1,Wt=!1,Tt=new He,se=new W,qt=new Je,me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ge=!1;function be(){return ht===null?At:1}let O=i;function Mt(N,K){return n.getContext(N,K)}let X,j,et,kt,St,Gt,R,C,tt,xt,ft,Bt,Nt,mt,dt,Vt,ie,V,_t,Lt,Yt,$t,Kt;try{let N={alpha:!0,depth:s,stencil:r,antialias:c,premultipliedAlpha:h,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:p};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"188"}`),n.addEventListener("webglcontextlost",Ee,!1),n.addEventListener("webglcontextrestored",oe,!1),n.addEventListener("webglcontextcreationerror",k,!1),O===null){let K="webgl2";if(O=Mt(K,N),O===null)throw Mt(K)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}pe()}catch(N){throw n.removeEventListener("webglcontextlost",Ee,!1),n.removeEventListener("webglcontextrestored",oe,!1),n.removeEventListener("webglcontextcreationerror",k,!1),xe("WebGLRenderer: "+N.message),N}function pe(){X=new yy(O),X.init(),Yt=new tv(O,X),j=new ay(O,X,t,Yt),et=new jx(O,X),j.reversedDepthBuffer&&m&&et.buffers.depth.setReversed(!0),z=O.createFramebuffer(),q=O.createFramebuffer(),Z=O.createFramebuffer(),kt=new My(O),St=new Ux,Gt=new Qx(O,X,et,St,j,Yt,kt),R=new _y(F),C=new v0(O),$t=new ry(O,C),tt=new xy(O,C,kt,$t),xt=new by(O,tt,C,$t,kt),V=new Sy(O,j,Gt),dt=new ly(St),ft=new Bx(F,R,X,j,$t,dt),Bt=new sv(F,St),Nt=new zx,mt=new Yx(X),ie=new sy(F,R,et,xt,y,h),Vt=new Kx(F,xt,j),Kt=new rv(O,kt,j,et),_t=new oy(O,X,kt),Lt=new vy(O,X,kt),kt.programs=ft.programs,F.capabilities=j,F.extensions=X,F.properties=St,F.renderLists=Nt,F.shadowMap=Vt,F.state=et,F.info=kt}b!==Fn&&(B=new wy(b,n.width,n.height,c,s,r));let Ft=new gu(F,O);this.xr=Ft,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let N=X.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){let N=X.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return At},this.setPixelRatio=function(N){N===void 0||N===At||(At=N,this.setSize(Et,Xt,!1))},this.getSize=function(N){return N.set(Et,Xt)},this.setSize=function(N,K,pt=!0){if(Ft.isPresenting){Se("WebGLRenderer: Can't change size while VR device is presenting.");return}Et=N,Xt=K,n.width=Math.floor(N*At),n.height=Math.floor(K*At),pt===!0&&(n.style.width=N+"px",n.style.height=K+"px"),B!==null&&B.setSize(n.width,n.height),this.setViewport(0,0,N,K)},this.getDrawingBufferSize=function(N){return N.set(Et*At,Xt*At).floor()},this.setDrawingBufferSize=function(N,K,pt){Et=N,Xt=K,At=pt,n.width=Math.floor(N*pt),n.height=Math.floor(K*pt),B!==null&&B.setSize(n.width,n.height),this.setViewport(0,0,N,K)},this.setEffects=function(N){if(b===Fn){xe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(N){for(let K=0;K<N.length;K++)if(N[K].isOutputPass===!0){Se("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}B.setEffects(N||[])},this.getCurrentViewport=function(N){return N.copy(vt)},this.getViewport=function(N){return N.copy(Ut)},this.setViewport=function(N,K,pt,at){N.isVector4?Ut.set(N.x,N.y,N.z,N.w):Ut.set(N,K,pt,at),et.viewport(vt.copy(Ut).multiplyScalar(be()).round())},this.getScissor=function(N){return N.copy(Zt)},this.setScissor=function(N,K,pt,at){N.isVector4?Zt.set(N.x,N.y,N.z,N.w):Zt.set(N,K,pt,at),et.scissor(Ct.copy(Zt).multiplyScalar(be()).round())},this.getScissorTest=function(){return Jt},this.setScissorTest=function(N){et.setScissorTest(Jt=N)},this.setOpaqueSort=function(N){zt=N},this.setTransparentSort=function(N){ne=N},this.getClearColor=function(N){return N.copy(ie.getClearColor())},this.setClearColor=function(){ie.setClearColor(...arguments)},this.getClearAlpha=function(){return ie.getClearAlpha()},this.setClearAlpha=function(){ie.setClearAlpha(...arguments)},this.clear=function(N=!0,K=!0,pt=!0){let at=0;if(N){let rt=!1;if(ht!==null){let jt=ht.texture.format;rt=x.has(jt)}if(rt){let jt=ht.texture.type,ae=S.has(jt),Qt=ie.getClearColor(),It=ie.getClearAlpha(),de=Qt.r,ve=Qt.g,Fe=Qt.b;ae?(T[0]=de,T[1]=ve,T[2]=Fe,T[3]=It,O.clearBufferuiv(O.COLOR,0,T)):(E[0]=de,E[1]=ve,E[2]=Fe,E[3]=It,O.clearBufferiv(O.COLOR,0,E))}else at|=O.COLOR_BUFFER_BIT}K&&(at|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),pt&&(at|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),at!==0&&O.clear(at)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(N){N.setRenderer(this),Y=N},this.dispose=function(){n.removeEventListener("webglcontextlost",Ee,!1),n.removeEventListener("webglcontextrestored",oe,!1),n.removeEventListener("webglcontextcreationerror",k,!1),B!==null&&B.dispose(),ie.dispose(),Nt.dispose(),mt.dispose(),Gt.dispose(),St.dispose(),R.dispose(),xt.dispose(),tt.dispose(),$t.dispose(),Kt.dispose(),ft.dispose(),Ft.dispose(),Ft.removeEventListener("sessionstart",_e),Ft.removeEventListener("sessionend",De),Ue.stop()};function Ee(N){N.preventDefault(),jh("WebGLRenderer: Context Lost."),U=!0}function oe(){jh("WebGLRenderer: Context Restored."),U=!1;let N=kt.autoReset,K=Vt.enabled,pt=Vt.autoUpdate,at=Vt.needsUpdate,rt=Vt.type;pe(),kt.autoReset=N,Vt.enabled=K,Vt.autoUpdate=pt,Vt.needsUpdate=at,Vt.type=rt}function k(N){xe("WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function st(N){let K=N.target;K.removeEventListener("dispose",st),bt(K)}function bt(N){Ot(N),St.remove(N)}function Ot(N){let K=St.get(N).programs;K!==void 0&&(K.forEach(function(pt){ft.releaseProgram(pt)}),(N.isShaderMaterial||N.isNodeMaterial)&&ft.releaseShaderCache(N))}this.renderBufferDirect=function(N,K,pt,at,rt,jt){K===null&&(K=me);let ae=rt.isMesh&&rt.matrixWorld.determinantAffine()<0,Qt=Vc(N,K,pt,at,rt);et.setMaterial(at,ae);let It=pt.index,de=1;if(at.wireframe===!0){if(It=tt.getWireframeAttribute(pt),It===void 0)return;de=2}let ve=pt.drawRange,Fe=pt.attributes.position,ce=ve.start*de,Re=(ve.start+ve.count)*de;jt!==null&&(ce=Math.max(ce,jt.start*de),Re=Math.min(Re,(jt.start+jt.count)*de)),It!==null?(ce=Math.max(ce,0),Re=Math.min(Re,It.count)):Fe!=null&&(ce=Math.max(ce,0),Re=Math.min(Re,Fe.count));let o=Re-ce;if(o<0||o===1/0)return;$t.setup(rt,at,Qt,pt,It);let l,f=_t;if(It!==null&&(l=C.get(It),f=Lt,f.setIndex(l)),rt.isMesh)at.wireframe===!0?(et.setLineWidth(at.wireframeLinewidth*be()),f.setMode(O.LINES)):f.setMode(O.TRIANGLES);else if(rt.isLine){let g=at.linewidth;g===void 0&&(g=1),et.setLineWidth(g*be()),rt.isLineSegments?f.setMode(O.LINES):rt.isLineLoop?f.setMode(O.LINE_LOOP):f.setMode(O.LINE_STRIP)}else rt.isPoints?f.setMode(O.POINTS):rt.isSprite&&f.setMode(O.TRIANGLES);if(rt.isBatchedMesh)if(X.get("WEBGL_multi_draw"))f.renderMultiDraw(rt._multiDrawStarts,rt._multiDrawCounts,rt._multiDrawCount);else{let g=rt._multiDrawStarts,v=rt._multiDrawCounts,A=rt._multiDrawCount,L=It?C.get(It).bytesPerElement:1,H=St.get(at).currentProgram.getUniforms();for(let G=0;G<A;G++)H.setValue(O,"_gl_DrawID",G),f.render(g[G]/L,v[G])}else if(rt.isInstancedMesh)f.renderInstances(ce,o,rt.count);else if(pt.isInstancedBufferGeometry){let g=pt._maxInstanceCount!==void 0?pt._maxInstanceCount:1/0,v=Math.min(pt.instanceCount,g);f.renderInstances(ce,o,v)}else f.render(ce,o)};function Ht(N,K,pt,at){Y!==null&&N.isNodeMaterial&&Y.setObject(at,N),gt===!0&&dt.setState(N,pt,!1),N.transparent===!0&&N.side===vn&&N.forceSinglePass===!1?(N.side=xn,N.needsUpdate=!0,nn(N,K,at),N.side=Mi,N.needsUpdate=!0,nn(N,K,at),N.side=vn):nn(N,K,at)}this.compile=function(N,K,pt=null){pt===null&&(pt=N),Y!==null&&Y.renderStart(N,K,pt),P=mt.get(pt),P.init(K),w.push(P),pt.traverseVisible(function(rt){rt.isLight&&rt.layers.test(K.layers)&&(P.pushLight(rt),rt.castShadow&&P.pushShadow(rt))}),N!==pt&&N.traverseVisible(function(rt){rt.isLight&&rt.layers.test(K.layers)&&(P.pushLight(rt),rt.castShadow&&P.pushShadow(rt))}),P.setupLights(),Y!==null&&Y.updateLights(P.state.lightsArray),Wt=this.localClippingEnabled,gt=dt.init(this.clippingPlanes,Wt),gt===!0&&dt.setGlobalState(this.clippingPlanes,K),Y!==null&&Vt.render(P.state.shadowsArray,pt,K);let at=new Set;return N.traverse(function(rt){if(!(rt.isMesh||rt.isPoints||rt.isLine||rt.isSprite))return;let jt=rt.material;if(jt)if(Array.isArray(jt))for(let ae=0;ae<jt.length;ae++){let Qt=jt[ae];Ht(Qt,pt,K,rt),at.add(Qt)}else Ht(jt,pt,K,rt),at.add(jt)}),P=w.pop(),Y!==null&&Y.renderEnd(),at},this.compileAsync=function(N,K,pt=null){let at=this.compile(N,K,pt);return new Promise(rt=>{function jt(){if(at.forEach(function(ae){let It=St.get(ae).currentProgram;(It===void 0||It.isReady())&&at.delete(ae)}),at.size===0){rt(N);return}setTimeout(jt,10)}X.get("KHR_parallel_shader_compile")!==null?jt():setTimeout(jt,10)})};let te=null;function fe(N){te&&te(N)}function _e(){Ue.stop()}function De(){Ue.start()}let Ue=new Ud;Ue.setAnimationLoop(fe),typeof self<"u"&&Ue.setContext(self),this.setAnimationLoop=function(N){te=N,Ft.setAnimationLoop(N),N===null?Ue.stop():Ue.start()},Ft.addEventListener("sessionstart",_e),Ft.addEventListener("sessionend",De),this.render=function(N,K){if(K!==void 0&&K.isCamera!==!0){xe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;Y!==null&&Y.renderStart(N,K);let pt=Ft.enabled===!0&&Ft.isPresenting===!0,at=B!==null&&(ht===null||pt)&&B.begin(F,ht);if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),Ft.enabled===!0&&Ft.isPresenting===!0&&(B===null||B.isCompositing()===!1)&&(Ft.cameraAutoUpdate===!0&&Ft.updateCamera(K),K=Ft.getCamera()),N.isScene===!0&&N.onBeforeRender(F,N,K,ht),P=mt.get(N,w.length),P.init(K),P.state.textureUnits=Gt.getTextureUnits(),w.push(P),Tt.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),K.isArrayCamera?lt.setFromArrayCamera(K):ut.setFromProjectionMatrix(Tt,Kn,K.reversedDepth),Wt=this.localClippingEnabled,gt=dt.init(this.clippingPlanes,Wt),D=Nt.get(N,M.length),D.init(),M.push(D),this.info.render.frame++,Ft.enabled===!0&&Ft.isPresenting===!0){let ae=F.xr.getDepthSensingMesh();ae!==null&&ke(ae,K,-1/0,F.sortObjects)}ke(N,K,0,F.sortObjects),D.finish(),Y!==null&&Y.updateLights(P.state.lightsArray),F.sortObjects===!0&&D.sort(zt,ne),ge=Ft.enabled===!1||Ft.isPresenting===!1||Ft.hasDepthSensing()===!1,ge&&ie.addToRenderList(D,N),this.info.autoReset===!0&&this.info.reset(),gt===!0&&dt.beginShadows();let rt=P.state.shadowsArray;if(Vt.render(rt,N,K),gt===!0&&dt.endShadows(),(at&&B.hasRenderPass())===!1){let ae=D.opaque,Qt=D.transmissive;if(P.setupLights(),K.isArrayCamera){let It=K.cameras;if(Qt.length>0)for(let de=0,ve=It.length;de<ve;de++){let Fe=It[de];ei(ae,Qt,N,Fe)}ge&&ie.render(N);for(let de=0,ve=It.length;de<ve;de++){let Fe=It[de];en(D,N,Fe,Fe.viewport)}}else Qt.length>0&&ei(ae,Qt,N,K),ge&&ie.render(N),en(D,N,K)}ht!==null&&$===0&&(Gt.updateMultisampleRenderTarget(ht),Gt.updateRenderTargetMipmap(ht)),at&&B.end(F),N.isScene===!0&&N.onAfterRender(F,N,K),$t.resetDefaultState(),it=-1,ot=null,w.pop(),w.length>0?(P=w[w.length-1],Gt.setTextureUnits(P.state.textureUnits),gt===!0&&dt.setGlobalState(F.clippingPlanes,P.state.camera)):P=null,M.pop(),M.length>0?D=M[M.length-1]:D=null,Y!==null&&Y.renderEnd()};function ke(N,K,pt,at){if(N.visible===!1)return;if(N.layers.test(K.layers)){if(N.isGroup)pt=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(K);else if(N.isLight)P.pushLight(N),N.castShadow&&P.pushShadow(N);else if(N.isSprite){let ae=K.isArrayCamera?lt:ut;if(!N.frustumCulled||N.intersectsFrustum(ae)){at&&qt.setFromMatrixPosition(N.matrixWorld).applyMatrix4(Tt);let Qt=xt.update(N),It=N.material;It.visible&&D.push(N,Qt,It,pt,qt.z,null,K)}}else if(N.isMesh||N.isLine||N.isPoints){let ae=K.isArrayCamera?lt:ut;if(!N.frustumCulled||N.intersectsFrustum(ae)){let Qt=xt.update(N),It=N.material;if(at&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),qt.copy(N.boundingSphere.center)):(Qt.boundingSphere===null&&Qt.computeBoundingSphere(),qt.copy(Qt.boundingSphere.center)),qt.applyMatrix4(N.matrixWorld).applyMatrix4(Tt)),Array.isArray(It)){let de=Qt.groups;for(let ve=0,Fe=de.length;ve<Fe;ve++){let ce=de[ve],Re=It[ce.materialIndex];Re&&Re.visible&&D.push(N,Qt,Re,pt,qt.z,ce,K)}}else It.visible&&D.push(N,Qt,It,pt,qt.z,null,K)}}}let jt=N.children;for(let ae=0,Qt=jt.length;ae<Qt;ae++)ke(jt[ae],K,pt,at)}function en(N,K,pt,at){let{opaque:rt,transmissive:jt,transparent:ae}=N;P.setupLightsView(pt),gt===!0&&dt.setGlobalState(F.clippingPlanes,pt),at&&et.viewport(vt.copy(at)),rt.length>0&&ni(rt,K,pt),jt.length>0&&ni(jt,K,pt),ae.length>0&&ni(ae,K,pt),et.buffers.depth.setTest(!0),et.buffers.depth.setMask(!0),et.buffers.color.setMask(!0),et.setPolygonOffset(!1)}function ei(N,K,pt,at){if((pt.isScene===!0?pt.overrideMaterial:null)!==null)return;if(P.state.transmissionRenderTarget[at.id]===void 0){let ce=X.has("EXT_color_buffer_half_float")||X.has("EXT_color_buffer_float");P.state.transmissionRenderTarget[at.id]=new yn(1,1,{generateMipmaps:!0,type:ce?Zn:Fn,minFilter:Ns,samples:Math.max(4,j.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Be.workingColorSpace})}let jt=P.state.transmissionRenderTarget[at.id],ae=at.viewport||vt;jt.setSize(ae.z*F.transmissionResolutionScale,ae.w*F.transmissionResolutionScale);let Qt=F.getRenderTarget(),It=F.getActiveCubeFace(),de=F.getActiveMipmapLevel();F.setRenderTarget(jt),F.getClearColor(J),yt=F.getClearAlpha(),yt<1&&F.setClearColor(16777215,.5),F.clear(),ge&&ie.render(pt);let ve=F.toneMapping;F.toneMapping=Si;let Fe=at.viewport;if(at.viewport!==void 0&&(at.viewport=void 0),P.setupLightsView(at),gt===!0&&dt.setGlobalState(F.clippingPlanes,at),ni(N,pt,at),Gt.updateMultisampleRenderTarget(jt),Gt.updateRenderTargetMipmap(jt),X.has("WEBGL_multisampled_render_to_texture")===!1){let ce=!1;for(let Re=0,o=K.length;Re<o;Re++){let l=K[Re],{object:f,geometry:g,material:v,group:A}=l;if(v.side===vn&&f.layers.test(at.layers)){let L=v.side;v.side=xn,v.needsUpdate=!0,Jn(f,pt,at,g,v,A),v.side=L,v.needsUpdate=!0,ce=!0}}ce===!0&&(Gt.updateMultisampleRenderTarget(jt),Gt.updateRenderTargetMipmap(jt))}F.setRenderTarget(Qt,It,de),F.setClearColor(J,yt),Fe!==void 0&&(at.viewport=Fe),F.toneMapping=ve}function ni(N,K,pt){let at=K.isScene===!0?K.overrideMaterial:null;for(let rt=0,jt=N.length;rt<jt;rt++){let ae=N[rt],{object:Qt,geometry:It,group:de}=ae,ve=ae.material;ve.allowOverride===!0&&at!==null&&(ve=at),Qt.layers.test(pt.layers)&&Jn(Qt,K,pt,It,ve,de)}}function Jn(N,K,pt,at,rt,jt){Y!==null&&rt.isNodeMaterial&&Y.setObject(N,rt),N.onBeforeRender(F,K,pt,at,rt,jt),N.modelViewMatrix.multiplyMatrices(pt.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),rt.onBeforeRender(F,K,pt,at,N,jt),rt.transparent===!0&&rt.side===vn&&rt.forceSinglePass===!1?(rt.side=xn,rt.needsUpdate=!0,F.renderBufferDirect(pt,K,at,rt,N,jt),rt.side=Mi,rt.needsUpdate=!0,F.renderBufferDirect(pt,K,at,rt,N,jt),rt.side=vn):F.renderBufferDirect(pt,K,at,rt,N,jt),N.onAfterRender(F,K,pt,at,rt,jt)}function $e(N){let K=0;for(let pt of N)pt.texture!==null&&K++;return K}function nn(N,K,pt){K.isScene!==!0&&(K=me);let at=St.get(N),rt=P.state.lights,jt=P.state.shadowsArray,ae=rt.state.version,Qt=ft.getParameters(N,rt.state,jt,K,pt,P.state.lightProbeGridArray),It=ft.getProgramCacheKey(Qt),de=at.programs;at.environment=N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial?K.environment:null,at.fog=K.fog;let ve=N.isMeshStandardMaterial||N.isMeshLambertMaterial&&!N.envMap||N.isMeshPhongMaterial&&!N.envMap;at.envMap=R.get(N.envMap||at.environment,ve),at.envMapRotation=at.environment!==null&&N.envMap===null?K.environmentRotation:N.envMapRotation,de===void 0&&(N.addEventListener("dispose",st),de=new Map,at.programs=de,at.programVariants=new Map);let Fe=de.get(It);if(Fe!==void 0){if(at.currentProgram===Fe&&at.lightsStateVersion===ae)return ca(N,Qt),Fe}else Qt.uniforms=ft.getUniforms(N),Y!==null&&N.isNodeMaterial&&Y.build(N,pt,Qt),N.onBeforeCompile(Qt,F),Fe=ft.acquireProgram(Qt,It),de.set(It,Fe),at.uniforms=Qt.uniforms;let ce=at.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(ce.clippingPlanes=dt.uniform),ca(N,Qt),at.needsLights=Xc(N),at.lightsStateVersion=ae,at.needsLights&&(ce.ambientLightColor.value=rt.state.ambient,ce.sunLights.value=rt.state.sun,ce.sunLightShadows.value=rt.state.sunShadow,ce.directionalLights.value=rt.state.directional,ce.directionalLightShadows.value=rt.state.directionalShadow,ce.spotLights.value=rt.state.spot,ce.spotLightShadows.value=rt.state.spotShadow,ce.rectAreaLights.value=rt.state.rectArea,ce.ltc_1.value=rt.state.rectAreaLTC1,ce.ltc_2.value=rt.state.rectAreaLTC2,ce.pointLights.value=rt.state.point,ce.pointLightShadows.value=rt.state.pointShadow,ce.hemisphereLights.value=rt.state.hemi,ce.sunShadowMatrix.value=rt.state.sunShadowMatrix,ce.sunShadowCascade.value=rt.state.sunShadowCascade,ce.directionalShadowMatrix.value=rt.state.directionalShadowMatrix,ce.spotLightMatrix.value=rt.state.spotLightMatrix,ce.spotLightMap.value=rt.state.spotLightMap,ce.pointShadowMatrix.value=rt.state.pointShadowMatrix),at.numLightProbeGrids=$e(P.state.lightProbeGridArray),at.currentProgram=Fe,at.uniformsList=null,Fe}function $s(N,K,pt,at,rt){let jt=St.get(N),ae=jt.currentProgram.id+","+at+","+rt,Qt=jt.programVariants.get(ae);return Qt===void 0?(Qt=nn(N,K,pt),jt.programVariants.set(ae,Qt)):(jt.currentProgram=Qt,jt.uniformsList=null,jt.outputColorSpace=at,jt.toneMapping=rt),Qt}function Li(N){if(N.uniformsList===null){let K=N.currentProgram.getUniforms();N.uniformsList=Dr.seqWithValue(K.seq,N.uniforms)}return N.uniformsList}function ca(N,K){let pt=St.get(N);pt.outputColorSpace=K.outputColorSpace,pt.batching=K.batching,pt.batchingColor=K.batchingColor,pt.instancing=K.instancing,pt.instancingColor=K.instancingColor,pt.instancingMorph=K.instancingMorph,pt.skinning=K.skinning,pt.morphTargets=K.morphTargets,pt.morphNormals=K.morphNormals,pt.morphColors=K.morphColors,pt.morphTargetsCount=K.morphTargetsCount,pt.numClippingPlanes=K.numClippingPlanes,pt.numIntersection=K.numClipIntersection,pt.vertexAlphas=K.vertexAlphas,pt.vertexTangents=K.vertexTangents,pt.toneMapping=K.toneMapping}function Vc(N,K,pt,at,rt){K.isScene!==!0&&(K=me),Gt.resetTextureUnits();let jt=K.fog,ae=at.isMeshStandardMaterial||at.isMeshLambertMaterial||at.isMeshPhongMaterial?K.environment:null,Qt=ht===null?F.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:Be.workingColorSpace,It=at.isMeshStandardMaterial||at.isMeshLambertMaterial&&!at.envMap||at.isMeshPhongMaterial&&!at.envMap,de=R.get(at.envMap||ae,It),ve=at.vertexColors===!0&&!!pt.attributes.color&&pt.attributes.color.itemSize===4,Fe=!!pt.attributes.tangent&&(!!at.normalMap||at.anisotropy>0),ce=!!pt.morphAttributes.position,Re=!!pt.morphAttributes.normal,o=!!pt.morphAttributes.color,l=Si;at.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(l=F.toneMapping);let f=pt.morphAttributes.position||pt.morphAttributes.normal||pt.morphAttributes.color,g=f!==void 0?f.length:0,v=St.get(at),A=P.state.lights;if(gt===!0&&(Wt===!0||N!==ot)){let le=N===ot&&at.id===it;dt.setState(at,N,le)}let L=!1,H=!1;at.version===v.__version?v.needsLights&&v.lightsStateVersion!==A.state.version||rt.isBatchedMesh&&v.batching===!1||!rt.isBatchedMesh&&v.batching===!0||rt.isBatchedMesh&&v.batchingColor===!0&&rt._colorsTexture===null||rt.isBatchedMesh&&v.batchingColor===!1&&rt._colorsTexture!==null||rt.isInstancedMesh&&v.instancing===!1||!rt.isInstancedMesh&&v.instancing===!0||rt.isSkinnedMesh&&v.skinning===!1||!rt.isSkinnedMesh&&v.skinning===!0||rt.isInstancedMesh&&v.instancingColor===!0&&rt.instanceColor===null||rt.isInstancedMesh&&v.instancingColor===!1&&rt.instanceColor!==null||rt.isInstancedMesh&&v.instancingMorph===!0&&rt.morphTexture===null||rt.isInstancedMesh&&v.instancingMorph===!1&&rt.morphTexture!==null||v.envMap!==de||at.fog===!0&&v.fog!==jt||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==dt.numPlanes||v.numIntersection!==dt.numIntersection)||v.vertexAlphas!==ve||v.vertexTangents!==Fe||v.morphTargets!==ce||v.morphNormals!==Re||v.morphColors!==o||v.morphTargetsCount!==g||v.numLightProbeGrids!==$e(P.state.lightProbeGridArray)?L=!0:(v.outputColorSpace!==Qt||v.toneMapping!==l)&&(H=!0):(L=!0,v.__version=at.version);let G=v.currentProgram;(L===!0||H===!0)&&(G=H===!0?$s(at,K,rt,Qt,l):nn(at,K,rt),Y&&at.isNodeMaterial&&Y.onUpdateProgram(at,G,v));let ct=!1,Dt=!1,wt=!1,Rt=G.getUniforms(),re=v.uniforms;if(et.useProgram(G.program)&&(ct=!0,Dt=!0,wt=!0),at.id!==it&&(it=at.id,Dt=!0),ct||ot!==N){et.buffers.depth.getReversed()&&N.reversedDepth!==!0&&(N._reversedDepth=!0,N.updateProjectionMatrix()),Rt.setValue(O,"projectionMatrix",N.projectionMatrix),Rt.setValue(O,"viewMatrix",N.matrixWorldInverse);let Ae=Rt.map.cameraPosition;Ae!==void 0&&Ae.setValue(O,se.setFromMatrixPosition(N.matrixWorld)),j.logarithmicDepthBuffer&&Rt.setValue(O,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(at.isMeshPhongMaterial||at.isMeshToonMaterial||at.isMeshLambertMaterial||at.isMeshBasicMaterial||at.isMeshStandardMaterial||at.isShaderMaterial)&&Rt.setValue(O,"isOrthographic",N.isOrthographicCamera===!0),ot!==N&&(ot=N,Dt=!0,wt=!0)}if(v.needsLights&&(A.state.sunShadowMap.length>0&&Rt.setValue(O,"sunShadowMap",A.state.sunShadowMap,Gt),A.state.directionalShadowMap.length>0&&Rt.setValue(O,"directionalShadowMap",A.state.directionalShadowMap,Gt),A.state.spotShadowMap.length>0&&Rt.setValue(O,"spotShadowMap",A.state.spotShadowMap,Gt),A.state.pointShadowMap.length>0&&Rt.setValue(O,"pointShadowMap",A.state.pointShadowMap,Gt)),rt.isSkinnedMesh){Rt.setOptional(O,rt,"bindMatrix"),Rt.setOptional(O,rt,"bindMatrixInverse");let le=rt.skeleton;le&&(le.boneTexture===null&&le.computeBoneTexture(),Rt.setValue(O,"boneTexture",le.boneTexture,Gt))}rt.isBatchedMesh&&(Rt.setOptional(O,rt,"batchingTexture"),Rt.setValue(O,"batchingTexture",rt._matricesTexture,Gt),Rt.setOptional(O,rt,"batchingIdTexture"),Rt.setValue(O,"batchingIdTexture",rt._indirectTexture,Gt),Rt.setOptional(O,rt,"batchingColorTexture"),rt._colorsTexture!==null&&Rt.setValue(O,"batchingColorTexture",rt._colorsTexture,Gt));let Me=pt.morphAttributes;if((Me.position!==void 0||Me.normal!==void 0||Me.color!==void 0)&&V.update(rt,pt,G),(Dt||v.receiveShadow!==rt.receiveShadow)&&(v.receiveShadow=rt.receiveShadow,Rt.setValue(O,"receiveShadow",rt.receiveShadow)),(at.isMeshStandardMaterial||at.isMeshLambertMaterial||at.isMeshPhongMaterial)&&at.envMap===null&&K.environment!==null&&(re.envMapIntensity.value=K.environmentIntensity),re.dfgLUT!==void 0&&(re.dfgLUT.value=av()),Dt){if(Rt.setValue(O,"toneMappingExposure",F.toneMappingExposure),v.needsLights&&Hc(re,wt),jt&&at.fog===!0&&Bt.refreshFogUniforms(re,jt),Bt.refreshMaterialUniforms(re,at,At,Xt,P.state.transmissionRenderTarget[N.id]),v.needsLights&&v.numLightProbeGrids>0){let le=I,Ae=0;for(let Qe of P.state.lightProbeGridArray)Qe.texture!==null&&(le.textures[Ae]=Qe.texture,le.min[Ae]=Qe.boundingBox.min,le.max[Ae]=Qe.boundingBox.max,le.resolution[Ae]=Qe.resolution,le.intensity[Ae]=Qe.intensity,Ae++);for(let Qe in le)le[Qe].length=Ae;re.probesSH.value=le.textures,re.probesMin.value=le.min,re.probesMax.value=le.max,re.probesResolution.value=le.resolution,re.probesIntensity.value=le.intensity}Dr.upload(O,Li(v),re,Gt)}if(at.isShaderMaterial&&at.uniformsNeedUpdate===!0&&(Dr.upload(O,Li(v),re,Gt),at.uniformsNeedUpdate=!1),at.isSpriteMaterial&&Rt.setValue(O,"center",rt.center),Rt.setValue(O,"modelViewMatrix",rt.modelViewMatrix),Rt.setValue(O,"normalMatrix",rt.normalMatrix),Rt.setValue(O,"modelMatrix",rt.matrixWorld),at.uniformsGroups!==void 0){let le=at.uniformsGroups;for(let Ae=0,Qe=le.length;Ae<Qe;Ae++){let kn=le[Ae];Kt.update(kn,G),Kt.bind(kn,G)}}return G}function Hc(N,K){N.ambientLightColor.needsUpdate=K,N.sunLights.needsUpdate=K,N.sunLightShadows.needsUpdate=K,N.directionalLights.needsUpdate=K,N.directionalLightShadows.needsUpdate=K,N.pointLights.needsUpdate=K,N.pointLightShadows.needsUpdate=K,N.spotLights.needsUpdate=K,N.spotLightShadows.needsUpdate=K,N.rectAreaLights.needsUpdate=K,N.hemisphereLights.needsUpdate=K}function Xc(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return Q},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return ht},this.setRenderTargetTextures=function(N,K,pt){let at=St.get(N);at.__autoAllocateDepthBuffer=N.resolveDepthBuffer===!1,at.__autoAllocateDepthBuffer===!1&&(at.__useRenderToTexture=!1),St.get(N.texture).__webglTexture=K,St.get(N.depthTexture).__webglTexture=at.__autoAllocateDepthBuffer?void 0:pt,at.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(N,K){let pt=St.get(N);pt.__webglFramebuffer=K,pt.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(N,K=0,pt=0){ht=N,Q=K,$=pt;let at=null,rt=!1,jt=!1;if(N){let Qt=St.get(N);if(Qt.__useDefaultFramebuffer!==void 0){et.bindFramebuffer(O.FRAMEBUFFER,Qt.__webglFramebuffer),vt.copy(N.viewport),Ct.copy(N.scissor),nt=N.scissorTest,et.viewport(vt),et.scissor(Ct),et.setScissorTest(nt),it=-1;return}else if(Qt.__webglFramebuffer===void 0)Gt.setupRenderTarget(N);else if(Qt.__hasExternalTextures)Gt.rebindTextures(N,St.get(N.texture).__webglTexture,St.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){let ve=N.depthTexture;if(Qt.__boundDepthTexture!==ve){if(ve!==null&&St.has(ve)&&(N.width!==ve.image.width||N.height!==ve.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Gt.setupDepthRenderbuffer(N)}}let It=N.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(jt=!0);let de=St.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(de[K])?at=de[K][pt]:at=de[K],rt=!0):N.samples>0&&Gt.useMultisampledRTT(N)===!1?at=St.get(N).__webglMultisampledFramebuffer:Array.isArray(de)?at=de[pt]:at=de,vt.copy(N.viewport),Ct.copy(N.scissor),nt=N.scissorTest}else vt.copy(Ut).multiplyScalar(At).round(),Ct.copy(Zt).multiplyScalar(At).round(),nt=Jt;if(pt!==0&&(at=z),et.bindFramebuffer(O.FRAMEBUFFER,at)&&et.drawBuffers(N,at),et.viewport(vt),et.scissor(Ct),et.setScissorTest(nt),rt){let Qt=St.get(N.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+K,Qt.__webglTexture,pt)}else if(jt){let Qt=K;for(let It=0;It<N.textures.length;It++){let de=St.get(N.textures[It]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+It,de.__webglTexture,pt,Qt)}}else if(N!==null&&pt!==0){let Qt=St.get(N.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Qt.__webglTexture,pt)}it=-1};function ha(N){let K=St.get(N);return(K.__readFormat!==N.format||K.__readType!==N.type)&&(K.__readFormat=N.format,K.__readType=N.type,K.__formatReadable=j.textureFormatReadable(N.format),K.__typeReadable=j.textureTypeReadable(N.type)),K}this.readRenderTargetPixels=function(N,K,pt,at,rt,jt,ae,Qt=0){if(!(N&&N.isWebGLRenderTarget)){xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=St.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&ae!==void 0&&(It=It[ae]),Array.isArray(It)&&(It=It[0]),It){let de=et.getBoundFramebuffer(O.READ_FRAMEBUFFER);et.bindFramebuffer(O.READ_FRAMEBUFFER,It);try{let ve=N.textures[Qt],Fe=ve.format,ce=ve.type;N.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Qt);let Re=ha(ve);if(Re.__formatReadable===!1){xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Re.__typeReadable===!1){xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=N.width-at&&pt>=0&&pt<=N.height-rt&&O.readPixels(K,pt,at,rt,Yt.convert(Fe),Yt.convert(ce),jt)}finally{et.bindFramebuffer(O.READ_FRAMEBUFFER,de)}}},this.readRenderTargetPixelsAsync=async function(N,K,pt,at,rt,jt,ae,Qt=0){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=St.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&ae!==void 0&&(It=It[ae]),Array.isArray(It)&&(It=It[0]),It)if(K>=0&&K<=N.width-at&&pt>=0&&pt<=N.height-rt){let de=et.getBoundFramebuffer(O.READ_FRAMEBUFFER);et.bindFramebuffer(O.READ_FRAMEBUFFER,It);let ve=N.textures[Qt],Fe=ve.format,ce=ve.type;N.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Qt);let Re=ha(ve);if(Re.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Re.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let o=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,o),O.bufferData(O.PIXEL_PACK_BUFFER,jt.byteLength,O.STREAM_READ),O.readPixels(K,pt,at,rt,Yt.convert(Fe),Yt.convert(ce),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),et.bindFramebuffer(O.READ_FRAMEBUFFER,de);let l=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await rd(O,l,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,o),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,jt),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(o),O.deleteSync(l),jt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(N,K=null,pt=0){let at=Math.pow(2,-pt),rt=Math.floor(N.image.width*at),jt=Math.floor(N.image.height*at),ae=K!==null?K.x:0,Qt=K!==null?K.y:0;Gt.setTexture2D(N,0),et.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,pt,0,0,ae,Qt,rt,jt),et.unbindTexture()},this.copyTextureToTexture=function(N,K,pt=null,at=null,rt=0,jt=0){let ae,Qt,It,de,ve,Fe,ce,Re,o,l=N.isCompressedTexture?N.mipmaps[jt]:N.image;if(pt!==null)ae=pt.max.x-pt.min.x,Qt=pt.max.y-pt.min.y,It=pt.isBox3?pt.max.z-pt.min.z:1,de=pt.min.x,ve=pt.min.y,Fe=pt.isBox3?pt.min.z:0;else{let Rt=Math.pow(2,-rt);ae=Math.floor(N.width*Rt),Qt=Math.floor(N.height*Rt),N.isDataArrayTexture?It=l.depth:N.isData3DTexture?It=Math.floor(l.depth*Rt):It=1,de=0,ve=0,Fe=0}at!==null?(ce=at.x,Re=at.y,o=at.z):(ce=0,Re=0,o=0);let f=Yt.convert(K.format),g=Yt.convert(K.type),v;K.isData3DTexture?(Gt.setTexture3D(K,0),v=O.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(Gt.setTexture2DArray(K,0),v=O.TEXTURE_2D_ARRAY):(Gt.setTexture2D(K,0),v=O.TEXTURE_2D),et.activeTexture(O.TEXTURE0),et.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,K.flipY),et.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),et.pixelStorei(O.UNPACK_ALIGNMENT,K.unpackAlignment);let A=et.getParameter(O.UNPACK_ROW_LENGTH),L=et.getParameter(O.UNPACK_IMAGE_HEIGHT),H=et.getParameter(O.UNPACK_SKIP_PIXELS),G=et.getParameter(O.UNPACK_SKIP_ROWS),ct=et.getParameter(O.UNPACK_SKIP_IMAGES);et.pixelStorei(O.UNPACK_ROW_LENGTH,l.width),et.pixelStorei(O.UNPACK_IMAGE_HEIGHT,l.height),et.pixelStorei(O.UNPACK_SKIP_PIXELS,de),et.pixelStorei(O.UNPACK_SKIP_ROWS,ve),et.pixelStorei(O.UNPACK_SKIP_IMAGES,Fe);let Dt=N.isDataArrayTexture||N.isData3DTexture,wt=K.isDataArrayTexture||K.isData3DTexture;if(N.isDepthTexture){let Rt=St.get(N),re=St.get(K),Me=St.get(Rt.__renderTarget),le=St.get(re.__renderTarget);et.bindFramebuffer(O.READ_FRAMEBUFFER,Me.__webglFramebuffer),et.bindFramebuffer(O.DRAW_FRAMEBUFFER,le.__webglFramebuffer);for(let Ae=0;Ae<It;Ae++)Dt&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,St.get(N).__webglTexture,rt,Fe+Ae),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,St.get(K).__webglTexture,jt,o+Ae)),O.blitFramebuffer(de,ve,de+ae,ve+Qt,ce,Re,ce+ae,Re+Qt,O.DEPTH_BUFFER_BIT,O.NEAREST);et.bindFramebuffer(O.READ_FRAMEBUFFER,null),et.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(rt!==0||N.isRenderTargetTexture||St.has(N)){let Rt=St.get(N),re=St.get(K);et.bindFramebuffer(O.READ_FRAMEBUFFER,q),et.bindFramebuffer(O.DRAW_FRAMEBUFFER,Z);for(let Me=0;Me<It;Me++)Dt?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Rt.__webglTexture,rt,Fe+Me):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Rt.__webglTexture,rt),wt?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,re.__webglTexture,jt,o+Me):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,re.__webglTexture,jt),rt!==0?O.blitFramebuffer(de,ve,de+ae,ve+Qt,ce,Re,ce+ae,Re+Qt,O.COLOR_BUFFER_BIT,O.NEAREST):wt?O.copyTexSubImage3D(v,jt,ce,Re,o+Me,de,ve,ae,Qt):O.copyTexSubImage2D(v,jt,ce,Re,de,ve,ae,Qt);et.bindFramebuffer(O.READ_FRAMEBUFFER,null),et.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else wt?N.isDataTexture||N.isData3DTexture?O.texSubImage3D(v,jt,ce,Re,o,ae,Qt,It,f,g,l.data):K.isCompressedArrayTexture?O.compressedTexSubImage3D(v,jt,ce,Re,o,l.width,l.height,It,f,l.data):O.texSubImage3D(v,jt,ce,Re,o,ae,Qt,It,f,g,l):N.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,jt,ce,Re,ae,Qt,f,g,l.data):N.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,jt,ce,Re,l.width,l.height,f,l.data):O.texSubImage2D(O.TEXTURE_2D,jt,ce,Re,ae,Qt,f,g,l);et.pixelStorei(O.UNPACK_ROW_LENGTH,A),et.pixelStorei(O.UNPACK_IMAGE_HEIGHT,L),et.pixelStorei(O.UNPACK_SKIP_PIXELS,H),et.pixelStorei(O.UNPACK_SKIP_ROWS,G),et.pixelStorei(O.UNPACK_SKIP_IMAGES,ct),jt===0&&K.generateMipmaps===!0&&K.mipmapsAutoUpdate===!0&&O.generateMipmap(v),et.unbindTexture()},this.initRenderTarget=function(N){St.get(N).__webglFramebuffer===void 0&&Gt.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?Gt.setTextureCube(N,0):N.isData3DTexture?Gt.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?Gt.setTexture2DArray(N,0):Gt.setTexture2D(N,0),et.unbindTexture()},this.resetState=function(){Q=0,$=0,ht=null,et.reset(),$t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let n=this.getContext();n.drawingBufferColorSpace=Be._getDrawingBufferColorSpace(t),n.unpackColorSpace=Be._getUnpackColorSpace()}};var Jd={type:"change"},yu={type:"start"},Kd={type:"end"},gc=new Es,$d=new En,lv=Math.cos(70*ac.DEG2RAD),pn=new W,Bn=2*Math.PI,Xe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},_u=1e-6,_c=class extends No{constructor(t,n=null){super(t,n),this.state=Xe.NONE,this.target=new W,this.cursor=new W,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:cs.ROTATE,MIDDLE:cs.DOLLY,RIGHT:cs.PAN},this.touches={ONE:hs.ROTATE,TWO:hs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new W,this._lastQuaternion=new In,this._lastTargetPosition=new W,this._quat=new In().setFromUnitVectors(t.up,new W(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Cr,this._sphericalDelta=new Cr,this._scale=1,this._panOffset=new W,this._rotateStart=new Pt,this._rotateEnd=new Pt,this._rotateDelta=new Pt,this._panStart=new Pt,this._panEnd=new Pt,this._panDelta=new Pt,this._dollyStart=new Pt,this._dollyEnd=new Pt,this._dollyDelta=new Pt,this._dollyDirection=new W,this._mouse=new Pt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=hv.bind(this),this._onPointerDown=cv.bind(this),this._onPointerUp=uv.bind(this),this._onContextMenu=yv.bind(this),this._onMouseWheel=pv.bind(this),this._onKeyDown=mv.bind(this),this._onTouchStart=gv.bind(this),this._onTouchMove=_v.bind(this),this._onMouseDown=fv.bind(this),this._onMouseMove=dv.bind(this),this._interceptControlDown=xv.bind(this),this._interceptControlUp=vv.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Xe.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(Jd),this.update(),this.state=Xe.NONE}pan(t,n){this._pan(t,n),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let n=this.object.position;pn.copy(n).sub(this.target),pn.applyQuaternion(this._quat),this._spherical.setFromVector3(pn),this.autoRotate&&this.state===Xe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=Bn:i>Math.PI&&(i-=Bn),s<-Math.PI?s+=Bn:s>Math.PI&&(s-=Bn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(pn.setFromSpherical(this._spherical),pn.applyQuaternion(this._quatInverse),n.copy(this.target).add(pn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let c=pn.length();a=this._clampDistance(c*this._scale);let h=c-a;this.object.position.addScaledVector(this._dollyDirection,h),this.object.updateMatrixWorld(),r=!!h}else if(this.object.isOrthographicCamera){let c=new W(this._mouse.x,this._mouse.y,0);c.unproject(this.object);let h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=h!==this.object.zoom;let u=new W(this._mouse.x,this._mouse.y,0);u.unproject(this.object),this.object.position.sub(u).add(c),this.object.updateMatrixWorld(),a=pn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(gc.origin.copy(this.object.position),gc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(gc.direction))<lv?this.object.lookAt(this.target):($d.setFromNormalAndCoplanarPoint(this.object.up,this.target),gc.intersectPlane($d,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>_u||8*(1-this._lastQuaternion.dot(this.object.quaternion))>_u||this._lastTargetPosition.distanceToSquared(this.target)>_u?(this.dispatchEvent(Jd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Bn/60*this.autoRotateSpeed*t:Bn/60/60*this.autoRotateSpeed}_getZoomScale(t){let n=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*n)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,n){pn.setFromMatrixColumn(n,0),pn.multiplyScalar(-t),this._panOffset.add(pn)}_panUp(t,n){this.screenSpacePanning===!0?pn.setFromMatrixColumn(n,1):(pn.setFromMatrixColumn(n,0),pn.crossVectors(this.object.up,pn)),pn.multiplyScalar(t),this._panOffset.add(pn)}_pan(t,n){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;pn.copy(s).sub(this.target);let r=pn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*n*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(n*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,n){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=n-i.top,a=i.width,c=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/c)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let n=this.domElement;this._rotateLeft(Bn*this._rotateDelta.x/n.clientHeight),this._rotateUp(Bn*this._rotateDelta.y/n.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let n=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Bn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),n=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Bn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),n=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Bn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),n=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Bn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),n=!0;break}n&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),i=.5*(t.pageX+n.x),s=.5*(t.pageY+n.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),i=.5*(t.pageX+n.x),s=.5*(t.pageY+n.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let n=this._getSecondPointerPosition(t),i=t.pageX-n.x,s=t.pageY-n.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let n=this.domElement;this._rotateLeft(Bn*this._rotateDelta.x/n.clientHeight),this._rotateUp(Bn*this._rotateDelta.y/n.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),i=.5*(t.pageX+n.x),s=.5*(t.pageY+n.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let n=this._getSecondPointerPosition(t),i=t.pageX-n.x,s=t.pageY-n.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+n.x)*.5,c=(t.pageY+n.y)*.5;this._updateZoomParameters(a,c)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let n=0;n<this._pointers.length;n++)if(this._pointers[n]==t.pointerId){this._pointers.splice(n,1);return}}_isTrackingPointer(t){for(let n=0;n<this._pointers.length;n++)if(this._pointers[n]==t.pointerId)return!0;return!1}_trackPointer(t){let n=this._pointerPositions[t.pointerId];n===void 0&&(n=new Pt,this._pointerPositions[t.pointerId]=n),n.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let n=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[n]}_customWheelEvent(t){let n=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(n){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function cv(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(e)&&(this._addPointer(e),e.pointerType==="touch"?this._onTouchStart(e):this._onMouseDown(e),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function hv(e){this.enabled!==!1&&(e.pointerType==="touch"?this._onTouchMove(e):this._onMouseMove(e))}function uv(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Kd),this.state=Xe.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y});break}}function fv(e){let t;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case cs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=Xe.DOLLY;break;case cs.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=Xe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=Xe.ROTATE}break;case cs.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=Xe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=Xe.PAN}break;default:this.state=Xe.NONE}this.state!==Xe.NONE&&this.dispatchEvent(yu)}function dv(e){switch(this.state){case Xe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case Xe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case Xe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e);break}}function pv(e){this.enabled===!1||this.enableZoom===!1||this.state!==Xe.NONE||(e.preventDefault(),this.dispatchEvent(yu),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(Kd))}function mv(e){this.enabled!==!1&&this._handleKeyDown(e)}function gv(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case hs.ROTATE:if(this.enableRotate===!1){this.state=Xe.NONE;break}this._handleTouchStartRotate(e),this.state=Xe.TOUCH_ROTATE;break;case hs.PAN:if(this.enablePan===!1){this.state=Xe.NONE;break}this._handleTouchStartPan(e),this.state=Xe.TOUCH_PAN;break;default:this.state=Xe.NONE}break;case 2:switch(this.touches.TWO){case hs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=Xe.TOUCH_DOLLY_PAN;break;case hs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=Xe.TOUCH_DOLLY_ROTATE;break;default:this.state=Xe.NONE}break;default:this.state=Xe.NONE}this.state!==Xe.NONE&&this.dispatchEvent(yu)}function _v(e){switch(this._trackPointer(e),this.state){case Xe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case Xe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case Xe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case Xe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=Xe.NONE}}function yv(e){this.enabled!==!1&&e.preventDefault()}function xv(e){e.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function vv(e){e.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var yc=class{constructor(t=.1,n=6){this.maxEdgeLength=t,this.maxIterations=n}modify(t){t.index!==null&&(t=t.toNonIndexed());let n=this.maxIterations,i=this.maxEdgeLength*this.maxEdgeLength,s=new W,r=new W,a=new W,c=new W,h=[s,r,a,c],u=new W,d=new W,p=new W,m=new W,_=[u,d,p,m],y=new Te,b=new Te,x=new Te,S=new Te,T=[y,b,x,S],E=new Pt,I=new Pt,D=new Pt,P=new Pt,M=[E,I,D,P],w=new Pt,B=new Pt,F=new Pt,U=new Pt,Y=[w,B,F,U],z=t.attributes,q=z.normal!==void 0,Z=z.color!==void 0,Q=z.uv!==void 0,$=z.uv1!==void 0,ht=z.position.array,it=q?z.normal.array:null,ot=Z?z.color.array:null,vt=Q?z.uv.array:null,Ct=$?z.uv1.array:null,nt=ht,J=it,yt=ot,Et=vt,Xt=Ct,At=0,zt=!0;function ne(Zt,Jt,ut){let lt=h[Zt],gt=h[Jt],Wt=h[ut];if(nt.push(lt.x,lt.y,lt.z),nt.push(gt.x,gt.y,gt.z),nt.push(Wt.x,Wt.y,Wt.z),q){let Tt=_[Zt],se=_[Jt],qt=_[ut];J.push(Tt.x,Tt.y,Tt.z),J.push(se.x,se.y,se.z),J.push(qt.x,qt.y,qt.z)}if(Z){let Tt=T[Zt],se=T[Jt],qt=T[ut];yt.push(Tt.r,Tt.g,Tt.b),yt.push(se.r,se.g,se.b),yt.push(qt.r,qt.g,qt.b)}if(Q){let Tt=M[Zt],se=M[Jt],qt=M[ut];Et.push(Tt.x,Tt.y),Et.push(se.x,se.y),Et.push(qt.x,qt.y)}if($){let Tt=Y[Zt],se=Y[Jt],qt=Y[ut];Xt.push(Tt.x,Tt.y),Xt.push(se.x,se.y),Xt.push(qt.x,qt.y)}}for(;zt&&At<n;){At++,zt=!1,ht=nt,nt=[],q&&(it=J,J=[]),Z&&(ot=yt,yt=[]),Q&&(vt=Et,Et=[]),$&&(Ct=Xt,Xt=[]);for(let Zt=0,Jt=0,ut=ht.length;Zt<ut;Zt+=9,Jt+=6){s.fromArray(ht,Zt+0),r.fromArray(ht,Zt+3),a.fromArray(ht,Zt+6),q&&(u.fromArray(it,Zt+0),d.fromArray(it,Zt+3),p.fromArray(it,Zt+6)),Z&&(y.fromArray(ot,Zt+0),b.fromArray(ot,Zt+3),x.fromArray(ot,Zt+6)),Q&&(E.fromArray(vt,Jt+0),I.fromArray(vt,Jt+2),D.fromArray(vt,Jt+4)),$&&(w.fromArray(Ct,Jt+0),B.fromArray(Ct,Jt+2),F.fromArray(Ct,Jt+4));let lt=s.distanceToSquared(r),gt=r.distanceToSquared(a),Wt=s.distanceToSquared(a);lt>i||gt>i||Wt>i?(zt=!0,lt>=gt&&lt>=Wt?(c.lerpVectors(s,r,.5),q&&m.lerpVectors(u,d,.5),Z&&S.lerpColors(y,b,.5),Q&&P.lerpVectors(E,I,.5),$&&U.lerpVectors(w,B,.5),ne(0,3,2),ne(3,1,2)):gt>=lt&&gt>=Wt?(c.lerpVectors(r,a,.5),q&&m.lerpVectors(d,p,.5),Z&&S.lerpColors(b,x,.5),Q&&P.lerpVectors(I,D,.5),$&&U.lerpVectors(B,F,.5),ne(0,1,3),ne(3,2,0)):(c.lerpVectors(s,a,.5),q&&m.lerpVectors(u,p,.5),Z&&S.lerpColors(y,x,.5),Q&&P.lerpVectors(E,D,.5),$&&U.lerpVectors(w,F,.5),ne(0,1,3),ne(3,1,2))):ne(0,1,2)}}let Ut=new on;return Ut.setAttribute("position",new we(nt,3)),q&&Ut.setAttribute("normal",new we(J,3)),Z&&Ut.setAttribute("color",new we(yt,3)),Q&&Ut.setAttribute("uv",new we(Et,2)),$&&Ut.setAttribute("uv1",new we(Xt,2)),Ut}};var Mv=new Float64Array(1),gb=new Int32Array(Mv.buffer);function jd(e,t=Math.PI/3,n=1e-4){n=Math.max(n,Number.EPSILON);let i=e.index?e.toNonIndexed():e,s=i.attributes.position,r=s.count,a;if(s.isBufferAttribute===!0&&s.itemSize===3&&s.normalized===!1)a=s.array;else{a=new Float64Array(r*3);for(let D=0;D<r;D++)a[3*D+0]=s.getX(D),a[3*D+1]=s.getY(D),a[3*D+2]=s.getZ(D)}let c=Math.cos(t),h=(1+1e-10)/n,u=r/3,d=new Float64Array(u*3);for(let D=0;D<u;D++){let P=9*D,M=a[P+0],w=a[P+1],B=a[P+2],F=a[P+3],U=a[P+4],Y=a[P+5],z=a[P+6],q=a[P+7],Z=a[P+8],Q=z-F,$=q-U,ht=Z-Y,it=M-F,ot=w-U,vt=B-Y,Ct=$*vt-ht*ot,nt=ht*it-Q*vt,J=Q*ot-$*it,yt=1/(Math.sqrt(Ct*Ct+nt*nt+J*J)||1);d[3*D+0]=Ct*yt,d[3*D+1]=nt*yt,d[3*D+2]=J*yt}let p=new Int32Array(r),m=new Float64Array(r*3),_=1;for(;_<r*2;)_<<=1;let y=_-1,b=new Int32Array(_),x=0;for(let D=0;D<r;D++){let P=3*D,M=Math.trunc(a[P+0]*h),w=Math.trunc(a[P+1]*h),B=Math.trunc(a[P+2]*h),F=(Math.imul(M,73856093)^Math.imul(w,19349663)^Math.imul(B,83492791))&y;for(;;){let U=b[F];if(U===0){let z=3*x;m[z+0]=M,m[z+1]=w,m[z+2]=B,b[F]=x+1,p[D]=x++;break}let Y=3*(U-1);if(m[Y+0]===M&&m[Y+1]===w&&m[Y+2]===B){p[D]=U-1;break}F=F+1&y}}let S=new Int32Array(x+1);for(let D=0;D<r;D++)S[p[D]+1]++;for(let D=0;D<x;D++)S[D+1]+=S[D];let T=new Int32Array(r),E=S.slice(0,x);for(let D=0;D<u;D++){let P=3*D;T[E[p[P+0]]++]=D,T[E[p[P+1]]++]=D,T[E[p[P+2]]++]=D}let I=new Float32Array(r*3);for(let D=0;D<u;D++){let P=3*D,M=d[P+0],w=d[P+1],B=d[P+2];for(let F=0;F<3;F++){let U=P+F,Y=p[U],z=0,q=0,Z=0;for(let $=S[Y],ht=S[Y+1];$<ht;$++){let it=3*T[$],ot=d[it+0],vt=d[it+1],Ct=d[it+2];M*ot+w*vt+B*Ct>c&&(z+=ot,q+=vt,Z+=Ct)}let Q=1/(Math.sqrt(z*z+q*q+Z*Z)||1);I[3*U+0]=z*Q,I[3*U+1]=q*Q,I[3*U+2]=Z*Q}}return i.setAttribute("normal",new Pn(I,3,!1)),i}var ye=ua(Jo());var Ke=Math.PI,Sc=(e,t)=>{let n=document.createElement("canvas");return n.width=e,n.height=t,n},Ne=e=>()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},Su=null,bu=(e,t)=>{Su={path:e,ratio:t}},ze=(e,t,n,i)=>{for(let s of[-1e3,0,1e3])for(let r of[-1e3,0,1e3])e+s>-n&&e+s<1e3+n&&t+r>-n&&t+r<1e3+n&&i(e+s,t+r)},mn=e=>e-1e3*Math.round(e/1e3),he=(e,t)=>{e.fillStyle=t,e.fillRect(0,0,1e3,1e3)},ln=(e,t,n,i,s)=>{e.fillStyle=s,e.beginPath(),e.arc(t,n,i,0,7),e.fill()},Ei=(e,t)=>e+Math.round(t*255).toString(16).padStart(2,"0"),Ur=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),Pi=(e,t,n)=>{let i=Ur(e),s=Ur(t);return"#"+i.map((r,a)=>Math.round(r+(s[a]-r)*n).toString(16).padStart(2,"0")).join("")};function Qd(e,t,n,i){let s=Array.from({length:e},()=>({x:t()*1e3,y:t()*1e3,k:1+(t()*2-1)*n,a:t()*Ke*2,s:t()*1e9|0})),r=[...i,...s],a=Math.sqrt(1e3*1e3/(e+i.reduce((u,d)=>u+d.k*d.k,0)))*1.2,c=e>60?130:260;for(let u=0;u<c;u++)for(let d of s){let p=0,m=0;for(let _ of r){if(_===d)continue;let y=mn(d.x-_.x),b=mn(d.y-_.y),x=Math.hypot(y,b)||1,S=a*(d.k+_.k)/2;x<S&&(p+=y*(S-x)/x,m+=b*(S-x)/x)}d.x=(d.x+p*.2+1e3)%1e3,d.y=(d.y+m*.2+1e3)%1e3}let h=1e9;for(let u of s)for(let d of r)u!==d&&(h=Math.min(h,Math.hypot(mn(u.x-d.x),mn(u.y-d.y))/(u.k+d.k)));return s.r=Math.min(h,a*.62),s}var an=(e,t,n=0,i=[])=>{let s=Qd(e,t,n,i);if(e<=30)for(let r=0;r<4;r++){let a=Qd(e,t,n,i);a.r>s.r&&(s=a)}return s},Tu=(e,t)=>{let n=Array.from({length:t},(r,a)=>Math.ceil((e.length-a)/t)),i=[];e.forEach((r,a)=>{let c=0,h=-1;for(let u=0;u<t;u++){if(!n[u])continue;let d=1e9;for(let p=0;p<a;p++)i[p]===u&&(d=Math.min(d,Math.hypot(mn(r.x-e[p].x),mn(r.y-e[p].y))));d+=n[u],d>h&&(h=d,c=u)}i.push(c),n[c]--});let s=(r,a)=>{let c=0;return e.forEach((h,u)=>{u!==r&&i[u]===a&&(c+=1/(mn(e[r].x-h.x)**2+mn(e[r].y-h.y)**2+1))}),c};for(let r=0;r<4;r++)for(let a=0;a<e.length;a++)for(let c=0;c<a;c++){let h=i[a],u=i[c];if(h===u)continue;let d=s(a,h)+s(c,u);i[a]=u,i[c]=h,s(a,u)+s(c,h)>=d&&(i[a]=h,i[c]=u)}return i};function sp(e,t,n,i,s,r,a){let c=Su.ratio(t),h=2*s/Math.hypot(c,1),u=h*c;e.save(),e.translate(n,i),e.rotate(r),e.fillStyle=a,e.fill(Su.path(t,u,h),"evenodd"),e.restore()}var Ce=(e,{n:t=20,turn:n=.35,dots:i=0,big:s=1.16,vary:r=0,seed:a=7}={})=>(c,h)=>{he(c,h[0]);let u=Ne(a),d=an(t,u,r),p=Tu(d,e.length);d.forEach((m,_)=>{let[y,b,x=1]=e[p[_]],S=d.r*m.k*s*x,T=(u()*2-1)*n;ze(m.x,m.y,S,(E,I)=>sp(c,y,E,I,S,T,h[b%h.length]))}),i&&an(t*2,u,.3,d.map(_=>({..._,k:_.k*2.1}))).forEach((_,y)=>{d.every(b=>Math.hypot(mn(_.x-b.x),mn(_.y-b.y))>d.r*b.k*1.2)&&ze(_.x,_.y,20,(b,x)=>ln(c,b,x,7*_.k,h[y%(h.length-1)+1]))})},tp=(e,t,n,i,s,r,a,c=.2,h=8)=>{let u=r()*6.28,d=Array.from({length:h},(m,_)=>{let y=1-c+r()*c*2,b=u+_/h*6.283;return[t+Math.cos(b)*i*y,n+Math.sin(b)*s*y]}),p=(m,_)=>[(m[0]+_[0])/2,(m[1]+_[1])/2];e.fillStyle=a,e.beginPath(),e.moveTo(...p(d[h-1],d[0])),d.forEach((m,_)=>e.quadraticCurveTo(...m,...p(m,d[(_+1)%h]))),e.fill()};function cn(e,t,n=t){let i=Array.from({length:t*n},()=>{let r=e()*6.283;return[Math.cos(r),Math.sin(r)]}),s=r=>r*r*r*(r*(r*6-15)+10);return(r,a)=>{r=(r%1+1)%1*t,a=(a%1+1)%1*n;let c=Math.floor(r),h=Math.floor(a),u=r-c,d=a-h,p=(y,b)=>{let x=i[(h+b)%n*t+(c+y)%t];return x[0]*(u-y)+x[1]*(d-b)},m=s(u),_=s(d);return(p(0,0)*(1-m)+p(1,0)*m)*(1-_)+(p(0,1)*(1-m)+p(1,1)*m)*_}}function ps(e,t,n,i=320){let s=new Float32Array(i*i);for(let _=0;_<i;_++)for(let y=0;y<i;y++)s[_*i+y]=t(y/i,_/i);let r=e.canvas.width,a=Sc(r,r),c=a.getContext("2d"),h=c.createImageData(r,r),[u,d,p]=Ur(n),m=i/r;for(let _=0;_<r;_++){let y=_*m,b=Math.floor(y),x=y-b,S=b*i,T=(b+1)%i*i;for(let E=0;E<r;E++){let I=E*m,D=Math.floor(I),P=I-D,M=(D+1)%i,w=s[S+D],B=s[S+M],F=s[T+D],U=s[T+M],Y=(w*(1-P)+B*P)*(1-x)+(F*(1-P)+U*P)*x,z=(B-w)*(1-x)+(U-F)*x,q=(F-w)*(1-P)+(U-B)*P,Z=Y/(Math.hypot(z,q)*m+1e-6)+.5,Q=(_*r+E)*4;Z<=0||(h.data[Q]=u,h.data[Q+1]=d,h.data[Q+2]=p,h.data[Q+3]=Z>=1?255:Z*255)}}c.putImageData(h,0,0),e.drawImage(a,0,0,1e3,1e3)}var Ko=(e,t,n=.1,i=10,s=1)=>{e.strokeStyle=t,e.globalAlpha=n,e.lineWidth=1.6;for(let r=-1e3;r<1e3*2;r+=i)e.beginPath(),e.moveTo(r,0),e.lineTo(r+s*1e3,1e3),e.stroke();e.globalAlpha=1},Ai=(e,t,n)=>{for(let[i,s,r]of t)e.fillStyle=r,n?e.fillRect(i,0,s,1e3):e.fillRect(0,i,1e3,s)},vc=(e,t,n)=>{let i=1e3/t;for(let s=-t;s<t*2;s++)for(let[r,a,c]of n){let h=(s+r)*i,u=h+a*i;e.fillStyle=c,e.beginPath(),e.moveTo(h,0),e.lineTo(u,0),e.lineTo(u+1e3,1e3),e.lineTo(h+1e3,1e3),e.fill()}},Wi=(e,t)=>(n,i)=>{let s=1e3/e,r=u=>{n.fillStyle=i[0],n.fillRect(0,0,1e3,1e3);for(let d=0;d<e;d++)for(let[p,m,_]of t)n.fillStyle=i[_],u?n.fillRect((d+p/100)*s,0,m/100*s,1e3):n.fillRect(0,(d+p/100)*s,1e3,m/100*s)};r(1),n.globalAlpha=.5;let a=Sc(n.canvas.width,n.canvas.height),c=a.getContext("2d");c.setTransform(n.getTransform());let h=n;n=c,r(0),h.drawImage(a,0,0,1e3,1e3),h.globalAlpha=1,Ko(h,"#ffffff",.07)},xu=(e,t)=>(n,i)=>{he(n,i[0]);let s=1e3/e;for(let r of[0,1])for(let a=0;a<e;a++)for(let[c,h,u]of t)n.fillStyle=i[u],r?n.fillRect((a+c/100)*s,0,h/100*s,1e3):n.fillRect(0,(a+c/100)*s,1e3,h/100*s)},zs=(e,t,n,i,s,r,a=.42,c=0,h=0)=>{e.fillStyle=r;for(let u=0;u<s;u++)e.save(),e.translate(t,n),e.rotate(c+u/s*Ke*2),e.beginPath(),e.moveTo(i*h,0),e.bezierCurveTo(i*.35,-i*a,i*1.02,-i*a*.95,i,0),e.bezierCurveTo(i*1.02,i*a*.95,i*.35,i*a,i*h,0),e.fill(),e.restore()},ks=(e,t,n,i,s,r,a,c)=>{e.save(),e.translate(t,n),e.rotate(r),e.fillStyle=a,e.beginPath(),e.moveTo(0,0),e.bezierCurveTo(i*.25,-s,i*.75,-s,i,0),e.bezierCurveTo(i*.75,s,i*.25,s,0,0),e.fill(),c&&(e.strokeStyle=c,e.lineWidth=Math.max(1.5,s*.1),e.beginPath(),e.moveTo(i*.06,0),e.lineTo(i*.86,0),e.stroke()),e.restore()},rp=(e,t,n,i,s,r,a,c,h)=>{h&&(e.save(),e.strokeStyle=h,e.restore()),zs(e,t,n,i,s,r,1.9/s+.06,c,.1),ln(e,t,n,i*.27,a)},Mc=(e={})=>(t,n)=>{let{n:i=14,vary:s=.2,petal:r=9,leaves:a=1,fill:c=1,seed:h=3,mid:u=2,cols:d=[1],green:p=3}=e;he(t,n[0]);let m=Ne(h),_=an(i,m,s),y=_.r*(a?.84:.97),b=Tu(_,d.length);if(a&&_.forEach(x=>ze(x.x,x.y,y*1.5*x.k,(S,T)=>{for(let E=0;E<3;E++)ks(t,S+Math.cos(x.a+E*2.09)*y*x.k*.6,T+Math.sin(x.a+E*2.09)*y*x.k*.6,y*x.k*.62,y*x.k*.19,x.a+E*2.09,n[p],Ei(n[0],.5))})),_.forEach((x,S)=>ze(x.x,x.y,y*x.k,(T,E)=>{let I=n[d[b[S]]];e.two&&zs(t,T,E,y*x.k,r,Pi(I,"#000000",.1),1.9/r+.1,x.a+Ke/r,.1),rp(t,T,E,y*x.k*(e.two?.9:1),r,I,n[u],x.a)})),c){let x=an(i*2,m,.2,_.map(T=>({...T,k:T.k*1.9}))),S=y*.24;x.forEach((T,E)=>{_.some(I=>Math.hypot(mn(T.x-I.x),mn(T.y-I.y))<y*I.k*(a?1.28:1.02)+S)||ze(T.x,T.y,S,(I,D)=>{E%3?ln(t,I,D,S*.38,n[p]):zs(t,I,D,S,5,n[d[E%d.length]],.5,T.a)})})}},Sv=(e,t,n,i,s,r,a)=>{e.save(),e.translate(t,n),e.rotate(a);for(let[c,h,u]of[[5,1,0],[5,.78,.6],[4,.56,.2]])for(let d=0;d<c;d++){let p=u+d/c*Ke*2;ln(e,Math.cos(p)*i*h*.5,Math.sin(p)*i*h*.5,i*h*.5,Pi(s,r,(1-h)*.9))}e.strokeStyle=r,e.lineCap="round",e.lineWidth=i*.055;for(let[c,h,u]of[[.72,.3,1.5],[.7,2.5,1.4],[.72,4.5,1.4],[.46,1,1.9],[.44,3.9,1.7],[.22,.2,3.6]])e.beginPath(),e.arc(0,0,i*c,h,h+u),e.stroke();e.restore()};function ep(e,t,n,i,s=16){let a=Ne(e),c=Float32Array.from({length:4e4},()=>a()-.5),h=(d,p,m)=>{let _=new Float32Array(4e4),y=1/(2*p+1);for(let b=0;b<200;b++){let x=T=>(T=(T+200)%200,m?T*200+b:b*200+T),S=0;for(let T=-p;T<=p;T++)S+=d[x(T)];for(let T=0;T<200;T++)_[x(T)]=S*y,S+=d[x(T+p+1)]-d[x(T-p)]}return _},u=(d,p,m)=>h(h(d,p,m),p,m);for(let d=0;d<s;d++){let p=u(c,n,0),m=u(p,t,1),_=u(p,t*2+1,1);for(let y=0;y<4e4;y++)c[y]=Math.max(-1,Math.min(1,(m[y]-_[y])*6+i))}return c=h(h(c,1,0),1,1),(d,p)=>{d=(d%1+1)%1*200,p=(p%1+1)%1*200;let m=Math.floor(d),_=Math.floor(p),y=d-m,b=p-_,x=(m+1)%200,S=(_+1)%200,T=_%200*200,E=S*200;return(c[T+m%200]*(1-y)+c[T+x]*y)*(1-b)+(c[E+m%200]*(1-y)+c[E+x]*y)*b}}var Us=(e,t,n=1)=>(i,s)=>{let r=Math.min(1024,i.canvas.width),a=Sc(r,r),c=a.getContext("2d"),h=c.createImageData(r,r),u=Ur(s[0]),d=Ur(s[1]),p=Ne(e*13+5),m=e||1,_=Array.from({length:m},()=>({t:(p()-.5)*.34,a:cn(p,2,20),b:cn(p,3,64),c:cn(p,5,170),w:cn(p,2,4),o:p(),k:n&&p()<.55?[p(),.25+p()*.5]:null}));for(let y=0;y<r;y++){let b=y/r*m,x=_[Math.floor(b)],S=b%1;for(let T=0;T<r;T++){let E=T/r,I=x.w(E,y/r)*.02,D=0,P=0;if(x.k){let F=E-x.k[0];F-=Math.round(F);let U=(S-x.k[1])/m,Y=Math.hypot(F*.55,U);D=Math.exp(-Y*Y*900)*.03*Math.sign(U||1),P=Math.exp(-Y*Y*5200)}let M=y/r+I+D,w=.5+x.a(E,M)*.5+x.b(E+x.o,M)*.55+x.c(E,M)*.5+x.t+Math.sin(M*2*Ke*(e?14:16)+x.a(E,M)*5)*.1+P*.8;w=Math.max(0,Math.min(1,w));let B=(y*r+T)*4;for(let F=0;F<3;F++)h.data[B+F]=u[F]+(d[F]-u[F])*w;h.data[B+3]=255}}if(c.putImageData(h,0,0),i.drawImage(a,0,0,1e3,1e3),t){let y=1e3/m;for(let b=0;b<m;b++)i.fillStyle=Ei(s[2],.85),i.fillRect(0,b*y,1e3,t),i.fillStyle="rgba(255,255,255,.22)",i.fillRect(0,b*y+t,1e3,t*.5)}},vu=e=>(t,n)=>{he(t,n[0]);let i=Ne(4),s=an(16,i,0),r=s.r*.9;s.forEach(a=>ze(a.x,a.y,r,(c,h)=>{if(t.save(),t.translate(c,h),t.rotate(a.a),e==="football")sp(t,"football",0,0,r*1.05,0,n[1]);else{ln(t,0,0,r,n[1]),t.beginPath(),t.arc(0,0,r,0,7),t.clip(),t.strokeStyle=n[2],t.lineWidth=r*.05,t.lineCap="round";for(let u of[-1,1]){t.beginPath(),t.arc(u*r*1.32,0,r*.92,0,7),t.stroke();for(let d=-5;d<=5;d++){let p=(u>0?Ke:0)+d*.15,m=u*r*1.32+Math.cos(p)*r*.92,_=Math.sin(p)*r*.92;for(let y of[-1,1])t.beginPath(),t.moveTo(m,_),t.lineTo(m+Math.cos(p+y*.9)*r*-.13*u*-u,_+Math.sin(p+y*.9)*r*.13),t.stroke()}}t.beginPath(),t.arc(0,0,r*.97,0,7),t.stroke()}t.restore()}))},bv=(e,t,n,i,s,r)=>{e.save(),e.translate(t,n),e.rotate(s);let a=(c,h)=>{e.fillStyle=h,e.beginPath(),e.moveTo(-i*.2*c,-i*1.02*c),e.bezierCurveTo(i*.9*c,-i*.75*c,i*.85*c,i*.75*c,0,i*.75*c),e.bezierCurveTo(-i*.72*c,i*.75*c,-i*.72*c,-i*.05*c,-i*.05*c,-i*.28*c),e.bezierCurveTo(i*.28*c,-i*.42*c,i*.2*c,-i*.85*c,-i*.2*c,-i*1.02*c),e.fill()};a(1,r[1]),a(.82,r[0]),e.translate(0,i*.06),a(.6,r[1]),ln(e,i*.02,i*.2,i*.2,r[0]),zs(e,i*.02,i*.2,i*.17,6,r[1],.4);for(let c=0;c<15;c++){let h=-1.1+c*.235;ln(e,Math.cos(h)*i*.92-i*.02,Math.sin(h)*i*.92+i*.02,i*.035,r[1])}e.restore()},np=(e,t)=>{he(e,t[0]);let n=Ne(19);[[1,4,.02],[2,5,.1],[3,5,.2]].forEach(([i,s,r])=>{let a=cn(n,s),c=cn(n,s*2),h=cn(n,5);ps(e,(u,d)=>{let p=u+h(u,d)*.07,m=d+h(d,u)*.05;return a(p,m)+c(p,m)*.4-r},t[i],300)})},Ve="#FFFFFF",wn="#FBF7F0",$o="#A62B2F",Mu="#2B2926",jo="#7A9A84",ip="#DE8E9C",ds="#2E4464";var bc={gingham:["Gingham","Checks and plaid",[wn,jo],.4,Wi(6,[[0,50,1]])],ginghams:["Tiny gingham","Checks and plaid",[Ve,ip],.4,Wi(14,[[0,50,1]])],buffalo:["Buffalo check","Checks and plaid",[$o,"#161414"],.6,Wi(3,[[0,50,1]])],buffalow:["White buffalo check","Checks and plaid",[Ve,"#1B1A19"],.6,Wi(3,[[0,50,1]])],plaid:["Christmas plaid","Checks and plaid",[$o,"#1E4030","#F5E6C4","#131211"],.55,Wi(2,[[0,36,1],[8,3,3],[25,3,3],[46,3,2],[54,10,3],[69,3,2],[84,4,1]])],fplaid:["Farmhouse plaid","Checks and plaid",[wn,"#8C8C85","#3D3F3C"],.5,Wi(3,[[0,40,1],[56,3,2],[64,3,2],[84,5,1]])],fall:["Fall plaid","Checks and plaid",["#D98B3A","#7A3420","#F7E3BD","#4A2A1B"],.5,Wi(2,[[0,30,1],[38,4,2],[50,20,3],[78,4,2]])],baby:["Soft plaid","Checks and plaid",[Ve,"#F0B7C0","#A9C7D4"],.5,Wi(3,[[0,40,1],[55,6,2],[75,6,2]])],tartan:["Navy tartan","Checks and plaid",[ds,"#2F6B4F","#0F1B2D","#E9D28A"],.5,Wi(2,[[0,40,1],[8,5,2],[27,5,2],[58,26,2],[69,4,3]])],window:["Windowpane","Checks and plaid",[wn,"#6E7468"],.5,xu(5,[[48,4,1]])],graph:["Grid","Checks and plaid",[Ve,"#B7BDB2"],.4,xu(10,[[46,7,1]])],tatter:["Tattersall","Checks and plaid",[wn,ds,$o],.5,xu(4,[[22,5,1],[72,5,2]])],checker:["Checkerboard","Checks and plaid",[wn,Mu],.5,(e,t)=>{he(e,t[0]),e.fillStyle=t[1];let n=8,i=1e3/n;for(let s=0;s<n;s++)for(let r=0;r<n;r++)(s+r)%2&&e.fillRect(s*i,r*i,i,i)}],wavycheck:["Wavy checkerboard","Checks and plaid",["#FBE9E4","#DE8E9C"],.5,(e,t)=>{he(e,t[0]),ps(e,(n,i)=>{let s=n+Math.sin(i*Ke*4)*.035,r=i+Math.sin(n*Ke*4)*.035;return Math.sin(s*Ke*6)*Math.sin(r*Ke*6)},t[1],512)}],harlequin:["Diamonds","Checks and plaid",[wn,"#8A4F4C"],.5,(e,t)=>{he(e,t[0]),e.fillStyle=t[1];let n=6,i=4,s=1e3/n,r=1e3/i;for(let a=0;a<n;a++)for(let c=0;c<i;c++)e.beginPath(),e.moveTo((a+.5)*s,c*r),e.lineTo((a+1)*s,(c+.5)*r),e.lineTo((a+.5)*s,(c+1)*r),e.lineTo(a*s,(c+.5)*r),e.fill()}],argyle:["Argyle","Checks and plaid",["#E9E4DA",ds,"#8FA9B8",$o],.55,(e,t)=>{he(e,t[0]);let n=4,i=3,s=1e3/n,r=1e3/i;for(let a=-1;a<=n;a++)for(let c=0;c<i;c++)e.fillStyle=t[(a+n)%2?1:2],e.beginPath(),e.moveTo((a+.5)*s,c*r),e.lineTo((a+1)*s,(c+.5)*r),e.lineTo((a+.5)*s,(c+1)*r),e.lineTo(a*s,(c+.5)*r),e.fill();e.strokeStyle=t[3],e.lineWidth=5,e.setLineDash([r/24,r/24]);for(let a=-n;a<=n*2;a++)for(let c of[-1,1])e.beginPath(),e.moveTo(a*s,0),e.lineTo(a*s+c*i*s,1e3),e.stroke();e.setLineDash([])}],hound:["Houndstooth","Checks and plaid",[wn,Mu],.4,(e,t)=>{he(e,t[0]),e.fillStyle=t[1];let n=7,i=1e3/n,s=i/2,r=s/2,a=(c,h,u)=>{e.beginPath(),u.forEach(([d,p])=>e.lineTo(c+d,h+p)),e.fill()};for(let c=0;c<n;c++)for(let h=0;h<n;h++){let u=c*i,d=h*i;e.fillRect(u,d,s,s),a(u,d+s,[[0,0],[r,0],[0,r]]),a(u,d+s,[[s,0],[s,r],[r,s],[0,s]]),a(u+s,d,[[r,0],[s,0],[0,s],[0,r]]),a(u+s,d,[[s,r],[s,s],[r,s]])}}],stripes:["Stripes","Stripes",[wn,"#8A4F4C"],.5,(e,t)=>{he(e,t[0]),Ai(e,Array.from({length:8},(n,i)=>[i*125,62.5,t[1]]),1)}],stripesh:["Sideways stripes","Stripes",[Ve,ds],.5,(e,t)=>{he(e,t[0]),Ai(e,Array.from({length:8},(n,i)=>[i*125,62.5,t[1]]))}],pinstripe:["Pinstripes","Stripes",[ds,Ve],.5,(e,t)=>{he(e,t[0]),Ai(e,Array.from({length:14},(n,i)=>[i*1e3/14,7,t[1]]),1)}],ticking:["Ticking stripe","Stripes",[wn,"#5B6A78"],.5,(e,t)=>{he(e,t[0]),Ai(e,Array.from({length:5},(n,i)=>[[0,26],[38,6],[52,6],[66,6],[80,26]].map(([s,r])=>[i*200+s,r,t[1]])).flat(),1),Ko(e,t[0],.12,8)}],grainsack:["Grain sack","Stripes",["#EFE7D8","#8E3B38"],.8,(e,t)=>{he(e,t[0]),Ko(e,"#A6977C",.16,10),Ko(e,"#A6977C",.16,10,-1),Ai(e,[[380,34,t[1]],[440,120,t[1]],[586,34,t[1]]],1),Ko(e,t[0],.22,10)}],awning:["Wide stripes","Stripes",[Ve,"#E2A0A8"],.6,(e,t)=>{he(e,t[0]),Ai(e,[0,1,2,3].map(n=>[n*250,125,t[1]]),1)}],candy:["Candy cane","Stripes",[Ve,"#C4262E"],.4,(e,t)=>{he(e,t[0]),vc(e,5,[[0,.42,t[1]],[.62,.1,t[1]]])}],diag:["Slanted stripes","Stripes",[wn,jo],.4,(e,t)=>{he(e,t[0]),vc(e,7,[[0,.5,t[1]]])}],retro:["Retro stripe","Stripes",["#F6E7C8","#E0A33B","#C8632F","#7A3420","#3F6B63"],.8,(e,t)=>{he(e,t[0]),Ai(e,[0,1].flatMap(n=>[1,2,3,4].map((i,s)=>[n*500+90+s*80,80,t[i]])),0)}],serape:["Southwest stripe","Stripes",["#B5313A","#E9A23B","#2F8F8B","#F6E7C8","#1F2B3A","#DF6B9A"],.7,(e,t)=>{let n=Ne(12),i=[],s=0;for(;s<1e3;){let r=Math.min(1e3-s,8+n()**2*60);i.push([s,r,t[n()*t.length|0]]),s+=r}Ai(e,i);for(let[r,a,c]of[[180,3,4],[520,1,0],[830,3,2]]){e.fillStyle=t[c],e.fillRect(0,r-52,1e3,104);for(let h=0;h<10;h++){let u=h*100+50;e.fillStyle=t[a],e.beginPath();for(let[d,p]of[[0,-40],[14,-40],[14,-26],[28,-26],[28,-12],[42,-12],[42,12],[28,12],[28,26],[14,26],[14,40],[-14,40],[-14,26],[-28,26],[-28,12],[-42,12],[-42,-12],[-28,-12],[-28,-26],[-14,-26],[-14,-40]])e.lineTo(u+d,r+p);e.fill(),e.fillStyle=t[c],e.fillRect(u-12,r-12,24,24)}}}],chevron:["Chevron","Stripes",[Ve,"#F0B23C"],.5,(e,t)=>{he(e,t[0]),e.fillStyle=t[1];let n=6,i=6,s=1e3/n,r=1e3/i;for(let a=-2;a<=i;a++){e.beginPath();for(let c=0;c<=n*2;c++)e.lineTo(c*s/2,a*r+(c%2?0:r*.75));for(let c=n*2;c>=0;c--)e.lineTo(c*s/2,a*r+(c%2?0:r*.75)+r/2);e.fill()}}],zigzag:["Thin zigzag","Stripes",["#F8E3DE","#8A4F4C"],.5,(e,t)=>{he(e,t[0]),e.strokeStyle=t[1],e.lineWidth=12,e.lineJoin="miter";for(let n=-1;n<=12;n++){e.beginPath();for(let i=-1;i<=25;i++)e.lineTo(i*1e3/24,n*1e3/12+(i%2?0:40));e.stroke()}}],herring:["Herringbone","Stripes",["#EFEAE0","#A9A294"],.5,(e,t)=>{he(e,t[0]),e.strokeStyle=t[1],e.lineWidth=9;let n=8,i=1e3/n;for(let s=0;s<n;s++){e.save(),e.beginPath(),e.rect(s*i+5,0,i-10,1e3),e.clip();for(let r=-8;r<44;r++){e.beginPath();let a=r*1e3/36,c=s%2?1:-1;e.moveTo(s*i,a),e.lineTo((s+1)*i,a+c*i),e.stroke()}e.restore()}}],wavy:["Wavy stripes","Stripes",["#FBF0E2","#E58F6B"],.5,(e,t)=>{he(e,t[0]),e.strokeStyle=t[1],e.lineWidth=46;for(let n=-1;n<=10;n++){e.beginPath();for(let i=-20;i<=1020;i+=10)e.lineTo(i,n*100+50+Math.sin(i/1e3*Ke*6)*30);e.stroke()}}],groovy:["Groovy waves","Stripes",["#F7E3BD","#E58F3C","#D4573B","#8A3B4F"],.9,(e,t)=>{he(e,t[0]);let n=(i,s)=>s+Math.sin(i*Ke*2)*.1+Math.sin(i*Ke*4+1)*.03+Math.sin(s*Ke*4+i*Ke*2)*.035;for(let[i,s]of[[1,0],[2,.125],[3,.25]])ps(e,(r,a)=>{let c=((n(r,a)-s)*2%1+1)%1;return .125-Math.abs(c-.25)},t[i],512)}],polka:["Polka dots","Dots",[Ve,ip],.5,(e,t)=>{he(e,t[0]);for(let n=0;n<6;n++)for(let i=0;i<6;i++)for(let s of[0,.5])ze((n+s)*1e3/6,(i+s)*1e3/6,40,(r,a)=>ln(e,r,a,30,t[1]))}],polkab:["Big dots","Dots",[jo,Ve],.6,(e,t)=>{he(e,t[0]);for(let n=0;n<3;n++)for(let i=0;i<3;i++)for(let s of[0,.5])ze((n+s)*1e3/3,(i+s)*1e3/3,90,(r,a)=>ln(e,r,a,80,t[1]))}],pin:["Pin dots","Dots",[ds,Ve],.4,(e,t)=>{he(e,t[0]);for(let n=0;n<12;n++)for(let i=0;i<12;i++)for(let s of[0,.5])ze((n+s)*1e3/12,(i+s)*1e3/12,20,(r,a)=>ln(e,r,a,9,t[1]))}],bubble:["Mixed dots","Dots",[wn,"#F2B8BE","#A9C7B4","#F0CE7E","#A7C0D6"],.6,(e,t)=>{he(e,t[0]);let n=an(46,Ne(8),.5);n.forEach((i,s)=>ze(i.x,i.y,90,(r,a)=>ln(e,r,a,n.r*i.k*.9,t[1+s%4])))}],brushdots:["Painted spots","Dots",[Ve,Mu],.5,(e,t)=>{he(e,t[0]);let n=Ne(5);an(60,n,.3).forEach(i=>ze(i.x,i.y,60,(s,r)=>{let a=Ne(i.s);e.fillStyle=t[1],e.beginPath();let c=8,h=Array.from({length:c},(d,p)=>{let m=28*i.k*(.82+a()*.36),_=p/c*6.283;return[s+Math.cos(_)*m,r+Math.sin(_)*m*.9]}),u=(d,p)=>[(d[0]+p[0])/2,(d[1]+p[1])/2];e.moveTo(...u(h[c-1],h[0])),h.forEach((d,p)=>e.quadraticCurveTo(...d,...u(d,h[(p+1)%c]))),e.fill()}))}],confetti:["Confetti","Dots",[Ve,"#DF4D84","#F2C230","#2F8F8B","#7B5BA6","#E37B34"],.6,(e,t)=>{he(e,t[0]),an(110,Ne(9),.3).forEach((n,i)=>ze(n.x,n.y,40,(s,r)=>{e.save(),e.translate(s,r),e.rotate(n.a),e.fillStyle=t[1+i%5],i%3===0?ln(e,0,0,13,t[1+i%5]):i%3===1?e.fillRect(-20,-8,40,16):(e.beginPath(),e.moveTo(0,-17),e.lineTo(16,12),e.lineTo(-16,12),e.fill()),e.restore()}))}],sprinkles:["Sprinkles","Dots",["#F9D3DA","#DF4D84",Ve,"#F2C230","#4FA7B3","#7B5BA6"],.5,(e,t)=>{he(e,t[0]),e.lineCap="round",an(90,Ne(19),0).forEach((n,i)=>ze(n.x,n.y,50,(s,r)=>{e.strokeStyle=t[1+i%5],e.lineWidth=17,e.beginPath(),e.moveTo(s-Math.cos(n.a)*20,r-Math.sin(n.a)*20),e.lineTo(s+Math.cos(n.a)*20,r+Math.sin(n.a)*20),e.stroke()}))}],terrazzo:["Terrazzo","Dots",["#F7F1E8","#C9775C","#7A9A84","#E3B667","#4E5A64"],.6,(e,t)=>{he(e,t[0]),an(95,Ne(29),.5).forEach((n,i)=>ze(n.x,n.y,70,(s,r)=>{let a=Ne(n.s),c=5+(a()*3|0);e.fillStyle=t[1+i%4],e.beginPath();for(let h=0;h<c;h++){let u=n.a+h/c*6.283+a()*.4,d=38*n.k*(.6+a()*.5);e.lineTo(s+Math.cos(u)*d,r+Math.sin(u)*d)}e.fill()}))}],scale:["Mermaid scales","Shapes",["#DDF0EC","#5FA8A0","#2F7A78"],.5,(e,t)=>{let i=166.66666666666666,s=i*.5,r=Math.round(1e3/s);for(let a=r+2;a>=-2;a--)for(let c=-1;c<=6;c++){let h=(c+((a%2+2)%2?.5:0)+.5)*i,u=a*1e3/r;for(let[d,p]of[[.5,t[2]],[.46,Pi(t[1],t[0],.15)],[.34,Pi(t[1],t[0],.5)],[.2,t[0]]])ln(e,h,u,d*i*1.04,p)}}],scallops:["Scallops","Shapes",[Ve,"#E2A0A8"],.5,(e,t)=>{let i=166.66666666666666,s=12;he(e,t[0]);for(let r=-2;r<=s+1;r++)for(let a=-1;a<=6;a++){let c=(a+((r%2+2)%2?.5:0)+.5)*i,h=r*1e3/s;ln(e,c,h,i*.52,t[1]),ln(e,c,h,i*.46,t[0])}}],honey:["Honeycomb","Shapes",["#F7C95C","#FCE7B0"],.5,(e,t)=>{he(e,t[1]);let n=6,i=1e3/n,s=7,r=1e3/(s-s%2||1),a=6,c=1e3/a;e.fillStyle=t[0];for(let h=-1;h<=a;h++)for(let u=-1;u<=n;u++){let d=(u+((h%2+2)%2?.5:0)+.5)*i,p=(h+.5)*c;e.beginPath();for(let m=0;m<6;m++){let _=Ke/6+m*Ke/3;e.lineTo(d+Math.cos(_)*i*.53,p+Math.sin(_)*i*.53*(c/(i*.866)))}e.fill()}}],quatre:["Quatrefoil","Shapes",["#EAF0EC","#5E7F78"],.5,(e,t)=>{he(e,t[1]);let n=4,i=1e3/n,s=(r,a)=>{for(let c=0;c<=n;c++)for(let h=0;h<=n;h++)for(let u of[0,.5])ze((c+u)*i,(h+u)*i,i,(d,p)=>{e.fillStyle=a,e.beginPath();for(let[m,_]of[[-1,0],[1,0],[0,-1],[0,1]])e.moveTo(d+m*i*.2+r,p+_*i*.2),e.arc(d+m*i*.2,p+_*i*.2,r,0,7);e.fill(),e.fillRect(d-i*.2,p-i*.2,i*.4,i*.4)})};s(i*.2,t[0]),s(i*.155,t[1]),s(i*.12,t[0])}],tri:["Triangles","Shapes",[wn,"#E2A0A8","#A9C7B4","#8FA9B8"],.6,(e,t)=>{he(e,t[0]);let n=6,i=1e3/n,s=Ne(3);for(let r=0;r<n;r++)for(let a=0;a<n;a++)e.fillStyle=t[1+(s()*3|0)],ze((a+(r%2?.5:0)+.5)*i,(r+.5)*i,i,(c,h)=>{e.beginPath(),e.moveTo(c,h-i*.4),e.lineTo(c+i*.42,h+i*.4),e.lineTo(c-i*.42,h+i*.4),e.fill()})}],basket:["Basket weave","Shapes",["#C99A5B","#8A5E2C"],.5,(e,t)=>{he(e,t[1]);let n=6,i=1e3/n;for(let s=0;s<n;s++)for(let r=0;r<n;r++)for(let a=0;a<3;a++){let c=(s+r)%2,h=s*i,u=r*i,d=i/3,p=c?e.createLinearGradient(0,u,0,u+i):e.createLinearGradient(h,0,h+i,0);p.addColorStop(0,Pi(t[0],t[1],.55)),p.addColorStop(.5,t[0]),p.addColorStop(1,Pi(t[0],t[1],.55)),e.fillStyle=p,c?e.fillRect(h+a*d+3,u,d-6,i):e.fillRect(h,u+a*d+3,i,d-6)}}],brick:["Brick","Shapes",["#B4614A","#EADFD2"],.6,(e,t)=>{he(e,t[1]);let n=Ne(6),i=5,s=12,r=1e3/i,a=1e3/s;for(let c=0;c<s;c++)for(let h=0;h<i;h++){let u=Pi(t[0],n()<.5?"#000000":"#ffffff",n()*.14);ze((h+(c%2?.5:0)+.5)*r,(c+.5)*a,r,(d,p)=>{e.fillStyle=u,e.fillRect(d-r/2+5,p-a/2+5,r-10,a-10)})}}],arches:["Boho rainbows","Shapes",["#FBF3E8","#C9775C","#E3B667","#A9B79A"],.7,(e,t)=>{he(e,t[0]);let n=4,i=5,s=1e3/n,r=1e3/i;for(let a=0;a<i*2;a++)for(let c=0;c<n&&!(a>=i);c++){let h=a%2?.5:0}for(let[a,c]of Array.from({length:24},(h,u)=>[u%4,u/4|0]))ze((a+(c%2?.5:0)+.5)*1e3/4,(c+.72)*1e3/6,130,(h,u)=>{e.lineCap="round",e.lineWidth=19,[t[1],t[2],t[3]].forEach((d,p)=>{e.strokeStyle=d,e.beginPath(),e.arc(h,u,80-p*27,Ke,0),e.stroke()})})}],lattice:["Lattice","Shapes",["#7A9A84",Ve],.4,(e,t)=>{he(e,t[0]),vc(e,6,[[0,.2,t[1]]]),e.save(),e.translate(1e3,0),e.scale(-1,1),vc(e,6,[[.8,.2,t[1]]]),e.restore()}],leopard:["Leopard","Animal print",["#F3E3CB","#C9985E","#3B2418"],.6,(e,t)=>{he(e,t[0]);let n=Ne(41),i=an(40,n,.3),s=i.r*.8;e.lineCap="round",i.forEach(r=>ze(r.x,r.y,s*2,(a,c)=>{let h=Ne(r.s),u=s*r.k,d=.84+h()*.34,p=2+(h()*2.4|0),m=h()*6.28;tp(e,a,c,u*.82*Math.sqrt(d),u*.82/Math.sqrt(d),Ne(r.s+9),t[1],.16),e.strokeStyle=t[2];for(let _=0;_<p;_++){let y=m+_*6.28/p,b=6.28/p*(.52+h()*.3),x=null;for(let S=0;S<=9;S++){let T=y+b*S/9,E=u*(.96+h()*.08),I=[a+Math.cos(T)*E*d,c+Math.sin(T)*E/Math.sqrt(d),u*(.3+.26*Math.sin(Ke*S/9)+h()*.05)];x&&(e.lineWidth=(I[2]+x[2])/2,e.beginPath(),e.moveTo(x[0],x[1]),e.lineTo(I[0],I[1]),e.stroke()),x=I}}})),an(26,n,.4,i.map(r=>({...r,k:r.k*1.5}))).forEach(r=>{i.every(a=>Math.hypot(mn(r.x-a.x),mn(r.y-a.y))>s*a.k*1.36+15*r.k)&&ze(r.x,r.y,24,(a,c)=>tp(e,a,c,15*r.k,11*r.k,Ne(r.s),t[2],.22))})}],cheetah:["Cheetah","Animal print",["#E9BC78","#2A1A12"],.5,(e,t)=>{he(e,t[0]),an(120,Ne(17),.35).forEach(n=>ze(n.x,n.y,40,(i,s)=>{let r=Ne(n.s);e.fillStyle=t[1],e.save(),e.translate(i,s),e.rotate(n.a),e.beginPath();let a=7,c=Array.from({length:a},(u,d)=>{let p=24*n.k*(.75+r()*.45),m=d/a*6.283;return[Math.cos(m)*p*1.15,Math.sin(m)*p*.8]}),h=(u,d)=>[(u[0]+d[0])/2,(u[1]+d[1])/2];e.moveTo(...h(c[a-1],c[0])),c.forEach((u,d)=>e.quadraticCurveTo(...u,...h(u,c[(d+1)%a]))),e.fill(),e.restore()}))}],cow:["Cowhide","Animal print",["#FCFAF6","#1D1A19"],.8,(e,t)=>{he(e,t[0]);let n=Ne(77),i=cn(n,5),s=cn(n,10),r=cn(n,22),a=cn(n,5),c=cn(n,5);ps(e,(h,u)=>{let d=h+a(h,u)*.11,p=u+c(h,u)*.11;return i(d,p)+s(d,p)*.42+r(d,p)*.1-.06},t[1],420)}],zebra:["Zebra","Animal print",[Ve,"#171514"],.7,(e,t)=>{he(e,t[0]);let n=ep(31,3,7,.02),i=Ne(8),s=cn(i,2),r=cn(i,5);ps(e,(a,c)=>n(a+s(c,a)*.03,c+s(a,c)*.2+r(a,c)*.05),t[1],460)}],tiger:["Tiger","Animal print",["#E58B2D","#1C120C","#F7C27A"],.7,(e,t)=>{he(e,t[0]);let n=ep(12,4,6,-.16,12),i=Ne(5),s=cn(i,2),r=cn(i,5),a=cn(i,3,4);for(let[c,h]of[[.35,.05],[.7,.22]])ps(e,(u,d)=>a(u,d)-h,Pi(t[0],t[2],c),200);ps(e,(c,h)=>n(c+s(h,c)*.03,h+s(c,h)*.12+r(c,h)*.03)-.02,t[1],460)}],giraffe:["Giraffe","Animal print",["#F3DDB3","#A5652C"],.7,(e,t)=>{he(e,t[0]);let n=Ne(23),i=an(38,n,0),s=cn(n,9),r=cn(n,9);ps(e,(a,c)=>{let h=(a+s(a,c)*.022)*1e3,u=(c+r(a,c)*.022)*1e3,d=1e9,p=1e9;for(let m of i){let _=Math.hypot(mn(h-m.x),mn(u-m.y));_<d?(p=d,d=_):_<p&&(p=_)}return(p-d-24)/30},t[1],460)}],snake:["Snakeskin","Animal print",["#E8DDC6","#8C7A5B","#3C3226"],.5,(e,t)=>{he(e,t[2]);let n=12,i=1e3/n,s=24,r=1e3/s,a=Ne(9),c=cn(a,4),h=cn(a,8);for(let u=0;u<s;u++)for(let d=0;d<n;d++){let p=(d+(u%2?.5:0)+.5)*i,m=(u+.5)*r,_=p/1e3*2%1,y=m/1e3*3%1,b=Math.min(Math.abs(_-.5)+Math.abs(y-.5),1-Math.abs(_-.5)-Math.abs(y-.5)+.12),x=b<.19?.1+h(p/1e3,m/1e3)*.4:b<.32?1.25:.5+h(p/1e3,m/1e3)*.9,S=x>1?Pi(t[1],t[2],.5):Pi(t[0],t[1],Math.max(0,x));ze(p,m,i,(T,E)=>{e.fillStyle=S,e.beginPath(),e.moveTo(T,E-r*.92),e.quadraticCurveTo(T+i*.4,E-r*.25,T+i*.45,E),e.quadraticCurveTo(T+i*.3,E+r*.6,T,E+r*.92),e.quadraticCurveTo(T-i*.3,E+r*.6,T-i*.45,E),e.quadraticCurveTo(T-i*.4,E-r*.25,T,E-r*.92),e.fill()})}}],dalmatian:["Dalmatian","Animal print",[Ve,"#1B1918"],.7,(e,t)=>{he(e,t[0]),an(52,Ne(63),.6).forEach(i=>ze(i.x,i.y,80,(s,r)=>{let a=Ne(i.s),c=8,h=Array.from({length:c},(d,p)=>{let m=36*i.k*(.8+a()*.4),_=p/c*6.283;return[s+Math.cos(_)*m,r+Math.sin(_)*m*.88]}),u=(d,p)=>[(d[0]+p[0])/2,(d[1]+p[1])/2];e.fillStyle=t[1],e.beginPath(),e.moveTo(...u(h[c-1],h[0])),h.forEach((d,p)=>e.quadraticCurveTo(...d,...u(d,h[(p+1)%c]))),e.fill()}))}],camo:["Camo","Animal print",["#A89F7C","#6E7449","#4A4A33","#2E2A22"],.8,np],pinkcamo:["Pink camo","Animal print",["#F6D3DA","#E79AAE","#B9607C","#5B3A44"],.8,np],paws:["Paw prints","Animal print",["#F8E9DF","#8A5A3C"],.6,Ce([["paw",1]],{n:22,turn:.7})],feathers:["Feathers","Animal print",["#F4EDE2","#6B7F78","#B98A5E"],.7,Ce([["feather",1],["feather",2]],{n:20,turn:3.1})],daisies:["Daisies","Flowers",["#F2C9C0",Ve,"#E9B23C","#7F9C84"],.6,Mc({n:13,petal:12})],ditsy:["Little flowers","Flowers",[ds,"#F4C9CE","#F2D38A","#8FB39C",Ve],.45,Mc({n:26,petal:5,cols:[1,4],vary:.15,fill:1,leaves:1,seed:12})],retrof:["Retro flowers","Flowers",["#F8E6C2","#D9683C","#F6C04E","#B5475A","#E89B3F"],.7,(e,t)=>{he(e,t[0]);let n=an(15,Ne(14),.28),i=Tu(n,3);n.forEach((s,r)=>ze(s.x,s.y,160,(a,c)=>{let h=n.r*s.k*.97;zs(e,a,c,h,6,t[[1,3,4][i[r]]],.62,s.a,.05),ln(e,a,c,h*.3,t[i[r]===2?1:2])}))}],blossoms:["Blossoms","Flowers",["#FBF6F0","#E58E9B","#F1C75B","#8FAC97","#C3A7D3","#F2B27A"],.7,Mc({n:17,petal:6,two:1,cols:[1,4,5],vary:.25,seed:21})],sunf:["Sunflowers","Flowers",["#F7EEDC","#F2B327","#4B2C16","#7E9367"],.75,Mc({n:9,petal:17,two:1,vary:.15,seed:5})],roses:["Roses","Flowers",["#FAF1EA","#E08A95","#A8465A","#87A08A"],.7,(e,t)=>{he(e,t[0]);let n=Ne(16),i=an(12,n,.16),s=i.r*.74;i.forEach(r=>ze(r.x,r.y,s*2,(a,c)=>{for(let h=0;h<3;h++){let u=r.a+h*2.1;ks(e,a+Math.cos(u)*s*r.k*.75,c+Math.sin(u)*s*r.k*.75,s*.66,s*.2,u,t[3],Ei(t[0],.55))}Sv(e,a,c,s*r.k,t[1],t[2],r.a)})),an(26,n,.2,i.map(r=>({...r,k:r.k*1.75}))).forEach(r=>{i.every(a=>Math.hypot(mn(r.x-a.x),mn(r.y-a.y))>s*a.k*1.45+14)&&ze(r.x,r.y,20,(a,c)=>ln(e,a,c,9,t[1]))})}],tulips:["Tulips","Flowers",["#EAF1EC","#D9708A","#F0B45C","#9A7BB3"],.6,Ce([["tulip",1],["tulip",2],["tulip",3]],{n:22,turn:.3})],sprigs:["Sprigs","Flowers",[wn,jo,"#A9BFAB"],.6,Ce([["sprig",1],["fern",2],["branch",1]],{n:22,turn:3,dots:1})],leaves:["Leaves","Flowers",["#F6F1E6","#8FAA93","#B9C9AF","#6E8C78"],.6,(e,t)=>{he(e,t[0]);let n=an(46,Ne(20),.1);n.forEach((i,s)=>ze(i.x,i.y,120,(r,a)=>ks(e,r-Math.cos(i.a)*n.r,a-Math.sin(i.a)*n.r,n.r*2,n.r*.56,i.a,t[1+s%3],Ei(t[0],.7))))}],eucalyptus:["Eucalyptus","Flowers",["#FBFAF6","#8FB09A","#B4CDB6","#6B8F78"],.7,(e,t)=>{he(e,t[0]);let n=an(13,Ne(44),0),i=n.r*1.3;n.forEach(s=>ze(s.x,s.y,i*1.25,(r,a)=>{let c=Ne(s.s);e.save(),e.translate(r,a),e.rotate(s.a),e.strokeStyle=t[3],e.lineWidth=5,e.lineCap="round",e.beginPath(),e.moveTo(-i,0),e.quadraticCurveTo(0,i*.16,i*.82,0),e.stroke();for(let h=0;h<6;h++){let u=h/5.6,d=-i*.78+u*i*1.5,p=i*.08*(1-(d/i)**2),m=i*(.3-u*.15);for(let _ of[-1,1])e.save(),e.translate(d,p),e.rotate(_*(.95-u*.3)+(c()-.5)*.2),e.fillStyle=t[1+(h+(_>0?1:0))%3],e.beginPath(),e.moveTo(0,0),e.bezierCurveTo(m*.15,-m*.62,m*1.1,-m*.72,m*1.18,0),e.bezierCurveTo(m*1.1,m*.72,m*.15,m*.62,0,0),e.fill(),e.strokeStyle=Ei(t[0],.45),e.lineWidth=2.5,e.beginPath(),e.moveTo(m*.12,0),e.lineTo(m*.95,0),e.stroke(),e.restore()}ks(e,i*.78,0,i*.22,i*.07,0,t[1]),e.restore()}))}],vines:["Climbing vines","Flowers",["#FBF7F0","#6E8C78","#E08A95"],.7,(e,t)=>{he(e,t[0]);for(let n=0;n<4;n++){let i=s=>125+n*250+Math.sin(s/1e3*Ke*4+n*Ke)*42;e.strokeStyle=t[1],e.lineWidth=8,e.beginPath();for(let s=-10;s<=1010;s+=10)e.lineTo(i(s),s);e.stroke();for(let s=0;s<12;s++){let r=(s+.5)*1e3/12,a=s%2?1:-1;for(let c of[-1e3,0,1e3])r+c>-90&&r+c<1090&&(ks(e,i(r),r+c,74,20,a>0?-.6:Ke+.6,t[1],Ei(t[0],.6)),s%3===0&&(zs(e,i(r)-a*42,r+c+6,26,5,t[2],.5,s),ln(e,i(r)-a*42,r+c+6,7,t[0])))}}}],cherries:["Cherries","Flowers",["#FDF1EC","#C4283A","#6B8F5E"],.6,(e,t)=>{he(e,t[0]);let n=Ne(27),i=an(17,n,0),s=i.r*.95;i.forEach(r=>ze(r.x,r.y,s*1.1,(a,c)=>{e.save(),e.translate(a,c),e.rotate((Ne(r.s)()-.5)*.9),e.strokeStyle=t[2],e.lineWidth=s*.07,e.lineCap="round";for(let h of[-1,1])e.beginPath(),e.moveTo(s*.1,-s*.8),e.quadraticCurveTo(h*s*.22,-s*.3,h*s*.4,s*.32),e.stroke();ks(e,s*.1,-s*.8,s*.66,s*.2,.2,t[2],Ei(t[0],.5));for(let h of[-1,1])ln(e,h*s*.4,s*(.46+h*.04),s*.33,t[1]),ln(e,h*s*.4-s*.11,s*(.34+h*.04),s*.07,Ei("#FFFFFF",.75));e.restore()}))}],berries:["Strawberries","Flowers",["#FBE4E2","#D2374A","#6B9A5E"],.6,Ce([["strawberry",1]],{n:22,turn:.5,dots:1})],lemons:["Lemons","Flowers",["#DDEBF0","#F6CF4B","#6E9A63"],.6,(e,t)=>{he(e,t[0]);let n=an(18,Ne(33),0),i=n.r*.9;n.forEach(s=>ze(s.x,s.y,i*1.2,(r,a)=>{e.save(),e.translate(r,a),e.rotate(s.a),ks(e,i*.55,-i*.1,i*.7,i*.2,-.7,t[2],Ei(t[0],.5)),e.fillStyle=t[1],e.beginPath(),e.moveTo(-i*.92,0),e.bezierCurveTo(-i*.7,-i*.1,-i*.6,-i*.56,0,-i*.56),e.bezierCurveTo(i*.6,-i*.56,i*.62,-i*.1,i*.78,0),e.bezierCurveTo(i*.62,i*.1,i*.6,i*.56,0,i*.56),e.bezierCurveTo(-i*.6,i*.56,-i*.7,i*.1,-i*.92,0),e.fill(),e.strokeStyle=Ei("#FFFFFF",.6),e.lineWidth=i*.07,e.lineCap="round",e.beginPath(),e.arc(0,0,i*.4,-2.5,-1.5),e.stroke(),e.restore()}))}],bandana:["Bandana","Western",["#A32A2F",Ve],.7,(e,t)=>{he(e,t[0]);let n=1e3/2;for(let[s,r]of[[0,0],[1,0],[0,1],[1,1]]){let a=(s+.5)*n,c=(r+.5)*n;for(let h=0;h<4;h++){let u=h*Ke/2+((s+r)%2?Ke/4:0);ze(a+Math.cos(u)*n*.3,c+Math.sin(u)*n*.3,n*.3,(d,p)=>bv(e,d,p,n*.17,u+Ke/2,t))}rp(e,a,c,n*.1,8,t[1],t[0],0),ze(s*n,r*n,90,(h,u)=>{zs(e,h,u,n*.11,4,t[1],.4,(s+r)%2?0:Ke/4),ln(e,h,u,n*.025,t[0])})}let i=Ne(4);for(let s=0;s<20;s++)for(let r=0;r<20;r++){let a=(s+.5)*50,c=(r+.5)*50,h=e.getTransform().a,u=e.getImageData(Math.floor((a-17)*h),Math.floor((c-17)*h),Math.max(1,Math.ceil(34*h)),Math.max(1,Math.ceil(34*h))).data,d=Ur(t[0]),p=1;for(let m=0;m<u.length&&p;m+=4)Math.abs(u[m]-d[0])+Math.abs(u[m+1]-d[1])+Math.abs(u[m+2]-d[2])>12&&(p=0);p&&ln(e,a,c,7,t[1])}}],boots:["Boots and hats","Western",["#F3E6D2","#7A3E22","#B5313A","#2F6B73"],.75,Ce([["boot",1],["hat",2],["star",3,.5],["horseshoe",3,.8]],{n:20,turn:.3})],shoes:["Horseshoes","Western",["#C49A6C","#4A2A1B"],.5,Ce([["horseshoe",1]],{n:22,turn:.9})],horns:["Longhorns","Western",["#EFE2CF","#5A3320","#B5313A"],.7,Ce([["longhorn",1],["star",2,.42]],{n:24,turn:.12,dots:0})],cacti:["Cactus","Western",["#F8E6DB","#5E8A6B","#D9708A"],.6,Ce([["cactus",1],["cactus",1],["flower",2,.5]],{n:24,turn:.12})],bolts:["Lightning bolts","Western",["#F7C9D3","#C4275F",Ve],.5,Ce([["bolt",1],["bolt",2],["star",1,.5]],{n:24,turn:.3})],westar:["Western stars","Western",[ds,"#EADBC0"],.5,Ce([["star",1]],{n:26,turn:.6,vary:.35})],aztec:["Southwest diamonds","Western",["#F3E6D2","#B5482F","#2F7F80","#3B2418"],.7,(e,t)=>{he(e,t[0]);let n=4,i=4,s=1e3/n,r=1e3/i,a=(c,h,u,d)=>{e.fillStyle=d;let p=7;for(let m=0;m<p;m++){let _=(m+.5)/p*2-1,y=u*s*(1-Math.abs(_)*.86),b=u*r*2/p;e.fillRect(c-y/2,h+_*u*r-b/2-.5,y,b+1)}};for(let c=0;c<i;c++)for(let h=0;h<n;h++)ze((h+(c%2?.5:0)+.5)*s,(c+.5)*r,s,(u,d)=>{a(u,d,.78,t[c%2?1:2]),a(u,d,.54,t[0]),a(u,d,.34,t[3]),a(u,d,.14,t[0])})}],hens:["Hens","Farmhouse",[wn,"#A6432F","#3D3F3C"],.7,Ce([["hen",1],["hen",2],["chick",1,.6]],{n:20,turn:.08,dots:1})],barns:["Barnyard","Farmhouse",["#EFE9DC","#A32A2F","#3D3F3C","#7A9A84"],.8,Ce([["barn",1],["cowside",2],["tractor",3],["pig",1,.8],["milkcan",2,.8]],{n:20,turn:.08,dots:1})],cows:["Cow faces","Farmhouse",["#F9DFE0","#2B2926"],.6,Ce([["cow",1]],{n:20,turn:.12})],wire:["Chicken wire","Farmhouse",[wn,"#8C8C85"],.5,(e,t)=>{he(e,t[0]);let n=6,i=1e3/n,s=6,r=1e3/s;e.strokeStyle=t[1],e.lineWidth=9,e.lineJoin=e.lineCap="round";for(let a=-1;a<=s;a++)for(let c=-1;c<=n;c++){let h=(c+((a%2+2)%2?.5:0)+.5)*i,u=a*r;e.beginPath(),e.moveTo(h-i/2,u+r*.33),e.lineTo(h,u),e.lineTo(h+i/2,u+r*.33),e.stroke(),e.lineWidth=16,e.beginPath(),e.moveTo(h-i/2,u+r*.33),e.lineTo(h-i/2,u+r),e.stroke(),e.lineWidth=9}}],bees:["Bees","Farmhouse",["#FBEFC9","#3B2E1C","#E9A92F"],.6,Ce([["bee",1],["hexagon",2,.5],["bee",1]],{n:22,turn:.8})],linen:["Linen","Farmhouse",["#E9E0CF","#B9AB92"],.4,(e,t)=>{he(e,t[0]);let n=Ne(2);e.fillStyle=t[1];for(let i of[0,1])for(let s=0;s<125;s++){e.globalAlpha=.08+n()*.28;let r=2+n()*3;i?e.fillRect(s*8,0,r,1e3):e.fillRect(0,s*8,1e3,r)}e.globalAlpha=1}],trees:["Christmas trees","Holidays",["#F6F2E9","#2F5D46","#A62B2F","#7FA08A"],.6,Ce([["tree",1],["tree",3,.8],["star",2,.4]],{n:26,turn:.1,dots:1})],snow:["Snowflakes","Holidays",["#3F5F7F",Ve],.6,Ce([["snowflake",1]],{n:24,turn:.5,vary:.4,dots:1})],xmas:["Christmas mix","Holidays",[Ve,$o,"#2F5D46","#C9973F"],.75,Ce([["stocking",1],["holly",2],["candycane",1],["bell",3],["ball",2,.85]],{n:22,turn:.3,dots:1})],ginger:["Gingerbread","Holidays",["#F9E9E0","#9A5B34","#B5313A"],.65,Ce([["ginger",1],["candycane",2,.9]],{n:22,turn:.25,dots:1})],love:["Hearts","Holidays",["#FBE3E6","#C4283A","#E58E9B",Ve],.5,Ce([["heart",1],["heart",2],["heart",3]],{n:28,turn:.4,vary:.3})],clovers:["Shamrocks","Holidays",["#EDF4E8","#3F7F4C","#86B27A"],.5,Ce([["clover",1],["clover",2]],{n:26,turn:.5,vary:.2})],easter:["Easter","Holidays",["#EAF3F5","#E99AB0","#8FBFA0","#F1CB62","#A58CC4"],.7,Ce([["bunny",1],["egg",2,.85],["carrot",3],["egg",4,.85]],{n:22,turn:.25,dots:1})],july:["Stars and fireworks","Holidays",[Ve,"#B22234","#2D3E69"],.6,Ce([["star",1],["star",2],["firework",1],["star",2,.7]],{n:26,turn:.4})],ghosts:["Ghosts and pumpkins","Holidays",["#2B2733",Ve,"#E9832B","#8B6FB0"],.65,Ce([["ghost",1],["pumpkin",2],["moon",3,.8]],{n:21,turn:.22,dots:1})],pumpkins:["Pumpkins","Holidays",["#F6EBDA","#D9742E","#7A8B5A","#B4532A"],.65,Ce([["pumpkin",1],["leaf",2,.75],["pumpkin",3]],{n:21,turn:.25,dots:1})],thanks:["Turkeys","Holidays",["#F3E3C6","#8A4A26","#C8632F"],.65,Ce([["turkey",1],["leaf",2,.7]],{n:22,turn:.2})],lights:["Fireworks","Holidays",["#1F2B4A","#F2C230","#E8505B","#9AD0E0"],.7,Ce([["firework",1],["firework",2],["firework",3]],{n:16,turn:1,vary:.35,dots:1})],baseball:["Baseballs","School and sports",["#7FA08A",Ve,"#C4262E"],.6,vu("ball")],softball:["Softballs","School and sports",["#2B2926","#E4EE4F","#C4262E"],.6,vu("ball")],football:["Footballs","School and sports",["#EFE6D8","#7A4223"],.6,vu("football")],hoops:["Basketballs","School and sports",["#F3E8DC","#D9702C"],.6,Ce([["basketball",1]],{n:18,turn:1})],soccer:["Soccer balls","School and sports",["#DCEADF","#26302B"],.6,Ce([["soccer",1]],{n:18,turn:1})],volley:["Volleyballs","School and sports",["#F4D5DC","#3B4C6B"],.6,Ce([["volleyball",1]],{n:18,turn:1})],cheer:["Cheer","School and sports",[Ve,"#C4275F","#2B2926"],.65,Ce([["megaphone",1],["bow",2],["star",1,.5]],{n:22,turn:.3})],school:["Back to school","School and sports",["#FBF4DD","#C4323A","#E3A72F","#3F6B8A"],.7,Ce([["apple",1],["pencil",2],["book",3],["star",2,.5]],{n:22,turn:.35,dots:1})],notebook:["Notebook paper","School and sports",["#FDFDFA","#9CC3DC","#E58E9B"],.8,(e,t)=>{he(e,t[0]),Ai(e,Array.from({length:14},(n,i)=>[i*1e3/14+30,4,t[1]])),Ai(e,[[140,5,t[2]]],1)}],grads:["Graduation","School and sports",["#F4F1EA","#26334D","#C9973F"],.65,Ce([["gradcap",1],["star",2,.5]],{n:24,turn:.3,dots:1})],oak:["Oak","Wood grain",["#E9C898","#B27F45","#6A4320"],.9,Us(0,0)],walnut:["Walnut","Wood grain",["#8A5E3C","#40261A","#1F120B"],.9,Us(0,0)],pine:["Pine boards","Wood grain",["#F2D9AE","#CD9A59","#6B4522"],.9,Us(5,5)],barnwood:["Barnwood","Wood grain",["#B9B2A6","#6E675C","#2E2A25"],.9,Us(6,7)],rustic:["Rustic boards","Wood grain",["#B5794A","#5B3520","#23140C"],.9,Us(6,7)],shiplap:["White shiplap","Wood grain",["#FCFAF5","#E3DCCF","#A79F92"],.9,Us(6,6,0)],bluewood:["Painted boards","Wood grain",["#A9C5C4","#6F9593","#33504F"],.9,Us(6,6)],rainbow:["Rainbows","Baby and fun",["#FBF4EC","#E99AB0","#7FB2C4","#E9B65A"],.6,Ce([["rainbow",1],["cloud",2,.85],["sun",3,.85]],{n:20,turn:.12,dots:1})],clouds:["Clouds","Baby and fun",["#BFD9E6",Ve],.6,Ce([["cloud",1]],{n:20,turn:.06,vary:.3})],night:["Moon and stars","Baby and fun",["#33405E","#F3DB9A",Ve],.6,Ce([["moon",1],["star",2,.5],["star",1,.7]],{n:26,turn:.4,dots:1})],dinos:["Dinosaurs","Baby and fun",["#EEF3E4","#6E9A6B","#E08B4F","#5E8FA3"],.65,Ce([["dino",1],["dino",2],["dino",3],["leaf",1,.6]],{n:22,turn:.15})],woodland:["Woodland","Baby and fun",["#F6EFE4","#C8703A","#6E5A48","#7A9A84"],.7,Ce([["fox",1],["bear",2],["pinetree",3],["mushroom",1,.75]],{n:21,turn:.1,dots:1})],sea:["Under the sea","Baby and fun",["#D8EBEE","#3F7F93","#E8836B","#F0C26A"],.65,Ce([["whale",1],["shell",2,.8],["turtle",1],["fish",3,.85]],{n:22,turn:.25,dots:1})],flutter:["Butterflies","Baby and fun",["#F5EEF6","#A58CC4","#E58E9B","#6FA8B8"],.6,Ce([["butterfly",1],["butterfly",2],["butterfly",3]],{n:22,turn:.6,vary:.2})],shrooms:["Mushrooms","Baby and fun",["#F5E9D6","#B5402F","#7A8B5A"],.6,Ce([["mushroom",1],["fern",2,.85]],{n:22,turn:.25,dots:1})],bows:["Bows","Baby and fun",["#FDF0F0","#E58E9B","#C4627A"],.55,Ce([["bow",1],["bow",2]],{n:24,turn:.3,dots:1})],sweets:["Sweets","Baby and fun",["#FDEBEF","#D9708A","#8A5A3C","#6FB3AE"],.65,Ce([["cupcake",1],["icecream",2],["heart",3,.55]],{n:22,turn:.25,dots:1})]};var xb=[...new Set(Object.values(bc).map(e=>e[1]))];function op(e){let[t,n,i,s]=e.slice(2).split("|"),r=t.startsWith("toss.")?t.slice(5):"",a=r?["Your own","",[wn,jo],.55,Ce([[r,1]],{n:22,turn:.3})]:bc[t];if(!a)return null;let c=(n||"").split(",").filter(h=>/^#[0-9a-f]{6}$/i.test(h));return{id:t,P:a,n:a[0],C:a[2].map((h,u)=>c[u]||h),s:Math.max(.1,Math.min(6,+i||1)),t:+s||0}}var Br=new Map;function ap(e,t=1e3){let n=t<=260?256:t<=560?512:t<=1200?1024:2048,i=`${n}|${e.id}|${e.C}`,s=Br.get(i);if(s)return Br.delete(i),Br.set(i,s),s;s=Sc(n,n);let r=s.getContext("2d",{willReadFrequently:e.id==="bandana"});r.scale(n/1e3,n/1e3);try{e.P[4](r,e.C)}catch(c){console.warn("pattern",e.id,c),he(r,e.C[0])}Br.set(i,s);let a=0;for(let[c,h]of[...Br].reverse())a+=h.width**2,a>26e6&&Br.delete(c);return s}var qe=2048,Vs=656,Oe=Vs;function Dn(e){return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var Hs=(e=qe,t=Oe)=>{let n=document.createElement("canvas");return n.width=e,n.height=t,n};function Qo(e,t,n,i,s,r=.35,a=8,c=1,h=1){let u=s()*6.28,d=Array.from({length:a},(m,_)=>{let y=u+_/a*Math.PI*2,b=i*(1-r+s()*r*2);return[t+Math.cos(y)*b*c,n+Math.sin(y)*b*h]});e.beginPath();let p=(m,_)=>[(m[0]+_[0])/2,(m[1]+_[1])/2];e.moveTo(...p(d[a-1],d[0]));for(let m=0;m<a;m++)e.quadraticCurveTo(...d[m],...p(d[m],d[(m+1)%a]));e.closePath()}function ta(e,t,n,i,s,r,a,c=1){e.fillStyle=i,e.fillRect(0,0,t,n);for(let d=0;d<9;d++){let p=e.createLinearGradient(0,a()*n,0,a()*n);p.addColorStop(0,"transparent"),p.addColorStop(.5,d%2?r:s),p.addColorStop(1,"transparent"),e.globalAlpha=.08,e.fillStyle=p,e.fillRect(0,0,t,n)}let h=t*(.2+a()*.6),u=n*(.2+a()*.6);for(let d=-20;d<n+20;d+=(3+a()*6)/c){e.globalAlpha=.05+a()*.22,e.strokeStyle=a()>.3?s:r,e.lineWidth=.6+a()*1.8,e.beginPath();let p=.002+a()*.001,m=a()*.5;for(let _=0;_<=t;_+=32){let y=(d-u)/90,b=Math.exp(-((_-h)**2)/9e4)*Math.exp(-y*y)*Math.sign(y||1)*26,x=d+Math.sin(_*p+d*.012+m)*9+b;_?e.lineTo(_,x):e.moveTo(_,x)}e.stroke()}e.globalAlpha=.22,e.fillStyle=s;for(let d=0;d<t*n/5200;d++)e.fillRect(a()*t,a()*n,7+a()*22,1);e.globalAlpha=1}function Gs(e,t,n,i=.035){e.fillStyle=t,e.fillRect(0,0,qe,Oe);for(let s=0;s<900;s++)e.globalAlpha=n()*i,e.fillStyle=n()>.5?"#fff":"#6b5a4a",e.fillRect(n()*qe-100,n()*Oe,80+n()*420,1+n()*2);e.globalAlpha=1}function Yi(e,t,n,i){for(let s of[-qe,0,qe])for(let r of[-Oe,0,Oe])e+s>-n&&e+s<qe+n&&t+r>-n&&t+r<Oe+n&&i(e+s,t+r)}function Qn(e,t=qe,n=Oe){let i=e.canvas,s=i.width/t;for(let[r,a,c]of[[1,0,.16],[0,1,.22]]){let h=Hs(i.width,i.height),u=h.getContext("2d"),d=Hs(h.width,h.height),p=d.getContext("2d");for(let m of[-.5,.5])u.drawImage(i,m*r*h.width,m*a*h.height);for(let m of[0,1]){let _=m?1-c:c,y=p.createLinearGradient(m*r*d.width,m*a*d.height,_*r*d.width,_*a*d.height);y.addColorStop(0,"#000"),y.addColorStop(.1,"#000"),y.addColorStop(1,"rgba(0,0,0,0)"),p.fillStyle=y,p.fillRect(0,0,d.width,d.height)}u.globalCompositeOperation="destination-in",u.drawImage(d,0,0),e.drawImage(h,0,0,h.width,h.height,0,0,t,n)}}var wc=(e,t)=>e-t*Math.round(e/t),Au=(e,t)=>Math.hypot(wc(e.x-t.x,qe),wc(e.y-t.y,Oe));function kr(e,t,n=0,i=0,s=[],r=8){e=Math.round(e*Oe/Vs);let a=Array.from({length:e},()=>({x:t()*qe,y:t()*Oe,k:1+(t()*2-1)*n,seed:t()*1e9|0})),c=[...a,...s],h=Math.sqrt(qe*Oe/(e+s.reduce((u,d)=>u+d.k*d.k,0)))*1.26;for(let u=0;u<110;u++)for(let d of a){let p=0,m=0;for(let _ of c){if(_===d)continue;let y=wc(d.x-_.x,qe),b=wc(d.y-_.y,Oe),x=Math.hypot(y,b)||1,S=h*(d.k+_.k)/2;if(x<S){let T=(S-x)/x;p+=y*T,m+=b*T}}d.x=(d.x+p*.16+qe)%qe,d.y=(d.y+m*.16+Oe)%Oe}if(i){for(let u=0;u<4;u++)for(let d of a)for(let p of c)if(p!==d){let m=Au(d,p)-r,_=p.r||i*p.k;if(m<d.k*i+_)if(p.r)d.k=Math.max(0,(m-_)/i);else{let y=m/(d.k*i+_);d.k*=y,p.k*=y}}}return a.filter(u=>u.k>.25)}function lp(e,t,n,i,s,r){let a=[];for(let c of kr(t,e,.3,n*1.34,[],4)){let h=n*c.k;a.push(c),Yi(c.x,c.y,n*1.6,(u,d)=>{let p=Dn(c.seed),m=p()*6.28,_=2+(p()*2.4|0),y=h,b=.86+p()*.34;s&&s(u,d,y,Dn(c.seed+9));for(let x=0;x<_;x++){let S=m+x*6.28/_,T=6.28/_*(.52+p()*.3),E=[];for(let I=0;I<=9;I++){let D=S+T*I/9,P=y*(.96+p()*.08);E.push([u+Math.cos(D)*P*b,d+Math.sin(D)*P/Math.sqrt(b),y*(.3+.26*Math.sin(Math.PI*I/9)+p()*.05)])}i(E)}})}for(let c of kr(t*.55,e,.4,12,a.map(h=>({...h,k:h.k*1.5,r:h.k*n*1.36})),5))Yi(c.x,c.y,40,(h,u)=>r(h,u,12*c.k,Dn(c.seed)))}var Tc=e=>t=>t.forEach((n,i)=>{if(!i)return;let s=t[i-1];e.lineWidth=(n[2]+s[2])/2,e.beginPath(),e.moveTo(s[0],s[1]),e.lineTo(n[0],n[1]),e.stroke()});function Eu(e,t,n,i,s,r,a,c="rgba(60,85,66,.35)"){e.save(),e.translate(t,n),e.rotate(i);let h=e.createLinearGradient(0,-r,0,r);h.addColorStop(0,a[0]),h.addColorStop(.5,a[1]),h.addColorStop(.52,a[2]),h.addColorStop(1,a[1]),e.fillStyle=h,e.beginPath(),e.moveTo(0,0),e.bezierCurveTo(s*.2,-r*1.25,s*.85,-r*1.1,s,0),e.bezierCurveTo(s*.85,r*1.1,s*.2,r*1.25,0,0),e.fill(),e.strokeStyle=c,e.lineWidth=2,e.beginPath(),e.moveTo(0,0),e.lineTo(s*.93,0),e.stroke(),e.lineWidth=1;for(let u=1;u<5;u++)for(let d of[-1,1])e.beginPath(),e.moveTo(s*u*.18,0),e.lineTo(s*(u*.18+.16),d*r*.62),e.stroke();e.restore()}function Tv(e,t,n,i,s,r,a=1){let c=[["#A9C0AE","#8FAC97","#7C9A86"],["#C2D2C4","#A8BEAE","#93AC9B"],["#8CA795","#738F7E","#64806F"]],h=t,u=n,d=i;e.lineCap="round";let p=[];for(let m=0;m<s;m++){let _=h+Math.cos(d)*46*a,y=u+Math.sin(d)*46*a;e.strokeStyle="#7E8B6E",e.lineWidth=(5-3*m/s)*a,e.beginPath(),e.moveTo(h,u),e.lineTo(_,y),e.stroke();for(let b of[-1,1])p.push([_,y,d+b*(.85+r()*.35),(76-m*3)*a*(.85+r()*.3),(30-m)*a,c[r()*3|0]]);h=_,u=y,d+=(r()-.5)*.1}p.push([h,u,d,66*a,25*a,c[1]]),p.forEach(m=>Eu(e,...m))}function cp(e,t,n,i,s,r,a,c,h="rgba(120,60,60,.25)"){let u=c()*6;for(let d=0;d<2;d++)for(let p=0;p<s;p++){e.save(),e.translate(t,n),e.rotate(u+(p+d*.5)*6.283/s);let m=i*(d?.78:1),_=e.createLinearGradient(0,0,m,0);_.addColorStop(0,r[1]),_.addColorStop(1,r[0]),e.fillStyle=_,e.strokeStyle=h,e.lineWidth=1.6,e.beginPath(),e.moveTo(0,0),e.bezierCurveTo(m*.3,-m*.42,m*1.05,-m*.34,m,0),e.bezierCurveTo(m*1.05,m*.34,m*.3,m*.42,0,0),e.fill(),e.stroke(),e.restore()}e.fillStyle=a,e.beginPath(),e.arc(t,n,i*.23,0,7),e.fill(),e.fillStyle="rgba(80,45,10,.45)";for(let d=0;d<16;d++){let p=c()*7,m=c()*i*.19;e.beginPath(),e.arc(t+Math.cos(p)*m,n+Math.sin(p)*m,i*.022+.6,0,7),e.fill()}}function wv(e,t,n,i,s){for(let a=0;a<3;a++)for(let h=0;h<17;h++){e.save(),e.translate(t,n),e.rotate((h+a*.37)*6.283/17+(s()-.5)*.1);let u=i*(1-a*.13)*(.92+s()*.13),d=i*.15,p=e.createLinearGradient(i*.25,0,u,0);p.addColorStop(0,["#C77C10","#DB9214","#E5A11B"][a]),p.addColorStop(1,["#F0B326","#F9C534","#FFD24A"][a]),e.fillStyle=p,e.strokeStyle="#6B3D0B",e.lineWidth=2,e.beginPath(),e.moveTo(i*.2,0),e.quadraticCurveTo(u*.6,-d*1.5,u,0),e.quadraticCurveTo(u*.6,d*1.5,i*.2,0),e.fill(),e.stroke(),e.lineWidth=1,e.beginPath(),e.moveTo(i*.3,0),e.lineTo(u*.82,0),e.stroke(),e.restore()}let r=e.createRadialGradient(t,n,0,t,n,i*.36);r.addColorStop(0,"#2C1A10"),r.addColorStop(.6,"#4B2C16"),r.addColorStop(1,"#6E431D"),e.fillStyle=r,e.beginPath(),e.arc(t,n,i*.35,0,7),e.fill();for(let a=0;a<170;a++){let c=a*2.39996,h=Math.sqrt(a/170)*i*.33;e.fillStyle=a%3?"#8A5A28":"#2A180E",e.beginPath(),e.arc(t+Math.cos(c)*h,n+Math.sin(c)*h,i*.013,0,7),e.fill()}}function hp(e,t,n,i,s,r=.45,a=14){let c=(M,w)=>{let B=Array.from({length:M*w},()=>{let U=t()*6.283;return[Math.cos(U),Math.sin(U)]}),F=U=>U*U*U*(U*(U*6-15)+10);return(U,Y)=>{let z=U/qe*M,q=Y/Oe*w,Z=Math.floor(z),Q=Math.floor(q),$=z-Z,ht=q-Q,it=(Ct,nt)=>{let[J,yt]=B[((Q+nt)%w+w)%w*M+((Z+Ct)%M+M)%M];return J*($-Ct)+yt*(ht-nt)},ot=F($),vt=F(ht);return(it(0,0)*(1-ot)+it(1,0)*ot)*(1-vt)+(it(0,1)*(1-ot)+it(1,1)*ot)*vt}},h=c(n,i),u=c(n*2,i*2),d=c(n*4,i*4),p=c(n,i),m=c(n,i),_=(M,w)=>{let B=M+p(M,w)*qe/n*.7,F=w+m(M,w)*Oe/i*.7;return h(B,F)+u(B,F)*r+d(B,F)*r*.28},y=5,b=Math.ceil(qe/a)+y*2,x=Math.ceil(Oe/a)+y*2,S=new Float32Array(b*x);for(let M=0;M<x;M++)for(let w=0;w<b;w++)S[M*b+w]=_((w-y)*a,(M-y)*a);let T=[...S].sort((M,w)=>w-M)[Math.floor(S.length*s)];for(let M=0;M<x;M++)for(let w=0;w<b;w++)(!w||!M||w===b-1||M===x-1)&&(S[M*b+w]=T-.01);let E=new Map,I={},D=(M,w)=>S[w*b+M]-T,P=(M,w,B)=>{let F=`${M},${w},${B}`;if(!I[F]){let U=D(M,w),Y=B?D(M,w+1):D(M+1,w),z=U/(U-Y);I[F]=[((B?M:M+z)-y)*a,((B?w+z:w)-y)*a]}return F};for(let M=0;M<x-1;M++)for(let w=0;w<b-1;w++){let B=D(w,M)>0,F=D(w+1,M)>0,U=D(w+1,M+1)>0,Y=D(w,M+1)>0,z=()=>P(w,M,0),q=()=>P(w+1,M,1),Z=()=>P(w,M+1,0),Q=()=>P(w,M,1),$=(ht,it)=>E.set(ht,it);switch(B+F*2+U*4+Y*8){case 1:$(z(),Q());break;case 2:$(q(),z());break;case 3:$(q(),Q());break;case 4:$(Z(),q());break;case 5:$(z(),Q()),$(Z(),q());break;case 6:$(Z(),z());break;case 7:$(Z(),Q());break;case 8:$(Q(),Z());break;case 9:$(z(),Z());break;case 10:$(q(),z()),$(Q(),Z());break;case 11:$(q(),Z());break;case 12:$(Q(),q());break;case 13:$(z(),q());break;case 14:$(Q(),z())}}for(e.beginPath();E.size;){let M=[],w=E.keys().next().value;for(;E.has(w);){M.push(I[w]);let U=E.get(w);E.delete(w),w=U}if(M.length<9)continue;let B=M.map((U,Y)=>{let z=M.at(Y-1),q=M[(Y+1)%M.length];return[(z[0]+U[0]*2+q[0])/4,(z[1]+U[1]*2+q[1])/4]}),F=(U,Y)=>[(U[0]+Y[0])/2,(U[1]+Y[1])/2];e.moveTo(...F(B.at(-1),B[0])),B.forEach((U,Y)=>e.quadraticCurveTo(...U,...F(U,B[(Y+1)%B.length]))),e.closePath()}e.fill("evenodd")}var up=()=>Oe/Vs,fp=[["#A9BFAB","#8FAA93","#7D9A83"],["#BFCDB5","#A5B89B","#93A88A"]],wu={leopard(e,t,n){Gs(e,"#F6EEE2",n),Qn(e),t.strokeStyle="#5a5a5a",t.lineCap=e.lineCap="round",lp(n,92,40,i=>{e.strokeStyle="#4C3020",Tc(e)(i),Tc(t)(i)},(i,s,r,a)=>{e.fillStyle="#D3AE86",Qo(e,i,s,r*.8,a,.16,8),e.fill()},(i,s,r,a)=>{e.fillStyle="#4C3020",t.fillStyle="#5a5a5a";let c=a();for(let h of[e,t])Qo(h,i,s,r,Dn(c*1e9|0),.22,7,1.15,.9),h.fill()})},cow(e,t,n){Gs(e,"#FCFAF6",n,.03),Qn(e),e.fillStyle="#1D1A19",hp(e,n,12,4*up(),.4,.32)},eucalyptus(e,t,n){Gs(e,"#FBFAF6",n,.03),Qn(e);let i=[],s=5,r=.94,a=46*r;for(let c=0;c<1500;c++){let h={x:n()*qe,y:n()*Oe,seed:n()*1e9|0},u=-Math.PI/2+(n()-.5)*1.3,d=Array.from({length:7},(p,m)=>({x:h.x+Math.cos(u)*a*(m-2.6),y:h.y+Math.sin(u)*a*(m-2.6)}));i.some(p=>p.some(m=>d.some(_=>Au(m,_)<114)))||(i.push(d),Yi(h.x,h.y,260,(p,m)=>Tv(e,p-Math.cos(u)*a*2.8,m-Math.sin(u)*a*2.8,u,s,Dn(h.seed),r)))}for(let c=0;c<2500;c++){let h={x:n()*qe,y:n()*Oe},u=n()*6.28,d=[0,30,60].map(m=>({x:h.x+Math.cos(u)*m,y:h.y+Math.sin(u)*m}));if(i.some(m=>m.some(_=>d.some(y=>Au(_,y)<(m.length>3?88:64)))))continue;i.push(d);let p=fp[c%2];Yi(h.x,h.y,90,(m,_)=>Eu(e,m,_,u,62,22,p))}},wildflower(e,t,n){Gs(e,"#F8DED8",n,.03),Qn(e);let i=[[["#FFFFFF","#F3E4DE"],"#E3B04B"],[["#E58E9B","#C96477"],"#F1C75B"],[["#C3A7D3","#9A7BB3"],"#F1C75B"],[["#F6C25B","#E29B2E"],"#7A4A20"],[["#8FB9C4","#6596A5"],"#F4E3B0"]],s=kr(44,n,.24,64,[],10).map((r,a)=>({...r,i:a}));for(let r of s)Yi(r.x,r.y,130,(a,c)=>{let h=Dn(r.seed)()*6.28;for(let u of[0,2.1,4.2])Eu(e,a+Math.cos(h+u)*40,c+Math.sin(h+u)*40,h+u,58,17,fp[r.i%2])});for(let r of s){let[a,c]=i[r.i%5];Yi(r.x,r.y,80,(h,u)=>cp(e,h,u,62*r.k,6+r.i%3,a,c,Dn(r.seed)))}for(let r of kr(34,n,.2,21,s.map(a=>({...a,k:a.k*1.7,r:a.k*64}))))Yi(r.x,r.y,40,(a,c)=>cp(e,a,c,20*r.k,5,["#fff","#F7D9D3"],"#E3B04B",Dn(r.seed)))},sunflower(e,t,n){ta(e,qe,Oe,"#E3C79A","#A67C48","#F6E6C8",n),Qn(e),e.globalAlpha=.93,e.fillStyle="#4A3230";let i=kr(12,n,.16,130,[],14);for(let s of kr(34,n,.3,56,i.map(r=>({...r,k:r.k*1.75,r:r.k*130})),10))Yi(s.x,s.y,120,(r,a)=>{Qo(e,r,a,44*s.k,Dn(s.seed),.26,9,1.1,.9),e.fill()});e.globalAlpha=1;for(let s of i)Yi(s.x,s.y,160,(r,a)=>wv(e,r,a,126*s.k,Dn(s.seed)))},camo(e,t,n){ta(e,qe,Oe,"#B98A4C","#7A5427","#DDB67C",n),Qn(e);for(let[i,s,r,a]of[["#8E6632",.42,7,4],["#5A3C1C",.3,7,4],["#D3A96C",.22,8,5]])e.globalAlpha=.9,e.fillStyle=i,hp(e,n,r,a*up(),s,.6);e.globalAlpha=1},engraved(e,t,n){ta(e,qe,Oe,"#C28D4B","#7C4F20","#E3B777",n),Qn(e),t.strokeStyle="#222",t.lineCap=e.lineCap="round",lp(n,92,38,i=>{e.strokeStyle="rgba(74,43,17,.92)",Tc(e)(i),Tc(t)(i)},null,(i,s,r,a)=>{e.fillStyle="rgba(74,43,17,.92)",t.fillStyle="#222";let c=a();for(let h of[e,t])Qo(h,i,s,r,Dn(c*1e9|0),.22,7,1.15,.9),h.fill()})},gingham(e,t,n){e.fillStyle="#FCFAF6",e.fillRect(0,0,qe,Oe);let i=82,s=qe/24;e.fillStyle="rgba(126,155,136,.5)";for(let r=0;r<24;r+=2)e.fillRect(r*s,0,s,Oe);for(let r=0;r<Oe;r+=i*2)e.fillRect(0,r,qe,i);e.globalAlpha=.09,e.strokeStyle="#4d6455",e.lineWidth=1;for(let r=-Oe;r<qe;r+=7)e.beginPath(),e.moveTo(r,0),e.lineTo(r+Oe,Oe),e.stroke();e.globalAlpha=1},white(e,t,n){Gs(e,"#FCF9F5",n,.05),Qn(e)},blush(e,t,n){Gs(e,"#F2C3BB",n,.05),Qn(e)},sage(e,t,n){Gs(e,"#ACBEB2",n,.05),Qn(e)},wood(e,t,n){ta(e,qe,Oe,"#DDB47A","#A8783F","#F3D9AE",n),Qn(e)}};function Xs(e,t){Oe=t?Vs*2:Vs;let n=Hs(qe,Oe),i=Hs(t?2:qe/2,t?2:Oe/2),s=n.getContext("2d"),r=i.getContext("2d");if(r.fillStyle="#fff",r.fillRect(0,0,qe,Oe),r.scale(.5,.5),!wu[e]&&bc[e]){let c=qe/3,h=ap(op(`p:${e}|||`),c),u=Math.max(1,Math.round(Oe/c));Oe=Vs;for(let d=0;d<3;d++)for(let p=0;p<u;p++)s.drawImage(h,d*c,p*n.height/u,c,n.height/u);return{color:n,height:i,cut:!1}}try{(wu[e]||wu.white)(s,r,Dn(e.length*97+e.charCodeAt(0)*7))}finally{Oe=Vs}return{color:n,height:i,cut:e==="leopard"||e==="engraved"}}function Ws(e){let t={light:["#E0B77D","#A8783F","#F5DDB4"],walnut:["#6A452B","#3B2314","#8D6240"]}[e],n=Hs(1024,512);return ta(n.getContext("2d"),1024,512,...t,Dn(e.length*31),1.1),Qn(n.getContext("2d"),1024,512),n}function dp(){let e=Hs(1024,512),t=e.getContext("2d"),n=Dn(5);t.fillStyle="#B4681F",t.fillRect(0,0,1024,512);for(let i=0;i<90;i++)t.globalAlpha=.28+n()*.3,t.fillStyle=["#3A1B0A","#5B2B0E","#D98A33"][i%3],Qo(t,n()*1024,n()*512,26+n()*60,n,.45,8,1.3,.8),t.fill();return e}function ea(){let e=Hs(512,512),t=e.getContext("2d"),n=Dn(23);t.fillStyle="#FAFAFA",t.fillRect(0,0,512,512);for(let i=0;i<1500;i++){t.globalAlpha=.05+n()*.1,t.strokeStyle=i%2?"#fff":"#C9C4C0",t.lineWidth=.6+n()*1.6;let s=n()*512,r=n()*512,a=40+n()*120;t.beginPath(),t.moveTo(s,r),t.quadraticCurveTo(s+a/2,r+n()*8-4,s+a,r+n()*6-3),t.stroke()}return e}var Ac=class extends is{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new li;t.deleteAttribute("uv");let n=new Ze({side:xn}),i=new Ze,s=new Lo(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Ge(t,n);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Ps(t,i,6),c=new Ln;c.position.set(-10.906,2.009,1.846),c.rotation.set(0,-.195,0),c.scale.set(2.328,7.905,4.651),c.updateMatrix(),a.setMatrixAt(0,c.matrix),c.position.set(-5.607,-.754,-.758),c.rotation.set(0,.994,0),c.scale.set(1.97,1.534,3.955),c.updateMatrix(),a.setMatrixAt(1,c.matrix),c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),c.updateMatrix(),a.setMatrixAt(2,c.matrix),c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),c.updateMatrix(),a.setMatrixAt(3,c.matrix),c.position.set(2.291,-.756,-2.621),c.rotation.set(0,-.286,0),c.scale.set(1.546,1.552,1.496),c.updateMatrix(),a.setMatrixAt(4,c.matrix),c.position.set(-2.193,-.369,-5.547),c.rotation.set(0,.516,0),c.scale.set(3.875,3.487,2.986),c.updateMatrix(),a.setMatrixAt(5,c.matrix),this.add(a);let h=new Ge(t,zr(50));h.position.set(-16.116,14.37,8.208),h.scale.set(.1,2.428,2.739),this.add(h);let u=new Ge(t,zr(50));u.position.set(-16.109,18.021,-8.207),u.scale.set(.1,2.425,2.751),this.add(u);let d=new Ge(t,zr(17));d.position.set(14.904,12.198,-1.832),d.scale.set(.15,4.265,6.331),this.add(d);let p=new Ge(t,zr(43));p.position.set(-.462,8.89,14.52),p.scale.set(4.38,5.441,.088),this.add(p);let m=new Ge(t,zr(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let _=new Ge(t,zr(100));_.position.set(0,20,0),_.scale.set(1,.1,1),this.add(_)}dispose(){super.dispose();let t=new Set;this.traverse(n=>{n.isMesh&&(t.add(n.geometry),t.add(n.material))});for(let n of t)n.dispose()}};function zr(e){return new Eo({color:0,emissive:16777215,emissiveIntensity:e})}var na=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,Av=1.55,Ev=1.2,Pv=105e4,Cv=16;function Gr(e,{bg:t="#F3EDE6",fov:n=24,floor:i=0,reach:s=8,shade:r=.3,key:a=[-5,9,6],tick:c,place:h}){let u=new fc({antialias:!1,alpha:!0,stencil:!1,depth:!1,powerPreference:"high-performance"});u.setClearColor(0,0),u.shadowMap.enabled=!0,u.shadowMap.type=Rs,u.shadowMap.autoUpdate=!1,u.toneMapping=Fo;let d=u.domElement;d.setAttribute("aria-hidden","true"),e.replaceChildren(d);let p=new is,m=new bn(n,1,.5,120),_=new Nr(u);p.environment=_.fromScene(new Ac,.04,.1,100,{size:128}).texture,p.environmentIntensity=.46;let y=new Er("#FFF7EE",Av),b=new Er("#FFFFFF",Ev),x=new W(...a).setLength(20);y.castShadow=!0,y.shadow.mapSize.set(1536,1536),y.shadow.normalBias=.014,y.shadow.bias=-3e-4,y.shadow.radius=5,Object.assign(y.shadow.camera,{left:-s,right:s,top:s,bottom:-s,near:1,far:42}),b.position.set(1,12,5),p.add(y,b);let S=new Ge(new xi(120,120),new Ao({color:"#5A3B2E",opacity:r}));S.rotation.x=-Math.PI/2,S.position.y=i-.004,S.receiveShadow=!0,p.add(S);let T=new Is(-1,1,1,-1,0,1),E=new Ge(new xi(2,2)),I=new is;I.add(E),E.frustumCulled=!1;let D="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",P={depthTest:!1,depthWrite:!1,vertexShader:D},M=new Yn({...P,uniforms:{t:{value:null}},fragmentShader:"uniform sampler2D t;varying vec2 vUv;void main(){gl_FragColor=min(texture2D(t,vUv),vec4(4.));}",blending:Ml,blendSrc:Ds,blendDst:Ds,blendSrcAlpha:Ds,blendDstAlpha:Ds,toneMapped:!1}),w=new Yn({...P,uniforms:{t:{value:null},s:{value:1}},fragmentShader:`uniform sampler2D t;uniform float s;varying vec2 vUv;void main(){vec4 p=texture2D(t,vUv)*s;gl_FragColor=vec4(p.a>.0001?p.rgb/p.a:vec3(0.),1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
gl_FragColor=vec4(gl_FragColor.rgb*p.a,p.a);}`,blending:Vi,transparent:!0}),B={type:Zn},F=new yn(1,1,{...B,samples:4}),U=new yn(1,1,B),Y=new yn(1,1,{...B,depthBuffer:!1}),z=new Set,q=new Pt,Z=0,Q=!0,$=!1,ht=!0,it=!0,ot=X=>{u.getDrawingBufferSize(q),(X.width!==q.x||X.height!==q.y)&&X.setSize(q.x,q.y)},vt=(X,j)=>{E.material=w,w.uniforms.t.value=X,w.uniforms.s.value=j,u.setRenderTarget(null),u.render(I,T)},Ct=(X,j)=>{let et=1,kt=0;for(;X>0;)et/=j,kt+=et*(X%j),X=Math.floor(X/j);return kt},nt=()=>{z.forEach(X=>{X.castShadow=!1}),u.shadowMap.needsUpdate=!0};function J(){$&&(Z&&(Z=0,Q=!0),Q&&(y.position.copy(x),nt(),Q=!1),ot(F),u.setRenderTarget(F),u.render(p,m),vt(F.texture,1))}function yt(){ot(U),ot(Y);let X=q.x,j=q.y,et=Z+1,kt=Ct(et,2),St=Ct(et,3);y.position.copy(x),y.position.x+=(kt-.5)*5,y.position.y+=(St-.5)*3.6,y.position.z+=(Ct(et,5)-.5)*5,nt(),m.setViewOffset(X,j,kt-.5,St-.5,X,j),u.setRenderTarget(U),u.render(p,m),m.clearViewOffset(),E.material=M,M.uniforms.t.value=U.texture,u.setRenderTarget(Y),Z||u.clear(),u.autoClear=!1,u.render(I,T),u.autoClear=!0,u.setRenderTarget(null),Z++,Q=!0}let Et=0,Xt=0,At=0,zt=0,ne=0,Ut=()=>{!Et&&ht&&it&&(Et=requestAnimationFrame(Zt))};function Zt(X){if(Et=0,!ht)return;Wt(X-Xt);let j=Math.min(.045,(X-Xt)/1e3||.016);Xt=X;let et=c?.(j);et?(et!==1&&(Q=!0),J(),Ut(),clearTimeout(At),At=0):(J(),clearTimeout(At),At=setTimeout(Jt,220))}function Jt(){if(!(!ht||!it||Et||zt>1||!$)){if(Z||(Q=!0),yt(),Z>=Cv){vt(Y.texture,1/Z);return}At=setTimeout(()=>requestAnimationFrame(Jt),24)}}let ut=new Uint8Array(4),lt=u.getContext(),gt=()=>{lt.readPixels(0,0,1,1,lt.RGBA,lt.UNSIGNED_BYTE,ut);let X=performance.now();return J(),lt.readPixels(0,0,1,1,lt.RGBA,lt.UNSIGNED_BYTE,ut),performance.now()-X};function Wt(X){if(!(X>600||document.hidden)){if(X<34){ne=Math.max(0,ne-.5);return}if(!(++ne<6||zt>2)){if(gt()<18){ne=-60;return}ne=0,zt++,zt===2&&(y.shadow.mapSize.set(768,768),y.shadow.map?.dispose(),y.shadow.map=null,Q=!0),qt()}}}let Tt=()=>{clearTimeout(At),Et||(Xt=performance.now(),Ut())},se=(X,j)=>{m.aspect=X/j,m.updateProjectionMatrix(),h?.(m)};function qt(){let X=e.clientWidth,j=e.clientHeight;!X||!j||(u.setPixelRatio(Math.min(devicePixelRatio||1,1.5,Math.sqrt(Pv/(X*j)))*[1,.8,.62,.5][zt]),u.setSize(X,j),se(X,j),Q=!0,J(),Tt())}let me=0,ge=0,be=new ResizeObserver(()=>{(e.clientWidth!==me||e.clientHeight!==ge)&&(me=e.clientWidth,ge=e.clientHeight,qt())});be.observe(e);let O=new IntersectionObserver(([X])=>{it=X.isIntersecting,it?Tt():(cancelAnimationFrame(Et),Et=0,clearTimeout(At))});return O.observe(e),{scene:p,cam:m,renderer:u,cv:d,soft:z,wake:Tt,size:qt,begin:()=>{u.setRenderTarget(F);let X=u.compileAsync(p,m);return u.setRenderTarget(null),X.catch(()=>{}).then(()=>{ht&&($=!0,qt())})},touch:()=>{Q=!0,Tt()},quick:J,photo(X,j,et=20){let kt=u.getPixelRatio();u.setPixelRatio(1),u.setSize(X,j,!1),se(X,j),Z=0;for(let R=0;R<et;R++)yt();vt(Y.texture,1/Z);let St=document.createElement("canvas");St.width=X,St.height=j;let Gt=St.getContext("2d");return Gt.fillStyle=t,Gt.fillRect(0,0,X,j),Gt.drawImage(d,0,0),u.setPixelRatio(kt),St},dispose(){ht=!1,cancelAnimationFrame(Et),clearTimeout(At),be.disconnect(),O.disconnect(),p.traverse(X=>{X.geometry?.dispose(),X.material&&[].concat(X.material).forEach(j=>j.dispose())}),[F,U,Y].forEach(X=>X.dispose()),_.dispose(),u.dispose(),u.forceContextLoss()}}}var qi=(e,t,n,i=170,s=16)=>(e.v+=((t-e.x)*i-e.v*s)*n,e.x+=e.v*n,Math.abs(t-e.x)+Math.abs(e.v)*.05>.0015);var Ci=17,qs=6.2,sa=9.7,Ic=3.1,Un=new W,Ys=new W;function Pu(e){let t=e.y/qs,n=(qs+e.z)*Math.sin(t),i=(qs+e.z)*Math.cos(t)-qs,s=e.x/Ci;return e.set((Ci+i)*Math.sin(s),n,(Ci+i)*Math.cos(s)-Ci)}function Ec(e){let t=e.attributes.position,n=e.attributes.normal;for(let i=0;i<t.count;i++){Un.fromBufferAttribute(t,i),Ys.fromBufferAttribute(n,i);let s=Un.y/qs,r=Un.x/Ci,a=Ys.y*Math.cos(s)+Ys.z*Math.sin(s),c=-Ys.y*Math.sin(s)+Ys.z*Math.cos(s);n.setXYZ(i,Ys.x*Math.cos(r)+c*Math.sin(r),a,-Ys.x*Math.sin(r)+c*Math.cos(r)),Pu(Un),t.setXYZ(i,Un.x,Un.y,Un.z)}return e.computeBoundingSphere(),e}var Iv=new yc(.6,18);function ia(e,t,n=.03,i=0,s=2,r=10){let a=new Wn(e,{depth:t,bevelEnabled:n>0,bevelThickness:n,bevelSize:n,bevelOffset:-n,bevelSegments:s,curveSegments:r});return[0,1].map(c=>{let h={position:[],normal:[],uv:[]};a.groups.filter(d=>d.materialIndex===c).forEach(d=>{for(let p in h){let m=a.attributes[p];for(let _=d.start*m.itemSize,y=(d.start+d.count)*m.itemSize;_<y;_++)h[p].push(m.array[_])}});let u=new on;for(let d in h)u.setAttribute(d,new we(h[d],d==="uv"?2:3));return u=Iv.modify(u),u.translate(0,0,i),a.dispose(),u})}function Pc(e,t,n){let i=e.attributes.position,s=[];for(let r=0;r<i.count;r++)s.push(i.getX(r)/t+.5,i.getY(r)/n+.5);return e.setAttribute("uv",new we(s,2)),e}function Cc(e,t,n){let i=new Xn,s=-e/2,r=-t/2;return i.moveTo(s+n,r),i.lineTo(s+e-n,r),i.absarc(s+e-n,r+n,n,-Math.PI/2,0),i.lineTo(s+e,r+t-n),i.absarc(s+e-n,r+t-n,n,0,Math.PI/2),i.lineTo(s+n,r+t),i.absarc(s+n,r+t-n,n,Math.PI/2,Math.PI),i.lineTo(s,r+n),i.absarc(s+n,r+n,n,Math.PI,Math.PI*1.5),i}var ue=1e3;function Zs(e,t){let n=[],i=0,s="";for(let r of t){let a=e[r];if(!a)continue;s&&e.kern&&(i+=e.kern(s,r)),s=r;let c=null,h=0,u=0,d=a.p.split(" ");for(let p=0;p<d.length;){let m=d[p++],_=()=>+d[p++];if(m==="M")c&&n.push(c),h=_(),u=_(),c=[[i+h,u]];else if(m==="L")h=_(),u=_(),c.push([i+h,u]);else if(m==="Q"||m==="C"){let y=_(),b=_(),x=_(),S=_(),T=m==="C",E=T?_():0,I=T?_():0;for(let D=1;D<=7;D++){let P=D/7,M=1-P;c.push(T?[i+M**3*h+3*M*M*P*y+3*M*P*P*x+P**3*E,M**3*u+3*M*M*P*b+3*M*P*P*S+P**3*I]:[i+M*M*h+2*M*P*y+P*P*x,M*M*u+2*M*P*b+P*P*S])}[h,u]=T?[E,I]:[x,S]}else p++}c&&n.push(c),i+=a.a}return n}function Js(e){let t=new ye.default.Clipper,n=new ye.default.Paths;return t.AddPaths(e,ye.default.PolyType.ptSubject,!0),t.Execute(ye.default.ClipType.ctUnion,n,ye.default.PolyFillType.pftNonZero,ye.default.PolyFillType.pftNonZero),ye.default.Clipper.CleanPolygons(n,2)}function Rv(e,t,n,i=100){let s=new ye.default.Clipper,r=new ye.default.PolyTree,a=[],c=p=>p.map(m=>m.map(([_,y])=>({X:Math.round(_*i),Y:Math.round(y*i)}))),h=p=>ye.default.Clipper.CleanPolygon(p,1.2).map(m=>[m.X/i,m.Y/i]),u=ye.default.PolyFillType.pftEvenOdd;e.length&&s.AddPaths(c(e),ye.default.PolyType.ptSubject,!0),t.length&&s.AddPaths(c(t),ye.default.PolyType.ptClip,!0),s.Execute({unite:ye.default.ClipType.ctUnion,sub:ye.default.ClipType.ctDifference,int:ye.default.ClipType.ctIntersection,xor:ye.default.ClipType.ctXor}[n],r,u,u);let d=p=>p.Childs().forEach(m=>{let _=h(m.Contour());_.length>2&&a.push({o:_,h:m.Childs().map(y=>h(y.Contour())).filter(y=>y.length>2)}),m.Childs().forEach(d)});return d(r),a}function pp(e,t="nonzero",n=100){let i=new ye.default.Clipper,s=new ye.default.PolyTree,r=[],a=t==="evenodd"?ye.default.PolyFillType.pftEvenOdd:ye.default.PolyFillType.pftNonZero,c=u=>ye.default.Clipper.CleanPolygon(u,1.2).map(d=>[d.X/n,d.Y/n]);i.AddPaths(e.map(u=>u.map(([d,p])=>({X:Math.round(d*n),Y:Math.round(p*n)}))),ye.default.PolyType.ptSubject,!0),i.Execute(ye.default.ClipType.ctUnion,s,a,a);let h=u=>u.Childs().forEach(d=>{let p=c(d.Contour());p.length>2&&r.push({o:p,h:d.Childs().map(m=>c(m.Contour())).filter(m=>m.length>2)}),d.Childs().forEach(h)});return h(s),r}var mp=(e,t,n,i)=>{let s=new ye.default.ClipperOffset(2,6),r=new ye.default.Paths,c=(h=>h.map(u=>u.map(([d,p])=>({X:Math.round(d*i),Y:Math.round(p*i)}))))(e);return n===ye.default.EndType.etClosedPolygon&&(c=ye.default.Clipper.SimplifyPolygons(c,ye.default.PolyFillType.pftEvenOdd)),s.AddPaths(c,ye.default.JoinType.jtRound,n),s.Execute(r,t*i),pp(r.map(h=>h.map(u=>[u.X/i,u.Y/i])),"nonzero",i)},Lv=(e,t,n=100)=>mp(e,t,ye.default.EndType.etClosedPolygon,n),Dv=(e,t,n=100)=>mp(e,t/2,ye.default.EndType.etOpenRound,n);function Nv(e,t,n=100){let i=new ye.default.Clipper,s=new ye.default.PolyTree,r=a=>a.map(c=>c.map(([h,u])=>({X:Math.round(h*n),Y:Math.round(u*n)})));return i.AddPaths(r(e),ye.default.PolyType.ptSubject,!1),i.AddPaths(r(t),ye.default.PolyType.ptClip,!0),i.Execute(ye.default.ClipType.ctIntersection,s,ye.default.PolyFillType.pftEvenOdd,ye.default.PolyFillType.pftEvenOdd),ye.default.Clipper.OpenPathsFromPolyTree(s).map(a=>a.map(c=>[c.X/n,c.Y/n]))}function ti(e,t){let n=new ye.default.ClipperOffset(2,4),i=new ye.default.Paths;return n.AddPaths(e,ye.default.JoinType.jtRound,ye.default.EndType.etClosedPolygon),n.Execute(i,t*ue),i}function ra(e,t){let n=new ye.default.Clipper,i=new ye.default.PolyTree,s=[];n.AddPaths(e,ye.default.PolyType.ptSubject,!0),n.Execute(ye.default.ClipType.ctUnion,i,ye.default.PolyFillType.pftNonZero,ye.default.PolyFillType.pftNonZero);let r=c=>c.map(h=>new Pt(h.X/ue,h.Y/ue)),a=c=>c.Childs().forEach(h=>{if(h.Contour().length<3)return;let u=new Xn(r(h.Contour()));h.Childs().forEach(d=>{d.Contour().length>2&&(!t||Math.abs(ye.default.Clipper.Area(d.Contour()))/ue/ue>t)&&u.holes.push(new Gi(r(d.Contour()))),a(d)}),s.push(u)});return a(i),s}function gp(e,t){let n=t.extra!=="none",i=n?6.5:8.9,s=(n?1.08:0)+(t.x||0),r=Zs(e,t.name.trim()),a=r.flatMap(E=>E.map(I=>I[0])),c=r.flatMap(E=>E.map(I=>I[1]));if(!a.length)return null;let h=Math.min(...a),u=Math.max(...a),d=Math.min(...c),p=Math.max(...c),m=(h+u)/2,_=(d+p)/2,y=Math.min(Math.min((i-.3)/(u-h),2.32/(p-d),.0031)*(t.size||1),(i+.3)/(u-h),2.8/(p-d)),b=(u-h)*y/2,x=(p-d)*y/2,S=Math.max(-4.72+b,Math.min(4.72-b,s)),T=Math.max(-1.46+x,Math.min(1.46-x,t.y||0));return Js(r.map(E=>E.map(I=>({X:Math.round(((I[0]-m)*y+S)*ue),Y:Math.round(((I[1]-_)*y+T)*ue)}))))}var _p=e=>{let t=new Xn;return t.moveTo(0,-.62*e),t.bezierCurveTo(-1.15*e,.05*e,-.62*e,.92*e,0,.36*e),t.bezierCurveTo(.62*e,.92*e,1.15*e,.05*e,0,-.62*e),t};function Cu(e,t,n,i){let s=_=>_.map(y=>({X:Math.round(y.x*ue),Y:Math.round(y.y*ue)})),r=_=>_.flatMap(y=>[s(y.getPoints(24)),...y.holes.map(b=>s(b.getPoints(24)))]),a=e.name.trim()?gp(t[e.font]||t.brush,e):null,c=(_,y)=>_==="wood"||_==="walnut"?{n:y[_]?.[0]||_,k:"wood",dark:_==="walnut"}:{n:y[_]?.[0]||_,k:"paint",c:y[_]?.[1]||"#fff"},h=a&&e.back!=="none"?r(ra(ti(a,.125),.03)):null,u=a?r(ra(a)):null,d=c(e.color,i.colors),p=h||u,m=[{n:"Front",f:e.front==="wood"?c("wood",i.fronts):{n:i.fronts[e.front]?.[0]||e.front,k:"pattern",p:e.front},tile:[sa,Ic],l:r([Cc(sa,Ic,.36)]),g:p?ti(p,-.05):[]}];return h&&m.push({n:"Edge",f:c(e.back,i.backs),l:h,g:ti(u,-.05)}),u&&m.push({n:"Letters",f:d,l:u}),e.extra==="heart"&&m.push({n:"Heart",f:d,l:r([_p(1.02)])}),{k:n/sa,parts:m}}function Fv(e,{fonts:t,options:n,design:i,onReady:s,spin:r=!1,interactive:a=!0}){let c=()=>!1,h=()=>{},u=Gr(e,{shade:n.shade??.3,bg:n.stage||"#F3EDE6",floor:-2.86,reach:9,key:[-7,11,10],tick:X=>c(X),place:()=>h()}),{scene:d,cam:p,renderer:m,cv:_}=u,y=new We;y.position.y=.25,d.add(y);let b={},x=m.capabilities.getMaxAnisotropy(),S=(X,j=!0,et)=>{let kt=new ki(X);return j&&(kt.colorSpace=un),kt.anisotropy=x,et&&(kt.wrapS=kt.wrapT=ns),kt},T=(X,j)=>b[X]||=j(),E=X=>new Ze({roughness:.62,metalness:0,envMapIntensity:.8,...X}),I=X=>E({map:T("w"+X,()=>S(Ws(X),!0,!0)),roughness:.72}),D=(X,j)=>X==="wood"?I("light"):X==="walnut"?I("walnut"):E({color:j[X]?.[1]||"#fff",map:T("pg",()=>S(ea(),!0,!0)),bumpMap:T("pb",()=>S(ea(),!1,!0)),bumpScale:.5,roughness:.52}),P=E({color:"#4A2C18",roughness:.85}),M=new Ze({color:"#D9B25C",metalness:1,roughness:.28}),w=X=>E({color:X,roughness:.78});function B(X){let j={clear:["#EAF1F1",.46,.06],sage:["#8A9E8F",1,.42],blush:["#DFA7A2",1,.4],lavender:["#B79DBB",1,.36],cream:["#EFE4C9",1,.3],tortoise:["#ffffff",1,.1],black:["#171514",1,.16]}[X]||["#fff",1,.3];return new Ze({color:j[0],transparent:j[1]<1,opacity:j[1],roughness:j[2],envMapIntensity:X==="clear"?1.9:1.15,map:X==="tortoise"?T("tort",()=>S(dp(),!0,!0)):null,side:X==="clear"?vn:Mi,depthWrite:X!=="clear"})}let F=(X,j,et=y,kt={})=>{let St=new Ge(X,j);return St.castShadow=kt.cast!==!1,St.receiveShadow=!0,et.add(St),St},U=new We,Y=[];y.add(U);let z=X=>{let j=F(X,null,U);return Y.push(j),j};function q(X,j){ia(Cc(10.35,3.62,.5),.2,.09,-.34,4).forEach(St=>{Ec(St),Pc(St,7,3.5),X.add(z(St))});let et=new Xn;et.moveTo(.12,0),et.bezierCurveTo(.16,-.62,-.18,-1.2,-1.42,-1.36),et.quadraticCurveTo(-1.62,-1.36,-1.52,-1.2),et.bezierCurveTo(-.62,-1.02,-.34,-.55,-.3,0),et.closePath();for(let St=0;St<8;St++){let Gt=(St-3.5)*1.22+j;if(Math.abs(Gt)>4.8)continue;let R=new Wn(et,{depth:.34,bevelEnabled:!0,bevelThickness:.07,bevelSize:.06,bevelSegments:3,curveSegments:14});if(R.translate(0,0,-.17),R.rotateY(-Math.PI/2),R.scale(-1,1,1),!R.index){let ft=R.attributes.position.array,Bt=R.attributes.normal.array;for(let Nt=0;Nt<ft.length;Nt+=9)for(let mt of[ft,Bt])for(let dt=0;dt<3;dt++){let Vt=mt[Nt+3+dt];mt[Nt+3+dt]=mt[Nt+6+dt],mt[Nt+6+dt]=Vt}}let tt=jd(R,.7),xt=z(tt);Pu(Un.set(Gt,-1.62,-.24)),xt.position.copy(Un),X.add(xt)}let kt=new We;ia(Cc(3,1.75,.42),.16,.07,0,3).forEach(St=>{Pc(St,7,3.5),kt.add(z(St))}),kt.position.set(0,2.32,-.72),kt.rotation.x=.2,X.add(kt);for(let St of[-.95,.95]){let Gt=new mo(.15,.5,6,12);Gt.rotateX(Math.PI/2);let R=z(Gt);R.position.set(St,1.62,-.98),X.add(R)}}let Z=new We,Q=new We,$=new We;$.position.set(0,1.62,-1.375),U.add(Z,$),$.add(Q),q(Z,0),q(Q,.61),Q.rotation.y=Math.PI,Q.position.set(0,-1.62,-1.375);{let X=[];for(let et=0;et<=220;et++){let kt=et/220;X.push(new W(-.6+1.2*kt,1.62+.2*Math.sin(kt*56),-1.375+.2*Math.cos(kt*56)))}F(new vi(new ci(X),330,.035,6),M);let j=F(new Vn(.05,.05,2.3,12),M);j.rotation.z=Math.PI/2,j.position.set(0,1.62,-1.375)}let[ht,it]=ia(Cc(sa,Ic,.36),.1,.025,-.01).map(Ec);Pc(ht,1,1);{let X=ht.attributes.position,j=[];for(let et=0;et<X.count;et++){let kt=Math.atan2(X.getX(et),Ci+X.getZ(et)),St=Math.hypot(X.getX(et),Ci+X.getZ(et))-Ci,Gt=Math.atan2(X.getY(et),qs+St);j.push(kt*Ci/sa+.5,Gt*qs/Ic+.5)}ht.setAttribute("uv",new we(j,2))}let ot=F(ht,E({})),vt=F(it,P);vt.castShadow=!1;let Ct=new We;y.add(Ct);let nt=[];function J(X,j){let et=new We;if(X==="none")return et;let kt=(St,Gt,R)=>new Wn(St,{depth:Gt,bevelEnabled:!0,bevelThickness:R,bevelSize:R,bevelOffset:-R*.5,bevelSegments:7,curveSegments:20});if(X==="bow"){let St=w("#E09A93");nt.push(St);for(let R of[-1,1]){let C=new Xn;C.moveTo(0,0),C.bezierCurveTo(.25*R,.5,.95*R,.78,1.12*R,.5),C.quadraticCurveTo(1.22*R,0,1.12*R,-.5),C.bezierCurveTo(.95*R,-.78,.25*R,-.5,0,0);let tt=F(kt(C,.06,.15),St,et);tt.position.z=.14;let xt=new Xn;xt.moveTo(0,0),xt.bezierCurveTo(.1*R,-.5,.32*R,-.9,.5*R,-1.22),xt.lineTo(.66*R,-.98),xt.lineTo(.92*R,-1.02),xt.bezierCurveTo(.66*R,-.6,.4*R,-.25,.1*R,.05);let ft=F(kt(xt,.03,.08),St,et);ft.position.z=.06}let Gt=F(new Nn(.24,28,20),St,et);Gt.scale.set(1,1.15,.85),Gt.position.z=.32,et.scale.setScalar(.92),et.position.y=.2}else if(X==="flowers"){let St=(R,C,tt,xt,ft,Bt)=>{let Nt=w(xt),mt=w(ft);nt.push(Nt,mt);for(let Vt=0;Vt<2;Vt++)for(let ie=0;ie<Bt;ie++){let V=(ie+Vt*.5)*6.283/Bt,_t=F(new Nn(tt*.36,18,12),Nt,et),Lt=tt*(Vt?.38:.62);_t.scale.set(1.25,.8,.34),_t.rotation.z=V,_t.position.set(R+Math.cos(V)*Lt,C+Math.sin(V)*Lt,.08+Vt*.09)}let dt=F(new Nn(tt*.24,18,12),mt,et);dt.position.set(R,C,.22),dt.scale.z=.6},Gt=w("#7E9A7C");nt.push(Gt);for(let[R,C,tt]of[[-.78,-.62,3.9],[.82,-.5,-.5],[.1,.98,1.5],[-.88,.5,2.6]]){let xt=F(new Nn(.3,16,12),Gt,et);xt.scale.set(1.35,.55,.22),xt.rotation.z=tt,xt.position.set(R,C,.05)}St(-.36,.3,.62,"#D9707F","#F0C04E",7),St(.48,.22,.48,"#FFF9F0","#E9B23C",8),St(.05,-.6,.5,"#B49CCB","#F6E3A6",7)}else{let[St,Gt]=ia(_p(1.02),.12,.03,.1),R=E({color:j,roughness:.4});nt.push(R),F(St,R,et),F(Gt,P,et)}return et}let yt="",Et=null;function Xt(X){let j=JSON.stringify(X);if(j===yt)return;let et=Et||{};if(yt=j,Et={...X},X.claw!==et.claw){U.userData.m?.dispose();let R=U.userData.m=B(X.claw);Y.forEach(C=>{C.material=R;let tt=X.claw==="clear";C.castShadow=!tt,u.soft[tt?"add":"delete"](C)})}if(X.front!==et.front||X.own!==et.own){let R;X.front==="own"?(b.own?.map.dispose(),R=b.own={map:S(n.own()),bump:null}):R=T("f"+X.front,()=>{let C=Xs(X.front);return{map:S(C.color),bump:C.cut?S(C.height,!1):null}}),ot.material.dispose(),ot.material=E({map:R.map,bumpMap:R.bump,bumpScale:R.bump?2.4:0,roughness:.66})}Ct.traverse(R=>R.geometry?.dispose()),Ct.clear(),nt.forEach(R=>R.dispose()),nt=[];let kt=X.extra!=="none",St=X.name.trim(),Gt=t[X.font]||t.brush;if(St){let R=gp(Gt,X);if(R){let C=X.back==="none"?.11:.21,tt=(xt,ft,Bt,Nt,mt)=>{let[dt,Vt]=ia(ra(xt,mt),ft,.022,Bt);Pc(dt,6,3),Ec(dt),Ec(Vt),nt.push(Nt),F(dt,Nt,Ct),F(Vt,P,Ct)};X.back!=="none"&&tt(ti(R,.125),.085,.11,D(X.back,n.backs),.03),tt(R,.11,C,D(X.color,n.colors))}}if(kt){let R=J(X.extra,n.colors[X.color==="wood"?"red":X.color][1]);Pu(Un.set(St?-3.6:0,0,.1)),R.position.x+=Un.x,R.position.y+=Un.y,R.position.z+=Un.z,R.rotation.y=Un.x/Ci,Ct.add(R)}Et&&et.name!==void 0&&!na()&&(Tt.x=1,Tt.v=0),u.touch()}let At=new W(0,.1,-.7),zt=new _c(p,_);zt.target.copy(At),zt.enablePan=!1,zt.enableZoom=!1,zt.enableDamping=!0,zt.dampingFactor=.08,zt.minPolarAngle=.75,zt.maxPolarAngle=1.75,zt.rotateSpeed=.75,zt.enabled=a,_.style.touchAction="pan-y";let ne=1,Ut=-.34,Zt=1.4,Jt=null,ut=r,lt=0,gt=null,Wt=0,Tt={x:0,v:0},se={x:0,v:0},qt=()=>u.wake(),me=na(),ge=()=>{let X=Math.tan(p.fov*Math.PI/360);return Math.max(12.7/(2*X*p.aspect),7.6/(2*X))/ne+1.2};h=()=>{p.position.set(At.x+ge()*Math.sin(Zt)*Math.sin(Ut),At.y+ge()*Math.cos(Zt),At.z+ge()*Math.sin(Zt)*Math.cos(Ut)),p.lookAt(At)};let be={front:[0,1.5],angle:[-.34,1.4],side:[-1.12,1.36],back:[Math.PI-.25,1.32],top:[-.1,.85]};c=X=>{let j=!1;if(Jt){let St=Jt[0]-Ut;St=Math.atan2(Math.sin(St),Math.cos(St));let Gt=1-Math.exp(-X*7),R=Jt[2]-ne;Ut+=St*Gt,Zt+=(Jt[1]-Zt)*Gt,ne+=R*Gt,Math.abs(St)+Math.abs(Jt[1]-Zt)+Math.abs(R)<.002?Jt=null:j=!0,h()}else if(gt){gt.t=Math.min(1,gt.t+X/1.15);let St=gt.t<.5?4*gt.t**3:1-(2-2*gt.t)**3/2;if(Ut=gt.from+(gt.to-gt.from)*St,gt.d&&St>.45){let Gt=gt.d;gt.d=null,Mt.set(Gt)}gt.t===1&&(Ut=gt.to-2*Math.PI,gt=null,Wt=0),h(),j=!0}else ut==="sway"?(Wt+=X,Ut+=(-.05+.42*Math.sin(Wt*1.1)-Ut)*Math.min(1,X*2.2),h(),j=!0):ut&&(Ut+=X*.6,h(),j=!0);let et=p.position.clone();zt.update(),Jt||(Ut=zt.getAzimuthalAngle(),Zt=zt.getPolarAngle()),et.distanceToSquared(p.position)>1e-6&&(j=!0);let kt=!1;return qi(Tt,0,X,260,19)&&(kt=!0),Ct.position.z=Math.max(-.02,Tt.x*.9),lt>0&&(lt-=X,kt=!0),qi(se,lt>0?.52:0,X,150,13)&&(kt=!0),$.rotation.x=Math.max(-.02,se.x),kt?2:j?1:0},zt.addEventListener("start",()=>{Jt=null,gt=null,ut=!1,e.dispatchEvent(new CustomEvent("gx-drag")),qt()}),zt.addEventListener("change",qt);let O=X=>{ut=!1,gt=null,Jt=X,me&&([Ut,Zt,ne]=X,Jt=null,h()),qt()},Mt={set:Xt,view:X=>O([...be[X],ne]),zoom:X=>O([Ut,Zt,Math.min(1.9,Math.max(.8,ne*X))]),turn:(X,j)=>O([Ut+X,Math.min(1.7,Math.max(.8,Zt+j)),ne]),twirl:X=>{gt={t:0,from:Ut,to:2*Math.PI-.05,d:X},qt()},spin:X=>{ut=X,qt()},get spinning(){return ut},squeeze:()=>{lt=.32,qt()},snapshot(X,j,et="angle",kt=20){let St=[Ut,Zt,ne],Gt=Jt;Jt=null,Tt.x=0,Ct.position.z=0,[Ut,Zt]=be[et],ne=1;let R=u.photo(X,j,kt);return[Ut,Zt,ne]=St,Jt=Gt,u.size(),R},dispose(){zt.dispose(),Object.values(b).forEach(X=>X.map?(X.map.dispose(),X.bump?.dispose()):X.dispose()),u.dispose()}};return Xt(i),u.size(),Mt.ready=u.begin(),s?.(Mt),Mt}var yp=1.72,Rc=1.06,Iu=.9,oa=e=>new W((e%3-1)*yp,0,((e/3|0)-.5)*yp),aa=(e,t,n,i=Xn)=>{let s=new i,r=-e/2,a=-t/2;return s.moveTo(r+n,a),s.lineTo(r+e-n,a),s.absarc(r+e-n,a+n,n,-Math.PI/2,0),s.lineTo(r+e,a+t-n),s.absarc(r+e-n,a+t-n,n,0,Math.PI/2),s.lineTo(r+n,a+t),s.absarc(r+n,a+t-n,n,Math.PI/2,Math.PI),s.lineTo(r,a+n),s.absarc(r+n,a+n,n,Math.PI,Math.PI*1.5),s};function Ov(e,t,n,i=.9,s=.1){let r=new Wn(aa(e,e,n),{depth:t-s*2,bevelEnabled:!0,bevelThickness:s,bevelSize:s,bevelOffset:-s,bevelSegments:7,curveSegments:12});r.rotateX(-Math.PI/2),r.translate(0,s,0);let a=r.attributes.position;for(let c=0;c<a.count;c++){let h=i+(1-i)*a.getY(c)/t;a.setX(c,a.getX(c)*h),a.setZ(c,a.getZ(c)*h)}return r}function Bv(e,t,n,i=.9){let s=(d,p,m=e)=>aa(m*d,m*d,n*d).getPoints(10).map(_=>[_.x,p,_.y]),r=[s(1,t),s(.97,t*.7),s(i+.02,.12),s(i-.03,.03),s(i-.12,0),s(1,0).map(()=>[0,0,0])],a=[],c=[],h=r[0].length;r.forEach(d=>d.forEach(p=>a.push(...p)));for(let d=0;d<r.length-1;d++)for(let p=0;p<h-1;p++){let m=d*h+p;c.push(m,m+h,m+1,m+1,m+h,m+h+1)}let u=new on;return u.setAttribute("position",new we(a,3)),u.setIndex(c),u.computeVertexNormals(),u}var Uv=`
float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){return .55*n3(p)+.28*n3(p*2.1+3.)+.17*n3(p*4.3+7.);}`;function kv(){let e={uA:{value:new Te("#fff")},uB:{value:new Te("#fff")},uMix:{value:0},uTwist:{value:0},uHeat:{value:0},uRip:{value:0},uTime:{value:0},uSeed:{value:0}},t=new Ze({roughness:.5});return t.onBeforeCompile=n=>{Object.assign(n.uniforms,e),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;varying vec3 vO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=position;vO=normal;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;varying vec3 vO;uniform vec3 uA,uB;uniform float uMix,uTwist,uHeat,uRip,uTime,uSeed;`+Uv).replace("#include <color_fragment>",`
        vec2 c=vW.xz;float rr=length(c),an=uTwist*(2.6-rr*1.9);c=mat2(cos(an),-sin(an),sin(an),cos(an))*c;
        vec3 q=vec3(c.x*1.5,vW.y*.55,c.y*1.5)+uSeed;float w=fbm(q+1.6*vec3(fbm(q+4.),0.,fbm(q*1.2+9.)));
        float lim=mix(.86,.5,uMix*2.);float k=uMix<=0.?0.:smoothstep(lim-.045,lim+.045,w+.12*(w-.5));
        vec3 wax=mix(uA,uB,k);wax*=1.+.05*(fbm(vW*7.+uSeed)-.5)*(1.-uHeat);wax=mix(wax,wax*wax*1.04,uHeat*.45);diffuseColor.rgb=wax;`).replace("#include <normal_fragment_maps>",`
        if(vO.y>.6){float d=length(vW.xz);float a=uRip*.32*sin(d*19.-uTime*17.)*exp(-d*1.6);vec2 g=d>.001?vW.xz/d*a:vec2(0.);normal=normalize(normal+(viewMatrix*vec4(g.x,0.,g.y,0.)).xyz);}
        else normal=normalize(normal+.05*(1.-uHeat)*(vec3(n3(vW*9.),n3(vW*9.+5.),n3(vW*9.+9.))-.5));`)},t.userData.u=e,t}var xp=()=>new Ze({color:"#FFFBF6",roughness:.16,side:vn});function zv(e,{stage:t="#E9EEE8",label:n,onReady:i,sound:s=()=>{}}){let r=na(),a=r?6:1,c=()=>!1,h=()=>{},u=Gr(e,{bg:t,fov:26,reach:7.5,key:[-6,11,4],tick:O=>c(O),place:()=>h()}),{scene:d,cam:p}=u,m=new Ze({color:"#F2F7F6",transparent:!0,opacity:.13,roughness:.05,envMapIntensity:2.4,side:vn,depthWrite:!1}),_=m.clone();_.opacity=.24;let y=(O,Mt,X,j)=>{let et=new Ge(O,Mt);return et.receiveShadow=!j,j?u.soft.add(et):et.castShadow=!0,X.add(et),et},b=new We;d.add(b);let x=Bv(1.5,Rc,.26),S=O=>{let Mt=aa(5.56,3.84,.34);if(O)for(let j=0;j<6;j++){let et=oa(j),kt=new Gi;aa(1.5,1.5,.26).getPoints(8).reverse().forEach((Gt,R)=>R?kt.lineTo(Gt.x+et.x,Gt.y-et.z):kt.moveTo(Gt.x+et.x,Gt.y-et.z)),Mt.holes.push(kt)}let X=new Wn(Mt,{depth:.03,bevelEnabled:!0,bevelThickness:.015,bevelSize:.015,bevelSegments:3,curveSegments:16});return X.rotateX(-Math.PI/2),X};for(let O=0;O<6;O++)y(x,m,b,!0).position.copy(oa(O));y(S(!0),_,b,!0).position.y=Rc-.01;let T=new We;T.position.set(0,Rc+.05,-1.92),b.add(T);{let O=new We;O.position.z=1.92,T.add(O),y(S(!1),_,O,!0);let Mt=new Wn(aa(5.1,3.4,.3),{depth:.02,bevelEnabled:!0,bevelThickness:.13,bevelSize:.13,bevelSegments:6,curveSegments:14});Mt.rotateX(-Math.PI/2),y(Mt,m,O,!0).position.y=.14}let E=document.createElement("canvas");E.width=1240,E.height=760;let I=new ki(E);I.colorSpace=un,I.anisotropy=8;let D=new Ge(new xi(3.1,1.9),new Ze({map:I,roughness:.8,side:vn}));D.rotation.x=-Math.PI/2,D.position.set(0,.31,1.92),u.soft.add(D),D.receiveShadow=!0,T.add(D);let P=-1.95,M={x:P,v:0},w=!1,B=!1;T.rotation.x=P,T.visible=!1;let F=Ov(1.4,Iu,.22),U=[...Array(6)].map((O,Mt)=>{let X=new We,j=kv(),et=y(F,j,X);j.userData.u.uSeed.value=Mt*3.7,X.position.copy(oa(Mt)),X.position.y=.06,X.visible=!1,b.add(X);let kt=new We;return X.add(kt),{g:X,c:et,m:j,u:j.userData.u,tops:kt,level:0,mix:0,heat:0,rip:0,grow:0,mixTo:0,lift:{x:0,v:0},fly:-1,bits:[]}}),Y=new We,z=new We;Y.add(z),d.add(Y);{let O=new wo([[0,0],[.62,0],[.7,.06],[.72,.2],[.68,1.25],[.66,1.62],[.7,1.68]].map(j=>new Pt(...j)),72),Mt=O.attributes.position;for(let j=0;j<Mt.count;j++){let et=Mt.getX(j),kt=Mt.getY(j),St=Mt.getZ(j),Gt=Math.atan2(St,-et),R=Math.exp(-Gt*Gt*9)*Math.max(0,(kt-1.05)/.63)**1.6;Mt.setX(j,et-R*.42),Mt.setZ(j,St*(1-R*.35)),Mt.setY(j,kt+R*.1)}O.computeVertexNormals(),y(O,xp(),z);let X=new ci([[.66,1.45,0],[1.05,1.5,0],[1.25,1.1,0],[1.1,.6,0],[.7,.42,0]].map(j=>new W(...j)));y(new vi(X,40,.075,10),xp(),z)}let q=new Ze({color:"#fff",roughness:.1}),Z=y(new go(.655,48),q,z);Z.rotation.x=-Math.PI/2,Z.position.y=1.36,Z.castShadow=!1;let Q=y(new Vn(1,.72,1,18,1),q,d);Q.visible=!1;let $=new W(-1.1,1.72,0),ht=new W(5.6,0,1.4),it=ht.clone(),ot=new W,vt=0,Ct=(()=>{let O=new Nn(.12,10,8);O.scale(1,.16,.55);let Mt=O.attributes.position;for(let X=0;X<Mt.count;X++)Mt.setY(X,Mt.getY(X)+Mt.getX(X)**2*2.2);return O.computeVertexNormals(),O})(),nt=new Nn(.045,10,8);nt.scale(1.5,.8,.8);let J=new Vn(.032,.032,.006,6),yt={petals:[Ct,()=>new Ze({roughness:.85,side:vn}),15,["#D98C93","#E7B2AE","#C2707C","#F0D3C8"],1],lavender:[nt,()=>new Ze({roughness:.9}),34,["#8C76A8","#A48FC0","#6F5C8D","#9AA37C"],1],shimmer:[J,()=>new Ze({metalness:1,roughness:.22}),90,["#E5BE6A","#F2DCA0","#D9A548"],.8]},Et=new He,Xt=new In,At=new W,zt=new W,ne=new jn;function Ut(O,Mt,X){if(Zt(O),!yt[Mt])return;let[j,et,kt,St,Gt]=yt[Mt],R=new Ps(j,et(),kt);R.castShadow=R.receiveShadow=!0,R.frustumCulled=!1,O.tops.add(R),O.bits=[];for(let C=0;C<kt;C++){let tt=Math.sqrt(Math.random())*.54,xt=Math.random()*6.283;O.bits.push({x:Math.cos(xt)*tt,z:Math.sin(xt)*tt,y:X?0:1.7+Math.random()*1.1+C/kt*1.3,v:0,rx:(Math.random()-.5)*.5,ry:Math.random()*6.3,rz:(Math.random()-.5)*.5,s:Gt*(.75+Math.random()*.5),b:0}),R.setColorAt(C,new Te(St[C%St.length]))}O.inst=R,Jt(O,0)}function Zt(O){O.inst?.material.dispose(),O.inst?.dispose(),O.tops.clear(),O.inst=null,O.bits=[]}function Jt(O,Mt){if(!O.inst)return!1;let X=!1,j=Iu+.012;return O.bits.forEach((et,kt)=>{(et.y>0||et.v>0)&&(X=!0,et.v-=15*Mt,et.y+=et.v*Mt,et.ry+=Mt*5,et.y<=0&&(et.y=0,et.b++<2&&et.v<-1?et.v*=-.28:et.v=0));let St=Math.min(1,et.y);Et.compose(At.set(et.x,j+et.y,et.z),Xt.setFromEuler(ne.set(et.rx*(1+St*5),et.ry,et.rz*(1+St*5))),zt.setScalar(et.s)),O.inst.setMatrixAt(kt,Et)}),O.inst.instanceMatrix.needsUpdate=!0,X}let ut=[],lt=null,gt=0,Wt=-1,Tt=new Te;function se(O){let Mt=U[O.i];lt={...O,t:0,phase:"go",c:Mt,second:Mt.level>.5},Tt.set(O.color),lt.second?(Mt.mix>.02&&Mt.u.uA.value.lerp(Mt.u.uB.value,.5),Mt.u.uB.value.copy(Tt),Mt.mix=0,Mt.u.uTwist.value=0,Zt(Mt)):(Mt.u.uA.value.copy(Tt),Mt.u.uMix.value=0,Mt.mix=0,Mt.u.uTwist.value=0),q.color.copy(Tt).multiply(Tt).lerp(Tt,.55)}function qt(O){let Mt=(1+Math.min(ut.length,5)*.3)*a;O*=Mt,!lt&&ut.length&&se(ut.shift());let X=new W,j=lt?.c,et=0;if(lt){gt=0;let R=oa(lt.i);X.set(R.x+1.72,1.55,R.z),et=lt.phase==="pour"?1.02:lt.phase==="go"?.55:.3}else gt+=O,X.copy(gt>.35?ht:it);let kt=1-Math.exp(-O*(lt?9:4.5));it.lerp(X,kt);let St=lt?0:Math.max(0,Math.sin(Math.min(1,gt)*Math.PI)*.02);Y.position.copy(it),Y.position.y+=St,vt+=(et-vt)*(1-Math.exp(-O*11)),z.rotation.z=vt,Z.rotation.y=0;let Gt=it.distanceTo(X)>.012||Math.abs(et-vt)>.004;if(lt){Gt=!0,lt.t+=O,Y.updateMatrixWorld(!0),ot.copy($),z.localToWorld(ot);let R=.06+Math.max(.03,j.level*Iu),C=lt.second?.7:1.05;if(lt.phase==="go"&&Math.hypot(it.x-X.x,it.z-X.z)<.07)lt.phase="pour",lt.t=0;else if(lt.phase==="pour"){let tt=lt.t-.1;if(tt>0){lt.rang||(lt.rang=!0,s("pour",C/Mt));let xt=Math.min(1,tt/.13),ft=Math.max(0,(tt-C)/.13),Bt=ot.y-(ot.y-R)*ft,Nt=ot.y-(ot.y-R)*xt,mt=.075+.008*Math.sin(lt.t*38);if(Q.visible=ft<1,Q.position.set(ot.x,(Bt+Nt)/2,ot.z),Q.scale.set(mt,Math.max(.01,Bt-Nt),mt),xt>=1&&ft<1){j.g.visible=!0,j.heat=1,j.rip=1;let dt=Math.min(1,(tt-.13)/C);lt.second?(j.mix=.5*dt,j.u.uTwist.value=dt*1.5):j.level=Math.max(j.level,dt)}ft>=1&&(j.level=1,lt.second&&(j.mix=.5),Q.visible=!1,lt.phase="done",lt.t=0,s("plop"),e.dispatchEvent(new CustomEvent("wax-poured",{detail:lt.i})))}}else lt.phase==="done"&&(ut.length||lt.t>.12)&&(lt=null)}return Gt||ut.length>0}c=O=>{let Mt=qt(O);U.forEach((j,et)=>{if(j.fly>=0){j.fly+=O*a;let kt=j.fly/.55;j.g.position.y=.06+Math.sin(Math.min(1,kt)*1.9)*2.3,j.g.rotation.set(kt*2.2,kt*1.6,kt*.8),j.g.scale.setScalar(Math.max(.001,1-Math.max(0,kt-.45)/.55)),Mt=!0,kt>=1&&(j.fly=-1,j.g.visible=!1,j.level=0,j.mix=0,j.lift.x=j.lift.v=0,j.g.rotation.set(0,0,0),j.g.scale.setScalar(1),j.g.position.y=.06,Zt(j));return}if(j.level>0){j.c.scale.y=Math.max(.03,j.level),j.heat>0&&lt?.c!==j&&(j.heat=Math.max(0,j.heat-O*.5*a),Mt=!0),j.rip>0&&(lt?.c!==j&&(j.rip=Math.max(0,j.rip-O*1.1*a)),j.u.uTime.value+=O,j.mix>0&&j.heat>.2&&(j.u.uTwist.value+=O*j.heat*.35),Mt=!0);let kt=j.heat*j.heat*(3-2*j.heat);j.u.uHeat.value=kt,j.u.uRip.value=j.rip,j.u.uMix.value=j.mix,j.m.roughness=.56-.46*kt,j.m.clearcoat=.15+.85*kt,j.m.clearcoatRoughness=.45-.4*kt}qi(j.lift,et===Wt&&j.level===1&&!w?.1:0,O,240,17)&&(Mt=!0),j.g.position.y=.06+j.lift.x,Jt(j,O*a)&&(Mt=!0)});let X=w?0:P;return(Math.abs(M.x-X)>.001||Math.abs(M.v)>.01)&&(Mt=!0,M.v+=(w?1:-1)*15*(w?.6+(M.x-P):1)*O*a,M.x+=M.v*O,(w?M.x>=0:M.x<=P)&&(M.x=X,Math.abs(M.v)>.9?(M.v*=-.16,w&&!B&&(B=!0,s("snap"))):M.v=0),T.rotation.x=M.x,T.visible=w||M.x>P+.02),Mt};let me=0;h=()=>{let O=p.aspect,Mt=Math.tan(p.fov*Math.PI/360),X=Math.max((O<1.1?6.3:8.2)/(2*Mt*O),5.7/(2*Mt)),j=me===2?1.25:.9;p.position.set(0,.7+X*Math.sin(j),X*Math.cos(j)),p.lookAt(0,.55,-.05)};function ge(O,Mt){let X=E.getContext("2d");n(X,E.width,E.height,O,Mt),I.needsUpdate=!0,u.touch()}let be={pour:(O,Mt)=>{ut.push({i:O,color:Mt}),u.touch()},busy:()=>!!lt||ut.length>0,top:(O,Mt)=>{Ut(U[O],Mt),s("sprinkle"),u.touch()},pop:O=>{let Mt=U[O];Mt.level&&Mt.fly<0&&(Mt.fly=0,s("pop"),u.touch())},hover:O=>{O!==Wt&&(Wt=O,u.touch())},lid:O=>{w=O,O&&(T.visible=!0),B=!1,u.touch()},write:ge,load(O){ut.length=0,lt=null,Q.visible=!1,U.forEach((Mt,X)=>{let j=O[X];Mt.fly=-1,Mt.g.rotation.set(0,0,0),Mt.g.scale.setScalar(1),Zt(Mt),Mt.heat=0,Mt.rip=0,Mt.g.visible=!!j,Mt.level=j?1:0,Mt.c.scale.y=1,Mt.mix=0,j&&(Mt.u.uA.value.set(j.colors[0]),j.colors[1]&&(Mt.u.uB.value.set(j.colors[1]),Mt.mix=.5,Mt.u.uTwist.value=1.9),j.top&&Ut(Mt,j.top,!0)),Mt.u.uMix.value=Mt.mix,Mt.u.uHeat.value=0,Mt.u.uRip.value=0,Mt.m.roughness=.56,Mt.m.clearcoat=.15,Mt.m.clearcoatRoughness=.45}),u.touch()},spots:()=>U.map((O,Mt)=>{let X=oa(Mt),j=[],et=[];for(let[Gt,R]of[[-.72,-.72],[.72,-.72],[.72,.72],[-.72,.72]])for(let C of[.3,Rc]){let tt=new W(X.x+Gt,C,X.z+R).project(p);j.push(tt.x/2+.5),et.push(.5-tt.y/2)}let kt=Math.min(...j),St=Math.min(...et);return{x:kt,y:St,w:Math.max(...j)-kt,h:Math.max(...et)-St}}),snapshot(O,Mt,X=20,j=1){let et=Y.visible;Y.visible=!1,me=j;let kt=u.photo(O,Mt,X);return me=0,Y.visible=et,u.size(),kt},size:u.size,dispose:u.dispose};return u.size(),U.forEach(O=>{O.g.visible=!0}),be.ready=u.begin(),U.forEach(O=>{O.g.visible=O.level>0}),i?.(be),be}var gn=ua(Jo());var je=.13,ms=7,Zi=(e,t=1)=>e.map(([n,i])=>({X:Math.round(n*t*ue),Y:Math.round(i*t*ue)}));function gs(e,t,n){let i=new gn.default.Clipper,s=new gn.default.Paths;return i.AddPaths(t,gn.default.PolyType.ptSubject,!0),n.length&&i.AddPaths(n,gn.default.PolyType.ptClip,!0),i.Execute(gn.default.ClipType[e],s,gn.default.PolyFillType.pftNonZero,gn.default.PolyFillType.pftNonZero),s}var Gv=e=>e.map(t=>gn.default.Clipper.Orientation(t)?t:[...t].reverse()),Vr=e=>gs("ctUnion",Gv(e),[]),Lc=(e,t)=>t.length?gs("ctDifference",e,Vr(t)):e,Vv=e=>e.reduce((t,n)=>t+gn.default.Clipper.Area(n),0)/ue/ue,Ii=e=>{let t=1e9,n=-1e9,i=1e9,s=-1e9;for(let r of e)for(let a of r)t=Math.min(t,a.X),n=Math.max(n,a.X),i=Math.min(i,a.Y),s=Math.max(s,a.Y);return[t/ue,n/ue,i/ue,s/ue]},Hr=(e,t)=>{let n=Math.cos(t.r||0),i=Math.sin(t.r||0);return e.map(s=>s.map(r=>({X:Math.round(r.X*n-r.Y*i+t.x*ue),Y:Math.round(r.X*i+r.Y*n+t.y*ue)})))};function Dc(e,t){let n;if(e.type==="text"){let s=Zs(t.fonts[e.font]||t.fonts.brush,e.text||" ");if(!s.length)return[];n=Js(s.map(u=>Zi(u,.0017)));let[r,a,c,h]=Ii(n);n=n.map(u=>u.map(d=>({X:Math.round(d.X-(r+a)/2*ue),Y:Math.round(d.Y-(c+h)/2*ue)})))}else if(e.type==="shape"){let s=t.shapes[e.shape]||t.shapes.heart;n=Lc(Vr(s.add.map(r=>Zi(r,.026))),s.cut.map(r=>Zi(r,.026)))}else n=e.paths.map(s=>{let r=[];for(let a=0;a<s.length;a+=2)r.push({X:s[a]*10,Y:s[a+1]*10});return r});let i=e.s||1;return n=n.map(s=>s.map(r=>({X:Math.round(r.X*i*(e.flip?-1:1)),Y:Math.round(r.Y*i)}))),e.flip&&n.forEach(s=>s.reverse()),n}var Ru=e=>{let t=ti(e,.13);return gs("ctUnion",t,[]).filter(n=>gn.default.Clipper.Orientation(n)||Math.abs(gn.default.Clipper.Area(n))>.06*ue*ue)},Sp=(e,t,n)=>{let i=0;for(let s of e)i+=gn.default.Clipper.PointInPolygon({X:Math.round(t*ue),Y:Math.round(n*ue)},s)?1:0;return i%2},Hv=(e,t,n)=>{let i=Zs(e[t]||e.brush,n);if(!i.length)return 1;let s=i.flat().map(r=>r[0]);return(Math.max(...s)-Math.min(...s))*.0017};function Xv(e,t){let n=t.blanks[e.blank],i=(e.mm||n.mm)/ms,s=(e.base==="hug"?e.pieces:[]).map(u=>{let d=Dc(u,t);return d.length?Hr(d,u):null}).filter(Boolean),[r,a,c,h]=Ii(Nc(e,t,s).l);return[(a-r)*i,(h-c)*i]}function Nc(e,t,n){let i=t.blanks[e.blank],s;if(e.base==="hug")s=n.length?ti(gs("ctUnion",ti(Vr(n.flat()),.55),[]).filter(b=>gn.default.Clipper.Orientation(b)),-.22):Vr([Zi(t.bases.circle[1][0],ms/200)]);else{let b=t.bases[e.base]||t.bases.heart,x=S=>Zi(S,ms/100);s=Lc(Vr(b[1].map(x)),(b[2]||[]).map(x))}if(i.hang==="clock"){let[b,x,S,T]=Ii(s),E=(b+x)/2,I=(S+T)/2,D=4.5*ms/(e.mm||i.mm),P=[];for(let M=0;M<32;M++)P.push([E+D*Math.cos(M/32*6.2832),I+D*Math.sin(M/32*6.2832)]);return{l:Lc(s,[Zi(P)]),hole:[E,I]}}if(i.hang==="reel"){let[b,x,,S]=Ii(s);return{l:s,hole:[(b+x)/2,S]}}if(!i.hang)return{l:s,hole:null};let[r,a,c,h]=Ii(s),u=(b,x)=>Sp(s,b,x),d=0,p=h,m=(r+a)/2;for(d={bunny:-1.05,sitbunny:1.54}[e.base]??m;p>c&&!u(d,p);)p-=.03;let _=p;if(p-=.42,e.base==="hug"||!u(d-.3,p)||!u(d+.3,p)){p=_+.08;let b=[];for(let x=0;x<40;x++)b.push([d+.46*Math.cos(x/40*6.2832),p+.46*Math.sin(x/40*6.2832)]);s=gs("ctUnion",s,[Zi(b)])}let y=[];for(let b=0;b<32;b++)y.push([d+.17*Math.cos(b/32*6.2832),p+.17*Math.sin(b/32*6.2832)]);return{l:Lc(s,[Zi(y)]),hole:[d,p]}}function Lu(e,t){let n=t.blanks[e.blank],i=c=>({...t.finish(c),dark:c==="walnut"}),s=[],r=[];e.pieces.forEach((c,h)=>{let u=Dc(c,t);if(!u.length)return;let d=c.edge&&c.edge!=="none"?Ru(u):null,p=`${h+1} ${c.type==="text"?c.text:c.type==="shape"?t.shapes[c.shape].name:"drawing"}`;r.push(Hr(d||u,c)),d&&s.push({n:`${p} edge, ${i(c.edge).n}`,f:i(c.edge),l:d,g:ti(u,-.05)}),s.push({n:`${p}, ${i(c.fill).n}`,f:i(c.fill),l:u})});let a=Nc(e,t,r);return s.unshift({n:"Board, "+i(e.fill).n,f:i(e.fill),l:a.l,g:r.flatMap(c=>gs("ctIntersection",ti(Vr(c),-.05),a.l))}),{k:(e.mm||n.mm)/ms,parts:n.pair?[...s,...s.map(c=>({...c,n:c.n+" (second earring)"}))]:s}}function Wv(e,{lib:t,stage:n="#F3EDE6",onPick:i=()=>{},onEdit:s=()=>{},onStroke:r=()=>{},sound:a=()=>{},onReady:c,fixed:h}){let u=matchMedia("(prefers-reduced-motion: reduce)").matches,d=()=>!1,p=()=>{},m=Gr(e,{bg:n,fov:26,reach:8.5,key:[-6,12,5],tick:k=>d(k),place:()=>p()}),{scene:_,cam:y,cv:b}=m,x=m.renderer.capabilities.getMaxAnisotropy();b.style.touchAction="none";let S=new We,T=new We;[S,T].forEach(k=>{k.rotation.x=-Math.PI/2,_.add(k)});let E={},I=k=>{let st=new ki(k);return st.colorSpace=un,st.wrapS=st.wrapT=ns,st.anisotropy=x,st},D={},P=()=>{let k=document.createElement("canvas");k.width=k.height=512;let st=k.getContext("2d");st.fillStyle="#DCDCDC",st.fillRect(0,0,512,512);for(let bt=0;bt<16e3;bt++){let Ot=150+Math.random()*105|0;st.fillStyle=`rgb(${Ot},${Ot},${Ot})`,st.fillRect(Math.random()*512,Math.random()*512,1.5+Math.random()*3,1.5+Math.random()*3)}return k};function M(k){if(D[k])return D[k];let st=t.finish(k),bt=te=>new Ze({roughness:.6,metalness:0,envMapIntensity:.8,...te}),Ot=(te,fe)=>E[te]||=fe(),Ht;if(st.k==="wood")Ht=bt({map:Ot("w"+k,()=>I(Ws(k==="walnut"?"walnut":"light"))),roughness:.74});else if(st.k==="pattern")Ht=bt({map:Ot(k,()=>I(Xs(st.p,1).color)),roughness:.66}),Ht.userData.wide=1;else if(st.k==="metal")Ht=bt({color:st.c,metalness:.82,roughness:.2,envMapIntensity:2.6});else if(st.k==="glitter"){let te=Ot("gl",()=>I(P()));Ht=bt({color:st.c,map:te,metalness:.25,roughness:.45,roughnessMap:te,bumpMap:te,bumpScale:1.2,envMapIntensity:1.7})}else st.k==="acrylic"?Ht=new Ze({color:st.c,transparent:!0,opacity:k==="clear"?.3:.62,roughness:.05,envMapIntensity:1.7}):Ht=bt({color:st.c,map:Ot("pg",()=>I(ea()))});return D[k]=Ht}let w=new Ze({color:"#4A2C18",roughness:.85}),B=new Ze({color:"#D9B25C",metalness:1,roughness:.25}),F=new Ze({color:"#C9CDD0",metalness:1,roughness:.25}),U=new Ze({color:"#B58F5E",roughness:.95}),Y=new Ze({color:"#211E1D",roughness:.5}),z=new Ze({color:"#D8DEE0",roughness:.2,transparent:!0,opacity:.75});function q(k,st,bt){let Ot=new Wn(ra(k),{depth:je-.04,bevelEnabled:!0,bevelThickness:.02,bevelSize:.016,bevelSegments:2,curveSegments:4}),Ht=M(st),te=Ot.attributes.position,fe=new Float32Array(te.count*2),[_e,De]=Ht.userData.wide?[9.7,6.2]:t.finish(st).k==="wood"?[6,3]:[3,3];for(let en=0;en<te.count;en++)fe[en*2]=te.getX(en)/_e+.5,fe[en*2+1]=te.getY(en)/De+.5;Ot.setAttribute("uv",new Pn(fe,2)),Ot.translate(0,0,.02);let Ue=t.finish(st).k,ke=new Ge(Ot,[Ht,Ue==="acrylic"||Ue==="metal"?Ht:w]);return ke.castShadow=ke.receiveShadow=!0,ke.position.z=bt,ke}let Z=null,Q=[],$=null,ht="",it=null,ot=null,vt=null,Ct=[ms,ms],nt=[0,0],J=null,yt=!1,Et=k=>Q.find(st=>st.d.id===k),Xt=k=>{k.traverse(st=>st.geometry?.dispose()),k.clear()};function At(k){Xt(k.g),k.l=Dc(k.d,t),k.box=k.l.length?Ii(k.l):[-.5,.5,-.5,.5],k.e=k.l.length&&k.d.edge&&k.d.edge!=="none"?Ru(k.l):null,k.l.length&&(k.e&&k.g.add(q(k.e,k.d.edge,0)),k.g.add(q(k.l,k.d.fill,k.e?je:0))),k.h=k.e?je*2:je,k.made=zt(k.d)}let zt=k=>JSON.stringify([k.type,k.text,k.font,k.shape,k.s,k.flip,k.fill,k.edge,k.paths?.length,k.paths?.[0]?.length]);function ne(){let k=Q.map(_e=>_e.l.length?Hr(_e.e||_e.l,_e.d):[]);Q.forEach((_e,De)=>{let Ue=je;for(let ke=0;ke<De;ke++)k[De].length&&k[ke].length&&Math.abs(Vv(gs("ctIntersection",k[De],k[ke])))>.004&&(Ue=Math.max(Ue,Q[ke].z+Q[ke].h));_e.z=Ue});let st=JSON.stringify([Z.blank,Z.base,Z.fill,Z.base==="hug"?Q.map(_e=>[_e.made,_e.d.x,_e.d.y,_e.d.r]):0]);if(st===ht)return;ht=st;let bt=Nc(Z,t,k.filter(_e=>_e.length));$&&($.geometry.dispose(),S.remove($)),$=q(bt.l,Z.fill,0),S.add($),it&&(Xt(it),S.remove(it)),it=Ut(t.blanks[Z.blank],bt),it&&S.add(it);let Ot=Ii(bt.l),Ht={hook:1.9,ring:2.3,twine:2.2,chain:2.6,reel:1.9}[t.blanks[Z.blank].hang]||0;Ct=[Ot[1]-Ot[0],Ot[3]-Ot[2]+Ht],nt=[(Ot[0]+Ot[1])/2,(Ot[2]+Ot[3]+Ht)/2];let te=t.blanks[Z.blank].pair,fe=Ct[0]/2+.45;S.position.x=te?-fe-nt[0]:-nt[0],T.position.x=fe-nt[0],T.visible=!!te,S.position.z=T.position.z=nt[1],te&&(Ct[0]=Ct[0]*2+.9),p()}function Ut({hang:k,pegs:st},{l:bt,hole:Ot}){if(!Ot&&!st)return null;let Ht=new We,te=(De,Ue)=>{let ke=new Ge(De,Ue);return ke.castShadow=ke.receiveShadow=!0,Ht.add(ke),ke},fe=(De,Ue,ke,en=60)=>te(new vi(new ci(De.map(ei=>new W(...ei))),en,Ue,8),ke);if(st){let[De,Ue,ke,en]=Ii(bt),ei=Jn=>{let $e=ke;for(;$e<en&&!Sp(bt,Jn,$e);)$e+=.04;return $e},ni=(Ue-De)*.78;for(let Jn=0;Jn<st;Jn++){let $e=(De+Ue)/2-ni/2+ni*Jn/(st-1),nn=ei($e)+.42,$s=te(new Vn(.12,.12,.05,20),B);$s.rotation.x=Math.PI/2,$s.position.set($e,nn,je+.02),fe([[$e,nn,je],[$e,nn,je+.3],[$e,nn-.16,je+.4],[$e,nn-.36,je+.42],[$e,nn-.46,je+.56],[$e,nn-.36,je+.7],[$e,nn-.24,je+.72]],.04,B,30)}}if(!Ot)return Ht;let _e=new We;return _e.position.set(Ot[0],Ot[1],0),Zt(k,_e),Ht.add(_e),Ht}function Zt(k,st){let bt=(te,fe)=>{let _e=new Ge(te,fe);return _e.castShadow=_e.receiveShadow=!0,st.add(_e),_e},Ot=(te,fe,_e,De=60)=>bt(new vi(new ci(te.map(Ue=>new W(...Ue))),De,fe,8),_e),Ht=(te,fe,_e,De,Ue)=>{let ke=bt(new Ar(fe,_e,12,48),De);ke.position.set(0,te,je*.7),ke.rotation.x=Ue};if(k==="hook")Ht(.24,.27,.035,B,.55),Ot([[0,.5,.16],[0,.95,.16],[.12,1.35,.16],[.42,1.5,.16],[.68,1.28,.14],[.72,.8,.1],[.7,.35,.06]],.032,B),bt(new Nn(.09,16,12),B).position.set(0,.72,.16);else if(k==="ring")Ht(.26,.3,.05,F,.55),Ht(.72,.26,.045,F,-.5),Ht(1.5,.72,.07,F,.12);else if(k==="chain"){Ht(.2,.24,.035,B,.55);for(let te of[-1,1])for(let fe=0;fe<17;fe++){let _e=fe/16,De=bt(new Ar(.085,.022,8,18),B);De.scale.set(1,1.35,1),De.position.set(te*(.05+1.5*_e+.5*_e*_e),.5+2*_e-.1*_e*_e,.09),De.rotation.set(0,fe%2?1.1:.2,-te*(.65+.15*_e))}}else if(k==="reel"){let te=bt(new Vn(1.15,1.15,.12,48),Y);te.rotation.x=Math.PI/2,te.position.set(0,.15,-.07);let fe=new li(.5,.8,.06);bt(fe,z).position.set(0,1.5,-.05);let De=bt(new Vn(.09,.09,.06,20),F);De.rotation.x=Math.PI/2,De.position.set(0,1.65,.01)}else if(k==="clock"){let te=(_e,De,Ue,ke)=>{let en=bt(new li(De,_e,.035),Y);en.position.set(Math.sin(Ue)*(_e/2-.22),Math.cos(Ue)*(_e/2-.22),ke),en.rotation.z=-Ue};te(1.75,.17,-.98,je*3.4),te(2.6,.11,1.05,je*3.8);let fe=bt(new Vn(.16,.16,je*4,24),Y);fe.rotation.x=Math.PI/2,fe.position.z=je*2.2}else{for(let te of[-1,1])Ot([[0,-.02,.02],[.1*te,.25,.2],[.42*te,1,.1],[.3*te,1.75,.07],[0,2.05,.08+te*.02]],.05,U);for(let te=0;te<2;te++)bt(new Nn(.17,20,16),M("wood")).position.set(0,.34+te*.3,.2)}return st}function Jt(){T.visible&&((yt||T.children.length!==S.children.length)&&(T.clear(),S.children.forEach(k=>T.add(k.clone(!0))),yt=!1),S.children.forEach((k,st)=>{T.children[st].position.copy(k.position),T.children[st].quaternion.copy(k.quaternion),T.children[st].scale.copy(k.scale)}))}function ut(k,st){let bt=Q;Z=k,Q=k.pieces.map(Ot=>{let Ht=bt.find(fe=>fe.d.id===Ot.id),te=!Ht;return Ht||(Ht={g:new We,z:je,lift:{x:st||u?0:1.6,v:0},wx:{x:0,v:0},wy:{x:0,v:0}}),Ht.d=Ot,te&&S.add(Ht.g),Ht.made!==zt(Ot)&&At(Ht),Ht}),bt.filter(Ot=>!Q.includes(Ot)).forEach(Ot=>{Xt(Ot.g),S.remove(Ot.g)}),ot&&!Et(ot)&&(ot=null),vt&&!Q.includes(vt.p)&&(vt=null),ne(),Q.forEach(Ot=>{Ot.at||=Ot.z}),yt=!0,m.touch()}let lt={x:0,y:.36},gt={x:0,y:.36},Wt=1;p=()=>{let k=Math.tan(y.fov*Math.PI/360),st=Math.max((Ct[0]+1.2)/(2*k*y.aspect),(Ct[1]+1.3)/(2*k))/Wt+.6,bt=Math.max(.015,lt.y);y.position.set(st*Math.sin(bt)*Math.sin(lt.x),st*Math.cos(bt),st*Math.sin(bt)*Math.cos(lt.x)),y.lookAt(0,0,0)},d=k=>{let st=!1,bt=1-Math.exp(-k*9);for(let Ht of["x","y"]){let te=gt[Ht]-lt[Ht];Math.abs(te)>8e-4&&(lt[Ht]+=te*bt,st=!0)}st&&p();let Ot=!1;return Q.forEach(Ht=>{let te=vt?.p===Ht;qi(Ht.lift,te?.5:0,k,260,te?22:17)&&(Ot=!0),Ht.lift.x<0&&(Ht.lift.x=0,Ht.lift.v<-1.2&&!Ht.quiet&&a("click"),Ht.lift.v*=-.25);let fe=Ht.z-Ht.at;Math.abs(fe)>.001&&(Ht.at+=fe*bt*1.4,Ot=!0),qi(Ht.wx,0,k,170,13)&&(Ot=!0),qi(Ht.wy,0,k,170,13)&&(Ot=!0),Ht.g.position.set(Ht.d.x,Ht.d.y,Ht.at+Ht.lift.x+.002),Ht.g.rotation.set(Ht.wx.x,Ht.wy.x,Ht.d.r||0,"XYZ")}),(vt||Bt||tt)&&(Ot=!0),Jt(),X(),Ot?2:st?1:0};let Tt=document.createElement("div");Tt.className="bd-ov",Tt.innerHTML='<svg aria-hidden="true"><polygon/></svg><button type="button" class="bd-turn" aria-label="Turn and resize. Drag it."><svg viewBox="0 0 24 24"><path d="M20 12a8 8 0 1 1-2.6-5.9M20 3.5V8h-4.5"/></svg></button><button type="button" class="bd-del" aria-label="Remove this piece"><svg viewBox="0 0 24 24"><path d="m6 6 12 12M18 6 6 18"/></svg></button><canvas aria-hidden="true"></canvas>',Tt.hidden=!1,e.append(Tt);let se=Tt.querySelector("polygon"),qt=Tt.querySelector(".bd-turn"),me=Tt.querySelector(".bd-del"),ge=Tt.querySelector("canvas"),be=new W,O=0,Mt=(k,st,bt)=>(be.set(k,st,bt),(O?T:S).updateWorldMatrix(!0,!1),be.applyMatrix4((O?T:S).matrixWorld).project(y),[(be.x/2+.5)*e.clientWidth,(.5-be.y/2)*e.clientHeight]);function X(){let k=ot&&Et(ot);if(Tt.classList.toggle("on",!!k),!k)return;let st=.16,[bt,Ot,Ht,te]=k.box,fe=Math.cos(k.d.r||0),_e=Math.sin(k.d.r||0),De=k.at+k.h+k.lift.x,Ue=[[bt-st,te+st],[Ot+st,te+st],[Ot+st,Ht-st],[bt-st,Ht-st]].map(([$e,nn])=>Mt(k.d.x+$e*fe-nn*_e,k.d.y+$e*_e+nn*fe,De));se.setAttribute("points",Ue.map($e=>$e.map(nn=>nn.toFixed(1)).join()).join(" "));let ke=([$e,nn])=>[Math.max(20,Math.min(e.clientWidth-20,$e)),Math.max(20,Math.min(e.clientHeight-20,nn))],[en,ei]=ke(Ue[1]),[ni,Jn]=ke(Ue[0]);qt.style.transform=`translate(${en}px,${ei}px)`,me.style.transform=`translate(${ni}px,${Jn}px)`}let j=new Do,et=new Pt,kt=new En(new W(0,1,0),0),St=new W,Gt=k=>{let st=b.getBoundingClientRect();et.set((k.clientX-st.left)/st.width*2-1,1-(k.clientY-st.top)/st.height*2),j.setFromCamera(et,y)},R=(k,st)=>{if(Gt(k),kt.constant=-st,!j.ray.intersectPlane(kt,St))return null;let bt=O?T:S;return[St.x-bt.position.x,-(St.z-bt.position.z)]},C=new Map,tt=null,xt=null,ft=null,Bt=null,Nt=!1;function mt(k){if(h)return null;Gt(k);for(let[st,bt]of[[0,S],[1,T]]){if(!bt.visible)continue;let Ot=[];Q.forEach((te,fe)=>{(st?bt.children[S.children.indexOf(te.g)]:te.g)?.children.forEach(De=>{De.userData.p=fe,Ot.push(De)})});let Ht=j.intersectObjects(Ot,!1)[0];if(Ht)return O=st,Q[Ht.object.userData.p]}return null}let dt=k=>{ot=k,X(),m.wake()};function Vt(k){if(k.button)return;if(b.setPointerCapture?.(k.pointerId),C.set(k.pointerId,k),J){O=0;let bt=R(k,je);bt&&(T.visible&&bt[0]>Ct[0]/4+.5&&(O=1),ft=[R(k,je)],Ft());return}if(C.size===2&&ot){let bt=Et(ot),[Ot,Ht]=[...C.values()];vt=null,tt={p:bt,d:Math.hypot(Ot.clientX-Ht.clientX,Ot.clientY-Ht.clientY),a:Math.atan2(Ht.clientY-Ot.clientY,Ht.clientX-Ot.clientX),s:bt.d.s,r:bt.d.r||0};return}let st=mt(k);if(Nt=!1,st){let bt=st.at+st.h,Ot=R(k,bt);vt={p:st,z:bt,dx:st.d.x-Ot[0],dy:st.d.y-Ot[1],x:st.d.x,y:st.d.y},ot!==st.d.id&&(ot=st.d.id,i(st.d.id)),b.classList.add("grab"),m.wake()}else xt={x:k.clientX,y:k.clientY,a:gt.x,b:gt.y}}function ie(k){if(C.has(k.pointerId)&&C.set(k.pointerId,k),ft){let st=R(k,je),bt=ft[ft.length-1];st&&Math.hypot(st[0]-bt[0],st[1]-bt[1])>.04&&(ft.push(st),Ft());return}if(tt&&C.size===2){let[st,bt]=[...C.values()],Ot=Math.hypot(st.clientX-bt.clientX,st.clientY-bt.clientY),Ht=Math.atan2(bt.clientY-st.clientY,bt.clientX-st.clientX);Lt(tt.p,tt.s*Ot/tt.d,tt.r-(Ht-tt.a));return}if(vt){let st=R(k,vt.z);if(!st)return;let bt=st[0]+vt.dx,Ot=st[1]+vt.dy;if(!Nt&&Math.hypot(bt-vt.x,Ot-vt.y)<.06)return;Nt=!0;let Ht=5;bt=Math.max(-Ht,Math.min(Ht,bt)),Ot=Math.max(-Ht,Math.min(Ht,Ot));let te=Math.abs(bt)<.09;te&&!vt.snap&&a("tick"),vt.snap=te,te&&(bt=0);let fe=vt.p;fe.wy.v+=(bt-fe.d.x)*5,fe.wx.v-=(Ot-fe.d.y)*5,fe.wy.v=Math.max(-5,Math.min(5,fe.wy.v)),fe.wx.v=Math.max(-5,Math.min(5,fe.wx.v)),fe.d.x=bt,fe.d.y=Ot,m.wake();return}xt&&(!Nt&&Math.hypot(k.clientX-xt.x,k.clientY-xt.y)>5&&(Nt=!0),gt.x=Math.max(-1.3,Math.min(1.3,xt.a-(k.clientX-xt.x)*.006)),gt.y=Math.max(0,Math.min(1.15,xt.b-(k.clientY-xt.y)*.005)),m.wake())}function V(k){if(C.delete(k.pointerId),b.classList.remove("grab"),ft){let st=ft;ft=null,Ft(),r(st);return}if(tt){tt=null,Yt(),_t();return}if(vt){let st=vt;vt=null,Nt&&(ne(),_t()),m.wake();return}xt&&!Nt&&k.type==="pointerup"&&(ot=null,i(null),X(),m.wake()),xt=null}let _t=()=>{Q.forEach(k=>{for(let st of["x","y","r","s"])k.d[st]&&(k.d[st]=Math.round(k.d[st]*1e3)/1e3)}),s(Z)};function Lt(k,st,bt){st=Math.max(.25,Math.min(3.4,st));let Ot=Math.round(bt/(Math.PI/12))*(Math.PI/12);Math.abs(bt-Ot)<.05&&(bt=Ot);let Ht=st/(k.cut||=k.d.s);k.g.scale.set(Ht,Ht,1);let te=st/k.d.s;k.box=k.box.map(fe=>fe*te),k.d.s=st,k.d.r=bt,m.wake()}function Yt(){Q.forEach(k=>{k.cut&&(k.cut=0,k.g.scale.set(1,1,1),At(k))}),yt=!0,ne(),m.wake()}b.addEventListener("pointerdown",Vt),b.addEventListener("pointermove",ie),b.addEventListener("pointerup",V),b.addEventListener("pointercancel",V);let $t=k=>{k.pointerType==="mouse"&&!C.size&&(b.style.cursor=J?"crosshair":mt(k)?"move":"grab")},Kt=0;b.addEventListener("pointermove",k=>{Kt||(Kt=setTimeout(()=>{Kt=0,$t(k)},120))}),qt.addEventListener("pointerdown",k=>{let st=Et(ot);if(!st)return;k.preventDefault(),qt.setPointerCapture(k.pointerId);let bt=R(k,st.at+st.h),Ot=bt[0]-st.d.x,Ht=bt[1]-st.d.y;Bt={p:st,d:Math.hypot(Ot,Ht)||.1,a:Math.atan2(Ht,Ot),s:st.d.s,r:st.d.r||0}}),qt.addEventListener("pointermove",k=>{if(!Bt)return;let st=Bt.p,bt=R(k,st.at+st.h),Ot=bt[0]-st.d.x,Ht=bt[1]-st.d.y;Lt(st,Bt.s*Math.hypot(Ot,Ht)/Bt.d,Bt.r+Math.atan2(Ht,Ot)-Bt.a)});let pe=()=>{Bt&&(Bt=null,Yt(),_t(),a("click"))};qt.addEventListener("pointerup",pe),qt.addEventListener("pointercancel",pe),me.addEventListener("click",()=>{let k=ot;k&&(Z.pieces=Z.pieces.filter(st=>st.id!==k),ot=null,a("pop"),ut(Z),s(Z),i(null))});function Ft(){let k=e.clientWidth,st=e.clientHeight,bt=Math.min(2,devicePixelRatio||1);ge.width!==k*bt&&(ge.width=k*bt,ge.height=st*bt);let Ot=ge.getContext("2d");if(Ot.setTransform(bt,0,0,bt,0,0),Ot.clearRect(0,0,k,st),!ft)return;let Ht=Mt(0,0,je),te=Mt(1,0,je);if(Ot.lineWidth=Math.max(2,(te[0]-Ht[0])*J.w),Ot.lineCap=Ot.lineJoin="round",Ot.strokeStyle=J.color,Ot.beginPath(),ft.forEach((fe,_e)=>{let De=Mt(fe[0],fe[1],je);_e?Ot.lineTo(...De):Ot.moveTo(De[0],De[1]+.01)}),ft.length===1){let fe=Mt(ft[0][0],ft[0][1],je);Ot.lineTo(fe[0]+.1,fe[1])}Ot.stroke()}let Ee=new ResizeObserver(()=>requestAnimationFrame(X));Ee.observe(e);let oe={load:ut,select:dt,get picked(){return ot},recut:()=>{Yt()},pen:k=>{J=k,b.style.cursor=k?"crosshair":"",k&&(gt.x=0,gt.y=.02,dt(null))},nudge(k,st){let bt=Et(ot);bt&&(bt.d.x+=k,bt.d.y+=st,ne(),_t(),m.wake())},spin(k,st){let bt=Et(ot);bt&&Lt(bt,st??bt.d.s,k??bt.d.r??0)},settle(){Yt(),_t()},view:k=>{[gt.x,gt.y]={top:[0,.02],front:[0,.36],tilt:[-.62,.98]}[k],u&&(Object.assign(lt,gt),p()),m.wake()},zoom:k=>{Wt=Math.max(.8,Math.min(2.2,Wt*k)),p(),m.wake()},snapshot(k,st,bt=16){let Ot=[lt.x,lt.y,Wt];lt.x=-.12,lt.y=.36,Wt=1,Q.forEach(te=>{te.lift.x=0,te.at=te.z,te.g.position.set(te.d.x,te.d.y,te.z+.002),te.g.rotation.set(0,0,te.d.r||0)}),Jt();let Ht=m.photo(k,st,bt);return[lt.x,lt.y,Wt]=Ot,m.size(),Ht},dispose(){Ee.disconnect(),clearTimeout(Kt),Object.values(E).forEach(k=>k.dispose()),m.dispose(),Tt.remove()}};return m.size(),oe.ready=m.begin(),c?.(oe),oe}function Yv(e,t){let n=new gn.default.ClipperOffset(2,6),i=new gn.default.Paths;e.forEach(p=>n.AddPath(Zi(p.length>1?p:[p[0],[p[0][0]+.01,p[0][1]]]),gn.default.JoinType.jtRound,gn.default.EndType.etOpenRound)),n.Execute(i,t/2*ue);let s=gs("ctUnion",i,[]),[r,a,c,h]=Ii(s),u=(r+a)/2,d=(c+h)/2;return{x:u,y:d,paths:s.map(p=>p.flatMap(m=>[Math.round((m.X-u*ue)/10),Math.round((m.Y-d*ue)/10)]))}}var vp=new Map,Mp=e=>{let t=vp.get(e);if(!t){let n=bp({blank:"sign",base:"circle",fill:"white",pieces:[{type:"shape",shape:e,x:0,y:0,r:0,s:1,fill:"black",edge:"none"}]},{shapes:GXS.shapes,bases:GXS.bases,blanks:GX.blanks,finish:i=>FIN[i]||FIN.white},!0);vp.set(e,t={p:new Path2D(n.list[0].d),w:n.w,h:n.h})}return t};bu((e,t,n)=>{let i=Mp(e),s=new Path2D;return s.addPath(i.p,new DOMMatrix([t/i.w,0,0,n/i.h,-t/2,-n/2])),s},e=>{let t=Mp(e);return t.w/t.h});function bp(e,t,n){let i=t.blanks[e.blank],s=(e.mm||i.mm)/ms,r=_=>t.finish(_),a=[],c=[];for(let _ of e.pieces){let y=Dc(_,t);if(!y.length)continue;let b=_.edge&&_.edge!=="none"?Ru(y):null;b&&c.push([Hr(b,_),r(_.edge)]),c.push([Hr(y,_),r(_.fill)]),a.push(Hr(b||y,_))}n||c.unshift([Nc(e,t,a).l,r(e.fill)]);let[h,u,d,p]=Ii(c.flatMap(_=>_[0])),m=_=>+_.toFixed(2);return{w:m((u-h)*s),h:m((p-d)*s),list:c.map(([_,y])=>({f:y,d:_.map(b=>"M"+b.map(x=>`${m((x.X/ue-h)*s)} ${m((p-x.Y/ue)*s)}`).join("L")+"Z").join("")}))}}var _n=ua(Jo());var An=ua(Jo());var Bu=[300,284],Bc=[426,312],_s=4,qv=.6,xs=e=>+e.toFixed(2),Uu=e=>["metal","glitter","acrylic"].includes(e.k),$i=e=>{let t=1e12,n=-1e12,i=1e12,s=-1e12;for(let r of e)for(let a of r)t=Math.min(t,a.X),n=Math.max(n,a.X),i=Math.min(i,a.Y),s=Math.max(s,a.Y);return[t/ue,n/ue,i/ue,s/ue]},Xr=(e,t,n)=>{let i=new An.default.Clipper,s=new An.default.Paths;return i.AddPaths(t,An.default.PolyType.ptSubject,!0),i.AddPaths(n,An.default.PolyType.ptClip,!0),i.Execute(An.default.ClipType[e],s,An.default.PolyFillType.pftNonZero,An.default.PolyFillType.pftNonZero),s},Nu=e=>Math.abs(e.reduce((t,n)=>t+An.default.Clipper.Area(n),0)),Ri=e=>e.map(t=>t.map(n=>({X:-n.Y,Y:n.X}))),la=14,Du=4,Ji=6.5;function Zv(e,t,n){let i=la-Ji,s=Math.asin(Du/Ji),r=[[e-Du*.9,t]];for(let a=0;a<=26;a++){let c=-Math.PI/2-s-(Math.PI*2-s*2)*a/26;r.push([e+Ji*Math.cos(c),t+i+Ji*Math.sin(c)])}return r.push([e+Du*.9,t]),r.map(([a,c])=>({X:Math.round(e*n+(a-e)*n),Y:Math.round(t*n+(c-t)*n)}))}var ys=Math.round,ku=(e,t,n,i,s)=>[[e,n],[t,n],[t,i],[e,i]].map(([r,a])=>({X:ys(r*s),Y:ys(a*s)})),kc=(e,t)=>$i(e).map(n=>n*ue/t),Ep=(e,t,n)=>{let[i,s]=kc(e,n);return Xr("ctIntersection",e,[ku(i-1,s+1,t-2/n,t+2/n,n)]).map(r=>r.map(a=>a.X/n)).map(r=>[Math.min(...r),Math.max(...r)]).sort((r,a)=>r[0]-a[0])};function Fu(e,t,n,i){let s=[];for(let[r,a]of Ep(e,t,n)){let c=a-r;if(c<Ji*2+8)continue;let h=Math.max(1,ys(c/90));for(let u=0;u<h;u++)for(let d of[0,12,-12,24,-24,36,-36]){let p=r+c*(u+.5)/h+d,m=[ku(p-Ji-3.5,p+Ji+3.5,t-3,t+la+3.5,n)];if(!(i.some(_=>Math.abs(_-p)<Ji+6)||s.some(_=>Math.abs(_-p)<Ji*2+8)||Nu(Xr("ctDifference",m,e))>.002*Nu(m))){s.push(p);break}}}return s.sort((r,a)=>r-a)}function Tp(e,t,n,i){let[s,r,a,c]=kc(e,n),h=ys(t*n),u=ys((s-50)*n),d=ys((r+50)*n),p=[{X:u,Y:h},...i.flatMap(m=>Zv(m,t,n).map((_,y,b)=>y===0||y===b.length-1?{X:_.X,Y:h}:_)),{X:d,Y:h}];return[a-50,c+50].map(m=>{let _=[...p,{X:d,Y:ys(m*n)},{X:u,Y:ys(m*n)}];return Xr("ctIntersection",e,[An.default.Clipper.Orientation(_)?_:_.reverse()])})}var Jv=(e,t)=>e<=t+.01?1:1+Math.ceil((e-t)/(t-la)-.001);function wp(e,t,n){let[,,i,s]=kc(e,n),r=Jv(s-i,t),a=[],c=i;for(let h=1;h<r;h++){let u=c+t-la,d=Math.max(c+20,s-t-(r-1-h)*(t-la)),p=Math.max(d,Math.min(u,i+(s-i)*h/r));if(!Fu(e,p,n,[]).length){let m=1e9;for(let _=0;_<=30;_++){let y=d+(u-d)*_/30,b=Ep(e,y,n).reduce((x,[S,T])=>x+T-S,0)+Math.abs(y-p)*.02;b<m&&(m=b,p=y)}}a.push(p),c=p}return a}function Fc(e,t,n,i){let s=wp(e,n,i),[r,a,c,h]=kc(e,i),u=[c-1,...s,h+1],d=u.slice(1).map((_,y)=>wp(Ri(Xr("ctIntersection",e,[ku(r-1,a+1,u[y],_,i)])),t,i)),p=e,m=[];return s.forEach((_,y)=>{let[b,x]=Tp(p,_,i,Fu(p,_,i,[...d[y],...d[y+1]]));m.push(b),p=x}),m.push(p),m.flatMap((_,y)=>{let b=Ri(_),x=[];for(let S of d[y]){let[T,E]=Tp(b,S,i,Fu(b,S,i,[]));x.push(T),b=E}return[...x,b].map(Ou)})}var Ou=e=>Ri(Ri(Ri(e)));function Pp(e,t,n){let i=ue/t,[s,r,a,c]=$i(e).map(m=>m*t);if(r-s<=n[0]+.01&&c-a<=n[1]+.01)return null;if(r-s<=n[1]+.01&&c-a<=n[0]+.01)return{turn:1,list:[Ri(e)]};let h=Ri(e),[u,d]=n;return[[0,Fc(e,u,d,i)],[0,Fc(h,d,u,i).map(Ou)],[1,Fc(h,u,d,i)],[1,Fc(Ri(h),d,u,i).map(Ou)]].map(([m,_])=>({turn:m,list:_.filter(y=>Nu(y)>4*i*i)})).reduce((m,_)=>_.list.length<m.list.length?_:m)}function $v(e,t,n){let i=new An.default.PolyTree,s=new An.default.Clipper,r=[];s.AddPaths(e,An.default.PolyType.ptSubject,!0),s.Execute(An.default.ClipType.ctUnion,i,An.default.PolyFillType.pftNonZero,An.default.PolyFillType.pftNonZero);let a=T=>{for(let E of T.Childs())r.push([E.Contour(),...E.Childs().map(I=>I.Contour())]),E.Childs().forEach(a)};if(a(i),r.length<2)return[e];let[c,h,u,d]=$i(e),p=h-c>=d-u,m=T=>{let E=$i(T);return p?E[0]:-E[3]},_=T=>{let E=$i(T),I=(E[1]-E[0])*t,D=(E[3]-E[2])*t;return I<=n[0]&&D<=n[1]||I<=n[1]&&D<=n[0]};r.sort((T,E)=>m(T)-m(E));let y=r.map(T=>$i(T)),b=T=>T?p?y[T][0]-Math.max(...y.slice(0,T).map(E=>E[1])):Math.min(...y.slice(0,T).map(E=>E[2]))-y[T][3]:0,x=[[0,0,-1]];for(let T=1;T<=r.length;T++){x[T]=[1e9,0,T-1];for(let E=T-1;E>=0&&!(E<T-1&&!_(r.slice(E,T).flat()));E--){let I=x[E][0]+1,D=x[E][1]+b(E)*t;(I<x[T][0]||I===x[T][0]&&D>x[T][1])&&(x[T]=[I,D,E])}}let S=[];for(let T=r.length;T>0;T=x[T][2])S.unshift(r.slice(x[T][2],T).flat());return S}var Cp=(e,t,n)=>{let i=n||Uu(e.f)||e.f.k==="wood"&&!e.f.dark&&!e.g?.length&&!e.art?Bc:Bu;if(!Pp(e.l,t,i))return[e];let s=$v(e.l,t,i);return s.flatMap((r,a)=>Kv({...e,l:r,n:s.length>1?`${e.n} (part ${a+1} of ${s.length})`:e.n},t,i))},Kv=(e,t,n)=>{let i=Pp(e.l,t,n);if(!i)return[e];let s=e.g?.length?i.turn?Ri(e.g):e.g:[],r=e.art?.map(a=>({...a,l:i.turn?Ri(a.l):a.l}));return i.list.map((a,c)=>({...e,l:a,g:s.length?Xr("ctIntersection",s,a):[],turned:i.turn,...r?{art:r.map(h=>({...h,l:Xr("ctIntersection",h.l,a)})).filter(h=>h.l.length)}:{},n:i.list.length>1?`${e.n} (puzzle piece ${c+1} of ${i.list.length})`:e.n,puzzle:i.list.length>1}))};function Ap(e,t,n){let i=new Map,s=n?Bc:Bu;for(let a of e){let c=$i(a.l),h={...a,o:c,w:(c[1]-c[0])*t,h:(c[3]-c[2])*t},u=Uu(a.f)?a.f.n:"";i.has(u)||i.set(u,[]),i.get(u).push(h)}let r=[];for(let[a,c]of i){let h=a?Bc:s,u=Math.max(h[0],...c.map(x=>x.w)),d=Math.max(h[1],...c.map(x=>x.h)),p=null,m=0,_=0,y=0,b=()=>{p={mat:a,parts:[],w:0,h:0},r.push(p),m=_=y=0};b();for(let x of c)m&&m+x.w>u+.01&&(m=0,_+=y+_s,y=0),_&&_+x.h>d+.01&&b(),p.parts.push({...x,x:m,y:_}),p.w=Math.max(p.w,m+x.w),p.h=Math.max(p.h,_+x.h),m+=x.w+_s,y=Math.max(y,x.h)}return r}var Oc=96/25.4,Uc=(e,t,n,i=1)=>e.map(s=>"M"+s.map(r=>`${xs(((r.X/ue-t.o[0])*n+t.x)*i)} ${xs(((t.o[3]-r.Y/ue)*n+t.y)*i)}`).join("L")+"Z").join(""),jv=(e,t,n)=>`<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${xs(e.w)}mm" height="${xs(e.h)}mm" viewBox="0 0 ${xs(e.w*Oc)} ${xs(e.h*Oc)}">
${e.parts.map(i=>{let s=i.n.replace(/[&<>"]/g,"");return`<g id="${s.replace(/[^\w]+/g,"-")}"><title>${s}</title>${n&&i.g?.length?`<path fill="none" stroke="#0000FF" stroke-width="0.38" d="${Uc(i.g,i,t,Oc)}"/>`:""}<path fill="none" stroke="#FF0000" stroke-width="0.38" d="${Uc(i.l,i,t,Oc)}"/></g>
`}).join("")}</svg>
`;function Qv(e,t){let n=Math.min(11.811023622047244,9e3/Math.max(e.w,e.h),Math.sqrt(4e7/(e.w*e.h))),i=document.createElement("canvas");i.width=Math.round(e.w*n),i.height=Math.round(e.h*n);let s=i.getContext("2d"),r=!1;s.scale(i.width/e.w,i.height/e.h),s.lineJoin="round";for(let a of e.parts.flatMap(c=>[c,...(c.art||[]).map(h=>({...c,f:h.f,l:h.l,g:null,thin:1}))])){let c=a,h=c.f;if(!(h.k==="wood"&&!h.dark)){r=!0;let d=h.c,p=h.k==="pattern"?Xs(h.p,!c.tile).color:h.k==="wood"?Ws("walnut"):null;if(p){let[_,y]=(c.tile||(h.k==="wood"?[6,3]:[9.7,6.2])).map(x=>x*(c.by||1));d=s.createPattern(p,"repeat");let b=new DOMMatrix([1,0,0,1,c.x-c.o[0]*t,c.y+c.o[3]*t]);c.turned&&b.rotateSelf(-90),d.setTransform(b.translateSelf(-_*t/2,-y*t/2).scaleSelf(_*t/p.width,y*t/p.height))}let m=new Path2D(Uc(c.l,c,t));s.fillStyle=s.strokeStyle=d,s.lineWidth=qv*2,s.fill(m,"evenodd"),c.thin||s.stroke(m)}c.g?.length&&(r=!0,s.strokeStyle="#8A7A6C",s.lineWidth=.25,s.stroke(new Path2D(Uc(c.g,c,t))))}return r?{canvas:i,dpi:i.width/e.w*25.4}:null}var tM=(e,t,n)=>{let i=e.flatMap(c=>Cp(c,t,n)),s=c=>{let h=$i(c.l);return h[3]-h[2]},r=Ap(i,t,n),a=Ap([...i].sort((c,h)=>s(h)-s(c)),t,n);return a.length<r.length?a:r},zu=(e,t,n)=>tM(e,t,n).map(i=>Ip(i,t,n)),eM=(e,t)=>{let{parts:n,k:i}=Lu(e,t);return zu(n,i,e.kit)};function nM(e){let t=[],n=(r,a)=>r.x<a.x+a.w-.01&&a.x<r.x+r.w-.01&&r.y<a.y+a.h-.01&&a.y<r.y+r.h-.01,i=(r,a)=>r.x>=a.x-.01&&r.y>=a.y-.01&&r.x+r.w<=a.x+a.w+.01&&r.y+r.h<=a.y+a.h+.01,s=e.map(r=>{let a=$i(r.l);return{...r,o:a,w:a[1]-a[0],h:a[3]-a[2],mat:Uu(r.f)?r.f.n:""}}).sort((r,a)=>Math.max(a.w,a.h)-Math.max(r.w,r.h)||a.w*a.h-r.w*r.h);for(let r of s){let a=r.mat?Bc:Bu,c=r.w+_s,h=r.h+_s,u=null;for(let _ of t)if(_.mat===r.mat){for(let y of _.free)if(c<=y.w+.01&&h<=y.h+.01){let b=Math.min(y.w-c,y.h-h);(!u||b<u.spare)&&(u={s:_,r:y,spare:b})}if(u)break}if(!u){let _={mat:r.mat,parts:[],w:0,h:0,free:[{x:0,y:0,w:Math.max(a[0],r.w)+_s,h:Math.max(a[1],r.h)+_s}]};t.push(_),u={s:_,r:_.free[0]}}let{s:d,r:p}=u,m={x:p.x,y:p.y,w:c,h};d.parts.push({...r,x:m.x,y:m.y}),d.w=Math.max(d.w,m.x+r.w),d.h=Math.max(d.h,m.y+r.h),d.free=d.free.flatMap(_=>n(_,m)?[{..._,w:m.x-_.x},{..._,x:m.x+c,w:_.x+_.w-m.x-c},{..._,h:m.y-_.y},{..._,y:m.y+h,h:_.y+_.h-m.y-h}].filter(y=>y.w>_s&&y.h>_s):[_]),d.free=d.free.filter((_,y)=>!d.free.some((b,x)=>y!==x&&i(_,b)&&(!i(b,_)||x<y)))}return t}var Ip=(e,t,n)=>({w:xs(e.w),h:xs(e.h),mat:e.mat,puzzle:e.parts.some(i=>i.puzzle),svg:jv(e,t,n),print:()=>e.mat||n?null:Qv(e,t)}),iM=(e,t,n)=>nM(e.flatMap(i=>{let{parts:s,k:r}=i.clip?Cu(i.clip,t.fonts||t,i.mm,n):Lu(i.board,t),a=h=>h.map(u=>u.map(d=>({X:Math.round(d.X*r),Y:Math.round(d.Y*r)}))),c=s.flatMap(h=>Cp(h,r)).map(h=>({...h,n:`${i.no} ${h.n}`,by:r,l:a(h.l),g:h.g?.length?a(h.g):h.g,...h.art?{art:h.art.map(u=>({...u,l:a(u.l)}))}:{}}));return Array.from({length:i.qty},()=>c).flat()})).map(i=>Ip(i,1)),Rp=e=>zu(e,1),sM=(e,t,n,i)=>{let{parts:s,k:r}=Cu(e,t,n,i);return zu(s,r)};var vs=(e,t,n)=>{let i=new _n.default.Clipper,s=new _n.default.Paths;return i.AddPaths(t,_n.default.PolyType.ptSubject,!0),n.length&&i.AddPaths(n,_n.default.PolyType.ptClip,!0),i.Execute(_n.default.ClipType[e],s,_n.default.PolyFillType.pftNonZero,_n.default.PolyFillType.pftNonZero),s},Yr=e=>{let t=1e12,n=-1e12,i=1e12,s=-1e12;for(let r of e)for(let a of r)t=Math.min(t,a.X),n=Math.max(n,a.X),i=Math.min(i,a.Y),s=Math.max(s,a.Y);return[t/ue,n/ue,i/ue,s/ue]},Wr=e=>e.filter(t=>_n.default.Clipper.Orientation(t)),zc=(e,t,n,i=48)=>Array.from({length:i},(s,r)=>({X:Math.round((e+n*Math.cos(r/i*Math.PI*2))*ue),Y:Math.round((t+n*Math.sin(r/i*Math.PI*2))*ue)})),Dp=e=>e.map(([t,n])=>({X:Math.round(t*ue),Y:Math.round(n*ue)})),Gc=e=>Wr(e).length,rM=e=>_n.default.Clipper.CleanPolygons(e,40).filter(t=>t.length>2),Ki=(e,t)=>{let n=new _n.default.ClipperOffset(2,30),i=new _n.default.Paths;return n.AddPaths(e,_n.default.JoinType.jtRound,_n.default.EndType.etClosedPolygon),n.Execute(i,t*ue),rM(i)};function oM(e,t){let n=e.lines.filter(r=>r.text.trim()).map(r=>{let a=t[r.font]||t.brush,c=[],h=0;if(e.space)for(let d of r.text){let p=Zs(a,d),m=a[d]?.a||0;p.forEach(_=>c.push(_.map(([y,b])=>[y+h,b]))),h+=m+e.space*1e3}else c.push(...Zs(a,r.text));let u=r.s||1;return c.length?Js(c.map(d=>d.map(([p,m])=>({X:Math.round(p*u*10),Y:Math.round(m*u*10)})))):null}).filter(Boolean),i=0,s=[];for(let r of n){let[a,c,h,u]=Yr(r),d=u-h,p=-(a+c)/2*ue,m=s.length?(i-u-(e.leading??.12)*d)*ue:-u*ue;s.push(...r.map(_=>_.map(y=>({X:Math.round(y.X+p),Y:Math.round(y.Y+m)})))),i=h+m/ue}return s.length?vs("ctUnion",s,[]):s}function Lp(e,t,n){let i=Math.min(2.5,t*.8),s=x=>Gc(x)<2&&Gc(Ki(x,-i))<2,r=Wr(Ki(e,t));if(s(r))return r;let a=x=>Wr(Ki(Wr(Ki(e,t+x)),-x)),c=n*.45,h=1,u=a(h),d=0;for(;!s(u)&&h<c;)d=h,h=Math.min(c,h*2),u=a(h);if(s(u)){for(let x=0;x<3;x++){let S=(d+h)/2,T=a(S);s(T)?(h=S,u=T):d=S}return u}let p=Wr(r),m=[],_=x=>{let[S,T,E,I]=Yr([x]);return[(S+T)/2,(E+I)/2]},y=Math.max(2.5,t*.8),b=[p.shift()];for(;p.length;){let x=null;for(let w of p)for(let B of b){let[F,U]=_(w),[Y,z]=_(B),q=Math.hypot(F-Y,U-z);(!x||q<x.D)&&(x={D:q,p:w,a:[F,U],b:[Y,z]})}let[S,T]=x.a,[E,I]=x.b,D=x.D||1,P=-(I-T)/D*y,M=(E-S)/D*y;m.push(Dp([[S+P,T+M],[E+P,I+M],[E-P,I-M],[S-P,T-M]])),b.push(x.p),p=p.filter(w=>w!==x.p)}return r=vs("ctUnion",[...r,...m.map(x=>_n.default.Clipper.Orientation(x)?x:x.reverse())],[]),Wr(Ki(Ki(r,1),-1))}function Np(e,t){let n=oM(e,t.fonts);if(!n.length)return null;let[i,s]=Yr(n),r=e.b1,a=e.edge2&&e.edge2!=="none"?e.b2:0,c=Math.max(5,e.mm-2*(r+a))/(s-i),h=_n.default.Clipper.CleanPolygons(vs("ctUnion",n.map(M=>M.map(w=>({X:Math.round(w.X*c),Y:Math.round(w.Y*c)}))),[]),40).filter(M=>M.length>2),[,,u,d]=Yr(h),p=d-u,m=Lp(h,r,p),_=a?Lp(m,a,p):null,y=_||m,[b,x,S,T]=Yr(y),E=M=>({...t.finish(M),dark:M==="walnut"}),I=(M,w)=>{let B=w?S:T,F=w?.2:-.2;for(let U=0;U<4e3&&!y.some(Y=>_n.default.Clipper.PointInPolygon({X:M*ue,Y:Math.round(B*ue)},Y));U++)B+=F;return B};if(e.extra==="ring"){let M=b+Math.max(3.4,Math.min(8,(x-b)*.06)),w=I(M)+1.2;y=vs("ctDifference",vs("ctUnion",y,[zc(M,w,5)]),[zc(M,w,2.2)])}if(e.extra==="hang"){let M=[b+(x-b)*.28,b+(x-b)*.72].map(w=>[w,I(w)+.8]);y=vs("ctDifference",vs("ctUnion",y,M.map(([w,B])=>zc(w,B,6))),M.map(([w,B])=>zc(w,B,2.4)))}if(e.extra==="cake"){let M=[b+(x-b)*.3,b+(x-b)*.7].map(w=>{let B=I(w,!0)+4;return Dp([[w-3,B],[w-3,S-62],[w,S-74],[w+3,S-62],[w+3,B]])}).map(w=>_n.default.Clipper.Orientation(w)?w:w.reverse());y=vs("ctUnion",y,M)}let D={n:"Letters, "+E(e.ink).n,f:E(e.ink),l:h},P=[];return e.flat?P.push({n:"Name, all one piece",f:E(_?e.edge2:e.edge),l:y,art:[..._?[{l:m,f:E(e.edge)}]:[],{l:h,f:D.f}]}):_?P.push({n:"Outside border, "+E(e.edge2).n,f:E(e.edge2),l:y,g:Ki(m,-.5)},{n:"Border, "+E(e.edge).n,f:E(e.edge),l:m,g:Ki(h,-.4)},D):P.push({n:"Border, "+E(e.edge).n,f:E(e.edge),l:y,g:Ki(h,-.4)},D),{k:1,parts:P,layers:[[y,E(_?e.edge2:e.edge)],..._?[[m,E(e.edge)]]:[],[h,D.f]],apart:Gc(h)>1,pieces:Gc(y)}}function aM(e,t){let n=Np(e,t);if(!n)return null;let[i,s,r,a]=Yr(n.layers[0][0]),c=h=>+h.toFixed(2);return{w:c(s-i),h:c(a-r),pieces:n.pieces,layers:n.layers.map(([h,u])=>({f:u,d:h.map(d=>"M"+d.map(p=>`${c(p.X/ue-i)} ${c(a-p.Y/ue)}`).join("L")+"Z").join("")}))}}var lM=(e,t)=>{let n=Np(e,t);return n?Rp(n.parts):[]};function cM(e,{mode:t="lines",level:n=.14,bold:i=.03}={}){let s=Math.min(1,720/Math.max(e.width,e.height)),r=Math.max(8,Math.round(e.width*s)),a=Math.max(8,Math.round(e.height*s)),c=document.createElement("canvas");c.width=r,c.height=a;let h=c.getContext("2d",{willReadFrequently:!0});h.fillStyle="#fff",h.fillRect(0,0,r,a),h.drawImage(e,0,0,r,a);let u=h.getImageData(0,0,r,a).data,d=r*a,p=new Float32Array(d),m=new Uint32Array(256);for(let nt=0;nt<d;nt++)p[nt]=Math.min(u[nt*4],u[nt*4+1],u[nt*4+2]),m[p[nt]|0]++;let _=255;for(let nt=0;_>0&&nt<d*.12;_--)nt+=m[_];let y=new Float64Array((r+1)*(a+1));for(let nt=0;nt<a;nt++){let J=0;for(let yt=0;yt<r;yt++)J+=p[nt*r+yt],y[(nt+1)*(r+1)+yt+1]=y[nt*(r+1)+yt+1]+J}let b=Math.round(Math.max(r,a)/9),x=new Uint8Array(d);for(let nt=0;nt<a;nt++)for(let J=0;J<r;J++){let yt=Math.max(0,J-b),Et=Math.min(r,J+b+1),Xt=Math.max(0,nt-b),At=Math.min(a,nt+b+1),zt=(y[At*(r+1)+Et]-y[Xt*(r+1)+Et]-y[At*(r+1)+yt]+y[Xt*(r+1)+yt])/((Et-yt)*(At-Xt));(p[nt*r+J]<zt*(1-n)||p[nt*r+J]<_*(.62-n))&&(x[nt*r+J]=1)}let S=new Int32Array(d),T=[];for(let nt=0;nt<d;nt++)if(x[nt]&&!S[nt]){let J=T.length+1,yt=[nt],Et=0,Xt=0;for(S[nt]=J;yt.length;){let At=yt.pop(),zt=At%r,ne=At/r|0;Et++,(!zt||!ne||zt===r-1||ne===a-1)&&Xt++;for(let Ut=-1;Ut<2;Ut++)for(let Zt=-1;Zt<2;Zt++){let Jt=zt+Ut,ut=ne+Zt;if(Jt<0||ut<0||Jt>=r||ut>=a)continue;let lt=ut*r+Jt;x[lt]&&!S[lt]&&(S[lt]=J,yt.push(lt))}}T.push({n:Et,rim:Xt})}let E=nt=>nt.rim>2&&nt.rim*nt.rim>nt.n*1.5,I=Math.max(0,...T.filter(nt=>!E(nt)).map(nt=>nt.n)),D=T.map(nt=>nt.n>Math.max(22,I*.012)&&(!E(nt)||!I)),P=(nt,J)=>nt>=0&&J>=0&&nt<r&&J<a&&S[J*r+nt]>0&&D[S[J*r+nt]-1],M=new Map,w=(nt,J)=>J*(r+1)+nt,B=(nt,J)=>{let yt=M.get(nt);yt?yt.push(J):M.set(nt,[J])};for(let nt=0;nt<a;nt++)for(let J=0;J<r;J++)P(J,nt)&&(P(J,nt-1)||B(w(J,nt),w(J+1,nt)),P(J+1,nt)||B(w(J+1,nt),w(J+1,nt+1)),P(J,nt+1)||B(w(J+1,nt+1),w(J,nt+1)),P(J-1,nt)||B(w(J,nt+1),w(J,nt)));let F=[];for(let[nt,J]of M)for(;J.length;){let yt=[],Et=nt;do{yt.push([Et%(r+1),Et/(r+1)|0]);let Xt=M.get(Et);if(!Xt?.length)break;Et=Xt.pop()}while(Et!==nt);yt.length>7&&F.push(yt)}let U=nt=>{let J=nt.length,yt=Math.min(4,J/6|0);return nt.map((Et,Xt)=>{let At=0,zt=0,ne=0;for(let Ut=-yt;Ut<=yt;Ut++){let Zt=nt[(Xt+Ut+J)%J],Jt=yt+1-Math.abs(Ut);At+=Zt[0]*Jt,zt+=Zt[1]*Jt,ne+=Jt}return[At/ne,zt/ne]})},Y=(nt,J)=>{let yt=new Uint8Array(nt.length),Et=[[0,nt.length-1]];for(yt[0]=yt[nt.length-1]=1;Et.length;){let[Xt,At]=Et.pop(),zt=0,ne=0,[Ut,Zt]=nt[Xt],Jt=nt[At][0]-Ut,ut=nt[At][1]-Zt,lt=Math.hypot(Jt,ut)||1e-6;for(let gt=Xt+1;gt<At;gt++){let Wt=lt<.01?Math.hypot(nt[gt][0]-Ut,nt[gt][1]-Zt):Math.abs(ut*(nt[gt][0]-Ut)-Jt*(nt[gt][1]-Zt))/lt;Wt>zt&&(zt=Wt,ne=gt)}zt>J&&(yt[ne]=1,Et.push([Xt,ne],[ne,At]))}return nt.filter((Xt,At)=>yt[At])},z=nt=>nt.reduce((J,yt,Et)=>{let Xt=nt[(Et+1)%nt.length];return J+yt[0]*Xt[1]-Xt[0]*yt[1]},0)/2,q=F.map(nt=>Y(U(nt),.5)).filter(nt=>nt.length>3);if(t==="solid"&&(q=q.filter(nt=>z(nt)>0)),!q.length)return null;let Z=q.flat().map(nt=>nt[0]),Q=q.flat().map(nt=>nt[1]),$=Math.min(...Z),ht=Math.max(...Z),it=Math.min(...Q),ot=Math.max(...Q),vt=3.6/Math.max(ht-$,ot-it),Ct=Js(q.map(nt=>nt.map(J=>({X:Math.round((J[0]-($+ht)/2)*vt*ue),Y:Math.round(((it+ot)/2-J[1])*vt*ue)})).reverse()));return i&&(Ct=ti(Ct,i*Math.max(.3,Math.min(1,1.6*Math.min(ht-$,ot-it)/Math.max(ht-$,ot-it))))),Ct.map(nt=>nt.flatMap(J=>[Math.round(J.X/10),Math.round(J.Y/10)]))}export{eM as boardSheets,Xv as boardSize,Rv as boolLoops,Nv as clipLines,sM as clipSheets,Wv as createBoard,Fv as createStudio,zv as createWaxBar,bp as flatParts,Xs as front,Lv as growLoops,iM as manySheets,lM as nameSheets,aM as nameView,Dv as strokeLoops,Yv as strokePiece,cM as trace,pp as weldLoops,Ws as woodTile,Hv as wordWidth};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
